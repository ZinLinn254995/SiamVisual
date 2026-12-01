import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
  PromptStyleCategoryId,
} from './promptStyleLibrary';

export type ExtraPromptStyleId =
  | 'velvet_curtain_reveal'
  | 'marble_pedestal_elegance'
  | 'champagne_gold_shimmer'
  | 'black_obsidian_luxury'
  | 'pearl_iridescent_glow'
  | 'silk_ribbon_unwrap'
  | 'diamond_sparkle_aura'
  | 'minimalist_arch_studio'
  | 'museum_gallery_spotlight'
  | 'shadow_play_editorial'
  | 'morning_dew_freshness'
  | 'raindrop_window_mood'
  | 'golden_hour_sunset'
  | 'tropical_palm_shadows'
  | 'ocean_wave_crest'
  | 'sakura_petal_drift'
  | 'snowfall_serenity'
  | 'forest_sunbeam_mist'
  | 'volcanic_lava_glow'
  | 'autumn_leaf_swirl'
  | 'hero_low_angle_ascent'
  | 'top_down_flat_lay_glide'
  | 'slow_mo_turntable_spin'
  | 'dolly_zoom_tension'
  | 'whip_pan_reveal'
  | 'rack_focus_clarity'
  | 'anamorphic_lens_flare'
  | 'parallax_depth_drift'
  | 'silhouette_to_spotlight'
  | 'pendulum_arc_swing'
  | 'laser_scan_blueprint'
  | 'cyberpunk_rain_neon'
  | 'circuit_board_pulse'
  | 'electric_lightning_arc'
  | 'glitch_matrix_reveal'
  | 'hud_data_orbit'
  | 'vaporwave_sunset_grid'
  | 'chrome_tunnel_warp'
  | 'soundwave_visualizer'
  | 'quantum_energy_core'
  | 'creamy_swirl_wave'
  | 'honey_gold_drip'
  | 'watercolor_bloom'
  | 'glass_cube_fracture'
  | 'confetti_celebration'
  | 'ribbon_vortex_reveal'
  | 'stardust_wave_sweep'
  | 'paint_splash_pop'
  | 'abstract_kinetic_spheres'
  | 'frosted_glass_unveil'
  | 'cozy_cafe_morning'
  | 'spa_stone_sanctuary'
  | 'sunlit_vanity_table'
  | 'modern_kitchen_counter'
  | 'penthouse_night_skyline'
  | 'beach_sand_escape'
  | 'floating_cloud_island'
  | 'enchanted_firefly_glow'
  | 'aurora_borealis_sky'
  | 'crystal_cave_radiance';

export interface ExtraReadyMadePromptStyle {
  id: ExtraPromptStyleId;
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

export const EXTRA_READY_MADE_PROMPT_STYLES: ExtraReadyMadePromptStyle[] = [
  // 41-50: Luxury & Editorial
  {
    id: 'velvet_curtain_reveal',
    number: 41,
    name: 'Velvet Curtain Reveal',
    descMy: 'ကတ္တီပါလိုက်ကာ ပွင့်လာပြီး Product ပေါ်ထွက်လာသောပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာ၊ VIP Gift Box နှင့် Luxury အလှကုန်များ',
    bestForLabelEn: 'Perfume, Jewelry, VIP Gift Sets & Luxury Cosmetics',
    buildPrompt: () =>
      `Reveal the exact product from the reference image as rich deep velvet curtains part smoothly in slow motion under warm theatrical spotlighting, with a slow regal camera push-in that keeps the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'marble_pedestal_elegance',
    number: 42,
    name: 'Marble Pedestal Elegance',
    descMy: 'စကျင်ကျောက်ခုံပေါ်တွင် သပ်ရပ်စွာ ပြသသောပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Skincare ပုလင်း၊ ရေမွှေး၊ ဖယောင်းတိုင်/Diffuser နှင့် Premium အိမ်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Skincare Bottles, Perfume, Candles & Premium Homeware',
    buildPrompt: () =>
      `Showcase the exact product in the reference image standing gracefully on a polished veined white marble pedestal bathed in soft diffused architectural daylight, with a smooth subtle camera glide preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'champagne_gold_shimmer',
    number: 43,
    name: 'Champagne Gold Shimmer',
    descMy: 'ရှန်ပိန်ရွှေရောင် တောက်ပမှုများဖြင့် ဇိမ်ခံဆန်စွာ ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'ရေမွှေး၊ Anti-Aging Serum၊ Collagen၊ နာရီနှင့် လက်ဝတ်ရတနာများ',
    bestForLabelEn: 'Perfume, Anti-Aging Serums, Collagen, Watches & Jewelry',
    buildPrompt: () =>
      `Present the exact product from the reference image surrounded by soft shimmering champagne-gold bokeh lights and delicate warm reflections gliding across a refined luxury studio, with a silky camera push-in keeping the original product appearance, logo, and packaging completely unchanged.`,
  },
  {
    id: 'black_obsidian_luxury',
    number: 44,
    name: 'Black Obsidian Luxury',
    descMy: 'အနက်ရောင် Obsidian ကျောက်သားနောက်ခံဖြင့် Premium ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Flagship ဖုန်း/နားကြပ်၊ Men Perfume၊ နာရီနှင့် Dark Luxury Product များ',
    bestForLabelEn: 'Flagship Tech, Men Fragrance, Watches & Dark Luxury Goods',
    buildPrompt: () =>
      `Display the exact product in the reference image resting on sculpted matte black obsidian stone with crisp dramatic rim lighting tracing its silhouette in a dark luxury studio, using a slow authoritative camera move while preserving every original detail, logo, color, and packaging accurately.`,
  },
  {
    id: 'pearl_iridescent_glow',
    number: 45,
    name: 'Pearl Iridescent Glow',
    descMy: 'ပုလဲရောင် တောက်ပအလင်းပြန်မှုများဖြင့် နူးညံ့စွာ ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Brightening Skincare၊ ပုလဲလက်ဝတ်ရတနာ၊ Makeup နှင့် နူးညံ့သော အလှကုန်များ',
    bestForLabelEn: 'Brightening Skincare, Pearl Jewelry, Makeup & Soft Beauty',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a soft mother-of-pearl iridescent surface with gentle opalescent shimmer and creamy studio light sweeping smoothly across the scene, keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'silk_ribbon_unwrap',
    number: 46,
    name: 'Silk Ribbon Unwrap',
    descMy: 'ပိုးဖဲကြိုး ပြေကျပြီး Product ပေါ်ထွက်လာသောပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Gift Set၊ ရေမွှေး၊ အိတ်/ဖိနပ်၊ လက်ဝတ်ရတနာနှင့် ပွဲတော်လက်ဆောင်ပစ္စည်းများ',
    bestForLabelEn: 'Gift Sets, Perfume, Handbags, Jewelry & Festive Presents',
    buildPrompt: () =>
      `Create an elegant slow-motion reveal where a glossy satin silk ribbon gracefully unwraps and floats away in soft studio air to unveil the exact product in the reference image at center frame, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'diamond_sparkle_aura',
    number: 47,
    name: 'Diamond Sparkle Aura',
    descMy: 'စိန်ပွင့်အလင်းတန်းများ တလက်လက်တောက်ပနေသောပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'beauty'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'လက်ဝတ်ရတနာ၊ နာရီ၊ Glossy Makeup၊ ရေမွှေးနှင့် Crystal Accessory များ',
    bestForLabelEn: 'Jewelry, Watches, Glossy Makeup, Perfume & Crystal Accessories',
    buildPrompt: () =>
      `Illuminate the exact product from the reference image with crisp diamond-like starlight sparkles and faceted crystal glints dancing gently around it in a refined dark studio, with a slow cinematic camera push-in that preserves the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'minimalist_arch_studio',
    number: 48,
    name: 'Minimalist Arch Studio',
    descMy: 'ခေတ်မီ Arch ခုံးပုံစံ Minimalist Studio နောက်ခံဖြင့် ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Clean Skincare၊ Minimalist အိမ်သုံးပစ္စည်း၊ ဖက်ရှင်နှင့် Aesthetic Product များ',
    bestForLabelEn: 'Clean Skincare, Minimalist Homeware, Fashion & Aesthetic Goods',
    buildPrompt: () =>
      `Present the exact product in the reference image framed neatly inside a warm sculptural minimalist architectural arch bathed in soft neutral studio sunlight, with a serene slow camera glide keeping the original product shape, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'museum_gallery_spotlight',
    number: 49,
    name: 'Museum Gallery Spotlight',
    descMy: 'ပြတိုက်အတွင်း အနုပညာလက်ရာကဲ့သို့ မီးထိုးပြသသောပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'gadget', 'home', 'beauty'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Limited Edition Product၊ Designer အိတ်/ဖိနပ်၊ နာရီနှင့် Flagship Gadget များ',
    bestForLabelEn: 'Limited Editions, Designer Bags, Watches & Flagship Tech',
    buildPrompt: () =>
      `Showcase the exact product from the reference image displayed like a prized masterpiece on a clean gallery plinth under a focused overhead museum beam in a quiet architectural space, with a steady reverent camera orbit preserving its original design, logo, colors, and packaging faithfully.`,
  },
  {
    id: 'shadow_play_editorial',
    number: 50,
    name: 'Shadow Play Editorial',
    descMy: 'အရိပ်နှင့် နေရောင်ခြည်အစင်းများဖြင့် Editorial ဆန်စွာ ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Sunscreen/Skincare၊ မျက်မှန်၊ ဖက်ရှင်အသုံးအဆောင်နှင့် Lifestyle Magazine Look များ',
    bestForLabelEn: 'Sunscreen, Eyewear, Fashion Accessories & Editorial Campaigns',
    buildPrompt: () =>
      `Capture a high-fashion editorial commercial of the exact product in the reference image with crisp sunlit window-blind shadows drifting slowly across a clean neutral backdrop, using a calm smooth camera push-in while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 51-60: Nature & Elements
  {
    id: 'morning_dew_freshness',
    number: 51,
    name: 'Morning Dew Freshness',
    descMy: 'မနက်ခင်းနှင်းစက်များနှင့် လတ်ဆတ်သော သဘာဝအလင်းရောင်',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'beverage_food'],
    bestForLabelMy: 'Hydrating Skincare၊ Toner/Essence၊ Herbal Tea နှင့် သဘာဝလတ်ဆတ် Product များ',
    bestForLabelEn: 'Hydrating Skincare, Toners, Herbal Drinks & Fresh Natural Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on fresh sunlit moss and smooth natural stone surrounded by tiny sparkling morning dew droplets in gentle golden dawn light, with a slow crisp camera glide preserving the original product design, logo, colors, and packaging intact.`,
  },
  {
    id: 'raindrop_window_mood',
    number: 52,
    name: 'Raindrop Window Mood',
    descMy: 'မိုးစက်များနှင့် မှန်ပြတင်းအလင်းရောင် စိတ်ကူးယဉ်ပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['home', 'beauty', 'wellness'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ Aroma Candle၊ Night Skincare နှင့် Cozy Home Item များ',
    bestForLabelEn: 'Coffee/Tea, Candles, Night Skincare & Cozy Home Products',
    buildPrompt: () =>
      `Showcase the exact product in the reference image beside a softly blurred glass window glistening with slow-falling raindrops and warm cozy interior ambient light, with a gentle cinematic push-in keeping the product completely dry and its original design, logo, and colors unchanged.`,
  },
  {
    id: 'golden_hour_sunset',
    number: 53,
    name: 'Golden Hour Sunset',
    descMy: 'နေဝင်ချိန် ရွှေရောင်အလင်းနွေးနွေးဖြင့် ပြသသောပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Sunscreen၊ မျက်မှန်၊ Summer ဖက်ရှင်၊ ရေမွှေးနှင့် Outdoor Lifestyle Product များ',
    bestForLabelEn: 'Sunscreen, Eyewear, Summer Fashion, Perfume & Outdoor Goods',
    buildPrompt: () =>
      `Bathe the exact product from the reference image in rich warm golden-hour sunset sunlight with soft glowing rim highlights and long dreamy afternoon shadows stretching gently across the surface, using a smooth slow camera pan while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'tropical_palm_shadows',
    number: 54,
    name: 'Tropical Palm Shadows',
    descMy: 'အုန်းရွက်အရိပ်နှင့် နွေရာသီနေရောင်ခြည် လတ်ဆတ်သောပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Sunblock/Body Care၊ အအေး/အသီးဖျော်ရည်၊ ဦးထုပ်/မျက်မှန်နှင့် Summer Product များ',
    bestForLabelEn: 'Sunblock, Tropical Drinks, Summer Fashion & Body Care',
    buildPrompt: () =>
      `Present the exact product in the reference image on a sunlit warm stone surface as dappled tropical palm leaf shadows sway gently in a soft summer breeze, with a smooth relaxed camera glide preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'ocean_wave_crest',
    number: 55,
    name: 'Ocean Wave Crest',
    descMy: 'ပင်လယ်လှိုင်းလုံးများ ရိုက်ခတ်လှုပ်ရှားနေသောပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Marine Skincare၊ Waterproof Gadget၊ Fresh Perfume နှင့် Electrolyte/Drink များ',
    bestForLabelEn: 'Marine Skincare, Waterproof Tech, Fresh Perfume & Drinks',
    buildPrompt: () =>
      `Create a refreshing slow-motion commercial where clear turquoise ocean waves curl and sparkle dramatically behind the exact product from the reference image under bright coastal sunlight, with sweeping cinematic camera motion keeping the product crisp, intact, and completely unchanged.`,
  },
  {
    id: 'sakura_petal_drift',
    number: 56,
    name: 'Sakura Petal Drift',
    descMy: 'ချယ်ရီပန်းပွင့်ဖတ်များ လေထဲတွင် လွင့်မျောကျဆင်းနေသောပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'ဂျပန်/ကိုရီးယား အလှကုန်၊ ပန်းရနံ့ရေမွှေး၊ ဖက်ရှင်နှင့် လက်ဖက်ရည်/အချိုပွဲများ',
    bestForLabelEn: 'K-Beauty/J-Beauty, Floral Perfume, Fashion & Tea Products',
    buildPrompt: () =>
      `Showcase the exact product in the reference image bathed in soft spring daylight as delicate pink sakura blossom petals drift lazily through the air around it in graceful slow motion, with a silky camera push-in preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'snowfall_serenity',
    number: 57,
    name: 'Snowfall Serenity',
    descMy: 'နှင်းပွင့်များ ညင်သာစွာ ကျဆင်းနေသော ဆောင်းရာသီမြင်ကွင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Moisturizer/Winter Care၊ အနွေးထည်၊ ဓာတ်ဘူး၊ ခရစ္စမတ် Gift နှင့် ဖယောင်းတိုင်များ',
    bestForLabelEn: 'Winter Skincare, Outerwear, Thermoses & Holiday Gifts',
    buildPrompt: () =>
      `Present the exact product from the reference image in a serene winter wonderland setting as soft powdery snowflakes fall gently past warm glowing background bokeh, with a slow peaceful camera glide that preserves the original product design, logo, colors, and packaging untouched.`,
  },
  {
    id: 'forest_sunbeam_mist',
    number: 58,
    name: 'Forest Sunbeam Mist',
    descMy: 'သစ်တောထဲ နေရောင်ခြည်တန်းနှင့် မြူခိုးနုနုများကြား ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['wellness', 'beauty', 'pet', 'home'],
    bestForProfiles: ['wellness_supplement', 'skincare_beauty', 'pet_care', 'fragrance_jewelry'],
    bestForLabelMy: 'Herbal/Organic ဖြည့်စွက်အာဟာရ၊ Essential Oil၊ သဘာဝအလှကုန်နှင့် Pet Care များ',
    bestForLabelEn: 'Organic Supplements, Essential Oils, Natural Care & Pet Goods',
    buildPrompt: () =>
      `Display the exact product in the reference image nestled in a lush tranquil woodland clearing as warm sunbeams pierce through soft drifting morning mist and natural greenery, with a smooth calm camera push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'volcanic_lava_glow',
    number: 59,
    name: 'Volcanic Lava Glow',
    descMy: 'မီးတောင်ချော်ရည် အလင်းနီနီနှင့် အပူစွမ်းအင် Effects',
    styleCategory: 'nature_elements',
    bestForCategories: ['home', 'gadget', 'wellness'],
    bestForProfiles: ['beverage_food', 'electronics_gadget', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'အစပ်အစားအစာ/ဆော့စ်၊ Gaming/Power Gadget၊ Sport Pre-Workout နှင့် Cookware များ',
    bestForLabelEn: 'Spicy Food, Gaming Gear, Sport Energy & Heavy-Duty Cookware',
    buildPrompt: () =>
      `Showcase the exact product from the reference image standing boldly on dark volcanic basalt rock with glowing molten lava fissures pulsing intensely in the background, using a dramatic slow camera orbit while keeping the product completely untouched, sharp, and unchanged in design, logo, and colors.`,
  },
  {
    id: 'autumn_leaf_swirl',
    number: 60,
    name: 'Autumn Leaf Swirl',
    descMy: 'ဆောင်းဦးရွက်ဝါများ လေထဲဝဲပျံလှုပ်ရှားနေသောပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['fashion', 'home', 'wellness', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'beverage_food', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ သားရေအိတ်/ဖိနပ်၊ Warm ရေမွှေးနှင့် Cozy Lifestyle ပစ္စည်းများ',
    bestForLabelEn: 'Coffee/Tea, Leather Fashion, Warm Scents & Cozy Homeware',
    buildPrompt: () =>
      `Create a warm seasonal commercial featuring the exact product in the reference image as crisp golden-amber autumn leaves swirl gracefully around it in soft afternoon sunlight, with a smooth cinematic camera drift preserving the original product design, logo, colors, and packaging perfectly.`,
  },

  // 61-70: Camera & Motion
  {
    id: 'hero_low_angle_ascent',
    number: 61,
    name: 'Hero Low-Angle Ascent',
    descMy: 'အောက်မှအပေါ်သို့ ခမ်းနားစွာ ကင်မရာမော့တက်ရိုက်ကူးခြင်း',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'ဖိနပ်၊ ရေမွှေးပုလင်း၊ Gadget နှင့် ခမ်းနားထင်ပေါ်စေချင်သော Hero Product အားလုံး',
    bestForLabelEn: 'Sneakers, Bottles, Flagship Tech & Monumental Hero Shots',
    buildPrompt: ({ atmosphereCue }) =>
      `Capture a bold heroic commercial using the exact reference image where the camera glides steadily upward from a dramatic low angle inside a ${atmosphereCue}, giving the product monumental stature while preserving its original shape, proportions, logo, colors, and packaging faithfully.`,
  },
  {
    id: 'top_down_flat_lay_glide',
    number: 62,
    name: 'Top-Down Flat Lay Glide',
    descMy: 'အပေါ်တည့်တည့်မှ သပ်ရပ်စွာ ရွေ့လျားရိုက်ကူးသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Makeup Palette၊ ဖက်ရှင် Set၊ မီးဖိုချောင်သုံး၊ Stationery နှင့် Gift Box များ',
    bestForLabelEn: 'Makeup Palettes, Fashion Sets, Kitchen Goods & Flat-Lay Kits',
    buildPrompt: () =>
      `Present the exact product from the reference image in a crisp overhead top-down flat-lay studio shot as the camera glides smoothly downward with gentle clean daylight shadows across a minimalist surface, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'slow_mo_turntable_spin',
    number: 63,
    name: 'Slow-Mo Turntable Spin',
    descMy: '၃၆၀ ဒီဂရီ နှေးကွေးညင်သာစွာ လှည့်ပြသော Studio ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home', 'wellness', 'pet'],
    bestForProfiles: [
      'electronics_gadget',
      'skincare_beauty',
      'fashion_apparel',
      'home_kitchen',
      'wellness_supplement',
      'pet_care',
    ],
    bestForLabelMy: 'Product အမျိုးအစားအားလုံး (Clean E-commerce 360° Showcase)',
    bestForLabelEn: 'All E-Commerce Products Needing a Clean 360° Turntable View',
    buildPrompt: ({ atmosphereCue }) =>
      `Showcase the exact product in the reference image rotating smoothly and effortlessly on a sleek invisible studio turntable in silky slow motion inside a ${atmosphereCue}, with crisp studio rim lighting preserving every original detail, logo, color, and packaging accurately.`,
  },
  {
    id: 'dolly_zoom_tension',
    number: 64,
    name: 'Dolly Zoom Tension',
    descMy: 'နောက်ခံအကွာအဝေးပြောင်းလဲပြီး Product ကို ထင်းခနဲဖြစ်စေသော Dolly Zoom',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Attention-Grabbing Hook Video များ၊ Tech Gadget၊ ဖိနပ်နှင့် Bold Launch များ',
    bestForLabelEn: 'Scroll-Stopping Hooks, Tech Gadgets, Sneakers & Bold Launches',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a captivating cinematic commercial using the exact reference image with a smooth subtle Hitchcock-style dolly zoom effect that shifts background perspective dynamically while locking razor-sharp focus on the product in a ${atmosphereCue}, preserving its original design, logo, colors, and packaging unchanged.`,
  },
  {
    id: 'whip_pan_reveal',
    number: 65,
    name: 'Whip Pan Reveal',
    descMy: 'ကင်မရာအမြန်လှည့်ဖြတ်ပြီး Product ကို ရုတ်တရက်ပြသသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'TikTok Short Hook များ၊ ဖက်ရှင်၊ အဖျော်ယမကာ၊ Makeup နှင့် Trendy Gadget များ',
    bestForLabelEn: 'Fast TikTok Hooks, Fashion, Drinks, Makeup & Trendy Tech',
    buildPrompt: ({ atmosphereCue }) =>
      `Create an energetic TikTok-ready commercial starting with a crisp rapid whip-pan motion that snaps effortlessly into a silky slow-motion hero hold on the exact product from the reference image in a ${atmosphereCue}, keeping its original shape, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'rack_focus_clarity',
    number: 66,
    name: 'Rack Focus Clarity',
    descMy: 'ဝါးနေရာမှ Product ပေါ်သို့ ကြည်လင်ပြတ်သားစွာ Focus ဖြတ်ပြခြင်း',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ ဖြည့်စွက်အာဟာရ၊ နာရီနှင့် Clean Aesthetic Product များ',
    bestForLabelEn: 'Skincare, Perfume, Supplements, Watches & Aesthetic Goods',
    buildPrompt: ({ atmosphereCue }) =>
      `Film a refined commercial shot that begins in dreamy shallow bokeh blur and smoothly pulls rack focus into crystal-clear sharpness on the exact product in the reference image inside a ${atmosphereCue}, preserving its original design, typography, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'anamorphic_lens_flare',
    number: 67,
    name: 'Anamorphic Lens Flare',
    descMy: 'ရုပ်ရှင်ဆန်သော Anamorphic အလင်းတန်းဖြတ်ပြေးသည့်ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Flagship Electronics၊ မျက်မှန်၊ နာရီ၊ ရေမွှေးနှင့် Blockbuster Look Product များ',
    bestForLabelEn: 'Flagship Tech, Eyewear, Watches, Perfume & Cinema Ads',
    buildPrompt: () =>
      `Showcase the exact product from the reference image in widescreen movie lighting as a sleek horizontal anamorphic blue-gold lens flare glides smoothly across the dark cinematic studio, with a slow camera dolly-in preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'parallax_depth_drift',
    number: 68,
    name: 'Parallax Depth Drift',
    descMy: 'အလွှာလိုက် နောက်ခံရွေ့လျားမှုဖြင့် 3D အနက်ပေါ်လွင်စေသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['home', 'beauty', 'gadget', 'fashion'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'အိမ်သုံးပစ္စည်း၊ Skincare၊ Gadget နှင့် 3D Depth ပေါ်လွင်စေချင်သော Product များ',
    bestForLabelEn: 'Home Goods, Skincare, Gadgets & Layered 3D Showcase Ads',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a polished dimensional commercial featuring the exact product in the reference image with layered foreground and background studio elements gliding at gentle parallax speeds in a ${atmosphereCue}, keeping the hero product crisp and its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'silhouette_to_spotlight',
    number: 69,
    name: 'Silhouette to Spotlight',
    descMy: 'အမှောင်အရိပ်မှ မီးအလင်းပွင့်ပြီး Product ပေါ်လာသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Product Launch အသစ်များ၊ ဖုန်း/နားကြပ်၊ ရေမွှေးနှင့် Premium ဖက်ရှင်များ',
    bestForLabelEn: 'New Launches, Electronics, Luxury Perfume & Signature Fashion',
    buildPrompt: () =>
      `Begin with a mysterious backlit silhouette of the exact product from the reference image in a dark studio before soft sculpted spotlights bloom smoothly forward to illuminate every detail, with a steady cinematic push-in preserving the original product design, logo, colors, and packaging accurately.`,
  },
  {
    id: 'pendulum_arc_swing',
    number: 70,
    name: 'Pendulum Arc Swing',
    descMy: 'ကင်မရာ ချိန်သီးကဲ့သို့ ညင်သာစွာ လွှဲရိုက်ကူးသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာ၊ အိတ်၊ Skincare နှင့် Smooth Aesthetic Video များ',
    bestForLabelEn: 'Perfume, Jewelry, Bags, Skincare & Smooth Aesthetic Clips',
    buildPrompt: ({ atmosphereCue }) =>
      `Film the exact product in the reference image with a hypnotic slow pendulum-like camera arc gliding gracefully from left to right inside a ${atmosphereCue}, letting soft studio highlights shimmer across the frame while keeping the original product shape, logo, colors, and packaging completely unchanged.`,
  },

  // 71-80: Tech & Neon
  {
    id: 'laser_scan_blueprint',
    number: 71,
    name: 'Laser Scan Blueprint',
    descMy: 'လေဆာတန်းဖြင့် Product ကို စကင်န်ဖတ်ပြသသော နည်းပညာပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Smart Gadget၊ ဖုန်းအပိုပစ္စည်း၊ Beauty Device နှင့် High-Tech စက်ပစ္စည်းများ',
    bestForLabelEn: 'Smart Gadgets, Beauty Devices, Appliances & Precision Tech',
    buildPrompt: () =>
      `Showcase the exact product from the reference image inside a sleek dark tech studio as a clean glowing cyan laser beam sweeps gently from top to bottom tracing faint futuristic blueprint lines around it, with smooth camera motion keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'cyberpunk_rain_neon',
    number: 72,
    name: 'Cyberpunk Rain Neon',
    descMy: 'မိုးရေစက်နှင့် Cyberpunk Neon မြို့ပြအလင်းရောင်ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Gaming ပစ္စည်း၊ နားကြပ်၊ Streetwear ဖိနပ်/အကျီနှင့် Energy Drink များ',
    bestForLabelEn: 'Gaming Gear, Audio, Streetwear & Night Energy Drinks',
    buildPrompt: () =>
      `Present the exact product in the reference image on a glossy wet dark surface reflecting vibrant magenta and electric blue cyberpunk city neon lights through misty night rain bokeh, with a slow cinematic camera push-in keeping the product clean, sharp, and completely unchanged in design, logo, and colors.`,
  },
  {
    id: 'circuit_board_pulse',
    number: 73,
    name: 'Circuit Board Pulse',
    descMy: 'အီလက်ထရောနစ် Circuit အလင်းလှိုင်းများ စီးဆင်းနေသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'home'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Power Bank၊ Charger၊ Router၊ Smart Watch နှင့် အီလက်ထရောနစ်ပစ္စည်းများ',
    bestForLabelEn: 'Power Banks, Chargers, Smartwatches & Electronic Devices',
    buildPrompt: () =>
      `Display the exact product from the reference image resting over a sleek dark glass tech surface as luminous golden and electric-blue circuit lines pulse smoothly outward beneath it, using a precise cinematic camera glide that preserves the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'electric_lightning_arc',
    number: 74,
    name: 'Electric Lightning Arc',
    descMy: 'လျှပ်စီးအလင်းတန်းများ Product ပတ်လည်တွင် ဖြတ်ပြေးနေသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Fast Charger/Power Bank၊ Gaming Gear၊ Energy Drink နှင့် Sport ဖိနပ်များ',
    bestForLabelEn: 'Fast Chargers, Gaming Gear, Energy Drinks & Sport Sneakers',
    buildPrompt: () =>
      `Create a high-voltage slow-motion commercial where crackling blue-white electric lightning arcs dance dynamically behind the exact product in the reference image in a dark dramatic studio, with an intense smooth camera push-in keeping the product completely intact, sharp, and unchanged.`,
  },
  {
    id: 'glitch_matrix_reveal',
    number: 75,
    name: 'Glitch Matrix Reveal',
    descMy: 'Digital Glitch Effects မှ Product ပြတ်သားစွာ ပေါ်လာသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Gaming Accessory၊ Streetwear Drop၊ Tech Gadget နှင့် Gen-Z Viral Product များ',
    bestForLabelEn: 'Gaming Accessories, Streetwear Drops & Gen-Z Tech Campaigns',
    buildPrompt: () =>
      `Reveal the exact product from the reference image materializing cleanly out of brief sleek digital glitch ripples and crisp scanline flashes against a modern dark studio, settling rapidly into razor-sharp focus that preserves the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'hud_data_orbit',
    number: 76,
    name: 'HUD Data Orbit',
    descMy: 'အနာဂတ် HUD အလင်းကွင်းများ Product ပတ်လည် လှည့်ပတ်နေသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Smart Watch၊ Fitness Tracker၊ Beauty Tech နှင့် Smart Home စက်ပစ္စည်းများ',
    bestForLabelEn: 'Smartwatches, Fitness Trackers, Beauty Tech & Smart Home Gear',
    buildPrompt: () =>
      `Showcase the exact product in the reference image surrounded by clean rotating translucent HUD telemetry rings and subtle glowing interface arcs in a modern dark studio, with a smooth orbital camera move preserving the original product design, logo, colors, and packaging with total accuracy.`,
  },
  {
    id: 'vaporwave_sunset_grid',
    number: 77,
    name: 'Vaporwave Sunset Grid',
    descMy: 'Retro 80s Neon Grid နှင့် ခရမ်းရောင်နေဝင်ချိန်ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['fashion', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Retro မျက်မှန်/ဖက်ရှင်၊ Audio/Headphone၊ Trendy Drink နှင့် Creative Youth Brand များ',
    bestForLabelEn: 'Retro Eyewear, Headphones, Trendy Drinks & Youth Brands',
    buildPrompt: () =>
      `Present the exact product from the reference image hovering over a sleek glowing 80s neon perspective grid with a warm magenta-violet retro sunset horizon behind it, using a smooth nostalgic camera glide while keeping the original product appearance, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'chrome_tunnel_warp',
    number: 78,
    name: 'Chrome Tunnel Warp',
    descMy: 'သတ္တုအလင်းလိုဏ်ခေါင်းအတွင်း အရှိန်ဖြင့် ပေါ်ထွက်လာသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'High-Speed Tech၊ ဖိနပ်/နာရီ၊ Modern ရေမွှေးနှင့် Futuristic Launch များ',
    bestForLabelEn: 'High-Speed Tech, Sneakers, Watches & Futuristic Launches',
    buildPrompt: () =>
      `Create a sleek futuristic commercial featuring the exact product in the reference image framed at the center of a glossy reflective chrome light tunnel streaming smoothly forward in perspective, while keeping the hero product completely steady, crisp, and unchanged in design, logo, and colors.`,
  },
  {
    id: 'soundwave_visualizer',
    number: 79,
    name: 'Soundwave Visualizer',
    descMy: 'ဂီတအသံလှိုင်းများ Product နောက်ခံတွင် ခုန်ပေါက်လှုပ်ရှားနေသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Bluetooth Speaker၊ Earbuds၊ Headphone၊ Microphone နှင့် Music Gadget များ',
    bestForLabelEn: 'Speakers, Earbuds, Headphones, Microphones & Audio Gear',
    buildPrompt: () =>
      `Showcase the exact product from the reference image centered in a dark acoustic studio as luminous smooth equalizer soundwaves ripple rhythmically outward behind it, with an energetic yet controlled camera push-in preserving the original product shape, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'quantum_energy_core',
    number: 80,
    name: 'Quantum Energy Core',
    descMy: 'စွမ်းအင်အလင်းစက်ဝိုင်းများ တောက်ပစွာ လှည့်ပတ်နေသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'Performance Supplement၊ High-Tech Gadget၊ Active Skincare နှင့် Innovation Product များ',
    bestForLabelEn: 'Performance Supplements, High-Tech Gear & Innovation Launches',
    buildPrompt: () =>
      `Present the exact product in the reference image floating inside concentric glowing rings of serene blue-violet quantum energy rotating smoothly in a deep dark studio, with a refined cinematic camera orbit preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 81-90: Art & Texture + High-Impact Reveals
  {
    id: 'creamy_swirl_wave',
    number: 81,
    name: 'Creamy Swirl Wave',
    descMy: 'နို့နှစ်ရောင် Cream လှိုင်းများ ညင်သာစွာ ရစ်ပတ်လှုပ်ရှားနေသောပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Lotion/Cream၊ Sunscreen၊ နို့/ကော်ဖီဖျော်ရည်၊ Body Butter နှင့် Skincare များ',
    bestForLabelEn: 'Lotions, Creams, Sunscreens, Milk Drinks & Soft Skincare',
    buildPrompt: () =>
      `Create a lush beauty commercial where smooth glossy ribbons of velvety cream swirl gracefully in slow motion around the exact product from the reference image in soft bright studio lighting, keeping the product clean, sharp, and completely unchanged in design, logo, colors, and packaging.`,
  },
  {
    id: 'honey_gold_drip',
    number: 82,
    name: 'Honey Gold Drip',
    descMy: 'ပျားရည်ရွှေရောင် အစက်အပျောက်များ နှေးကွေးစွာ စီးဆင်းနေသောပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Hair Oil/Serum၊ Honey/Collagen Skincare၊ Lip Oil နှင့် သဘာဝအစားအသောက်များ',
    bestForLabelEn: 'Hair Oils, Serums, Lip Oils, Honey & Golden Botanical Goods',
    buildPrompt: () =>
      `Showcase the exact product in the reference image framed by warm translucent amber-gold honey droplets and silky golden liquid ribbons drifting gracefully in slow motion behind it under sunlit studio glow, keeping the product completely clean and its original design, logo, and packaging unchanged.`,
  },
  {
    id: 'watercolor_bloom',
    number: 83,
    name: 'Watercolor Bloom',
    descMy: 'ရေဆေးရောင်စုံများ စက္ကူပေါ်ပျံ့နှံ့သကဲ့သို့ နူးညံ့သောပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'pet_care'],
    bestForLabelMy: 'Blush/Tint Makeup၊ Floral ရေမွှေး၊ Stationery၊ ဖက်ရှင်နှင့် Pastel Product များ',
    bestForLabelEn: 'Blush/Tints, Floral Perfumes, Stationery & Pastel Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image against a bright fine-art backdrop as soft pastel watercolor washes bloom organically outward in gentle slow motion, with a graceful camera push-in preserving the original product design, logo, colors, and packaging accurately.`,
  },
  {
    id: 'glass_cube_fracture',
    number: 84,
    name: 'Glass Cube Fracture',
    descMy: 'ဖန်တုံးအကြည်ထဲမှ အလင်းပြန်ကွဲထွက်ပြီး Product ပေါ်လာသောပုံစံ',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'gadget', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'ရေမွှေး၊ နာရီ၊ Flagship ဖုန်း၊ Serum ပုလင်းနှင့် Premium Launch များ',
    bestForLabelEn: 'Perfume, Watches, Smartphones, Serums & Luxury Launches',
    buildPrompt: () =>
      `Reveal the exact product in the reference image as a minimalist transparent glass cube surrounding it fractures cleanly into slow-motion geometric panes that drift smoothly away in crisp studio light, leaving the original product completely untouched, sharp, and unchanged.`,
  },
  {
    id: 'confetti_celebration',
    number: 85,
    name: 'Confetti Celebration',
    descMy: 'ရောင်စုံ Confetti များ ဖြာထွက်ကျဆင်းသော ပွဲတော်ဆန်သည့်ပုံစံ',
    styleCategory: 'impact_reveal',
    bestForCategories: ['fashion', 'beauty', 'home', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Promotion/Sale Campaign၊ Gift Box၊ Birthday/Festival ပစ္စည်းနှင့် Party Item များ',
    bestForLabelEn: 'Sale Campaigns, Gift Boxes, Party Goods & Festive Drops',
    buildPrompt: () =>
      `Create a joyful commercial reveal featuring the exact product from the reference image at center frame as shimmering metallic confetti and pastel paper ribbons shower gracefully down in bright festive slow motion, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'ribbon_vortex_reveal',
    number: 86,
    name: 'Ribbon Vortex Reveal',
    descMy: 'ရောင်စုံဖဲကြိုးလေဝဲများ လှည့်ပတ်ပြီး Product ပေါ်ထွက်လာသောပုံစံ',
    styleCategory: 'impact_reveal',
    bestForCategories: ['fashion', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'ဖက်ရှင်၊ Haircare၊ အလှကုန်၊ Gift Set နှင့် Dynamic Reveal Campaign များ',
    bestForLabelEn: 'Fashion, Haircare, Cosmetics, Gift Sets & Dynamic Reveals',
    buildPrompt: () =>
      `Unveil the exact product in the reference image as sleek glossy ribbons spin upward in a graceful swirling vortex and part smoothly to spotlight the product at center stage, with fluid cinematic camera movement preserving its original design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'stardust_wave_sweep',
    number: 87,
    name: 'Stardust Wave Sweep',
    descMy: 'ကြယ်မှုန်အလင်းလှိုင်း ဖြတ်သန်းပြီး Product တောက်ပပေါ်လာသောပုံစံ',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Glow/Whitening Skincare၊ ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် Night Care Product များ',
    bestForLabelEn: 'Glow Skincare, Perfume, Jewelry & Radiance Campaigns',
    buildPrompt: () =>
      `Create an enchanting reveal where a sweeping luminous wave of fine silver-gold stardust glides smoothly across a sleek dark studio to unveil the exact product from the reference image in radiant crisp light, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'paint_splash_pop',
    number: 88,
    name: 'Paint Splash Pop',
    descMy: 'ရောင်စုံဆေးစက်များ Pop Art ဆန်စွာ လွင့်စင်ပေါက်ကွဲနေသောပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Makeup/Nail Polish၊ ဖိနပ်/Streetwear၊ Phone Case နှင့် Colorful Brand များ',
    bestForLabelEn: 'Makeup, Sneakers, Phone Cases & Bold Colorful Brands',
    buildPrompt: () =>
      `Create a bold pop-art commercial where glossy splashes of vibrant liquid paint leap dramatically in crisp slow motion behind the exact product in the reference image against a clean studio backdrop, while keeping the product completely spotless, sharp, and unchanged in design, logo, and colors.`,
  },
  {
    id: 'abstract_kinetic_spheres',
    number: 89,
    name: 'Abstract Kinetic Spheres',
    descMy: 'တောက်ပသော 3D ဘောလုံးငယ်များ ညီညာစွာ လှုပ်ရှားဝန်းရံနေသောပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Modern Skincare၊ Tech Gadget၊ ဖြည့်စွက်အာဟာရနှင့် Clean 3D Motion Ad များ',
    bestForLabelEn: 'Modern Skincare, Tech Gadgets, Supplements & 3D Motion Ads',
    buildPrompt: ({ atmosphereCue }) =>
      `Showcase the exact product from the reference image surrounded by smooth matte and glossy 3D kinetic spheres floating in rhythmic balanced motion inside a ${atmosphereCue}, with a silky camera glide keeping the original product shape, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'frosted_glass_unveil',
    number: 90,
    name: 'Frosted Glass Unveil',
    descMy: 'မှန်နှင်းခဲကာ ပွင့်လင်းသွားပြီး Product ထင်ရှားပေါ်လာသောပုံစံ',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Minimalist Skincare၊ ရေမွှေး၊ Modern Gadget နှင့် Premium Clean Reveal များ',
    bestForLabelEn: 'Minimalist Skincare, Perfume, Modern Tech & Clean Reveals',
    buildPrompt: () =>
      `Create a refined modern reveal where a translucent fluted frosted-glass panel glides smoothly aside to unveil the exact product in the reference image standing crisp and luminous in soft daylight studio lighting, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },

  // 91-100: Lifestyle Worlds & Magic Fantasy
  {
    id: 'cozy_cafe_morning',
    number: 91,
    name: 'Cozy Cafe Morning',
    descMy: 'ကော်ဖီဆိုင် မနက်ခင်းနေရောင်နွေးနွေးဖြင့် Lifestyle ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'wellness', 'fashion'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ Tumbler ခွက်၊ Snack၊ အိတ်/နာရီနှင့် Everyday Lifestyle များ',
    bestForLabelEn: 'Coffee/Tea, Tumblers, Snacks, Everyday Bags & Lifestyle Items',
    buildPrompt: () =>
      `Place the exact product from the reference image naturally on a warm oak cafe table bathed in soft morning window sunlight with creamy café bokeh in the background, using a gentle inviting camera push-in while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'spa_stone_sanctuary',
    number: 92,
    name: 'Spa Stone Sanctuary',
    descMy: 'ရေပူစမ်းကျောက်တုံးနှင့် ငြိမ်းချမ်းသော Spa ဝန်းကျင်ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Body Wash/Scrub၊ Essential Oil၊ Aroma Diffuser၊ Face Mask နှင့် Spa Care များ',
    bestForLabelEn: 'Body Care, Essential Oils, Diffusers, Masks & Spa Wellness',
    buildPrompt: () =>
      `Present the exact product in the reference image resting peacefully beside smooth dark spa stones and gentle shimmering water ripples in warm serene sanctuary light, with a slow tranquil camera glide preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'sunlit_vanity_table',
    number: 93,
    name: 'Sunlit Vanity Table',
    descMy: 'နေရောင်ကျနေသော အလှပြင်စားပွဲပေါ်တွင် သဘာဝကျကျ ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'နေ့စဉ်သုံး Skincare၊ နှုတ်ခမ်းနီ/Makeup၊ ရေမွှေး၊ ဆံပင်အလှကုန်နှင့် လက်ဝတ်ရတနာများ',
    bestForLabelEn: 'Daily Skincare, Makeup, Perfume, Haircare & Jewelry',
    buildPrompt: () =>
      `Showcase the exact product from the reference image arranged naturally on a clean bright sunlit vanity table with soft mirror reflections and delicate daylight shadows, using a smooth close-up camera drift that keeps the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'modern_kitchen_counter',
    number: 94,
    name: 'Modern Kitchen Counter',
    descMy: 'သန့်ရှင်းသပ်ရပ်သော ခေတ်မီမီးဖိုချောင်ကောင်တာပေါ်တွင် ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'wellness'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'မီးဖိုချောင်စက်ပစ္စည်း၊ အိုးခွက်/ဓာတ်ဘူး၊ အစားအသောက်နှင့် ကျန်းမာရေးဖျော်ရည်များ',
    bestForLabelEn: 'Kitchen Appliances, Cookware, Food & Health Drinks',
    buildPrompt: () =>
      `Display the exact product in the reference image on a spotless modern quartz kitchen counter illuminated by crisp natural morning light with a softly blurred contemporary kitchen behind it, using a smooth lifestyle camera pan preserving the original product design, logo, colors, and packaging accurately.`,
  },
  {
    id: 'penthouse_night_skyline',
    number: 95,
    name: 'Penthouse Night Skyline',
    descMy: 'မြို့ပြညမီးရောင် Penthouse နောက်ခံဖြင့် ခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['fashion', 'gadget', 'beauty'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Evening ရေမွှေး၊ နာရီ၊ Flagship ဖုန်း/Laptop နှင့် Executive Luxury Product များ',
    bestForLabelEn: 'Evening Perfume, Watches, Flagship Devices & Executive Goods',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a sleek dark glass ledge overlooking glittering out-of-focus city skyline night lights through tall penthouse windows, with a smooth sophisticated camera push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'beach_sand_escape',
    number: 96,
    name: 'Beach Sand Escape',
    descMy: 'ပင်လယ်ကမ်းခြေ သဲသောင်ပြင်နှင့် နွေရာသီအလင်းရောင်ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Sunscreen SPF၊ မျက်မှန်၊ Summer ဖိနပ်/အိတ်၊ အအေးဖျော်ရည်နှင့် Vacation Item များ',
    bestForLabelEn: 'SPF Sunscreen, Sunglasses, Beachwear & Vacation Essentials',
    buildPrompt: () =>
      `Present the exact product in the reference image nestled gently on clean sunlit white beach sand with soft turquoise ocean shimmer sparkling in the distant background, using a smooth breezy camera glide while keeping the original product clean, intact, and completely unchanged.`,
  },
  {
    id: 'floating_cloud_island',
    number: 97,
    name: 'Floating Cloud Island',
    descMy: 'တိမ်တိုက်ကျွန်းပေါ်တွင် Product လွင့်မျောနေသော စိတ်ကူးယဉ်ပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'ပေါ့ပါးနူးညံ့သော Skincare၊ ခေါင်းအုံး/အိပ်ရာခင်း၊ ဖိနပ်ပေါ့ပေါ့နှင့် Sleep Wellness များ',
    bestForLabelEn: 'Lightweight Skincare, Bedding, Cloud-Soft Shoes & Sleep Care',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting weightlessly atop a glowing sunlit fluffy white cloud floating high in a serene pastel sky, with a dreamy slow camera orbit keeping the original product shape, design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'enchanted_firefly_glow',
    number: 98,
    name: 'Enchanted Firefly Glow',
    descMy: 'ပိုးစုန်းကြူးအလင်းလေးများ ဝဲပျံနေသော မှော်ဆန်ညမြင်ကွင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'Night Serum၊ Aroma Diffuser၊ ရေမွှေး၊ Herbal Sleep Care နှင့် Magical Gift များ',
    bestForLabelEn: 'Night Serums, Diffusers, Perfume & Enchanted Night Campaigns',
    buildPrompt: () =>
      `Present the exact product in the reference image in a twilight botanical garden as dozens of warm golden fireflies drift softly around it leaving delicate twinkling trails in the evening air, with a gentle cinematic push-in preserving the original product design, logo, colors, and packaging untouched.`,
  },
  {
    id: 'aurora_borealis_sky',
    number: 99,
    name: 'Aurora Borealis Sky',
    descMy: 'မြောက်ဝင်ရိုးစွန်း Aurora ရောင်စုံကောင်းကင်အောက် ပြသခြင်း',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'gadget', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Cooling/Arctic Skincare၊ Premium Gadget၊ ရေမွှေးနှင့် Wonder-Filled Hero Video များ',
    bestForLabelEn: 'Arctic Skincare, Premium Tech, Perfume & Dramatic Wonder Ads',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a mirror-like dark icy surface as luminous ribbons of emerald and violet aurora borealis dance smoothly across the starry night sky above, with a majestic slow camera glide keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'crystal_cave_radiance',
    number: 100,
    name: 'Crystal Cave Radiance',
    descMy: 'တောက်ပသော Crystal ဂူအတွင်း အလင်းဖြာထွက်နေသော မှော်ဆန်ပုံစံ',
    styleCategory: 'magic_fantasy',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'လက်ဝတ်ရတနာ၊ ရေမွှေး၊ Mineral/Crystal Skincare နှင့် Luxury Fantasy Campaign များ',
    bestForLabelEn: 'Jewelry, Perfume, Mineral Skincare & Fantasy Luxury Ads',
    buildPrompt: () =>
      `Present the exact product in the reference image illuminated at the heart of a breathtaking glowing crystal cavern where soft prismatic light beams radiate gently from surrounding amethyst and quartz formations, with a slow cinematic camera push-in preserving the original product design, logo, colors, and packaging perfectly.`,
  },
];
