import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type MagicTopupPromptStyleId =
  | 'mag_glowing_mushroom_glade'
  | 'mag_crystal_butterfly_swarm'
  | 'mag_moonlit_silver_waterfall'
  | 'mag_ancient_spellbook_open'
  | 'mag_elfin_tree_lanterns'
  | 'mag_floating_petal_sanctuary'
  | 'mag_dewdrop_world_inside'
  | 'mag_golden_fountain_alchemy'
  | 'mag_starlight_lotus_lake'
  | 'mag_frost_fairy_ice_palace'
  | 'mag_infinite_sky_stairway'
  | 'mag_floating_marble_arches'
  | 'mag_melting_gold_hourglass'
  | 'mag_upside_down_city_reflection'
  | 'mag_desert_floating_doorway'
  | 'mag_pastel_checkerboard_horizon'
  | 'mag_giant_moon_water_walk'
  | 'mag_paper_crane_sky_stream'
  | 'mag_impossible_mirror_cube'
  | 'mag_sunken_atlantis_temple'
  | 'mag_saturn_rings_orbit'
  | 'mag_eclipse_diamond_corona'
  | 'mag_constellation_gold_lines'
  | 'mag_nebula_cotton_candy_clouds'
  | 'mag_shooting_star_meteor_arc'
  | 'mag_crescent_moon_cradle'
  | 'mag_astral_clockwork_orrery'
  | 'mag_prismatic_wormhole_drift'
  | 'mag_floating_crystal_moons'
  | 'mag_supernova_velvet_bloom'
  | 'mag_phoenix_feather_sparks'
  | 'mag_alchemist_potion_swirl'
  | 'mag_magic_runes_light_circle'
  | 'mag_candy_pastel_wonderland'
  | 'mag_glass_dome_snowglobe'
  | 'mag_levitating_gemstone_ring'
  | 'mag_ethereal_angel_wing_light'
  | 'mag_dreamcatcher_gold_silk'
  | 'mag_whispering_mirror_lake';

export interface MagicTopupReadyMadePromptStyle {
  id: MagicTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'magic_fantasy';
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
  'fashion_apparel',
  'wellness_supplement',
  'electronics_gadget',
  'home_kitchen',
  'beverage_food',
  'pet_care',
  'general',
];

export const MAGIC_TOPUP_READY_MADE_PROMPT_STYLES: MagicTopupReadyMadePromptStyle[] = [
  // 566-575: Enchanted Forests, Fairytales & Ethereal Nature Magic
  {
    id: 'mag_glowing_mushroom_glade',
    number: 566,
    name: 'Bioluminescent Fairy Glade',
    descMy: 'ညဘက် တလက်လက်တောက်ပနေသော မှော်မှိုပွင့်များကြား စိတ်ကူးယဉ်ဆန်စွာ ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Botanical/Mushroom Skincare၊ Night Serum၊ Aroma Diffuser နှင့် Fantasy Gift',
    bestForLabelEn: 'Botanical Skincare, Night Serums, Diffusers & Fantasy Gifts',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a velvet mossy stone inside an enchanted twilight woodland surrounded by softly glowing translucent bioluminescent mushrooms and floating fairy sparkles, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_crystal_butterfly_swarm',
    number: 567,
    name: 'Luminous Glass Butterflies',
    descMy: 'ဖန်သားလိုတောက်ပတဲ့ မှော်လိပ်ပြာလေးများ Product ပတ်လည် ဝဲပျံနေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'ရေမွှေး၊ Makeup၊ လက်ဝတ်ရတနာ၊ ဖက်ရှင်နှင့် Glow Skincare များ',
    bestForLabelEn: 'Perfume, Makeup, Jewelry, Fashion & Radiant Skincare',
    buildPrompt: () =>
      `Showcase the exact product in the reference image bathed in dreamy pastel dawn light as delicate iridescent crystal-winged butterflies flutter gracefully around it leaving fine trails of shimmering fairy dust, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_moonlit_silver_waterfall',
    number: 568,
    name: 'Moonlit Silver Starfall',
    descMy: 'လရောင်အောက် ငွေရောင်ကြယ်မှုန်ရေတံခွန် စီးကျနေသော မှော်ဆန်ညမြင်ကွင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Hydrating/Night Skincare၊ ရေမွှေး၊ Collagen နှင့် Silver Jewelry',
    bestForLabelEn: 'Night Skincare, Perfume, Collagen & Dreamy Hydration Ads',
    buildPrompt: () =>
      `Display the exact product from the reference image perched dry on a moonlit silver crystal rock while an ethereal waterfall of liquid starlight shimmers downward into misty glowing waters behind it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_ancient_spellbook_open',
    number: 569,
    name: 'Floating Golden Spellbook',
    descMy: 'မှော်စာအုပ်ကြီးပွင့်လာပြီး ရွှေရောင်အလင်းမှုန်များကြား Product ပေါ်ထွက်လာသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'general'],
    bestForLabelMy: 'Signature ရေမွှေး၊ Gift Set၊ ဖယောင်းတိုင်၊ Skincare နှင့် Storytelling Brand',
    bestForLabelEn: 'Signature Perfume, Gift Sets, Candles & Storybook Brands',
    buildPrompt: () =>
      `Reveal the exact product from the reference image floating gracefully above the glowing open pages of an ornate antique leather-bound storybook as golden stardust and soft warm light ribbons rise gently around it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_elfin_tree_lanterns',
    number: 570,
    name: 'Enchanted Treehouse Lanterns',
    descMy: 'မှော်သစ်ပင်ကြီးထက် တွဲလောင်းချထားသော ရွှေရောင်မီးအိမ်လေးများကြား ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['home', 'beauty', 'wellness', 'fashion'],
    bestForProfiles: ['home_kitchen', 'fragrance_jewelry', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'ဖယောင်းတိုင်/Diffuser၊ Herbal Tea၊ ရေမွှေးနှင့် Cozy Fantasy Gift',
    bestForLabelEn: 'Candles, Diffusers, Herbal Tea, Perfume & Cozy Fantasy',
    buildPrompt: () =>
      `Present the exact product in the reference image on a carved ancient bough nestled inside a whimsical twilight forest canopy hung with dozens of softly glowing golden fairy glass lanterns in warm creamy bokeh, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_floating_petal_sanctuary',
    number: 571,
    name: 'Zero-Gravity Blossom Halo',
    descMy: 'တောက်ပသော ပန်းပွင့်လေးများ ဆွဲငင်အားမဲ့စွာ လှည့်ပတ်ဝန်းရံနေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Floral ရေမွှေး၊ Rose/Botanical Skincare၊ Makeup နှင့် ဖက်ရှင်',
    bestForLabelEn: 'Floral Perfumes, Botanical Skincare, Makeup & Fashion',
    buildPrompt: () =>
      `Showcase the exact product from the reference image levitating serenely at center frame while luminous pastel blossoms and shimmering dew droplets orbit slowly around it in dreamy zero gravity under soft ethereal skylight, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_dewdrop_world_inside',
    number: 572,
    name: 'Giant Crystal Dewdrop Globe',
    descMy: 'ဧရာမကြည်လင်တဲ့ နှင်းစက်ဖန်လုံးကြီးထဲ မှော်ဆန်စွာ လင်းလက်ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'fragrance_jewelry'],
    bestForLabelMy: 'Aqua/Hyaluronic Skincare၊ ရေမွှေး၊ Pure Drink နှင့် Fresh Launch',
    bestForLabelEn: 'Hydrating Skincare, Perfume, Pure Drinks & Dewy Launches',
    buildPrompt: () =>
      `Display the exact product from the reference image gleaming cleanly inside an oversized crystal-clear levitating water-drop aura suspended over a sunlit emerald leaf garden with shimmering prism refractions, keeping the exact product dry, sharp, and completely unchanged in design, colors, and logos.`,
  },
  {
    id: 'mag_golden_fountain_alchemy',
    number: 573,
    name: 'Alchemist Liquid Gold Spring',
    descMy: 'မှော်ရွှေရည်စမ်းရေပန်းလေး လေထဲပျံတက်လှုပ်ရှားနေသော Alchemy ပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Gold Serum/Elixir၊ Anti-Aging Skincare၊ ရေမွှေးနှင့် Luxury Supplement',
    bestForLabelEn: 'Elixir Serums, Anti-Aging Skincare, Perfume & Gold Gifts',
    buildPrompt: () =>
      `Present the exact product in the reference image standing atop a dark carved marble basin as glowing ribbons of liquid molten gold rise defying gravity in graceful slow-motion arcs behind it under warm dramatic candlelight, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_starlight_lotus_lake',
    number: 574,
    name: 'Celestial Starlight Lake',
    descMy: 'ကြယ်ရောင်တောက်ပနေသော မှော်ကြာပွင့်ကန်ကြီးထဲ ငြိမ်းချမ်းစွာ ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Sleep Wellness၊ Night Skincare၊ Floral Perfume နှင့် Aroma Spa',
    bestForLabelEn: 'Sleep Wellness, Night Skincare, Perfume & Mystical Spa',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a softly glowing translucent crystal lotus floating atop a glassy midnight lake reflecting shimmering constellations and gentle turquoise ripples, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_frost_fairy_ice_palace',
    number: 575,
    name: 'Crystalline Ice Palace Hall',
    descMy: 'တလက်လက်တောက်ပသော နှင်းနန်းတော်ခန်းမကြီးအတွင်း ခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Winter Gift၊ Cooling Skincare၊ လက်ဝတ်ရတနာ၊ ရေမွှေးနှင့် Holiday Drop',
    bestForLabelEn: 'Winter Gifts, Cooling Skincare, Jewelry, Perfume & Holidays',
    buildPrompt: () =>
      `Display the exact product from the reference image elevated on a sculpted translucent ice-crystal throne inside a breathtaking fairy-tale palace of shimmering frosted pillars and drifting silver frost sparkles, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },

  // 576-585: Surreal Architecture, Impossible Geometry & Dali Dreamscapes
  {
    id: 'mag_infinite_sky_stairway',
    number: 576,
    name: 'Endless Stairway to Clouds',
    descMy: 'တိမ်တိုက်ကောင်းကင်ဆီ တက်လှမ်းသွားသော စိတ်ကူးယဉ်လှေကားထစ်ကြီးထက် ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hero Launch၊ ရေမွှေး၊ ဖက်ရှင်၊ Skincare နှင့် Dreamy Surreal Campaign',
    bestForLabelEn: 'All Products — Surreal Cloud-Stairway Dream Campaign',
    buildPrompt: () =>
      `Present the exact product in the reference image perched heroically atop a gleaming white minimalist marble staircase ascending infinitely into luminous cotton-pastel clouds and golden sky light, with a smooth sweeping camera glide preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_floating_marble_arches',
    number: 577,
    name: 'Levitating Marble Arches',
    descMy: 'လေထဲလွင့်နေသော ကျောက်မုခ်ဦးခုံးကြီးများကြား Surreal ဗိသုကာပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Minimalist Luxury Skincare၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Modern Art Brand',
    bestForLabelEn: 'Luxury Skincare, Perfume, Fashion & Surreal Architecture',
    buildPrompt: () =>
      `Showcase the exact product from the reference image floating gently beneath towering detached white marble arches suspended over calm pastel mirror water in a tranquil dreamlike horizon, preserving the exact product design, colors, and logos sharp and completely unchanged.`,
  },
  {
    id: 'mag_melting_gold_hourglass',
    number: 578,
    name: 'Surreal Floating Hourglass',
    descMy: 'ရွှေသဲမှုန်လေးများ အပေါ်သို့ပြန်စီးတက်နေသော မှော်သဲနာရီ Surreal ပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Anti-Aging Skincare၊ နာရီ၊ Collagen နှင့် Timeless Luxury Product',
    bestForLabelEn: 'Anti-Aging Skincare, Watches, Collagen & Timeless Goods',
    buildPrompt: () =>
      `Create a surreal timeless commercial where shimmering streams of golden sand drift gently upward in slow motion beside a levitating crystal hourglass framing the exact product from the reference image on a warm twilight stone plinth, keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_upside_down_city_reflection',
    number: 579,
    name: 'Inverted Cloud-Sky Reflection',
    descMy: 'ကောင်းကင်နှင့် ရေပြင်ပြောင်းပြန်ထင်ဟပ်နေသော Surreal Dream World ပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'ရေမွှေး၊ မျက်မှန်၊ Flagship Tech နှင့် Mind-Bending Creative Ad',
    bestForLabelEn: 'Perfume, Eyewear, Flagship Tech & Surreal Concept Ads',
    buildPrompt: () =>
      `Display the exact product from the reference image standing effortlessly atop a tranquil glassy dream-plane where dramatic sunlit pastel clouds float both overhead and deep beneath its crisp mirror reflection, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_desert_floating_doorway',
    number: 580,
    name: 'Surreal Desert Portal Door',
    descMy: 'သဲကန္တာရအလယ် အလင်းတံခါးပေါက်တစ်ခုမှ ထူးခြားစွာ ဖော်ပြသော Surreal ပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Signature ရေမွှေး၊ ဖက်ရှင်၊ Travel/Tech Gadget နှင့် Artistic Campaign',
    bestForLabelEn: 'Signature Perfume, Fashion, Tech & Surreal Art Campaigns',
    buildPrompt: () =>
      `Present the exact product in the reference image framed heroically inside a freestanding surreal ivory architectural doorway standing alone in serene pastel-pink desert dunes opening onto a glowing starry twilight sky, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_pastel_checkerboard_horizon',
    number: 581,
    name: 'Dreamy Pastel Chess Horizon',
    descMy: 'Pastel ရောင် စစ်တုရင်ကွက်ကြမ်းပြင်နှင့် တိမ်တိုက်မိုးကုပ်စက်ဝိုင်း Surreal ပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['fashion', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'Makeup၊ ဖက်ရှင်အသုံးအဆောင်၊ Creative Gadget နှင့် Pop-Surreal Brand',
    bestForLabelEn: 'Makeup, Accessories, Creative Tech & Pop-Surreal Brands',
    buildPrompt: () =>
      `Showcase the exact product from the reference image poised gracefully on a glossy pastel-lilac and ivory checkered dream floor stretching infinitely toward floating golden spheres under a dreamy cotton-candy sunset sky, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_giant_moon_water_walk',
    number: 582,
    name: 'Giant Glowing Moon Reflection',
    descMy: 'ဧရာမလပြည့်ဝန်းကြီး ရေပြင်ထက်ထင်ဟပ်နေသော စိတ်ကူးယဉ် ညမြင်ကွင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Night Serum၊ Evening Perfume၊ Sleep Tea နှင့် Romantic Luxury',
    bestForLabelEn: 'Night Skincare, Evening Perfume, Sleep Care & Romantic Ads',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a dark glossy obsidian stone rising from calm midnight water directly in front of a colossal luminous silver full moon glowing serenely on the misty horizon, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_paper_crane_sky_stream',
    number: 583,
    name: 'Origami Crane Magic Stream',
    descMy: 'အလင်းဖြာနေသော စက္ကူကြိုးကြာငှက်လေးများ Product ပတ်လည် ဝဲပျံနေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'J-Beauty/K-Beauty၊ Gift Box၊ Tea/Wellness နှင့် Poetic Brand Story',
    bestForLabelEn: 'J-Beauty, Gift Sets, Tea/Wellness & Poetic Campaigns',
    buildPrompt: () =>
      `Capture a magical slow-motion dream scene where dozens of softly glowing pearlescent origami paper cranes take flight in a graceful ribbon circling behind the exact product from the reference image in warm twilight air, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_impossible_mirror_cube',
    number: 584,
    name: 'Floating Infinity Mirror Box',
    descMy: 'လေထဲလွင့်နေသော မှန်တုံးကြီးထဲ အဆုံးမဲ့ကြယ်ရောင်များ ထင်ဟပ်နေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['gadget', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'ရေမွှေး၊ Flagship Gadget၊ လက်ဝတ်ရတနာနှင့် Optical Illusion Ad',
    bestForLabelEn: 'Perfume, Flagship Tech, Jewelry & Surreal Optical Ads',
    buildPrompt: () =>
      `Display the exact product in the reference image levitating inside a delicate glowing frameless crystal infinity mirror cube filled with shimmering starlike light reflections suspended in an ethereal dusk sky, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_sunken_atlantis_temple',
    number: 585,
    name: 'Sunken Crystal Temple Ruins',
    descMy: 'ရေအောက်မှော်နန်းတော်ကျောက်တိုင်များနှင့် နေရောင်ခြည်တန်းများကြား ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Marine Skincare၊ Collagen၊ Waterproof Gadget နှင့် Aquatic Perfume',
    bestForLabelEn: 'Marine Skincare, Collagen, Waterproof Tech & Aquatic Scents',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on an ancient carved alabaster pedestal inside a sunlit submerged crystal Atlantis sanctuary with shimmering aquamarine god-rays and gentle rising pearls, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },

  // 586-595: Cosmic Wonders, Astral Realms & Celestial Fantasy
  {
    id: 'mag_saturn_rings_orbit',
    number: 586,
    name: 'Saturn Ring Celestial Orbit',
    descMy: 'စနေဂြိုဟ်လို တောက်ပသော ရွှေရောင်ကြယ်ကွင်းများ Product ပတ်လည် လှည့်ပတ်နေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာ၊ နာရီ၊ Smart Tech နှင့် Celestial Hero Ad',
    bestForLabelEn: 'Perfume, Jewelry, Watches, Smart Tech & Cosmic Hero Ads',
    buildPrompt: () =>
      `Present the exact product from the reference image suspended weightlessly in deep velvet space as luminous tilted rings of sparkling champagne stardust and tiny glowing ice crystals orbit smoothly around it like Saturn's rings, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_eclipse_diamond_corona',
    number: 587,
    name: 'Total Solar Eclipse Corona',
    descMy: 'နေကြတ်ချိန် စိန်ကွင်းအလင်းတန်းကြီး နောက်ခံတွင် ခမ်းနားစွာ တောက်ပနေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Limited Edition Drop၊ Flagship Tech၊ နာရီနှင့် Iconic Prestige Ad',
    bestForLabelEn: 'Limited Drops, Flagship Tech, Watches & Iconic Campaigns',
    buildPrompt: () =>
      `Frame the exact product in the reference image on a dark mirrored obsidian ridge silhouetted directly before a majestic celestial total solar eclipse radiating a shimmering pearl-gold diamond corona across the twilight sky, keeping the exact product design, colors, and logos crisp and unchanged.`,
  },
  {
    id: 'mag_constellation_gold_lines',
    number: 588,
    name: 'Zodiac Constellation Threads',
    descMy: 'ရွှေရောင်ကြယ်တာရာမျဉ်းကြောင်းလေးများ Product ပတ်လည် ချိတ်ဆက်တောက်ပနေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'လက်ဝတ်ရတနာ၊ Zodiac/Gift Set၊ ရေမွှေးနှင့် Celestial Skincare',
    bestForLabelEn: 'Jewelry, Zodiac Gifts, Perfume & Celestial Beauty',
    buildPrompt: () =>
      `Showcase the exact product from the reference image floating calmly in a midnight-indigo astral realm where fine glowing golden constellation threads connect twinkling stars in delicate celestial geometry behind it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_nebula_cotton_candy_clouds',
    number: 589,
    name: 'Pastel Nebula Cloud Swirl',
    descMy: 'ပန်းရောင်ခရမ်းရောင် အာကာသတိမ်တိုက် Nebula လှိုင်းများကြား ညင်သာစွာ ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Makeup/Highlighter၊ Pastel Skincare၊ ရေမွှေးနှင့် Dreamy Youth Brand',
    bestForLabelEn: 'Makeup, Pastel Skincare, Perfume & Dreamy Cosmic Brands',
    buildPrompt: () =>
      `Present the exact product from the reference image drifting weightlessly amid swirling luminous rose-quartz, lavender, and baby-blue cosmic nebula clouds glittering with fine diamond starlight in slow motion, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_shooting_star_meteor_arc',
    number: 590,
    name: 'Wishing-Star Meteor Shower',
    descMy: 'ကြယ်ကြွေအလင်းတန်းလေးများ ကောင်းကင်ယံတွင် ဖြတ်ပြေးနေသော ဆုတောင်းညပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Holiday/Gift Campaign၊ Night Skincare၊ ရေမွှေးနှင့် Dreamy Wish Ad',
    bestForLabelEn: 'All Products — Magical Wishing-Star Night Sky Showcase',
    buildPrompt: () =>
      `Display the exact product in the reference image glowing softly on a tranquil mountain-top crystal ledge while graceful golden shooting stars streak smoothly across a velvet starry night sky behind it, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_crescent_moon_cradle',
    number: 591,
    name: 'Glowing Crescent Moon Cradle',
    descMy: 'တောက်ပနေသော လခြမ်းကွေးလေးအတွင်း Product ငြိမ်သက်စွာ လွင့်မျောနေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Night Cream/Serum၊ Sleep Supplement၊ Baby/Gentle Care နှင့် ရေမွှေး',
    bestForLabelEn: 'Night Skincare, Sleep Wellness, Gentle Care & Perfume',
    buildPrompt: () =>
      `Showcase the exact product from the reference image nestled dreamily inside the soft golden curve of a luminous pearlescent crescent moon floating gently among glowing clouds and twinkling stars, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_astral_clockwork_orrery',
    number: 592,
    name: 'Golden Celestial Clockwork',
    descMy: 'ရွှေရောင်နက္ခတ်တာရာ စက်ဝိုင်းလက်တံများ လှည့်ပတ်နေသော မှော်ဆန်ခမ်းနားသည့်ပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'နာရီ၊ လက်ဝတ်ရတနာ၊ Anti-Aging Serum နှင့် Prestige Luxury Gift',
    bestForLabelEn: 'Watches, Fine Jewelry, Anti-Aging & Heritage Fantasy Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image centered inside a majestic slow-turning antique brass and gold celestial armillary sphere ringed with glowing astral arcs against a deep starry backdrop, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'mag_prismatic_wormhole_drift',
    number: 593,
    name: 'Prismatic Starlight Tunnel',
    descMy: 'သက်တံ့ကြယ်ရောင် အလင်းလိုဏ်ခေါင်းအတွင်းမှ Product ထွက်ပေါ်လာသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Hero Launch၊ Tech Gadget၊ Glossy Makeup နှင့် Futuristic Fantasy',
    bestForLabelEn: 'Hero Launches, Tech, Cosmetics & Cosmic Portal Visuals',
    buildPrompt: () =>
      `Glide forward through a mesmerizing swirling vortex of iridescent starlight and soft pastel prism waves converging around the exact product from the reference image hovering serenely at center frame, preserving its exact original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_floating_crystal_moons',
    number: 594,
    name: 'Orbiting Quartz Mini-Moons',
    descMy: 'တောက်ပသော ကျောက်သလင်းလငယ်လေးများ Product ပတ်လည် ဝိုင်းပတ်လွင့်မျောနေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Mineral Skincare၊ Crystal/Jewelry၊ ရေမွှေးနှင့် Wellness Brand',
    bestForLabelEn: 'Mineral Skincare, Jewelry, Perfume & Crystal Wellness',
    buildPrompt: () =>
      `Display the exact product in the reference image floating gently in calm dusk studio light while translucent rose-quartz, amethyst, and moonstone crystal spheres orbit gracefully around it in slow zero gravity, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_supernova_velvet_bloom',
    number: 595,
    name: 'Velvet Starlight Bloom',
    descMy: 'အာကာသကြယ်ပွင့်အလင်းတန်းများ ပန်းပွင့်လို ဖြာထွက်ပွင့်လန်းလာသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Signature Launch၊ ရေမွှေး၊ Night Skincare နှင့် Dramatic Beauty Ad',
    bestForLabelEn: 'Signature Launches, Perfume, Night Beauty & Cosmic Glow',
    buildPrompt: () =>
      `Reveal the exact product from the reference image illuminated by a breathtaking slow-motion bloom of silky violet, champagne-gold, and silver starlight dust radiating outward in deep cosmic velvet space, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 596-604: Mystic Spells, Potions, Mythical Auras & Dream Worlds
  {
    id: 'mag_phoenix_feather_sparks',
    number: 596,
    name: 'Golden Phoenix Feather Sparks',
    descMy: 'ဖီးနစ်ငှက်မွှေးရွှေရောင် မီးပွားလေးများ ဝဲပျံတောက်ပနေသော မှော်ဆန်စွမ်းအင်ပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Rejuvenating Serum၊ Bold Perfume၊ Energy Supplement နှင့် Gaming/Hero Tech',
    bestForLabelEn: 'Renewal Serums, Bold Perfume, Energy Care & Hero Launches',
    buildPrompt: () =>
      `Showcase the exact product from the reference image standing on dark sculpted stone as a single luminous golden-amber phoenix feather drifts gracefully past dissolving into gentle shimmering warm sparks, keeping the exact product untouched with its design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_alchemist_potion_swirl',
    number: 597,
    name: 'Swirling Elixir Mist Aura',
    descMy: 'မှော်ဆေးရည်အခိုးအငွေ့ ရောင်စုံလေးများ Product ပတ်လည် ရစ်ပတ်နေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'beverage_food'],
    bestForLabelMy: 'Serum/Ampoule၊ Essential Oil၊ ရေမွှေးနှင့် Herbal Elixir များ',
    bestForLabelEn: 'Serums, Ampoules, Essential Oils, Perfume & Elixirs',
    buildPrompt: () =>
      `Present the exact product in the reference image on an antique dark-wood apothecary pedestal while luminous opalescent turquoise and violet potion-mist ribbons swirl enchantingly around it in slow motion, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_magic_runes_light_circle',
    number: 598,
    name: 'Luminous Arcane Light Circle',
    descMy: 'တောက်ပသော မှော်အလင်းစက်ဝိုင်း ကြမ်းပြင်ထက် လှည့်ပတ်လင်းလက်နေသော Fantasy ပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Gaming Gear၊ Fantasy Collector Item၊ ရေမွှေးနှင့် Epic Reveal များ',
    bestForLabelEn: 'Gaming Gear, Collector Editions, Perfume & Epic Reveals',
    buildPrompt: () =>
      `Reveal the exact product from the reference image standing majestically at the center of an intricate glowing golden geometric light mandala rotating smoothly beneath it on dark slate with gentle rising light motes, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_candy_pastel_wonderland',
    number: 599,
    name: 'Pastel Macaron Dreamland',
    descMy: 'Pastel ရောင် တိမ်တိုက်နှင့် သကြားလုံးပုံစံ ချစ်စရာစိတ်ကူးယဉ်ကမ္ဘာပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Lip Gloss/Blush၊ ချိုမြိန်သော Snack/Drink၊ ချစ်စရာ Pet ပစ္စည်းနှင့် Cute Brand',
    bestForLabelEn: 'Lip Gloss, Sweet Treats, Cute Accessories & Pastel Brands',
    buildPrompt: () =>
      `Present the exact product from the reference image on a glossy blush-pink marshmallow cloud island surrounded by floating pastel iridescent pearls and dreamy cotton-candy sunlight in a whimsical sweet wonderland, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_glass_dome_snowglobe',
    number: 600,
    name: 'Enchanted Crystal Snowglobe',
    descMy: 'မှော်ဖန်လုံး Snowglobe အတွင်း တလက်လက်နှင်းမှုန်လေးများကြား ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'general'],
    bestForLabelMy: 'Gift Box၊ Holiday/Winter Campaign၊ ရေမွှေးနှင့် Collectible Item များ',
    bestForLabelEn: 'Gift Sets, Holiday Drops, Perfume & Keepsake Collectibles',
    buildPrompt: () =>
      `Showcase the exact product from the reference image enshrined inside a magical crystal glass bell-jar snowglobe filled with softly swirling silver stardust snowflakes glowing warmly against cozy bokeh lights, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_levitating_gemstone_ring',
    number: 601,
    name: 'Levitating Prism Gemstones',
    descMy: 'တလက်လက်တောက်ပသော ကျောက်မျက်ရတနာတုံးလေးများ လေထဲဝဲပျံဝန်းရံနေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['fashion', 'beauty', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'လက်ဝတ်ရတနာ၊ ရေမွှေး၊ Shimmer Makeup နှင့် Luxury Gift များ',
    bestForLabelEn: 'Jewelry, Perfume, Shimmer Cosmetics & Luxe Fantasy Ads',
    buildPrompt: () =>
      `Display the exact product in the reference image floating gently in luminous studio air surrounded by an orbiting crown of faceted sapphire, emerald, and diamond crystal gems catching rainbow sparkles, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_ethereal_angel_wing_light',
    number: 602,
    name: 'Radiant Feathered Light Wings',
    descMy: 'ဖြူစင်တောက်ပသော နတ်သမီးအတောင်ပံအလင်းတန်းများ နောက်ခံတွင် ဖြန့်ကျက်နေသောပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Brightening Skincare၊ Bridal/Floral ရေမွှေး၊ ဖက်ရှင်နှင့် Pure Beauty',
    bestForLabelEn: 'Brightening Beauty, Floral Perfume, Bridal & Ethereal Ads',
    buildPrompt: () =>
      `Present the exact product from the reference image bathed in heavenly warm pearl backlighting as delicate luminous translucent white feathers unfurl softly like ethereal wings behind it in serene slow motion, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_dreamcatcher_gold_silk',
    number: 603,
    name: 'Golden Dreamcatcher Threads',
    descMy: 'ရွှေရောင်အလင်းမျှင် Dreamcatcher ကွန်ရက်လေးများကြား အေးချမ်းစွာ ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['wellness', 'beauty', 'home', 'fashion'],
    bestForProfiles: ['wellness_supplement', 'skincare_beauty', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Sleep Care၊ Aroma Diffuser၊ Night Serum နှင့် Boho/Wellness Brand',
    bestForLabelEn: 'Sleep Wellness, Diffusers, Night Serums & Boho Aesthetics',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a soft moonlit linen plinth framed by delicate shimmering threads of golden dreamcatcher light and drifting pearlescent feathers swaying in twilight air, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mag_whispering_mirror_lake',
    number: 604,
    name: 'Starlit Mirror Dimension Lake',
    descMy: 'ကြယ်စုံကောင်းကင်နှင့် မှော်မြူခိုးများ ထင်ဟပ်နေသော မှန်ရေကန်ပြင်ထက် ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Product အမျိုးအစားအားလုံး (Breathtaking Dream-World Finale)',
    bestForLabelEn: 'All Products — Ethereal Starlit Mirror Dimension Finale',
    buildPrompt: () =>
      `Elevate the exact product in the reference image floating just above an endless obsidian mirror-lake reflecting swirling aurora-violet nebulae and drifting glowing firefly lanterns across the dreamlike horizon, preserving the exact product design, colors, and logos completely unchanged.`,
  },
];
