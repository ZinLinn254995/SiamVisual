import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type NatureTopupPromptStyleId =
  | 'nat_waterfall_mist_cliff'
  | 'nat_glacial_ice_arch'
  | 'nat_bioluminescent_shore'
  | 'nat_monsoon_silver_rain'
  | 'nat_lotus_pond_ripples'
  | 'nat_mountain_spring_brook'
  | 'nat_tidepool_coral_glint'
  | 'nat_frozen_lake_fractures'
  | 'nat_steam_geyser_hot_spring'
  | 'nat_lavender_provence_breeze'
  | 'nat_bamboo_grove_sunlight'
  | 'nat_fern_rainforest_canopy'
  | 'nat_sunflower_golden_meadow'
  | 'nat_dandelion_seed_drift'
  | 'nat_orchid_glasshouse_dew'
  | 'nat_citrus_orchard_sunbeam'
  | 'nat_wildflower_spring_hill'
  | 'nat_tea_terrace_morning_fog'
  | 'nat_red_canyon_sun_shaft'
  | 'nat_sahara_gold_dune_ridge'
  | 'nat_black_sand_basalt_coast'
  | 'nat_salt_flat_sky_mirror'
  | 'nat_mossy_river_boulders'
  | 'nat_terracotta_cliff_sunset'
  | 'nat_obsidian_slate_rain'
  | 'nat_limestone_karst_horizon'
  | 'nat_thunderstorm_horizon_flash'
  | 'nat_alpine_summit_cloud_sea'
  | 'nat_desert_starlight_milkyway'
  | 'nat_rainbow_after_shower'
  | 'nat_campfire_ember_twilight'
  | 'nat_frost_pine_winter_dawn'
  | 'nat_cotton_cloud_blue_sky'
  | 'nat_solar_flare_horizon_rise';

export interface NatureTopupReadyMadePromptStyle {
  id: NatureTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'nature_elements';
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
  'wellness_supplement',
  'beverage_food',
  'fragrance_jewelry',
  'home_kitchen',
  'fashion_apparel',
  'electronics_gadget',
  'pet_care',
  'general',
];

export const NATURE_TOPUP_READY_MADE_PROMPT_STYLES: NatureTopupReadyMadePromptStyle[] = [
  // 496-504: Water, Rain, Glaciers & Coastal Force
  {
    id: 'nat_waterfall_mist_cliff',
    number: 496,
    name: 'Emerald Waterfall Mist',
    descMy: 'စိမ်းလန်းသော တောတောင်ရေတံခွန်နှင့် ရေမှုန်မြူခိုးများကြား လတ်ဆတ်စွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'fragrance_jewelry'],
    bestForLabelMy: 'Hydrating Skincare၊ Fresh ရေမွှေး၊ သောက်ရေ/ဖျော်ရည်နှင့် Waterproof Tech',
    bestForLabelEn: 'Hydrating Skincare, Fresh Perfume, Drinks & Waterproof Gear',
    buildPrompt: () =>
      `Present the exact product from the reference image standing dry on a smooth mossy cliff ledge while a lush sunlit jungle waterfall cascades dramatically in soft blurred mist behind it, with a slow cinematic camera push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_glacial_ice_arch',
    number: 497,
    name: 'Blue Glacier Ice Arch',
    descMy: 'အပြာနုရောင် ရေခဲတောင်လိုဏ်ခေါင်းနှင့် ကြည်လင်အေးမြသော အလင်းတန်းပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Cooling Skincare၊ Iced Drink၊ Tumbler နှင့် Arctic-Fresh Product များ',
    bestForLabelEn: 'Cooling Skincare, Iced Drinks, Tumblers & Crisp Tech',
    buildPrompt: () =>
      `Showcase the exact product in the reference image perched on a crystalline pale-blue glacier shelf framed by translucent sculpted ice arches glowing with crisp polar sunlight, with a serene slow camera glide keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_bioluminescent_shore',
    number: 498,
    name: 'Bioluminescent Night Tide',
    descMy: 'ညဘက် ပင်လယ်ကမ်းခြေ အပြာရောင်တောက်ပနေသော Bioluminescent လှိုင်းလေးများပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'Night Serum၊ Marine Skincare၊ ရေမွှေးနှင့် Glowing Tech Product များ',
    bestForLabelEn: 'Night Serums, Marine Skincare, Perfume & Glowing Tech',
    buildPrompt: () =>
      `Display the exact product from the reference image on smooth dark coastal stone at midnight as gentle ocean tide ripples shimmer with luminous electric-blue bioluminescent glow in the shallow water around the stone, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_monsoon_silver_rain',
    number: 499,
    name: 'Tropical Monsoon Downpour',
    descMy: 'အပူပိုင်းမိုးစက်လေးများ Slow-Motion ကျဆင်းနေသော လတ်ဆတ်ထင်ရှားသည့် မိုးရာသီပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Waterproof Gadget၊ ထီး/မိုးကာ၊ Sport ဖိနပ်နှင့် Fresh Grooming',
    bestForLabelEn: 'Waterproof Tech, Rainwear, Outdoor Gear & Fresh Grooming',
    buildPrompt: () =>
      `Capture a dramatic high-speed slow-motion commercial where silver backlit rain streaks fall cleanly around the exact product from the reference image resting on dark wet slate stone, keeping the hero product crisp, bold, and completely unchanged in design, colors, and logos.`,
  },
  {
    id: 'nat_lotus_pond_ripples',
    number: 500,
    name: 'Sunlit Lotus Pond Ripples',
    descMy: 'ကြာပန်းနှင့် ကြာရွက်စိမ်းများကြား နေရောင်ခြည်ရေလှိုင်းလေးများဖြင့် ငြိမ်းချမ်းစွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Botanical/Asian Skincare၊ Herbal Tea၊ Spa Oil နှင့် Floral Perfume',
    bestForLabelEn: 'Botanical Skincare, Herbal Tea, Spa Oils & Floral Scents',
    buildPrompt: () =>
      `Present the exact product in the reference image standing gracefully on a dry smooth stepping stone amidst a tranquil sunlit lotus pond with soft pink lotus blossoms and gentle expanding water ripples, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_mountain_spring_brook',
    number: 501,
    name: 'Alpine Crystal Brook',
    descMy: 'တောင်ပေါ်စမ်းချောင်းရေကြည်လေး စီးဆင်းနေသော သဘာဝသန့်စင်မှုပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['wellness', 'beauty', 'home', 'pet'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'သောက်ရေ/အဖျော်၊ Pure Skincare၊ ဖြည့်စွက်အာဟာရနှင့် Organic Pet Care',
    bestForLabelEn: 'Pure Drinks, Natural Skincare, Supplements & Organic Care',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting cleanly on a sunlit river rock while sparkling crystal-clear alpine spring water rushes smoothly over smooth pebbles around the base in bright mountain sunlight, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_tidepool_coral_glint',
    number: 502,
    name: 'Clear Coastal Tidepool',
    descMy: 'ပင်လယ်ကမ်းစပ် ရေကြည်အိုင်လေးနှင့် နေရောင်ခြည်အလင်းပြန်မှု နွေရာသီပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Sunscreen၊ Marine Collagen၊ Summer မျက်မှန်/ဖက်ရှင်နှင့် Fresh Scent',
    bestForLabelEn: 'Sunscreen, Marine Beauty, Summer Accessories & Fresh Scents',
    buildPrompt: () =>
      `Display the exact product from the reference image poised on a smooth sunlit limestone shelf overlooking a shimmering turquoise coastal tidepool sparkling with dappled ocean caustics and soft sea breeze light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_frozen_lake_fractures',
    number: 503,
    name: 'Frozen Crystal Lake Bed',
    descMy: 'အေးခဲနေသော ရေကန်ရေခဲပြင်ကြည်လင်လေးပေါ် နေရောင်ခြည်ဖြင့် ခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Flagship Tech၊ ရေမွှေး၊ Cooling Gel နှင့် Winter Luxury Product',
    bestForLabelEn: 'Flagship Tech, Perfume, Cooling Care & Winter Launches',
    buildPrompt: () =>
      `Present the exact product in the reference image standing boldly on a vast glass-clear frozen alpine lake textured with luminous white frost fractures beneath crisp sunrise mountain reflections, with a slow gliding camera keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_steam_geyser_hot_spring',
    number: 504,
    name: 'Geothermal Hot Spring Steam',
    descMy: 'သဘာဝရေပူစမ်းမှ ရေနွေးငွေ့လေးများ ဝဲတက်နေသော နွေးထွေးငြိမ်းချမ်းသည့်ပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Mineral Skincare၊ Bath & Spa၊ Herbal Tea နှင့် Thermal Care များ',
    bestForLabelEn: 'Mineral Skincare, Spa Bath, Herbal Tea & Thermal Wellness',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a smooth volcanic ledge beside milky-blue mineral hot-spring waters as delicate sunlit ribbons of warm natural steam drift softly across the serene Nordic background, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 505-513: Botanical Gardens, Wildflowers & Lush Flora
  {
    id: 'nat_lavender_provence_breeze',
    number: 505,
    name: 'Lavender Field Breeze',
    descMy: 'ခရမ်းရောင် Lavender ပန်းခင်းကြီးထဲ လေပြည်နုနုတိုက်ခတ်နေသော မွှေးပျံ့သည့်ပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Lavender/Sleep Care၊ ရေမွှေး၊ Essential Oil နှင့် Botanical Skincare',
    bestForLabelEn: 'Sleep Care, Floral Perfumes, Essential Oils & Botanicals',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a sunlit rustic stone table overlooking endless rows of blooming violet Provence lavender swaying softly in a warm golden-hour breeze, with a gentle camera push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_bamboo_grove_sunlight',
    number: 506,
    name: 'Tall Bamboo Grove Rays',
    descMy: 'စိမ်းစိုမြင့်မားသော ဝါးတောထဲ နေရောင်ခြည်တန်းများ ဖြာကျနေသော အေးချမ်းသည့်ပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Eco-Friendly ပစ္စည်း၊ Green Skincare၊ Matcha/Tea နှင့် Zen Homeware',
    bestForLabelEn: 'Eco Goods, Green Skincare, Matcha/Tea & Zen Homeware',
    buildPrompt: () =>
      `Display the exact product in the reference image on a smooth natural stone bench inside a towering emerald Kyoto bamboo grove pierced by shimmering morning sunbeams and gently rustling green leaves, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_fern_rainforest_canopy',
    number: 507,
    name: 'Rainforest Fern Canopy',
    descMy: 'အပူပိုင်းမိုးသစ်တော ဖန်ရွက်စိမ်းများကြား စိုစွတ်လတ်ဆတ်သော သဘာဝပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'pet_care', 'fragrance_jewelry'],
    bestForLabelMy: 'Organic Skincare၊ Plant-Based အားဆေး၊ Natural Pet Care နှင့် Fresh Scent',
    bestForLabelEn: 'Organic Skincare, Plant Supplements, Pet Care & Green Scents',
    buildPrompt: () =>
      `Showcase the exact product from the reference image framed by lush glistening emerald rainforest fern fronds and dappled jungle canopy sunlight shifting softly in humid morning air, with a calm slow camera glide preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_sunflower_golden_meadow',
    number: 508,
    name: 'Sunlit Sunflower Meadow',
    descMy: 'နေကြာပန်းခင်းကြီးထဲ တောက်ပနွေးထွေးသော နွေနေရောင်ခြည်ဖြင့် လန်းဆန်းစွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'pet'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'Vitamin C/Sunscreen၊ ကျန်းမာရေးသောက်စရာ၊ Summer Fashion နှင့် Pet Care',
    bestForLabelEn: 'Vitamin C Skincare, Sunscreen, Drinks & Sunny Lifestyle',
    buildPrompt: () =>
      `Present the exact product from the reference image on a warm weathered timber plinth surrounded by radiant golden sunflowers swaying gently under a clear bright summer sky, with an uplifting smooth camera drift keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_dandelion_seed_drift',
    number: 509,
    name: 'Floating Dandelion Seeds',
    descMy: 'ပေါ့ပါးဖြူဖွေးတဲ့ Dandelion ပန်းစေ့လေးများ လေထဲဝဲပျံနေသော နူးညံ့သည့်ပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'ပေါ့ပါးသော Skincare/Sunscreen၊ ဖက်ရှင်၊ ရေမွှေးနှင့် Sensitive Care',
    bestForLabelEn: 'Lightweight Skincare, Airy Fashion, Perfume & Gentle Care',
    buildPrompt: () =>
      `Capture a poetic slow-motion sunlit meadow scene where delicate gossamer white dandelion seeds float gracefully on a warm golden breeze past the exact product from the reference image on a soft stone surface, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_orchid_glasshouse_dew',
    number: 510,
    name: 'Botanical Glasshouse Orchids',
    descMy: 'ဖန်လုံအိမ်ဥယျာဉ်ထဲ သစ်ခွပန်းများနှင့် နံနက်ခင်းအလင်းရောင် ကျက်သရေရှိစွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Floral ရေမွှေး၊ Premium Skincare၊ Home Diffuser နှင့် Botanical Gift',
    bestForLabelEn: 'Floral Perfume, Luxury Skincare, Diffusers & Botanical Gifts',
    buildPrompt: () =>
      `Display the exact product in the reference image on a pale limestone table inside a sunlit Victorian botanical glasshouse surrounded by delicate white phalaenopsis orchids and airy soft-focus tropical leaves, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_citrus_orchard_sunbeam',
    number: 511,
    name: 'Sunlit Citrus Grove Zest',
    descMy: 'သံပရာ/လိမ္မော်ခြံထဲ နေရောင်ခြည်နှင့် လတ်ဆတ်တောက်ပသော Citrus Vibe ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'wellness_supplement', 'fragrance_jewelry'],
    bestForLabelMy: 'Vitamin C Serum၊ Citrus ရေမွှေး၊ အသီးဖျော်ရည်နှင့် Fresh Home Spray',
    bestForLabelEn: 'Vitamin C Skincare, Citrus Perfume, Drinks & Fresh Sprays',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a bright Mediterranean travertine table dappled with sunlit citrus-leaf shadows beside vibrant sun-ripened lemons and oranges in creamy background bokeh, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_wildflower_spring_hill',
    number: 512,
    name: 'Alpine Wildflower Slope',
    descMy: 'တောင်စောင်းတောပန်းခင်းလေးထဲ နွေဦးလေပြည်နဲ့ သဘာဝကျကျ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'pet', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'pet_care', 'fashion_apparel'],
    bestForLabelMy: 'Natural Skincare၊ Herbal Supplement၊ Pet Care နှင့် Spring Fashion',
    bestForLabelEn: 'Natural Skincare, Herbal Wellness, Pet Goods & Spring Style',
    buildPrompt: () =>
      `Present the exact product from the reference image on a sunlit natural granite boulder nestled within a colorful alpine wildflower meadow with soft distant snow-dusted peaks and gentle spring breeze motion, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_tea_terrace_morning_fog',
    number: 513,
    name: 'Misty Highland Tea Terrace',
    descMy: 'တောင်ပေါ်လက်ဖက်ခင်းနှင့် မနက်ခင်းမြူနှင်းများကြား လတ်ဆတ်သန့်စင်စွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['wellness', 'beauty', 'home'],
    bestForProfiles: ['beverage_food', 'wellness_supplement', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'လက်ဖက်ရည်/Matcha၊ Green Tea Skincare၊ ဓာတ်ဘူးနှင့် Organic Wellness',
    bestForLabelEn: 'Tea & Matcha, Green Tea Skincare, Tumblers & Wellness',
    buildPrompt: () =>
      `Showcase the exact product in the reference image on a hand-carved cedar railing overlooking rolling emerald highland tea terraces draped in drifting golden sunrise mist, with a calm sweeping camera push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 514-521: Earth, Stone, Desert & Mineral Majesty
  {
    id: 'nat_red_canyon_sun_shaft',
    number: 514,
    name: 'Red Sandstone Canyon Shaft',
    descMy: 'အနီရောင်ကျောက်တောင်ကြား နေရောင်ခြည်တန်းဖြတ်ကျနေသော ခမ်းနားထည်ဝါသည့်ပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'Warm/Woody ရေမွှေး၊ Outdoor Gadget၊ ဖိနပ်/မျက်မှန်နှင့် Earth-Tone Brand',
    bestForLabelEn: 'Woody Perfumes, Outdoor Tech, Footwear & Earth-Tone Brands',
    buildPrompt: () =>
      `Display the exact product from the reference image standing heroically on a sculpted terracotta sandstone ledge inside a dramatic desert slot canyon illuminated by a glowing golden beam of overhead sunlight, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_sahara_gold_dune_ridge',
    number: 515,
    name: 'Golden Sahara Dune Ridge',
    descMy: 'ရွှေရောင်သဲကန္တာရ သဲလှိုင်းတန်းများပေါ် နေရောင်ခြည်ဖြင့် ခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Oud/Amber ရေမွှေး၊ Sunscreen၊ မျက်မှန်/ဖက်ရှင်နှင့် Premium Outdoor Gear',
    bestForLabelEn: 'Amber Perfume, Sunscreen, Eyewear & Sculptural Luxury',
    buildPrompt: () =>
      `Present the exact product in the reference image poised along the razor-clean crest of a rippling golden desert sand dune with fine sunlit sand grains whispering across the ridge in warm sunset wind, keeping the exact product design, colors, and logos spotless and completely unchanged.`,
  },
  {
    id: 'nat_black_sand_basalt_coast',
    number: 516,
    name: 'Icelandic Black Sand Coast',
    descMy: 'အနက်ရောင်မီးတောင်သဲကမ်းခြေနှင့် ပင်လယ်မြူခိုးများကြား Bold ဖြစ်သောပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Men Grooming/Perfume၊ Rugged Tech Gadget၊ ဖိနပ်နှင့် Minimalist Dark Brand',
    bestForLabelEn: 'Men Grooming, Rugged Tech, Footwear & Bold Minimal Brands',
    buildPrompt: () =>
      `Showcase the exact product from the reference image standing boldly on dark geometric volcanic basalt columns along a misty Icelandic black-sand coastline with white ocean surf rolling softly in the distance, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_salt_flat_sky_mirror',
    number: 517,
    name: 'Endless Salt-Flat Sky Mirror',
    descMy: 'ကောင်းကင်တစ်ခုလုံး ထင်ဟပ်နေသော ဆားလွင်ပြင်မှန်မျက်နှာပြင်ပေါ် စိတ်ကူးယဉ်ဆန်စွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hero Launch၊ Gadget၊ ရေမွှေး၊ Skincare နှင့် Surreal Natural Showcase',
    bestForLabelEn: 'All Products — Mirror-Horizon Salt Flat Hero Showcase',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a vast shallow mirror-like salt flat reflecting pastel pink-and-blue twilight clouds to the infinite horizon, with a slow majestic low camera glide keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_mossy_river_boulders',
    number: 518,
    name: 'Ancient Mossy River Stones',
    descMy: 'စိမ်းစိုနူးညံ့တဲ့ ရေညှိဖုံးကျောက်တုံးကြီးများပေါ် သဘာဝအတိုင်း ငြိမ်သက်စွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'Organic Skincare၊ Herbal Oil၊ Eco Homeware နှင့် Natural Wellness',
    bestForLabelEn: 'Organic Skincare, Herbal Oils, Eco Homeware & Wellness',
    buildPrompt: () =>
      `Display the exact product in the reference image nestled naturally upon velvety emerald moss covering smooth ancient forest boulders bathed in soft diffused woodland daylight, with a quiet slow camera push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_terracotta_cliff_sunset',
    number: 519,
    name: 'Terracotta Cliff Sunset',
    descMy: 'ကမ်းပါးကျောက်နီကြီးပေါ် နေဝင်ဆည်းဆာအလင်းနွေးနွေးဖြင့် Mediterranean ဆန်စွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Summer ဖက်ရှင်၊ မျက်မှန်၊ Sunscreen၊ ရေမွှေးနှင့် Warm Earthy Brand',
    bestForLabelEn: 'Summer Fashion, Eyewear, Sunscreen, Perfume & Earthy Goods',
    buildPrompt: () =>
      `Showcase the exact product from the reference image perched on a warm sun-baked Mediterranean terracotta cliff overlooking a shimmering golden sunset sea with gentle coastal evening light, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_obsidian_slate_rain',
    number: 520,
    name: 'Wet Basalt Cliffside',
    descMy: 'မိုးရေစိုစွတ်နေတဲ့ ကျောက်သားနက်ပေါ် အလင်းပြန်ဟပ်မှုဖြင့် ခန့်ညားစွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Men Perfume၊ Flagship Tech၊ နာရီ၊ Sport Gear နှင့် Sleek Dark Product',
    bestForLabelEn: 'Men Perfume, Flagship Tech, Watches & Sleek Rugged Gear',
    buildPrompt: () =>
      `Present the exact product from the reference image standing steadily atop dark rain-glistening layered slate rock bathed in cool silvery storm-break light with soft mist drifting behind it, keeping the exact product design, colors, and logos sharp and completely unchanged.`,
  },
  {
    id: 'nat_limestone_karst_horizon',
    number: 521,
    name: 'Misty Limestone Karst Peaks',
    descMy: 'မြူခိုးဝေနေသော ထုံးကျောက်တောင်တန်းကြီးများ နောက်ခံဖြင့် အာရှသဘာဝအလှ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['wellness', 'beauty', 'home', 'fashion'],
    bestForProfiles: ['beverage_food', 'wellness_supplement', 'skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'Asian Herbal/Tea၊ Botanical Skincare၊ Travel Gear နှင့် Heritage Brand',
    bestForLabelEn: 'Asian Tea, Botanical Skincare, Travel Goods & Heritage Brands',
    buildPrompt: () =>
      `Display the exact product in the reference image on a smooth natural stone terrace overlooking poetic misty Southeast Asian limestone karst peaks glowing in pale golden dawn clouds, with a serene cinematic camera pan preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 522-529: Sky, Storm, Wind & Celestial Weather
  {
    id: 'nat_thunderstorm_horizon_flash',
    number: 522,
    name: 'Distant Storm Lightning Sky',
    descMy: 'တိမ်မည်းကောင်းကင်နောက်ခံ လျှပ်စီးလက်နေသော စွမ်းအားပြင်း Dramatic သဘာဝပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['gadget', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Power Bank/Charger၊ Energy Drink၊ Sport/Gaming Gear နှင့် Bold Launch',
    bestForLabelEn: 'Power Tech, Energy Drinks, Sport Gear & High-Power Launches',
    buildPrompt: () =>
      `Showcase the exact product from the reference image standing resiliently on an elevated dark rock promontory as dramatic silver lightning forks flicker across distant indigo storm clouds in smooth slow motion, preserving the exact product design, colors, and logos sharp and completely unchanged.`,
  },
  {
    id: 'nat_alpine_summit_cloud_sea',
    number: 523,
    name: 'Above-the-Clouds Summit Dawn',
    descMy: 'တိမ်ပင်လယ်အထက် တောင်ထိပ်ဖျားမှ နံနက်ခင်းရွှေနေခြည်ဖြင့် ခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Outdoor Gear၊ Flagship Tech၊ Wellness နှင့် Peak-Performance Brand များ',
    bestForLabelEn: 'All Products — Peak-Performance Summit Above the Clouds',
    buildPrompt: () =>
      `Present the exact product in the reference image poised triumphantly on a crisp alpine granite summit overlooking an endless rolling sea of sunlit golden morning clouds below, with a soaring cinematic camera orbit preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_desert_starlight_milkyway',
    number: 524,
    name: 'Starry Desert Night Sky',
    descMy: 'ကြယ်တာရာစုံလင်တဲ့ သဲကန္တာရညကောင်းကင်အောက် ငြိမ်သက်တောက်ပစွာ ပြသခြင်း',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Night Repair Skincare၊ Sleep Supplement၊ Evening Perfume နှင့် Tech',
    bestForLabelEn: 'Night Skincare, Sleep Wellness, Evening Perfume & Tech',
    buildPrompt: () =>
      `Display the exact product from the reference image softly illuminated on smooth cool desert sandstone beneath a breathtaking crystal-clear night sky glittering with slow-drifting stars and the faint luminous Milky Way arc, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_rainbow_after_shower',
    number: 525,
    name: 'Sunlit Rainbow After Rain',
    descMy: 'မိုးစဲစ နေရောင်ခြည်နှင့် သက်တံ့ကွေးလေးပေါ်နေသော လတ်ဆတ်ကြည်နူးဖွယ်ပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'pet_care', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Brightening Skincare၊ Fruity Drink၊ Pet Care နှင့် Happy Lifestyle Item',
    bestForLabelEn: 'Glow Skincare, Fruity Drinks, Pet Goods & Uplifting Brands',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting dry on a sparkling rain-fresh stone ledge overlooking sunlit green hills with a luminous natural rainbow arcing gently across the clearing sky behind it, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_campfire_ember_twilight',
    number: 526,
    name: 'Twilight Campfire Embers',
    descMy: 'ညနေခင်းတောစခန်း မီးပုံအလင်းနွေးနွေးနှင့် မီးပွားလေးများ လွင့်တက်နေသော Cozy Outdoor ပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['home', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Camping/Outdoor Gear၊ ကော်ဖီ/ဓာတ်ဘူး၊ Warm Fragrance နှင့် Cozy Apparel',
    bestForLabelEn: 'Camping Gear, Coffee/Thermoses, Warm Scents & Outdoor Wear',
    buildPrompt: () =>
      `Present the exact product in the reference image on a weathered cedar camp table bathed in warm crackling campfire glow as tiny golden embers float lazily upward against a deep blue twilight pine forest, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_frost_pine_winter_dawn',
    number: 527,
    name: 'Frosted Pine Forest Dawn',
    descMy: 'နှင်းခဲဖုံးထင်းရှူးတောနှင့် ဆောင်းမနက်ခင်းနေရောင်ခြည် လတ်ဆတ်အေးမြသောပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Winter Skincare၊ Pine/Woody Perfume၊ ဖယောင်းတိုင်နှင့် Winter Fashion',
    bestForLabelEn: 'Winter Skincare, Woody Perfumes, Candles & Cozy Outerwear',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a crisp frost-dusted wooden ledge surrounded by glistening snow-tipped pine needles catching pale rose-gold winter sunrise rays, with a calm slow camera glide keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_cotton_cloud_blue_sky',
    number: 528,
    name: 'Crisp Blue-Sky Cloud Drift',
    descMy: 'ကြည်လင်ပြာလဲ့သော ကောင်းကင်နှင့် ဝါဂွမ်းတိမ်ဖြူလေးများ လွင့်မျောနေသော လတ်ဆတ်သည့်ပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Sunscreen/Light Skincare၊ အအေးသောက်စရာ၊ အဝတ်အထည်နှင့် Fresh Everyday Item',
    bestForLabelEn: 'Sunscreen, Fresh Drinks, Airy Apparel & Clean Everyday Goods',
    buildPrompt: () =>
      `Frame the exact product from the reference image from a refreshing crisp low angle on a bright white stone ledge against a vivid clear cerulean sky with fluffy sunlit cumulus clouds drifting lazily past behind it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nat_solar_flare_horizon_rise',
    number: 529,
    name: 'Radiant Sunrise Horizon Glow',
    descMy: 'မိုးကုပ်စက်ဝိုင်းမှ နေဝန်းထွက်ပေါ်လာပြီး ရွှေရောင်အလင်းဖြာထွက်နေသော ခမ်းနားသည့်ပုံစံ',
    styleCategory: 'nature_elements',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Morning Routine Skincare၊ Vitamin/Coffee၊ Hero Launch နှင့် Inspiring Brand',
    bestForLabelEn: 'All Products — Inspiring Golden Sunrise Horizon Showcase',
    buildPrompt: () =>
      `Illuminate the exact product in the reference image perched on a clean coastal stone overlook as the radiant golden morning sun rises slowly above a tranquil horizon casting shimmering warm rays across the frame, keeping the exact product design, colors, and logos completely unchanged.`,
  },
];
