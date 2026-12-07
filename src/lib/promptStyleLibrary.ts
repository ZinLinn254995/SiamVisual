import { mergeProductImageUrlLists } from './storage';
import type { CategoryKey, ProductItem } from '../types';
import {
  AUTHENTIC_UGC_PART1_STYLES,
  type AuthenticUgcPart1StyleId,
} from './promptStyleAuthenticUgcPart1';
import {
  AUTHENTIC_UGC_PART2_STYLES,
  type AuthenticUgcPart2StyleId,
} from './promptStyleAuthenticUgcPart2';
import {
  PSYCHOLOGY_EFFECT_PROMPT_STYLES,
  type PsychologyEffectCategoryId,
  type PsychologyEffectStyleId,
} from './promptStylePsychologyEffects';

export type ProductCategoryKey = Exclude<CategoryKey, 'all'>;

export type PromptStyleCategoryId =
  | 'natural_phone_hooks'
  | 'raw_phone_ugc'
  | 'first_person_pov'
  | 'two_hand_demo'
  | 'apparel_tryon'
  | PsychologyEffectCategoryId;

export interface PromptStyleCategoryMeta {
  id: PromptStyleCategoryId;
  labelEn: string;
  labelMy: string;
}

export const PROMPT_STYLE_CATEGORIES: PromptStyleCategoryMeta[] = [
  {
    id: 'natural_phone_hooks',
    labelEn: 'Natural Phone Hooks (0-3s)',
    labelMy: 'သဘာဝ ဖုန်းရိုက် Hook အဖွင့်များ (0-3s)',
  },
  {
    id: 'raw_phone_ugc',
    labelEn: 'Home & Daily Phone Clips',
    labelMy: 'အိမ်တွင်း/အပြင် ကိုယ်တိုင်ဖုန်းနဲ့ရိုက် Clips',
  },
  {
    id: 'first_person_pov',
    labelEn: 'Natural First-Person POV',
    labelMy: 'ကိုယ်တိုင်ကိုင်သုံးနေသလို POV မြင်ကွင်း',
  },
  {
    id: 'two_hand_demo',
    labelEn: 'Hands-On Demo, Unboxing & ASMR',
    labelMy: 'လက်နှစ်ဖက် ကိုင်ပြ/ဖောက်ပြ/သဘာဝ ASMR',
  },
  {
    id: 'apparel_tryon',
    labelEn: 'Mirror Apparel Try-On (Neck-Down)',
    labelMy: 'အခန်းမှန်ရှေ့ အဝတ်အထည် Neck-Down ဝတ်ပြမှု',
  },
  {
    id: 'psych_zeigarnik_loop',
    labelEn: 'Zeigarnik Open-Loop',
    labelMy: 'မပြီးပြတ်သေးတဲ့ Open Loop (Zeigarnik Effect)',
  },
  {
    id: 'psych_pattern_interrupt',
    labelEn: 'Pattern Interrupt',
    labelMy: 'ပုံမှန်အမြင် ဖြတ်တောက်ခြင်း (Pattern Interrupt)',
  },
  {
    id: 'psych_dopamine_reward',
    labelEn: 'Dopamine Reward Reveal',
    labelMy: 'ရလဒ်မျှော်လင့် စောင့်ကြည့်စေခြင်း (Dopamine Reward)',
  },
  {
    id: 'psych_motion_parallax',
    labelEn: 'Motion Parallax & Depth',
    labelMy: 'မြင်ကွင်းအနက် ရွေ့လျားမှု (Motion Parallax)',
  },
  {
    id: 'psych_sensory_resonance',
    labelEn: 'Sensory & Calm Resonance',
    labelMy: 'အာရုံခံစားမှု စိတ်ငြိမ်ကျေနပ်ခြင်း (Sensory Resonance)',
  },
  {
    id: 'psych_micro_story',
    labelEn: 'Micro-Story (Cause & Effect)',
    labelMy: 'အကြောင်းနှင့်အကျိုး ဇာတ်လမ်းတို (Micro-Story)',
  },
];

export function getPromptStyleCategoryMeta(
  categoryId: PromptStyleCategoryId,
): PromptStyleCategoryMeta {
  return (
    PROMPT_STYLE_CATEGORIES.find((cat) => cat.id === categoryId) ??
    PROMPT_STYLE_CATEGORIES[0]
  );
}

export type PromptProductProfile =
  | 'skincare_beauty'
  | 'fragrance_jewelry'
  | 'beverage_food'
  | 'electronics_gadget'
  | 'home_kitchen'
  | 'fashion_apparel'
  | 'wellness_supplement'
  | 'pet_care'
  | 'general';

export type PromptStyleId =
  | AuthenticUgcPart1StyleId
  | AuthenticUgcPart2StyleId
  | PsychologyEffectStyleId;

export interface ReadyMadePromptStyle {
  id: PromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: PromptStyleCategoryId;
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export interface PromptGenerationContext {
  profile: PromptProductProfile;
  category: ProductCategoryKey;
  /** Short natural everyday home/room/daylight setting tuned to the product type, always real-life UGC safe. */
  atmosphereCue: string;
}

export interface ProductProfileMeta {
  profile: PromptProductProfile;
  labelMy: string;
  labelEn: string;
  atmosphereCue: string;
}

export interface GeneratedPromptResult {
  style: ReadyMadePromptStyle;
  profile: ProductProfileMeta;
  prompt: string | null;
  blockedReason: 'REFERENCE_IMAGE_REQUIRED' | null;
  isRecommendedForProduct: boolean;
  fitNoteMy: string;
  fitNoteEn: string;
}

const PROFILE_META: Record<PromptProductProfile, ProductProfileMeta> = {
  skincare_beauty: {
    profile: 'skincare_beauty',
    labelMy: 'အလှကုန်နှင့် အသားအရေထိန်းသိမ်းမှု',
    labelEn: 'Beauty & Skincare',
    atmosphereCue: 'natural window-lit vanity mirror and everyday bathroom setting',
  },
  fragrance_jewelry: {
    profile: 'fragrance_jewelry',
    labelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် အသုံးအဆောင်',
    labelEn: 'Fragrance, Jewelry & Accessories',
    atmosphereCue: 'soft morning window light on a tidy wooden dresser',
  },
  beverage_food: {
    profile: 'beverage_food',
    labelMy: 'အစားအသောက်နှင့် အဖျော်ယမကာ',
    labelEn: 'Food & Beverage',
    atmosphereCue: 'casual sunlit home kitchen counter and dining table setting',
  },
  electronics_gadget: {
    profile: 'electronics_gadget',
    labelMy: 'နည်းပညာနှင့် အီလက်ထရောနစ်ပစ္စည်း',
    labelEn: 'Tech & Gadgets',
    atmosphereCue: 'everyday home study desk with soft natural room light',
  },
  home_kitchen: {
    profile: 'home_kitchen',
    labelMy: 'အိမ်သုံးနှင့် မီးဖိုချောင်ပစ္စည်း',
    labelEn: 'Home & Kitchen',
    atmosphereCue: 'lived-in cozy home counter and sunlit living room setting',
  },
  fashion_apparel: {
    profile: 'fashion_apparel',
    labelMy: 'ဖက်ရှင်၊ အဝတ်အထည်နှင့် အသုံးအဆောင်',
    labelEn: 'Fashion & Accessories',
    atmosphereCue: 'bright natural daylight bedroom mirror and everyday closet setting',
  },
  wellness_supplement: {
    profile: 'wellness_supplement',
    labelMy: 'ကျန်းမာရေးနှင့် ဖြည့်စွက်အာဟာရ',
    labelEn: 'Wellness & Supplements',
    atmosphereCue: 'calm sunlit morning kitchen counter and bedside table setting',
  },
  pet_care: {
    profile: 'pet_care',
    labelMy: 'အိမ်မွေးတိရစ္ဆာန် အသုံးအဆောင်',
    labelEn: 'Pet Care & Supplies',
    atmosphereCue: 'cozy sunlit living room floor and everyday home corner',
  },
  general: {
    profile: 'general',
    labelMy: 'အထွေထွေ Product',
    labelEn: 'General Product',
    atmosphereCue: 'casual everyday home table with soft natural window daylight',
  },
};

function matchesAnyKeyword(haystack: string, keywords: string[]): boolean {
  return keywords.some((kw) => haystack.includes(kw));
}

export function detectProductPromptProfile(product: ProductItem): ProductProfileMeta {
  const combined = [
    product.thaiTitle,
    product.clearTitle?.en,
    product.clearTitle?.my,
    product.categoryLabel?.en,
    product.categoryLabel?.my,
    ...(product.visualTags ?? []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (
    matchesAnyKeyword(combined, [
      'perfume',
      'parfum',
      'cologne',
      'fragrance',
      'jewelry',
      'jewellery',
      'necklace',
      'bracelet',
      'ring',
      'earring',
      'watch',
      'น้ำหอม',
      'เครื่องประดับ',
      'นาฬิกา',
      'ရေမွှေး',
      'လက်ဝတ်',
    ])
  ) {
    return PROFILE_META.fragrance_jewelry;
  }

  if (
    matchesAnyKeyword(combined, [
      'drink',
      'beverage',
      'coffee',
      'tea',
      'matcha',
      'juice',
      'soda',
      'water bottle',
      'snack',
      'chocolate',
      'candy',
      'chili',
      'sauce',
      'spicy',
      'food',
      'กาแฟ',
      'ชา',
      'เครื่องดื่ม',
      'ขนม',
      'อาหาร',
      'ကော်ဖီ',
      'အဖျော်',
      'အစားအစာ',
    ])
  ) {
    return PROFILE_META.beverage_food;
  }

  if (
    matchesAnyKeyword(combined, [
      'dress',
      'shirt',
      't-shirt',
      'blouse',
      'hoodie',
      'jacket',
      'coat',
      'blazer',
      'pants',
      'trousers',
      'jeans',
      'denim',
      'skirt',
      'shorts',
      'sweater',
      'cardigan',
      'pajama',
      'pyjama',
      'loungewear',
      'activewear',
      'sportswear',
      'leggings',
      'clothing',
      'apparel',
      'garment',
      'outfit',
      'sneaker',
      'handbag',
      'เสื้อ',
      'กางเกง',
      'เดรส',
      'กระโปรง',
      'แจ็คเก็ต',
      'ชุดนอน',
      'ชุดเซ็ต',
      'รองเท้า',
      'กระเป๋า',
      'အင်္ကျီ',
      'ဘောင်းဘီ',
      'ဂါဝန်',
      'စကတ်',
      'အဝတ်',
      'ဝတ်စုံ',
    ])
  ) {
    return PROFILE_META.fashion_apparel;
  }

  switch (product.category) {
    case 'beauty':
      return PROFILE_META.skincare_beauty;
    case 'gadget':
      return PROFILE_META.electronics_gadget;
    case 'home':
      return PROFILE_META.home_kitchen;
    case 'fashion':
      return PROFILE_META.fashion_apparel;
    case 'wellness':
      return PROFILE_META.wellness_supplement;
    case 'pet':
      return PROFILE_META.pet_care;
    default:
      return PROFILE_META.general;
  }
}

/**
 * Returns ONLY genuine product image URLs (excludes SVG fallback placeholders)
 * so the reference-product-image rule is strictly enforced.
 */
export function getValidProductReferenceImages(product: ProductItem): string[] {
  const merged = mergeProductImageUrlLists(product.imageUrl, product.imageUrls);
  return merged.filter((url) => {
    const trimmed = url.trim();
    if (!trimmed) return false;
    if (/^data:image\/svg\+xml/i.test(trimmed)) return false;
    return (
      /^https?:\/\//i.test(trimmed) ||
      /^data:image\/(png|jpe?g|webp|gif|avif)/i.test(trimmed) ||
      /^blob:/i.test(trimmed)
    );
  });
}

/**
 * 100% Authentic Real-Person Smartphone UGC Video Prompt Library:
 * 5 everyday smartphone-filmed categories (120 styles) +
 * 6 Psychological & Sensory Retention Effect categories (60 styles) = 180 styles.
 * Zero AI effects, zero studio spotlights, zero commercial VFX or levitation.
 */
const AUTHENTIC_UGC_PROMPT_STYLE_POOL: Omit<ReadyMadePromptStyle, 'number'>[] = [
  ...AUTHENTIC_UGC_PART1_STYLES,
  ...AUTHENTIC_UGC_PART2_STYLES,
  ...PSYCHOLOGY_EFFECT_PROMPT_STYLES,
];

export const READY_MADE_PROMPT_STYLES: ReadyMadePromptStyle[] =
  AUTHENTIC_UGC_PROMPT_STYLE_POOL.map((style, index) => ({
    ...style,
    number: index + 1,
  }));

export function getReadyStyleById(styleId: PromptStyleId): ReadyMadePromptStyle {
  return (
    READY_MADE_PROMPT_STYLES.find((style) => style.id === styleId) ??
    READY_MADE_PROMPT_STYLES[0]
  );
}

/**
 * Ranks the top best-fitting ready-made styles for a given product (up to 15 recommendations).
 */
export function getRecommendedPromptStyleIds(product: ProductItem): PromptStyleId[] {
  const profileMeta = detectProductPromptProfile(product);
  const focus = detectProductPromptFocus(product);
  const isApparel = focus.subtype === 'clothing_apparel';

  const scored = READY_MADE_PROMPT_STYLES.filter(
    (style) => isApparel || style.styleCategory !== 'apparel_tryon',
  ).map((style) => {
    let score = 0;
    const profileRank = style.bestForProfiles.indexOf(profileMeta.profile);
    if (profileRank !== -1) {
      const specificityBonus = style.bestForProfiles.length <= 4 ? 12 : 4;
      score += 40 + specificityBonus - profileRank * 3;
    }
    const categoryRank = style.bestForCategories.indexOf(product.category);
    if (categoryRank !== -1) {
      score += 20 - categoryRank * 2;
    }
    return { id: style.id, score, number: style.number };
  });

  return scored
    .filter((entry) => entry.score >= 55)
    .sort((a, b) => b.score - a.score || a.number - b.number)
    .slice(0, 15)
    .map((entry) => entry.id);
}

export type ProductPromptSubtype =
  | 'clothing_apparel'
  | 'footwear_sneakers'
  | 'bags_accessories'
  | 'skincare_makeup'
  | 'fragrance_jewelry'
  | 'tech_gadget'
  | 'food_beverage'
  | 'home_kitchen'
  | 'wellness_fitness'
  | 'pet_care'
  | 'general_product';

export interface ProductPromptFocusMeta {
  subtype: ProductPromptSubtype;
  labelMy: string;
  labelEn: string;
}

export interface ProductPromptSuggestion {
  style: ReadyMadePromptStyle;
  categoryMeta: PromptStyleCategoryMeta;
  focus: ProductPromptFocusMeta;
  reasonMy: string;
  score: number;
}

interface SubtypeRule {
  subtype: ProductPromptSubtype;
  labelMy: string;
  labelEn: string;
  detectKeywords: string[];
  preferredCategories: PromptStyleCategoryId[];
  styleKeywords: string[];
  maxPerCategory: Partial<Record<PromptStyleCategoryId, number>>;
}

const SUBTYPE_RULES: SubtypeRule[] = [
  {
    subtype: 'clothing_apparel',
    labelMy: 'အဝတ်အစားနှင့် ဖက်ရှင်',
    labelEn: 'Clothing & Apparel',
    detectKeywords: [
      'dress',
      'shirt',
      't-shirt',
      'tee',
      'blouse',
      'crop top',
      'hoodie',
      'jacket',
      'coat',
      'blazer',
      'suit',
      'pants',
      'trousers',
      'jeans',
      'denim',
      'skirt',
      'shorts',
      'sweater',
      'cardigan',
      'knitwear',
      'pajama',
      'pyjama',
      'loungewear',
      'activewear',
      'sportswear',
      'leggings',
      'jersey',
      'linen',
      'cotton',
      'silk',
      'chiffon',
      'satin',
      'clothing',
      'apparel',
      'garment',
      'outfit',
      'เสื้อ',
      'กางเกง',
      'เดรส',
      'ชุดเดรส',
      'กระโปรง',
      'แจ็คเก็ต',
      'เสื้อคลุม',
      'ชุดนอน',
      'ชุดเซ็ต',
      'ชุดออกกำลัง',
      'ผ้าฝ้าย',
      'ผ้าลินิน',
      'ผ้าไหม',
      'အင်္ကျီ',
      'ဘောင်းဘီ',
      'ဂါဝန်',
      'စကတ်',
      'အဝတ်',
      'ဝတ်စုံ',
    ],
    preferredCategories: [
      'apparel_tryon',
      'raw_phone_ugc',
      'natural_phone_hooks',
      'two_hand_demo',
      'first_person_pov',
    ],
    styleKeywords: [
      'outfit',
      'garment',
      'apparel',
      'dress',
      'fabric',
      'linen',
      'silk',
      'denim',
      'hanger',
      'closet',
      'wardrobe',
      'try-on',
      'mirror',
      'bedroom',
      'stitch',
      'fold',
      'fit',
      'fashion',
      'sleeve',
      'neck-down',
    ],
    maxPerCategory: {
      apparel_tryon: 6,
      raw_phone_ugc: 4,
      natural_phone_hooks: 3,
      two_hand_demo: 3,
      first_person_pov: 2,
    },
  },
  {
    subtype: 'footwear_sneakers',
    labelMy: 'ဖိနပ်နှင့် Footwear',
    labelEn: 'Footwear & Sneakers',
    detectKeywords: [
      'shoe',
      'shoes',
      'sneaker',
      'sneakers',
      'boot',
      'boots',
      'sandal',
      'sandals',
      'slipper',
      'heel',
      'heels',
      'loafer',
      'footwear',
      'รองเท้า',
      'ဖိနပ်',
    ],
    preferredCategories: [
      'natural_phone_hooks',
      'first_person_pov',
      'raw_phone_ugc',
      'two_hand_demo',
    ],
    styleKeywords: [
      'shoe',
      'sneaker',
      'step',
      'street',
      'walk',
      'unbox',
      'box',
      'pov',
      'hand',
      'sidewalk',
      'outdoor',
      'phone',
    ],
    maxPerCategory: {
      natural_phone_hooks: 5,
      first_person_pov: 5,
      raw_phone_ugc: 4,
      two_hand_demo: 4,
    },
  },
  {
    subtype: 'bags_accessories',
    labelMy: 'အိတ်နှင့် ဖက်ရှင်အသုံးအဆောင်',
    labelEn: 'Bags & Accessories',
    detectKeywords: [
      'bag',
      'handbag',
      'tote',
      'backpack',
      'crossbody',
      'wallet',
      'purse',
      'clutch',
      'luggage',
      'sunglasses',
      'eyewear',
      'glasses',
      'hat',
      'cap',
      'belt',
      'scarf',
      'กระเป๋า',
      'แว่น',
      'หมวก',
      'အိတ်',
      'မျက်မှန်',
      'ဦးထုပ်',
    ],
    preferredCategories: [
      'two_hand_demo',
      'natural_phone_hooks',
      'raw_phone_ugc',
      'first_person_pov',
    ],
    styleKeywords: [
      'bag',
      'handbag',
      'sunglasses',
      'tote',
      'street',
      'cafe',
      'travel',
      'mirror',
      'unbox',
      'pouch',
      'leather',
      'accessory',
      'packing',
      'zipper',
    ],
    maxPerCategory: {
      two_hand_demo: 5,
      natural_phone_hooks: 5,
      raw_phone_ugc: 4,
      first_person_pov: 4,
    },
  },
  {
    subtype: 'fragrance_jewelry',
    labelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် နာရီ',
    labelEn: 'Fragrance, Jewelry & Watches',
    detectKeywords: [
      'perfume',
      'parfum',
      'cologne',
      'fragrance',
      'body mist',
      'jewelry',
      'jewellery',
      'necklace',
      'bracelet',
      'ring',
      'earring',
      'watch',
      'pendant',
      'น้ำหอม',
      'เครื่องประดับ',
      'นาฬิกา',
      'แหวน',
      'สร้อย',
      'ရေမွှေး',
      'လက်ဝတ်',
      'နာရီ',
    ],
    preferredCategories: [
      'two_hand_demo',
      'natural_phone_hooks',
      'first_person_pov',
      'raw_phone_ugc',
    ],
    styleKeywords: [
      'perfume',
      'fragrance',
      'window',
      'daylight',
      'sunlit',
      'glass',
      'mirror',
      'dresser',
      'vanity',
      'jewelry',
      'watch',
      'asmr',
      'closeup',
      'unbox',
      'detail',
    ],
    maxPerCategory: {
      two_hand_demo: 5,
      natural_phone_hooks: 5,
      first_person_pov: 4,
      raw_phone_ugc: 4,
    },
  },
  {
    subtype: 'skincare_makeup',
    labelMy: 'အလှကုန်နှင့် Skincare',
    labelEn: 'Skincare & Makeup',
    detectKeywords: [
      'serum',
      'cream',
      'lotion',
      'toner',
      'cleanser',
      'sunscreen',
      'spf',
      'moisturizer',
      'mask',
      'essence',
      'ampoule',
      'lip',
      'lipstick',
      'gloss',
      'blush',
      'cushion',
      'foundation',
      'mascara',
      'eyeliner',
      'powder',
      'makeup',
      'cosmetic',
      'skincare',
      'acne',
      'whitening',
      'collagen',
      'shampoo',
      'conditioner',
      'toothpaste',
      'eyebrow',
      'eyelash',
      'hair oil',
      'hair serum',
      'body wash',
      'deodorant',
      'เซรั่ม',
      'ครีม',
      'กันแดด',
      'โฟมล้างหน้า',
      'ลิป',
      'มาส์ก',
      'เครื่องสำอาง',
      'สกินแคร์',
      'แชมพู',
      'ยาสีฟัน',
      'น้ำยาบ้วนปาก',
      'บำรุงผม',
      'မျက်နှာ',
      'အသားအရေ',
      'နှုတ်ခမ်းနီ',
      'မိတ်ကပ်',
    ],
    preferredCategories: [
      'raw_phone_ugc',
      'two_hand_demo',
      'natural_phone_hooks',
      'first_person_pov',
    ],
    styleKeywords: [
      'serum',
      'bathroom',
      'daylight',
      'skin',
      'beauty',
      'mirror',
      'vanity',
      'window',
      'asmr',
      'cap',
      'texture',
      'tap',
      'unbox',
      'skincare',
      'cosmetic',
      'lip',
      'makeup',
    ],
    maxPerCategory: {
      raw_phone_ugc: 5,
      two_hand_demo: 5,
      natural_phone_hooks: 4,
      first_person_pov: 4,
    },
  },
  {
    subtype: 'tech_gadget',
    labelMy: 'Tech & Gadget ပစ္စည်း',
    labelEn: 'Tech & Smart Gadgets',
    detectKeywords: [
      'earbud',
      'earphone',
      'headphone',
      'speaker',
      'charger',
      'powerbank',
      'power bank',
      'cable',
      'phone',
      'smartwatch',
      'camera',
      'tripod',
      'keyboard',
      'mouse',
      'lamp',
      'led',
      'fan',
      'vacuum',
      'gadget',
      'bluetooth',
      'wireless',
      'usb',
      'electronic',
      'laptop',
      'phone stand',
      'phone holder',
      'car holder',
      'adapter',
      'earbuds',
      'headphones',
      'หูฟัง',
      'ลำโพง',
      'พาวเวอร์แบงค์',
      'สายชาร์จ',
      'ชาร์จเร็ว',
      'ที่วางมือถือ',
      'ที่วางโน้ตบุ๊ค',
      'ขาตั้ง',
      'ไม้เซลฟี่',
      'เคส',
      'พัดลม',
      'กล้อง',
      'နားကြပ်',
      'ဖုန်း',
      'နည်းပညာ',
      'ပန်ကာ',
    ],
    preferredCategories: [
      'two_hand_demo',
      'first_person_pov',
      'natural_phone_hooks',
      'raw_phone_ugc',
    ],
    styleKeywords: [
      'tech',
      'desk',
      'unbox',
      'demo',
      'laptop',
      'click',
      'peel',
      'gadget',
      'cable',
      'pov',
      'hand',
    ],
    maxPerCategory: {
      two_hand_demo: 5,
      first_person_pov: 5,
      natural_phone_hooks: 4,
      raw_phone_ugc: 4,
    },
  },
  {
    subtype: 'food_beverage',
    labelMy: 'အစားအသောက်နှင့် အဖျော်ယမကာ',
    labelEn: 'Food & Beverage',
    detectKeywords: [
      'drink',
      'beverage',
      'coffee',
      'tea',
      'matcha',
      'juice',
      'soda',
      'snack',
      'chocolate',
      'candy',
      'chili',
      'sauce',
      'spicy',
      'noodle',
      'food',
      'cookie',
      'cake',
      'honey',
      'milk',
      'protein',
      'กาแฟ',
      'ชาเขียว',
      'ชานม',
      'ชาไทย',
      'ชาเย็น',
      'ชาอู่หลง',
      'ชาดำ',
      'ใบชา',
      'ผงชา',
      'ชงชา',
      'ชาสมุนไพร',
      'มัทฉะ',
      'เครื่องดื่ม',
      'ขนม',
      'น้ำพริก',
      'อาหาร',
      'ကော်ဖီ',
      'လက်ဖက်ရည်',
      'အဖျော်',
      'မုန့်',
      'အစားအစာ',
    ],
    preferredCategories: [
      'raw_phone_ugc',
      'first_person_pov',
      'natural_phone_hooks',
      'two_hand_demo',
    ],
    styleKeywords: [
      'fridge',
      'cafe',
      'kitchen',
      'counter',
      'crinkle',
      'table',
      'morning',
      'coffee',
      'drink',
      'food',
      'unbox',
      'asmr',
    ],
    maxPerCategory: {
      raw_phone_ugc: 5,
      first_person_pov: 5,
      natural_phone_hooks: 4,
      two_hand_demo: 4,
    },
  },
  {
    subtype: 'home_kitchen',
    labelMy: 'အိမ်သုံးနှင့် မီးဖိုချောင်ပစ္စည်း',
    labelEn: 'Home, Kitchen & Living',
    detectKeywords: [
      'home',
      'kitchen',
      'cook',
      'pan',
      'pot',
      'cup',
      'mug',
      'tumbler',
      'bottle',
      'candle',
      'diffuser',
      'pillow',
      'bedsheet',
      'blanket',
      'towel',
      'organizer',
      'storage',
      'rack',
      'shelf',
      'mop',
      'clean',
      'detergent',
      'decor',
      'vase',
      'curtain',
      'mosquito',
      'swatter',
      'chopper',
      'blender',
      'air fryer',
      'broom',
      'sponge',
      'cleaner',
      'grease',
      'ของใช้ในบ้าน',
      'ครัว',
      'แก้ว',
      'เทียน',
      'หมอน',
      'ผ้าปู',
      'ทำความสะอาด',
      'ไม้ถูพื้น',
      'ขจัดคราบ',
      'ไม้ตียุง',
      'กันยุง',
      'หม้อทอด',
      'เครื่องปั่น',
      'အိမ်သုံး',
      'မီးဖိုချောင်',
      'ခွက်',
    ],
    preferredCategories: [
      'raw_phone_ugc',
      'two_hand_demo',
      'first_person_pov',
      'natural_phone_hooks',
    ],
    styleKeywords: [
      'home',
      'kitchen',
      'bedroom',
      'living',
      'sunlit',
      'cozy',
      'tidy',
      'demo',
      'shelf',
      'counter',
      'table',
      'morning',
      'drawer',
    ],
    maxPerCategory: {
      raw_phone_ugc: 5,
      two_hand_demo: 5,
      first_person_pov: 4,
      natural_phone_hooks: 4,
    },
  },
  {
    subtype: 'wellness_fitness',
    labelMy: 'ကျန်းမာရေးနှင့် Fitness',
    labelEn: 'Wellness & Fitness',
    detectKeywords: [
      'vitamin',
      'supplement',
      'capsule',
      'gummy',
      'fiber',
      'detox',
      'probiotic',
      'yoga',
      'fitness',
      'gym',
      'dumbbell',
      'resistance',
      'massage',
      'massager',
      'posture',
      'health',
      'wellness',
      'whey',
      'prebiotic',
      'electrolyte',
      'yoga mat',
      'อาหารเสริม',
      'วิตามิน',
      'ไฟเบอร์',
      'คอลลาเจน',
      'เวย์โปรตีน',
      'นวด',
      'ออกกำลังกาย',
      'ဗီတာမင်',
      'ကျန်းမာရေး',
      'အားကစား',
    ],
    preferredCategories: [
      'raw_phone_ugc',
      'first_person_pov',
      'two_hand_demo',
      'natural_phone_hooks',
    ],
    styleKeywords: [
      'morning',
      'gym',
      'fitness',
      'window',
      'daylight',
      'wellness',
      'bedside',
      'routine',
      'hand',
    ],
    maxPerCategory: {
      raw_phone_ugc: 5,
      first_person_pov: 5,
      two_hand_demo: 4,
      natural_phone_hooks: 4,
    },
  },
  {
    subtype: 'pet_care',
    labelMy: 'အိမ်မွေးတိရစ္ဆာန် ပစ္စည်း',
    labelEn: 'Pet Care & Supplies',
    detectKeywords: [
      'pet',
      'dog',
      'cat',
      'puppy',
      'kitten',
      'collar',
      'leash',
      'litter',
      'kibble',
      'grooming',
      'สัตว์เลี้ยง',
      'น้องหมา',
      'อาหารหมา',
      'ปลอกคอหมา',
      'สายจูงหมา',
      'เสื้อหมา',
      'ของเล่นหมา',
      'แมว',
      'สุนัข',
      'ခွေး',
      'ကြောင်',
      'အိမ်မွေး',
    ],
    preferredCategories: [
      'raw_phone_ugc',
      'two_hand_demo',
      'first_person_pov',
      'natural_phone_hooks',
    ],
    styleKeywords: ['pet', 'cozy', 'home', 'unbox', 'living', 'daily', 'hand', 'pov'],
    maxPerCategory: {
      raw_phone_ugc: 5,
      two_hand_demo: 5,
      first_person_pov: 4,
      natural_phone_hooks: 4,
    },
  },
];

const GENERAL_SUBTYPE_RULE: SubtypeRule = {
  subtype: 'general_product',
  labelMy: 'အထွေထွေ Product',
  labelEn: 'General Product',
  detectKeywords: [],
  preferredCategories: [
    'natural_phone_hooks',
    'raw_phone_ugc',
    'two_hand_demo',
    'first_person_pov',
  ],
  styleKeywords: ['product', 'unbox', 'demo', 'window', 'daylight', 'hook', 'phone', 'pov', 'hand'],
  maxPerCategory: {
    natural_phone_hooks: 5,
    raw_phone_ugc: 5,
    two_hand_demo: 4,
    first_person_pov: 4,
  },
};

function buildProductSearchHaystack(product: ProductItem): string {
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
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

const ASCII_KEYWORD_REGEX_CACHE = new Map<string, RegExp>();

function matchesSubtypeKeyword(haystack: string, keyword: string): boolean {
  if (/^[a-z0-9\s+-]+$/i.test(keyword)) {
    let regex = ASCII_KEYWORD_REGEX_CACHE.get(keyword);
    if (!regex) {
      const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      regex = new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`, 'i');
      ASCII_KEYWORD_REGEX_CACHE.set(keyword, regex);
    }
    return regex.test(haystack);
  }
  return haystack.includes(keyword);
}

function resolveSubtypeRule(product: ProductItem): SubtypeRule {
  const haystack = buildProductSearchHaystack(product);
  let bestRule: SubtypeRule | null = null;
  let bestMatches = 0;

  for (const rule of SUBTYPE_RULES) {
    let matches = 0;
    for (const kw of rule.detectKeywords) {
      if (matchesSubtypeKeyword(haystack, kw)) {
        matches += kw.length >= 5 ? 2 : 1;
      }
    }
    if (matches > bestMatches) {
      bestMatches = matches;
      bestRule = rule;
    }
  }

  if (bestRule && bestMatches > 0) {
    return bestRule;
  }

  switch (product.category) {
    case 'fashion':
      return SUBTYPE_RULES[0]; // clothing_apparel
    case 'beauty':
      return SUBTYPE_RULES[4]; // skincare_makeup
    case 'gadget':
      return SUBTYPE_RULES[5]; // tech_gadget
    case 'home':
      return SUBTYPE_RULES[7]; // home_kitchen
    case 'wellness':
      return SUBTYPE_RULES[8]; // wellness_fitness
    case 'pet':
      return SUBTYPE_RULES[9]; // pet_care
    default:
      return GENERAL_SUBTYPE_RULE;
  }
}

export function detectProductPromptFocus(product: ProductItem): ProductPromptFocusMeta {
  const rule = resolveSubtypeRule(product);
  if (rule.subtype === 'general_product') {
    const profile = detectProductPromptProfile(product);
    return {
      subtype: 'general_product',
      labelMy: profile.labelMy,
      labelEn: profile.labelEn,
    };
  }
  return {
    subtype: rule.subtype,
    labelMy: rule.labelMy,
    labelEn: rule.labelEn,
  };
}

function deterministicHash(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function buildSuggestionReasonMy(
  subtype: ProductPromptSubtype,
  categoryId: PromptStyleCategoryId,
): string {
  if (subtype === 'clothing_apparel' && categoryId === 'apparel_tryon') {
    return 'အခန်းမှန်ရှေ့ မျက်နှာမပါဘဲ Neck-Down ဝတ်ပြ/အထည်သားပြပြီး Fit နှင့် Quality ယုံကြည်မှုတိုးစေရန်';
  }
  switch (categoryId) {
    case 'natural_phone_hooks':
      return 'AI Effect မပါဘဲ ပထမ ၃ စက္ကန့်အတွင်း ကိုယ်တိုင်ဖုန်းရိုက် သဘာဝလှုပ်ရှားမှုဖြင့် Scroll ရပ်စေရန်';
    case 'raw_phone_ugc':
      return 'ကြော်ငြာမဆန်ဘဲ အိမ်တွင်း/အပြင် ကိုယ်တိုင်ဖုန်းနဲ့ရိုက်ထားသလို ယုံကြည်မှုအမြင့်ဆုံး UGC';
    case 'first_person_pov':
      return 'ကိုယ်တိုင်မျက်လုံးဖြင့် ကိုင်သုံးနေသလို သဘာဝ First-Person POV ရှုထောင့်';
    case 'two_hand_demo':
      return 'လက်နှစ်ဖက်ဖြင့် ကိုင်ပြ/ဖောက်ပြ/ဖုန်းမိုက်ခ် ASMR ရှင်းရှင်းလင်းလင်း ပြရန်';
    case 'apparel_tryon':
      return 'အခန်းမှန်ရှေ့ အဝတ်အထည် Fit နှင့် အထည်သားကို Neck-Down ဝတ်ပြရန်';
    case 'psych_zeigarnik_loop':
      return 'Open Loop (တစ်ဝက်တစ်ပျက် မပြီးသေးတဲ့လှုပ်ရှားမှု) ဖြင့် အဆုံးထိဆက်ကြည့်ချင်စိတ် ဖြစ်စေရန်';
    case 'psych_pattern_interrupt':
      return 'မထင်မှတ်တဲ့ မြင်ကွင်း/အသံ ဖြတ်တောက်မှုဖြင့် TikTok Scroll ကို ချက်ချင်းရပ်စေရန်';
    case 'psych_dopamine_reward':
      return 'ကောင်းမွန်တဲ့လက်တွေ့ရလဒ်ကို မျှော်လင့်ပြီး အဆုံးထိစောင့်ကြည့်မိစေရန် (Dopamine Payoff)';
    case 'psych_motion_parallax':
      return 'ရှေ့နောက် အနက် Depth ရွေ့လျားမှုဖြင့် မျက်လုံးအလိုအလျောက် လိုက်ကြည့်မိစေရန်';
    case 'psych_sensory_resonance':
      return 'သဘာဝအလင်း၊ သန့်ရှင်းသော Frame နှင့် ASMR အသံဖြင့် စိတ်ငြိမ်ကျေနပ်မှုပေးရန်';
    case 'psych_micro_story':
      return 'အကြောင်းနှင့်အကျိုး (Cause & Effect) ကို မျက်မြင်သက်သေပြပြီး ယုံကြည်မှုတိုးစေရန်';
  }
}

/**
 * Returns a smart, category-diversified list of product-matched prompt style suggestions
 * drawn from the 180-style Authentic Real-Person Smartphone UGC & Psychology Effect library.
 */
export function getProductPromptSuggestions(
  product: ProductItem,
  limit = 18,
): ProductPromptSuggestion[] {
  const profileMeta = detectProductPromptProfile(product);
  const rule = resolveSubtypeRule(product);
  const focus = detectProductPromptFocus(product);
  const productHaystack = buildProductSearchHaystack(product);
  const isApparel = rule.subtype === 'clothing_apparel';
  const isMen = /\b(men|mens|men's|male|boyfriend|husband|menswear|boxer|polo)\b|ผู้ชาย|ของคุณผู้ชาย|အမျိုးသား/i.test(
    productHaystack,
  );
  const isWomen = /\b(women|womens|women's|female|lady|ladies|girl|dress|skirt|blouse|crop\s*top|bra|bikini|heels|maternity|camisole)\b|ผู้หญิง|เดรส|กระโปรง|အမျိုးသမီး|ဂါဝန်|စကတ်/i.test(
    productHaystack,
  );

  const productTokens = Array.from(
    new Set(
      productHaystack
        .split(/[^a-z0-9]+/)
        .filter((token) => token.length >= 4 && token !== 'with' && token !== 'from' && token !== 'pack'),
    ),
  );

  const preferredBoosts = [42, 34, 26, 20, 14, 10];

  const eligibleStyles = READY_MADE_PROMPT_STYLES.filter((style) => {
    if (style.styleCategory !== 'apparel_tryon') return true;
    if (!isApparel) return false;
    if (/^mnd_/i.test(style.id) && isWomen && !isMen) return false;
    if (/^wnd_/i.test(style.id) && isMen && !isWomen) return false;
    return true;
  });

  const scored = eligibleStyles.map((style) => {
    let score = 0;

    const prefIdx = rule.preferredCategories.indexOf(style.styleCategory);
    if (prefIdx !== -1) {
      score += preferredBoosts[prefIdx] ?? 6;
    }

    const profileRank = style.bestForProfiles.indexOf(profileMeta.profile);
    if (profileRank !== -1) {
      const specificity = style.bestForProfiles.length <= 4 ? 10 : 4;
      score += 24 + specificity - Math.min(profileRank * 2, 12);
    }

    const categoryRank = style.bestForCategories.indexOf(product.category);
    if (categoryRank !== -1) {
      score += 12 - Math.min(categoryRank * 2, 6);
    }

    const styleHaystack =
      `${style.name} ${style.bestForLabelEn} ${style.bestForLabelMy} ${style.descMy}`.toLowerCase();

    let styleKeywordHits = 0;
    for (const kw of rule.styleKeywords) {
      if (styleHaystack.includes(kw)) {
        styleKeywordHits += 1;
        if (styleKeywordHits >= 4) break;
      }
    }
    score += styleKeywordHits * 6;

    let directHits = 0;
    for (const token of productTokens) {
      if (styleHaystack.includes(token)) {
        directHits += 1;
        if (directHits >= 2) break;
      }
    }
    score += directHits * 10;

    const tieBreaker = deterministicHash(`${product.id}:${style.id}`) % 6;

    return {
      style,
      score: score + tieBreaker,
      tieBreaker,
    };
  });

  scored.sort((a, b) => b.score - a.score || b.tieBreaker - a.tieBreaker || a.style.number - b.style.number);

  const buckets = new Map<PromptStyleCategoryId, typeof scored>();
  for (const item of scored) {
    const cat = item.style.styleCategory;
    const list = buckets.get(cat);
    if (list) {
      if (list.length < 8) list.push(item);
    } else {
      buckets.set(cat, [item]);
    }
  }

  const orderedCategories = Array.from(buckets.keys()).sort((catA, catB) => {
    const prefA = rule.preferredCategories.indexOf(catA);
    const prefB = rule.preferredCategories.indexOf(catB);
    const topA = buckets.get(catA)?.[0]?.score ?? 0;
    const topB = buckets.get(catB)?.[0]?.score ?? 0;
    if (prefA !== -1 && prefB !== -1) {
      if (Math.abs(topA - topB) >= 18) return topB - topA;
      return prefA - prefB;
    }
    if (prefA !== -1) return -1;
    if (prefB !== -1) return 1;
    return topB - topA;
  });

  const selected: ProductPromptSuggestion[] = [];
  const usedIds = new Set<PromptStyleId>();
  const pickedPerCategory = new Map<PromptStyleCategoryId, number>();

  const maxPasses = 5;
  for (let pass = 0; pass < maxPasses && selected.length < limit; pass += 1) {
    for (const catId of orderedCategories) {
      if (selected.length >= limit) break;
      const cap = rule.maxPerCategory[catId] ?? 3;
      const alreadyPicked = pickedPerCategory.get(catId) ?? 0;
      if (alreadyPicked >= cap) continue;

      const bucket = buckets.get(catId);
      if (!bucket) continue;
      const nextCandidate = bucket.find((entry) => !usedIds.has(entry.style.id));
      if (!nextCandidate) continue;

      usedIds.add(nextCandidate.style.id);
      pickedPerCategory.set(catId, alreadyPicked + 1);
      selected.push({
        style: nextCandidate.style,
        categoryMeta: getPromptStyleCategoryMeta(catId),
        focus,
        reasonMy: buildSuggestionReasonMy(rule.subtype, catId),
        score: nextCandidate.score,
      });
    }
  }

  if (selected.length < limit) {
    for (const item of scored) {
      if (selected.length >= limit) break;
      if (usedIds.has(item.style.id)) continue;
      usedIds.add(item.style.id);
      selected.push({
        style: item.style,
        categoryMeta: getPromptStyleCategoryMeta(item.style.styleCategory),
        focus,
        reasonMy: buildSuggestionReasonMy(rule.subtype, item.style.styleCategory),
        score: item.score,
      });
    }
  }

  return selected;
}

/**
 * Generates a simple one-line reference-image prompt for the chosen style and product.
 * Strictly enforces the rule: returns `prompt: null` when no reference product image is provided.
 */
export function generateReadyStylePrompt(params: {
  styleId: PromptStyleId;
  product: ProductItem;
  hasReferenceImage: boolean;
}): GeneratedPromptResult {
  const style = getReadyStyleById(params.styleId);
  const profile = detectProductPromptProfile(params.product);
  const recommendedIds = getRecommendedPromptStyleIds(params.product);
  const isRecommendedForProduct = recommendedIds.includes(style.id);

  const fitNoteMy = isRecommendedForProduct
    ? `ဒီ Product (${profile.labelMy}) အတွက် အထူးလိုက်ဖက်သော Style ဖြစ်ပါသည် — ${style.bestForLabelMy}`
    : `အထူးလိုက်ဖက်သော Product များ — ${style.bestForLabelMy}`;

  const fitNoteEn = isRecommendedForProduct
    ? `Strong match for ${profile.labelEn} — ideal for ${style.bestForLabelEn}.`
    : `Best suited for ${style.bestForLabelEn}.`;

  if (!params.hasReferenceImage) {
    return {
      style,
      profile,
      prompt: null,
      blockedReason: 'REFERENCE_IMAGE_REQUIRED',
      isRecommendedForProduct,
      fitNoteMy,
      fitNoteEn,
    };
  }

  const rawPrompt = style.buildPrompt({
    profile: profile.profile,
    category: params.product.category,
    atmosphereCue: profile.atmosphereCue,
  });

  const oneLinePrompt = rawPrompt.replace(/\s+/g, ' ').trim();

  return {
    style,
    profile,
    prompt: oneLinePrompt,
    blockedReason: null,
    isRecommendedForProduct,
    fitNoteMy,
    fitNoteEn,
  };
}

export interface RandomSavedAiPromptInput {
  styleId: PromptStyleId;
  versionId: string;
  prompt: string;
  angleLabel?: string;
}

export interface RandomPromptPickResult {
  key: string;
  source: 'ready' | 'ai';
  styleId: PromptStyleId;
  styleNumber: number;
  styleName: string;
  prompt: string;
  versionId?: string;
  angleLabel?: string;
}

/**
 * Picks one random prompt from ALL available prompts in Prompt Generator
 * (all ready-made styles plus any saved AI custom prompts for this product),
 * avoiding immediate repetition when more than one candidate exists.
 */
export function pickRandomPromptCandidate(params: {
  product: ProductItem;
  hasReferenceImage: boolean;
  savedAiPrompts?: RandomSavedAiPromptInput[];
  excludeKey?: string | null;
  randomFn?: () => number;
}): RandomPromptPickResult | null {
  if (!params.hasReferenceImage) return null;

  type Candidate =
    | {
        key: string;
        source: 'ready';
        style: ReadyMadePromptStyle;
      }
    | {
        key: string;
        source: 'ai';
        style: ReadyMadePromptStyle;
        versionId: string;
        prompt: string;
        angleLabel?: string;
      };

  const candidates: Candidate[] = READY_MADE_PROMPT_STYLES.map((style) => ({
    key: `ready:${style.id}`,
    source: 'ready' as const,
    style,
  }));

  if (params.savedAiPrompts && params.savedAiPrompts.length > 0) {
    const byId = new Map(READY_MADE_PROMPT_STYLES.map((s) => [s.id, s]));
    for (const saved of params.savedAiPrompts) {
      const trimmed = saved.prompt?.replace(/\s+/g, ' ').trim();
      const style = byId.get(saved.styleId);
      if (!trimmed || !style) continue;
      candidates.push({
        key: `ai:${saved.styleId}:${saved.versionId}`,
        source: 'ai',
        style,
        versionId: saved.versionId,
        prompt: trimmed,
        angleLabel: saved.angleLabel,
      });
    }
  }

  if (candidates.length === 0) return null;

  const filtered =
    params.excludeKey && candidates.length > 1
      ? candidates.filter((item) => item.key !== params.excludeKey)
      : candidates;
  const pool = filtered.length > 0 ? filtered : candidates;

  const rand = params.randomFn ?? Math.random;
  const rawIndex = Math.floor(rand() * pool.length);
  const safeIndex = Math.max(0, Math.min(pool.length - 1, Number.isFinite(rawIndex) ? rawIndex : 0));
  const chosen = pool[safeIndex];

  if (chosen.source === 'ai') {
    return {
      key: chosen.key,
      source: 'ai',
      styleId: chosen.style.id,
      styleNumber: chosen.style.number,
      styleName: chosen.style.name,
      prompt: chosen.prompt,
      versionId: chosen.versionId,
      angleLabel: chosen.angleLabel,
    };
  }

  const generated = generateReadyStylePrompt({
    styleId: chosen.style.id,
    product: params.product,
    hasReferenceImage: true,
  });
  if (!generated.prompt) return null;

  return {
    key: chosen.key,
    source: 'ready',
    styleId: chosen.style.id,
    styleNumber: chosen.style.number,
    styleName: chosen.style.name,
    prompt: generated.prompt,
  };
}
