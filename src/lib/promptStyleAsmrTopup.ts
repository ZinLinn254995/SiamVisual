import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type AsmrTopupPromptStyleId =
  | 'asmr_fingernail_tap_macro'
  | 'asmr_protective_film_peel'
  | 'asmr_magnetic_lid_click'
  | 'asmr_silk_ribbon_untie'
  | 'asmr_tissue_paper_crinkle'
  | 'asmr_brush_bristle_sweep'
  | 'asmr_wooden_box_slide'
  | 'asmr_bubble_wrap_pop_bed'
  | 'asmr_ceramic_clink_settle'
  | 'asmr_feather_touch_glide'
  | 'asmr_golden_honey_drizzle'
  | 'asmr_whipped_cream_swirl'
  | 'asmr_matcha_latte_pour'
  | 'asmr_dewy_serum_droplet'
  | 'asmr_glossy_oil_shimmer'
  | 'asmr_rich_foam_lather'
  | 'asmr_berry_jelly_wobble'
  | 'asmr_espresso_crema_cascade'
  | 'asmr_butter_knife_spread'
  | 'asmr_pearl_cream_swatch'
  | 'asmr_raindrop_window_blur'
  | 'asmr_morning_dew_leaf_drop'
  | 'asmr_crushed_ice_bed_chill'
  | 'asmr_mist_sprayer_cloud'
  | 'asmr_warm_candle_wax_glow'
  | 'asmr_bath_bomb_fizz_swirl'
  | 'asmr_crystal_prism_caustics'
  | 'asmr_bamboo_fountain_trickle'
  | 'asmr_frost_condensation_beads'
  | 'asmr_kinetic_sand_slice'
  | 'asmr_clear_slime_bubble_fold'
  | 'asmr_pastel_soap_curls'
  | 'asmr_glass_marble_cascade'
  | 'asmr_pearl_beads_pour'
  | 'asmr_silk_fabric_drape_fall'
  | 'asmr_rose_petal_slow_sink'
  | 'asmr_incense_smoke_ribbon'
  | 'asmr_moss_stone_spa_stillness';

export interface AsmrTopupReadyMadePromptStyle {
  id: AsmrTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'asmr_sensory';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

const ALL_CATEGORIES: ProductCategoryKey[] = [
  'beauty',
  'gadget',
  'home',
  'fashion',
  'wellness',
  'pet',
];

const ALL_PROFILES: PromptProductProfile[] = [
  'skincare_beauty',
  'fragrance_jewelry',
  'beverage_food',
  'electronics_gadget',
  'home_kitchen',
  'fashion_apparel',
  'wellness_supplement',
  'pet_care',
  'general',
];

export const ASMR_TOPUP_READY_MADE_PROMPT_STYLES: AsmrTopupReadyMadePromptStyle[] = [
  // 388-397: Tactile Touch, Tapping & Unboxing ASMR
  {
    id: 'asmr_fingernail_tap_macro',
    number: 388,
    name: 'Crisp Fingernail Tap Macro',
    descMy: 'လက်သည်းလေးနဲ့ Product ကို ညင်သာစွာ တတောက်တောက်ခေါက်ပြသော ASMR Macro ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Packaging လှသော Skincare၊ Gadget၊ ရေမွှေးနှင့် အိမ်သုံးပစ္စည်း',
    bestForLabelEn: 'Skincare, Gadgets, Perfume & Tactile Packaging',
    buildPrompt: () =>
      `An ultra-crisp ASMR macro close-up of manicured fingertips gently tapping in soothing rhythm against the exact product from the reference image on a soft sunlit linen surface with shallow depth of field, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_protective_film_peel',
    number: 389,
    name: 'Glossy Film Slow Peel',
    descMy: 'Product ပေါ်က ကြည်လင်တဲ့အကာအကွယ်ပလတ်စတစ်လွှာကို ဖြည်းဖြည်းခွာပြသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['gadget', 'beauty', 'home', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Tech Gadget၊ မှန်/Glass ပစ္စည်း၊ Skincare နှင့် Luxury Packaging',
    bestForLabelEn: 'Tech Gadgets, Glassware, Cosmetics & Sleek Surfaces',
    buildPrompt: () =>
      `An ultra-satisfying slow-motion ASMR close-up of fingers smoothly peeling a crystal-clear protective film layer off a glossy display pedestal right beside the exact product from the reference image to reveal a pristine mirror shine, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'asmr_magnetic_lid_click',
    number: 390,
    name: 'Magnetic Cap Click ASMR',
    descMy: 'အဖုံးလေးကို ညင်ညင်သာသာ ဖွင့်ပိတ် Click ဖြစ်သွားသော Tactile ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'Earbuds၊ နှုတ်ခမ်းနီ၊ ရေမွှေး၊ Compact Powder နှင့် Gadget',
    bestForLabelEn: 'Earbuds, Lipsticks, Perfumes, Compacts & Tech Cases',
    buildPrompt: () =>
      `A soothing macro tactile ASMR showcase of calm hands smoothly lifting and clicking into place the sleek presentation case next to the exact product from the reference image under soft diffused studio light, faithfully preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_silk_ribbon_untie',
    number: 391,
    name: 'Slow Silk Ribbon Untie',
    descMy: 'ပိုးဖဲကြိုးလေးကို ဖြည်းညင်းစွာ ဆွဲဖြည်ပြီး Product ကို ဖော်ပြသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'လက်ဆောင်ပစ္စည်း၊ ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် Premium Beauty',
    bestForLabelEn: 'Gift Sets, Perfume, Jewelry & Luxury Unboxing',
    buildPrompt: () =>
      `A calming slow-motion ASMR macro shot where a lustrous champagne-silk ribbon gracefully glides untied across a cream gift box to unveil the exact product from the reference image in warm morning sunlight, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_tissue_paper_crinkle',
    number: 392,
    name: 'Soft Tissue Unwrap ASMR',
    descMy: 'တစ်ရှူးစက္ကူပါးလေးကို ညင်သာစွာဖွင့်လှစ်ပြီး Product ကို ထုတ်ပြသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Boutique ဖက်ရှင်၊ အလှကုန်၊ ဖယောင်းတိုင်နှင့် Gift Unboxing',
    bestForLabelEn: 'Boutique Fashion, Skincare, Candles & Gentle Unwraps',
    buildPrompt: () =>
      `A serene tactile ASMR overhead shot of gentle hands folding back crisp ivory wrapping tissue paper to reveal the exact product from the reference image nestled cleanly inside a sunlit boutique box, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_brush_bristle_sweep',
    number: 393,
    name: 'Velvet Brush Bristle Sweep',
    descMy: 'နူးညံ့သော Brush အမွှေးလေးများက Product ဘေးတစ်လျှောက် ညင်သာစွာ ပွတ်သပ်ဖြတ်သန်းသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'fashion', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Makeup၊ Skincare၊ ဖက်ရှင်နှင့် နူးညံ့မှုပြသလိုသောပစ္စည်းများ',
    bestForLabelEn: 'Makeup, Skincare, Soft Apparel & Gentle Care',
    buildPrompt: () =>
      `A dreamy sensory macro ASMR clip where a plush ultra-soft cosmetic brush sweeps slowly across silky powder around the base of the exact product from the reference image in warm diffused daylight, keeping the exact product design, colors, and logos spotless and completely unchanged.`,
  },
  {
    id: 'asmr_wooden_box_slide',
    number: 394,
    name: 'Smooth Wood Box Slide',
    descMy: 'သစ်သားသေတ္တာအဖုံးလေး ချောမွေ့စွာ လျှောဖွင့်လာပြီး Product ပေါ်လာသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['home', 'beauty', 'wellness', 'fashion', 'gadget'],
    bestForProfiles: ['home_kitchen', 'fragrance_jewelry', 'wellness_supplement', 'general'],
    bestForLabelMy: 'လက်ဖက်ခြောက်/ကော်ဖီ၊ ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် Artisanal ပစ္စည်း',
    bestForLabelEn: 'Artisanal Tea, Fragrance, Jewelry & Craft Goods',
    buildPrompt: () =>
      `A soothing Japanese-craft ASMR close-up of a finely grained cedarwood sliding lid gliding smoothly open in warm sunlight to reveal the exact product from the reference image resting on soft natural linen, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_bubble_wrap_pop_bed',
    number: 395,
    name: 'Clear Bubble Cushion Press',
    descMy: 'ကြည်လင်တဲ့ လေပူဖောင်းကူရှင်လေးပေါ် Product ညင်သာစွာ နစ်ဝင်သွားသော Tactile ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'gadget', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Modern Skincare၊ Tech Gadget နှင့် Satisfying Delivery Vibe',
    bestForLabelEn: 'Modern Skincare, Tech & Tactile Cushion Demos',
    buildPrompt: () =>
      `An oddly satisfying studio ASMR macro video where the exact product from the reference image settles softly onto a gleaming crystal-clear air-bubble cushion that dimples gently under crisp pearlescent lighting, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_ceramic_clink_settle',
    number: 396,
    name: 'Porcelain Tray Settle ASMR',
    descMy: 'ကြွေပန်းကန်ပြားချောလေးပေါ် Product ကို ညင်ညင်သာသာ ချထားပြသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ မီးဖိုချောင်နှင့် Minimalist Home Decor',
    bestForLabelEn: 'Skincare, Perfume, Tableware & Minimalist Decor',
    buildPrompt: () =>
      `A serene minimalist ASMR close-up where calm hands gently place the exact product from the reference image onto a smooth handmade matte-white ceramic tray bathed in soft morning window light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_feather_touch_glide',
    number: 397,
    name: 'Soft Feather Touch Glide',
    descMy: 'ဖြူဖွေးနူးညံ့တဲ့ ငှက်မွှေးလေးတစ်ချောင်း Product ဘေးမှ ညင်သာစွာ ဝဲဖြတ်သွားသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Sensitive Skincare၊ အိပ်ရာခင်း/ခေါင်းအုံး၊ ဖက်ရှင်နှင့် နူးညံ့ပစ္စည်း',
    bestForLabelEn: 'Sensitive Skincare, Bedding, Soft Fashion & Fragrance',
    buildPrompt: () =>
      `A tranquil slow-motion ASMR sensory visual where a delicate pure-white feather floats down and glides softly past the exact product from the reference image on a warm cream marble pedestal, conveying weightless softness while preserving the exact product design, colors, and logos unchanged.`,
  },

  // 398-407: Creamy, Liquid & Edible Sensory Textures
  {
    id: 'asmr_golden_honey_drizzle',
    number: 398,
    name: 'Golden Honey Ribbon Drizzle',
    descMy: 'ရွှေဝါရောင်ပျားရည်ကြည်လေး ဖဲကြိုးလို ဖြည်းဖြည်းစီးကျနေသော Sensory ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Honey Skincare၊ Lip Oil၊ သဘာဝအားဆေးနှင့် အစားအသောက်',
    bestForLabelEn: 'Honey Skincare, Lip Oils, Natural Supplements & Food',
    buildPrompt: () =>
      `A luscious backlit macro ASMR shot where thick translucent golden honey pours in slow silky folding ribbons onto a clean glass dish right beside the exact product from the reference image, keeping the exact product spotless with its design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_whipped_cream_swirl',
    number: 399,
    name: 'Whipped Cloud Cream Swirl',
    descMy: 'နူးညံ့အိစက်သော Cream အမြှုပ်လှိုင်းလေးများ Product ပတ်လည် ရစ်ဝဲနေသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Moisturizer၊ Body Butter၊ Cleanser နှင့် Dessert/Drink များ',
    bestForLabelEn: 'Moisturizers, Body Butter, Cleansers & Creamy Drinks',
    buildPrompt: () =>
      `A rich sensory macro ASMR video showing glossy pillowy white whipped cream swirling in smooth velvety peaks across a clean stone surface surrounding the exact product from the reference image, faithfully keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_matcha_latte_pour',
    number: 400,
    name: 'Matcha Milk Swirl Pour',
    descMy: 'Matcha အစိမ်းရောင်နဲ့ နို့ဖြူဖြူလေး ဖန်ခွက်ထဲ ရောယှက်စီးဝင်နေသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['wellness', 'beauty', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Matcha/Green Tea သောက်စရာ၊ Tumbler၊ Green Tea Skincare',
    bestForLabelEn: 'Matcha Drinks, Tumblers, Botanical Skincare & Cafes',
    buildPrompt: () =>
      `A mesmerizing slow-motion ASMR cafe macro shot where vibrant emerald matcha pours into silky iced milk in blooming green-and-white clouds beside the exact product from the reference image in warm morning light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_dewy_serum_droplet',
    number: 401,
    name: 'Dewy Serum Dropper Bead',
    descMy: 'ကြည်လင်တောက်ပတဲ့ Serum အစက်လေး ဖြည်းဖြည်းကျဆင်းသွားသော Skincare ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Facial Serum၊ Essence၊ Ampoule နှင့် Hydrating Skincare',
    bestForLabelEn: 'Facial Serums, Essences, Ampoules & Hydrating Care',
    buildPrompt: () =>
      `A hyper-clean slow-motion beauty ASMR macro shot where a single luminous crystal-clear serum droplet falls onto a cool glass wave creating gentle concentric ripples beside the exact product from the reference image, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_glossy_oil_shimmer',
    number: 402,
    name: 'Botanical Oil Shimmer Pool',
    descMy: 'ရွှေရောင်အဆီကြည်လေး နေရောင်အောက်တွင် ငြိမ့်ညောင်းစွာ လှိုင်းထနေသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Hair Oil၊ Body Oil၊ Cleansing Oil၊ ရေမွှေးနှင့် Essential Oil',
    bestForLabelEn: 'Hair Oils, Body Oils, Essential Oils & Fragrances',
    buildPrompt: () =>
      `A luminous slow-motion sensory ASMR macro clip of the exact product from the reference image standing gracefully above a shallow shimmering pool of golden botanical oil rippling softly in warm amber sunlight, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_rich_foam_lather',
    number: 403,
    name: 'Micro-Bubble Foam Lather',
    descMy: 'သေးငယ်နူးညံ့သော ဆပ်ပြာမြှုပ်ပူဖောင်းလေးများ အိစက်စွာတက်လာသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'မျက်နှာသစ်ဆေး၊ Shampoo၊ Body Wash၊ Pet Wash နှင့် သန့်ရှင်းရေး',
    bestForLabelEn: 'Cleansers, Shampoos, Body Wash, Pet & Home Wash',
    buildPrompt: () =>
      `A fresh spa-clean ASMR macro shot showing cloud-like dense micro-bubble white foam softly billowing across a sleek travertine ledge around the exact product from the reference image under soft bright bathroom light, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_berry_jelly_wobble',
    number: 404,
    name: 'Translucent Jelly Wobble',
    descMy: 'ကြည်လင်တောက်ပတဲ့ ဂျယ်လီတုံးလေး တုန်ခါနေသော ချစ်စရာ Sensory ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Collagen Jelly၊ Gel Cream၊ Lip Tint နှင့် Fruity Snack များ',
    bestForLabelEn: 'Collagen Jelly, Gel Creams, Lip Tints & Fruity Treats',
    buildPrompt: () =>
      `A glossy playful slow-motion ASMR macro shot featuring translucent pastel fruit-jelly cubes wobbling softly in sparkling backlit daylight next to the exact product from the reference image on a crisp glass surface, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_espresso_crema_cascade',
    number: 405,
    name: 'Espresso Crema Cascade',
    descMy: 'ကော်ဖီ Espresso အမြှုပ်လှိုင်းလေး ဖန်ခွက်ထဲ လှပစွာစီးဝင်နေသော Cafe ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['home', 'wellness', 'gadget'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'ကော်ဖီ၊ ကော်ဖီစက်၊ Tumbler နှင့် Cafe Lifestyle ပစ္စည်းများ',
    bestForLabelEn: 'Coffee, Espresso Makers, Tumblers & Cafe Gear',
    buildPrompt: () =>
      `A rich warm-toned coffeehouse ASMR macro shot showing velvety golden espresso crema cascading through iced milk in slow mesmerizing swirls beside the exact product from the reference image on a warm walnut counter, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_butter_knife_spread',
    number: 406,
    name: 'Velvet Butter Smooth Spread',
    descMy: 'Spatula လေးနဲ့ နူးညံ့တဲ့ Cream/Balm ကို ချောမွေ့စွာ ပွတ်ဆွဲပြသော Satisfying ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Cleansing Balm၊ Face Cream၊ Sunscreen နှင့် Spread/Food',
    bestForLabelEn: 'Balms, Creams, Sunscreens & Smooth Food Spreads',
    buildPrompt: () =>
      `An ultra-satisfying tactile ASMR close-up of a sleek metal spatula smoothly gliding a silky ribbon of creamy texture across a cool white marble slab beside the exact product from the reference image, preserving the exact product design, colors, and logos spotless and completely unchanged.`,
  },
  {
    id: 'asmr_pearl_cream_swatch',
    number: 407,
    name: 'Iridescent Cream Swatch',
    descMy: 'ပုလဲရောင်တောက်ပတဲ့ Shimmer Swatch လှိုင်းလေး ဖြည်းဖြည်းဆွဲပြသော Beauty ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'Highlighter၊ Glow Primer၊ Foundation နှင့် Shimmer Makeup',
    bestForLabelEn: 'Highlighters, Primers, Foundations & Shimmer Beauty',
    buildPrompt: () =>
      `A dazzling beauty ASMR macro shot capturing a luminous pearlescent cream swatch gliding into a smooth glistening arc across clear acrylic beside the exact product from the reference image under soft ring-light sparkle, keeping the exact product design, colors, and logos completely unchanged.`,
  },

  // 408-416: Crisp Glass, Water, Ice & Atmospheric Sensory
  {
    id: 'asmr_raindrop_window_blur',
    number: 408,
    name: 'Raindrop Window Panes ASMR',
    descMy: 'မိုးစက်လေးတွေ မှန်ပြတင်းပေါက်မှာ စီးကျနေတဲ့ ငြိမ်းချမ်းသော Cozy Rain ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['home', 'beauty', 'wellness', 'fashion', 'gadget'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'beverage_food', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'Cozy Home၊ ရေမွှေး၊ လက်ဖက်ရည်/ကော်ဖီ၊ နားကြပ်နှင့် Skincare',
    bestForLabelEn: 'Cozy Home, Perfume, Tea/Coffee, Audio & Skincare',
    buildPrompt: () =>
      `A peaceful cozy rainy-day ASMR scene with soft glistening raindrops trickling slowly down a glass window overlooking misty blurred city bokeh while the exact product from the reference image sits warmly lit on the dry wooden sill inside, preserving its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_morning_dew_leaf_drop',
    number: 409,
    name: 'Morning Dew Leaf Drip',
    descMy: 'မနက်ခင်း နှင်းစက်လေး သစ်ရွက်စိမ်းလေးပေါ်ကနေ ညင်သာစွာကျဆင်းသော သဘာဝ ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'beverage_food', 'general'],
    bestForLabelMy: 'Organic Skincare၊ Herbal/Botanical ပစ္စည်းနှင့် သဘာဝအားဆေး',
    bestForLabelEn: 'Organic Skincare, Botanicals & Natural Wellness',
    buildPrompt: () =>
      `A serene botanical ASMR macro shot where a crystal-clear morning dewdrop rolls gently off the tip of a fresh green leaf into a tranquil sunlit water ripple beside the exact product from the reference image, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_crushed_ice_bed_chill',
    number: 410,
    name: 'Sparkling Crushed Ice Bed',
    descMy: 'တလက်လက်တောက်ပနေတဲ့ ရေခဲမှုန့်လေးတွေပေါ် Product တင်ထားသော အေးမြ ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['wellness', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fragrance_jewelry', 'electronics_gadget'],
    bestForLabelMy: 'အအေး/သောက်စရာ၊ Cooling Gel၊ ရေမွှေးနှင့် Tumbler များ',
    bestForLabelEn: 'Cold Drinks, Cooling Skincare, Perfume & Tumblers',
    buildPrompt: () =>
      `A crisp refreshing ASMR macro showcase where the exact product from the reference image rests upright on a sparkling bed of crystal-clear crushed ice cubes catching shimmering cool light and tiny delicate water beads, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_mist_sprayer_cloud',
    number: 411,
    name: 'Ultra-Fine Mist Halo',
    descMy: 'နူးညံ့သိမ်မွေ့တဲ့ ရေမှုန်ရေမွှားအခိုးအငွေ့လေးများ Product ပတ်လည် ဝဲဖြာသွားသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Face Mist၊ Setting Spray၊ ရေမွှေး၊ Room Spray နှင့် Humidifier',
    bestForLabelEn: 'Face Mists, Perfumes, Room Sprays & Humidifiers',
    buildPrompt: () =>
      `A dreamy ultra-slow-motion sensory ASMR shot capturing a delicate backlit plume of ultra-fine sparkling micro-mist floating gracefully behind the exact product from the reference image against soft airy daylight, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_warm_candle_wax_glow',
    number: 412,
    name: 'Warm Wax & Flicker Calm',
    descMy: 'ဖယောင်းတိုင်မီးတောက်လေး ငြိမ်သက်စွာ လှုပ်ခတ်နေတဲ့ နွေးထွေးသော Night ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['home', 'beauty', 'wellness', 'fashion'],
    bestForProfiles: ['home_kitchen', 'fragrance_jewelry', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'အမွှေးတိုင်/ဖယောင်းတိုင်၊ Night Skincare၊ ရေမွှေးနှင့် Cozy Home',
    bestForLabelEn: 'Candles, Night Skincare, Perfume & Cozy Evening Goods',
    buildPrompt: () =>
      `A soothing twilight ASMR close-up illuminated by the soft gentle flicker of a warm cream candle flame casting golden highlights over natural travertine beside the exact product from the reference image, keeping the exact product design, colors, and logos sharp and completely unchanged.`,
  },
  {
    id: 'asmr_bath_bomb_fizz_swirl',
    number: 413,
    name: 'Pastel Bath Fizz Swirl',
    descMy: 'Pastel ရောင် ရေချိုးဆပ်ပြာပူဖောင်းလှိုင်းလေးများ ရေထဲပျံ့လွင့်နေသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Bath & Body၊ Soap၊ Spa ပစ္စည်းနှင့် Pastel Beauty Product များ',
    bestForLabelEn: 'Bath & Body, Spa Treats & Pastel Beauty Products',
    buildPrompt: () =>
      `A relaxing spa ASMR overhead shot where dreamy pastel lavender and peach effervescent fizz clouds swirl slowly across crystal-clear water around a dry stone platform holding the exact product from the reference image, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_crystal_prism_caustics',
    number: 414,
    name: 'Sunlit Water Caustics Dance',
    descMy: 'နေရောင်ထိုးထားတဲ့ ရေလှိုင်းအလင်းရိပ်လေးများ Product ပတ်လည် ငြိမ့်ညောင်းစွာ ကခုန်နေသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'beverage_food', 'general'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ ဖန်ထည်၊ လက်ဝတ်ရတနာနှင့် Summer Aesthetic',
    bestForLabelEn: 'Skincare, Perfume, Glassware, Jewelry & Summer Vibes',
    buildPrompt: () =>
      `A hypnotic sunlit ASMR visual where shimmering golden water-caustic light patterns ripple slowly across a bright white plaster wall and marble table framing the exact product from the reference image, preserving the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'asmr_bamboo_fountain_trickle',
    number: 415,
    name: 'Bamboo Spa Water Trickle',
    descMy: 'ဝါးရေတံခွန်လေးကနေ ရေကြည်လေး တသွင်သွင်စီးကျနေသော Zen Spa ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Asian Herbal Skincare၊ လက်ဖက်ရည်၊ Spa နှင့် Wellness ပစ္စည်း',
    bestForLabelEn: 'Botanical Skincare, Tea, Spa & Zen Wellness Goods',
    buildPrompt: () =>
      `A tranquil Japanese zen-garden ASMR scene where clear spring water trickles steadily from a smooth green bamboo spout into a calm stone basin beside a dry mossy rock displaying the exact product from the reference image, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_frost_condensation_beads',
    number: 416,
    name: 'Chilled Dew Condensation',
    descMy: 'အေးစက်နေတဲ့ ဖန်မျက်နှာပြင်ပေါ်က ရေစက်လေးတွေ ဖြည်းဖြည်းစီးကျနေသော Sensory ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['wellness', 'beauty', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'အအေးသောက်စရာ၊ Hydrating Toner/Serum နှင့် Cooling Product များ',
    bestForLabelEn: 'Iced Beverages, Hydrating Skincare & Refreshing Products',
    buildPrompt: () =>
      `A crisp refreshing macro ASMR shot featuring a chilled frosted glass cylinder beaded with sparkling slow-rolling condensation drops beside the exact product from the reference image in cool bright studio daylight, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 417-425: Oddly Satisfying Kinetic, Sand, Bead & Zen Loops
  {
    id: 'asmr_kinetic_sand_slice',
    number: 417,
    name: 'Kinetic Sand Clean Slice',
    descMy: 'Kinetic Sand ရောင်စုံသဲတုံးလေးကို ညီညီညာညာ လှီးဖြတ်ပြသော Oddly Satisfying ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Retention ကောင်းပြီး Oddly Satisfying ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Oddly Satisfying Kinetic Sand ASMR',
    buildPrompt: () =>
      `An ultra-satisfying tactile ASMR close-up where a sleek brass blade cleanly slices through a smooth pastel block of soft kinetic sand crumbling gently in crisp symmetry beside the exact product from the reference image, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_clear_slime_bubble_fold',
    number: 418,
    name: 'Crystal Slime Gloss Fold',
    descMy: 'ကြည်လင်တောက်ပတဲ့ Glossy Gel/Slime လေးကို ဖြည်းဖြည်းခေါက်ပြသော Satisfying ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'general', 'electronics_gadget'],
    bestForLabelMy: 'Gel Skincare၊ Lip Gloss၊ ဖုန်းပစ္စည်းနှင့် Satisfying TikTok Clip',
    bestForLabelEn: 'Gel Skincare, Lip Gloss, Accessories & Satisfying Clips',
    buildPrompt: () =>
      `A mesmerizing glossy ASMR macro video showing crystal-clear shimmering gel-slime stretching and folding in smooth glistening waves across a bright studio table next to the exact product from the reference image, keeping the exact product spotless with its design, colors, and logos unchanged.`,
  },
  {
    id: 'asmr_pastel_soap_curls',
    number: 419,
    name: 'Pastel Soap Ribbon Curls',
    descMy: 'Pastel ဆပ်ပြာတုံးလေးကနေ ဖဲကြိုးလိပ်လေးတွေ ညင်သာစွာ ခြစ်ထွက်လာသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'general'],
    bestForLabelMy: 'ဆပ်ပြာ၊ Cleanser၊ Bath Care နှင့် Clean Home Product များ',
    bestForLabelEn: 'Soaps, Cleansers, Bath Care & Clean Home Goods',
    buildPrompt: () =>
      `An oddly satisfying pastel ASMR macro shot where delicate curling ribbons of smooth matte pastel soap peel cleanly in slow motion across a sunlit ceramic surface beside the exact product from the reference image, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_glass_marble_cascade',
    number: 420,
    name: 'Glass Marble Gentle Cascade',
    descMy: 'ကြည်လင်တဲ့ ဖန်ဂေါ်လီလုံးလေးများ ညင်သာစွာ လိမ့်ဆင်းလာသော Sensory ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ Gadget နှင့် Clean Aesthetic Product အားလုံး',
    bestForLabelEn: 'All Products — Tactile Glass Marble Sensory Flow',
    buildPrompt: () =>
      `A calming studio ASMR macro clip where translucent crystal glass marbles roll gently in smooth rhythmic streams around the base of the exact product from the reference image on a sunlit travertine surface, faithfully preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_pearl_beads_pour',
    number: 421,
    name: 'Lustrous Pearl Bead Pour',
    descMy: 'တောက်ပတဲ့ ပုလဲလုံးလေးများ ဖန်ခွက်/ပန်းကန်ထဲ ညင်သာစွာ သွန်ချနေသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'လက်ဝတ်ရတနာ၊ ရေမွှေး၊ Brightening Skincare နှင့် ဖက်ရှင်',
    bestForLabelEn: 'Jewelry, Perfume, Brightening Beauty & Luxury Fashion',
    buildPrompt: () =>
      `A soothing luxury ASMR close-up of lustrous ivory pearl beads cascading softly into a shallow crystal dish surrounding the exact product from the reference image under warm creamy studio light, keeping the exact product design, colors, and logos completely intact and unchanged.`,
  },
  {
    id: 'asmr_silk_fabric_drape_fall',
    number: 422,
    name: 'Liquid Silk Drape Fall',
    descMy: 'ချောမွေ့တဲ့ ပိုးသားအထည်စလေး လေထဲကနေ ညင်သာစွာ ကျဆင်းလှုပ်ခတ်နေသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['fashion', 'beauty', 'home'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'ဖက်ရှင်၊ ပိုးထည်/အိပ်ရာခင်း၊ ရေမွှေးနှင့် Premium Skincare',
    bestForLabelEn: 'Fashion, Silk Bedding, Perfume & Silky Skincare',
    buildPrompt: () =>
      `A serene slow-motion tactile ASMR showcase where champagne liquid-silk fabric billows and settles in buttery smooth flowing ripples around the exact product from the reference image bathed in warm golden light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_rose_petal_slow_sink',
    number: 423,
    name: 'Rose Petal Water Float',
    descMy: 'နှင်းဆီပွင့်ဖတ်လေးများ ရေကြည်မျက်နှာပြင်ပေါ် ညင်သာစွာ ကျဆင်းမျောပါနေသော ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Floral ရေမွှေး၊ Rose Skincare၊ Herbal Tea နှင့် Spa Product များ',
    bestForLabelEn: 'Floral Perfumes, Rose Skincare, Herbal Tea & Spa',
    buildPrompt: () =>
      `A calming sensory ASMR slow-motion shot where soft blush rose petals drift downward onto still mirror-clear water creating delicate ripples around a stone plinth holding the exact product from the reference image, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_incense_smoke_ribbon',
    number: 424,
    name: 'Calming Incense Ribbon',
    descMy: 'အမွှေးတိုင်မီးခိုးတန်းလေး လေထဲတွင် ငြိမ့်ညောင်းစွာ ရစ်ဝဲတက်နေသော Zen ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['home', 'beauty', 'wellness', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'home_kitchen', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'ရေမွှေး၊ အမွှေးတိုင်/Diffuser၊ Spa နှင့် Mindful Wellness',
    bestForLabelEn: 'Perfume, Diffusers, Home Fragrance & Mindful Wellness',
    buildPrompt: () =>
      `A meditative slow-motion ASMR studio scene where a thin silken ribbon of aromatic incense smoke curls gracefully upward in warm side-lighting behind the exact product from the reference image resting on dark slate stone, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_moss_stone_spa_stillness',
    number: 425,
    name: 'Zen River Stone Spa Stillness',
    descMy: 'ချောမွေ့တဲ့ မြစ်ကျောက်တုံးလေးတွေနဲ့ ငြိမ်သက်အေးချမ်းသော Spa ASMR ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'general'],
    bestForLabelMy: 'Organic Skincare၊ Essential Oil၊ Spa နှင့် Calm Lifestyle',
    bestForLabelEn: 'Organic Skincare, Essential Oils, Spa & Calm Living',
    buildPrompt: () =>
      `A deeply calming zen spa ASMR visual featuring smooth wet river pebbles, soft green velvet moss, and gentle golden sunlight slowly drifting across a serene stone surface displaying the exact product from the reference image, preserving the exact product design, colors, and logos completely unchanged.`,
  },
];
