import { Type } from '@google/genai';
import {
  PROMPT_STYLE_CATEGORIES,
  READY_MADE_PROMPT_STYLES,
  detectProductPromptProfile,
  getPromptStyleCategoryMeta,
  type PromptStyleCategoryId,
  type PromptStyleId,
} from '../src/lib/promptStyleLibrary.ts';
import {
  getStudioPatternStageMeta,
  isValidStudioPatternId,
  isValidStudioPatternStageId,
  type StudioPatternId,
  type StudioPatternStageId,
} from '../src/lib/studioPatternSuggestions.ts';
import type { ProductItem } from '../src/types.ts';
import { generateStructuredJsonStream } from './gemini.ts';

export interface AiStylePromptPayload {
  prompt: string;
  fitNoteMy: string;
  angleLabel: string;
  styleId: PromptStyleId;
  styleName: string;
  productTypeMy: string;
  productTypeEn: string;
  generatedAt: string;
}

export interface GenerateAiStylePromptInput {
  product: ProductItem;
  styleId: PromptStyleId;
  hasReferenceImage: boolean;
  customNote?: string;
  previousPrompt?: string;
  patternId?: StudioPatternId;
  stageId?: StudioPatternStageId;
}

export interface AiCategoryPromptPayload {
  prompt: string;
  fitNoteMy: string;
  angleLabel: string;
  categoryId: PromptStyleCategoryId;
  categoryLabelEn: string;
  categoryLabelMy: string;
  productTypeMy: string;
  productTypeEn: string;
  generatedAt: string;
}

export interface GenerateAiCategoryPromptInput {
  product: ProductItem;
  categoryId: PromptStyleCategoryId;
  hasReferenceImage: boolean;
  customNote?: string;
  previousPrompts?: string[];
}

const VALID_STYLE_IDS = new Set<string>(READY_MADE_PROMPT_STYLES.map((s) => s.id));
const VALID_CATEGORY_IDS = new Set<string>(PROMPT_STYLE_CATEGORIES.map((c) => c.id));

export const CATEGORY_DIRECTOR_GUIDANCE: Record<PromptStyleCategoryId, string> = {
  natural_phone_hooks:
    'Create a fast, instant 0-3 second scroll-stopping smartphone opening hook filmed by a real person (such as pulling the product out of a bag or pocket, sliding it into frame, quick candid hand reveal, or an immediate relatable movement that grabs curiosity right away).',
  raw_phone_ugc:
    'Create an authentic, unscripted everyday smartphone clip filmed casually by a real person at home, bedroom, study desk, kitchen, balcony, cafe table, or sidewalk using only real natural daylight or everyday room light.',
  first_person_pov:
    'Create a genuine eyes-down first-person POV smartphone clip filmed from the creator’s own viewpoint as their real hand(s) reach for, pick up, hold, test, or use the product in a natural daily moment.',
  two_hand_demo:
    'Create a close hands-on smartphone demo, parcel unboxing, opening, or crisp natural ASMR sound/texture interaction using two real human hands on an everyday home surface near the phone camera and microphone.',
  apparel_tryon:
    'Create a candid bedroom mirror or natural daylight apparel try-on clip filmed on a smartphone showing real fabric drape, fit, and movement, STRICTLY cropped neck-down / below the chin (100% faceless, zero face visible).',
  psych_zeigarnik_loop:
    'Apply the Zeigarnik Effect (Open-Loop psychology) in a 100% real-person smartphone clip: begin mid-action or partially concealed/incomplete (slowly emerging from shadow into window light, half-opened box/cap, pausing right before full reveal) so the viewer’s brain stays hooked to watch the completion.',
  psych_pattern_interrupt:
    'Apply the Pattern Interrupt psychological effect in a 100% real-person smartphone clip: disrupt autopilot TikTok scrolling with an unexpected yet completely natural real-world phone moment (blur-to-tap-focus snap, hand pulling away from lens, sudden orientation flip, or crisp candid motion switch).',
  psych_dopamine_reward:
    'Apply the Dopamine Reward Reveal psychological effect in a 100% real-person smartphone clip: build 1-2 seconds of tactile everyday anticipation that resolves into a visibly satisfying real-life payoff (clean click, smooth application/glide, neat fit snap, or crisp texture reveal).',
  psych_motion_parallax:
    'Apply Motion Parallax & Depth psychology in a 100% real-person smartphone clip: move the handheld phone smoothly past a real nearby foreground object (mug edge, doorway, book corner, curtain, or plant leaf) to create natural 3D depth toward the product.',
  psych_sensory_resonance:
    'Apply Sensory & Calm Resonance psychology in a 100% real-person smartphone clip: capture a quiet, grounding, tactile everyday moment (soft sunlit curtains, warm morning desk light, slow finger trace on texture, calm unhurried pacing) that feels soothing to watch.',
  psych_micro_story:
    'Apply Micro-Story (Cause & Effect) psychology in a 100% real-person smartphone clip: show a relatable 3-5 second everyday trigger or tiny real-life inconvenience naturally leading into reaching for and using the product with an immediate visible outcome.',
};

const SMARTPHONE_UGC_SYSTEM_INSTRUCTION = `You are a 100% Real-Person Smartphone UGC Video Prompt Director for authentic everyday TikTok product videos.
Your ONLY task is to write ONE simple, natural, unscripted-feeling one-line English sentence prompt that looks like a real ordinary person filmed the exact product on their own smartphone in everyday life.

Strict Authenticity Rules:
1. The prompt MUST be a SINGLE clean English sentence (one line, 28-55 words, zero line breaks, zero bullet points, zero quotes, zero technical camera specs like "8K, f/1.8, Octane Render").
2. It MUST explicitly refer to "the exact reference image" or "the exact product in the reference image" because the user will attach the reference product photo.
3. It MUST explicitly preserve the original product design, logo, colors, shape, and packaging completely unchanged and intact.
4. ALWAYS shoot like a real person using a smartphone: handheld phone camera with natural slight hand micro-shake, or phone casually propped against a book/mirror/desk, lit ONLY by natural window daylight, everyday indoor room light, warm bedside lamp, or real outdoor daylight, with real human skin/hand texture and an authentic lived-in home, bedroom, kitchen, study desk, cafe table, or street background.
5. STRICTLY FORBIDDEN (NEVER use any of these concepts or words): cinematic, commercial, studio spotlight, floating particles, dramatic slow-motion, orbiting camera, glowing effects, levitating, luxury salon, hologram, pedestal, plinth, VFX, 3D render, ghost mannequin, runway, slow-mo splash, editorial studio, sparkling magic trails.
6. If the selected style or category is a neck-down apparel mirror try-on, keep the framing strictly below the chin/neck (faceless, no face visible).
7. Never invent fake brand names or alter the product itself.

Reference Quality Examples (match this exact natural real-person smartphone UGC feel):
- "Filmed casually on a handheld smartphone by a real person near a sunlit bedroom window, holding and gently turning the exact product from the reference image between both hands with natural daylight and subtle handheld movement over a lived-in wooden dresser, preserving the original product design, logo, colors, and packaging completely unchanged."
- "A first-person smartphone clip where a real person reaches onto their everyday study desk to pick up and inspect the exact product in the reference image under soft natural room daylight, tilting it closer so the true texture and size show naturally while keeping the original product design, colors, logo, and packaging completely intact."
- "A propped smartphone recording in a bright lived-in home kitchen as real human hands slice open a delivery parcel and lift out the exact product from the reference image onto the everyday counter in natural window light, showing real casual hand motion while preserving the original product design, logo, colors, and packaging perfectly."`;

export function isValidPromptStyleId(value: unknown): value is PromptStyleId {
  return typeof value === 'string' && VALID_STYLE_IDS.has(value);
}

export function isValidPromptStyleCategoryId(value: unknown): value is PromptStyleCategoryId {
  return typeof value === 'string' && VALID_CATEGORY_IDS.has(value);
}

export function normalizeOneLinePrompt(raw: string): string {
  return raw
    .replace(/[\r\n]+/g, ' ')
    .replace(/^["'`]+|["'`]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function generateCustomStylePromptWithAi(
  input: GenerateAiStylePromptInput
): Promise<AiStylePromptPayload> {
  if (!input.hasReferenceImage) {
    throw new Error('REFERENCE_IMAGE_REQUIRED');
  }

  const style = READY_MADE_PROMPT_STYLES.find((s) => s.id === input.styleId);
  if (!style) {
    throw new Error('INVALID_PROMPT_STYLE');
  }

  const profile = detectProductPromptProfile(input.product);
  const productTitleEn = input.product.clearTitle?.en?.trim() || input.product.thaiTitle.trim();
  const productTitleMy = input.product.clearTitle?.my?.trim() || '';
  const whatItIsEn = input.product.whatItIs?.en?.trim() || '';
  const categoryEn = input.product.categoryLabel?.en?.trim() || profile.labelEn;
  const customNote = (input.customNote ?? '').trim().slice(0, 240);
  const previousPrompt = (input.previousPrompt ?? '').trim().slice(0, 600);
  const patternStageMeta =
    isValidStudioPatternId(input.patternId) &&
    (!input.stageId || isValidStudioPatternStageId(input.stageId))
      ? getStudioPatternStageMeta(input.patternId, input.stageId)
      : null;

  const contents = [
    `Selected Style: #${style.number} ${style.name} (${style.descMy})`,
    `Style Best-Fit Context: ${style.bestForLabelEn}`,
    patternStageMeta
      ? `Video Narrative Pattern & Stage Role: Pattern "${patternStageMeta.pattern.titleEn}" → Step ${patternStageMeta.stage.stepNumber} (${patternStageMeta.stage.labelEn}). ${patternStageMeta.stage.promptGoalEn} Keep it 100% grounded like a real person filming naturally on their smartphone.`
      : null,
    `Product Category: ${categoryEn} (Profile: ${profile.labelEn})`,
    `Product Name: ${productTitleEn}${productTitleMy ? ` (${productTitleMy})` : ''}`,
    whatItIsEn ? `Product Summary: ${whatItIsEn}` : null,
    customNote ? `User Extra Direction: ${customNote}` : null,
    previousPrompt
      ? `Previous Prompt (write a FRESH, noticeably different everyday smartphone UGC variation while keeping the same style and one-line simplicity): ${previousPrompt}`
      : null,
    `Return valid JSON matching the schema with:
- "prompt": one single clean English sentence describing a real person filming this exact product on their smartphone.
- "fitNoteMy": one short natural Burmese sentence explaining how this real-life smartphone clip highlights this specific product.
- "angleLabel": short 2-4 word English label describing the natural filming angle (e.g. "Window Daylight Hold", "Desk Two-Hand Demo", "Mirror Fit Check").`,
  ]
    .filter(Boolean)
    .join('\n');

  const rawResult = await generateStructuredJsonStream<{
    prompt?: string;
    fitNoteMy?: string;
    angleLabel?: string;
  }>({
    label: 'STYLE_PROMPT_AI',
    contents,
    timeoutMs: 25000,
    config: {
      systemInstruction: SMARTPHONE_UGC_SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          prompt: {
            type: Type.STRING,
            description:
              'Single natural one-line English sentence prompt referencing the exact reference image and keeping the original product completely unchanged.',
          },
          fitNoteMy: {
            type: Type.STRING,
            description:
              'One concise Burmese sentence explaining why this AI-tailored prompt fits this product and style.',
          },
          angleLabel: {
            type: Type.STRING,
            description: 'Short 2-4 word English label for this visual direction.',
          },
        },
        required: ['prompt', 'fitNoteMy', 'angleLabel'],
      },
    },
  });

  const cleanPrompt = normalizeOneLinePrompt(String(rawResult.prompt ?? ''));
  if (!cleanPrompt || cleanPrompt.length < 24) {
    throw new Error('STYLE_PROMPT_AI_EMPTY_RESPONSE');
  }

  const fitNoteMy =
    normalizeOneLinePrompt(String(rawResult.fitNoteMy ?? '')) ||
    `${profile.labelMy} အတွက် ${style.name} စတိုင်ဖြင့် AI မှ သီးသန့်ဖန်တီးပေးထားသော Prompt ဖြစ်ပါသည်။`;
  const angleLabel =
    normalizeOneLinePrompt(String(rawResult.angleLabel ?? '')).slice(0, 48) ||
    'AI Tailored Direction';

  return {
    prompt: cleanPrompt,
    fitNoteMy,
    angleLabel,
    styleId: style.id,
    styleName: style.name,
    productTypeMy: profile.labelMy,
    productTypeEn: profile.labelEn,
    generatedAt: new Date().toISOString(),
  };
}

export async function generateCategoryRandomPromptWithAi(
  input: GenerateAiCategoryPromptInput
): Promise<AiCategoryPromptPayload> {
  if (!input.hasReferenceImage) {
    throw new Error('REFERENCE_IMAGE_REQUIRED');
  }

  if (!isValidPromptStyleCategoryId(input.categoryId)) {
    throw new Error('INVALID_PROMPT_CATEGORY');
  }

  const categoryMeta = getPromptStyleCategoryMeta(input.categoryId);
  const categoryGuidance = CATEGORY_DIRECTOR_GUIDANCE[input.categoryId];
  const profile = detectProductPromptProfile(input.product);
  const productTitleEn = input.product.clearTitle?.en?.trim() || input.product.thaiTitle.trim();
  const productTitleMy = input.product.clearTitle?.my?.trim() || '';
  const whatItIsEn = input.product.whatItIs?.en?.trim() || '';
  const productCategoryEn = input.product.categoryLabel?.en?.trim() || profile.labelEn;
  const customNote = (input.customNote ?? '').trim().slice(0, 240);
  const previousPrompts = Array.isArray(input.previousPrompts)
    ? input.previousPrompts
        .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
        .map((item) => item.trim().slice(0, 600))
        .slice(0, 6)
    : [];
  const randomNonce = `${Date.now().toString(36)}-${Math.floor(Math.random() * 999_999)}`;

  const contents = [
    `Mode: FREESTYLE AI RANDOM GENERATION BY CATEGORY (Do NOT copy or mimic any preset ready-made style template — invent a completely fresh, original, spontaneous everyday real-person smartphone scene tailored specifically to this category and product).`,
    `Target Prompt Category: ${categoryMeta.labelEn} (${categoryMeta.labelMy})`,
    `Category Creative Direction: ${categoryGuidance}`,
    input.categoryId === 'apparel_tryon'
      ? `Mandatory Neck-Down Rule: The shot MUST be cropped strictly below the chin/neck (100% faceless, no face visible at all).`
      : null,
    `Product Category: ${productCategoryEn} (Profile: ${profile.labelEn})`,
    `Product Name: ${productTitleEn}${productTitleMy ? ` (${productTitleMy})` : ''}`,
    whatItIsEn ? `Product Summary: ${whatItIsEn}` : null,
    customNote ? `User Extra Direction: ${customNote}` : null,
    `Creative Variation Seed: ${randomNonce} (Use this to freely pick a fresh everyday room/outdoor spot, time-of-day natural light, phone hold/prop style, and natural human hand action that feels surprising and authentic).`,
    previousPrompts.length > 0
      ? `Previously Generated Prompts in this Category (MUST invent a noticeably different location, camera movement, opening action, and everyday moment — do NOT repeat these):\n${previousPrompts.map((p, idx) => `${idx + 1}. ${p}`).join('\n')}`
      : null,
    `Return valid JSON matching the schema with:
- "prompt": one single clean English sentence describing a brand-new, spontaneous real-person smartphone clip matching this category and referencing the exact product in the reference image unchanged.
- "fitNoteMy": one short natural Burmese sentence explaining how this random AI concept uses the "${categoryMeta.labelEn}" approach to fit this product.
- "angleLabel": short 2-4 word English label naming the fresh random angle you invented (e.g. "Balcony Breeze Reveal", "Desk Tap Focus Snap", "Morning Mug Parallax").`,
  ]
    .filter(Boolean)
    .join('\n');

  const rawResult = await generateStructuredJsonStream<{
    prompt?: string;
    fitNoteMy?: string;
    angleLabel?: string;
  }>({
    label: 'CATEGORY_RANDOM_PROMPT_AI',
    contents,
    timeoutMs: 25000,
    config: {
      systemInstruction: SMARTPHONE_UGC_SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          prompt: {
            type: Type.STRING,
            description:
              'Single natural one-line English sentence prompt invented freely for the chosen category, referencing the exact reference image and keeping the original product completely unchanged.',
          },
          fitNoteMy: {
            type: Type.STRING,
            description:
              'One concise Burmese sentence explaining how this AI random concept fits the selected category and product.',
          },
          angleLabel: {
            type: Type.STRING,
            description: 'Short 2-4 word English label naming this spontaneous smartphone shot concept.',
          },
        },
        required: ['prompt', 'fitNoteMy', 'angleLabel'],
      },
    },
  });

  const cleanPrompt = normalizeOneLinePrompt(String(rawResult.prompt ?? ''));
  if (!cleanPrompt || cleanPrompt.length < 24) {
    throw new Error('STYLE_PROMPT_AI_EMPTY_RESPONSE');
  }

  const fitNoteMy =
    normalizeOneLinePrompt(String(rawResult.fitNoteMy ?? '')) ||
    `${profile.labelMy} အတွက် ${categoryMeta.labelEn} Category ပေါ်မူတည်၍ AI မှ Random ဖန်တီးပေးထားသော Prompt ဖြစ်ပါသည်။`;
  const angleLabel =
    normalizeOneLinePrompt(String(rawResult.angleLabel ?? '')).slice(0, 48) ||
    'AI Random Concept';

  return {
    prompt: cleanPrompt,
    fitNoteMy,
    angleLabel,
    categoryId: categoryMeta.id,
    categoryLabelEn: categoryMeta.labelEn,
    categoryLabelMy: categoryMeta.labelMy,
    productTypeMy: profile.labelMy,
    productTypeEn: profile.labelEn,
    generatedAt: new Date().toISOString(),
  };
}
