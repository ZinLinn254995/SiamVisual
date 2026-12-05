import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type TwoHandLifestylePromptStyleId =
  | 'thl_sunlit_window_ugc_hold'
  | 'thl_tiktok_lens_pullback_reveal'
  | 'thl_cozy_bedroom_morning_hold'
  | 'thl_cafe_latte_table_two_hand'
  | 'thl_living_room_sofa_casual_hold'
  | 'thl_kitchen_island_bright_hold'
  | 'thl_bathroom_vanity_mirror_hold'
  | 'thl_home_office_desk_two_hand'
  | 'thl_balcony_breeze_golden_hold'
  | 'thl_garden_greenery_bokeh_hold'
  | 'thl_beach_sunset_horizon_hold'
  | 'thl_car_interior_daylight_hold'
  | 'thl_gym_studio_workout_hold'
  | 'thl_hotel_suite_window_hold'
  | 'thl_rooftop_city_sunset_hold'
  | 'thl_neckdown_creator_chest_hold'
  | 'thl_double_palm_part_reveal'
  | 'thl_soft_tap_and_turn_ugc'
  | 'thl_hand_to_hand_pass_showcase'
  | 'thl_sunbeam_dust_morning_hold'
  | 'thl_rainy_window_cozy_two_hand'
  | 'thl_monstera_leaf_shadow_hold'
  | 'thl_vanity_mirror_reflection_hold'
  | 'thl_outdoor_street_walk_hold'
  | 'thl_night_city_neon_bokeh_hold'
  | 'thl_warm_desk_lamp_evening_hold'
  | 'thl_wooden_porch_nature_hold'
  | 'thl_coffee_shop_window_rain_hold'
  | 'thl_boutique_shelf_aisle_hold'
  | 'thl_picnic_blanket_park_hold'
  | 'thl_minimal_white_wall_ugc_hold'
  | 'thl_aesthetic_bookshelf_study_hold'
  | 'thl_poolside_resort_sunlight_hold'
  | 'thl_spa_stone_steam_calm_hold'
  | 'thl_bedside_nightstand_routine_hold'
  | 'thl_closet_wardrobe_ootd_hold'
  | 'thl_travel_airport_lounge_hold'
  | 'thl_flower_market_daylight_hold'
  | 'thl_sunset_balcony_silhouette_hold'
  | 'thl_casual_oversized_sleeve_hold'
  | 'thl_first_person_pov_walk_hold'
  | 'thl_overhead_lap_casual_review'
  | 'thl_side_window_true_color_hold'
  | 'thl_quick_angle_show_both_sides'
  | 'thl_friends_recommendation_pass'
  | 'thl_morning_routine_counter_hold'
  | 'thl_evening_winddown_cozy_hold'
  | 'thl_golden_meadow_breeze_hold'
  | 'thl_urban_cafe_patio_ugc_hold'
  | 'thl_viral_ugc_two_hand_master';

export interface TwoHandLifestyleReadyMadePromptStyle {
  id: TwoHandLifestylePromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'two_hand_lifestyle_demo';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

const ALL_CATS: ProductCategoryKey[] = ['beauty', 'gadget', 'home', 'fashion', 'wellness', 'pet'];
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

export const TWO_HAND_LIFESTYLE_READY_MADE_PROMPT_STYLES: TwoHandLifestyleReadyMadePromptStyle[] = [
  // 1351-1360: Everyday Authentic Home & UGC Two-Hand Showcases
  {
    id: 'thl_sunlit_window_ugc_hold',
    number: 1351,
    name: 'Sunlit Window UGC Two-Hand Hold',
    descMy: 'ပြတင်းပေါက်သဘာဝနေရောင်အောက်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော သဘာဝကျကျ TikTok UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok Shop နှင့် Relatable UGC Product အားလုံး',
    bestForLabelEn: 'All TikTok Shop & Authentic UGC Products',
    buildPrompt: () =>
      `An authentic natural-daylight UGC video filmed beside a bright apartment window where two hands gently hold and slightly turn the exact product from the reference image toward the camera in soft morning sunlight while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_tiktok_lens_pullback_reveal',
    number: 1352,
    name: 'Lens-Close Pullback Two-Hand Hook',
    descMy: 'ကင်မရာအနီးကပ်မှနေ၍ လက်နှစ်ဖက်ဖြင့် Product ကို ဖြည်းညင်းစွာနောက်ဆုတ်ပြသသော Scroll-Stopping Hook ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Scroll ရပ်ကြည့်စေမည့် Viral TikTok & Reels Product များ',
    bestForLabelEn: 'Viral TikTok & Reels Hook Videos for All Products',
    buildPrompt: () =>
      `A scroll-stopping UGC hook shot in a bright sunlit room where both hands hold the exact product from the reference image close to the lens and smoothly pull back into a crisp medium close-up, rotating it subtly to reveal real quality while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_cozy_bedroom_morning_hold',
    number: 1353,
    name: 'Cozy Morning Bedroom Two-Hand Hold',
    descMy: 'မနက်ခင်းအိပ်ခန်းအလင်းနုနုထဲတွင် လက်နှစ်ဖက်ဖြင့် Product ကို နွေးထွေးစွာကိုင်ပြသသော Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ အဝတ်အစား၊ အိမ်သုံးနှင့် နေ့စဉ်သုံး Product များ',
    bestForLabelEn: 'Skincare, Apparel, Home & Morning Routine Products',
    buildPrompt: () =>
      `A warm cozy lifestyle close-up above soft rumpled ivory bedsheets bathed in morning window light where both hands comfortably cradle and tilt the exact product from the reference image toward the camera while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_cafe_latte_table_two_hand',
    number: 1354,
    name: 'Aesthetic Cafe Table Two-Hand Hold',
    descMy: 'ကော်ဖီဆိုင်စားပွဲလှလှပေါ်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို Aesthetic ကျကျကိုင်ပြသသော Cafe Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Lip Gloss၊ ရေမွှေး၊ Gadget၊ ဖက်ရှင်နှင့် Carry-Everywhere Product များ',
    bestForLabelEn: 'Everyday Carry Beauty, Tech, Accessories & Drinks',
    buildPrompt: () =>
      `An aesthetic cafe lifestyle clip above a sunlit marble bistro table with a softly blurred iced latte in the background where two hands hold and gently turn the exact product from the reference image in natural daylight while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_living_room_sofa_casual_hold',
    number: 1355,
    name: 'Living Room Sofa Casual Two-Hand Hold',
    descMy: 'ဧည့်ခန်းဆိုဖာပေါ်တွင် သက်တောင့်သက်သာထိုင်ရင်း လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Relatable Review ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အိမ်သုံး၊ Gadget၊ အလှကုန်၊ ဖက်ရှင်နှင့် Honest Review Product များ',
    bestForLabelEn: 'Home, Tech, Beauty, Fashion & Relatable Reviews',
    buildPrompt: () =>
      `A relatable home lifestyle review shot in a softly sunlit neutral living room where two hands hold the exact product from the reference image comfortably above a warm cream linen sofa, rotating it casually to show real-life appearance while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'thl_kitchen_island_bright_hold',
    number: 1356,
    name: 'Bright Kitchen Counter Two-Hand Hold',
    descMy: 'လင်းထင်းသော မီးဖိုချောင်ကောင်တာပေါ်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Home & Wellness ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['home', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'မီးဖိုချောင်သုံး၊ ဖြည့်စွက်စာ၊ အစားအသောက်နှင့် အိမ်သုံး Product များ',
    bestForLabelEn: 'Kitchen Tools, Supplements, Drinks & Home Essentials',
    buildPrompt: () =>
      `A fresh bright lifestyle video in a modern sunlit kitchen where two hands hold and angle the exact product from the reference image cleanly above a pale quartz kitchen island with soft morning light pouring across the room while preserving the exact product shape, colors, texture, and logos unchanged.`,
  },
  {
    id: 'thl_bathroom_vanity_mirror_hold',
    number: 1357,
    name: 'Sunlit Vanity Counter Two-Hand Hold',
    descMy: 'ရေချိုးခန်း/အလှပြင်စားပွဲ မှန်ရှေ့အလင်းလှလှတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Routine ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ မျက်နှာသစ်၊ Serum၊ Haircare နှင့် Self-Care Product များ',
    bestForLabelEn: 'Skincare, Cleansers, Haircare & Self-Care Routines',
    buildPrompt: () =>
      `A crisp self-care routine close-up in a bright modern tiled bathroom vanity bathed in clean daylight where both hands gently cradle and tilt the exact product from the reference image above a stone sink counter while preserving the exact product shape, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'thl_home_office_desk_two_hand',
    number: 1358,
    name: 'Minimal Workspace Desk Two-Hand Hold',
    descMy: 'သပ်ရပ်သော အလုပ်စားပွဲပေါ်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Tech & Productivity Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['gadget', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'wellness_supplement', 'general'],
    bestForLabelMy: 'Tech Gadget၊ Desk Accessories၊ ရေဘူးနှင့် ရုံးသုံး Product များ',
    bestForLabelEn: 'Tech Gadgets, Desk Gear, Stationery & Office Essentials',
    buildPrompt: () =>
      `A clean modern workspace video above a warm walnut desk with a softly blurred monitor and plant behind where both hands hold and turn the exact product from the reference image in natural side window light while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_balcony_breeze_golden_hold',
    number: 1359,
    name: 'Golden Balcony Breeze Two-Hand Hold',
    descMy: 'နေဝင်ချိန်ရွှေရောင်အလင်းကျနေသော ဝရန်တာတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်မြှောက်ပြသသော Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Golden-Hour Aesthetic နှင့် ဖက်ရှင်/အလှကုန်/Lifestyle Product များ',
    bestForLabelEn: 'Golden-Hour Lifestyle, Beauty, Fashion & Everyday Goods',
    buildPrompt: () =>
      `A warm golden-hour lifestyle close-up on a breezy sunlit apartment balcony with soft skyline bokeh behind where both hands lift and slowly angle the exact product from the reference image into glowing late-afternoon light while keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_garden_greenery_bokeh_hold',
    number: 1360,
    name: 'Lush Garden Greenery Two-Hand Hold',
    descMy: 'စိမ်းလန်းသော ပန်းခြံသစ်ပင်နောက်ခံဝါးဝါးရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို သဘာဝဆန်ဆန်ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'wellness', 'pet', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'pet_care', 'beverage_food'],
    bestForLabelMy: 'Organic Skincare၊ ကျန်းမာရေး၊ Pet Care နှင့် သဘာဝ Product များ',
    bestForLabelEn: 'Organic Beauty, Herbal Wellness, Pet & Eco Products',
    buildPrompt: () =>
      `A fresh outdoor lifestyle close-up against softly blurred sunlit green garden foliage where two hands hold and gently rotate the exact product from the reference image in natural dappled daylight while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },

  // 1361-1370: Outdoor, Travel, Active & Creator-Perspective Two-Hand Demos
  {
    id: 'thl_beach_sunset_horizon_hold',
    number: 1361,
    name: 'Beach Sunset Horizon Two-Hand Hold',
    descMy: 'ကမ်းခြေနေဝင်ချိန် ပင်လယ်နောက်ခံရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်မြှောက်ပြသသော Vacation Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Sunscreen၊ Resort Wear၊ မျက်မှန်၊ Summer နှင့် Travel Product များ',
    bestForLabelEn: 'Sunscreen, Summer Fashion, Travel & Outdoor Products',
    buildPrompt: () =>
      `A dreamy seaside golden-hour video with softly shimmering ocean waves blurred in the background where both hands raise and gently tilt the exact product from the reference image into warm sunset light while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_car_interior_daylight_hold',
    number: 1362,
    name: 'Car Interior Daylight Two-Hand Hold',
    descMy: 'ကားအတွင်းပိုင်း သဘာဝအလင်းရောင်အောက်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော On-The-Go UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'ကားသုံးပစ္စည်း၊ On-the-Go အလှကုန်၊ Gadget နှင့် နေ့စဉ်သုံး Product များ',
    bestForLabelEn: 'Car Accessories, Portable Tech & On-The-Go Essentials',
    buildPrompt: () =>
      `An authentic on-the-go TikTok UGC clip filmed inside a clean bright car interior in soft daylight where two hands hold and steadily turn the exact product from the reference image toward the camera while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_gym_studio_workout_hold',
    number: 1363,
    name: 'Bright Fitness Studio Two-Hand Hold',
    descMy: 'အားကစားခန်းမအလင်းလှလှတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Active Lifestyle Showcase',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['wellness', 'fashion', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Protein/Supplement၊ အားကစားဝတ်စုံ၊ ရေဘူးနှင့် Fitness Gadget များ',
    bestForLabelEn: 'Supplements, Activewear, Bottles & Fitness Tech',
    buildPrompt: () =>
      `An energetic lifestyle close-up in a bright modern sunlit fitness studio with clean soft bokeh behind where both hands firmly hold and slightly rotate the exact product from the reference image in crisp natural lighting while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_hotel_suite_window_hold',
    number: 1364,
    name: 'Luxury Hotel Window Two-Hand Hold',
    descMy: 'ဟိုတယ်အခန်း မှန်ပြတင်းပေါက်ကျယ်ရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ခန့်ညားစွာကိုင်ပြသသော Travel Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Luxury Skincare၊ ရေမွှေး၊ Travel Gear နှင့် Boutique Fashion များ',
    bestForLabelEn: 'Luxury Skincare, Fragrance, Travel Gear & Fashion',
    buildPrompt: () =>
      `An aspirational travel-lifestyle shot beside sheer white curtains and a panoramic sunlit hotel window where both hands gracefully hold and angle the exact product from the reference image in glowing architectural daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_rooftop_city_sunset_hold',
    number: 1365,
    name: 'City Rooftop Sunset Two-Hand Hold',
    descMy: 'မြို့ပြ Rooftop နေဝင်ချိန်ရှုခင်းရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်မြှောက်ပြသသော Urban Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Urban Fashion၊ Tech Gadget၊ ရေမွှေးနှင့် ခေတ်မီ Lifestyle Product များ',
    bestForLabelEn: 'Urban Fashion, Tech, Fragrance & Modern Lifestyle Goods',
    buildPrompt: () =>
      `A cinematic urban lifestyle close-up on an open rooftop terrace at sunset with glowing city skyline bokeh behind where both hands hold up and subtly turn the exact product from the reference image in warm amber light while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_neckdown_creator_chest_hold',
    number: 1366,
    name: 'Faceless Creator Chest-Level Two-Hand Hold',
    descMy: 'မျက်နှာမပါဘဲ Creator ရင်ဘတ်အမြင့်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ရှေ့တည့်တည့်ကိုင်ပြသသော Faceless UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'မျက်နှာမပြဘဲ ရိုက်လိုသော Faceless Affiliate Product အားလုံး',
    bestForLabelEn: 'All Faceless Creator & Affiliate Showcase Videos',
    buildPrompt: () =>
      `A clean faceless neck-down UGC video cropped strictly below the chin showing a casually dressed creator in a bright sunlit room holding the exact product from the reference image cleanly at chest level with both hands and tilting it smoothly toward the lens while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'thl_double_palm_part_reveal',
    number: 1367,
    name: 'Hands-Parting Magic Reveal Hold',
    descMy: 'လက်နှစ်ဖက်ဖြင့် ခဏအုပ်ထားရာမှ ဖြည်းညင်းစွာဖွင့်ပြလိုက်ပြီး Product ပေါ်လာစေသော Viral Two-Hand Hook',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အစကတည်းက မျက်စိဖမ်းစားမည့် TikTok Hook Product အားလုံး',
    bestForLabelEn: 'Scroll-Stopping Viral Hook Videos for All Products',
    buildPrompt: () =>
      `A playful natural-light TikTok showcase video in a bright cream room where both hands start lightly framing the lens and smoothly part outward to cradle and present the exact product from the reference image in sharp focus while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_soft_tap_and_turn_ugc',
    number: 1368,
    name: 'ASMR Finger-Tap & Two-Hand Turn',
    descMy: 'လက်တစ်ဖက်က Product ကိုကိုင်ပြီး ကျန်လက်ချောင်းလေးဖြင့် နှစ်ချက်ခေါက်ကာ လက်နှစ်ဖက်ဖြင့်လှည့်ပြသသော TikTok ASMR Hook',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'TikTok ASMR ကြိုက်သူများအတွက် အလှကုန်၊ Gadget နှင့် ဘူး/ပုလင်း Product များ',
    bestForLabelEn: 'TikTok ASMR Beauty, Tech, Bottles & Solid Goods',
    buildPrompt: () =>
      `A viral TikTok ASMR-style UGC clip in soft natural window daylight where one hand holds the exact product from the reference image steady while the other hand gives two crisp light fingertip taps before both hands smoothly rotate it to show every angle while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'thl_hand_to_hand_pass_showcase',
    number: 1369,
    name: 'Smooth Left-to-Right Hand Pass',
    descMy: 'ဘယ်လက်မှညာလက်သို့ Product ကို ချောမွေ့စွာပြောင်းကိုင်ပြီး ရှုထောင့်စုံပြသသော Natural Motion Showcase',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'လက်တွေ့ကိုင်တွယ်ပြသလိုသော နေ့စဉ်သုံး Product အားလုံး',
    bestForLabelEn: 'All Everyday Products Needing Natural In-Hand Motion',
    buildPrompt: () =>
      `A fluid natural-light UGC video in a sunlit neutral interior where the exact product from the reference image is held in both hands, smoothly shifted from left palm to right palm and steadied again with both hands to highlight weight and detail while preserving the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'thl_sunbeam_dust_morning_hold',
    number: 1370,
    name: 'Morning Sunbeam Living Room Hold',
    descMy: 'မနက်ခင်းနေရောင်ခြည်တန်းကျနေသော ဧည့်ခန်းထဲတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ငြိမ်းချမ်းစွာကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Aesthetic Skincare၊ ရေမွှေး၊ ဖယောင်းတိုင်နှင့် Cozy Home Product များ',
    bestForLabelEn: 'Aesthetic Skincare, Fragrance, Candles & Cozy Goods',
    buildPrompt: () =>
      `A serene morning lifestyle shot with warm diagonal sunbeams streaming across a quiet sunlit room where two hands lift and gently angle the exact product from the reference image directly into the golden ray while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },

  // 1371-1380: Mood-Rich Environments, Mirrors, Nature & Evening Aesthetics
  {
    id: 'thl_rainy_window_cozy_two_hand',
    number: 1371,
    name: 'Rainy-Day Window Cozy Two-Hand Hold',
    descMy: 'မိုးစက်လေးများကပ်နေသော ပြတင်းပေါက်နောက်ခံရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို နွေးထွေးစွာကိုင်ပြသသော Mood ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Cozy Home၊ ကော်ဖီ/လက်ဖက်ရည်၊ Knitwear၊ ဖယောင်းတိုင်နှင့် Skincare များ',
    bestForLabelEn: 'Cozy Drinks, Knitwear, Candles, Home & Skincare',
    buildPrompt: () =>
      `A moody cozy lifestyle close-up beside a softly blurred rain-speckled glass window lit by gentle overcast daylight and warm indoor fill where both hands hold and turn the exact product from the reference image calmly while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_monstera_leaf_shadow_hold',
    number: 1372,
    name: 'Tropical Leaf-Shadow Wall Two-Hand Hold',
    descMy: 'နံရံပေါ်တွင် သစ်ရွက်အရိပ်လှလှကျနေသောနေရာတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Aesthetic UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Tropical/Summer Skincare၊ Linen ဖက်ရှင်နှင့် Botanical Product များ',
    bestForLabelEn: 'Botanical Skincare, Summer Fashion & Natural Goods',
    buildPrompt: () =>
      `A sunlit aesthetic lifestyle video in front of a warm cream wall patterned with gentle swaying tropical leaf shadows where both hands cradle and tilt the exact product from the reference image in clear golden daylight while keeping the exact product design, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'thl_vanity_mirror_reflection_hold',
    number: 1373,
    name: 'Mirror Reflection Two-Hand Showcase',
    descMy: 'မှန်ရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြပြီး မှန်ထဲမှတစ်ဆင့် ရှေ့နောက်အလှနှစ်ဖက်လုံးမြင်ရစေသောပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'အလှကုန်၊ ရေမွှေး၊ ဖက်ရှင်နှင့် ဒီဇိုင်းလှသော Product များ',
    bestForLabelEn: 'Beauty, Perfume, Accessories & Stylish Everyday Items',
    buildPrompt: () =>
      `An artistic natural-light lifestyle shot filmed beside a clean sunlit bedroom mirror where two hands hold and gently angle the exact product from the reference image so both the direct view and soft mirror reflection display its craftsmanship while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'thl_outdoor_street_walk_hold',
    number: 1374,
    name: 'Sunlit City Sidewalk Two-Hand Hold',
    descMy: 'မြို့တွင်းလမ်းမဘေး နေရောင်လှလှအောက်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Street Lifestyle UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Streetwear၊ Gadget၊ အိတ်၊ မျက်မှန်နှင့် Outdoor Carry Product များ',
    bestForLabelEn: 'Streetwear, Portable Tech, Accessories & Street UGC',
    buildPrompt: () =>
      `A crisp candid street-style UGC video on a bright sunlit urban boulevard with softly blurred café storefronts behind where both hands hold and turn the exact product from the reference image toward the camera in natural daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_night_city_neon_bokeh_hold',
    number: 1375,
    name: 'Night City Lights Bokeh Two-Hand Hold',
    descMy: 'ညဘက်မြို့ပြမီးရောင်ဝါးဝါး Bokeh နောက်ခံရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Night Vibe ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['gadget', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Night-Out ရေမွှေး၊ Tech Gadget၊ Audio/LED နှင့် Stylish Product များ',
    bestForLabelEn: 'Night-Out Perfumes, Tech Gadgets & Urban Night Lifestyle',
    buildPrompt: () =>
      `A vibrant evening lifestyle close-up with colorful blurred city street lights bokeh glowing softly in the distance as clean front fill light illuminates two hands holding and angling the exact product from the reference image while keeping the exact product shape, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'thl_warm_desk_lamp_evening_hold',
    number: 1376,
    name: 'Cozy Warm-Lamp Evening Two-Hand Hold',
    descMy: 'ညနေခင်းမီးအိမ်အလင်းနွေးနွေးအောက်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို အေးအေးဆေးဆေးကိုင်ပြသသော Night Routine ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'home', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Night Skincare၊ Sleep Wellness၊ မီးအိမ်/အိမ်သုံးနှင့် Cozy Product များ',
    bestForLabelEn: 'Night Routines, Sleep Wellness, Cozy Home & Gadgets',
    buildPrompt: () =>
      `A soothing evening lifestyle clip lit by a warm bedside lamp and soft balanced key light in a tidy bedroom where both hands gently hold and rotate the exact product from the reference image in calm cozy tones while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_wooden_porch_nature_hold',
    number: 1377,
    name: 'Sunlit Wooden Porch Two-Hand Hold',
    descMy: 'သဘာဝသစ်သားဝရန်တာနှင့် သစ်ပင်နောက်ခံရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Cabin/Resort Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['home', 'wellness', 'pet', 'fashion', 'beauty'],
    bestForProfiles: ['home_kitchen', 'wellness_supplement', 'pet_care', 'fashion_apparel'],
    bestForLabelMy: 'Outdoor/Resort Wear၊ Pet Product၊ Organic နှင့် Lifestyle Product များ',
    bestForLabelEn: 'Outdoor Gear, Pet Supplies, Organic & Natural Lifestyle',
    buildPrompt: () =>
      `A peaceful natural-light lifestyle close-up on a sunlit timber veranda with soft greenery out of focus behind where two hands comfortably cradle and tilt the exact product from the reference image in crisp fresh daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_coffee_shop_window_rain_hold',
    number: 1378,
    name: 'Warm Coffee Shop Booth Two-Hand Hold',
    descMy: 'ကော်ဖီဆိုင်ပြတင်းပေါက်ဘေး သစ်သားစားပွဲတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Warm Aesthetic UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Gadget၊ ဖက်ရှင် Accessories၊ အလှကုန်နှင့် နေ့စဉ်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Gadgets, Accessories, Everyday Beauty & Cafe Lifestyle',
    buildPrompt: () =>
      `An inviting coffee-shop lifestyle video by a sunlit café window with warm timber accents blurred softly behind where both hands hold and turn the exact product from the reference image above a wooden table while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_boutique_shelf_aisle_hold',
    number: 1379,
    name: 'Boutique Storefront Daylight Two-Hand Hold',
    descMy: 'သပ်ရပ်သော Boutique ဆိုင်အတွင်းပိုင်းနောက်ခံဝါးဝါးရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Shopping UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Boutique ဖက်ရှင်၊ အလှကုန်၊ အိမ်သုံးနှင့် Brand Product အားလုံး',
    bestForLabelEn: 'Boutique Finds, Beauty, Fashion & Curated Goods',
    buildPrompt: () =>
      `A polished in-store discovery clip inside a bright minimalist boutique with softly blurred neutral shelves behind where two hands hold up and smoothly rotate the exact product from the reference image in clean daylight while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_picnic_blanket_park_hold',
    number: 1380,
    name: 'Sunny Park Picnic Two-Hand Hold',
    descMy: 'နေသာသောပန်းခြံ ပျော်ပွဲစားခင်းထားသည့်နေရာတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Cheerful Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness', 'pet'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'အစားအသောက်၊ Sunscreen၊ နွေရာသီဖက်ရှင်နှင့် Outdoor Product များ',
    bestForLabelEn: 'Drinks, Snacks, Sunscreen, Summer & Pet Products',
    buildPrompt: () =>
      `A cheerful sunny weekend lifestyle shot above a woven cream picnic blanket on lush sunlit grass where both hands lift and turn the exact product from the reference image in bright open daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },

  // 1381-1390: Relatable Daily Routines, Clean Walls, Wardrobe & Travel Vibes
  {
    id: 'thl_minimal_white_wall_ugc_hold',
    number: 1381,
    name: 'Bright Home Wall Clean UGC Two-Hand Hold',
    descMy: 'အိမ်တွင်းနံရံဖြူသန့်သန့်ရှေ့တွင် သဘာဝအလင်းဖြင့် လက်နှစ်ဖက်က Product ကို ရှင်းရှင်းလင်းလင်းကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ရှင်းလင်းပြီး ယုံကြည်စိတ်ချရသော TikTok Affiliate Product အားလုံး',
    bestForLabelEn: 'All Clean Everyday Affiliate & UGC Product Clips',
    buildPrompt: () =>
      `A clean natural-light UGC clip filmed in front of a softly lit matte off-white apartment wall where both hands hold the exact product from the reference image clearly in center frame and angle it gently side to side while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_aesthetic_bookshelf_study_hold',
    number: 1382,
    name: 'Aesthetic Study Shelf Two-Hand Hold',
    descMy: 'စာအုပ်စင်နှင့် စာကြည့်စားပွဲနောက်ခံရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Student/Creator Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['gadget', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'wellness_supplement', 'general'],
    bestForLabelMy: 'ကျောင်းသား/ရုံးဝန်ထမ်းသုံး Gadget၊ စာရေးကိရိယာနှင့် Desk Product များ',
    bestForLabelEn: 'Study Tech, Desk Essentials, Stationery & Everyday Goods',
    buildPrompt: () =>
      `A cozy sunlit study-room lifestyle clip with a tidy wooden bookshelf blurred softly in the background where two hands hold and gently inspect the exact product from the reference image in natural window light while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_poolside_resort_sunlight_hold',
    number: 1383,
    name: 'Poolside Resort Sunlight Two-Hand Hold',
    descMy: 'ရေကူးကန်ဘေး နေရောင်တောက်ပသော Resort နောက်ခံရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Summer ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Sunscreen၊ Skincare၊ Resort Wear၊ မျက်မှန်နှင့် Summer Product များ',
    bestForLabelEn: 'Sunscreen, Summer Beauty, Resort Wear & Waterproof Tech',
    buildPrompt: () =>
      `A bright vacation lifestyle close-up beside a sparkling turquoise resort pool softly blurred behind where both hands hold up and gently turn the exact product from the reference image in crisp summer sunshine while keeping the exact product design, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'thl_spa_stone_steam_calm_hold',
    number: 1384,
    name: 'Calm Spa Sanctuary Two-Hand Hold',
    descMy: 'အေးချမ်းသော Spa ကျောက်နံရံနှင့် သစ်သားနောက်ခံရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ငြိမ်းချမ်းစွာကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Spa Skincare၊ Essential Oil၊ Body Care နှင့် Wellness Product များ',
    bestForLabelEn: 'Spa Skincare, Body Care, Aromatherapy & Wellness',
    buildPrompt: () =>
      `A tranquil spa-inspired lifestyle shot with warm travertine stone and soft bamboo accents blurred behind where two hands calmly cradle and tilt the exact product from the reference image in gentle diffused daylight while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_bedside_nightstand_routine_hold',
    number: 1385,
    name: 'Bedside Nightstand Routine Two-Hand Hold',
    descMy: 'အိပ်ရာဘေးစားပွဲလေးအထက်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Morning/Night Routine UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Night Cream၊ Lip Balm၊ Charger၊ Sleep Aid နှင့် Bedside Product များ',
    bestForLabelEn: 'Night Skincare, Chargers, Lamps & Bedside Essentials',
    buildPrompt: () =>
      `An authentic daily-routine close-up above a tidy wooden nightstand in soft bedroom daylight where both hands gently hold and rotate the exact product from the reference image cleanly toward the camera while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_closet_wardrobe_ootd_hold',
    number: 1386,
    name: 'Walk-In Wardrobe OOTD Two-Hand Hold',
    descMy: 'အဝတ်ဗီရိုနှင့် အဝတ်တန်းနောက်ခံဝါးဝါးရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Fashion UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['fashion', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'အဝတ်အစား၊ အိတ်၊ ဖိနပ်၊ ရေမွှေးနှင့် OOTD ဖက်ရှင် Product များ',
    bestForLabelEn: 'Apparel, Handbags, Footwear, Perfume & OOTD Finds',
    buildPrompt: () =>
      `A stylish dressing-room UGC video with neatly hung neutral garments softly blurred in the background where two hands hold and turn the exact product from the reference image in bright flattering natural light while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_travel_airport_lounge_hold',
    number: 1387,
    name: 'Travel Lounge Window Two-Hand Hold',
    descMy: 'ခရီးသွား Lounge ပြတင်းပေါက်အလင်းလှလှရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Jet-Set Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Travel-Size အလှကုန်၊ Powerbank၊ Headphone နှင့် ခရီးဆောင် Product များ',
    bestForLabelEn: 'Travel Essentials, Powerbanks, Audio & Carry-On Gear',
    buildPrompt: () =>
      `A sleek travel-lifestyle close-up in a bright modern airport lounge with panoramic sunlit windows blurred behind where both hands hold and gently angle the exact product from the reference image toward the camera while keeping the exact product design, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'thl_flower_market_daylight_hold',
    number: 1388,
    name: 'Fresh Floral Daylight Two-Hand Hold',
    descMy: 'လတ်ဆတ်သောပန်းပွင့်လေးများ နောက်ခံဝါးဝါးရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Feminine Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'ရေမွှေး၊ ပန်းရနံ့ Skincare၊ ဖက်ရှင်နှင့် လက်ဆောင်ပေးရန် Product များ',
    bestForLabelEn: 'Floral Perfumes, Beauty, Gifts & Feminine Lifestyle',
    buildPrompt: () =>
      `A charming sunlit lifestyle close-up with soft pastel bouquets blurred gently in the background where two hands gracefully hold and turn the exact product from the reference image in airy morning daylight while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_sunset_balcony_silhouette_hold',
    number: 1389,
    name: 'Warm Sunset Rim-Glow Two-Hand Hold',
    descMy: 'နေဝင်ချိန်ရွှေဝါရောင်အလင်းတန်းက Product အနားသပ်ကိုလင်းစေသည့် လက်နှစ်ဖက်ကိုင်ပြသမှုပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Romantic/Cinematic Mood နှင့် Lifestyle Product အားလုံး',
    bestForLabelEn: 'Warm Sunset Lifestyle Clips for All Products',
    buildPrompt: () =>
      `A glowing sunset lifestyle shot outdoors where warm golden backlight outlines the edges of two hands holding the exact product from the reference image while soft natural bounce light keeps the front crystal clear, preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_casual_oversized_sleeve_hold',
    number: 1390,
    name: 'Cozy Knit-Sleeve Two-Hand Hold',
    descMy: 'နွေးထွေးသော ဆွယ်တာလက်ရှည်ဝတ်ထားသည့် လက်နှစ်ဖက်ဖြင့် Product ကို ချစ်စရာကောင်းအောင် ကိုင်ပြသသော Cozy UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Cozy Skincare၊ Lip Care၊ ဖယောင်းတိုင်၊ ကော်ဖီခွက်နှင့် Gift Product များ',
    bestForLabelEn: 'Cozy Skincare, Lip Care, Mugs, Candles & Seasonal Goods',
    buildPrompt: () =>
      `An endearing cozy-aesthetic UGC video in soft window light where two hands peeking from soft cream ribbed knit sleeves gently cradle and tilt the exact product from the reference image toward the camera while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },

  // 1391-1400: High-Converting POV Demos, True-Color Checks & #1400 Master UGC Finale
  {
    id: 'thl_first_person_pov_walk_hold',
    number: 1391,
    name: 'First-Person POV Two-Hand Hold',
    descMy: 'ကိုယ်တိုင်ကိုင်ကြည့်နေသလို First-Person POV ရှုထောင့်မှ လက်နှစ်ဖက်ဖြင့် Product ကို လှည့်ကြည့်ပြသသောပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ဝယ်သူကိုယ်တိုင်ကိုင်ကြည့်နေသလို ခံစားရစေမည့် Product အားလုံး',
    bestForLabelEn: 'Immersive First-Person POV Clips for All Products',
    buildPrompt: () =>
      `An immersive first-person POV lifestyle clip in a bright sunlit home where both hands hold the exact product from the reference image naturally in front of the viewer and smoothly tilt it left and right to inspect every detail while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_overhead_lap_casual_review',
    number: 1392,
    name: 'Seated Natural-Light Casual Two-Hand Review',
    descMy: 'အေးအေးဆေးဆေးထိုင်ရင်း သဘာဝအလင်းအောက်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို အနီးကပ်စစ်ပြသသော Review ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Honest Review နှင့် Real-User Feeling ပေးလိုသော Product အားလုံး',
    bestForLabelEn: 'Honest Review & Real-Buyer UGC Clips',
    buildPrompt: () =>
      `An organic unscripted-feel UGC review video filmed from a slightly high seated angle in bright natural room daylight where both hands comfortably hold, turn, and show the exact product from the reference image with genuine clarity while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'thl_side_window_true_color_hold',
    number: 1393,
    name: 'True-Color Daylight Window Two-Hand Proof',
    descMy: 'Filter မပါဘဲ ပြတင်းပေါက်သဘာဝအလင်းအောက်တွင် လက်နှစ်ဖက်ဖြင့် Product အရောင်အမှန်ကို ပြသသော Trust UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'အရောင်အမှန်အရေးကြီးသော အလှကုန်၊ နှုတ်ခမ်းနီ၊ ဖက်ရှင်နှင့် Product များ',
    bestForLabelEn: 'Color-Critical Makeup, Apparel, Home & Accessories',
    buildPrompt: () =>
      `A clean no-filter natural-daylight proof video directly beside a sheer-curtained window where two hands hold and slowly angle the exact product from the reference image to demonstrate authentic true-to-life color and finish while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_quick_angle_show_both_sides',
    number: 1394,
    name: 'Snappy 3-Angle Two-Hand TikTok Demo',
    descMy: 'အရှေ့၊ ဘေးနှင့် အနောက် ရှုထောင့် ၃ မျိုးကို လက်နှစ်ဖက်ဖြင့် သွက်လက်ချောမွေ့စွာ လှည့်ပြသသော TikTok Showcase',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'စက္ကန့်ပိုင်းအတွင်း အပြည့်အစုံပြလိုသော TikTok Shop Product အားလုံး',
    bestForLabelEn: 'Fast-Paced Multi-Angle TikTok Shop Product Demos',
    buildPrompt: () =>
      `An engaging crisp-paced TikTok UGC demo in a sunlit bright room where both hands hold the exact product from the reference image and briskly yet smoothly showcase its front, side contour, and rear detail in clear natural daylight while keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_friends_recommendation_pass',
    number: 1395,
    name: 'Bestie Recommendation Two-Hand Offer',
    descMy: 'သူငယ်ချင်းကို ညွှန်းပေးသလို ကင်မရာရှေ့သို့ လက်နှစ်ဖက်ဖြင့် Product ကို ဖော်ရွေစွာကမ်းပြသသော UGC Hook',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Word-of-Mouth Style နှင့် Viral Recommend Product အားလုံး',
    bestForLabelEn: 'Friendly Recommendation & Word-of-Mouth UGC Ads',
    buildPrompt: () =>
      `A friendly warm UGC hook video in a bright sunlit living space where both hands gently extend the exact product from the reference image toward the viewer as if sharing a favorite find with a close friend, holding steady in crisp focus while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'thl_morning_routine_counter_hold',
    number: 1396,
    name: 'Clean Morning Routine Two-Hand Hold',
    descMy: 'မနက်ခင်း Routine စတင်ချိန် အလင်းလှလှအောက်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Fresh Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Morning Skincare၊ ဗီတာမင်၊ ကော်ဖီနှင့် နေ့စဉ်မနက်သုံး Product များ',
    bestForLabelEn: 'Morning Skincare, Vitamins, Drinks & Daily Staples',
    buildPrompt: () =>
      `A bright uplifting morning-routine lifestyle clip in a sunlit white interior where two clean hands lift and gently angle the exact product from the reference image into crisp early daylight above a clean stone counter while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_evening_winddown_cozy_hold',
    number: 1397,
    name: 'Evening Self-Care Wind-Down Hold',
    descMy: 'ညနေခင်းအနားယူချိန် အလင်းနွေးနွေးတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ညင်သာစွာကိုင်ပြသသော Relaxing UGC ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'Self-Care၊ Aromatherapy၊ Night Skincare နှင့် Relaxing Product များ',
    bestForLabelEn: 'Evening Self-Care, Wellness, Candles & Home Comfort',
    buildPrompt: () =>
      `A calming wind-down lifestyle video in a softly lit warm evening room where both hands gently hold and rotate the exact product from the reference image with unhurried peaceful movement while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_golden_meadow_breeze_hold',
    number: 1398,
    name: 'Golden Field Breeze Two-Hand Hold',
    descMy: 'နေဝင်ချိန်ရွှေရောင်မြက်ခင်းနောက်ခံဝါးဝါးရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်မြှောက်ပြသသော Dreamy Outdoor ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Organic Beauty၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Outdoor Lifestyle Product များ',
    bestForLabelEn: 'Organic Beauty, Fragrance, Fashion & Nature Lifestyle',
    buildPrompt: () =>
      `A dreamy cinematic outdoor lifestyle close-up against a softly blurred golden-hour meadow swaying in the breeze where both hands raise and gently turn the exact product from the reference image in warm glowing sunlight while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_urban_cafe_patio_ugc_hold',
    number: 1399,
    name: 'Sunlit Cafe Patio Two-Hand Showcase',
    descMy: 'နေရောင်လှလှကျနေသော Cafe Patio အပြင်ဘက်စားပွဲတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Chic Lifestyle ပုံစံ',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Chic Lifestyle၊ ဖက်ရှင်၊ Gadget နှင့် နေ့စဉ်သုံး Product အားလုံး',
    bestForLabelEn: 'Chic Cafe Patio Lifestyle Clips for All Products',
    buildPrompt: () =>
      `A bright Mediterranean-vibe outdoor café patio clip with warm limestone and sunlit greenery softly blurred behind where two hands hold and smoothly angle the exact product from the reference image in crisp natural daylight while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'thl_viral_ugc_two_hand_master',
    number: 1400,
    name: 'Viral UGC #1400 Two-Hand Master Showcase',
    descMy: 'သဘာဝနေရောင်အောက်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ချောမွေ့စွာတင်ပြ၊ လှည့်ပြပြီး အနီးကပ်ပြသသော #1400 Hero UGC',
    styleCategory: 'two_hand_lifestyle_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'High-Converting TikTok Shop & Reels Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'All High-Converting TikTok Shop & Reels Lifestyle Ads',
    buildPrompt: () =>
      `A high-converting sunlit lifestyle UGC showcase in a clean bright modern room where both hands lift the exact product from the reference image into crisp foreground focus, smoothly rotate it to display true real-world quality and light reflection, and pause steadily while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
];
