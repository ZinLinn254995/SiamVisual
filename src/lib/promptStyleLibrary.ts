import { mergeProductImageUrlLists } from './storage';
import type { CategoryKey, ProductItem } from '../types';
import {
  EXTRA_READY_MADE_PROMPT_STYLES,
  type ExtraPromptStyleId,
} from './promptStyleExtras';
import {
  CHARACTER_READY_MADE_PROMPT_STYLES,
  type CharacterPromptStyleId,
} from './promptStyleCharacters';
import {
  CURATED_READY_MADE_PROMPT_STYLES,
  type CuratedCategoryId,
  type CuratedPromptStyleId,
} from './promptStyleCurated';
import {
  CHARACTER_IN_USE_READY_MADE_PROMPT_STYLES,
  type CharacterInUsePromptStyleId,
} from './promptStyleCharacterInUse';
import {
  COMEDY_READY_MADE_PROMPT_STYLES,
  type ComedyPromptStyleId,
} from './promptStyleComedy';
import {
  AI_FREESTYLE_READY_MADE_PROMPT_STYLES,
  type AiFreestylePromptStyleId,
} from './promptStyleAiFreestyle';
import {
  VIRAL_TOPUP_READY_MADE_PROMPT_STYLES,
  type ViralTopupPromptStyleId,
} from './promptStyleViralTopup';
import {
  ASMR_TOPUP_READY_MADE_PROMPT_STYLES,
  type AsmrTopupPromptStyleId,
} from './promptStyleAsmrTopup';

export type ProductCategoryKey = Exclude<CategoryKey, 'all'>;

export type PromptStyleCategoryId =
  | 'ai_freestyle'
  | 'comedy_funny'
  | 'character_showcase'
  | 'character_in_use'
  | CuratedCategoryId
  | 'luxury_editorial'
  | 'cinematic_camera'
  | 'nature_elements'
  | 'futuristic_tech'
  | 'magic_fantasy'
  | 'abstract_art'
  | 'lifestyle_scene'
  | 'impact_reveal';

export interface PromptStyleCategoryMeta {
  id: PromptStyleCategoryId;
  labelEn: string;
  labelMy: string;
}

export const PROMPT_STYLE_CATEGORIES: PromptStyleCategoryMeta[] = [
  {
    id: 'ai_freestyle',
    labelEn: 'AI Creative Freedom',
    labelMy: 'AI စိတ်ကြိုက်ဖန်တီးမှု (Freestyle)',
  },
  { id: 'comedy_funny', labelEn: 'Comedy & Funny', labelMy: 'ဟာသနှင့် ရယ်စရာပုံစံများ' },
  { id: 'character_showcase', labelEn: 'Characters & Models', labelMy: 'Character နှင့် Model များ' },
  {
    id: 'character_in_use',
    labelEn: 'Character Try-On & In-Use',
    labelMy: 'Character ဝတ်ဆင်/အသုံးပြုပြသခြင်း',
  },
  { id: 'viral_tiktok_hooks', labelEn: 'Viral TikTok & Hooks', labelMy: 'Viral TikTok နှင့် Hook များ' },
  { id: 'asmr_sensory', labelEn: 'ASMR & Sensory', labelMy: 'ASMR နှင့် အာရုံခံစားမှု' },
  { id: 'luxury_editorial', labelEn: 'Luxury & Editorial', labelMy: 'ဇိမ်ခံနှင့် Premium' },
  { id: 'cinematic_camera', labelEn: 'Camera & Motion', labelMy: 'ကင်မရာနှင့် လှုပ်ရှားမှု' },
  { id: 'nature_elements', labelEn: 'Nature & Elements', labelMy: 'သဘာဝနှင့် ရေ/မီး/လေ' },
  { id: 'futuristic_tech', labelEn: 'Tech & Neon', labelMy: 'နည်းပညာနှင့် Neon' },
  { id: 'magic_fantasy', labelEn: 'Magic & Surreal', labelMy: 'မှော်ဆန်နှင့် စိတ်ကူးယဉ်' },
  { id: 'abstract_art', labelEn: 'Art & Texture', labelMy: 'အနုပညာနှင့် Texture' },
  { id: 'retro_cinema', labelEn: 'Retro & Film Cinema', labelMy: 'Retro နှင့် ရုပ်ရှင်စတိုင်' },
  { id: 'lifestyle_scene', labelEn: 'Lifestyle & Worlds', labelMy: 'Lifestyle နှင့် မြင်ကွင်း' },
  { id: 'festive_seasonal', labelEn: 'Festive & Cultural', labelMy: 'ပွဲတော်နှင့် ရာသီအလိုက်' },
  { id: 'impact_reveal', labelEn: 'High-Impact Reveals', labelMy: 'ထူးခြားသော Reveal များ' },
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

export type BasePromptStyleId =
  | 'cinematic_luxury_reveal'
  | 'magical_transformation'
  | 'water_splash_motion'
  | 'futuristic_hologram'
  | 'nature_bloom'
  | 'fire_and_flame'
  | 'ice_and_freeze'
  | 'explosion_reveal'
  | 'floating_3d_product'
  | 'neon_energy'
  | 'golden_particle_luxury'
  | 'glass_and_reflection'
  | 'portal_reveal'
  | 'wind_and_motion'
  | 'macro_detail_showcase'
  | 'miniature_world'
  | 'particle_transformation'
  | 'studio_spotlight'
  | 'surreal_dream_world'
  | 'dynamic_camera_orbit'
  | 'magnetic_attraction'
  | 'liquid_metal_flow'
  | 'crystal_shatter'
  | 'smoke_reveal'
  | 'gravity_defying'
  | 'light_painting'
  | 'fabric_wave_motion'
  | 'cosmic_galaxy'
  | 'geometric_motion'
  | 'time_freeze'
  | 'ink_in_water'
  | 'rainbow_prism'
  | 'sandstorm_reveal'
  | 'robotic_assembly'
  | 'origami_transformation'
  | 'bubble_world'
  | 'mirror_dimension'
  | 'speed_ramp_action'
  | 'underwater_fantasy'
  | 'color_powder_burst';

export type PromptStyleId =
  | BasePromptStyleId
  | ExtraPromptStyleId
  | CharacterPromptStyleId
  | CuratedPromptStyleId
  | CharacterInUsePromptStyleId
  | ComedyPromptStyleId
  | AiFreestylePromptStyleId
  | ViralTopupPromptStyleId
  | AsmrTopupPromptStyleId;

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
  /** Short natural surface/setting accent tuned to the product type, always universal-safe. */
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
    atmosphereCue: 'clean beauty-commercial studio ambiance',
  },
  fragrance_jewelry: {
    profile: 'fragrance_jewelry',
    labelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် ဇိမ်ခံပစ္စည်း',
    labelEn: 'Fragrance, Jewelry & Luxury',
    atmosphereCue: 'refined luxury boutique studio ambiance',
  },
  beverage_food: {
    profile: 'beverage_food',
    labelMy: 'အစားအသောက်နှင့် အဖျော်ယမကာ',
    labelEn: 'Food & Beverage',
    atmosphereCue: 'fresh high-speed commercial studio ambiance',
  },
  electronics_gadget: {
    profile: 'electronics_gadget',
    labelMy: 'နည်းပညာနှင့် အီလက်ထရောနစ်ပစ္စည်း',
    labelEn: 'Tech & Gadgets',
    atmosphereCue: 'sleek modern flagship tech commercial ambiance',
  },
  home_kitchen: {
    profile: 'home_kitchen',
    labelMy: 'အိမ်သုံးနှင့် မီးဖိုချောင်ပစ္စည်း',
    labelEn: 'Home & Kitchen',
    atmosphereCue: 'polished lifestyle commercial studio ambiance',
  },
  fashion_apparel: {
    profile: 'fashion_apparel',
    labelMy: 'ဖက်ရှင်၊ အဝတ်အထည်နှင့် အသုံးအဆောင်',
    labelEn: 'Fashion & Accessories',
    atmosphereCue: 'high-fashion editorial studio ambiance',
  },
  wellness_supplement: {
    profile: 'wellness_supplement',
    labelMy: 'ကျန်းမာရေးနှင့် ဖြည့်စွက်အာဟာရ',
    labelEn: 'Wellness & Supplements',
    atmosphereCue: 'clean natural wellness commercial ambiance',
  },
  pet_care: {
    profile: 'pet_care',
    labelMy: 'အိမ်မွေးတိရစ္ဆာန် အသုံးအဆောင်',
    labelEn: 'Pet Care & Supplies',
    atmosphereCue: 'warm playful commercial studio ambiance',
  },
  general: {
    profile: 'general',
    labelMy: 'အထွေထွေ Product',
    labelEn: 'General Product',
    atmosphereCue: 'premium commercial studio ambiance',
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
    return /^https?:\/\//i.test(trimmed) || /^data:image\/(png|jpe?g|webp|gif|avif)/i.test(trimmed) || /^blob:/i.test(trimmed);
  });
}

const BASE_STYLE_CATEGORY_MAP: Record<BasePromptStyleId, PromptStyleCategoryId> = {
  cinematic_luxury_reveal: 'luxury_editorial',
  magical_transformation: 'magic_fantasy',
  water_splash_motion: 'nature_elements',
  futuristic_hologram: 'futuristic_tech',
  nature_bloom: 'nature_elements',
  fire_and_flame: 'nature_elements',
  ice_and_freeze: 'nature_elements',
  explosion_reveal: 'impact_reveal',
  floating_3d_product: 'cinematic_camera',
  neon_energy: 'futuristic_tech',
  golden_particle_luxury: 'luxury_editorial',
  glass_and_reflection: 'luxury_editorial',
  portal_reveal: 'magic_fantasy',
  wind_and_motion: 'nature_elements',
  macro_detail_showcase: 'cinematic_camera',
  miniature_world: 'lifestyle_scene',
  particle_transformation: 'impact_reveal',
  studio_spotlight: 'luxury_editorial',
  surreal_dream_world: 'magic_fantasy',
  dynamic_camera_orbit: 'cinematic_camera',
  magnetic_attraction: 'impact_reveal',
  liquid_metal_flow: 'abstract_art',
  crystal_shatter: 'impact_reveal',
  smoke_reveal: 'impact_reveal',
  gravity_defying: 'magic_fantasy',
  light_painting: 'futuristic_tech',
  fabric_wave_motion: 'abstract_art',
  cosmic_galaxy: 'magic_fantasy',
  geometric_motion: 'abstract_art',
  time_freeze: 'cinematic_camera',
  ink_in_water: 'abstract_art',
  rainbow_prism: 'abstract_art',
  sandstorm_reveal: 'nature_elements',
  robotic_assembly: 'futuristic_tech',
  origami_transformation: 'abstract_art',
  bubble_world: 'magic_fantasy',
  mirror_dimension: 'luxury_editorial',
  speed_ramp_action: 'cinematic_camera',
  underwater_fantasy: 'magic_fantasy',
  color_powder_burst: 'impact_reveal',
};

type BaseStyleDefinition = Omit<ReadyMadePromptStyle, 'id' | 'styleCategory'> & {
  id: BasePromptStyleId;
};

const BASE_READY_MADE_PROMPT_STYLES: BaseStyleDefinition[] = [
  {
    id: 'cinematic_luxury_reveal',
    number: 1,
    name: 'Cinematic Luxury Reveal',
    descMy: 'ဇိမ်ခံဆန်သော အလင်းရောင်နှင့် Product Reveal',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာ၊ နာရီ၊ အလှကုန်နှင့် Premium Product များ',
    bestForLabelEn: 'Perfume, Jewelry, Watches, Skincare & Premium Goods',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a cinematic luxury product reveal using the exact reference image, with dramatic golden light sweeping across the product, a slow elegant camera push-in, subtle floating golden particles, and ${atmosphereCue}, preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'magical_transformation',
    number: 2,
    name: 'Magical Transformation',
    descMy: 'မှော်ဆန်သော အလင်းတန်းနှင့် Particle Effects',
    bestForCategories: ['beauty', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Serum၊ အလှကုန်၊ ရေမွှေး၊ ဖြည့်စွက်အာဟာရနှင့် Gift Item များ',
    bestForLabelEn: 'Serums, Cosmetics, Fragrance, Supplements & Gift Items',
    buildPrompt: () =>
      `Bring the product in the reference image to life with magical glowing particles swirling around it, elegant light trails and a beautiful energy burst, while the camera slowly orbits the product and its original appearance remains completely unchanged.`,
  },
  {
    id: 'water_splash_motion',
    number: 3,
    name: 'Water Splash Motion',
    descMy: 'ရေစက်နှင့် ရေလှိုင်းလှုပ်ရှားမှု',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'မျက်နှာသစ်ဆေး၊ Moisturizer၊ ရေမွှေး၊ အဖျော်ယမကာနှင့် ရေစိုခံပစ္စည်းများ',
    bestForLabelEn: 'Cleansers, Skincare, Beverages, Waterproof & Fresh Care',
    buildPrompt: () =>
      `Create a dynamic product commercial with realistic water splashes and sparkling droplets moving dramatically around the exact product in the reference image, using smooth slow-motion effects and cinematic camera movement while keeping the product completely dry, intact, and unchanged.`,
  },
  {
    id: 'futuristic_hologram',
    number: 4,
    name: 'Futuristic Hologram',
    descMy: 'Neon Light နှင့် Hologram Effects',
    bestForCategories: ['gadget', 'home'],
    bestForProfiles: ['electronics_gadget', 'general'],
    bestForLabelMy: 'နားကြပ်၊ Smart Watch၊ Power Bank၊ ဖုန်းအပိုပစ္စည်းနှင့် Tech Gadget များ',
    bestForLabelEn: 'Earbuds, Smartwatches, Chargers & Tech Gadgets',
    buildPrompt: ({ atmosphereCue }) =>
      `Showcase the exact product from the reference image surrounded by sleek holographic light rings and subtle futuristic neon accents in a ${atmosphereCue}, with a smooth cinematic camera glide that keeps the original product shape, details, logo, and colors completely unchanged.`,
  },
  {
    id: 'nature_bloom',
    number: 5,
    name: 'Nature Bloom',
    descMy: 'ပန်းပွင့်နှင့် သဘာဝအလှတရားများ',
    bestForCategories: ['beauty', 'wellness', 'pet', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry', 'pet_care', 'beverage_food'],
    bestForLabelMy: 'သဘာဝအလှကုန်၊ Herbal ဖြည့်စွက်အာဟာရ၊ ရေမွှေး၊ လက်ဖက်ရည်နှင့် အိမ်မွေးတိရစ္ဆာန်ပစ္စည်းများ',
    bestForLabelEn: 'Organic Skincare, Herbal Wellness, Tea, Fragrance & Pet Care',
    buildPrompt: () =>
      `Present the exact product in the reference image resting naturally as delicate fresh petals and green botanical leaves gently bloom around it in soft morning sunlight, with a slow graceful camera drift while preserving the original product design, colors, logo, and packaging untouched.`,
  },
  {
    id: 'fire_and_flame',
    number: 6,
    name: 'Fire & Flame',
    descMy: 'မီးတောက်နှင့် အပူလှိုင်း Effects',
    bestForCategories: ['home', 'wellness', 'gadget'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'အစပ်အစားအစာ၊ မီးဖိုချောင်အိုးခွက်၊ Sport/Energy ပစ္စည်းနှင့် Bold Fragrance များ',
    bestForLabelEn: 'Spicy Foods, Cookware, Energy Products & Bold Fragrances',
    buildPrompt: () =>
      `Create a bold cinematic commercial featuring the exact product from the reference image framed by controlled glowing embers and dramatic warm flame waves moving cleanly behind it, with slow-motion camera tension while keeping the product completely untouched, sharp, and unchanged.`,
  },
  {
    id: 'ice_and_freeze',
    number: 7,
    name: 'Ice & Freeze',
    descMy: 'ရေခဲနှင့် အေးခဲသွားသော Effects',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'အအေးဘူး၊ Cooling Gel/Skincare၊ Tumbler ဓာတ်ဘူးနှင့် Refreshing Product များ',
    bestForLabelEn: 'Cold Drinks, Cooling Skincare, Tumblers & Refreshing Items',
    buildPrompt: () =>
      `Showcase the exact product in the reference image surrounded by crystalline ice shards, cool frosty mist, and crisp Arctic light reflections in smooth slow motion, with an elegant cinematic push-in that preserves the original product design, label, colors, and packaging perfectly.`,
  },
  {
    id: 'explosion_reveal',
    number: 8,
    name: 'Explosion Reveal',
    descMy: 'အလင်းရောင်နှင့် အမှုန်အမွှားများ ပေါက်ကွဲထွက်လာသောပုံစံ',
    bestForCategories: ['gadget', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Launch အသစ် Product များ၊ Gadget၊ Sneaker၊ အဖျော်ယမကာနှင့် Makeup များ',
    bestForLabelEn: 'New Launches, Gadgets, Sneakers, Drinks & Makeup',
    buildPrompt: () =>
      `Create a high-impact slow-motion commercial where radiant light and fine sparkling particles burst outward behind the exact product from the reference image to reveal it heroically at center frame, keeping the original product shape, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'floating_3d_product',
    number: 9,
    name: '3D Floating Product',
    descMy: 'Product ကို လေပေါ်တွင် သုံးဖက်မြင် လှုပ်ရှားစေသောပုံစံ',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'ဖိနပ်၊ အိတ်၊ ဖုန်း/နားကြပ်၊ အလှကုန်ဘူးနှင့် Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Shoes, Bags, Electronics, Bottles & All Retail Products',
    buildPrompt: ({ atmosphereCue }) =>
      `Animate the exact product from the reference image floating weightlessly in mid-air with a gentle smooth three-dimensional tilt and soft studio shadows beneath it in a ${atmosphereCue}, maintaining the exact original design, proportions, logo, colors, and packaging without any distortion.`,
  },
  {
    id: 'neon_energy',
    number: 10,
    name: 'Neon Energy',
    descMy: 'Neon အလင်းရောင်နှင့် စွမ်းအင်လှိုင်းများ',
    bestForCategories: ['gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Gaming ပစ္စည်း၊ နားကြပ်၊ Energy Drink၊ Streetwear နှင့် LED Gadget များ',
    bestForLabelEn: 'Gaming Gear, Audio, Energy Drinks, Streetwear & LED Tech',
    buildPrompt: () =>
      `Create an energetic commercial featuring the exact product in the reference image illuminated by vibrant flowing neon light ribbons and sleek glowing energy waves in a dark modern studio, with smooth dynamic camera motion while preserving the original product design, colors, and logo accurately.`,
  },
  {
    id: 'golden_particle_luxury',
    number: 11,
    name: 'Golden Particle Luxury',
    descMy: 'ရွှေရောင်အမှုန်အမွှားများဖြင့် Premium Look',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Anti-Aging Skincare၊ ရေမွှေး၊ လက်ဝတ်ရတနာ၊ Collagen နှင့် VIP လက်ဆောင်များ',
    bestForLabelEn: 'Anti-Aging Skincare, Perfume, Jewelry, Collagen & Luxury Gifts',
    buildPrompt: () =>
      `Present the exact product from the reference image bathed in warm champagne-gold light as fine shimmering golden dust drifts gracefully across the dark luxury studio, with a slow silky camera pull-in that keeps the original product packaging, logo, colors, and silhouette completely unchanged.`,
  },
  {
    id: 'glass_and_reflection',
    number: 12,
    name: 'Glass & Reflection',
    descMy: 'မှန်သားနှင့် အလင်းပြန်ဟပ်မှု Effects',
    bestForCategories: ['beauty', 'gadget', 'home', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'ဖန်ပုလင်း Skincare/ရေမွှေး၊ မျက်မှန်၊ နာရီ၊ ဖုန်းနှင့် မှန်သားပစ္စည်းများ',
    bestForLabelEn: 'Glass Bottles, Eyewear, Watches, Smartphones & Glassware',
    buildPrompt: () =>
      `Showcase the exact product in the reference image resting on a crystal-clear reflective glass surface with soft prism light caustics and mirror-like reflections gliding across the studio, using a slow refined camera pan while keeping the original product design, logo, colors, and packaging perfectly intact.`,
  },
  {
    id: 'portal_reveal',
    number: 13,
    name: 'Portal Reveal',
    descMy: 'အလင်းဝင်ပေါက်မှ Product ပေါ်လာသောပုံစံ',
    bestForCategories: ['gadget', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Tech Gadget အသစ်၊ Signature ရေမွှေး၊ Limited Fashion နှင့် Hero Launch Product များ',
    bestForLabelEn: 'Hero Launches, Smart Tech, Signature Fragrances & Limited Drops',
    buildPrompt: () =>
      `Reveal the exact product from the reference image emerging smoothly forward through a glowing circular ring of soft cinematic light in an atmospheric studio, with an elegant forward camera glide that preserves the original product shape, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'wind_and_motion',
    number: 14,
    name: 'Wind & Motion',
    descMy: 'လေတိုက်ခတ်မှုနှင့် သဘာဝလှုပ်ရှားမှုများ',
    bestForCategories: ['fashion', 'beauty', 'home', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'အဝတ်အထည်၊ ဆံပင်အလှကုန်၊ လေသန့်စက်/ပန်ကာ၊ ရေမွှေးနှင့် အိမ်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Apparel, Haircare, Fans/Purifiers, Perfume & Lifestyle Goods',
    buildPrompt: () =>
      `Create a fresh natural product commercial using the exact reference image, with soft sunlit breezes gently rippling translucent silk ribbons and light air currents around the product while the camera glides smoothly and the original product design, colors, and packaging remain completely unchanged.`,
  },
  {
    id: 'macro_detail_showcase',
    number: 15,
    name: 'Macro Detail Showcase',
    descMy: 'Product အသေးစိတ်ကို အနီးကပ်ပြသသောပုံစံ',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'လက်ဝတ်ရတနာ၊ နာရီ၊ သားရေအိတ်၊ Skincare Texture နှင့် အရည်အသွေးမြင့် Gadget များ',
    bestForLabelEn: 'Jewelry, Watches, Leather Goods, Skincare Packaging & Precision Tech',
    buildPrompt: ({ atmosphereCue }) =>
      `Capture an ultra-clean macro product showcase of the exact product in the reference image, with a silky slow close-up camera glide highlighting its crisp edges, refined texture, and craftsmanship in a ${atmosphereCue}, preserving every original detail, logo, color, and proportion faithfully.`,
  },
  {
    id: 'miniature_world',
    number: 16,
    name: 'Miniature World',
    descMy: 'Product ကို သေးငယ်သောကမ္ဘာတစ်ခုအတွင်း ဖန်တီးပြသခြင်း',
    bestForCategories: ['home', 'pet', 'wellness', 'beauty'],
    bestForProfiles: ['home_kitchen', 'pet_care', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'အိမ်သုံးပစ္စည်း၊ အိမ်မွေးတိရစ္ဆာန်ပစ္စည်း၊ အစားအသောက်၊ ကလေးပစ္စည်းနှင့် Lifestyle Item များ',
    bestForLabelEn: 'Home Goods, Pet Supplies, Food & Drink, Kids & Lifestyle Items',
    buildPrompt: () =>
      `Place the exact product from the reference image as the grand centerpiece inside a charming handcrafted miniature diorama scene with soft warm daylight and gentle depth of field, using a smooth cinematic camera drift while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'particle_transformation',
    number: 17,
    name: 'Particle Transformation',
    descMy: 'အမှုန်အမွှားများမှ Product ပေါ်လာသောပုံစံ',
    bestForCategories: ['beauty', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'wellness_supplement', 'fragrance_jewelry'],
    bestForLabelMy: 'Powder/Serum အလှကုန်၊ ဖြည့်စွက်အာဟာရ၊ နည်းပညာပစ္စည်းနှင့် Premium Reveal များ',
    bestForLabelEn: 'Cosmetics, Powders, Supplements, Tech & Dramatic Reveals',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a sleek visual reveal where luminous fine particles swirl together in smooth slow motion and settle effortlessly to reveal the exact product from the reference image in a ${atmosphereCue}, keeping the final product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'studio_spotlight',
    number: 18,
    name: 'Studio Spotlight',
    descMy: 'Professional Studio မီးအလင်းရောင်ဖြင့် ပြသခြင်း',
    bestForCategories: ['home', 'gadget', 'fashion', 'beauty', 'wellness', 'pet'],
    bestForProfiles: [
      'home_kitchen',
      'electronics_gadget',
      'fashion_apparel',
      'skincare_beauty',
      'wellness_supplement',
      'pet_care',
      'beverage_food',
      'fragrance_jewelry',
      'general',
    ],
    bestForLabelMy: 'Product အမျိုးအစားအားလုံး (Clean Commercial & E-commerce Hero Shot)',
    bestForLabelEn: 'All Product Categories (Clean E-Commerce Hero Commercial)',
    buildPrompt: () =>
      `Showcase the exact product in the reference image on a clean minimalist pedestal under a sculpted professional studio spotlight with soft crisp rim lighting and gentle shadows, using a steady cinematic camera push-in that preserves the original product design, logo, colors, and packaging with total accuracy.`,
  },
  {
    id: 'surreal_dream_world',
    number: 19,
    name: 'Surreal Dream World',
    descMy: 'စိတ်ကူးယဉ်ဆန်သော ကမ္ဘာတစ်ခုအတွင်း ပြသခြင်း',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'ရေမွှေး၊ ဖက်ရှင်အသုံးအဆောင်၊ Sleep/Aroma Wellness နှင့် Creative Beauty များ',
    bestForLabelEn: 'Perfume, Fashion, Aroma/Sleep Wellness & Creative Beauty',
    buildPrompt: () =>
      `Present the exact product from the reference image floating gracefully in a serene pastel dreamscape of soft glowing clouds and gentle iridescent horizon light, with a dreamy slow-motion camera glide while keeping the original product appearance, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'dynamic_camera_orbit',
    number: 20,
    name: 'Dynamic Camera Orbit',
    descMy: 'Product ပတ်လည် ကင်မရာလှည့်ပတ်ရိုက်ကူးသောပုံစံ',
    bestForCategories: ['gadget', 'fashion', 'home', 'beauty', 'pet', 'wellness'],
    bestForProfiles: [
      'electronics_gadget',
      'fashion_apparel',
      'home_kitchen',
      'skincare_beauty',
      'fragrance_jewelry',
      'beverage_food',
      'wellness_supplement',
      'pet_care',
      'general',
    ],
    bestForLabelMy: '360° ပုံစံပြသလိုသော Product အားလုံး (Gadget၊ ဖိနပ်၊ အိတ်၊ အိမ်သုံးနှင့် အလှကုန်)',
    bestForLabelEn: 'All Products Needing a 360° Hero Showcase (Tech, Bags, Home & Beauty)',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a smooth dynamic commercial shot where the camera performs an energetic yet silky 360-degree orbit around the exact product in the reference image inside a ${atmosphereCue}, keeping sharp focus on the product while preserving its original shape, design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'magnetic_attraction',
    number: 21,
    name: 'Magnetic Attraction',
    descMy: 'ပတ်ဝန်းကျင်ရှိ ပစ္စည်းများ Product ဆီသို့ သံလိုက်ကဲ့သို့ ဆွဲငင်လာသောပုံစံ',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'MagSafe/Tech Gadget၊ ရေမွှေး၊ နာရီ၊ လက်ဝတ်ရတနာနှင့် Hero Product များ',
    bestForLabelEn: 'MagSafe & Tech Gadgets, Perfume, Watches & Hero Products',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a captivating commercial using the exact reference image where sleek ambient elements and shimmering accents glide smoothly inward as if pulled by magnetic attraction toward the product in a ${atmosphereCue}, while the camera slowly pushes in and the original product design, logo, colors, and packaging remain completely unchanged.`,
  },
  {
    id: 'liquid_metal_flow',
    number: 22,
    name: 'Liquid Metal Flow',
    descMy: 'သတ္တုရည်များ စီးဆင်းလှုပ်ရှားပြီး Product ကို ဝန်းရံထားသောပုံစံ',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'ဖုန်း/နားကြပ်၊ နာရီ၊ လက်ဝတ်ရတနာ၊ Premium ရေမွှေးနှင့် Metallic Gadget များ',
    bestForLabelEn: 'Audio & Tech, Watches, Jewelry, Luxury Perfume & Metallic Goods',
    buildPrompt: () =>
      `Showcase the exact product from the reference image surrounded by glossy sculpted ribbons of flowing liquid chrome and molten silver moving gracefully in smooth slow motion, with a refined cinematic camera glide that keeps the original product shape, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'crystal_shatter',
    number: 23,
    name: 'Crystal Shatter',
    descMy: 'Crystal အပိုင်းအစများ ကွဲထွက်လွင့်စင်လာသောပုံစံ',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'ရေမွှေးပုလင်း၊ လက်ဝတ်ရတနာ၊ Serum/Glass Skincare နှင့် Flagship Tech များ',
    bestForLabelEn: 'Perfume Bottles, Jewelry, Glass Skincare & Flagship Tech',
    buildPrompt: () =>
      `Create a dramatic slow-motion reveal where sparkling transparent crystal shards break cleanly apart in mid-air to unveil the exact product in the reference image shimmering at center frame, keeping the product completely unscratched with its original design, logo, colors, and packaging preserved perfectly.`,
  },
  {
    id: 'smoke_reveal',
    number: 24,
    name: 'Smoke Reveal',
    descMy: 'မီးခိုးများကြားမှ Product တဖြည်းဖြည်း ပေါ်ထွက်လာသောပုံစံ',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'ရေမွှေး၊ ကော်ဖီ/လက်ဖက်ရည်၊ Aroma Diffuser၊ Men Grooming နှင့် Dark-Tone Gadget များ',
    bestForLabelEn: 'Perfume, Coffee/Tea, Aroma Diffusers, Grooming & Sleek Tech',
    buildPrompt: () =>
      `Reveal the exact product from the reference image emerging gradually through soft swirling wisps of backlit velvet smoke in a moody cinematic studio, with a slow steady camera push-in that preserves the original product silhouette, logo, colors, and packaging with crisp clarity.`,
  },
  {
    id: 'gravity_defying',
    number: 25,
    name: 'Gravity Defying',
    descMy: 'ဆွဲငင်အားမရှိသကဲ့သို့ ပတ်ဝန်းကျင်ပစ္စည်းများ လွင့်မျောနေသောပုံစံ',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'ဖိနပ်၊ နားကြပ်၊ အားကစားပစ္စည်း၊ အဖျော်ယမကာနှင့် Lightweight Product များ',
    bestForLabelEn: 'Sneakers, Headphones, Sport Gear, Beverages & Lightweight Goods',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a weightless commercial scene using the exact reference image where surrounding studio elements float effortlessly in zero gravity around the suspended product in a ${atmosphereCue}, with a smooth floating camera drift while keeping the original product design, proportions, logo, and colors completely unchanged.`,
  },
  {
    id: 'light_painting',
    number: 26,
    name: 'Light Painting',
    descMy: 'အလင်းတန်းများဖြင့် Product ပတ်လည်တွင် အနုပညာမြောက်သော လှုပ်ရှားမှုဖန်တီးခြင်း',
    bestForCategories: ['gadget', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Smart Tech၊ LED/Audio Gadget၊ ရေမွှေး၊ Makeup နှင့် Night-Glow Product များ',
    bestForLabelEn: 'Smart Tech, Audio, Perfume, Makeup & Creative Night Campaigns',
    buildPrompt: () =>
      `Bring the exact product in the reference image to life as graceful glowing ribbons of long-exposure light paint artistic luminous trails orbiting smoothly around it in a sleek dark studio, with cinematic camera motion while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fabric_wave_motion',
    number: 27,
    name: 'Fabric Wave Motion',
    descMy: 'ပိုးသားနှင့် အထည်စများ လှပစွာ လှုပ်ရှားဝန်းရံနေသောပုံစံ',
    bestForCategories: ['fashion', 'beauty', 'home'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'အဝတ်အထည်၊ အိတ်၊ ပိုးသား/အိပ်ရာခင်း၊ Body Lotion နှင့် နူးညံ့သော အလှကုန်များ',
    bestForLabelEn: 'Apparel, Bags, Bedding, Body Care & Silky Skincare Products',
    buildPrompt: () =>
      `Present the exact product from the reference image framed by lustrous flowing silk fabric waves billowing gently in slow motion around it under soft editorial studio light, with a graceful camera glide that preserves the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'cosmic_galaxy',
    number: 28,
    name: 'Cosmic Galaxy',
    descMy: 'ကြယ်တာရာများနှင့် Galaxy နောက်ခံအတွင်း Product ကို ပြသခြင်း',
    bestForCategories: ['gadget', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Night Serum/Skincare၊ ရေမွှေး၊ Gaming/Tech Gadget နှင့် Sleep Wellness များ',
    bestForLabelEn: 'Night Skincare, Perfume, Gaming Tech & Sleep Wellness',
    buildPrompt: () =>
      `Showcase the exact product in the reference image floating serenely against a deep luminous cosmic galaxy backdrop filled with distant twinkling stars and soft glowing nebula light, with a slow majestic camera orbit while keeping the original product appearance, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'geometric_motion',
    number: 29,
    name: 'Geometric Motion',
    descMy: 'ဂျီဩမေတြီပုံစံများ ရွေ့လျားပေါင်းစပ်ပြီး Product ကို ဖော်ပြခြင်း',
    bestForCategories: ['home', 'gadget', 'fashion', 'beauty'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Modern အိမ်သုံးပစ္စည်း၊ Minimalist Skincare၊ Gadget နှင့် ဖက်ရှင်အသုံးအဆောင်များ',
    bestForLabelEn: 'Modern Homeware, Minimalist Skincare, Tech & Contemporary Fashion',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a crisp modern commercial featuring the exact product from the reference image framed by clean architectural geometric blocks and minimal shapes gliding smoothly into balanced alignment inside a ${atmosphereCue}, with refined camera movement while keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'time_freeze',
    number: 30,
    name: 'Time Freeze',
    descMy: 'ပတ်ဝန်းကျင်လှုပ်ရှားမှုများ ရပ်တန့်နေပြီး Product သာ ထင်ရှားနေသောပုံစံ',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['beverage_food', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'အဖျော်ယမကာ၊ ဖိနပ်၊ Action/Sport Gadget၊ ရေမွှေးနှင့် Anti-Aging Skincare များ',
    bestForLabelEn: 'Beverages, Sneakers, Action Tech, Perfume & Anti-Aging Skincare',
    buildPrompt: () =>
      `Create a cinematic bullet-time commercial where dynamic surrounding motion and suspended droplets freeze completely still in mid-air while the camera smoothly glides around the sharp, hero-lit exact product in the reference image, preserving its original design, logo, colors, and packaging untouched.`,
  },
  {
    id: 'ink_in_water',
    number: 31,
    name: 'Ink in Water',
    descMy: 'ရောင်စုံမင်များ ရေထဲတွင် ပျံ့နှံ့သကဲ့သို့ အနုပညာမြောက်စွာ ဖော်ပြခြင်း',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'နှုတ်ခမ်းနီ/Makeup၊ ရေမွှေး၊ Hair Dye/Serum နှင့် Artistic Lifestyle Product များ',
    bestForLabelEn: 'Makeup, Lipsticks, Perfume, Haircare & Artistic Lifestyle Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image in an artistic slow-motion commercial as rich velvety plumes of colorful ink bloom gracefully through crystal-clear water behind it, with a fluid cinematic camera push-in that keeps the product completely dry, crisp, and unchanged in design, logo, and colors.`,
  },
  {
    id: 'rainbow_prism',
    number: 32,
    name: 'Rainbow Prism',
    descMy: 'သက်တံရောင် အလင်းပြန်ဟပ်မှုများဖြင့် Product ကို အလှဆင်ခြင်း',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Sunscreen/Glow Skincare၊ ဖန်ပုလင်း ရေမွှေး၊ မျက်မှန်၊ လက်ဝတ်ရတနာနှင့် မှန်သားပစ္စည်းများ',
    bestForLabelEn: 'Glow Skincare, Glass Perfume, Eyewear, Jewelry & Crystalware',
    buildPrompt: () =>
      `Illuminate the exact product in the reference image with delicate crystal prism refractions and soft pastel rainbow light beams gliding gently across a bright minimalist studio, using a slow elegant camera pan while preserving the original product design, logo, colors, and packaging accurately.`,
  },
  {
    id: 'sandstorm_reveal',
    number: 33,
    name: 'Sandstorm Reveal',
    descMy: 'သဲမှုန်များ လေထဲတွင် လှုပ်ရှားပြီး Product ပေါ်ထွက်လာသောပုံစံ',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'Oud/Warm ရေမွှေး၊ Outdoor/Rugged Gadget၊ နာရီ၊ သားရေအိတ်နှင့် Scrub/Mineral Skincare များ',
    bestForLabelEn: 'Warm Fragrances, Rugged Tech, Watches, Leather & Mineral Care',
    buildPrompt: () =>
      `Create an epic cinematic reveal where fine golden desert sand streams swiftly across the frame on warm backlit air currents and parts smoothly to unveil the exact product from the reference image, keeping the product completely clean with its original design, logo, colors, and packaging preserved perfectly.`,
  },
  {
    id: 'robotic_assembly',
    number: 34,
    name: 'Robotic Assembly',
    descMy: 'စက်ရုပ်လက်တံများက Product ပတ်လည်တွင် နည်းပညာဆန်စွာ လှုပ်ရှားနေသောပုံစံ',
    bestForCategories: ['gadget', 'home'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'general'],
    bestForLabelMy: 'Smart Home စက်ပစ္စည်း၊ ဖုန်း/Laptop အပိုပစ္စည်း၊ Power Tools နှင့် High-Tech Gadget များ',
    bestForLabelEn: 'Smart Home Appliances, Electronics, Power Tools & High-Tech Gear',
    buildPrompt: () =>
      `Showcase the exact product in the reference image inside a sleek futuristic precision lab as polished robotic arms glide cleanly around it with subtle calibration light sweeps, using smooth cinematic camera motion while keeping the original product structure, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'origami_transformation',
    number: 35,
    name: 'Origami Transformation',
    descMy: 'စက္ကူခေါက်ပုံစံများ ဖြန့်ကျက်ပြောင်းလဲပြီး Product ကို ဖော်ပြခြင်း',
    bestForCategories: ['home', 'beauty', 'fashion', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Gift Box၊ Stationery၊ Minimalist အလှကုန်၊ Eco-Friendly နှင့် အိမ်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Gift Sets, Eco-Friendly Packaging, Minimalist Beauty & Home Goods',
    buildPrompt: () =>
      `Create a refined stop-motion-inspired commercial where crisp minimalist folded paper origami shapes gracefully unfold in smooth synchronization to reveal the exact product from the reference image in soft natural studio light, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'bubble_world',
    number: 36,
    name: 'Bubble World',
    descMy: 'ပူဖောင်းများ Product ပတ်လည်တွင် လွင့်မျောပေါက်ကွဲနေသောပုံစံ',
    bestForCategories: ['beauty', 'pet', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'pet_care', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'မျက်နှာသစ်ဆေး၊ Shampoo/Body Wash၊ ဆပ်ပြာ၊ အိမ်မွေးတိရစ္ဆာန်ရေချိုးဆပ်ပြာနှင့် Sparkling Drink များ',
    bestForLabelEn: 'Cleansers, Body Wash, Shampoo, Pet Wash & Sparkling Drinks',
    buildPrompt: () =>
      `Present the exact product in the reference image surrounded by luminous iridescent soap bubbles drifting upward and popping softly in dreamy slow motion under bright clean studio lighting, with a gentle floating camera push-in that keeps the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'mirror_dimension',
    number: 37,
    name: 'Mirror Dimension',
    descMy: 'မှန်ရောင်ပြန်များနှင့် အလင်းအရိပ်များဖြင့် ထူးခြားသောမြင်ကွင်းဖန်တီးခြင်း',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'ရေမွှေး၊ မျက်မှန်၊ လက်ဝတ်ရတနာ၊ နာရီ၊ ဖက်ရှင်နှင့် Flagship Smartphone များ',
    bestForLabelEn: 'Perfume, Eyewear, Jewelry, Watches, Fashion & Flagship Devices',
    buildPrompt: () =>
      `Showcase the exact product from the reference image inside an artistic hall of angled architectural mirrors creating sleek symmetrical reflections and sculptural light shadows, with a smooth gliding camera move that keeps the hero product sharp and its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'speed_ramp_action',
    number: 38,
    name: 'Speed Ramp Action',
    descMy: 'အမြန်နှုန်းနှင့် Slow Motion ကို ပေါင်းစပ်ထားသော Dynamic Video ပုံစံ',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'ဖိနပ်၊ အားကစားပစ္စည်း၊ Energy Drink၊ Tech Gadget နှင့် Viral TikTok Hero Product များ',
    bestForLabelEn: 'Sneakers, Sport Gear, Energy Drinks, Tech & High-Energy TikTok Ads',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a high-energy commercial featuring the exact product in the reference image with snappy speed-ramp camera whips transitioning seamlessly into buttery smooth slow-motion hero close-ups inside a ${atmosphereCue}, preserving the original product shape, design, logo, colors, and packaging with crisp precision.`,
  },
  {
    id: 'underwater_fantasy',
    number: 39,
    name: 'Underwater Fantasy',
    descMy: 'ရေအောက်ကမ္ဘာ၊ အလင်းတန်းနှင့် ရေပူဖောင်းများဖြင့် ဖော်ပြခြင်း',
    bestForCategories: ['beauty', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Hydrating Skincare၊ Marine Collagen၊ Waterproof Gadget၊ ရေမွှေးနှင့် Refreshing Drink များ',
    bestForLabelEn: 'Hydrating Skincare, Marine Collagen, Waterproof Tech & Fresh Drinks',
    buildPrompt: () =>
      `Present the exact product from the reference image suspended serenely in crystal-clear turquoise underwater light with shimmering sunbeams rippling from above and delicate air bubbles rising smoothly past it, while the camera drifts gracefully and the original product design, logo, colors, and packaging remain completely intact and unchanged.`,
  },
  {
    id: 'color_powder_burst',
    number: 40,
    name: 'Color Powder Burst',
    descMy: 'ရောင်စုံအမှုန့်များ ပေါက်ကွဲလွင့်စင်လာသော Creative Product Reveal ပုံစံ',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Eyeshadow/Blush Makeup၊ ဖိနပ်/Streetwear၊ Fruit/Matcha Drink နှင့် Creative Launch Product များ',
    bestForLabelEn: 'Color Cosmetics, Streetwear, Flavored Drinks & Vibrant Launches',
    buildPrompt: () =>
      `Create a vibrant slow-motion product reveal where vivid clouds of fine colored pigment powder burst dramatically outward behind the exact product in the reference image against a clean studio backdrop, with an energetic cinematic push-in while keeping the product clean, sharp, and completely unchanged in design, logo, and colors.`,
  },
];

export const READY_MADE_PROMPT_STYLES: ReadyMadePromptStyle[] = [
  ...BASE_READY_MADE_PROMPT_STYLES.map((style) => ({
    ...style,
    styleCategory: BASE_STYLE_CATEGORY_MAP[style.id],
  })),
  ...EXTRA_READY_MADE_PROMPT_STYLES,
  ...CHARACTER_READY_MADE_PROMPT_STYLES,
  ...CURATED_READY_MADE_PROMPT_STYLES,
  ...CHARACTER_IN_USE_READY_MADE_PROMPT_STYLES,
  ...COMEDY_READY_MADE_PROMPT_STYLES,
  ...AI_FREESTYLE_READY_MADE_PROMPT_STYLES,
  ...VIRAL_TOPUP_READY_MADE_PROMPT_STYLES,
  ...ASMR_TOPUP_READY_MADE_PROMPT_STYLES,
];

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

  const scored = READY_MADE_PROMPT_STYLES.map((style) => {
    let score = 0;
    const profileRank = style.bestForProfiles.indexOf(profileMeta.profile);
    if (profileRank !== -1) {
      // Earlier in bestForProfiles means tighter specialist fit; universal styles have longer lists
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

  // Guarantee a strict single-line clean sentence with normalized whitespace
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
