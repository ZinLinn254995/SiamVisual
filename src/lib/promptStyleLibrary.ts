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
import {
  LUXURY_TOPUP_READY_MADE_PROMPT_STYLES,
  type LuxuryTopupPromptStyleId,
} from './promptStyleLuxuryTopup';
import {
  CAMERA_TOPUP_READY_MADE_PROMPT_STYLES,
  type CameraTopupPromptStyleId,
} from './promptStyleCameraTopup';
import {
  NATURE_TOPUP_READY_MADE_PROMPT_STYLES,
  type NatureTopupPromptStyleId,
} from './promptStyleNatureTopup';
import {
  TECH_TOPUP_READY_MADE_PROMPT_STYLES,
  type TechTopupPromptStyleId,
} from './promptStyleTechTopup';
import {
  MAGIC_TOPUP_READY_MADE_PROMPT_STYLES,
  type MagicTopupPromptStyleId,
} from './promptStyleMagicTopup';
import {
  ART_TOPUP_READY_MADE_PROMPT_STYLES,
  type ArtTopupPromptStyleId,
} from './promptStyleArtTopup';
import {
  RETRO_TOPUP_READY_MADE_PROMPT_STYLES,
  type RetroTopupPromptStyleId,
} from './promptStyleRetroTopup';
import {
  LIFESTYLE_TOPUP_READY_MADE_PROMPT_STYLES,
  type LifestyleTopupPromptStyleId,
} from './promptStyleLifestyleTopup';
import {
  FESTIVE_TOPUP_READY_MADE_PROMPT_STYLES,
  type FestiveTopupPromptStyleId,
} from './promptStyleFestiveTopup';
import {
  IMPACT_TOPUP_READY_MADE_PROMPT_STYLES,
  type ImpactTopupPromptStyleId,
} from './promptStyleImpactTopup';
import {
  ANIMATION_STOPMOTION_READY_MADE_PROMPT_STYLES,
  type AnimationStopmotionPromptStyleId,
} from './promptStyleAnimationStopmotion';
import {
  UNBOXING_DEMO_READY_MADE_PROMPT_STYLES,
  type UnboxingDemoPromptStyleId,
} from './promptStyleUnboxingDemo';
import {
  ARCHITECTURE_READY_MADE_PROMPT_STYLES,
  type ArchitecturePromptStyleId,
} from './promptStyleArchitecture';
import {
  SPORTS_ACTION_READY_MADE_PROMPT_STYLES,
  type SportsActionPromptStyleId,
} from './promptStyleSportsAction';
import {
  FASHION_RUNWAY_READY_MADE_PROMPT_STYLES,
  type FashionRunwayPromptStyleId,
} from './promptStyleFashionRunway';
import {
  APPAREL_DISPLAY_READY_MADE_PROMPT_STYLES,
  type ApparelDisplayPromptStyleId,
} from './promptStyleApparelDisplay';
import {
  MENS_NECKDOWN_READY_MADE_PROMPT_STYLES,
  type MensNeckdownPromptStyleId,
} from './promptStyleMensNeckdown';
import {
  WOMENS_NECKDOWN_READY_MADE_PROMPT_STYLES,
  type WomensNeckdownPromptStyleId,
} from './promptStyleWomensNeckdown';
import {
  APPAREL_PARCEL_UNBOXING_READY_MADE_PROMPT_STYLES,
  type ApparelParcelUnboxingPromptStyleId,
} from './promptStyleApparelParcelUnboxing';
import {
  APPAREL_LUXURY_UNBOXING_READY_MADE_PROMPT_STYLES,
  type ApparelLuxuryUnboxingPromptStyleId,
} from './promptStyleApparelLuxuryUnboxing';
import {
  TWO_HAND_STUDIO_READY_MADE_PROMPT_STYLES,
  type TwoHandStudioPromptStyleId,
} from './promptStyleTwoHandStudio';
import {
  TWO_HAND_LIFESTYLE_READY_MADE_PROMPT_STYLES,
  type TwoHandLifestylePromptStyleId,
} from './promptStyleTwoHandLifestyle';
import {
  POV_VIEW_READY_MADE_PROMPT_STYLES,
  type PovViewPromptStyleId,
} from './promptStylePovView';
import {
  POV_ACTION_READY_MADE_PROMPT_STYLES,
  type PovActionPromptStyleId,
} from './promptStylePovAction';
import {
  RAW_PHONE_HOME_READY_MADE_PROMPT_STYLES,
  type RawPhoneHomePromptStyleId,
} from './promptStyleRawPhoneHome';
import {
  RAW_PHONE_OUTDOOR_READY_MADE_PROMPT_STYLES,
  type RawPhoneOutdoorPromptStyleId,
} from './promptStyleRawPhoneOutdoor';
import {
  HOOK_SCROLL_STOP_READY_MADE_PROMPT_STYLES,
  type HookScrollStopPromptStyleId,
} from './promptStyleHookScrollStop';
import {
  HOOK_CURIOSITY_PROBLEM_READY_MADE_PROMPT_STYLES,
  type HookCuriosityProblemPromptStyleId,
} from './promptStyleHookCuriosityProblem';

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
  | 'impact_reveal'
  | 'animation_stopmotion'
  | 'unboxing_demo_lab'
  | 'architecture_landmarks'
  | 'sports_extreme_action'
  | 'fashion_runway_lookbook'
  | 'apparel_fabric_display'
  | 'mens_neckdown_tryon'
  | 'womens_neckdown_tryon'
  | 'apparel_parcel_unboxing'
  | 'apparel_luxury_unboxing'
  | 'two_hand_studio_showcase'
  | 'two_hand_lifestyle_demo'
  | 'first_person_pov_showcase'
  | 'pov_action_cinematic'
  | 'raw_phone_ugc_home'
  | 'raw_phone_outdoor_daily'
  | 'hook_scroll_stop_visual'
  | 'hook_curiosity_problem_openers';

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
  {
    id: 'animation_stopmotion',
    labelEn: 'Stop-Motion & 3D Toy Worlds',
    labelMy: 'Stop-Motion နှင့် 3D ကာတွန်းကမ္ဘာ',
  },
  {
    id: 'unboxing_demo_lab',
    labelEn: 'Unboxing, Flatlay & Demo Lab',
    labelMy: 'Unboxing နှင့် Product Demo စတူဒီယို',
  },
  {
    id: 'architecture_landmarks',
    labelEn: 'Architecture & World Landmarks',
    labelMy: 'ဗိသုကာနှင့် ကမ္ဘာ့အထင်ကရနေရာများ',
  },
  {
    id: 'sports_extreme_action',
    labelEn: 'Sports, Motorsport & Action',
    labelMy: 'အားကစားနှင့် Extreme Action စတိုင်',
  },
  {
    id: 'fashion_runway_lookbook',
    labelEn: 'Fashion Lookbook & Runway',
    labelMy: 'ဖက်ရှင် Lookbook နှင့် Runway ဝတ်ဆင်ပြသမှု',
  },
  {
    id: 'apparel_fabric_display',
    labelEn: 'Apparel Display & Fabric Lab',
    labelMy: 'အဝတ်အထည် Display နှင့် အထည်သားပြသမှု',
  },
  {
    id: 'mens_neckdown_tryon',
    labelEn: "Men's Neck-Down Try-On",
    labelMy: 'အမျိုးသားဝတ် Neck-Down Try-On',
  },
  {
    id: 'womens_neckdown_tryon',
    labelEn: "Women's Neck-Down Try-On",
    labelMy: 'အမျိုးသမီးဝတ် Neck-Down Try-On',
  },
  {
    id: 'apparel_parcel_unboxing',
    labelEn: 'Apparel Parcel & Haul Unboxing',
    labelMy: 'အဝတ်အစား ပါဆယ်နှင့် Haul Unboxing',
  },
  {
    id: 'apparel_luxury_unboxing',
    labelEn: 'Boutique & Luxury Apparel Unboxing',
    labelMy: 'Boutique နှင့် Luxury အဝတ်အစား Unboxing',
  },
  {
    id: 'two_hand_studio_showcase',
    labelEn: 'Two-Hand Studio & Detail Showcase',
    labelMy: 'လက်နှစ်ဖက် Studio နှင့် Detail ပြသမှု',
  },
  {
    id: 'two_hand_lifestyle_demo',
    labelEn: 'Two-Hand UGC & Lifestyle Demo',
    labelMy: 'လက်နှစ်ဖက် UGC နှင့် Lifestyle ပြသမှု',
  },
  {
    id: 'first_person_pov_showcase',
    labelEn: 'First-Person POV Showcase',
    labelMy: 'POV ရှုထောင့် ပြသမှု (First-Person)',
  },
  {
    id: 'pov_action_cinematic',
    labelEn: 'POV Action, Vlog & Viral Hooks',
    labelMy: 'POV Action၊ Vlog နှင့် Viral Hook များ',
  },
  {
    id: 'raw_phone_ugc_home',
    labelEn: 'Raw Phone UGC & Home Filming',
    labelMy: 'အိမ်တွင်း ကိုယ်တိုင်ဖုန်းနဲ့ရိုက် သဘာဝ UGC',
  },
  {
    id: 'raw_phone_outdoor_daily',
    labelEn: 'Phone Vlog & Everyday Outings',
    labelMy: 'အပြင်ထွက် ကိုယ်တိုင်ဖုန်းနဲ့ရိုက် Daily Vlog',
  },
  {
    id: 'hook_scroll_stop_visual',
    labelEn: 'Scroll-Stop Visual Hooks (0-3s)',
    labelMy: 'စစချင်း Scroll ရပ်စေမည့် Visual Hook များ (0-3s)',
  },
  {
    id: 'hook_curiosity_problem_openers',
    labelEn: 'Curiosity & Problem Hook Openers',
    labelMy: 'သိချင်စိတ်နှင့် ပြဿနာနှိုးဆွ Hook အဖွင့်များ',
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
  | AsmrTopupPromptStyleId
  | LuxuryTopupPromptStyleId
  | CameraTopupPromptStyleId
  | NatureTopupPromptStyleId
  | TechTopupPromptStyleId
  | MagicTopupPromptStyleId
  | ArtTopupPromptStyleId
  | RetroTopupPromptStyleId
  | LifestyleTopupPromptStyleId
  | FestiveTopupPromptStyleId
  | ImpactTopupPromptStyleId
  | AnimationStopmotionPromptStyleId
  | UnboxingDemoPromptStyleId
  | ArchitecturePromptStyleId
  | SportsActionPromptStyleId
  | FashionRunwayPromptStyleId
  | ApparelDisplayPromptStyleId
  | MensNeckdownPromptStyleId
  | WomensNeckdownPromptStyleId
  | ApparelParcelUnboxingPromptStyleId
  | ApparelLuxuryUnboxingPromptStyleId
  | TwoHandStudioPromptStyleId
  | TwoHandLifestylePromptStyleId
  | PovViewPromptStyleId
  | PovActionPromptStyleId
  | RawPhoneHomePromptStyleId
  | RawPhoneOutdoorPromptStyleId
  | HookScrollStopPromptStyleId
  | HookCuriosityProblemPromptStyleId;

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
  ...LUXURY_TOPUP_READY_MADE_PROMPT_STYLES,
  ...CAMERA_TOPUP_READY_MADE_PROMPT_STYLES,
  ...NATURE_TOPUP_READY_MADE_PROMPT_STYLES,
  ...TECH_TOPUP_READY_MADE_PROMPT_STYLES,
  ...MAGIC_TOPUP_READY_MADE_PROMPT_STYLES,
  ...ART_TOPUP_READY_MADE_PROMPT_STYLES,
  ...RETRO_TOPUP_READY_MADE_PROMPT_STYLES,
  ...LIFESTYLE_TOPUP_READY_MADE_PROMPT_STYLES,
  ...FESTIVE_TOPUP_READY_MADE_PROMPT_STYLES,
  ...IMPACT_TOPUP_READY_MADE_PROMPT_STYLES,
  ...ANIMATION_STOPMOTION_READY_MADE_PROMPT_STYLES,
  ...UNBOXING_DEMO_READY_MADE_PROMPT_STYLES,
  ...ARCHITECTURE_READY_MADE_PROMPT_STYLES,
  ...SPORTS_ACTION_READY_MADE_PROMPT_STYLES,
  ...FASHION_RUNWAY_READY_MADE_PROMPT_STYLES,
  ...APPAREL_DISPLAY_READY_MADE_PROMPT_STYLES,
  ...MENS_NECKDOWN_READY_MADE_PROMPT_STYLES,
  ...WOMENS_NECKDOWN_READY_MADE_PROMPT_STYLES,
  ...APPAREL_PARCEL_UNBOXING_READY_MADE_PROMPT_STYLES,
  ...APPAREL_LUXURY_UNBOXING_READY_MADE_PROMPT_STYLES,
  ...TWO_HAND_STUDIO_READY_MADE_PROMPT_STYLES,
  ...TWO_HAND_LIFESTYLE_READY_MADE_PROMPT_STYLES,
  ...POV_VIEW_READY_MADE_PROMPT_STYLES,
  ...POV_ACTION_READY_MADE_PROMPT_STYLES,
  ...RAW_PHONE_HOME_READY_MADE_PROMPT_STYLES,
  ...RAW_PHONE_OUTDOOR_READY_MADE_PROMPT_STYLES,
  ...HOOK_SCROLL_STOP_READY_MADE_PROMPT_STYLES,
  ...HOOK_CURIOSITY_PROBLEM_READY_MADE_PROMPT_STYLES,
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
      'fashion_runway_lookbook',
      'apparel_fabric_display',
      'womens_neckdown_tryon',
      'mens_neckdown_tryon',
      'apparel_parcel_unboxing',
      'apparel_luxury_unboxing',
      'character_in_use',
      'unboxing_demo_lab',
      'viral_tiktok_hooks',
      'luxury_editorial',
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
      'runway',
      'catwalk',
      'mannequin',
      'hanger',
      'closet',
      'wardrobe',
      'lookbook',
      'try-on',
      'mirror',
      'streetwear',
      'flatlay',
      'steam',
      'stitch',
      'fold',
      'ootd',
      'fashion',
      'knit',
      'tailor',
    ],
    maxPerCategory: {
      fashion_runway_lookbook: 5,
      apparel_fabric_display: 5,
      character_in_use: 3,
      unboxing_demo_lab: 2,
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
      'sports_extreme_action',
      'character_in_use',
      'fashion_runway_lookbook',
      'unboxing_demo_lab',
      'impact_reveal',
      'cinematic_camera',
      'viral_tiktok_hooks',
    ],
    styleKeywords: [
      'shoe',
      'sneaker',
      'step',
      'street',
      'walk',
      'run',
      'court',
      'asphalt',
      'unbox',
      'box',
      'waterproof',
      'sport',
      'action',
      'speed',
    ],
    maxPerCategory: {
      sports_extreme_action: 4,
      character_in_use: 3,
      fashion_runway_lookbook: 3,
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
      'luxury_editorial',
      'fashion_runway_lookbook',
      'character_in_use',
      'lifestyle_scene',
      'unboxing_demo_lab',
      'architecture_landmarks',
      'viral_tiktok_hooks',
    ],
    styleKeywords: [
      'bag',
      'handbag',
      'sunglasses',
      'tote',
      'street',
      'cafe',
      'paris',
      'travel',
      'boutique',
      'unbox',
      'flatlay',
      'leather',
      'accessory',
      'packing',
    ],
    maxPerCategory: {
      luxury_editorial: 4,
      fashion_runway_lookbook: 4,
      character_in_use: 3,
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
      'luxury_editorial',
      'cinematic_camera',
      'magic_fantasy',
      'architecture_landmarks',
      'nature_elements',
      'asmr_sensory',
      'festive_seasonal',
    ],
    styleKeywords: [
      'perfume',
      'fragrance',
      'gold',
      'golden',
      'crystal',
      'glass',
      'mirror',
      'velvet',
      'marble',
      'jewelry',
      'watch',
      'luxury',
      'spotlight',
      'mist',
      'silk',
      'gala',
      'paris',
    ],
    maxPerCategory: {
      luxury_editorial: 4,
      cinematic_camera: 3,
      magic_fantasy: 3,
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
      'asmr_sensory',
      'character_in_use',
      'luxury_editorial',
      'nature_elements',
      'unboxing_demo_lab',
      'viral_tiktok_hooks',
      'cinematic_camera',
    ],
    styleKeywords: [
      'serum',
      'drop',
      'splash',
      'water',
      'glow',
      'skin',
      'beauty',
      'mirror',
      'vanity',
      'spa',
      'glass',
      'macro',
      'petal',
      'botanical',
      'texture',
      'tap',
      'unbox',
      'skincare',
      'cosmetic',
      'lip',
      'makeup',
    ],
    maxPerCategory: {
      asmr_sensory: 4,
      character_in_use: 3,
      luxury_editorial: 3,
      nature_elements: 3,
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
      'futuristic_tech',
      'unboxing_demo_lab',
      'cinematic_camera',
      'impact_reveal',
      'asmr_sensory',
      'viral_tiktok_hooks',
      'character_in_use',
    ],
    styleKeywords: [
      'tech',
      'neon',
      'hologram',
      'cyber',
      'desk',
      'unbox',
      'demo',
      'macro',
      'orbit',
      'snap',
      'robot',
      'led',
      'gadget',
      'bluetooth',
      'magnetic',
      'speed',
      'gaming',
    ],
    maxPerCategory: {
      futuristic_tech: 4,
      unboxing_demo_lab: 4,
      cinematic_camera: 3,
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
      'asmr_sensory',
      'nature_elements',
      'cinematic_camera',
      'lifestyle_scene',
      'viral_tiktok_hooks',
      'animation_stopmotion',
      'comedy_funny',
    ],
    styleKeywords: [
      'splash',
      'ice',
      'pour',
      'steam',
      'cafe',
      'kitchen',
      'fresh',
      'fruit',
      'crisp',
      'crunch',
      'table',
      'morning',
      'coffee',
      'drink',
      'food',
      'macro',
      'slow',
    ],
    maxPerCategory: {
      asmr_sensory: 4,
      nature_elements: 3,
      lifestyle_scene: 3,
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
      'lifestyle_scene',
      'unboxing_demo_lab',
      'asmr_sensory',
      'viral_tiktok_hooks',
      'character_in_use',
      'architecture_landmarks',
      'nature_elements',
    ],
    styleKeywords: [
      'home',
      'kitchen',
      'bedroom',
      'living',
      'linen',
      'sunlit',
      'cozy',
      'clean',
      'demo',
      'organize',
      'flatlay',
      'table',
      'candle',
      'morning',
      'scandi',
      'minimal',
    ],
    maxPerCategory: {
      lifestyle_scene: 4,
      unboxing_demo_lab: 4,
      asmr_sensory: 3,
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
      'sports_extreme_action',
      'nature_elements',
      'lifestyle_scene',
      'character_in_use',
      'asmr_sensory',
      'unboxing_demo_lab',
      'viral_tiktok_hooks',
    ],
    styleKeywords: [
      'fresh',
      'morning',
      'green',
      'nature',
      'water',
      'botanical',
      'gym',
      'fitness',
      'yoga',
      'run',
      'energy',
      'sunlight',
      'wellness',
      'clean',
      'vitality',
    ],
    maxPerCategory: {
      sports_extreme_action: 3,
      nature_elements: 3,
      lifestyle_scene: 3,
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
      'character_in_use',
      'comedy_funny',
      'lifestyle_scene',
      'animation_stopmotion',
      'viral_tiktok_hooks',
      'unboxing_demo_lab',
    ],
    styleKeywords: [
      'pet',
      'cat',
      'dog',
      'cute',
      'cozy',
      'home',
      'playful',
      'funny',
      'unbox',
      'warm',
      'family',
    ],
    maxPerCategory: {
      character_in_use: 4,
      comedy_funny: 3,
      lifestyle_scene: 3,
    },
  },
];

const GENERAL_SUBTYPE_RULE: SubtypeRule = {
  subtype: 'general_product',
  labelMy: 'အထွေထွေ Product',
  labelEn: 'General Product',
  detectKeywords: [],
  preferredCategories: [
    'viral_tiktok_hooks',
    'unboxing_demo_lab',
    'luxury_editorial',
    'cinematic_camera',
    'character_in_use',
    'asmr_sensory',
    'lifestyle_scene',
    'impact_reveal',
  ],
  styleKeywords: ['product', 'unbox', 'demo', 'spotlight', 'orbit', 'viral', 'hook', 'luxury'],
  maxPerCategory: {
    viral_tiktok_hooks: 3,
    unboxing_demo_lab: 3,
    luxury_editorial: 3,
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

  // Fallback based on ProductItem.category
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
  if (subtype === 'clothing_apparel') {
    switch (categoryId) {
      case 'fashion_runway_lookbook':
        return 'Model ဝတ်ဆင်ပြသပြီး ဖက်ရှင်လှပမှု ပေါ်လွင်စေရန်';
      case 'apparel_fabric_display':
        return 'Model မပါဘဲ အထည်သား၊ ချုပ်ရိုးနှင့် ပုံစံအတိအကျ ပြရန်';
      case 'character_in_use':
        return 'လက်တွေ့ Try-On ဝတ်ကြည့်ပြပြီး ဝယ်လိုအားတိုးစေရန်';
      case 'unboxing_demo_lab':
        return 'Unboxing / Flatlay ဖြင့် အထည်အရည်အသွေး ပြသရန်';
      case 'viral_tiktok_hooks':
        return 'TikTok မှာ ချက်ချင်း Scroll ရပ်ကြည့်စေမည့် Hook';
      case 'luxury_editorial':
        return 'Brand ဆန်ဆန် Premium Lookbook ခံစားမှု ထွက်စေရန်';
      case 'lifestyle_scene':
        return 'နေ့စဉ်ဝတ်ဆင်ပုံ Lifestyle Mood နှင့် ချိတ်ဆက်ပြရန်';
      default:
        return 'အဝတ်အစား ပုံစံနှင့် အရောင်အသွေး ပေါ်လွင်စေရန်';
    }
  }

  if (subtype === 'skincare_makeup') {
    switch (categoryId) {
      case 'asmr_sensory':
        return 'Texture နှင့် Glow အသေးစိတ်ကို အနီးကပ် ပြသရန်';
      case 'character_in_use':
        return 'လက်တွေ့လိမ်းပြ/သုံးပြပြီး ယုံကြည်မှုတိုးစေရန်';
      case 'nature_elements':
        return 'သဘာဝအေးမြမှုနှင့် အသားအရေစိုပြေမှု ပေါ်လွင်စေရန်';
      case 'luxury_editorial':
        return 'Premium Beauty Brand ပုံရိပ် ထွက်စေရန်';
      case 'unboxing_demo_lab':
        return 'Packaging နှင့် Product Demo ရှင်းရှင်းလင်းလင်း ပြရန်';
      default:
        return 'Skincare / အလှကုန် အာနိသင်နှင့် Glow ပေါ်လွင်စေရန်';
    }
  }

  if (subtype === 'tech_gadget') {
    switch (categoryId) {
      case 'futuristic_tech':
        return 'နည်းပညာဆန်ပြီး ခေတ်မီ Flagship Mood ထွက်စေရန်';
      case 'unboxing_demo_lab':
        return 'Unboxing နှင့် အသုံးပြုပုံ Demo တိတိကျကျ ပြရန်';
      case 'cinematic_camera':
        return 'Design နှင့် Detail ကို Dynamic Camera ဖြင့် ပြရန်';
      case 'impact_reveal':
        return 'စစချင်း မျက်စိဖမ်းစားမည့် High-Impact Reveal';
      default:
        return 'Gadget Design နှင့် Feature များ ထင်ရှားပေါ်လွင်စေရန်';
    }
  }

  if (subtype === 'fragrance_jewelry') {
    switch (categoryId) {
      case 'luxury_editorial':
        return 'ဇိမ်ခံ Boutique ဆန်ဆန် Premium အလင်းရောင် ပြရန်';
      case 'cinematic_camera':
        return 'ပုလင်း/လက်ဝတ်ရတနာ အလင်းပြန်မှုကို အနီးကပ် ပြရန်';
      case 'magic_fantasy':
        return 'ရနံ့နှင့် ဆွဲဆောင်မှုကို စိတ်ကူးယဉ်ဆန်ဆန် ဖော်ပြရန်';
      case 'architecture_landmarks':
        return 'နိုင်ငံတကာ Luxury Campaign Mood ဖန်တီးရန်';
      default:
        return 'Premium ဇိမ်ခံပစ္စည်း တန်ဖိုးပေါ်လွင်စေရန်';
    }
  }

  if (subtype === 'food_beverage') {
    switch (categoryId) {
      case 'asmr_sensory':
        return 'စားချင်စဖွယ် Texture နှင့် ASMR Mood ဖန်တီးရန်';
      case 'nature_elements':
        return 'လတ်ဆတ်မှုနှင့် ရေစက်/ရေခဲ အအေးဓာတ် ပေါ်လွင်စေရန်';
      case 'lifestyle_scene':
        return 'နေ့စဉ်သောက်သုံး/စားသုံးချင်စရာ Vibe ဖန်တီးရန်';
      default:
        return 'အရသာနှင့် လတ်ဆတ်မှု မျက်စိထဲပေါ်လွင်စေရန်';
    }
  }

  if (subtype === 'footwear_sneakers') {
    switch (categoryId) {
      case 'sports_extreme_action':
        return 'လှုပ်ရှားမှုအားကောင်းပြီး Street/Sport Energy ပြရန်';
      case 'character_in_use':
        return 'ခြေထောက်တွင် ဝတ်ဆင်လမ်းလျှောက်ပုံ လက်တွေ့ပြရန်';
      case 'fashion_runway_lookbook':
        return 'Outfit နှင့် တွဲဖက်လိုက်ဖက်ပုံ Lookbook ပြရန်';
      default:
        return 'ဖိနပ်ဒီဇိုင်းနှင့် ခိုင်ခံ့မှု ပေါ်လွင်စေရန်';
    }
  }

  if (subtype === 'bags_accessories') {
    switch (categoryId) {
      case 'luxury_editorial':
        return 'Boutique ဆန်ဆန် Luxury Accessory Look ဖန်တီးရန်';
      case 'fashion_runway_lookbook':
        return 'Model လွယ်/ကိုင်ပြပြီး Size နှင့် Style ပေါ်လွင်စေရန်';
      case 'lifestyle_scene':
        return 'နေ့စဉ်အပြင်ထွက်/ခရီးသွား Styling နှင့် တွဲပြရန်';
      default:
        return 'အိတ်/အသုံးအဆောင် ဒီဇိုင်းနှင့် အသေးစိတ် ပေါ်လွင်စေရန်';
    }
  }

  if (subtype === 'home_kitchen') {
    switch (categoryId) {
      case 'lifestyle_scene':
        return 'အိမ်ခန်း/မီးဖိုချောင် အပြင်အဆင်နှင့် လိုက်ဖက်ပုံ ပြရန်';
      case 'unboxing_demo_lab':
        return 'အသုံးဝင်ပုံနှင့် လက်တွေ့ Demo ရှင်းရှင်းလင်းလင်း ပြရန်';
      case 'asmr_sensory':
        return 'သပ်ရပ်သန့်ရှင်းပြီး စိတ်အေးချမ်းဖွယ် Visual ပြရန်';
      default:
        return 'အိမ်သုံးပစ္စည်း အသုံးဝင်ပုံ ထင်ရှားပေါ်လွင်စေရန်';
    }
  }

  if (subtype === 'pet_care') {
    switch (categoryId) {
      case 'character_in_use':
        return 'အိမ်မွေးတိရစ္ဆာန်နှင့် လက်တွေ့အသုံးပြုပုံ ချစ်စဖွယ်ပြရန်';
      case 'comedy_funny':
        return 'ချစ်စရာ ဟာသ Twist ဖြင့် Share များစေရန်';
      default:
        return 'Pet Parent များ သဘောကျမည့် နွေးထွေးသော Mood ပြရန်';
    }
  }

  switch (categoryId) {
    case 'viral_tiktok_hooks':
      return 'TikTok မှာ ချက်ချင်း Scroll ရပ်ကြည့်စေမည့် Hook';
    case 'unboxing_demo_lab':
      return 'Unboxing / Product Demo ရှင်းရှင်းလင်းလင်း ပြရန်';
    case 'luxury_editorial':
      return 'Brand ဆန်ဆန် Premium Editorial Look ဖန်တီးရန်';
    case 'cinematic_camera':
      return 'Product အသေးစိတ်ကို Cinematic Camera ဖြင့် ပြရန်';
    case 'character_in_use':
      return 'လက်တွေ့သုံးပြပြီး ဝယ်သူယုံကြည်မှု တိုးစေရန်';
    case 'asmr_sensory':
      return 'ASMR အနီးကပ် Texture နှင့် Detail ပေါ်လွင်စေရန်';
    case 'lifestyle_scene':
      return 'နေ့စဉ်ဘဝ Lifestyle Mood နှင့် ချိတ်ဆက်ပြရန်';
    case 'impact_reveal':
      return 'အစကတည်းက မျက်စိဖမ်းစားမည့် High-Impact Reveal';
    case 'fashion_runway_lookbook':
      return 'Model ဝတ်ဆင်ပြသပြီး Lookbook ပုံစံ ဖန်တီးရန်';
    case 'apparel_fabric_display':
      return 'Model မပါဘဲ Product အသေးစိတ် တိတိကျကျ ပြရန်';
    case 'mens_neckdown_tryon':
      return 'အမျိုးသားဝတ် အင်္ကျီ/ဘောင်းဘီ Fit ကို မျက်နှာမပါဘဲ Neck-Down ပြရန်';
    case 'womens_neckdown_tryon':
      return 'အမျိုးသမီးဝတ် ဂါဝန်/အင်္ကျီ Fit ကို မျက်နှာမပါဘဲ Neck-Down ပြရန်';
    case 'apparel_parcel_unboxing':
      return 'အဝတ်အစား ပါဆယ်ဖောက်ပြပြီး အထည်သားနှင့် Quality ယုံကြည်မှုတိုးစေရန်';
    case 'apparel_luxury_unboxing':
      return 'Boutique/Luxury ဘူးဖွင့်ပြပြီး အဝတ်အစား Brand တန်ဖိုးမြှင့်တင်ရန်';
    case 'two_hand_studio_showcase':
      return 'Unboxing မပါဘဲ လက်နှစ်ဖက်ဖြင့် Product အသေးစိတ်ကို Studio တွင် ရှင်းရှင်းလင်းလင်းပြရန်';
    case 'two_hand_lifestyle_demo':
      return 'Unboxing မပါဘဲ လက်နှစ်ဖက်ဖြင့် နေ့စဉ်ဘဝ Lifestyle ထဲတွင် သဘာဝကျကျကိုင်ပြရန်';
    case 'first_person_pov_showcase':
      return 'ကိုယ်တိုင်မျက်လုံးဖြင့် ကြည့်နေသလို First-Person POV ရှုထောင့်မှ ဆွဲဆောင်မှုရှိရှိပြရန်';
    case 'pov_action_cinematic':
      return 'သွက်လက်သော POV Vlog Transition နှင့် Action Hook များဖြင့် Scroll ရပ်ကြည့်စေရန်';
    case 'raw_phone_ugc_home':
      return 'ကြော်ငြာမဆန်ဘဲ အိမ်တွင်းကိုယ်တိုင်ဖုန်းနဲ့ရိုက်ထားသလို ယုံကြည်မှုအမြင့်ဆုံး UGC ပြရန်';
    case 'raw_phone_outdoor_daily':
      return 'အပြင်ထွက် နေ့စဉ်သွားလာရင်း ကိုယ်တိုင်ဖုန်းနဲ့ရိုက်ထားသလို သဘာဝကျကျ Daily Vlog ပြရန်';
    case 'hook_scroll_stop_visual':
      return 'ပထမ ၂-၃ စက္ကန့်အတွင်း မျက်စိဖမ်းစားပြီး Scroll ချက်ချင်းရပ်သွားစေမည့် Visual Hook';
    case 'hook_curiosity_problem_openers':
      return 'အစမှာ သိချင်စိတ် သို့မဟုတ် လက်တွေ့လိုအပ်ချက် နှိုးဆွပေးမည့် Hook အဖွင့်';
    default:
      return 'ဒီ Product အတွက် ထူးခြားဆွဲဆောင်မှုရှိမည့် Visual Angle';
  }
}

/**
 * Returns a smart, category-diversified list of product-matched prompt style suggestions
 * drawn from the entire 1,100-style library.
 */
export function getProductPromptSuggestions(
  product: ProductItem,
  limit = 18,
): ProductPromptSuggestion[] {
  const profileMeta = detectProductPromptProfile(product);
  const rule = resolveSubtypeRule(product);
  const focus = detectProductPromptFocus(product);
  const productHaystack = buildProductSearchHaystack(product);

  // Extract meaningful English product tokens (length >= 4) for direct keyword matching
  const productTokens = Array.from(
    new Set(
      productHaystack
        .split(/[^a-z0-9]+/)
        .filter((token) => token.length >= 4 && token !== 'with' && token !== 'from' && token !== 'pack'),
    ),
  );

  const preferredBoosts = [42, 36, 28, 22, 17, 13, 10, 7];

  const scored = READY_MADE_PROMPT_STYLES.map((style) => {
    let score = 0;

    // 1. Subtype preferred category affinity
    const prefIdx = rule.preferredCategories.indexOf(style.styleCategory);
    if (prefIdx !== -1) {
      score += preferredBoosts[prefIdx] ?? 6;
    }

    // 2. Product profile & catalog category match
    const profileRank = style.bestForProfiles.indexOf(profileMeta.profile);
    if (profileRank !== -1) {
      const specificity = style.bestForProfiles.length <= 4 ? 10 : 4;
      score += 24 + specificity - Math.min(profileRank * 2, 12);
    }

    const categoryRank = style.bestForCategories.indexOf(product.category);
    if (categoryRank !== -1) {
      score += 12 - Math.min(categoryRank * 2, 6);
    }

    // 3. Keyword relevance against style name / bestFor / description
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

    // 4. Direct token match between product title and style metadata
    let directHits = 0;
    for (const token of productTokens) {
      if (styleHaystack.includes(token)) {
        directHits += 1;
        if (directHits >= 2) break;
      }
    }
    score += directHits * 10;

    // 5. Deterministic product-seeded tie-breaker (0..5) for natural variety without randomness
    const tieBreaker = deterministicHash(`${product.id}:${style.id}`) % 6;

    return {
      style,
      score: score + tieBreaker,
      tieBreaker,
    };
  });

  scored.sort((a, b) => b.score - a.score || b.tieBreaker - a.tieBreaker || a.style.number - b.style.number);

  // Group into per-category buckets so we diversify across complementary creative angles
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

  // Order categories by preferred rank first (if present), then peak score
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

  // Multi-pass round-robin across top matching categories so every page of 6 has rich angle variety
  const maxPasses = 5;
  for (let pass = 0; pass < maxPasses && selected.length < limit; pass += 1) {
    for (const catId of orderedCategories) {
      if (selected.length >= limit) break;
      const cap = rule.maxPerCategory[catId] ?? 2;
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

  // Safety backfill if limit is larger than diversified caps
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

