import type { ProductItem } from '../types';
import {
  READY_MADE_PROMPT_STYLES,
  detectProductPromptFocus,
  detectProductPromptProfile,
  getPromptStyleCategoryMeta,
  type ProductPromptFocusMeta,
  type ProductPromptSubtype,
  type PromptStyleCategoryId,
  type PromptStyleCategoryMeta,
  type PromptStyleId,
  type ReadyMadePromptStyle,
} from './promptStyleLibrary';
import {
  VOICEOVER_SCRIPT_STYLES,
  getVoiceoverCategoryMeta,
  type VoiceoverScriptStyle,
  type VoiceoverStyleCategoryId,
  type VoiceoverStyleCategoryMeta,
  type VoiceoverStyleId,
} from './voiceoverStyleLibrary';
import { scoreVoiceoverStylesForProduct } from './voiceoverRecommendation';

export type StudioPatternId =
  | 'curiosity_reveal_satisfaction'
  | 'problem_solution_result'
  | 'visual_hook_action_beauty';

export type StudioPatternStageId =
  | 'curiosity'
  | 'reveal'
  | 'satisfaction'
  | 'problem'
  | 'solution'
  | 'result'
  | 'visual_hook'
  | 'action'
  | 'beauty';

export interface StudioPatternStageMeta {
  id: StudioPatternStageId;
  stepNumber: 1 | 2 | 3;
  labelEn: string;
  labelMy: string;
  shortRoleMy: string;
  promptGoalEn: string;
  voiceoverGoalEn: string;
}

export interface StudioPatternMeta {
  id: StudioPatternId;
  number: 1 | 2 | 3;
  titleEn: string;
  shortTitleEn: string;
  titleMy: string;
  summaryMy: string;
  cautionMy?: string;
  stages: [StudioPatternStageMeta, StudioPatternStageMeta, StudioPatternStageMeta];
}

export interface StudioPatternContext {
  patternId: StudioPatternId;
  stageId: StudioPatternStageId;
}

export const STUDIO_PATTERN_STAGE_PAGE_SIZE = 5;
export const STUDIO_PATTERN_VOICEOVER_PAGE_SIZE = 8;

function interleaveByCategoryInBatches<T, C extends string>(
  sortedItems: T[],
  getCategory: (item: T) => C,
  batchSize: number,
  maxItems?: number,
): T[] {
  const limit = maxItems ?? sortedItems.length;
  if (limit <= 0 || sortedItems.length === 0) return [];

  const queues = new Map<C, { items: Array<{ item: T; rank: number }>; head: number }>();
  const categoryOrder: C[] = [];
  for (let i = 0; i < sortedItems.length; i += 1) {
    const item = sortedItems[i];
    const cat = getCategory(item);
    let q = queues.get(cat);
    if (!q) {
      q = { items: [], head: 0 };
      queues.set(cat, q);
      categoryOrder.push(cat);
    }
    q.items.push({ item, rank: i });
  }

  const result: T[] = [];
  let activeCats = categoryOrder;

  while (result.length < limit && activeCats.length > 0) {
    activeCats.sort((catA, catB) => {
      const qa = queues.get(catA)!;
      const qb = queues.get(catB)!;
      return qa.items[qa.head].rank - qb.items[qb.head].rank;
    });

    const remainingForBatch = Math.min(batchSize, limit - result.length);
    let pickedInBatch = 0;

    // Pass 1: take at most 1 item per category in this batch (highest-ranked categories first)
    for (let i = 0; i < activeCats.length && pickedInBatch < remainingForBatch; i += 1) {
      const q = queues.get(activeCats[i])!;
      if (q.head < q.items.length) {
        result.push(q.items[q.head].item);
        q.head += 1;
        pickedInBatch += 1;
      }
    }

    // Pass 2: if fewer than batchSize categories remain (near the tail), fill remaining slots by rank
    while (pickedInBatch < remainingForBatch) {
      let bestCat: C | null = null;
      let bestRank = Infinity;
      for (const cat of activeCats) {
        const q = queues.get(cat)!;
        if (q.head < q.items.length) {
          const rank = q.items[q.head].rank;
          if (rank < bestRank) {
            bestRank = rank;
            bestCat = cat;
          }
        }
      }
      if (!bestCat) break;
      const q = queues.get(bestCat)!;
      result.push(q.items[q.head].item);
      q.head += 1;
      pickedInBatch += 1;
    }

    activeCats = activeCats.filter((cat) => {
      const q = queues.get(cat)!;
      return q.head < q.items.length;
    });
  }

  return result;
}

function selectStageCandidatesForPattern<T, Id extends string, C extends string>(
  stageSortedLists: [T[], T[], T[]],
  getId: (item: T) => Id,
  getCategory: (item: T) => C,
  perStageCount: number | 'all',
  batchSize = STUDIO_PATTERN_STAGE_PAGE_SIZE,
): [T[], T[], T[]] {
  if (perStageCount !== 'all') {
    const usedIdsInPattern = new Set<Id>();
    const pickedByStage: [T[], T[], T[]] = [[], [], []];
    for (let s = 0; s < 3; s += 1) {
      const available = stageSortedLists[s].filter((item) => !usedIdsInPattern.has(getId(item)));
      const picked = interleaveByCategoryInBatches(available, getCategory, batchSize, perStageCount);
      for (const item of picked) {
        usedIdsInPattern.add(getId(item));
      }
      pickedByStage[s] = picked;
    }
    return pickedByStage;
  }

  // Full-library mode: keep the first 3 pages (15 items per step) completely distinct across Steps 1, 2, 3,
  // then follow with all remaining suitable styles in stage-ranked, batch-diversified order so each Step
  // can refresh through every suitable style in the library.
  const minPool = Math.min(
    stageSortedLists[0].length,
    stageSortedLists[1].length,
    stageSortedLists[2].length,
  );
  const leadRounds = Math.min(3, Math.floor(minPool / (3 * batchSize)));
  const reservedLeadIds = new Set<Id>();
  const leadByStage: [T[], T[], T[]] = [[], [], []];

  for (let round = 0; round < leadRounds; round += 1) {
    for (let s = 0; s < 3; s += 1) {
      const available = stageSortedLists[s].filter((item) => !reservedLeadIds.has(getId(item)));
      const batch = interleaveByCategoryInBatches(available, getCategory, batchSize, batchSize);
      for (const item of batch) {
        reservedLeadIds.add(getId(item));
        leadByStage[s].push(item);
      }
    }
  }

  const finalByStage: [T[], T[], T[]] = [[], [], []];
  for (let s = 0; s < 3; s += 1) {
    const pickedInThisStage = new Set<Id>(leadByStage[s].map(getId));
    const remainingForStage = stageSortedLists[s].filter(
      (item) => !pickedInThisStage.has(getId(item)),
    );
    const orderedRemaining = interleaveByCategoryInBatches(
      remainingForStage,
      getCategory,
      batchSize,
    );
    finalByStage[s] = [...leadByStage[s], ...orderedRemaining];
  }

  return finalByStage;
}

export const STUDIO_VIDEO_PATTERNS: StudioPatternMeta[] = [
  {
    id: 'curiosity_reveal_satisfaction',
    number: 1,
    titleEn: 'Curiosity → Reveal → Satisfaction',
    shortTitleEn: 'Curiosity → Reveal → Satisfaction',
    titleMy: 'သိချင်စိတ် → ဖော်ပြခြင်း → ကျေနပ်မှု',
    summaryMy:
      'အစမှာ အကုန်မပြဘဲ ထူးခြားတဲ့ အစိတ်အပိုင်းနဲ့ သိချင်စိတ်နှိုးဆွပြီး နောက်ပိုင်းမှ Product တစ်ခုလုံးနဲ့ အလှအပကို အဆင့်ဆင့် ဖော်ပြပေးသော ပုံစံ',
    stages: [
      {
        id: 'curiosity',
        stepNumber: 1,
        labelEn: 'Curiosity',
        labelMy: 'သိချင်စိတ်နှိုးဆွခြင်း',
        shortRoleMy: 'အစိတ်အပိုင်းတစ်ခု သို့မဟုတ် ထူးခြားချက်ကိုပဲ အရင်ပြပြီး ဘာလဲဆိုတာ သိချင်လာစေရန်',
        promptGoalEn:
          'Stage 1 (Curiosity) of Curiosity → Reveal → Satisfaction: Do NOT spoil the full product immediately; open with an intriguing close-up detail, partial silhouette, tactile texture, or teaser angle that makes viewers wonder what the product is.',
        voiceoverGoalEn:
          'Lead the opening beat with genuine curiosity and intrigue about a standout detail or hidden charm, then smoothly transition into the full reveal and satisfying closing payoff.',
      },
      {
        id: 'reveal',
        stepNumber: 2,
        labelEn: 'Reveal',
        labelMy: 'Product တစ်ခုလုံး ဖော်ပြခြင်း',
        shortRoleMy: 'Product တစ်ခုလုံးရဲ့ ပုံစံ၊ အတွင်းပိုင်းနဲ့ အဓိကထူးခြားချက်ကို ရှင်းရှင်းလင်းလင်း ဖော်ပြရန်',
        promptGoalEn:
          'Stage 2 (Reveal) of Curiosity → Reveal → Satisfaction: Clearly unveil the complete product from the reference image—showing its full form, smart compartments/features, or clear 360/two-hand presentation that answers the viewer’s curiosity.',
        voiceoverGoalEn:
          'Deliver a crisp, fulfilling reveal beat in the middle of the Curiosity → Reveal → Satisfaction flow, clearly explaining what makes this product special before landing on a rewarding ending.',
      },
      {
        id: 'satisfaction',
        stepNumber: 3,
        labelEn: 'Satisfaction',
        labelMy: 'ကျေနပ်မှုနှင့် အလှအပ ပေးခြင်း',
        shortRoleMy: 'အသေးစိတ်အလှအပနဲ့ ဝယ်ချင်စိတ်ဖြစ်စေမယ့် ကျေနပ်ဖွယ် Hero မြင်ကွင်းဖြင့် အဆုံးသတ်ရန်',
        promptGoalEn:
          'Stage 3 (Satisfaction) of Curiosity → Reveal → Satisfaction: Deliver a gratifying, tactile finishing hero shot showcasing the complete beauty, smooth finish, and desirable atmosphere of the exact product in the reference image.',
        voiceoverGoalEn:
          'Build toward a deeply satisfying closing beat in the Curiosity → Reveal → Satisfaction flow—highlighting why it feels rewarding to own and ending with a warm, effortless TikTok Shop CTA.',
      },
    ],
  },
  {
    id: 'problem_solution_result',
    number: 2,
    titleEn: 'Problem → Solution → Result',
    shortTitleEn: 'Problem → Solution → Result',
    titleMy: 'ပြဿနာ → ဖြေရှင်းချက် → ရလဒ်',
    summaryMy:
      'Product ကိုပဲ ကြော်ငြာနေတာမဟုတ်ဘဲ ဝယ်သူ့လိုအပ်ချက်ကို Product က တကယ်ဘယ်လိုဖြေရှင်းပေးပြီး ဘာအကျိုးကျေးဇူးရမလဲဆိုတာ ပြသသော ပုံစံ',
    cautionMy: 'သတိပြုရန် — Product မှာ တကယ်ဖြေရှင်းပေးနိုင်တဲ့ ပြဿနာကိုပဲ ရွေးပြပါ။',
    stages: [
      {
        id: 'problem',
        stepNumber: 1,
        labelEn: 'Problem',
        labelMy: 'လိုအပ်ချက် / ပြဿနာ ပြခြင်း',
        shortRoleMy: 'ဝယ်သူတွေ နေ့စဉ်ကြုံနေရပြီး ဒီ Product တကယ်ဖြေရှင်းပေးနိုင်မယ့် အခက်အခဲကို သဘာဝကျကျ ပြရန်',
        promptGoalEn:
          'Stage 1 (Problem) of Problem → Solution → Result: Establish a relatable, natural real-life moment showing the exact everyday need or frustration this product genuinely solves, introducing the reference product naturally as the turning point.',
        voiceoverGoalEn:
          'Open the Problem → Solution → Result arc by naming a real, relatable everyday frustration that this exact product genuinely solves (never invent fake problems), then smoothly introduce the product and its practical result.',
      },
      {
        id: 'solution',
        stepNumber: 2,
        labelEn: 'Solution',
        labelMy: 'Product ဖြင့် ဖြေရှင်းပြခြင်း',
        shortRoleMy: 'ပြဿနာကို ဖြေရှင်းပေးမယ့် Product ကို မိတ်ဆက်ပြီး လက်တွေ့သုံးပြ/စမ်းပြရန်',
        promptGoalEn:
          'Stage 2 (Solution) of Problem → Solution → Result: Show the exact product from the reference image being handled, tested, worn, or applied in a clear, trustworthy hands-on demonstration that directly resolves the problem.',
        voiceoverGoalEn:
          'Focus the Problem → Solution → Result script on a clear, trustworthy demonstration of how this exact product solves the everyday need step-by-step, leading naturally into the tangible benefit.',
      },
      {
        id: 'result',
        stepNumber: 3,
        labelEn: 'Result',
        labelMy: 'ရရှိမည့် အကျိုးကျေးဇူး ရလဒ်',
        shortRoleMy: 'Product သုံးပြီးနောက် အဆင်ပြေသပ်ရပ်သွားတဲ့ လက်တွေ့ရလဒ်နဲ့ သက်သောင့်သက်သာဖြစ်မှုကို ပြရန်',
        promptGoalEn:
          'Stage 3 (Result) of Problem → Solution → Result: Highlight the clean, effortless, rewarding outcome achieved with the exact product in the reference image—calm, confident, organized, or comfortably ready in real life.',
        voiceoverGoalEn:
          'Emphasize the gratifying real-life benefit and everyday relief in the Problem → Solution → Result flow, making viewers clearly feel the after-effect before a confident closing CTA.',
      },
    ],
  },
  {
    id: 'visual_hook_action_beauty',
    number: 3,
    titleEn: 'Visual Hook → Action → Beauty',
    shortTitleEn: 'Visual Hook → Action → Beauty',
    titleMy: 'မြင်ကွင်းဆွဲဆောင်မှု → လှုပ်ရှားအသုံးပြုမှု → အလှအပ',
    summaryMy:
      'စစချင်း မျက်စိဖမ်းစားမယ့် မြင်ကွင်းနဲ့ Scroll ရပ်စေပြီး လက်တွေ့အသုံးပြုလှုပ်ရှားပုံမှတစ်ဆင့် Product ရဲ့ အလှဆုံး Hero Shot ဖြင့် အဆုံးသတ်သော ပုံစံ',
    stages: [
      {
        id: 'visual_hook',
        stepNumber: 1,
        labelEn: 'Visual Hook',
        labelMy: 'မျက်စိဖမ်းစားမည့် မြင်ကွင်း',
        shortRoleMy: 'ပထမ ၂ စက္ကန့်အတွင်း Scroll ချက်ချင်းရပ်သွားစေမယ့် Impact/Texture/Motion မြင်ကွင်းဖြင့် စရန်',
        promptGoalEn:
          'Stage 1 (Visual Hook) of Visual Hook → Action → Beauty: Deliver an immediate, scroll-stopping visual entrance—crisp motion, striking light glint, macro texture, or dynamic reveal—featuring the exact product in the reference image.',
        voiceoverGoalEn:
          'Start the Visual Hook → Action → Beauty script with a crisp, punchy visual-led opening line that complements an instant eye-catching shot, flowing smoothly into the action feel and beauty finish.',
      },
      {
        id: 'action',
        stepNumber: 2,
        labelEn: 'Action',
        labelMy: 'လက်တွေ့ကိုင်တွယ်/အသုံးပြုပြခြင်း',
        shortRoleMy: 'လက်နဲ့ကိုင်တွယ်လှုပ်ရှားပုံ၊ ဝတ်ဆင်/လိမ်း/အသုံးပြုပြပုံကို သွက်သွက်လက်လက် ပြသရန်',
        promptGoalEn:
          'Stage 2 (Action) of Visual Hook → Action → Beauty: Capture smooth, natural motion of the exact product in the reference image being held, applied, worn, poured, or moved in real life so viewers feel its tactile performance.',
        voiceoverGoalEn:
          'Center the Visual Hook → Action → Beauty voiceover on sensory, kinetic feel—how smoothly it applies, fits, moves, or handles in real life—before elevating to its final beauty payoff.',
      },
      {
        id: 'beauty',
        stepNumber: 3,
        labelEn: 'Beauty',
        labelMy: 'Product အလှဆုံး Hero Shot',
        shortRoleMy: 'Product ရဲ့ ဒီဇိုင်း၊ အရောင်နဲ့ အဆင့်အတန်းကို အလှဆုံးပေါ်လွင်စေမယ့် Hero Shot ဖြင့် ပိတ်ရန်',
        promptGoalEn:
          'Stage 3 (Beauty) of Visual Hook → Action → Beauty: Finish on an iconic, elevated editorial beauty hero shot bathed in flattering light where the exact product in the reference image looks undeniably desirable.',
        voiceoverGoalEn:
          'Bring the Visual Hook → Action → Beauty arc to an aspirational, aesthetically pleasing close—celebrating the finished look/vibe and inviting viewers naturally to the yellow basket.',
      },
    ],
  },
];

export function isValidStudioPatternId(value: unknown): value is StudioPatternId {
  return (
    value === 'curiosity_reveal_satisfaction' ||
    value === 'problem_solution_result' ||
    value === 'visual_hook_action_beauty'
  );
}

export function isValidStudioPatternStageId(value: unknown): value is StudioPatternStageId {
  return STUDIO_VIDEO_PATTERNS.some((pattern) =>
    pattern.stages.some((stage) => stage.id === value),
  );
}

export function getStudioPatternById(patternId: StudioPatternId): StudioPatternMeta {
  return (
    STUDIO_VIDEO_PATTERNS.find((pattern) => pattern.id === patternId) ?? STUDIO_VIDEO_PATTERNS[0]
  );
}

export function getStudioPatternStageMeta(
  patternId: StudioPatternId,
  stageId?: StudioPatternStageId | null,
): { pattern: StudioPatternMeta; stage: StudioPatternStageMeta } {
  const pattern = getStudioPatternById(patternId);
  const stage =
    (stageId ? pattern.stages.find((item) => item.id === stageId) : undefined) ?? pattern.stages[0];
  return { pattern, stage };
}

function deterministicHash(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function buildProductHaystack(product: ProductItem): string {
  return [
    product.thaiTitle,
    product.clearTitle?.en,
    product.clearTitle?.my,
    product.whatItIs?.en,
    product.whatItIs?.my,
    product.categoryLabel?.en,
    product.categoryLabel?.my,
    ...(product.visualTags ?? []),
    ...(product.deepInsights?.highlights ?? []).slice(0, 4),
    ...(product.deepInsights?.painPoints ?? []).slice(0, 3),
    ...(product.deepInsights?.usageScenarios ?? []).slice(0, 3),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

export function detectRecommendedPatternForProduct(product: ProductItem): {
  patternId: StudioPatternId;
  reasonMy: string;
} {
  const focus = detectProductPromptFocus(product);
  const haystack = buildProductHaystack(product);
  const hasStrongProblemSignal =
    (product.deepInsights?.painPoints?.length ?? 0) >= 2 ||
    /\b(organizer|storage|waterproof|portable|foldable|compact|stain|clean|anti.?frizz|acne|spf|sunscreen|pain|posture|ergonomic|travel|packing|charger|power\s*bank|cable|mosquito|cooling|fan|vacuum|mop|non.?slip)\b|กันแดด|จัดระเบียบ|ทำความสะอาด|พกพา|กันน้ำ|สิว|คุมมัน/i.test(
      haystack,
    );

  if (
    focus.subtype === 'home_kitchen' ||
    focus.subtype === 'tech_gadget' ||
    focus.subtype === 'wellness_fitness' ||
    focus.subtype === 'pet_care'
  ) {
    return {
      patternId: 'problem_solution_result',
      reasonMy: `${focus.labelMy} ဖြစ်လို့ လက်တွေ့လိုအပ်ချက် → ဖြေရှင်းပြ → ရလဒ် ပြတာက ဝယ်သူယုံကြည်မှု အမြန်ဆုံးတက်စေပါတယ်`,
    };
  }

  if (focus.subtype === 'bags_accessories' || focus.subtype === 'footwear_sneakers') {
    if (hasStrongProblemSignal) {
      return {
        patternId: 'problem_solution_result',
        reasonMy: `${focus.labelMy} ရဲ့ လက်တွေ့အသုံးဝင်မှုနဲ့ နေရာဆံ့/သက်သောင့်သက်သာဖြစ်မှုကို Problem → Solution → Result နဲ့ပြတာ အထိရောက်ဆုံးပါ`,
      };
    }
    return {
      patternId: 'curiosity_reveal_satisfaction',
      reasonMy: `${focus.labelMy} ဖြစ်လို့ ထူးခြားတဲ့ဒီဇိုင်းအစိတ်အပိုင်းနဲ့ သိချင်စိတ်နှိုးဆွပြီးမှ အပြည့်အစုံဖော်ပြတာ အရမ်းဆွဲဆောင်မှုရှိပါတယ်`,
    };
  }

  if (
    focus.subtype === 'skincare_makeup' ||
    focus.subtype === 'fragrance_jewelry' ||
    focus.subtype === 'clothing_apparel' ||
    focus.subtype === 'food_beverage'
  ) {
    if (focus.subtype === 'skincare_makeup' && hasStrongProblemSignal) {
      return {
        patternId: 'problem_solution_result',
        reasonMy: `အသားအရေပြဿနာကို တကယ်ဖြေရှင်းပေးနိုင်တဲ့ Product ဖြစ်လို့ Problem → Solution → Result က ဝယ်ချင်စိတ်အဖြစ်ဆုံးပါ`,
      };
    }
    return {
      patternId: 'visual_hook_action_beauty',
      reasonMy: `${focus.labelMy} ဖြစ်လို့ စစချင်း Visual Hook နဲ့ဆွဲခေါ်ပြီး အသုံးပြုပုံ + အလှဆုံး Hero Shot ပြတာ Scroll ရပ်နှုန်းအမြင့်ဆုံးပါ`,
    };
  }

  if (hasStrongProblemSignal) {
    return {
      patternId: 'problem_solution_result',
      reasonMy: `လက်တွေ့ပြဿနာဖြေရှင်းပေးနိုင်တဲ့ အချက်အလက်တွေရှိလို့ Problem → Solution → Result ပုံစံနဲ့ အကိုက်ဆုံးပါ`,
    };
  }

  return {
    patternId: 'curiosity_reveal_satisfaction',
    reasonMy: `ကြည့်သူရဲ့ သိချင်စိတ်ကို အဆင့်ဆင့်ဆွဲခေါ်ပြီး Product တစ်ခုလုံးကို ပေါ်လွင်စေမယ့် ပုံစံဖြစ်ပါတယ်`,
  };
}

function buildProductStageTipMy(
  subtype: ProductPromptSubtype,
  stageId: StudioPatternStageId,
  product: ProductItem,
): string {
  const firstPainPoint = product.deepInsights?.painPoints?.[0]?.trim();

  switch (stageId) {
    case 'curiosity':
      switch (subtype) {
        case 'bags_accessories':
          return 'အိတ်ရဲ့ ဇစ်၊ ချုပ်ရိုး သို့မဟုတ် ထူးခြားတဲ့အစိတ်အပိုင်းလေးကို အနီးကပ်အရင်ပြပြီး ဘာအိတ်လဲ သိချင်လာစေပါ။';
        case 'clothing_apparel':
          return 'အထည်သား၊ ကြယ်သီး သို့မဟုတ် အရောင်အသွေး အနီးကပ်မြင်ကွင်းနဲ့ စပြီး ဝတ်လိုက်ရင် ဘယ်လိုပုံစံလဲ သိချင်စေပါ။';
        case 'footwear_sneakers':
          return 'ဖိနပ်ခုံ၊ Texture သို့မဟုတ် ဘေးတိုက်အကွေ့အနီးကပ်ပုံနဲ့ စပြီး ဖိနပ်တစ်ရံလုံးကို ကြည့်ချင်လာစေပါ။';
        case 'skincare_makeup':
          return 'Texture တစ်စက်၊ ဘူးအဖုံးဖွင့်သံ သို့မဟုတ် ရောင်ပြန်ဟပ်မှုအနီးကပ်နဲ့ စပြီး ဘာ Product လဲ သိချင်စေပါ။';
        case 'fragrance_jewelry':
          return 'အလင်းတန်းဖြတ်သွားတဲ့ ပုလင်း/လက်ဝတ်အစိတ်အပိုင်း အနီးကပ်နဲ့ စပြီး ကြည့်သူကို ဆွဲခေါ်ပါ။';
        case 'tech_gadget':
          return 'ခလုတ်၊ အလင်းတန်း သို့မဟုတ် ထူးခြားတဲ့အစိတ်အပိုင်းအနီးကပ်ပြပြီး ဘာလုပ်နိုင်တဲ့ Gadget လဲ သိချင်စေပါ။';
        case 'home_kitchen':
          return 'ထူးခြားတဲ့အစိတ်အပိုင်း သို့မဟုတ် လှုပ်ရှားမှုလေးတစ်ခုကို အရင်ပြပြီး ဘာပစ္စည်းလဲ သိချင်လာစေပါ။';
        case 'food_beverage':
          return 'ကြွပ်ရွတဲ့အပိုင်း၊ အငွေ့ထွက်နေတဲ့အနီးကပ် သို့မဟုတ် အရောင်အသွေးနဲ့ စပြီး စားချင်/သိချင်စေပါ။';
        default:
          return 'Product တစ်ခုလုံးကို ချက်ချင်းမပြဘဲ ထူးခြားတဲ့အစိတ်အပိုင်းတစ်ခုနဲ့ သိချင်စိတ် အရင်နှိုးဆွပါ။';
      }

    case 'reveal':
      switch (subtype) {
        case 'bags_accessories':
          return 'အိတ်တစ်လုံးလုံးရဲ့ ပုံစံနဲ့ အတွင်းခန်း/အိတ်ကပ် ထူးခြားချက်တွေကို ရှင်းရှင်းလင်းလင်း ဖွင့်ပြပါ။';
        case 'clothing_apparel':
          return 'အင်္ကျီ/ဂါဝန်တစ်ထည်လုံးရဲ့ Cut, Fit နဲ့ ဝတ်ဆင်ထားပုံအပြည့်အစုံကို ဖော်ပြပါ။';
        case 'footwear_sneakers':
          return 'ဖိနပ်တစ်ရံလုံးရဲ့ ဘေးတိုက်/အရှေ့ပုံစံနဲ့ အထူးဒီဇိုင်းကို အပြည့်အစုံလှည့်ပြပါ။';
        case 'skincare_makeup':
          return 'Product ဘူးတစ်ခုလုံးနဲ့ Texture/အသားအရေပေါ်စမ်းပြပုံကို ရှင်းရှင်းလင်းလင်း ဖော်ပြပါ။';
        case 'tech_gadget':
          return 'Gadget တစ်ခုလုံးရဲ့ ပုံစံနဲ့ အဓိကလုပ်ဆောင်ချက်ကို ရှင်းရှင်းလင်းလင်း ဖော်ပြပါ။';
        default:
          return 'အစက သိချင်စိတ်ကို ဖြေပေးဖို့ Product တစ်ခုလုံးနဲ့ အဓိကထူးခြားချက်ကို ရှင်းရှင်းလင်းလင်း ဖော်ပြပါ။';
      }

    case 'satisfaction':
      switch (subtype) {
        case 'bags_accessories':
          return 'အိတ်တစ်လုံးလုံးရဲ့ သပ်ရပ်လှပမှုနဲ့ ကိုင်ဆောင်/လွယ်ထားတဲ့ အဆင့်အတန်းရှိ Mood ဖြင့် ပိတ်ပါ။';
        case 'clothing_apparel':
          return 'အထည်သားကျနလှပမှုနဲ့ ဝတ်ဆင်ထားတဲ့ ယုံကြည်မှုအပြည့် Look ဖြင့် ကျေနပ်မှုပေးပါ။';
        case 'skincare_makeup':
          return 'Glow ဖြစ်နေတဲ့ Finish နဲ့ ဘူးရဲ့ သပ်ရပ်လှပမှုကို အေးဆေးကျေနပ်ဖွယ် Hero Shot ဖြင့် ပိတ်ပါ။';
        case 'food_beverage':
          return 'အရသာရှိပုံနဲ့ စားသောက်ချင်စဖွယ် အပြည့်စုံဆုံး Finish မြင်ကွင်းဖြင့် ကျေနပ်မှုပေးပါ။';
        default:
          return 'Product ရဲ့ အလှဆုံးအသေးစိတ်နဲ့ ပိုင်ဆိုင်ချင်စိတ်ဖြစ်စေမယ့် ကျေနပ်ဖွယ် Hero Shot ဖြင့် ပိတ်ပါ။';
      }

    case 'problem':
      if (firstPainPoint && firstPainPoint.length <= 78) {
        return `လက်တွေ့ပြဿနာ (${firstPainPoint}) ကို သဘာဝကျကျ အရင်ပြပြီး ဝယ်သူကိုယ်တိုင် ခံစားမိစေပါ။`;
      }
      switch (subtype) {
        case 'bags_accessories':
          return 'ပစ္စည်းတွေ ရှုပ်ပွ/မဆံ့မပြဲဖြစ်နေတဲ့ နေ့စဉ်အခြေအနေကို သဘာဝကျကျ အရင်ပြပါ။';
        case 'clothing_apparel':
          return 'ပူအိုက်/တွန့်ကြေ/ဝတ်ရခက်တဲ့ နေ့စဉ်အဝတ်အစားပြဿနာ (ဒီအထည်တကယ်ဖြေရှင်းပေးနိုင်တာ) ကို အရင်ပြပါ။';
        case 'skincare_makeup':
          return 'နေ့စဉ်ကြုံရတဲ့ အသားအရေလိုအပ်ချက် (ဒီ Product တကယ်ဖြေရှင်းပေးနိုင်တဲ့အချက်) ကို သဘာဝကျကျပြပါ။';
        case 'tech_gadget':
          return 'နေ့စဉ်အသုံးပြုရာမှာ အဆင်မပြေဖြစ်နေတဲ့ အခြေအနေကို ဖုန်းနဲ့ရိုက်ထားသလို သဘာဝကျကျ အရင်ပြပါ။';
        case 'home_kitchen':
          return 'အိမ်/မီးဖိုချောင်မှာ ရှုပ်ပွ/အချိန်ကုန်နေတဲ့ လက်တွေ့ပြဿနာကို အရင်ပြပါ။';
        default:
          return 'ဝယ်သူတကယ်ကြုံနေရပြီး ဒီ Product ဖြေရှင်းပေးနိုင်မယ့် နေ့စဉ်လိုအပ်ချက်ကို အရင်ပြပါ။';
      }

    case 'solution':
      switch (subtype) {
        case 'bags_accessories':
          return 'ဒီအိတ်ကို မိတ်ဆက်ပြီး ပစ္စည်းတွေကို စနစ်တကျ နေရာတကျ ထည့်ပြပါ။';
        case 'clothing_apparel':
          return 'ဒီအဝတ်အစားရဲ့ အထည်သား/Fit ကို လက်နဲ့ကိုင်ပြ၊ ဝတ်ပြပြီး ဘယ်လိုအဆင်ပြေသွားလဲ ပြပါ။';
        case 'skincare_makeup':
          return 'Product ကို လက်တွေ့လိမ်းပြ/စမ်းပြပြီး အသားထဲစိမ့်ဝင်ပုံ သို့မဟုတ် အသုံးပြုရလွယ်ပုံကို ပြပါ။';
        case 'tech_gadget':
          return 'Product ကို လက်နှစ်ဖက်နဲ့ ကိုင်တွယ်/တပ်ဆင်/စမ်းသုံးပြပြီး ချက်ချင်းအဆင်ပြေသွားပုံကို ပြပါ။';
        case 'home_kitchen':
          return 'Product ကို လက်တွေ့သုံးပြပြီး အလုပ်ဘယ်လိုမြန်ဆန်သပ်ရပ်သွားလဲ ရှင်းရှင်းလင်းလင်း ပြပါ။';
        default:
          return 'ပြဿနာကို ဖြေရှင်းပေးမယ့် Product ကို မိတ်ဆက်ပြီး လက်တွေ့အသုံးပြုပုံကို ရှင်းရှင်းလင်းလင်း ပြပါ။';
      }

    case 'result':
      switch (subtype) {
        case 'bags_accessories':
          return 'ပစ္စည်းအစုံ သပ်သပ်ရပ်ရပ်ဆံ့သွားပြီး ပေါ့ပေါ့ပါးပါး သွားလာနိုင်တဲ့ ရလဒ်ကို ပြပါ။';
        case 'clothing_apparel':
          return 'တစ်နေကုန် သက်သောင့်သက်သာနဲ့ သပ်ရပ်ကြည့်ကောင်းနေတဲ့ ဝတ်ဆင်မှုရလဒ်ကို ပြပါ။';
        case 'skincare_makeup':
          return 'သုံးပြီးနောက် ကြည်လင်သက်သောင့်သက်သာဖြစ်သွားတဲ့ ရလဒ်နဲ့ နေ့စဉ် Routine အဆင်ပြေမှုကို ပြပါ။';
        case 'home_kitchen':
          return 'သန့်ရှင်းသပ်ရပ်ပြီး အချိန်သက်သာသွားတဲ့ နေ့စဉ်အကျိုးကျေးဇူး ရလဒ်ကို ပြပါ။';
        default:
          return 'Product သုံးပြီးနောက် ရရှိလာတဲ့ လက်တွေ့အကျိုးကျေးဇူးနဲ့ အဆင်ပြေသပ်ရပ်မှုရလဒ်ကို ပြပါ။';
      }

    case 'visual_hook':
      switch (subtype) {
        case 'fragrance_jewelry':
          return 'အလင်းတန်း၊ စပရေးမှုန် သို့မဟုတ် တောက်ပတဲ့အနီးကပ်လှုပ်ရှားမှုနဲ့ ချက်ချင်း မျက်စိဖမ်းစားပါ။';
        case 'skincare_makeup':
          return 'Texture စီးဆင်းပုံ၊ ရေစက်လှုပ်ရှားမှု သို့မဟုတ် Macro Glow မြင်ကွင်းနဲ့ ချက်ချင်း Scroll ရပ်စေပါ။';
        case 'clothing_apparel':
          return 'အထည်သားလွင့်ခါပုံ၊ Transition သို့မဟုတ် ပြတ်သားတဲ့ Outfit Hook နဲ့ စစချင်း ဆွဲဆောင်ပါ။';
        case 'food_beverage':
          return 'လောင်းချလိုက်ပုံ၊ ကြွပ်ရွအနီးကပ် သို့မဟုတ် အရသာပေါ်လွင်တဲ့ Motion Hook နဲ့ ချက်ချင်းဖမ်းစားပါ။';
        default:
          return 'ပထမ ၂ စက္ကန့်မှာပဲ မျက်စိဖမ်းစားမယ့် ပြတ်သားတဲ့ Motion / Lighting / Macro Hook နဲ့ စပါ။';
      }

    case 'action':
      switch (subtype) {
        case 'clothing_apparel':
          return 'ဝတ်ဆင်လှုပ်ရှားပုံ၊ လက်နဲ့အထည်သားကိုင်ပြပုံနဲ့ နေ့စဉ်သွားလာမှု Action ကို သဘာဝကျကျ ပြပါ။';
        case 'skincare_makeup':
          return 'လက်ပေါ်/မျက်နှာပေါ် လိမ်းပြ၊ ဖွင့်ပြ၊ ကိုင်တွယ်အသုံးပြုပြပုံကို ညက်ညောစွာ ပြပါ။';
        case 'bags_accessories':
          return 'ဇစ်ဖွင့်/ပိတ်၊ လက်နဲ့ကိုင်လှည့်ပြ၊ ပခုံးပေါ်လွယ်လိုက်တဲ့ သွက်လက်တဲ့ Action ကို ပြပါ။';
        case 'tech_gadget':
          return 'တပ်ဆင်၊ ခလုတ်နှိပ်၊ လက်တွေ့ကိုင်တွယ်စမ်းသပ်နေတဲ့ POV/Two-Hand Action ကို ပြပါ။';
        default:
          return 'Product ကို လက်တွေ့ကိုင်တွယ်အသုံးပြုနေပုံကို သွက်သွက်လက်လက်နဲ့ အသက်ဝင်အောင် ပြပါ။';
      }

    case 'beauty':
      switch (subtype) {
        case 'fragrance_jewelry':
          return 'Luxury Editorial အလင်းအမှောင်နဲ့ ပုလင်း/လက်ဝတ်ရဲ့ အလှဆုံး Iconic Hero Shot ဖြင့် ပိတ်ပါ။';
        case 'skincare_makeup':
          return 'သန့်ရှင်းတောက်ပတဲ့ Studio/Golden Light ထဲမှာ Product ရဲ့ အလှဆုံး Beauty Hero Shot ဖြင့် ပိတ်ပါ။';
        case 'clothing_apparel':
          return 'အလင်းရောင်လှလှထဲမှာ အထည်သားနဲ့ ဒီဇိုင်းအလှဆုံးပေါ်လွင်မယ့် Lookbook Hero Shot ဖြင့် ပိတ်ပါ။';
        default:
          return 'Product ရဲ့ ဒီဇိုင်းနဲ့ အရည်အသွေးကို အလှဆုံးပေါ်လွင်စေမယ့် Premium Hero Shot ဖြင့် အဆုံးသတ်ပါ။';
      }
  }
}

// ============================================================================
// PROMPT STYLE STAGE SCORING (from all 1,700 styles)
// ============================================================================

const APPAREL_ONLY_PROMPT_CATEGORIES: ReadonlySet<PromptStyleCategoryId> = new Set([
  'mens_neckdown_tryon',
  'womens_neckdown_tryon',
  'apparel_parcel_unboxing',
  'apparel_luxury_unboxing',
  'fashion_runway_lookbook',
  'apparel_fabric_display',
]);

interface StagePromptRule {
  preferredCategories: PromptStyleCategoryId[];
  keywordPattern: RegExp;
  avoidPattern?: RegExp;
}

const STAGE_PROMPT_RULES: Record<StudioPatternStageId, StagePromptRule> = {
  curiosity: {
    preferredCategories: [
      'hook_curiosity_problem_openers',
      'hook_scroll_stop_visual',
      'viral_tiktok_hooks',
      'asmr_sensory',
      'cinematic_camera',
      'impact_reveal',
      'first_person_pov_showcase',
      'apparel_parcel_unboxing',
      'unboxing_demo_lab',
      'two_hand_studio_showcase',
    ],
    keywordPattern:
      /\b(macro|close.?up|detail|teaser|silhouette|shadow|zipper|stitch|mystery|peek|focus|zoom|hook|scroll|texture|glint|edge|unveil|partial|whisper|tactile|dramatic|reveal|curiosity|opener)\b/i,
  },
  reveal: {
    preferredCategories: [
      'unboxing_demo_lab',
      'two_hand_studio_showcase',
      'apparel_parcel_unboxing',
      'apparel_luxury_unboxing',
      'mens_neckdown_tryon',
      'womens_neckdown_tryon',
      'first_person_pov_showcase',
      'impact_reveal',
      'cinematic_camera',
    ],
    keywordPattern:
      /\b(reveal|unbox|open|pull|full|orbit|360|turn|present|display|showcase|hero|hold|show|parcel|box|front|angle|inside|compartment|unfold|try.?on)\b/i,
  },
  satisfaction: {
    preferredCategories: [
      'luxury_editorial',
      'asmr_sensory',
      'lifestyle_scene',
      'two_hand_lifestyle_demo',
      'nature_elements',
      'apparel_fabric_display',
      'fashion_runway_lookbook',
      'cinematic_camera',
    ],
    keywordPattern:
      /\b(glow|beauty|aesthetic|satisfying|golden|warm|cozy|luxury|smooth|finish|editorial|calm|sunlight|drape|radiant|silk|velvet|serene|clean|soft|elegant|polished)\b/i,
  },
  problem: {
    preferredCategories: [
      'hook_curiosity_problem_openers',
      'raw_phone_ugc_home',
      'raw_phone_outdoor_daily',
      'comedy_funny',
      'viral_tiktok_hooks',
      'first_person_pov_showcase',
      'lifestyle_scene',
    ],
    keywordPattern:
      /\b(raw|phone|handheld|daily|morning|mess|busy|real|relatable|commute|desk|home|routine|pov|ugc|quick|mirror|bed|kitchen|street|carry|everyday|authentic|candid|vlog|problem|opener|hook|clutter|rescue|struggle)\b/i,
  },
  solution: {
    preferredCategories: [
      'unboxing_demo_lab',
      'two_hand_studio_showcase',
      'two_hand_lifestyle_demo',
      'character_in_use',
      'pov_action_cinematic',
      'first_person_pov_showcase',
      'mens_neckdown_tryon',
      'womens_neckdown_tryon',
      'raw_phone_ugc_home',
    ],
    keywordPattern:
      /\b(demo|test|use|apply|action|hand|hands|how|fit|wear|pack|organize|pour|wipe|press|switch|check|feature|proof|try|hold|practical|closeup|detail|work)\b/i,
  },
  result: {
    preferredCategories: [
      'lifestyle_scene',
      'character_in_use',
      'raw_phone_outdoor_daily',
      'raw_phone_ugc_home',
      'two_hand_lifestyle_demo',
      'luxury_editorial',
      'nature_elements',
      'fashion_runway_lookbook',
    ],
    keywordPattern:
      /\b(result|clean|calm|organized|glow|confident|comfort|ready|polished|smooth|happy|effortless|fresh|outdoor|cafe|morning|sunlit|walk|daily|lifestyle|cozy|relaxed)\b/i,
  },
  visual_hook: {
    preferredCategories: [
      'hook_scroll_stop_visual',
      'hook_curiosity_problem_openers',
      'impact_reveal',
      'viral_tiktok_hooks',
      'pov_action_cinematic',
      'asmr_sensory',
      'sports_extreme_action',
      'cinematic_camera',
      'magic_fantasy',
    ],
    keywordPattern:
      /\b(hook|impact|splash|drop|macro|whip|transition|flash|spark|dramatic|kinetic|fast|snap|freeze|burst|stop|dynamic|pulse|sweep|explosion|glint|bold|scroll|opener)\b/i,
  },
  action: {
    preferredCategories: [
      'two_hand_lifestyle_demo',
      'pov_action_cinematic',
      'character_in_use',
      'two_hand_studio_showcase',
      'first_person_pov_showcase',
      'sports_extreme_action',
      'mens_neckdown_tryon',
      'womens_neckdown_tryon',
      'raw_phone_outdoor_daily',
    ],
    keywordPattern:
      /\b(action|motion|walk|move|spin|apply|pour|hold|use|try|wear|glide|sweep|dynamic|hand|hands|pov|active|grab|lift|turn|stride|routine|demo)\b/i,
  },
  beauty: {
    preferredCategories: [
      'luxury_editorial',
      'cinematic_camera',
      'nature_elements',
      'abstract_art',
      'apparel_luxury_unboxing',
      'fashion_runway_lookbook',
      'apparel_fabric_display',
      'asmr_sensory',
    ],
    keywordPattern:
      /\b(luxury|beauty|editorial|golden|velvet|silk|marble|sunlight|botanical|hero|iconic|sculpture|minimal|radiant|glamour|portrait|museum|gallery|champagne|crystal|dreamy)\b/i,
  },
};

export interface PatternStagePromptSuggestion {
  style: ReadyMadePromptStyle;
  categoryMeta: PromptStyleCategoryMeta;
  stageReasonMy: string;
}

export interface PatternStagePromptPlan {
  stage: StudioPatternStageMeta;
  stageTipMy: string;
  suggestions: PatternStagePromptSuggestion[];
}

export interface PatternPromptPlan {
  pattern: StudioPatternMeta;
  isRecommended: boolean;
  recommendedReasonMy?: string;
  stages: [PatternStagePromptPlan, PatternStagePromptPlan, PatternStagePromptPlan];
}

export interface ProductPatternPromptSuite {
  focus: ProductPromptFocusMeta;
  recommendedPatternId: StudioPatternId;
  recommendedReasonMy: string;
  patterns: [PatternPromptPlan, PatternPromptPlan, PatternPromptPlan];
}

function isMenswearProduct(haystack: string): boolean {
  return /\b(men|mens|men's|male|boyfriend|husband|menswear|boxer|polo)\b|ผู้ชาย|ของคุณผู้ชาย|အမျိုးသား/i.test(
    haystack,
  );
}

function isWomenswearProduct(haystack: string): boolean {
  return /\b(women|womens|women's|female|lady|ladies|girl|dress|skirt|blouse|crop\s*top|bra|bikini|heels|maternity|camisole)\b|ผู้หญิง|เดรส|กระโปรง|အမျိုးသမီး|ဂါဝန်|စကတ်/i.test(
    haystack,
  );
}

function scorePromptStyleForProduct(
  style: ReadyMadePromptStyle,
  product: ProductItem,
  focus: ProductPromptFocusMeta,
  profile: ReturnType<typeof detectProductPromptProfile>,
  haystack: string,
  productTokens: string[],
  isMen: boolean,
  isWomen: boolean,
): number {
  // Strict domain guard: keep clothing-only categories strictly for clothing/apparel
  const isApparel = focus.subtype === 'clothing_apparel';
  if (APPAREL_ONLY_PROMPT_CATEGORIES.has(style.styleCategory)) {
    if (!isApparel) {
      return -140;
    }
    if (style.styleCategory === 'mens_neckdown_tryon' && isWomen && !isMen) {
      return -120;
    }
    if (style.styleCategory === 'womens_neckdown_tryon' && isMen && !isWomen) {
      return -120;
    }
  }

  let score = 0;

  // Profile & catalog category affinity
  const profileRank = style.bestForProfiles.indexOf(profile.profile);
  if (profileRank !== -1) {
    const specificity = style.bestForProfiles.length <= 4 ? 10 : 4;
    score += 24 + specificity - Math.min(profileRank * 2, 12);
  }

  const categoryRank = style.bestForCategories.indexOf(product.category);
  if (categoryRank !== -1) {
    score += 10 - Math.min(categoryRank * 2, 6);
  }

  // Subtype-specific category boosts
  if (isApparel) {
    if (style.styleCategory === 'mens_neckdown_tryon' && isMen) score += 26;
    if (style.styleCategory === 'womens_neckdown_tryon' && isWomen) score += 26;
    if (
      style.styleCategory === 'apparel_parcel_unboxing' ||
      style.styleCategory === 'apparel_luxury_unboxing' ||
      style.styleCategory === 'fashion_runway_lookbook' ||
      style.styleCategory === 'apparel_fabric_display'
    ) {
      score += 18;
    }
  } else if (focus.subtype === 'skincare_makeup' || focus.subtype === 'fragrance_jewelry') {
    if (
      style.styleCategory === 'luxury_editorial' ||
      style.styleCategory === 'asmr_sensory' ||
      style.styleCategory === 'two_hand_studio_showcase' ||
      style.styleCategory === 'first_person_pov_showcase' ||
      style.styleCategory === 'raw_phone_ugc_home'
    ) {
      score += 16;
    }
  } else if (focus.subtype === 'tech_gadget' || focus.subtype === 'home_kitchen') {
    if (
      style.styleCategory === 'unboxing_demo_lab' ||
      style.styleCategory === 'two_hand_studio_showcase' ||
      style.styleCategory === 'two_hand_lifestyle_demo' ||
      style.styleCategory === 'first_person_pov_showcase' ||
      style.styleCategory === 'raw_phone_ugc_home' ||
      style.styleCategory === 'pov_action_cinematic'
    ) {
      score += 16;
    }
  } else if (focus.subtype === 'bags_accessories' || focus.subtype === 'footwear_sneakers') {
    if (
      style.styleCategory === 'two_hand_lifestyle_demo' ||
      style.styleCategory === 'two_hand_studio_showcase' ||
      style.styleCategory === 'first_person_pov_showcase' ||
      style.styleCategory === 'pov_action_cinematic' ||
      style.styleCategory === 'raw_phone_outdoor_daily' ||
      style.styleCategory === 'luxury_editorial'
    ) {
      score += 16;
    }
  } else if (focus.subtype === 'food_beverage') {
    if (
      style.styleCategory === 'asmr_sensory' ||
      style.styleCategory === 'lifestyle_scene' ||
      style.styleCategory === 'first_person_pov_showcase' ||
      style.styleCategory === 'raw_phone_ugc_home' ||
      style.styleCategory === 'impact_reveal'
    ) {
      score += 16;
    }
  }

  // Direct product token match
  const styleHaystack =
    `${style.name} ${style.bestForLabelEn} ${style.bestForLabelMy} ${style.descMy}`.toLowerCase();
  let directHits = 0;
  for (const token of productTokens) {
    if (styleHaystack.includes(token)) {
      directHits += 1;
      if (directHits >= 2) break;
    }
  }
  score += directHits * 8;

  // Deterministic gentle variety per product
  score += deterministicHash(`${product.id}:${style.id}`) % 5;

  return score;
}

function buildStagePromptReasonMy(
  stageId: StudioPatternStageId,
  categoryMeta: PromptStyleCategoryMeta,
): string {
  switch (stageId) {
    case 'curiosity':
      return `Step 1 (Curiosity) · ${categoryMeta.labelEn} ဖြင့် သိချင်စိတ်နှိုးဆွရန်`;
    case 'reveal':
      return `Step 2 (Reveal) · ${categoryMeta.labelEn} ဖြင့် Product တစ်ခုလုံး ဖော်ပြရန်`;
    case 'satisfaction':
      return `Step 3 (Satisfaction) · ${categoryMeta.labelEn} ဖြင့် ကျေနပ်ဖွယ် အလှအပပေးရန်`;
    case 'problem':
      return `Step 1 (Problem) · ${categoryMeta.labelEn} ဖြင့် လက်တွေ့လိုအပ်ချက် ပြရန်`;
    case 'solution':
      return `Step 2 (Solution) · ${categoryMeta.labelEn} ဖြင့် ဖြေရှင်းပုံ စမ်းပြရန်`;
    case 'result':
      return `Step 3 (Result) · ${categoryMeta.labelEn} ဖြင့် ရရှိမည့်ရလဒ် ပြရန်`;
    case 'visual_hook':
      return `Step 1 (Visual Hook) · ${categoryMeta.labelEn} ဖြင့် Scroll ချက်ချင်းရပ်စေရန်`;
    case 'action':
      return `Step 2 (Action) · ${categoryMeta.labelEn} ဖြင့် လက်တွေ့အသုံးပြုပုံ ပြရန်`;
    case 'beauty':
      return `Step 3 (Beauty) · ${categoryMeta.labelEn} ဖြင့် အလှဆုံး Hero Shot ပိတ်ရန်`;
  }
}

export function getProductPatternPromptSuite(
  product: ProductItem,
  perStageCount: number | 'all' = 'all',
): ProductPatternPromptSuite {
  const focus = detectProductPromptFocus(product);
  const profile = detectProductPromptProfile(product);
  const haystack = buildProductHaystack(product);
  const isMen = isMenswearProduct(haystack);
  const isWomen = isWomenswearProduct(haystack);
  const recommendation = detectRecommendedPatternForProduct(product);

  const productTokens = Array.from(
    new Set(
      haystack
        .split(/[^a-z0-9]+/)
        .filter((token) => token.length >= 4 && token !== 'with' && token !== 'from' && token !== 'pack'),
    ),
  );

  // Pre-score base product relevance once across all 1,600 styles
  const baseScored = READY_MADE_PROMPT_STYLES.map((style) => ({
    style,
    baseScore: scorePromptStyleForProduct(
      style,
      product,
      focus,
      profile,
      haystack,
      productTokens,
      isMen,
      isWomen,
    ),
    text: `${style.name} ${style.descMy} ${style.bestForLabelEn}`.toLowerCase(),
  })).filter((entry) => entry.baseScore > -50);

  const patternPlans = STUDIO_VIDEO_PATTERNS.map((pattern) => {
    const stageBoosts = [40, 34, 28, 24, 20, 16, 13, 10, 8];

    const stageSortedLists = pattern.stages.map((stage) => {
      const rule = STAGE_PROMPT_RULES[stage.id];
      const stageCandidates = baseScored.map((entry) => {
        let stageScore = entry.baseScore;
        const prefIdx = rule.preferredCategories.indexOf(entry.style.styleCategory);
        if (prefIdx !== -1) {
          stageScore += stageBoosts[prefIdx] ?? 7;
        }
        if (rule.keywordPattern.test(entry.text)) {
          stageScore += 18;
        }
        if (rule.avoidPattern?.test(entry.text)) {
          stageScore -= 25;
        }
        // Distinct tie-breaker per pattern + stage so all 3 patterns feel noticeably tailored
        stageScore +=
          deterministicHash(`${product.id}:${pattern.id}:${stage.id}:${entry.style.id}`) % 6;

        return {
          style: entry.style,
          score: stageScore,
        };
      });

      stageCandidates.sort((a, b) => b.score - a.score || a.style.number - b.style.number);
      return stageCandidates;
    }) as [
      Array<{ style: ReadyMadePromptStyle; score: number }>,
      Array<{ style: ReadyMadePromptStyle; score: number }>,
      Array<{ style: ReadyMadePromptStyle; score: number }>,
    ];

    const selectedByStage = selectStageCandidatesForPattern(
      stageSortedLists,
      (item) => item.style.id,
      (item) => item.style.styleCategory,
      perStageCount,
    );

    const stagePlans = pattern.stages.map((stage, stageIdx) => {
      const suggestions: PatternStagePromptSuggestion[] = selectedByStage[stageIdx].map(
        (candidate) => {
          const categoryMeta = getPromptStyleCategoryMeta(candidate.style.styleCategory);
          return {
            style: candidate.style,
            categoryMeta,
            stageReasonMy: buildStagePromptReasonMy(stage.id, categoryMeta),
          };
        },
      );

      return {
        stage,
        stageTipMy: buildProductStageTipMy(focus.subtype, stage.id, product),
        suggestions,
      };
    }) as [PatternStagePromptPlan, PatternStagePromptPlan, PatternStagePromptPlan];

    return {
      pattern,
      isRecommended: pattern.id === recommendation.patternId,
      recommendedReasonMy:
        pattern.id === recommendation.patternId ? recommendation.reasonMy : undefined,
      stages: stagePlans,
    };
  }) as [PatternPromptPlan, PatternPromptPlan, PatternPromptPlan];

  return {
    focus,
    recommendedPatternId: recommendation.patternId,
    recommendedReasonMy: recommendation.reasonMy,
    patterns: patternPlans,
  };
}

// ============================================================================
// VOICEOVER STYLE STAGE SCORING (from all Voiceover styles with strict micro-niche safety)
// ============================================================================

interface StageVoiceoverRule {
  preferredCategories: VoiceoverStyleCategoryId[];
  keywordPattern: RegExp;
}

const STAGE_VOICEOVER_RULES: Record<StudioPatternStageId, StageVoiceoverRule> = {
  curiosity: {
    preferredCategories: ['viral_hooks', 'comedy_category', 'story_aesthetic'],
    keywordPattern:
      /\b(wait|secret|curious|guess|mystery|hook|stop|scroll|plot|twist|shock|surprise|nobody|hidden|why|first|unbelievable|catch|secret)\b/i,
  },
  reveal: {
    preferredCategories: [
      'honest_review',
      'live_authority_vo',
      'fashion_apparel_vo',
      'beauty_wellness_vo',
      'home_lifestyle_vo',
    ],
    keywordPattern:
      /\b(unbox|reveal|detail|feature|inside|look|closer|design|demo|breakdown|first_impression|real_test|honest|check|spec|pocket|fabric|texture)\b/i,
  },
  satisfaction: {
    preferredCategories: [
      'story_aesthetic',
      'seasonal_gifting_vo',
      'honest_review',
      'beauty_wellness_vo',
      'fashion_apparel_vo',
      'home_lifestyle_vo',
    ],
    keywordPattern:
      /\b(aesthetic|worth|love|cozy|luxury|glow|calm|obsessed|favorite|treat|soft|satisfy|quiet|elevate|gift|boutique|dreamy|bestie|repurchase)\b/i,
  },
  problem: {
    preferredCategories: ['problem_selling', 'viral_hooks', 'comedy_category'],
    keywordPattern:
      /\b(problem|tired|struggle|pain|annoy|mess|hate|fix|before|stop|frustrat|hot|humid|oily|tangled|crowded|busy|lazy|broke|mistake|regret)\b/i,
  },
  solution: {
    preferredCategories: [
      'problem_selling',
      'honest_review',
      'live_authority_vo',
      'home_lifestyle_vo',
      'beauty_wellness_vo',
      'fashion_apparel_vo',
    ],
    keywordPattern:
      /\b(solution|demo|how|test|proof|works|switch|smart|try|ingredient|fabric|fit|practical|step|guide|hack|organizer|easy|quick)\b/i,
  },
  result: {
    preferredCategories: [
      'honest_review',
      'story_aesthetic',
      'live_authority_vo',
      'fashion_apparel_vo',
      'beauty_wellness_vo',
      'home_lifestyle_vo',
    ],
    keywordPattern:
      /\b(result|after|change|life_saver|daily|routine|comfort|confident|fresh|clean|easy|worth|repurchase|upgrade|all_day|smooth|relief|happy)\b/i,
  },
  visual_hook: {
    preferredCategories: ['viral_hooks', 'story_aesthetic', 'comedy_category'],
    keywordPattern:
      /\b(visual|pov|hook|stop|look|watch|instant|first|aesthetic|trend|tiktok|scroll|glow|viral|attention|bold)\b/i,
  },
  action: {
    preferredCategories: [
      'honest_review',
      'fashion_apparel_vo',
      'beauty_wellness_vo',
      'home_lifestyle_vo',
      'live_authority_vo',
      'problem_selling',
    ],
    keywordPattern:
      /\b(texture|swatch|try|wear|grwm|routine|demo|hands|feel|fit|action|move|real_wear|daily|walk|apply|pour|styling|ootd|clean)\b/i,
  },
  beauty: {
    preferredCategories: [
      'story_aesthetic',
      'seasonal_gifting_vo',
      'fashion_apparel_vo',
      'beauty_wellness_vo',
      'home_lifestyle_vo',
    ],
    keywordPattern:
      /\b(beauty|luxury|editorial|glow|vibe|aesthetic|compliment|dreamy|soft|boutique|cinematic|elevate|hero|quiet|cafe|korean|minimal)\b/i,
  },
};

const PATTERN_VOICEOVER_RULES: Record<StudioPatternId, StageVoiceoverRule> = {
  curiosity_reveal_satisfaction: {
    preferredCategories: [
      'viral_hooks',
      'story_aesthetic',
      'honest_review',
      'comedy_category',
      'seasonal_gifting_vo',
      'fashion_apparel_vo',
      'beauty_wellness_vo',
      'home_lifestyle_vo',
    ],
    keywordPattern:
      /\b(curious|secret|wait|unbox|reveal|twist|surprise|mystery|detail|discover|aesthetic|satisfy|worth|obsessed|hidden|nobody|first_impression|closer|love|cozy|repurchase)\b/i,
  },
  problem_solution_result: {
    preferredCategories: [
      'problem_selling',
      'honest_review',
      'live_authority_vo',
      'home_lifestyle_vo',
      'beauty_wellness_vo',
      'fashion_apparel_vo',
      'viral_hooks',
    ],
    keywordPattern:
      /\b(problem|solution|fix|tired|struggle|pain|mess|hack|demo|proof|works|test|before|after|result|change|life_saver|practical|upgrade|switch|relief|organizer|easy|daily|comfortable)\b/i,
  },
  visual_hook_action_beauty: {
    preferredCategories: [
      'story_aesthetic',
      'viral_hooks',
      'fashion_apparel_vo',
      'beauty_wellness_vo',
      'home_lifestyle_vo',
      'honest_review',
      'seasonal_gifting_vo',
    ],
    keywordPattern:
      /\b(visual|pov|hook|aesthetic|glow|beauty|luxury|editorial|texture|swatch|wear|grwm|ootd|vibe|dreamy|soft|boutique|cinematic|cafe|korean|compliment|elevate|trend|scroll|feel)\b/i,
  },
};

export interface PatternStageVoiceoverSuggestion {
  style: VoiceoverScriptStyle;
  categoryMeta: VoiceoverStyleCategoryMeta;
  stageReasonMy: string;
}

export interface PatternStageVoiceoverPlan {
  stage: StudioPatternStageMeta;
  stageTipMy: string;
  suggestions: PatternStageVoiceoverSuggestion[];
}

export interface PatternVoiceoverPlan {
  pattern: StudioPatternMeta;
  isRecommended: boolean;
  recommendedReasonMy?: string;
  suggestions: PatternStageVoiceoverSuggestion[];
  stages: [PatternStageVoiceoverPlan, PatternStageVoiceoverPlan, PatternStageVoiceoverPlan];
}

export interface ProductPatternVoiceoverSuite {
  focus: ProductPromptFocusMeta;
  recommendedPatternId: StudioPatternId;
  recommendedReasonMy: string;
  patterns: [PatternVoiceoverPlan, PatternVoiceoverPlan, PatternVoiceoverPlan];
}

function buildPatternVoiceoverReasonMy(
  patternId: StudioPatternId,
  categoryMeta: VoiceoverStyleCategoryMeta,
): string {
  switch (patternId) {
    case 'curiosity_reveal_satisfaction':
      return `Pattern 1 · ${categoryMeta.labelEn} လေသံဖြင့် သိချင်စိတ် → ဖော်ပြ → ကျေနပ်မှု တစ်ဆက်တည်း ပြောပြရန်`;
    case 'problem_solution_result':
      return `Pattern 2 · ${categoryMeta.labelEn} လေသံဖြင့် ပြဿနာ → ဖြေရှင်းချက် → ရလဒ် တစ်ဆက်တည်း ရှင်းပြရန်`;
    case 'visual_hook_action_beauty':
      return `Pattern 3 · ${categoryMeta.labelEn} လေသံဖြင့် Visual Hook → Action → Beauty တစ်ဆက်တည်း ဆွဲခေါ်ရန်`;
  }
}

function buildStageVoiceoverReasonMy(
  stageId: StudioPatternStageId,
  categoryMeta: VoiceoverStyleCategoryMeta,
): string {
  switch (stageId) {
    case 'curiosity':
      return `Step 1 (Curiosity) · ${categoryMeta.labelEn} လေသံဖြင့် သိချင်စိတ်ဆွဲခေါ်ရန်`;
    case 'reveal':
      return `Step 2 (Reveal) · ${categoryMeta.labelEn} လေသံဖြင့် အသေးစိတ်ဖော်ပြရန်`;
    case 'satisfaction':
      return `Step 3 (Satisfaction) · ${categoryMeta.labelEn} လေသံဖြင့် ကျေနပ်မှုနှင့် CTA ပိတ်ရန်`;
    case 'problem':
      return `Step 1 (Problem) · ${categoryMeta.labelEn} လေသံဖြင့် ဝယ်သူ့အခက်အခဲ ဖွင့်ပြောရန်`;
    case 'solution':
      return `Step 2 (Solution) · ${categoryMeta.labelEn} လေသံဖြင့် ဖြေရှင်းပုံ ရှင်းပြရန်`;
    case 'result':
      return `Step 3 (Result) · ${categoryMeta.labelEn} လေသံဖြင့် ရလဒ်နှင့် ယုံကြည်မှု ပိတ်ရန်`;
    case 'visual_hook':
      return `Step 1 (Visual Hook) · ${categoryMeta.labelEn} လေသံဖြင့် တိုတိုထိထိ စဖွင့်ရန်`;
    case 'action':
      return `Step 2 (Action) · ${categoryMeta.labelEn} လေသံဖြင့် အသုံးပြုခံစားချက် ပြောပြရန်`;
    case 'beauty':
      return `Step 3 (Beauty) · ${categoryMeta.labelEn} လေသံဖြင့် အလှအပ Mood နှင့် ပိတ်ရန်`;
  }
}

export function getProductPatternVoiceoverSuite(
  product: ProductItem,
  perStageCount: number | 'all' = 'all',
): ProductPatternVoiceoverSuite {
  const { focus, scored } = scoreVoiceoverStylesForProduct(product, VOICEOVER_SCRIPT_STYLES);
  const recommendation = detectRecommendedPatternForProduct(product);

  // Respect strict micro-niche & specialty category guards from recommendVoiceoverStylesForProduct
  const safePool = scored.filter((item) => !item.hasStrictMismatch && item.score > -20);
  const fallbackPool = safePool.length >= 18 ? safePool : scored.filter((item) => item.score > -40);

  // Pattern-level ranked lists (one complete list per Pattern, distinct on initial pages across the 3 Patterns)
  const patternBoosts = [30, 24, 19, 15, 12, 9, 7, 5];
  const patternSortedLists = STUDIO_VIDEO_PATTERNS.map((pattern) => {
    const rule = PATTERN_VOICEOVER_RULES[pattern.id];
    const candidates = fallbackPool.map((entry) => {
      let patternScore = entry.score;
      const prefIdx = rule.preferredCategories.indexOf(entry.style.category);
      if (prefIdx !== -1) {
        patternScore += patternBoosts[prefIdx] ?? 4;
      }
      const sigText =
        `${entry.style.id} ${entry.style.name} ${entry.style.descMy} ${entry.style.aiDirectionHint}`.toLowerCase();
      if (rule.keywordPattern.test(sigText)) {
        patternScore += 18;
      }
      patternScore +=
        deterministicHash(`${product.id}:pattern:${pattern.id}:${entry.style.id}`) % 5;

      return {
        style: entry.style,
        score: patternScore,
      };
    });

    candidates.sort((a, b) => b.score - a.score || a.style.number - b.style.number);
    return candidates;
  }) as [
    Array<{ style: VoiceoverScriptStyle; score: number }>,
    Array<{ style: VoiceoverScriptStyle; score: number }>,
    Array<{ style: VoiceoverScriptStyle; score: number }>,
  ];

  const selectedByPattern = selectStageCandidatesForPattern(
    patternSortedLists,
    (item) => item.style.id,
    (item) => item.style.category,
    perStageCount,
    STUDIO_PATTERN_VOICEOVER_PAGE_SIZE,
  );

  const patternPlans = STUDIO_VIDEO_PATTERNS.map((pattern, patternIdx) => {
    const stageBoosts = [34, 26, 20, 16, 12, 9];

    const stageSortedLists = pattern.stages.map((stage) => {
      const rule = STAGE_VOICEOVER_RULES[stage.id];
      const stageCandidates = fallbackPool.map((entry) => {
        let stageScore = entry.score;
        const prefIdx = rule.preferredCategories.indexOf(entry.style.category);
        if (prefIdx !== -1) {
          stageScore += stageBoosts[prefIdx] ?? 6;
        }
        const sigText =
          `${entry.style.id} ${entry.style.name} ${entry.style.descMy} ${entry.style.aiDirectionHint}`.toLowerCase();
        if (rule.keywordPattern.test(sigText)) {
          stageScore += 18;
        }
        stageScore +=
          deterministicHash(`${product.id}:${pattern.id}:${stage.id}:${entry.style.id}`) % 5;

        return {
          style: entry.style,
          score: stageScore,
        };
      });

      stageCandidates.sort((a, b) => b.score - a.score || a.style.number - b.style.number);
      return stageCandidates;
    }) as [
      Array<{ style: VoiceoverScriptStyle; score: number }>,
      Array<{ style: VoiceoverScriptStyle; score: number }>,
      Array<{ style: VoiceoverScriptStyle; score: number }>,
    ];

    const selectedByStage = selectStageCandidatesForPattern(
      stageSortedLists,
      (item) => item.style.id,
      (item) => item.style.category,
      perStageCount,
    );

    const stagePlans = pattern.stages.map((stage, stageIdx) => {
      const suggestions: PatternStageVoiceoverSuggestion[] = selectedByStage[stageIdx].map(
        (candidate) => {
          const categoryMeta = getVoiceoverCategoryMeta(candidate.style.category);
          return {
            style: candidate.style,
            categoryMeta,
            stageReasonMy: buildStageVoiceoverReasonMy(stage.id, categoryMeta),
          };
        },
      );

      return {
        stage,
        stageTipMy: buildProductStageTipMy(focus.subtype, stage.id, product),
        suggestions,
      };
    }) as [PatternStageVoiceoverPlan, PatternStageVoiceoverPlan, PatternStageVoiceoverPlan];

    const patternSuggestions: PatternStageVoiceoverSuggestion[] = selectedByPattern[patternIdx].map(
      (candidate) => {
        const categoryMeta = getVoiceoverCategoryMeta(candidate.style.category);
        return {
          style: candidate.style,
          categoryMeta,
          stageReasonMy: buildPatternVoiceoverReasonMy(pattern.id, categoryMeta),
        };
      },
    );

    return {
      pattern,
      isRecommended: pattern.id === recommendation.patternId,
      recommendedReasonMy:
        pattern.id === recommendation.patternId ? recommendation.reasonMy : undefined,
      suggestions: patternSuggestions,
      stages: stagePlans,
    };
  }) as [PatternVoiceoverPlan, PatternVoiceoverPlan, PatternVoiceoverPlan];

  return {
    focus,
    recommendedPatternId: recommendation.patternId,
    recommendedReasonMy: recommendation.reasonMy,
    patterns: patternPlans,
  };
}
