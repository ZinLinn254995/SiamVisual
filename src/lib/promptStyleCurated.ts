import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type CuratedCategoryId =
  | 'viral_tiktok_hooks'
  | 'asmr_sensory'
  | 'retro_cinema'
  | 'festive_seasonal';

export type CuratedPromptStyleId =
  | 'giant_billboard_illusion'
  | 'giant_skyscraper_fooh'
  | 'giant_truck_street_roll'
  | 'subway_station_takeover'
  | 'breaking_news_spotlight'
  | 'unboxing_box_popup'
  | 'magnetic_snap_in_grid'
  | 'split_screen_contrast'
  | 'bouncing_stop_motion'
  | 'claw_machine_grab'
  | 'vending_machine_drop'
  | 'red_carpet_paparazzi'
  | 'trending_shelf_spotlight'
  | 'silky_gel_ripple'
  | 'velvet_powder_cloud'
  | 'crystal_water_ripples'
  | 'glossy_caramel_glaze'
  | 'crisp_ice_cube_drop'
  | 'soft_cotton_cloud_bed'
  | 'magnetic_sand_waves'
  | 'warm_steam_aroma'
  | 'fizzy_sparkle_effervescence'
  | 'satin_foil_shimmer'
  | 'zen_sand_rake_circle'
  | 'melted_chocolate_swirl'
  | 'vintage_35mm_film_grain'
  | 'analog_90s_camcorder'
  | 'film_noir_high_contrast'
  | 'old_hollywood_glamour'
  | 'polaroid_frame_bloom'
  | 'tokyo_midnight_neon_film'
  | 'parisian_vintage_boutique'
  | 'wes_style_pastel_symmetry'
  | 'y2k_metallic_chrome'
  | 'super_8mm_sunlit_nostalgia'
  | 'art_deco_gold_geometry'
  | 'drive_in_cinema_glow'
  | 'classic_vinyl_lounge'
  | 'songkran_water_festival'
  | 'loy_krathong_lantern_sky'
  | 'lunar_new_year_red_gold'
  | 'valentine_rose_romance'
  | 'christmas_pine_and_lights'
  | 'new_year_fireworks_burst'
  | 'double_day_flash_sale_glow'
  | 'golden_temple_serenity'
  | 'summer_poolside_sparkle'
  | 'halloween_misty_pumpkin'
  | 'spring_easter_pastel'
  | 'midnight_champagne_countdown';

export interface CuratedReadyMadePromptStyle {
  id: CuratedPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: CuratedCategoryId;
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const CURATED_READY_MADE_PROMPT_STYLES: CuratedReadyMadePromptStyle[] = [
  // 151-163: Viral TikTok & Hooks (FOOH, Scroll-Stoppers)
  {
    id: 'giant_billboard_illusion',
    number: 151,
    name: 'Giant Billboard Illusion',
    descMy: 'မြို့လယ် 3D Billboard ကြီးထဲမှ Product ထွက်လာသကဲ့သို့ FOOH ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Viral FOOH Ad များ၊ Flagship Skincare၊ ဖိနပ်/အိတ်၊ Gadget နှင့် အဖျော်ယမကာများ',
    bestForLabelEn: 'Viral FOOH Campaigns, Skincare, Sneakers, Tech & Beverages',
    buildPrompt: () =>
      `Create a viral realistic 3D naked-eye billboard video in a bustling downtown intersection where the giant exact product from the reference image smoothly protrudes forward out of the curved corner LED screen in bright daylight, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'giant_skyscraper_fooh',
    number: 152,
    name: 'Giant Skyscraper FOOH',
    descMy: 'မိုးမျှော်တိုက်ကြီးပေါ်တွင် Product အကြီးစား ခမ်းနားစွာ ပေါ်နေသောပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Mega Launch Brand များ၊ ရေမွှေးပုလင်း၊ Skincare နှင့် Hero Gadget များ',
    bestForLabelEn: 'Mega Brand Launches, Perfume Bottles, Skincare & Hero Tech',
    buildPrompt: () =>
      `Film a hyper-realistic viral FOOH street clip shot from a sunny city avenue looking up at a monumental oversized version of the exact product in the reference image perched dramatically atop a modern glass skyscraper, preserving every original detail, logo, color, and packaging with total accuracy.`,
  },
  {
    id: 'giant_truck_street_roll',
    number: 153,
    name: 'Giant Truck Street Roll',
    descMy: 'ဖန်သေတ္တာကားကြီးဖြင့် Product ကို မြို့ထဲသယ်ပြနေသော FOOH ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['home', 'beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Viral Street FOOH Ad များ၊ အဖျော်ယမကာ၊ ဖိနပ်/အိတ်၊ Skincare နှင့် အိမ်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Street FOOH Clips, Drinks, Bags, Skincare & Retail Drops',
    buildPrompt: () =>
      `Create a viral realistic street-level FOOH video where a sleek transparent glass display truck cruises smoothly down a sunlit city boulevard carrying a giant spotless replica of the exact product from the reference image inside, preserving its original design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'subway_station_takeover',
    number: 154,
    name: 'Subway Station Takeover',
    descMy: 'မြေအောက်ရထားဘူတာထဲ Product ကြီး ခမ်းနားစွာ ပြသနေသောပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Urban Trendy Brand များ၊ ဖိနပ်၊ နားကြပ်၊ Sunscreen နှင့် Energy Drink များ',
    bestForLabelEn: 'Urban Brands, Sneakers, Audio Tech, Sunscreen & Drinks',
    buildPrompt: () =>
      `Film a realistic handheld FOOH video inside a sleek modern subway station as a giant glossy display of the exact product in the reference image glides dramatically into view beside the glowing platform tracks, preserving its original shape, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'breaking_news_spotlight',
    number: 155,
    name: 'Breaking News Spotlight',
    descMy: 'Breaking News စတူဒီယို မီးရောင်ဖြင့် Product ကို ထင်းခနဲမိတ်ဆက်ခြင်း',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Viral Trend Product များ၊ Gadget အသစ်၊ Discount Launch နှင့် Hot Seller များ',
    bestForLabelEn: 'Trending Viral Finds, New Gadgets, Flash Deals & Hot Sellers',
    buildPrompt: () =>
      `Showcase the exact product from the reference image centered on a glossy broadcast studio pedestal as dramatic sweeping spotlight beams converge heroically onto it with urgent high-energy camera zoom, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'unboxing_box_popup',
    number: 156,
    name: 'Unboxing Box Pop-Up',
    descMy: 'ပါဆယ်ဘူးအလိုအလျောက်ပွင့်ပြီး Product ခုန်ထွက်လာသောပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion', 'wellness', 'pet'],
    bestForProfiles: [
      'skincare_beauty',
      'home_kitchen',
      'electronics_gadget',
      'fashion_apparel',
      'wellness_supplement',
      'pet_care',
    ],
    bestForLabelMy: 'TikTok Shop Online Product အားလုံး (Instant Unboxing Hook)',
    bestForLabelEn: 'All E-Commerce Products for Instant Scroll-Stopping Unboxing Hooks',
    buildPrompt: () =>
      `Create a snappy playful commercial where a clean minimalist shipping box flaps open smoothly by itself in bright studio light as the exact product in the reference image rises cleanly out of the box into sharp hero focus, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'magnetic_snap_in_grid',
    number: 157,
    name: 'Magnetic Snap-In Grid',
    descMy: 'Product ကို ဖန်သားပြင်အလယ်သို့ တိကျစွာ ဆွဲကပ်ဝင်လာသောပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['gadget', 'home', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Fast-Paced TikTok Hook များ၊ Gadget၊ Skincare နှင့် Minimalist Product များ',
    bestForLabelEn: 'Fast-Paced Hooks, Tech Gadgets, Skincare & Minimalist Goods',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a crisp kinetic commercial where the exact product from the reference image glides swiftly from off-frame and locks with satisfying precision onto center stage inside a ${atmosphereCue}, with subtle ripple feedback while keeping the original product shape, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'split_screen_contrast',
    number: 158,
    name: 'Split-Screen Contrast',
    descMy: 'အမှောင်နှင့် အလင်း နှစ်ခြမ်းခွဲပြီး Product ကို ထင်ရှားပြသခြင်း',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Day/Night Skincare၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Sleek Tech Product များ',
    bestForLabelEn: 'Day/Night Skincare, Perfume, Fashion & Sleek Tech Devices',
    buildPrompt: () =>
      `Present the exact product in the reference image centered cleanly across a bold split studio lighting backdrop contrasting cool shadowy twilight on one side with warm luminous daylight on the other, using a slow steady camera push-in preserving the original product design, logo, colors, and packaging intact.`,
  },
  {
    id: 'bouncing_stop_motion',
    number: 159,
    name: 'Bouncing Stop-Motion',
    descMy: 'Stop-Motion စတိုင် ခုန်ပေါက်လှုပ်ရှားပြီး Product ပြသခြင်း',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'home', 'pet', 'wellness', 'fashion'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'pet_care', 'home_kitchen'],
    bestForLabelMy: 'Snack/အဖျော်ယမကာ၊ Colorful Skincare၊ Pet Treat နှင့် Cute Lifestyle Item များ',
    bestForLabelEn: 'Snacks, Colorful Skincare, Pet Treats & Fun Everyday Goods',
    buildPrompt: () =>
      `Animate a lively handcrafted stop-motion commercial where the exact product from the reference image hops playfully into frame across a bright pastel tabletop with crisp rhythmic camera cuts, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'claw_machine_grab',
    number: 160,
    name: 'Claw Machine Grab',
    descMy: 'Arcade စက်လက်တံက Product ကို ညင်သာစွာ ညှပ်မြှောက်ပြခြင်း',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'Gen-Z Viral Ad များ၊ Lip/Makeup၊ Earbuds၊ Keychain/အိတ်နှင့် Gift Item များ',
    bestForLabelEn: 'Gen-Z Viral Clips, Makeup, Earbuds, Accessories & Cute Gifts',
    buildPrompt: () =>
      `Create a fun pastel arcade commercial where a sleek glossy metallic claw descends smoothly inside a softly lit claw machine and gently lifts the exact product in the reference image toward the camera, preserving its original shape, logo, colors, and packaging completely unscratched and unchanged.`,
  },
  {
    id: 'vending_machine_drop',
    number: 161,
    name: 'Vending Machine Drop',
    descMy: 'ခေတ်မီ Vending စက်မှ Product တောက်ပစွာ ထွက်လာသောပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['wellness', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'အဖျော်ယမကာ၊ Snack၊ Mini Skincare၊ Phone Accessory နှင့် Grab-and-Go Item များ',
    bestForLabelEn: 'Beverages, Snacks, Mini Beauty, Tech Accessories & Grab-and-Go',
    buildPrompt: () =>
      `Film a stylized modern commercial where a sleek backlit Japanese-inspired minimalist vending machine dispenses the exact product from the reference image smoothly onto a glowing cushioned tray, with a crisp close-up push-in preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'red_carpet_paparazzi',
    number: 162,
    name: 'Red Carpet Paparazzi',
    descMy: 'ကော်ဇောနီပေါ်တွင် ကင်မရာ Flash မီးများကြား Product ကို ပြသခြင်း',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Luxury အိတ်/ဖိနပ်၊ ရေမွှေး၊ Makeup နှင့် Celebrity-Style Launch Product များ',
    bestForLabelEn: 'Luxury Bags, Perfume, Glam Makeup & Celebrity-Style Drops',
    buildPrompt: () =>
      `Showcase the exact product in the reference image standing like an A-list celebrity on a plush red carpet pedestal as dozens of rhythmic paparazzi camera flashes sparkle dynamically around the dark studio, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'trending_shelf_spotlight',
    number: 163,
    name: 'Trending Shelf Spotlight',
    descMy: 'စတိုးဆိုင်စင်ပေါ်မှ Product တစ်ခုတည်း ထင်းခနဲတောက်ပနေသောပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'home', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Bestseller Skincare၊ ဖြည့်စွက်အာဟာရ၊ အဖျော်ယမကာနှင့် Retail Hero Product များ',
    bestForLabelEn: 'Bestseller Skincare, Supplements, Drinks & Retail Standouts',
    buildPrompt: () =>
      `Create a high-converting retail commercial where the camera glides smoothly along a softly blurred minimalist boutique shelf and locks directly onto the exact product from the reference image glowing softly under a warm hero spotlight, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },

  // 164-175: ASMR & Sensory
  {
    id: 'silky_gel_ripple',
    number: 164,
    name: 'Silky Gel Ripple',
    descMy: 'ကြည်လင်သော Gel လှိုင်းနုနုများ Product ပတ်လည် စီးဆင်းနေသောပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Hydrating Gel၊ Serum၊ Aloe Vera၊ Moisturizer နှင့် Clear Skincare များ',
    bestForLabelEn: 'Hydrating Gels, Serums, Moisturizers & Glass-Skin Beauty',
    buildPrompt: () =>
      `Create a deeply satisfying visual ASMR shot where crystal-clear glossy hydrogel ripples glide smoothly across a bright minimalist studio surface around the exact product in the reference image, keeping the product clean, sharp, and completely unchanged in design, logo, colors, and packaging.`,
  },
  {
    id: 'velvet_powder_cloud',
    number: 165,
    name: 'Velvet Powder Cloud',
    descMy: 'နူးညံ့သော ပေါင်ဒါအမှုန်နုလေးများ ညင်သာစွာ လွင့်ပျံနေသောပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'beverage_food'],
    bestForLabelMy: 'Setting Powder၊ Blush/Makeup၊ Protein/Collagen Powder နှင့် Matcha/Cocoa များ',
    bestForLabelEn: 'Setting Powders, Makeup, Collagen Powders & Matcha/Cocoa',
    buildPrompt: () =>
      `Film a serene slow-motion sensory commercial where soft silky plumes of ultra-fine pastel velvet powder billow gracefully behind the exact product from the reference image in diffused studio light, preserving the original product completely spotless, sharp, and unchanged.`,
  },
  {
    id: 'crystal_water_ripples',
    number: 166,
    name: 'Crystal Water Ripples',
    descMy: 'ကြည်လင်သောရေပြင်ပေါ် ရေလှိုင်းဝိုင်းလေးများ ဖြာထွက်နေသောပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Toner/Essence၊ ရေမွှေး၊ သောက်ရေ/ဖျော်ရည်နှင့် Pure Clean Product များ',
    bestForLabelEn: 'Toners, Essences, Fresh Perfume & Pure Hydration Goods',
    buildPrompt: () =>
      `Showcase the exact product in the reference image standing calmly on a shallow mirror-clear water surface as delicate concentric ripples expand outward in hypnotic slow motion under crisp daylight reflections, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'glossy_caramel_glaze',
    number: 167,
    name: 'Glossy Caramel Glaze',
    descMy: 'တောက်ပသော ကာရာမယ်လှိုင်းများ နှေးကွေးစွာ စီးဆင်းနေသောပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['home', 'wellness', 'beauty'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'ကော်ဖီ/အချိုပွဲ၊ Snack၊ Gourmand ရေမွှေး၊ Lip Gloss နှင့် Hair Oil များ',
    bestForLabelEn: 'Coffee, Sweets, Gourmand Perfumes, Lip Oils & Rich Haircare',
    buildPrompt: () =>
      `Create a luscious slow-motion sensory commercial where smooth glossy ribbons of warm amber caramel flow gracefully in the studio background behind the exact product from the reference image, keeping the product completely clean, crisp, and unchanged in design, logo, colors, and packaging.`,
  },
  {
    id: 'crisp_ice_cube_drop',
    number: 168,
    name: 'Crisp Ice Cube Drop',
    descMy: 'ရေခဲတုံးကြည်လင်လေးများ နှေးကွေးစွာ ကျဆင်းလှုပ်ရှားနေသောပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['wellness', 'beauty', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'အအေးဘူး၊ Iced Coffee/Tea၊ Tumbler ဓာတ်ဘူးနှင့် Cooling Skincare များ',
    bestForLabelEn: 'Iced Drinks, Cold Brew, Tumblers & Cooling Skincare',
    buildPrompt: () =>
      `Capture a hyper-crisp slow-motion commercial where crystal-clear hand-cut ice cubes tumble gently past sparkling condensation mist beside the exact product in the reference image, with smooth cinematic macro movement preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'soft_cotton_cloud_bed',
    number: 169,
    name: 'Soft Cotton Cloud Bed',
    descMy: 'နူးညံ့သော ဝါဂွမ်းတိမ်အိပ်ရာပေါ်တွင် Product ငြိမ့်ညောင်းစွာ နားနေခြင်း',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Sensitive Skincare၊ Baby Care၊ ခေါင်းအုံး/အိပ်ရာခင်း၊ Tissue နှင့် Soft Apparel များ',
    bestForLabelEn: 'Sensitive Skincare, Baby Care, Bedding & Ultra-Soft Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image nestled gently into an airy pillowy bed of pure white cotton clouds under warm diffused morning light, with a slow soothing camera drift preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'magnetic_sand_waves',
    number: 170,
    name: 'Magnetic Sand Waves',
    descMy: 'သဲနုလှိုင်းများ ညီညာစွာ ရွေ့လျားနေသော ASMR မြင်ကွင်း',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'Body Scrub/Clay Mask၊ Minimalist Decor၊ ရေမွှေးနှင့် Satisfying Silent Ad များ',
    bestForLabelEn: 'Clay Masks, Scrubs, Decor, Perfume & Hypnotic Silent Ads',
    buildPrompt: () =>
      `Create a hypnotic visual ASMR commercial where fine silky champagne-colored kinetic sand ripples in smooth symmetrical waves around the base of the exact product in the reference image, with steady macro camera motion preserving the original product design, logo, colors, and packaging spotless and unchanged.`,
  },
  {
    id: 'warm_steam_aroma',
    number: 171,
    name: 'Warm Steam Aroma',
    descMy: 'ရေနွေးငွေ့နုနုလေးများ ညင်သာစွာ တက်နေသော အပူခံစားမှုပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['home', 'wellness', 'beauty'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ Instant Noodle/Soup၊ Aroma Diffuser၊ Steamer နှင့် Spa Care များ',
    bestForLabelEn: 'Coffee, Tea, Hot Foods, Diffusers, Steamers & Warm Spa Care',
    buildPrompt: () =>
      `Showcase the exact product from the reference image in warm inviting studio lighting as delicate translucent ribbons of aromatic steam curl lazily upward in gentle slow motion behind it, keeping the original product crisp, intact, and completely unchanged in design, logo, and colors.`,
  },
  {
    id: 'fizzy_sparkle_effervescence',
    number: 172,
    name: 'Fizzy Sparkle Effervescence',
    descMy: 'ဆိုဒါပူဖောင်းသေးသေးလေးများ တဖျစ်ဖျစ်တက်နေသော လတ်ဆတ်ပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['wellness', 'beauty', 'home'],
    bestForProfiles: ['beverage_food', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'Sparkling Drink၊ Vitamin Effervescent၊ Bath Bomb နှင့် Foaming Cleanser များ',
    bestForLabelEn: 'Sparkling Drinks, Vitamin Tablets, Bath Bombs & Foaming Care',
    buildPrompt: () =>
      `Create a crisp sparkling sensory commercial where thousands of tiny effervescent micro-bubbles shimmer and stream upward through sunlit crystal-clear liquid behind the exact product in the reference image, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'satin_foil_shimmer',
    number: 173,
    name: 'Satin Foil Shimmer',
    descMy: 'တောက်ပသော သတ္တုစက္ကူလှိုင်းများ ညင်သာစွာ လှုပ်ရှားနေသောပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Highlighter/Makeup၊ ရေမွှေး၊ Metallic Gadget နှင့် Luxury Gift Wrap များ',
    bestForLabelEn: 'Highlighter Makeup, Perfume, Metallic Tech & Luxury Gifts',
    buildPrompt: () =>
      `Present the exact product from the reference image over gently undulating waves of lustrous liquid-satin champagne foil catching soft specular studio highlights in slow motion, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'zen_sand_rake_circle',
    number: 174,
    name: 'Zen Sand Rake Circle',
    descMy: 'ဂျပန် Zen သဲပန်းခြံ စက်ဝိုင်းလှိုင်းများကြား ငြိမ်းချမ်းစွာ ပြသခြင်း',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['wellness_supplement', 'skincare_beauty', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Matcha/Tea၊ Essential Oil၊ Incense/Candle၊ Clean Skincare နှင့် Mindfulness Item များ',
    bestForLabelEn: 'Matcha, Tea, Essential Oils, Candles & Calm Zen Skincare',
    buildPrompt: () =>
      `Showcase the exact product in the reference image centered peacefully inside a minimalist Japanese Zen sand garden as smooth concentric raked sand patterns form calmly around it in soft daylight, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'melted_chocolate_swirl',
    number: 175,
    name: 'Melted Chocolate Swirl',
    descMy: 'ချောကလက်ရည် ခပ်ပျစ်ပျစ်လှိုင်းများ နှေးကွေးစွာ ရစ်ပတ်နေသောပုံစံ',
    styleCategory: 'asmr_sensory',
    bestForCategories: ['home', 'wellness', 'beauty'],
    bestForProfiles: ['beverage_food', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'ချောကလက်/Cocoa၊ Protein Shake၊ Bakery Snack နှင့် Cocoa Body Care များ',
    bestForLabelEn: 'Chocolate, Cocoa Drinks, Protein Shakes & Rich Dessert Goods',
    buildPrompt: () =>
      `Create an indulgent slow-motion commercial where rich velvety ribbons of glossy melted dark chocolate swirl gracefully behind the exact product from the reference image under warm studio light, keeping the product spotless, sharp, and completely unchanged in design, logo, and colors.`,
  },

  // 176-188: Retro & Film Cinema
  {
    id: 'vintage_35mm_film_grain',
    number: 176,
    name: 'Vintage 35mm Film Grain',
    descMy: 'ဂန္ထဝင် 35mm ရုပ်ရှင်ဖလင်အရောင်နှင့် နွေးထွေးသော အလင်းရောင်',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'ဖက်ရှင်၊ မျက်မှန်/နာရီ၊ ကော်ဖီ၊ Indie ရေမွှေးနှင့် Storytelling Brand များ',
    bestForLabelEn: 'Fashion, Eyewear, Watches, Coffee & Indie Aesthetic Brands',
    buildPrompt: () =>
      `Capture a soulful commercial shot on warm 35mm analog cinema film featuring the exact product in the reference image bathed in natural golden window light with subtle organic film grain and soft lens halation, preserving the original product design, logo, colors, and packaging faithfully.`,
  },
  {
    id: 'analog_90s_camcorder',
    number: 177,
    name: '90s Analog Camcorder',
    descMy: '၉၀ ခုနှစ်များ Analog ဗီဒီယိုကင်မရာ Nostalgic စတိုင်',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Streetwear ဖက်ရှင်၊ Retro Audio/Camera၊ Trendy Snack နှင့် Y2K/90s Brand များ',
    bestForLabelEn: 'Streetwear, Retro Audio, Trendy Drinks & 90s Nostalgia Brands',
    buildPrompt: () =>
      `Create a charming 1990s nostalgic commercial aesthetic featuring the exact product from the reference image in warm sunlit retro color tones with gentle handheld camera movement and soft analog warmth, while keeping the original product design, logo, colors, and packaging clearly legible and unchanged.`,
  },
  {
    id: 'film_noir_high_contrast',
    number: 178,
    name: 'Film Noir High Contrast',
    descMy: 'အဖြူအမည်း Film Noir အလင်းအမှောင် ပြင်းထန်သော ဂန္ထဝင်ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Men Perfume၊ Luxury နာရီ၊ မျက်မှန်၊ သားရေအိတ်နှင့် High-Fashion Editorial များ',
    bestForLabelEn: 'Men Fragrance, Luxury Watches, Eyewear & Editorial Fashion',
    buildPrompt: () =>
      `Showcase the exact product in the reference image in moody classic film-noir chiaroscuro lighting with dramatic venetian-blind shadow stripes and crisp silver rim light in a dark studio, while keeping the product itself in its true original colors, design, logo, and packaging completely unchanged.`,
  },
  {
    id: 'old_hollywood_glamour',
    number: 179,
    name: 'Old Hollywood Glamour',
    descMy: 'ရှေးဟောင်း Hollywood ရုပ်ရှင်မီးရောင် ခမ်းနားသောပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['beauty', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'အနီရောင်နှုတ်ခမ်းနီ၊ Classic ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် Glam Beauty Product များ',
    bestForLabelEn: 'Red Lipsticks, Classic Perfume, Jewelry & Glam Cosmetics',
    buildPrompt: () =>
      `Present the exact product from the reference image on a gleaming satin vanity bathed in dreamy golden Old Hollywood key lighting with soft glamorous starburst specular glints and gentle smoke haze, preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'polaroid_frame_bloom',
    number: 180,
    name: 'Polaroid Frame Bloom',
    descMy: 'Polaroid ဓာတ်ပုံဘောင်ထဲမှ Product အသက်ဝင်ထွက်လာသောပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'home', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'pet_care', 'home_kitchen'],
    bestForLabelMy: 'Gift Item၊ ဖက်ရှင်၊ Beauty၊ Travel Essential နှင့် Scrapbook Aesthetic များ',
    bestForLabelEn: 'Gift Items, Fashion, Travel Beauty & Scrapbook Aesthetics',
    buildPrompt: () =>
      `Create a charming creative spot where a warm sunlit instant Polaroid snapshot resting on a wooden desk comes smoothly to life as the exact product in the reference image lifts cleanly out of the photo frame in three dimensions, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'tokyo_midnight_neon_film',
    number: 181,
    name: 'Tokyo Midnight Neon Film',
    descMy: 'တိုကျိုညလမ်းမ ရုပ်ရှင်ဆန်သော မီးရောင်နောက်ခံပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'ဂျပန် Skincare/အဖျော်ယမကာ၊ Streetwear၊ Audio Gadget နှင့် Nightlife Brand များ',
    bestForLabelEn: 'Japanese Drinks, Skincare, Streetwear, Audio & Night Campaigns',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a rain-slicked dark surface overlooking dreamy out-of-focus Tokyo midnight street lantern and neon cinema bokeh in rich moody teal-and-amber tones, with a silky camera push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'parisian_vintage_boutique',
    number: 182,
    name: 'Parisian Vintage Boutique',
    descMy: 'ပါရီရှေးဟောင်း Boutique ဆိုင်နွေးနွေးလေးအတွင်း ပြသခြင်း',
    styleCategory: 'retro_cinema',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'ရေမွှေး၊ ဖက်ရှင်အိတ်၊ ဖယောင်းတိုင်၊ Silk Scarf နှင့် French-Chic Skincare များ',
    bestForLabelEn: 'Perfume, Handbags, Scented Candles & French-Chic Skincare',
    buildPrompt: () =>
      `Display the exact product in the reference image on an ornate antique brass-and-marble console inside a sunlit Parisian vintage boutique with warm cream molding and soft sheer curtain motion, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'wes_style_pastel_symmetry',
    number: 183,
    name: 'Wes-Style Pastel Symmetry',
    descMy: 'Pastel အရောင်နှင့် ညီညာသော ရုပ်ရှင်ဆန်သည့် ဘောင်ချိန်ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['home', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Colorful အိမ်သုံးပစ္စည်း၊ Pastel Skincare၊ Stationery၊ Snack နှင့် Quirky Brand များ',
    bestForLabelEn: 'Pastel Homeware, Cute Skincare, Stationery & Quirky Brands',
    buildPrompt: () =>
      `Frame the exact product from the reference image in dead-center symmetrical cinema composition against a whimsical pastel mint-and-peach vintage architectural set with crisp balanced lighting and a slow linear dolly-in, preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'y2k_metallic_chrome',
    number: 184,
    name: 'Y2K Metallic Chrome',
    descMy: 'Y2K 2000s ခေတ် ငွေရောင် Chrome နှင့် Glossy စတိုင်',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Lip Gloss၊ Y2K မျက်မှန်/အိတ်၊ Headphone၊ Phone Case နှင့် Gen-Z Fashion များ',
    bestForLabelEn: 'Lip Gloss, Y2K Eyewear, Headphones, Cases & Gen-Z Fashion',
    buildPrompt: () =>
      `Showcase the exact product in the reference image inside a glossy early-2000s Y2K studio filled with liquid silver chrome curves, iridescent star glints, and cool icy studio reflections, with smooth energetic camera motion keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'super_8mm_sunlit_nostalgia',
    number: 185,
    name: 'Super 8mm Sunlit Nostalgia',
    descMy: 'Super 8mm နေရောင်နွေးနွေး အမှတ်တရ ရုပ်ရှင်ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'home', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Summer ဖက်ရှင်၊ Sunscreen၊ Picnic/Cafe Item နှင့် Warm Lifestyle Brand များ',
    bestForLabelEn: 'Summer Fashion, Sunscreen, Picnic Goods & Warm Lifestyle Ads',
    buildPrompt: () =>
      `Present the exact product from the reference image bathed in honeyed sunlit nostalgia reminiscent of warm Super 8mm home cinema footage with gentle swaying botanical shadows and soft golden flare, preserving the original product design, logo, colors, and packaging clearly and unchanged.`,
  },
  {
    id: 'art_deco_gold_geometry',
    number: 186,
    name: 'Art Deco Gold Geometry',
    descMy: 'Art Deco ခေတ် ရွှေရောင်ဂျီဩမေတြီ ခမ်းနားသောပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Luxury ရေမွှေး၊ လက်ဝတ်ရတနာ၊ နာရီ၊ Gift Box နှင့် Gatsby-Style Campaign များ',
    bestForLabelEn: 'Luxury Perfume, Jewelry, Watches & Art Deco Gift Campaigns',
    buildPrompt: () =>
      `Display the exact product in the reference image framed by gleaming Art Deco brass sunburst arches and deep emerald marble geometry under dramatic golden spotlighting, with a slow stately camera push-in preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'drive_in_cinema_glow',
    number: 187,
    name: 'Drive-In Cinema Glow',
    descMy: 'ညဘက် Drive-In ရုပ်ရှင်ရုံ အလင်းရောင် Retro ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['home', 'wellness', 'fashion', 'gadget'],
    bestForProfiles: ['beverage_food', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Snack/Popcorn၊ အအေး/အဖျော်ယမကာ၊ Casual ဖက်ရှင်နှင့် Portable Projector/Speaker များ',
    bestForLabelEn: 'Snacks, Cold Drinks, Casual Fashion & Portable Speakers',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a sleek retro surface under twilight indigo skies with warm glowing marquee bulbs and nostalgic cinema projector bokeh softly twinkling behind it, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'classic_vinyl_lounge',
    number: 188,
    name: 'Classic Vinyl Lounge',
    descMy: 'ဓာတ်ပြားစက်နှင့် နွေးထွေးသော Vintage Lounge မြင်ကွင်း',
    styleCategory: 'retro_cinema',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Speaker/Headphone၊ ကော်ဖီ၊ Men Perfume၊ ဖယောင်းတိုင်နှင့် Cozy Decor များ',
    bestForLabelEn: 'Speakers, Headphones, Coffee, Men Scents & Mid-Century Decor',
    buildPrompt: () =>
      `Present the exact product in the reference image on a warm mid-century walnut sideboard beside a softly blurred spinning vinyl record player in amber lamp light, with a slow smooth camera glide preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 189-200: Festive & Cultural
  {
    id: 'songkran_water_festival',
    number: 189,
    name: 'Songkran Water Festival',
    descMy: 'သင်္ကြန်ရေသဘင် လတ်ဆတ်သော ရေပက်လှုပ်ရှားမှုနှင့် ပွဲတော်အလင်း',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Waterproof Sunscreen/Makeup၊ ရေစိုခံဖုန်းအိတ်/Gadget၊ အအေးဖျော်ရည်နှင့် သင်္ကြန် Promotion များ',
    bestForLabelEn: 'Waterproof Sunscreen, Water-Resistant Tech, Drinks & Songkran Promos',
    buildPrompt: () =>
      `Create a vibrant sunlit Songkran summer festival commercial where sparkling arcs of crystal-clear water splashes and floating golden jasmine petals move joyfully in slow motion around the exact product from the reference image, keeping the product completely dry, intact, and unchanged in design, logo, and colors.`,
  },
  {
    id: 'loy_krathong_lantern_sky',
    number: 190,
    name: 'Loy Krathong Lantern Sky',
    descMy: 'မီးပုံးပျံများ ကောင်းကင်တွင် လွင့်တက်နေသော ရွှေရောင်ပွဲတော်ည',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'ပွဲတော် Gift Set၊ ရေမွှေး၊ လက်ဝတ်ရတနာ၊ Night Skincare နှင့် Thailand Festive Ad များ',
    bestForLabelEn: 'Festive Gift Sets, Perfume, Jewelry & Thailand Lantern Campaigns',
    buildPrompt: () =>
      `Showcase the exact product in the reference image illuminated by warm candlelight beside a tranquil reflective river as hundreds of glowing golden sky lanterns float gently upward into a starry festival night sky, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'lunar_new_year_red_gold',
    number: 191,
    name: 'Lunar New Year Red Gold',
    descMy: 'တရုတ်နှစ်သစ်ကူး အနီနှင့်ရွှေရောင် မီးပုံးပွဲတော်ပုံစံ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'beverage_food'],
    bestForLabelMy: 'CNY Gift Box၊ ရေမွှေး/Skincare၊ ကျန်းမာရေးလက်ဆောင်၊ လက်ဝတ်ရတနာနှင့် Red-Gold Promo များ',
    bestForLabelEn: 'Lunar New Year Gift Sets, Skincare, Supplements & Gold Jewelry',
    buildPrompt: () =>
      `Present the exact product from the reference image on an opulent crimson-and-gold lacquer pedestal surrounded by glowing red silk lanterns and softly drifting gold leaf sparkles, with a regal slow camera push-in preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'valentine_rose_romance',
    number: 192,
    name: 'Valentine Rose Romance',
    descMy: 'ချစ်သူများနေ့ နှင်းဆီပွင့်ဖတ်နှင့် နူးညံ့သော ပန်းရောင်အလင်း',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Valentine Gift၊ ရေမွှေး၊ လက်ဝတ်ရတနာ၊ နှုတ်ခမ်းနီ/Makeup နှင့် ချောကလက်များ',
    bestForLabelEn: 'Valentine Gifts, Perfume, Jewelry, Lipsticks & Romantic Sets',
    buildPrompt: () =>
      `Create a romantic Valentine commercial where velvety crimson and blush rose petals drift softly around the exact product in the reference image bathed in warm dreamy pink-gold bokeh light, with a gentle cinematic camera glide preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'christmas_pine_and_lights',
    number: 193,
    name: 'Christmas Pine & Lights',
    descMy: 'ခရစ္စမတ်ထင်းရှူးရွက်နှင့် ရွှေရောင်မီးလုံးနွေးနွေးပုံစံ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['home', 'beauty', 'fashion', 'pet'],
    bestForProfiles: ['home_kitchen', 'fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Holiday Gift Box၊ ဖယောင်းတိုင်၊ ရေမွှေး၊ Skincare Set နှင့် ခရစ္စမတ် Promotion များ',
    bestForLabelEn: 'Holiday Gift Sets, Candles, Perfume, Skincare & Christmas Sales',
    buildPrompt: () =>
      `Showcase the exact product from the reference image nestled among frosted evergreen pine boughs and softly twinkling warm golden Christmas fairy lights in a cozy winter studio, with a slow festive camera push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'new_year_fireworks_burst',
    number: 194,
    name: 'New Year Fireworks Burst',
    descMy: 'နှစ်သစ်ကူး မီးရှူးမီးပန်းများ ကောင်းကင်တွင် ဖြာထွက်နေသောပုံစံ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'New Year Mega Sale၊ Luxury Launch၊ ဖက်ရှင်၊ Gadget နှင့် Celebration Product များ',
    bestForLabelEn: 'New Year Sales, Luxury Launches, Tech & Celebration Goods',
    buildPrompt: () =>
      `Display the exact product in the reference image standing heroically on a glossy dark terrace as dazzling golden and silver New Year fireworks bloom cleanly in slow motion across the night sky behind it, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'double_day_flash_sale_glow',
    number: 195,
    name: 'Double-Day Flash Sale Glow',
    descMy: '11.11 / 12.12 Mega Sale အတွက် တောက်ပသော အလင်းစင်မြင့်ပုံစံ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion', 'wellness', 'pet'],
    bestForProfiles: [
      'electronics_gadget',
      'skincare_beauty',
      'home_kitchen',
      'fashion_apparel',
      'wellness_supplement',
      'pet_care',
    ],
    bestForLabelMy: '9.9 / 11.11 / 12.12 / Payday Mega Sale Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'All Products for 9.9, 11.11, 12.12 & Payday Mega Sales',
    buildPrompt: () =>
      `Create an electrifying mega-sale commercial featuring the exact product from the reference image elevated on an illuminated geometric prize stage surrounded by shimmering golden sparks and crisp dynamic light beams, with energetic camera push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'golden_temple_serenity',
    number: 196,
    name: 'Golden Temple Serenity',
    descMy: 'ရွှေရောင်နွေးထွေးသော နေဝင်အလင်းနှင့် ငြိမ်းချမ်းသည့် ယဉ်ကျေးမှုအငွေ့အသက်',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['wellness_supplement', 'fragrance_jewelry', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'သဘာဝ Herbal/Spa Product၊ ရွှေရောင်လက်ဝတ်ရတနာ၊ Aroma နှင့် Southeast Asian Brand များ',
    bestForLabelEn: 'Herbal Spa Goods, Gold Jewelry, Aromatherapy & Heritage Brands',
    buildPrompt: () =>
      `Present the exact product in the reference image resting gracefully on a carved warm sandstone terrace bathed in peaceful golden sunset light with soft lotus blossoms and serene temple architecture glowing distantly in bokeh, preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'summer_poolside_sparkle',
    number: 197,
    name: 'Summer Poolside Sparkle',
    descMy: 'နွေရာသီ ရေကူးကန်ဘေး နေရောင်တလက်လက် လတ်ဆတ်သောပုံစံ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'SPF Sunscreen၊ မျက်မှန်၊ Summer ဖက်ရှင်၊ အအေးဖျော်ရည်နှင့် Waterproof Item များ',
    bestForLabelEn: 'SPF Sunscreens, Sunglasses, Swimwear & Refreshing Summer Drinks',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a crisp sunlit poolside travertine ledge with sparkling turquoise water caustics dancing brightly in the background under clear summer blue skies, using a breezy slow camera pan preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'halloween_misty_pumpkin',
    number: 198,
    name: 'Halloween Misty Pumpkin',
    descMy: 'Halloween ညမြူခိုးနှင့် လိမ္မော်ရောင် မှော်ဆန်မီးအလင်းပုံစံ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Halloween Limited Edition၊ ဖယောင်းတိုင်၊ Candy/Snack၊ Costume နှင့် Makeup များ',
    bestForLabelEn: 'Halloween Limited Drops, Candles, Treats & Bold Party Makeup',
    buildPrompt: () =>
      `Create a playful moody Halloween commercial where the exact product in the reference image stands sharply lit on dark slate surrounded by curling violet-amber mist and soft glowing jack-o-lantern bokeh in the background, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'spring_easter_pastel',
    number: 199,
    name: 'Spring Easter Pastel',
    descMy: 'နွေဦးရာသီ Pastel ပန်းပွင့်နှင့် လတ်ဆတ်နူးညံ့သော မနက်ခင်းပုံစံ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'home', 'fashion', 'pet'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Spring Collection၊ Pastel Skincare/Makeup၊ Home Decor နှင့် Gift Product များ',
    bestForLabelEn: 'Spring Collections, Pastel Beauty, Home Decor & Fresh Gifts',
    buildPrompt: () =>
      `Present the exact product from the reference image surrounded by fresh pastel tulips, soft sunlit spring blossoms, and airy morning dew light on a bright cream surface, with a smooth joyful camera glide preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'midnight_champagne_countdown',
    number: 200,
    name: 'Midnight Champagne Countdown',
    descMy: 'နှစ်သစ်ကူး ညသန်းခေါင် ရှန်ပိန်ပူဖောင်းနှင့် ရွှေရောင်အလင်းပွဲတော်',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'VIP New Year Gift၊ Luxury ရေမွှေး၊ လက်ဝတ်ရတနာ၊ Party Makeup နှင့် Premium Drink များ',
    bestForLabelEn: 'VIP New Year Gifts, Luxury Perfume, Jewelry & Celebration Drinks',
    buildPrompt: () =>
      `Create a dazzling midnight celebration commercial where fine golden champagne bubbles and warm shimmering sparkler bokeh rise gracefully behind the exact product in the reference image in a dark luxury lounge, with a slow silky camera push-in preserving the original product design, logo, colors, and packaging perfectly.`,
  },
];
