import type { ProductItem } from '../types';
import { detectProductPromptFocus, type ProductPromptSubtype } from './promptStyleLibrary';

export type OnScreenTextFocusBucket =
  | 'beauty_skincare'
  | 'fashion_apparel'
  | 'home_kitchen'
  | 'gadget_tech'
  | 'food_beverage'
  | 'pet_care'
  | 'general_daily';

export type OnScreenTextCategoryId =
  | 'daily_routine'
  | 'stealth_ugc'
  | 'friction_relief'
  | 'aesthetic_watch';

export type OnScreenTextLineCountId = 'lines_4' | 'lines_5' | 'lines_6';

export type OnScreenTextAnimationMode = 'stack_down' | 'replace_in_place';

export type OnScreenTextStyleId =
  | 'ost_quick_morning'
  | 'ost_midday_reset'
  | 'ost_after_work_tired'
  | 'ost_night_winddown'
  | 'ost_quiet_carry'
  | 'ost_honest_diary'
  | 'ost_friend_whisper'
  | 'ost_small_annoyance'
  | 'ost_weather_survival'
  | 'ost_skeptic_regular'
  | 'ost_soft_pov'
  | 'ost_subtle_curiosity';

export interface OnScreenTextCategoryMeta {
  id: OnScreenTextCategoryId;
  labelEn: string;
  labelMy: string;
}

export interface OnScreenTextLineCountMeta {
  id: OnScreenTextLineCountId;
  count: 4 | 5 | 6;
  labelEn: string;
  labelMy: string;
  secondsRange: string;
  targetSeconds: number;
}

export interface OnScreenTextStyleDefinition {
  id: OnScreenTextStyleId;
  number: number;
  category: OnScreenTextCategoryId;
  name: string;
  nameMy: string;
  descMy: string;
  vibeTagEn: string;
  defaultAnimation: OnScreenTextAnimationMode;
  bestFocuses: OnScreenTextFocusBucket[];
  aiDirectionHint: string;
  exampleFlowMy: string;
}

export const ON_SCREEN_TEXT_CATEGORIES: OnScreenTextCategoryMeta[] = [
  {
    id: 'daily_routine',
    labelEn: 'Daily Moments',
    labelMy: 'နေ့စဉ်အချိန်အခါ',
  },
  {
    id: 'stealth_ugc',
    labelEn: 'Stealth UGC',
    labelMy: 'ကြော်ငြာမဆန်တဲ့ UGC',
  },
  {
    id: 'friction_relief',
    labelEn: 'Friction → Relief',
    labelMy: 'အခက်အခဲ → သက်သာရာ',
  },
  {
    id: 'aesthetic_watch',
    labelEn: 'POV & Watch-Time',
    labelMy: 'POV နှင့် ဆွဲဆောင်မှု',
  },
];

export const ON_SCREEN_TEXT_LINE_COUNTS: OnScreenTextLineCountMeta[] = [
  {
    id: 'lines_4',
    count: 4,
    labelEn: '4 Lines',
    labelMy: '၄ ကြောင်း (~8s)',
    secondsRange: '6–8s',
    targetSeconds: 7,
  },
  {
    id: 'lines_5',
    count: 5,
    labelEn: '5 Lines',
    labelMy: '၅ ကြောင်း (~10s)',
    secondsRange: '8–10s',
    targetSeconds: 9,
  },
  {
    id: 'lines_6',
    count: 6,
    labelEn: '6 Lines',
    labelMy: '၆ ကြောင်း (~12s)',
    secondsRange: '10–12s',
    targetSeconds: 11,
  },
];

export const ON_SCREEN_TEXT_STYLES: OnScreenTextStyleDefinition[] = [
  {
    id: 'ost_midday_reset',
    number: 1,
    category: 'daily_routine',
    name: 'Midday Reset',
    nameMy: 'နေ့လယ် ပြန်လန်းဆန်းချိန်',
    descMy: 'နေ့လယ် အဆီပြန်/ပင်ပန်းချိန် ခဏလေးနဲ့ ပြန်သပ်ရပ်သွားတဲ့ နေ့စဉ်ခံစားချက်',
    vibeTagEn: 'Midday Refresh',
    defaultAnimation: 'stack_down',
    bestFocuses: ['beauty_skincare', 'fashion_apparel', 'food_beverage', 'gadget_tech'],
    aiDirectionHint:
      'Midday Reset vibe: Open with a real midday slump/oiliness/fatigue moment (around noon/afternoon), mention why heavy fixes fail, show the gentle quick step with the product, and end with quiet instant freshness and relief.',
    exampleFlowMy: 'နေ့လယ်ရောက်တော့ မကြည်တော့ဘူး → ဖွဖွလေးပြန်ညှိလိုက်တာ → ခဏလေးနဲ့ ပြန်လန်းသွားတာပဲ',
  },
  {
    id: 'ost_after_work_tired',
    number: 2,
    category: 'daily_routine',
    name: 'After-Work / Tired Vibe',
    nameMy: 'အလုပ်ဆင်းချိန် ပင်ပန်းနေတုန်း',
    descMy: 'အလုပ်ပြီးလို့ ပင်ပန်းနေပေမယ့် အမြန်ပြန်လန်း/အဆင်ပြေသွားတဲ့ ညနေခင်းဇာတ်ကြောင်း',
    vibeTagEn: 'Evening Relief',
    defaultAnimation: 'stack_down',
    bestFocuses: ['beauty_skincare', 'home_kitchen', 'gadget_tech', 'general_daily'],
    aiDirectionHint:
      'After-Work / Tired Vibe: Open with post-work exhaustion and zero time/energy for a full routine, show the effortless low-energy fix using the product, and end with feeling refreshed or relieved without extra hassle.',
    exampleFlowMy: 'အလုပ်ပြီးလို့ ပင်ပန်းနေပေမယ့် အပြင်သွားစရာရှိသေးတယ် → အချိန်မရှိတော့ ဒါလေးနဲ့ပဲ ညှိလိုက်တာ → ပြန်လန်းသွားရော',
  },
  {
    id: 'ost_quick_morning',
    number: 3,
    category: 'daily_routine',
    name: 'Quick Morning / Low-Effort',
    nameMy: 'မနက်ခင်း အမြန်ပြင်ဆင်ချိန်',
    descMy: 'မနက်အလုပ်သွားခါနီး အချိန်မလောက်ချိန် လွယ်လွယ်ကူကူ အဆင်ပြေသွားပုံ',
    vibeTagEn: '5-Min Morning',
    defaultAnimation: 'stack_down',
    bestFocuses: ['beauty_skincare', 'fashion_apparel', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Quick Morning / Low-Effort Vibe: Open with a rushed morning before work/class with minimal prep time, note one practical daily worry (heat, wrinkles, rush, clutter), show the quick effortless step with the product, and close on calm everyday reliability.',
    exampleFlowMy: 'မနက်ခင်း ပြင်ချိန်များများမရှိဘူး → ဒါလေးနဲ့ပဲ အမြန်လုပ်ပြီး ထွက်လာလိုက်တာ → တစ်နေကုန် အဆင်ပြေနေတာပဲ',
  },
  {
    id: 'ost_night_winddown',
    number: 4,
    category: 'daily_routine',
    name: 'Night Wind-Down (8:30 PM)',
    nameMy: 'ညဘက် အနားယူချိန် (8:30 PM)',
    descMy: 'ည ၈:၃၀ လောက် အိမ်ပြန်ရောက် အေးအေးဆေးဆေး ကိုယ့်ကိုယ်ကိုယ် ဂရုစိုက်တဲ့ခံစားချက်',
    vibeTagEn: 'Cozy Night',
    defaultAnimation: 'replace_in_place',
    bestFocuses: ['beauty_skincare', 'home_kitchen', 'food_beverage', 'pet_care'],
    aiDirectionHint:
      'Late-Evening / 8:30 PM Wind-Down Vibe: Slow, soothing, intimate tone after a long day at home. Describe unwinding quietly, using the product as a comforting small ritual, and ending on peaceful satisfaction before rest.',
    exampleFlowMy: 'ည ၈ နာရီခွဲလောက် အိမ်ပြန်ရောက်ပြီ → တစ်နေကုန်ပင်ပန်းသမျှ ဒါလေးနဲ့ပဲ အေးအေးဆေးဆေးဖြေလိုက်တယ်',
  },
  {
    id: 'ost_quiet_carry',
    number: 5,
    category: 'stealth_ugc',
    name: 'Quiet Carry / Everyday Habit',
    nameMy: 'အိတ်ထဲ/အနားမှာ အမြဲဆောင်ထားတာ',
    descMy: 'ဘာမှအများကြီးမသယ်ဘဲ ဒါလေးတစ်ခုပဲ အမြဲဆောင်ထားမိတဲ့ သဘာဝကျတဲ့ယုံကြည်မှု',
    vibeTagEn: 'Minimal Essential',
    defaultAnimation: 'stack_down',
    bestFocuses: ['beauty_skincare', 'fashion_apparel', 'gadget_tech', 'general_daily'],
    aiDirectionHint:
      'Quiet / Relatable Carry Vibe: Minimalist everyday companion feel ("I never carry much in my bag / keep much on my desk, just this one piece..."). Show how easy it is to reach for anytime, and end with genuine quiet loyalty ("Still love using it every day").',
    exampleFlowMy: 'အိတ်ထဲမှာ ဘာမှအများကြီး ထည့်မသွားဘူး → ဒါလေးတစ်ခုပဲ အမြဲပါတယ် → ဝယ်ထားမိတာ အခုထိ သုံးလို့ကောင်းနေတုန်းပဲ',
  },
  {
    id: 'ost_honest_diary',
    number: 6,
    category: 'stealth_ugc',
    name: 'Honest Diary / Micro-Story',
    nameMy: 'နေ့စဉ်မှတ်တမ်း ဇာတ်ကြောင်းတို',
    descMy: 'ကိုယ့်နေ့စဉ်မှတ်တမ်းလို ရိုးရိုးသားသား ပြောပြရင်း ကြည့်သူကို ယုံကြည်စိတ်ဝင်စေတဲ့ပုံစံ',
    vibeTagEn: 'Daily Journal',
    defaultAnimation: 'stack_down',
    bestFocuses: ['general_daily', 'beauty_skincare', 'home_kitchen', 'fashion_apparel'],
    aiDirectionHint:
      'Honest Personal Diary Micro-Story: Reads like an authentic personal journal caption—zero sales language, tiny grounded real-life observation, what quietly changed after adding this item to daily life, ending with an understated personal takeaway.',
    exampleFlowMy: 'အရင်က ဒီလိုဟာတွေ သိပ်မသုံးဖြစ်ဘူး → တစ်ခါစမ်းသုံးကြည့်မိရာကနေ → အခုတော့ နေ့တိုင်းလိုလို လက်ကမချဖြစ်တော့ဘူး',
  },
  {
    id: 'ost_friend_whisper',
    number: 7,
    category: 'stealth_ugc',
    name: 'Friend-to-Friend Note',
    nameMy: 'သူငယ်ချင်းကို ပြောပြသလို စာတို',
    descMy: 'ကြော်ငြာလိုမဟုတ်ဘဲ ရင်းနှီးတဲ့သူငယ်ချင်းကို တိုးတိုးလေး မျှဝေသလို နွေးထွေးတဲ့လေသံ',
    vibeTagEn: 'Warm Bestie Note',
    defaultAnimation: 'replace_in_place',
    bestFocuses: ['beauty_skincare', 'fashion_apparel', 'food_beverage', 'general_daily'],
    aiDirectionHint:
      'Friend-to-Friend Whisper: Warm, candid, understated Burmese tone like texting a close friend about something that genuinely worked for you. Avoid hype adjectives; use small specific sensory details and end calmly without pushing to buy.',
    exampleFlowMy: 'မေးနေကြတဲ့သူတွေများလို့ ကိုယ်တကယ်သုံးနေတာလေး ပြပေးမယ် → အထူကြီးမဟုတ်ဘဲ ပေါ့ပေါ့လေးနဲ့ အဆင်ပြေတယ်',
  },
  {
    id: 'ost_small_annoyance',
    number: 8,
    category: 'friction_relief',
    name: 'Small Annoyance → Quiet Fix',
    nameMy: 'နေ့စဉ် စိတ်ရှုပ်စရာလေး ဖြေရှင်းချက်',
    descMy: 'လူတိုင်းကြုံနေကျ အသေးစားစိတ်ရှုပ်စရာလေးကို ပြောပြပြီး လွယ်လွယ်လေး ပြေလည်သွားပုံ',
    vibeTagEn: 'Micro-Friction Fix',
    defaultAnimation: 'stack_down',
    bestFocuses: ['home_kitchen', 'gadget_tech', 'pet_care', 'general_daily'],
    aiDirectionHint:
      'Subconscious Priming via Micro-Friction: Start with a real, tiny everyday annoyance viewers immediately nod at (never exaggerate or invent fake problems), transition smoothly into the effortless physical action of the product, and end on calm visual/mental relief.',
    exampleFlowMy: 'နေ့တိုင်း ဒီနေရာလေးက နည်းနည်းစိတ်ရှုပ်ရတယ် → ဒါလေးပြောင်းသုံးကြည့်လိုက်မှ → တကယ်ပဲ လုပ်ရကိုင်ရ ပေါ့သွားတာ',
  },
  {
    id: 'ost_weather_survival',
    number: 9,
    category: 'friction_relief',
    name: 'Heat & Humidity Proof',
    nameMy: 'ပူအိုက်/စိုထိုင်း ရာသီဥတုခံနိုင်ရည်',
    descMy: 'ထိုင်း/မြန်မာ ရာသီဥတုပူအိုက်မှုကြားမှာတောင် တစ်နေကုန် စိတ်အေးရတဲ့ လက်တွေ့ခံစားချက်',
    vibeTagEn: 'Hot Weather Test',
    defaultAnimation: 'stack_down',
    bestFocuses: ['beauty_skincare', 'fashion_apparel', 'food_beverage', 'gadget_tech'],
    aiDirectionHint:
      'Thailand/Myanmar Tropical Weather Relatability: Ground the micro-story in hot, humid tropical weather (commuting, sweat, oiliness, heat fatigue), show how the product holds up calmly in real daylight/outdoor conditions, and close with understated confidence.',
    exampleFlowMy: 'ဒီလောက်ပူတဲ့ ရာသီဥတုနဲ့ဆို ခဏလေးနဲ့ ပျက်မှာကြောက်ရတယ် → နေ့လယ်ဘက် ပြန်ကြည့်လိုက်တော့လည်း သိပ်မပျက်ဘူး',
  },
  {
    id: 'ost_skeptic_regular',
    number: 10,
    category: 'friction_relief',
    name: 'Skeptic Turned Daily User',
    nameMy: 'အစက မယုံပေမယ့် အခုနေ့တိုင်းသုံး',
    descMy: 'အစက သိပ်မမျှော်လင့်ထားဘဲ စမ်းသုံးကြည့်ရာကနေ နေ့စဉ်မပါမဖြစ် ဖြစ်သွားတဲ့ ဇာတ်ကြောင်း',
    vibeTagEn: 'Honest Convert',
    defaultAnimation: 'stack_down',
    bestFocuses: ['gadget_tech', 'home_kitchen', 'beauty_skincare', 'pet_care'],
    aiDirectionHint:
      'Skeptic-to-Regular Micro-Narrative: Open with candid initial doubt ("Thought it was just hype / didn’t expect much at first"), note the exact small moment it proved itself in real daily use, and finish with quiet genuine appreciation.',
    exampleFlowMy: 'အစကတော့ သာမန်လောက်ပဲ ထင်ထားတာ → တကယ်သုံးကြည့်တော့မှ ထင်ထားတာထက် ပိုအဆင်ပြေနေတယ်',
  },
  {
    id: 'ost_soft_pov',
    number: 11,
    category: 'aesthetic_watch',
    name: 'Soft POV Aesthetic',
    nameMy: 'POV ခံစားချက်အေးအေးလေး',
    descMy: 'အသံတိတ် နေ့စဉ်ဗီဒီယိုလှလှလေးပေါ်မှာ စာတိုလေးတွေနဲ့ ဖတ်လို့ကောင်းအောင် ဆွဲခေါ်တဲ့ပုံစံ',
    vibeTagEn: 'Aesthetic POV',
    defaultAnimation: 'replace_in_place',
    bestFocuses: ['fashion_apparel', 'beauty_skincare', 'food_beverage', 'home_kitchen'],
    aiDirectionHint:
      'Soft POV Aesthetic / Kinetic Typography: Poetic yet natural everyday Myanmar phrasing paired with calm silent POV footage (natural window light, gentle hand movements). Each short line builds mood and watch-time retention smoothly.',
    exampleFlowMy: 'နေ့တိုင်း အချိန်အများကြီးမပေးရဘဲ ကိုယ့်ကိုယ်ကိုယ် သပ်ရပ်နေစေချင်တဲ့အခါ → ဒီအသေးအဖွဲလေးတွေက တကယ်ကွာသွားစေတယ်',
  },
  {
    id: 'ost_subtle_curiosity',
    number: 12,
    category: 'aesthetic_watch',
    name: 'Curiosity Loop ("Wait, What’s That?")',
    nameMy: 'သိချင်စိတ်ဆွဲခေါ် စာသားအဆက်',
    descMy: 'ပစ္စည်းနာမည်ကို အစမှာတန်းမပြောဘဲ နောက်တစ်ကြောင်း ဘာလာမလဲ ဖတ်ချင်အောင် ဆွဲသွားတဲ့ပုံစံ',
    vibeTagEn: 'Retention Loop',
    defaultAnimation: 'replace_in_place',
    bestFocuses: ['gadget_tech', 'home_kitchen', 'beauty_skincare', 'fashion_apparel'],
    aiDirectionHint:
      'Curiosity Retention Loop (Trojan Content): Do NOT reveal the product name on Line 1. Open with a relatable intriguing observation or small discovery, drip-feed the reveal line-by-line so viewers stay until the final line to understand why it feels so good.',
    exampleFlowMy: 'တစ်ခုလေးပဲ ပြောင်းလိုက်တာနဲ့ နေ့စဉ်လုပ်ရတာ အများကြီးလွယ်သွားတယ် → ဘာလေးလဲဆိုတော့…',
  },
];

const STYLE_BY_ID = new Map<OnScreenTextStyleId, OnScreenTextStyleDefinition>(
  ON_SCREEN_TEXT_STYLES.map((s) => [s.id, s]),
);

const CATEGORY_BY_ID = new Map<OnScreenTextCategoryId, OnScreenTextCategoryMeta>(
  ON_SCREEN_TEXT_CATEGORIES.map((c) => [c.id, c]),
);

const LINE_COUNT_BY_ID = new Map<OnScreenTextLineCountId, OnScreenTextLineCountMeta>(
  ON_SCREEN_TEXT_LINE_COUNTS.map((l) => [l.id, l]),
);

export function isValidOnScreenTextStyleId(value: unknown): value is OnScreenTextStyleId {
  return typeof value === 'string' && STYLE_BY_ID.has(value as OnScreenTextStyleId);
}

export function isValidOnScreenTextLineCountId(value: unknown): value is OnScreenTextLineCountId {
  return typeof value === 'string' && LINE_COUNT_BY_ID.has(value as OnScreenTextLineCountId);
}

export function isValidOnScreenTextAnimationMode(value: unknown): value is OnScreenTextAnimationMode {
  return value === 'stack_down' || value === 'replace_in_place';
}

export function getOnScreenTextStyleById(id: OnScreenTextStyleId): OnScreenTextStyleDefinition {
  return STYLE_BY_ID.get(id) ?? ON_SCREEN_TEXT_STYLES[0];
}

export function getOnScreenTextCategoryMeta(id: OnScreenTextCategoryId): OnScreenTextCategoryMeta {
  return CATEGORY_BY_ID.get(id) ?? ON_SCREEN_TEXT_CATEGORIES[0];
}

export function getOnScreenTextLineCountMeta(id: OnScreenTextLineCountId): OnScreenTextLineCountMeta {
  return LINE_COUNT_BY_ID.get(id) ?? ON_SCREEN_TEXT_LINE_COUNTS[1];
}

export interface OnScreenTextStyleSuggestion {
  style: OnScreenTextStyleDefinition;
  categoryMeta: OnScreenTextCategoryMeta;
}

function mapSubtypeToFocusBucket(subtype: ProductPromptSubtype): OnScreenTextFocusBucket {
  switch (subtype) {
    case 'skincare_makeup':
    case 'fragrance_jewelry':
    case 'wellness_fitness':
      return 'beauty_skincare';
    case 'clothing_apparel':
    case 'footwear_sneakers':
    case 'bags_accessories':
      return 'fashion_apparel';
    case 'tech_gadget':
      return 'gadget_tech';
    case 'food_beverage':
      return 'food_beverage';
    case 'home_kitchen':
      return 'home_kitchen';
    case 'pet_care':
      return 'pet_care';
    default:
      return 'general_daily';
  }
}

export function getOnScreenTextStyleSuggestions(
  product: ProductItem,
  limit = 4,
): OnScreenTextStyleSuggestion[] {
  const focus = detectProductPromptFocus(product);
  const focusBucket = mapSubtypeToFocusBucket(focus.subtype);
  const scored = ON_SCREEN_TEXT_STYLES.map((style) => {
    const focusIndex = style.bestFocuses.indexOf(focusBucket);
    const score = focusIndex === 0 ? 100 : focusIndex > 0 ? 85 - focusIndex * 8 : 40;
    return {
      style,
      categoryMeta: getOnScreenTextCategoryMeta(style.category),
      score,
    };
  });

  scored.sort((a, b) => b.score - a.score || a.style.number - b.style.number);

  const targetCount = Math.max(1, Math.min(limit, scored.length));
  const picked: typeof scored = [];
  const pickedIds = new Set<OnScreenTextStyleId>();
  const usedCategories = new Set<OnScreenTextCategoryId>();

  // Pass 1: diversify across distinct categories so Best Fit shows varied vibes
  for (const item of scored) {
    if (picked.length >= targetCount) break;
    if (usedCategories.has(item.style.category)) continue;
    picked.push(item);
    pickedIds.add(item.style.id);
    usedCategories.add(item.style.category);
  }

  // Pass 2: fill any remaining slots by score
  for (const item of scored) {
    if (picked.length >= targetCount) break;
    if (pickedIds.has(item.style.id)) continue;
    picked.push(item);
    pickedIds.add(item.style.id);
  }

  return picked.map(({ style, categoryMeta }) => ({
    style,
    categoryMeta,
  }));
}
