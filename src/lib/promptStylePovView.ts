import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type PovViewPromptStyleId =
  | 'pov_eye_level_pickup_desk'
  | 'pov_morning_bedside_reach'
  | 'pov_sunlit_window_inspect'
  | 'pov_cafe_table_first_look'
  | 'pov_tote_bag_pullout_reveal'
  | 'pov_vanity_mirror_routine'
  | 'pov_kitchen_counter_grab'
  | 'pov_sofa_cozy_close_look'
  | 'pov_city_sidewalk_walk_hold'
  | 'pov_car_dashboard_seat_view'
  | 'pov_boutique_shelf_discovery'
  | 'pov_office_laptop_desk_reach'
  | 'pov_balcony_sunrise_raise'
  | 'pov_garden_patio_daylight_pov'
  | 'pov_beach_walk_sunset_pov'
  | 'pov_gym_locker_bench_grab'
  | 'pov_hotel_bed_travel_pov'
  | 'pov_airport_window_gate_pov'
  | 'pov_rainy_window_tea_pov'
  | 'pov_night_street_neon_pov'
  | 'pov_mirror_selfie_hold_pov'
  | 'pov_closet_rack_pick_pov'
  | 'pov_bathroom_sink_splash_pov'
  | 'pov_study_lamp_late_night_pov'
  | 'pov_rooftop_breeze_horizon_pov'
  | 'pov_park_bench_shade_pov'
  | 'pov_train_window_scenery_pov'
  | 'pov_library_quiet_table_pov'
  | 'pov_art_gallery_light_pov'
  | 'pov_minimal_marble_counter_pov'
  | 'pov_asmr_close_eye_tap_pov'
  | 'pov_slow_360_wrist_turn_pov'
  | 'pov_lens_lean_in_detail_pov'
  | 'pov_look_down_outfit_pair_pov'
  | 'pov_handbag_essentials_check_pov'
  | 'pov_doorway_leaving_home_pov'
  | 'pov_evening_sofa_lamp_pov'
  | 'pov_sunday_market_stroll_pov'
  | 'pov_poolside_lounger_sun_pov'
  | 'pov_spa_towel_tray_pickup_pov'
  | 'pov_camping_tent_morning_pov'
  | 'pov_picnic_meadow_spread_pov'
  | 'pov_elevator_mirror_check_pov'
  | 'pov_bookstore_corner_find_pov'
  | 'pov_bakery_coffee_bar_pov'
  | 'pov_golden_hour_window_tilt_pov'
  | 'pov_clean_studio_eyeline_pov'
  | 'pov_friend_handover_catch_pov'
  | 'pov_tiktok_viral_holy_grail_pov'
  | 'pov_master_immersive_1450_pov';

export interface PovViewReadyMadePromptStyle {
  id: PovViewPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'first_person_pov_showcase';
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

export const POV_VIEW_READY_MADE_PROMPT_STYLES: PovViewReadyMadePromptStyle[] = [
  // 1401-1410: Core Everyday First-Person POV Pickups & Home Routines
  {
    id: 'pov_eye_level_pickup_desk',
    number: 1401,
    name: 'POV Desk Pick-Up & Close Look',
    descMy: 'ကိုယ်တိုင်မျက်လုံးဖြင့်ကြည့်နေသလို စားပွဲပေါ်မှ Product ကို ကောက်ယူပြီး အနီးကပ်စစ်ကြည့်သည့် First-Person POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok POV & Relatable Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'All Products for Immersive First-Person POV Clips',
    buildPrompt: () =>
      `An immersive first-person POV video filmed directly through the viewer's eyes looking down at a sunlit oak desk as hands reach forward, pick up the exact product from the reference image, and tilt it gently toward eye level in soft daylight while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_morning_bedside_reach',
    number: 1402,
    name: 'POV Morning Bedside Reach',
    descMy: 'မနက်အိပ်ရာနိုးချိန် ခုတင်ဘေးစားပွဲမှ Product ကို ကိုယ်တိုင်လှမ်းယူကြည့်သည့် Morning Routine POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Skincare၊ Lip Balm၊ ဗီတာမင်၊ ဖုန်း/Gadget နှင့် မနက်သုံး Product များ',
    bestForLabelEn: 'Morning Skincare, Supplements, Tech & Bedside Staples',
    buildPrompt: () =>
      `A cozy first-person POV morning-routine shot seen through the wearer's eyes sitting up in bright sunlit linen bedding, reaching over to a warm wooden nightstand to lift the exact product from the reference image into crisp morning window light while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pov_sunlit_window_inspect',
    number: 1403,
    name: 'POV Sunlit Window Daylight Inspect',
    descMy: 'ပြတင်းပေါက်နေရောင်အောက်သို့ ကိုယ်တိုင်ကိုင်မြှောက်ပြီး အရောင်နှင့်အသားကို အနီးကပ်ကြည့်သည့် Eye-Level POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရောင်အမှန်နှင့် Detail ကြည်လင်စွာပြလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products Needing True-Color Daylight POV Proof',
    buildPrompt: () =>
      `A crystal-clear eye-level first-person POV shot looking toward a bright sheer-curtained window as hands raise the exact product from the reference image into soft natural sunbeams and slowly turn it to inspect every surface detail while keeping the exact product design, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'pov_cafe_table_first_look',
    number: 1404,
    name: 'POV Cafe Table Aesthetic Hold',
    descMy: 'ကော်ဖီဆိုင်စားပွဲတွင် ထိုင်နေရင်း ကိုယ်တိုင်မြင်ရသည့်ရှုထောင့်မှ Product ကို ကိုင်ကြည့်ပြသသော Cafe POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Everyday Carry အလှကုန်၊ Gadget၊ ဖက်ရှင်နှင့် Cafe Lifestyle Product များ',
    bestForLabelEn: 'Cafe Lifestyle, Cosmetics, Portable Tech & Accessories',
    buildPrompt: () =>
      `A stylish first-person POV shot from a seated cafe perspective looking down at a sunlit marble bistro table beside an iced coffee as hands pick up and angle the exact product from the reference image cleanly in soft daylight while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_tote_bag_pullout_reveal',
    number: 1405,
    name: 'POV What-Is-In-My-Bag Pull-Out',
    descMy: 'ကိုယ်တိုင်လွယ်အိတ်ထဲသို့ လက်နှိုက်ပြီး နေ့စဉ်မပါမဖြစ် Product ကို ထုတ်ပြသည့် What-in-my-bag POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'အိတ်ထဲအမြဲဆောင်ထားရသော အလှကုန်၊ ရေမွှေး၊ Gadget နှင့် နေ့စဉ်သုံးများ',
    bestForLabelEn: 'Everyday-Carry Beauty, Fragrance, Gadgets & Bag Staples',
    buildPrompt: () =>
      `A relatable first-person POV clip looking down into an open neutral canvas tote bag on a sunlit bench as hands reach inside, pull out the exact product from the reference image, and hold it cleanly up in natural daylight while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_vanity_mirror_routine',
    number: 1406,
    name: 'POV Vanity Counter Self-Care Pick',
    descMy: 'အလှပြင်စားပွဲပေါ်မှ Product ကို ကိုယ်တိုင်လှမ်းယူပြီး မှန်ရှေ့အလင်းတွင် စစ်ကြည့်သည့် GRWM POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ Makeup၊ ရေမွှေး၊ Haircare နှင့် GRWM Product များ',
    bestForLabelEn: 'Skincare, Cosmetics, Fragrance & GRWM Routines',
    buildPrompt: () =>
      `A bright GRWM first-person POV video looking down at a tidy marble vanity counter in soft daylight as hands lift the exact product from the reference image from a ceramic tray and angle it cleanly into eye-level focus while preserving the exact product shape, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'pov_kitchen_counter_grab',
    number: 1407,
    name: 'POV Bright Kitchen Counter Grab',
    descMy: 'မီးဖိုချောင်ကောင်တာပေါ်မှ Product ကို ကိုယ်တိုင်လက်လှမ်းယူပြီး ကြည့်ပြသည့် Home POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['home', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'မီးဖိုချောင်သုံး၊ အစားအသောက်၊ ဗီတာမင်နှင့် အိမ်သုံး Product များ',
    bestForLabelEn: 'Kitchen Essentials, Drinks, Supplements & Home Tools',
    buildPrompt: () =>
      `A fresh sunlit first-person POV shot walking up to a clean white quartz kitchen counter as hands reach out, pick up the exact product from the reference image, and turn it gently in warm morning light while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_sofa_cozy_close_look',
    number: 1408,
    name: 'POV Cozy Sofa Lounge Inspect',
    descMy: 'ဆိုဖာပေါ်တွင် အေးအေးဆေးဆေးထိုင်ရင်း ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို အနီးကပ်ကိုင်ကြည့်သည့် Cozy POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အိမ်သုံး၊ Gadget၊ ဖက်ရှင်နှင့် Honest UGC Product အားလုံး',
    bestForLabelEn: 'Cozy Home, Tech, Fashion & Honest Review POVs',
    buildPrompt: () =>
      `A relaxed first-person POV shot from a cozy linen sofa looking down toward the lap in soft afternoon window light as hands comfortably hold and slowly rotate the exact product from the reference image to examine every detail while keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_city_sidewalk_walk_hold',
    number: 1409,
    name: 'POV Sunlit City Street Walk Hold',
    descMy: 'မြို့တွင်းလမ်းလျှောက်နေရင်း ကိုယ်တိုင်မျက်လုံးရှုထောင့်မှ လက်ထဲရှိ Product ကို မြှောက်ကြည့်သည့် Street POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Streetwear၊ Gadget၊ အချိုရည်၊ မျက်မှန်နှင့် Outdoor Carry Product များ',
    bestForLabelEn: 'Streetwear, Portable Gadgets, Drinks & Urban Carry',
    buildPrompt: () =>
      `A dynamic first-person POV walking video down a bright tree-lined city sidewalk with softly blurred storefronts moving ahead as hands raise the exact product from the reference image cleanly into eye-level view in crisp daylight while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_car_dashboard_seat_view',
    number: 1410,
    name: 'POV Passenger Seat Daylight Hold',
    descMy: 'ကားထဲတွင်ထိုင်နေရင်း ကိုယ်တိုင်ရှုထောင့်မှ Product ကို ကောက်ယူကြည့်ပြသည့် On-The-Go Car POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'ကားသုံးပစ္စည်း၊ Portable Gadget၊ အလှကုန်နှင့် Travel Product များ',
    bestForLabelEn: 'Car Accessories, Portable Tech & On-The-Go Beauty',
    buildPrompt: () =>
      `An authentic first-person POV clip from inside a clean modern car cabin bathed in natural window daylight as hands lift the exact product from the reference image cleanly into foreground view and angle it slightly toward the light while keeping the exact product shape, colors, and logos completely unchanged.`,
  },

  // 1411-1420: Shopping Discovery, Travel, Nature & Atmospheric POV Worlds
  {
    id: 'pov_boutique_shelf_discovery',
    number: 1411,
    name: 'POV Boutique Shelf Discovery Pick',
    descMy: 'Boutique ဆိုင်စင်ပေါ်မှ Product ကို ကိုယ်တိုင်တွေ့ရှိပြီး လှမ်းကောက်ကြည့်လိုက်သည့် Shopping Find POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hidden Gem နှင့် Shopping Discovery Style Product အားလုံး',
    bestForLabelEn: 'Boutique Finds & Hidden-Gem Discovery Videos',
    buildPrompt: () =>
      `An exciting first-person POV shopping discovery shot gliding smoothly toward a sunlit minimalist boutique display shelf as hands reach out, lift the exact product from the reference image off the stone ledge, and bring it close to eye level while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_office_laptop_desk_reach',
    number: 1412,
    name: 'POV Workday Desk Side Reach',
    descMy: 'အလုပ်စားပွဲ Laptop ဘေးမှ Product ကို ကိုယ်တိုင်လှမ်းကိုင်ပြီး ကြည့်ပြသည့် Productivity Desk POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['gadget', 'home', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'Desk Gadget၊ ရုံးသုံးပစ္စည်း၊ Hand Cream၊ ရေဘူးနှင့် Productivity Product များ',
    bestForLabelEn: 'Desk Tech, Office Staples, Hand Care & Tumblers',
    buildPrompt: () =>
      `A clean first-person POV workspace shot seated behind a minimalist walnut desk beside a softly blurred laptop as hands reach over to pick up and tilt the exact product from the reference image in bright window light while preserving the exact product geometry, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_balcony_sunrise_raise',
    number: 1413,
    name: 'POV Balcony Sunrise Horizon Hold',
    descMy: 'မနက်နေထွက်ချိန် ဝရန်တာတွင်ရပ်ရင်း ကိုယ်တိုင်မျက်လုံးရှုထောင့်မှ Product ကို မြှောက်ကြည့်သည့် Sunrise POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Aesthetic Morning၊ Skincare၊ ဖက်ရှင်နှင့် Lifestyle Product အားလုံး',
    bestForLabelEn: 'Sunrise Aesthetic, Beauty, Fashion & Lifestyle Clips',
    buildPrompt: () =>
      `A serene first-person POV clip stepping out onto a sunlit apartment balcony at sunrise with soft pastel sky ahead as hands raise the exact product from the reference image into warm golden morning light and rotate it gently while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_garden_patio_daylight_pov',
    number: 1414,
    name: 'POV Sunlit Garden Patio Hold',
    descMy: 'သစ်ပင်ပန်းမန်စိမ်းလန်းသော ဥယျာဉ်ထဲလျှောက်ရင်း ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကြည့်ပြသည့် Garden POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'wellness', 'pet', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'pet_care', 'fashion_apparel'],
    bestForLabelMy: 'Organic Skincare၊ ကျန်းမာရေး၊ Pet Care နှင့် သဘာဝဆန် Product များ',
    bestForLabelEn: 'Botanical Beauty, Wellness, Pet & Natural Products',
    buildPrompt: () =>
      `A refreshing first-person POV shot standing in a sun-dappled lush backyard garden with soft green foliage ahead as hands lift the exact product from the reference image into natural eye-level daylight and tilt it smoothly while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_beach_walk_sunset_pov',
    number: 1415,
    name: 'POV Beach Shoreline Sunset Hold',
    descMy: 'ကမ်းခြေနေဝင်ချိန် ပင်လယ်ဘက်ကြည့်ရင်း ကိုယ်တိုင်လက်ထဲမှ Product ကို မြှောက်ပြသည့် Seaside POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Sunscreen၊ Summer ဖက်ရှင်၊ မျက်မှန်၊ Vacation နှင့် Travel Product များ',
    bestForLabelEn: 'Sunscreen, Summer Fashion, Drinks & Vacation Essentials',
    buildPrompt: () =>
      `A dreamy first-person POV seaside shot looking out across gentle golden-hour ocean waves as hands lift the exact product from the reference image into warm sunset glow and turn it softly in crisp coastal light while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_gym_locker_bench_grab',
    number: 1416,
    name: 'POV Gym Bag Bench Grab',
    descMy: 'Gym ထဲတွင် ခုံတန်းပေါ်မှ Product ကို ကိုယ်တိုင်လှမ်းကောက်ကြည့်သည့် Workout Routine POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['wellness', 'fashion', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Gym Wear၊ Supplement၊ Shaker/ရေဘူးနှင့် Fitness Tech Product များ',
    bestForLabelEn: 'Activewear, Supplements, Bottles & Fitness Tech',
    buildPrompt: () =>
      `An energetic first-person POV clip in a bright modern sunlit gym looking down at a clean wooden bench beside a gym bag as hands grab the exact product from the reference image and lift it cleanly into eye-level focus while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_hotel_bed_travel_pov',
    number: 1417,
    name: 'POV Hotel Suite Check-In Hold',
    descMy: 'ဟိုတယ်အခန်းရောက်ချိန် ပြတင်းပေါက်ရှုခင်းရှေ့တွင် ကိုယ်တိုင်ရှုထောင့်မှ Product ကို ကိုင်ပြသည့် Travel POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Luxury Skincare၊ ရေမွှေး၊ Travel Gear နှင့် Vacation ဖက်ရှင်များ',
    bestForLabelEn: 'Luxury Travel Essentials, Fragrance, Beauty & Tech',
    buildPrompt: () =>
      `An elevated first-person POV travel shot entering a sunlit luxury hotel suite with crisp white bedding and city views ahead as hands hold up and subtly angle the exact product from the reference image in clear daylight while keeping the exact product shape, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'pov_airport_window_gate_pov',
    number: 1418,
    name: 'POV Airport Window Boarding Wait',
    descMy: 'လေဆိပ်ပြတင်းပေါက်ဘေး ခရီးစောင့်နေရင်း ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်ပြသည့် Travel Gate POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Headphone၊ Powerbank၊ Travel Skincare နှင့် Carry-On Product များ',
    bestForLabelEn: 'Audio Gear, Powerbanks, Travel Skincare & Carry-Ons',
    buildPrompt: () =>
      `A sleek first-person POV travel clip seated beside a tall sunlit airport lounge window looking out at soft tarmac light as hands lift and gently rotate the exact product from the reference image at eye level while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_rainy_window_tea_pov',
    number: 1419,
    name: 'POV Rainy Window Cozy Hold',
    descMy: 'မိုးရွာနေသော ပြတင်းပေါက်ဘေးထိုင်ရင်း ကိုယ်တိုင်မျက်လုံးရှုထောင့်မှ Product ကို ကိုင်ကြည့်သည့် Rainy-Day POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Cozy Home၊ ဖယောင်းတိုင်၊ ကော်ဖီ/လက်ဖက်ရည်၊ Knitwear နှင့် Skincare များ',
    bestForLabelEn: 'Cozy Home, Candles, Warm Drinks, Knitwear & Skincare',
    buildPrompt: () =>
      `A soothing first-person POV rainy-day clip looking toward a softly rain-streaked apartment window with warm indoor lighting as hands comfortably lift and inspect the exact product from the reference image in calm focus while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_night_street_neon_pov',
    number: 1420,
    name: 'POV Night City Stroll Neon Hold',
    descMy: 'ညဘက်မြို့တွင်းမီးရောင်စုံလမ်းပေါ်လျှောက်ရင်း ကိုယ်တိုင်ရှုထောင့်မှ Product ကို မြှောက်ကြည့်သည့် Night POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['gadget', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Tech Gadget၊ Night-Out ရေမွှေး၊ Streetwear နှင့် Stylish Product များ',
    bestForLabelEn: 'Tech Gadgets, Night-Out Perfumes & Urban Accessories',
    buildPrompt: () =>
      `A stylish first-person POV evening walk along a softly glowing downtown street with colorful storefront bokeh ahead as hands lift the exact product from the reference image into clear soft front lighting and turn it smoothly while keeping the exact product design, colors, and logos completely unchanged.`,
  },

  // 1421-1430: Mirror, Wardrobe, Commute, Study & Aesthetic Interior POVs
  {
    id: 'pov_mirror_selfie_hold_pov',
    number: 1421,
    name: 'POV Full-Mirror Aesthetic Hold',
    descMy: 'မှန်ရှေ့ရပ်ပြီး ကိုယ်တိုင်မြင်ရသလို Product ကို မှန်ဘက်သို့ ကိုင်ပြသည့် Mirror POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry', 'electronics_gadget'],
    bestForLabelMy: 'ဖက်ရှင်၊ ဖုန်းကာဗာ/Gadget၊ ရေမွှေးနှင့် Aesthetic Beauty Product များ',
    bestForLabelEn: 'Fashion, Phone Cases, Perfumes & Aesthetic Beauty',
    buildPrompt: () =>
      `An authentic first-person POV shot standing in front of a bright sunlit dressing mirror where hands hold the exact product from the reference image smoothly at chest height so crisp natural light highlights every detail while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_closet_rack_pick_pov',
    number: 1422,
    name: 'POV Wardrobe Rack Outfit Pick',
    descMy: 'အဝတ်တန်းရှေ့တွင်ရပ်ပြီး ကိုယ်တိုင်လက်လှမ်း၍ Product ကို ရွေးထုတ်ကြည့်သည့် Wardrobe POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['fashion', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'အဝတ်အစား၊ ဂါဝန်၊ ရှပ်၊ အိတ်နှင့် ဖက်ရှင် Accessories များ',
    bestForLabelEn: 'Clothing, Dresses, Shirts, Bags & Wardrobe Pieces',
    buildPrompt: () =>
      `A crisp first-person POV wardrobe clip facing a sunlit neutral boutique clothing rack as hands reach forward, select and bring the exact product from the reference image closer to eye level to admire its texture and color while preserving the exact product design, stitching, colors, and logos unchanged.`,
  },
  {
    id: 'pov_bathroom_sink_splash_pov',
    number: 1423,
    name: 'POV Clean Bathroom Shelf Pick',
    descMy: 'သပ်ရပ်လင်းထင်းသော ရေချိုးခန်းစင်ပေါ်မှ Product ကို ကိုယ်တိုင်လှမ်းယူကြည့်သည့် Skincare Routine POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'မျက်နှာသစ်၊ Serum၊ Lotion၊ Body Wash နှင့် Oral/Bath Care Product များ',
    bestForLabelEn: 'Cleansers, Serums, Body Care & Bath Essentials',
    buildPrompt: () =>
      `A clean bright first-person POV routine shot facing a sunlit stone bathroom vanity as hands pick up the exact product from the reference image beside a minimalist faucet and angle it cleanly into crisp natural daylight while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_study_lamp_late_night_pov',
    number: 1424,
    name: 'POV Cozy Study Lamp Desk Look',
    descMy: 'ညဘက်စာကြည့်မီးအိမ်အလင်းနွေးနွေးအောက်တွင် စားပွဲပေါ်မှ Product ကို ကိုယ်တိုင်ကောက်ကြည့်သည့် Study POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['gadget', 'home', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'စာကြည့်မီးအိမ်၊ Gadget၊ စာရေးကိရိယာ၊ Night Care နှင့် Desk Product များ',
    bestForLabelEn: 'Study Gadgets, Stationery, Night Care & Desk Finds',
    buildPrompt: () =>
      `A warm focused first-person POV evening study clip looking down at a neat wooden desk illuminated by a soft amber desk lamp as hands lift and slowly turn the exact product from the reference image into clear balanced light while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_rooftop_breeze_horizon_pov',
    number: 1425,
    name: 'POV Rooftop Sunset Skyline Hold',
    descMy: 'မြို့ပြ Rooftop ပေါ်မှနေဝင်ချိန်ရှုခင်းကြည့်ရင်း ကိုယ်တိုင်လက်ထဲမှ Product ကို မြှောက်ပြသည့် Rooftop POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Urban Lifestyle၊ ဖက်ရှင်၊ Gadget၊ ရေမွှေးနှင့် Statement Product များ',
    bestForLabelEn: 'Urban Lifestyle, Tech, Fashion & Sunset Hero Clips',
    buildPrompt: () =>
      `A cinematic first-person POV shot standing at an open rooftop terrace overlooking a warm golden-hour city horizon as hands raise the exact product from the reference image into glowing amber daylight and angle it smoothly while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_park_bench_shade_pov',
    number: 1426,
    name: 'POV Sun-Dappled Park Bench Hold',
    descMy: 'ပန်းခြံသစ်ပင်အရိပ်အောက် ခုံတန်းတွင်ထိုင်ရင်း ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်ကြည့်သည့် Park POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'နေ့စဉ်သုံး၊ Outdoor၊ Pet၊ ဖက်ရှင်နှင့် Lifestyle Product များ',
    bestForLabelEn: 'Everyday Outdoor, Pet, Fashion & Casual Lifestyle',
    buildPrompt: () =>
      `A peaceful first-person POV clip seated on a timber park bench under gentle sunlit leaf shade looking down as hands lift and gently rotate the exact product from the reference image in soft natural daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_train_window_scenery_pov',
    number: 1427,
    name: 'POV Scenic Train Window Hold',
    descMy: 'ရထားပြတင်းပေါက်ဘေး ရှုခင်းဖြတ်သွားနေစဉ် ကိုယ်တိုင်ရှုထောင့်မှ Product ကို ကိုင်ကြည့်သည့် Journey POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Earbuds၊ ခရီးဆောင်အလှကုန်၊ စာအုပ်/Gadget နှင့် Travel Product များ',
    bestForLabelEn: 'Travel Tech, Audio, Skincare & Commute Essentials',
    buildPrompt: () =>
      `A dreamy first-person POV travel shot seated beside a sunlit train window with softly blurred passing countryside outside as hands hold and subtly tilt the exact product from the reference image in warm moving daylight while keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_library_quiet_table_pov',
    number: 1428,
    name: 'POV Quiet Library Timber Desk Look',
    descMy: 'တိတ်ဆိတ်လှပသော စာကြည့်တိုက်စားပွဲပေါ်မှ Product ကို ကိုယ်တိုင်လှမ်းကိုင်ကြည့်သည့် Quiet Aesthetic POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['gadget', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Minimalist Gadget၊ Stationery၊ အိတ်၊ နာရီနှင့် Everyday Carry များ',
    bestForLabelEn: 'Minimalist Tech, Stationery, Watches & Daily Carry',
    buildPrompt: () =>
      `A calm aesthetic first-person POV clip looking down across a warm sunlit timber reading table with softly blurred bookshelves ahead as hands pick up and angle the exact product from the reference image cleanly while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_art_gallery_light_pov',
    number: 1429,
    name: 'POV Minimalist Gallery Daylight Hold',
    descMy: 'အလင်းသန့်ရှင်းသော Art Gallery ခန်းမထဲတွင် ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်မြှောက်ကြည့်သည့် Editorial POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Designer ဖက်ရှင်၊ ရေမွှေး၊ Artful Skincare နှင့် Premium Product များ',
    bestForLabelEn: 'Designer Goods, Fragrance & Editorial Premium Products',
    buildPrompt: () =>
      `A refined architectural first-person POV shot inside a sunlit white-plaster contemporary gallery hall as hands hold up and slowly rotate the exact product from the reference image under soft skylight illumination while keeping the exact product geometry, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'pov_minimal_marble_counter_pov',
    number: 1430,
    name: 'POV Overhead Marble Counter Pick-Up',
    descMy: 'စကျင်ကျောက်ကောင်တာပေါ်မှ Product ကို ကိုယ်တိုင်ငုံ့ကြည့်ပြီး ကောက်ယူပြသည့် Clean POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ ဖယောင်းတိုင်၊ ကျန်းမာရေးနှင့် Boutique Product များ',
    bestForLabelEn: 'Skincare, Fragrance, Home Decor & Luxury Basics',
    buildPrompt: () =>
      `A crisp first-person POV downward shot over a bright veined white marble countertop as hands reach into view, lift the exact product from the reference image smoothly upward toward the lens, and show its front cleanly while keeping the exact product design, colors, and logos completely unchanged.`,
  },

  // 1431-1440: Immersive TikTok POV Actions, Wrist Turns & Lifestyle Rituals
  {
    id: 'pov_asmr_close_eye_tap_pov',
    number: 1431,
    name: 'POV ASMR Close-Up Tap & Turn',
    descMy: 'ကိုယ်တိုင်မျက်လုံးအနီးကပ် POV ဖြင့် Product ကို လက်ချောင်းလေးခေါက်ပြီး ဖြည်းညင်းစွာလှည့်ကြည့်သည့် ASMR POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'ASMR ကြိုက်သူများအတွက် Skincare၊ ရေမွှေး၊ Gadget နှင့် ဘူး/ပုလင်းများ',
    bestForLabelEn: 'ASMR Beauty, Tech, Fragrance & Tactile Products',
    buildPrompt: () =>
      `An intimate first-person POV macro video in soft sunlit stillness where hands bring the exact product from the reference image close to eye level, lightly tap its clean surface twice with fingertips, and turn it gently to show tactile quality while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pov_slow_360_wrist_turn_pov',
    number: 1432,
    name: 'POV Slow 360° In-Hand Inspection',
    descMy: 'ကိုယ်တိုင်လက်ထဲတွင် Product ကို 360° ဖြည်းညင်းစွာလှည့်ပတ်စစ်ဆေးကြည့်သည့် Eye-Level POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ဘက်စုံအသေးစိတ်စစ်ဆေးပြလိုသော Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'All Products Needing Full 360° First-Person Inspection',
    buildPrompt: () =>
      `A detailed first-person POV inspection shot filmed at natural eye level in bright diffused daylight as hands slowly rotate the exact product from the reference image a full smooth turn to display front, sides, and back with zero distortion while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pov_lens_lean_in_detail_pov',
    number: 1433,
    name: 'POV Lean-In Macro Texture Check',
    descMy: 'Product ၏ အသေးစိတ်လက်ရာကို ကိုယ်တိုင်မျက်နှာနီးကပ်စွာငုံ့ကြည့်လိုက်သလို Zoom-In POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အထည်သား၊ Finish၊ ချုပ်ရိုးနှင့် Detail လှပသော Product အားလုံး',
    bestForLabelEn: 'All Products With Fine Craftsmanship & Surface Detail',
    buildPrompt: () =>
      `An engaging first-person POV close-up where hands hold the exact product from the reference image steady in clean natural window light as the viewer's perspective leans smoothly closer into crisp macro range to appreciate authentic texture and finish while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pov_look_down_outfit_pair_pov',
    number: 1434,
    name: 'POV Look-Down OOTD Styling Check',
    descMy: 'ကိုယ်တိုင်အောက်သို့ငုံ့ကြည့်လိုက်သလို ဝတ်စုံနှင့်တွဲဖက် Product ကို ကိုင်ပြသည့် Fashion OOTD POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'အဝတ်အစား၊ ဖိနပ်၊ အိတ်၊ မျက်မှန်နှင့် OOTD တွဲဝတ် Product များ',
    bestForLabelEn: 'Apparel, Footwear, Bags, Eyewear & OOTD Accessories',
    buildPrompt: () =>
      `A trendy first-person POV look-down video framed from the wearer's eyes glancing downward in bright daylight above clean neutral flooring as hands hold up and subtly angle the exact product from the reference image alongside a casual styled outfit while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pov_handbag_essentials_check_pov',
    number: 1435,
    name: 'POV Purse & Pocket Quick-Grab',
    descMy: 'အပြင်ထွက်ခါနီး အိတ်လေးထဲမှ Product ကို ကိုယ်တိုင်လက်လှမ်းထုတ်ကြည့်သည့် Daily Essential POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Lip Gloss၊ Compact၊ ရေမွှေးသေး၊ Earbuds နှင့် Pocket Product များ',
    bestForLabelEn: 'Pocket Cosmetics, Mini Perfumes, Earbuds & Small Essentials',
    buildPrompt: () =>
      `A snappy first-person POV daily-essential shot looking down at a chic open leather handbag on a sunlit console as hands draw out the exact product from the reference image and display it cleanly at eye level in bright natural light while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_doorway_leaving_home_pov',
    number: 1436,
    name: 'POV Entryway Grab-Before-Going',
    descMy: 'အိမ်ပြင်မထွက်ခင် Entryway စားပွဲပေါ်မှ Product ကို ကိုယ်တိုင်ကောက်ယူသွားသည့် Everyday Grab POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'နေ့စဉ်မပါမဖြစ် ယူသွားရသော ဖက်ရှင်၊ Gadget၊ ရေမွှေးနှင့် Essentials များ',
    bestForLabelEn: 'Daily Must-Grab Fragrance, Tech, Accessories & Essentials',
    buildPrompt: () =>
      `A relatable first-person POV doorway clip walking past a sunlit wooden entryway console table as hands smoothly pick up the exact product from the reference image beside house keys and glance at it cleanly in bright morning light while keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_evening_sofa_lamp_pov',
    number: 1437,
    name: 'POV Evening Warm-Lamp Relax Look',
    descMy: 'ညနေခင်းအနားယူချိန် မီးအိမ်အလင်းနွေးနွေးအောက်တွင် ကိုယ်တိုင်ကိုင်ကြည့်သည့် Evening Relax POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'home', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Night Skincare၊ Cozy Home၊ Sleep Care နှင့် Relaxing Product များ',
    bestForLabelEn: 'Evening Self-Care, Cozy Home & Nighttime Gadgets',
    buildPrompt: () =>
      `A calming first-person POV evening shot from a soft neutral armchair illuminated by a warm glowing floor lamp as hands comfortably hold and gently tilt the exact product from the reference image into clear cozy light while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_sunday_market_stroll_pov',
    number: 1438,
    name: 'POV Weekend Market Sunlit Stroll',
    descMy: 'တနင်္ဂနွေဈေးလမ်းလျှောက်နေရင်း ကိုယ်တိုင်မျက်လုံးရှုထောင့်မှ Product ကို ကိုင်ပြသည့် Weekend POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness', 'pet'],
    bestForProfiles: ['fashion_apparel', 'beverage_food', 'skincare_beauty', 'pet_care'],
    bestForLabelMy: 'Weekend ဖက်ရှင်၊ အစားအသောက်၊ Artisan Product နှင့် Lifestyle များ',
    bestForLabelEn: 'Weekend Fashion, Artisan Goods, Drinks & Lifestyle',
    buildPrompt: () =>
      `A cheerful first-person POV weekend-stroll clip walking through a sunlit open-air lifestyle market with softly blurred artisan stalls ahead as hands lift the exact product from the reference image into warm natural daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_poolside_lounger_sun_pov',
    number: 1439,
    name: 'POV Poolside Lounger Sunny Reach',
    descMy: 'ရေကူးကန်ဘေး ခုံပေါ်လှဲနေရင်း ကိုယ်တိုင်ရှုထောင့်မှ Product ကို လှမ်းကိုင်ကြည့်သည့် Resort POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Sunscreen၊ မျက်မှန်၊ Summer Drink၊ Resort Wear နှင့် Poolside Product များ',
    bestForLabelEn: 'Sunscreen, Eyewear, Summer Drinks & Resort Goods',
    buildPrompt: () =>
      `A sunny vacation first-person POV video reclining on a resort poolside lounger with sparkling turquoise water blurred ahead as hands lift the exact product from the reference image up into bright summer sunshine and turn it gently while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_spa_towel_tray_pickup_pov',
    number: 1440,
    name: 'POV Spa Stone Tray Pick-Up',
    descMy: 'Spa ကျောက်ဗန်းပေါ်မှ Product ကို ကိုယ်တိုင်လက်လှမ်းကောက်ကြည့်သည့် Zen Wellness POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Spa Skincare၊ Essential Oil၊ ဖယောင်းတိုင်နှင့် Wellness Product များ',
    bestForLabelEn: 'Spa Beauty, Aromatherapy, Candles & Zen Wellness',
    buildPrompt: () =>
      `A tranquil first-person POV wellness clip looking down at a warm travertine spa tray beside rolled white cotton towels as hands gently lift the exact product from the reference image into soft natural sanctuary daylight while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },

  // 1441-1450: Outdoor Adventures, Boutique Moments & #1450 Master POV Finale
  {
    id: 'pov_camping_tent_morning_pov',
    number: 1441,
    name: 'POV Morning Tent View Hold',
    descMy: 'မနက်ခင်း Camping တဲဝမှ သဘာဝရှုခင်းကြည့်ရင်း ကိုယ်တိုင်လက်ထဲမှ Product ကို ကိုင်ပြသည့် Outdoor POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['gadget', 'home', 'wellness', 'fashion', 'pet'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Outdoor/Camping Gear၊ ဓာတ်ဘူး၊ Gadget၊ ဂျာကင်နှင့် Adventure Product များ',
    bestForLabelEn: 'Outdoor Gear, Tumblers, Portable Tech & Adventure Goods',
    buildPrompt: () =>
      `A crisp outdoor first-person POV morning clip looking out from an open canvas tent toward sunlit pine hills as hands lift and gently angle the exact product from the reference image into fresh golden mountain daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_picnic_meadow_spread_pov',
    number: 1442,
    name: 'POV Sunny Picnic Blanket Pick-Up',
    descMy: 'ပျော်ပွဲစားအခင်းပေါ်မှ Product ကို ကိုယ်တိုင်လက်လှမ်းကောက်ကြည့်သည့် Picnic POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness', 'pet'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'အစားအသောက်၊ Sunscreen၊ နွေရာသီဖက်ရှင်နှင့် Picnic/Pet Product များ',
    bestForLabelEn: 'Picnic Snacks, Drinks, Sunscreen, Summer & Pet Goods',
    buildPrompt: () =>
      `A joyful sunny first-person POV clip seated on a woven cream picnic blanket in a bright green park as hands reach forward, pick up the exact product from the reference image, and raise it cleanly into open daylight while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_elevator_mirror_check_pov',
    number: 1443,
    name: 'POV Modern Elevator Ride Hold',
    descMy: 'ခေတ်မီဓာတ်လှေကားထဲတွင် ကိုယ်တိုင်မျက်လုံးရှုထောင့်မှ Product ကို ကိုင်ကြည့်သည့် Urban Chic POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Urban ဖက်ရှင်၊ ရေမွှေး၊ Gadget နှင့် Chic Everyday Product များ',
    bestForLabelEn: 'Urban Chic Accessories, Perfumes, Beauty & Tech',
    buildPrompt: () =>
      `A sleek urban first-person POV clip inside a softly lit brushed-steel and warm-wood modern elevator as hands hold up and subtly angle the exact product from the reference image under flattering overhead architectural light while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_bookstore_corner_find_pov',
    number: 1444,
    name: 'POV Cozy Bookstore Corner Hold',
    descMy: 'စာအုပ်ဆိုင်ထောင့်နွေးနွေးလေးတွင် ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်ကြည့်သည့် Cozy Aesthetic POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['home', 'gadget', 'fashion', 'beauty'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Aesthetic Gift၊ Stationery၊ Gadget၊ အိတ်နှင့် Lifestyle Product များ',
    bestForLabelEn: 'Aesthetic Gifts, Stationery, Tech & Cozy Finds',
    buildPrompt: () =>
      `A warm indie-aesthetic first-person POV shot inside a sunlit wooden bookstore corner with soft bookshelves blurred ahead as hands lift and gently rotate the exact product from the reference image in golden window light while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pov_bakery_coffee_bar_pov',
    number: 1445,
    name: 'POV Morning Bakery Counter Hold',
    descMy: 'မနက်ခင်း Bakery ကော်ဖီဘားစားပွဲတွင် ကိုယ်တိုင်ရှုထောင့်မှ Product ကို ကိုင်ပြသည့် Morning Vibe POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Morning Vibe အလှကုန်၊ ဖက်ရှင်၊ Gadget နှင့် Everyday Product များ',
    bestForLabelEn: 'Morning Cafe, Beauty, Accessories & Portable Tech',
    buildPrompt: () =>
      `A charming sunlit first-person POV shot at a warm wooden artisan bakery counter with soft morning light streaming through glass windows as hands hold and gently tilt the exact product from the reference image into crisp eye-level focus while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pov_golden_hour_window_tilt_pov',
    number: 1446,
    name: 'POV Golden-Hour Sunray Tilt',
    descMy: 'ညနေခင်းရွှေရောင်နေတန်းထဲသို့ ကိုယ်တိုင်လက်ဖြင့် Product ကို စောင်းပြပြီး အလင်းပြန်ကြည့်သည့် Golden POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Golden-Hour Aesthetic နှင့် Glossy/Premium Product အားလုံး',
    bestForLabelEn: 'Golden-Hour Aesthetic & Luminous Products',
    buildPrompt: () =>
      `A radiant first-person POV close-up standing in a sunlit late-afternoon room where hands hold the exact product from the reference image directly inside a warm golden sunbeam and slowly tilt it so soft natural highlights glide across the surface while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pov_clean_studio_eyeline_pov',
    number: 1447,
    name: 'POV Clean Studio Eye-Level Inspect',
    descMy: 'သန့်ရှင်းလင်းထင်းသော Studio နောက်ခံရှေ့တွင် ကိုယ်တိုင်မျက်လုံးအမြင့်မှ Product ကို တိကျစွာကြည့်ပြသည့် Clean POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'E-Commerce နှင့် Commercial-Clean POV လိုအပ်သော Product အားလုံး',
    bestForLabelEn: 'Clean E-Commerce & Commercial First-Person POV Clips',
    buildPrompt: () =>
      `A razor-sharp commercial first-person POV video against a softly lit seamless cream studio background where hands raise the exact product from the reference image directly to eye level and rotate it smoothly left and right in balanced softbox lighting while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pov_friend_handover_catch_pov',
    number: 1448,
    name: 'POV Being Handed the Hero Product',
    descMy: 'တစ်ဖက်လူက ကိုယ့်လက်ထဲသို့ Product ကို ကမ်းပေးလိုက်ပြီး ကိုယ်တိုင်လက်ခံကြည့်လိုက်သည့် Interactive POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Gift/Share Vibe နှင့် Viral TikTok POV Hook Product အားလုံး',
    bestForLabelEn: 'Gift-Giving, Sharing & Interactive Viral POV Hooks',
    buildPrompt: () =>
      `An engaging first-person POV clip in a bright sunlit living room where the exact product from the reference image is smoothly passed into the viewer's own outstretched hands, which gently receive it and tilt it into clear eye-level daylight while preserving the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'pov_tiktok_viral_holy_grail_pov',
    number: 1449,
    name: 'POV You Finally Found This Gem',
    descMy: 'TikTok မှာ ခေတ်စားတဲ့ "POV: You finally found it" စတိုင် ကိုယ်တိုင်တွေ့ပြီး အနီးကပ်မြှောက်ကြည့်သည့် Viral POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok Shop Viral Bestseller နှင့် Scroll-Stopping POV Product များ',
    bestForLabelEn: 'Viral TikTok Shop Bestsellers & Must-Have Finds',
    buildPrompt: () =>
      `A scroll-stopping TikTok first-person POV showcase in bright sunlit apartment daylight where hands eagerly pick up the exact product from the reference image from a clean neutral table, bring it smoothly into crisp eye-level focus, and tilt it gently to reveal authentic quality while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_master_immersive_1450_pov',
    number: 1450,
    name: 'Immersive POV #1450 Master Showcase',
    descMy: 'လှမ်းယူခြင်း၊ မျက်လုံးအမြင့်သို့မြှောက်ကြည့်ခြင်းနှင့် အလင်းအောက်လှည့်စစ်ခြင်းတို့ ပြီးပြည့်စုံသော #1450 Master POV',
    styleCategory: 'first_person_pov_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hero First-Person POV Ad နှင့် Product Showcase အားလုံး',
    bestForLabelEn: 'All Hero First-Person POV Commercials & UGC Ads',
    buildPrompt: () =>
      `A flagship first-person POV commercial sequence filmed seamlessly through the viewer's own eyes in a luminous sunlit modern space as hands reach forward, elevate the exact product from the reference image into razor-sharp eye-level focus, and glide it smoothly through soft natural light while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
];
