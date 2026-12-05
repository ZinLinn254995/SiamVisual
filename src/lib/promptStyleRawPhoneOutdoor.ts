import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type RawPhoneOutdoorPromptStyleId =
  | 'pvd_sidewalk_walk_phone_clip'
  | 'pvd_cafe_iced_coffee_phone'
  | 'pvd_car_passenger_seat_phone'
  | 'pvd_mall_bench_shopping_phone'
  | 'pvd_park_bench_daylight_phone'
  | 'pvd_office_break_desk_phone'
  | 'pvd_bus_window_commute_phone'
  | 'pvd_parking_lot_sunlight_phone'
  | 'pvd_street_food_table_phone'
  | 'pvd_campus_courtyard_phone'
  | 'pvd_beach_sand_handheld_phone'
  | 'pvd_rooftop_breeze_phone_clip'
  | 'pvd_gym_bench_sweat_break_phone'
  | 'pvd_hotel_desk_travel_phone'
  | 'pvd_airport_gate_seat_phone'
  | 'pvd_rainy_awning_street_phone'
  | 'pvd_evening_streetlamp_phone'
  | 'pvd_weekend_market_walk_phone'
  | 'pvd_convenience_store_front_phone'
  | 'pvd_cafe_patio_chair_phone'
  | 'pvd_car_dashboard_parked_phone'
  | 'pvd_skytrain_window_phone_clip'
  | 'pvd_flower_shop_sidewalk_phone'
  | 'pvd_bookstore_table_phone_clip'
  | 'pvd_bakery_window_seat_phone'
  | 'pvd_poolside_chair_phone_clip'
  | 'pvd_riverfront_walkway_phone'
  | 'pvd_green_field_walk_phone_clip'
  | 'pvd_mall_escalator_handheld_phone'
  | 'pvd_salon_mirror_table_phone'
  | 'pvd_picnic_grass_blanket_phone'
  | 'pvd_sunset_roadside_stop_phone'
  | 'pvd_city_bridge_breeze_phone'
  | 'pvd_coworking_table_phone_clip'
  | 'pvd_coffee_cup_tote_walk_phone'
  | 'pvd_outdoor_stairs_sit_phone'
  | 'pvd_night_bazaar_handheld_phone'
  | 'pvd_sunny_bus_stop_wait_phone'
  | 'pvd_garden_cafe_wood_table_phone'
  | 'pvd_friend_table_pass_phone_clip'
  | 'pvd_open_trunk_roadtrip_phone'
  | 'pvd_shaded_tree_walk_phone_clip'
  | 'pvd_bright_plaza_daylight_phone'
  | 'pvd_ferry_railing_wind_phone'
  | 'pvd_temple_alley_sunlight_phone'
  | 'pvd_golden_hour_car_window_phone'
  | 'pvd_quick_pocket_pull_street_phone'
  | 'pvd_candid_outdoor_scale_phone'
  | 'pvd_real_vlog_daily_carry_phone'
  | 'pvd_authentic_outdoor_phone_1600';

export interface RawPhoneOutdoorReadyMadePromptStyle {
  id: RawPhoneOutdoorPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'raw_phone_outdoor_daily';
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

export const RAW_PHONE_OUTDOOR_READY_MADE_PROMPT_STYLES: RawPhoneOutdoorReadyMadePromptStyle[] = [
  // 1551-1560: Everyday City Walks, Cafes, Cars & Public Outings Shot on Phone
  {
    id: 'pvd_sidewalk_walk_phone_clip',
    number: 1551,
    name: 'Raw Phone City Sidewalk Walk Clip',
    descMy: 'လမ်းဘေးပလက်ဖောင်းပေါ်လမ်းလျှောက်ရင်း ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြသည့် Real Street Phone Vlog',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အပြင်ထွက်သယ်သုံးရသော ဖက်ရှင်၊ Gadget၊ အလှကုန်နှင့် Daily Product များ',
    bestForLabelEn: 'All Everyday-Carry Fashion, Tech, Beauty & Street Vlog Clips',
    buildPrompt: () =>
      `A candid handheld smartphone video filmed while walking casually down a sunlit city sidewalk with real urban motion and natural phone exposure as a hand holds up and gently angles the exact product from the reference image in open daylight while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_cafe_iced_coffee_phone',
    number: 1552,
    name: 'Raw Phone Cafe Table Iced Coffee Clip',
    descMy: 'ကော်ဖီဆိုင်စားပွဲတွင် ကော်ဖီအေးခွက်လေးဘေး ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Real Cafe Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Lip Gloss၊ ရေမွှေး၊ Gadget၊ မျက်မှန်နှင့် Cafe-Carry Product များ',
    bestForLabelEn: 'Cafe-Carry Beauty, Gadgets, Eyewear & Everyday Accessories',
    buildPrompt: () =>
      `A natural unpolished smartphone clip shot handheld over a real sunlit café table beside a plastic-cup iced latte with casual cafe patrons softly blurred behind as a hand picks up and turns the exact product from the reference image in natural daylight while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_car_passenger_seat_phone',
    number: 1553,
    name: 'Raw Phone Car Seat Daylight Review',
    descMy: 'ကားထဲထိုင်နေရင်း ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြသည့် အသဘာဝဆုံး Car-Review TikTok Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Car Review စတိုင် Viral TikTok Shop Product အားလုံး',
    bestForLabelEn: 'Viral Car-Seat Review Smartphone Clips for All Products',
    buildPrompt: () =>
      `An authentic TikTok-style handheld smartphone review clip filmed inside a parked car in bright natural window daylight as a hand holds up, tilts, and shows the exact product from the reference image cleanly toward the phone lens with realistic natural lighting while keeping the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_mall_bench_shopping_phone',
    number: 1554,
    name: 'Raw Phone Shopping Mall Haul Clip',
    descMy: 'Shopping Mall ထဲခုံတန်းပေါ်ထိုင်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Real Shopping Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'ဖက်ရှင်၊ အလှကုန်၊ ရေမွှေးနှင့် Mall-Find Product များ',
    bestForLabelEn: 'Shopping Mall Fashion, Beauty, Fragrance & Tech Finds',
    buildPrompt: () =>
      `A candid handheld smartphone clip filmed while seated on a bright indoor shopping mall bench with softly blurred retail lights behind as a hand lifts and rotates the exact product from the reference image cleanly in ambient mall daylight while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_park_bench_daylight_phone',
    number: 1555,
    name: 'Raw Phone Shaded Park Bench Clip',
    descMy: 'ပန်းခြံခုံတန်းလေးပေါ်ထိုင်ပြီး သစ်ပင်အရိပ်အောက် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Relaxed Outdoor Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Outdoor၊ Pet၊ ဖက်ရှင်၊ အလှကုန်နှင့် နေ့စဉ်သုံး Product များ',
    bestForLabelEn: 'Outdoor, Pet, Apparel, Beauty & Casual Everyday Products',
    buildPrompt: () =>
      `A genuine handheld smartphone video shot on a wooden park bench under natural leafy tree shade with sunny green grass blurred behind as a hand holds and slowly turns the exact product from the reference image in clear outdoor daylight while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pvd_office_break_desk_phone',
    number: 1556,
    name: 'Raw Phone Office Desk Break Clip',
    descMy: 'ရုံးအလုပ်စားပွဲအားလပ်ချိန်တွင် ကိုယ်တိုင်ဖုန်းဖြင့်အမြန်ရိုက်ပြသည့် Relatable Office Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'beauty', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'wellness_supplement', 'beverage_food'],
    bestForLabelMy: 'ရုံးသုံး Gadget၊ ဓာတ်ဘူး၊ Hand Cream၊ Lip Balm နှင့် Desk Product များ',
    bestForLabelEn: 'Office Tech, Tumblers, Hand Care & Workday Staples',
    buildPrompt: () =>
      `An organic handheld smartphone clip filmed at a real everyday office cubicle desk during a break with a blurred computer screen and notebook nearby as a hand lifts and gently angles the exact product from the reference image in realistic office light while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_bus_window_commute_phone',
    number: 1557,
    name: 'Raw Phone Window-Seat Commute Clip',
    descMy: 'ကား/ရထားပြတင်းပေါက်ဘေးခရီးသွားရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Real Commute Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Earbuds၊ Mini Fan၊ Powerbank၊ Lip Care နှင့် ခရီးသွားသုံး Product များ',
    bestForLabelEn: 'Commute Tech, Earbuds, Mini Fans & Travel Beauty',
    buildPrompt: () =>
      `A real-life handheld smartphone video filmed beside a sunlit transit window with soft passing street scenery outside as a hand holds and slightly turns the exact product from the reference image in natural moving window light while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_parking_lot_sunlight_phone',
    number: 1558,
    name: 'Raw Phone Open-Air Sunlight Color Check',
    descMy: 'အပြင်ဘက်နေရောင်တိုက်ရိုက်အောက်တွင် ကိုယ်တိုင်ဖုန်းကင်မရာဖြင့် Product အရောင်အမှန်ပြသည့် Honest Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'general'],
    bestForLabelMy: 'နေရောင်အောက်အရောင်အမှန်သက်သေပြလိုသော ဖက်ရှင်နှင့် အလှကုန် Product များ',
    bestForLabelEn: 'Direct-Sunlight True-Color Proof Phone Clips',
    buildPrompt: () =>
      `A no-filter candid smartphone clip filmed handheld outdoors in crisp open-sky daylight as a hand holds up and smoothly angles the exact product from the reference image so natural sunshine reveals its true real-world shade and finish while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_street_food_table_phone',
    number: 1559,
    name: 'Raw Phone Casual Local Eatery Table Clip',
    descMy: 'သာမန်စားသောက်ဆိုင်စားပွဲပေါ်တွင် ကိုယ်တိုင်ဖုန်းဖြင့် ပေါ့ပေါ့ပါးပါးရိုက်ပြသည့် Local Daily Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'beverage_food', 'general'],
    bestForLabelMy: 'Mini Fan၊ Wet Wipes/Beauty၊ Powerbank နှင့် နေ့စဉ်အပြင်သုံး Product များ',
    bestForLabelEn: 'Mini Fans, Everyday Carry Tech, Beauty & Casual Outings',
    buildPrompt: () =>
      `A relatable handheld smartphone video filmed at an everyday open-air neighborhood restaurant table in bright afternoon daylight as a hand holds and rotates the exact product from the reference image casually toward the phone camera while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_campus_courtyard_phone',
    number: 1560,
    name: 'Raw Phone Campus Courtyard Walk Clip',
    descMy: 'ကျောင်းဝင်း/တက္ကသိုလ်ဝင်းထဲလျှောက်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Student Vlog Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'ကျောင်းသား/လူငယ်ကြိုက် ဖက်ရှင်၊ အိတ်၊ Gadget၊ ဓာတ်ဘူးနှင့် Skincare များ',
    bestForLabelEn: 'Student & Gen-Z Fashion, Tech, Bags, Tumblers & Beauty',
    buildPrompt: () =>
      `An authentic student-vlog handheld smartphone video filmed in a sunny tree-shaded campus courtyard with blurred walkways and brick buildings behind as a hand lifts and tilts the exact product from the reference image in clear daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },

  // 1561-1570: Travel, Beach, Gym, Hotel, Rain & Night Outings on Phone
  {
    id: 'pvd_beach_sand_handheld_phone',
    number: 1561,
    name: 'Raw Phone Sunny Beachfront Handheld Clip',
    descMy: 'ပင်လယ်ကမ်းခြေသဲသောင်ပြင်ပေါ်တွင် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ထားသလို Real Vacation Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Sunscreen၊ မျက်မှန်၊ Summer ဖက်ရှင်၊ ရေစိုခံ Gadget နှင့် Vacation Product များ',
    bestForLabelEn: 'Sunscreen, Eyewear, Summer Apparel & Beach Essentials',
    buildPrompt: () =>
      `A candid handheld smartphone vacation clip filmed at a bright sunlit sandy beach with gentle ocean waves softly blurred behind as a hand lifts and rotates the exact product from the reference image in natural coastal sunlight while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pvd_rooftop_breeze_phone_clip',
    number: 1562,
    name: 'Raw Phone Breezy Rooftop Sunset Clip',
    descMy: 'ညနေခင်းလေတိုက်နေသော Rooftop ပေါ်တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Golden-Hour Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Golden-Hour ဖက်ရှင်၊ ရေမွှေး၊ Gadget နှင့် Urban Lifestyle Product များ',
    bestForLabelEn: 'Golden-Hour Rooftop Phone Clips for Fashion, Beauty & Tech',
    buildPrompt: () =>
      `A natural golden-hour handheld smartphone video shot on an open city rooftop terrace with warm sunset clouds blurred behind as a hand holds up and gently tilts the exact product from the reference image in soft amber daylight while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_gym_bench_sweat_break_phone',
    number: 1563,
    name: 'Raw Phone Gym Bench Post-Workout Clip',
    descMy: 'Gym ထဲလေ့ကျင့်ခန်းနားချိန် ခုံတန်းပေါ်တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Real Fitness Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['wellness', 'fashion', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'beverage_food', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Protein/Electrolyte၊ ရေဘူး၊ Gym Wear နှင့် Fitness Earbuds/Watch များ',
    bestForLabelEn: 'Gym Supplements, Bottles, Activewear & Fitness Tech',
    buildPrompt: () =>
      `An unpolished authentic smartphone clip filmed handheld on a gym bench after a workout with blurred fitness equipment and natural window light behind as a hand picks up and angles the exact product from the reference image cleanly toward the phone lens while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_hotel_desk_travel_phone',
    number: 1564,
    name: 'Raw Phone Hotel Room Travel Vlog Clip',
    descMy: 'ခရီးထွက်ရင်း ဟိုတယ်အခန်းစားပွဲတွင် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြသည့် Real Travel Vlog Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Travel-Size Skincare၊ Charger/Adapter၊ ဖက်ရှင်နှင့် ခရီးဆောင် Product များ',
    bestForLabelEn: 'Travel Skincare, Tech Chargers, Apparel & Hotel Finds',
    buildPrompt: () =>
      `A genuine travel-vlog handheld smartphone video shot in a bright everyday hotel room beside crisp white curtains and a travel bag as a hand holds and turns the exact product from the reference image in natural window daylight while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_airport_gate_seat_phone',
    number: 1565,
    name: 'Raw Phone Airport Gate Waiting Clip',
    descMy: 'လေဆိပ် Boarding Gate တွင်စောင့်နေရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Authentic Travel Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Headphone၊ Powerbank၊ Neck Pillow၊ Lip Balm နှင့် Flight Essentials များ',
    bestForLabelEn: 'Flight Tech, Powerbanks, Travel Comfort & Carry-On Beauty',
    buildPrompt: () =>
      `A candid handheld smartphone travel clip filmed while seated near a sunlit airport boarding gate window with blurred terminal light outside as a hand holds up and gently tilts the exact product from the reference image in realistic daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_rainy_awning_street_phone',
    number: 1566,
    name: 'Raw Phone Rainy Street Awning Clip',
    descMy: 'မိုးရွာနေချိန် ဆိုင်အမိုးအောက်ရပ်ပြီး ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Rainy-Day Street Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'skincare_beauty', 'general'],
    bestForLabelMy: 'မိုးတွင်းဖက်ရှင်၊ ထီး/ရေစိုခံအိတ်၊ Waterproof အလှကုန်နှင့် Gadget များ',
    bestForLabelEn: 'Rainy-Day Apparel, Waterproof Gear & Everyday Essentials',
    buildPrompt: () =>
      `An authentic rainy-day handheld smartphone clip filmed standing dry under a cafe shop awning with soft rain falling along a blurred street behind as a hand holds and turns the exact product from the reference image in cool natural overcast light while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_evening_streetlamp_phone',
    number: 1567,
    name: 'Raw Phone Evening Streetlight Walk Clip',
    descMy: 'ညနေခင်းလမ်းမီးတိုင်အလင်းအောက် လမ်းလျှောက်ရင်း ကိုယ်တိုင်ဖုန်းရိုက်ပြသည့် Real Night Vlog Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'Night-Out ရေမွှေး၊ LED/Tech Gadget၊ Streetwear နှင့် Evening Product များ',
    bestForLabelEn: 'Night-Out Fragrance, LED/Tech Gadgets & Streetwear',
    buildPrompt: () =>
      `A natural evening handheld smartphone video shot walking along a warmly lit city sidewalk with soft blurred streetlamps and passing traffic bokeh behind as a hand holds the exact product from the reference image clearly in warm ambient light while keeping the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_weekend_market_walk_phone',
    number: 1568,
    name: 'Raw Phone Weekend Market Stroll Clip',
    descMy: 'တနင်္ဂနွေဈေးတန်းလျှောက်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Cheerful Weekend Vlog Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness', 'pet'],
    bestForProfiles: ['fashion_apparel', 'beverage_food', 'skincare_beauty', 'pet_care'],
    bestForLabelMy: 'Weekend ဖက်ရှင်၊ အိတ်၊ မျက်မှန်၊ အစားအသောက်နှင့် Lifestyle Product များ',
    bestForLabelEn: 'Weekend Market Fashion, Accessories, Drinks & Pet Finds',
    buildPrompt: () =>
      `A lively candid smartphone clip shot handheld while strolling through a sunny outdoor weekend market with colorful stalls softly blurred behind as a hand holds up and angles the exact product from the reference image in bright natural daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_convenience_store_front_phone',
    number: 1569,
    name: 'Raw Phone Quick Errand Outside Clip',
    descMy: 'ဆိုင်အပြင်ဘက် နေ့စဉ်ကိစ္စသွားရင်း ကိုယ်တိုင်ဖုန်းဖြင့်အမြန်ရိုက်ပြသည့် Relatable Errand Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'နေ့စဉ်အပြင်သွားတိုင်းယူသုံးရသော Practical Product အားလုံး',
    bestForLabelEn: 'Quick-Errand Practical Smartphone Clips for All Products',
    buildPrompt: () =>
      `An unpretentious handheld smartphone clip filmed outdoors on a bright sunny errand run with everyday storefronts softly blurred behind as a hand lifts and tilts the exact product from the reference image cleanly toward the phone lens while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_cafe_patio_chair_phone',
    number: 1570,
    name: 'Raw Phone Outdoor Cafe Patio Clip',
    descMy: 'ကော်ဖီဆိုင်အပြင်ဘက် ဥယျာဉ်စားပွဲတွင်ထိုင်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Sunny Patio Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'electronics_gadget'],
    bestForLabelMy: 'Chic ဖက်ရှင်၊ အလှကုန်၊ ရေမွှေး၊ မျက်မှန်နှင့် Everyday Gadget များ',
    bestForLabelEn: 'Outdoor Patio Beauty, Fragrance, Eyewear & Daily Tech',
    buildPrompt: () =>
      `A relaxed handheld smartphone video filmed at an outdoor sunlit cafe patio table shaded by leafy potted trees as a hand holds and slowly turns the exact product from the reference image in flattering natural daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },

  // 1571-1580: Commutes, Bakeries, Bookstores, Riverfronts & Real Public Moments
  {
    id: 'pvd_car_dashboard_parked_phone',
    number: 1571,
    name: 'Raw Phone Parked Car Sunlight Hold',
    descMy: 'ကားရပ်ထားချိန် ရှေ့မှန်နေရောင်အောက်တွင် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြသည့် Crisp Car-Light Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'ကားသုံးပစ္စည်း၊ မျက်မှန်၊ နှုတ်ခမ်းနီ၊ ရေမွှေးနှင့် Portable Gadget များ',
    bestForLabelEn: 'Car Accessories, Eyewear, Lip Care, Fragrance & Tech',
    buildPrompt: () =>
      `A crisp candid smartphone video shot handheld inside a parked car bathed in bright windshield daylight as a hand holds the exact product from the reference image above the clean dashboard and tilts it smoothly to show real finish while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_skytrain_window_phone_clip',
    number: 1572,
    name: 'Raw Phone Skytrain City View Clip',
    descMy: 'မြို့ပတ်မိုးပျံရထားပေါ်မှ မြို့ရှုခင်းနောက်ခံဖြင့် ကိုယ်တိုင်ဖုန်းရိုက်ပြသည့် Modern City Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Bangkok/Yangon Urban Lifestyle ဖက်ရှင်၊ Gadget နှင့် နေ့စဉ်သုံးများ',
    bestForLabelEn: 'Urban Commuter Tech, Fashion, Beauty & Everyday Carry',
    buildPrompt: () =>
      `A natural urban handheld smartphone clip shot beside a bright elevated city-train window with sunlit high-rises gliding softly past outside as a hand holds and angles the exact product from the reference image cleanly in daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_flower_shop_sidewalk_phone',
    number: 1573,
    name: 'Raw Phone Sidewalk Flower Stand Clip',
    descMy: 'လမ်းဘေးပန်းဆိုင်လှလှလေးရှေ့တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Pretty Daylight Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'ရေမွှေး၊ ပန်းရနံ့ Skincare၊ ဖက်ရှင်နှင့် လက်ဆောင် Product များ',
    bestForLabelEn: 'Floral Perfumes, Beauty, Fashion & Gift-Worthy Finds',
    buildPrompt: () =>
      `A charming candid smartphone video filmed handheld outside a sunlit neighborhood flower stand with fresh pastel blooms softly blurred behind as a hand lifts and gently turns the exact product from the reference image in clear morning light while preserving the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_bookstore_table_phone_clip',
    number: 1574,
    name: 'Raw Phone Indie Bookstore Table Clip',
    descMy: 'စာအုပ်ဆိုင်စားပွဲလေးပေါ်တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Aesthetic Study/Vlog Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Stationery၊ Gadget၊ အိတ်၊ မျက်မှန်နှင့် Aesthetic Lifestyle Product များ',
    bestForLabelEn: 'Stationery, Tech, Accessories & Indie Lifestyle Finds',
    buildPrompt: () =>
      `A warm authentic handheld smartphone video shot beside wooden bookstore shelves softly out of focus behind as a hand lifts and gently rotates the exact product from the reference image in soft sunlit window light while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pvd_bakery_window_seat_phone',
    number: 1575,
    name: 'Raw Phone Bakery Window-Seat Clip',
    descMy: 'မုန့်ဆိုင်ပြတင်းပေါက်ဘေးထိုင်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Warm Morning Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Morning Vibe အလှကုန်၊ ဖက်ရှင်၊ Gadget နှင့် Everyday Carry များ',
    bestForLabelEn: 'Morning Bakery Vibe Beauty, Fashion & Portable Tech',
    buildPrompt: () =>
      `A cozy candid smartphone clip shot handheld from a sunlit wooden bakery window seat with warm morning light streaming across the table as a hand holds and subtly angles the exact product from the reference image toward the phone lens while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_poolside_chair_phone_clip',
    number: 1576,
    name: 'Raw Phone Poolside Lounger Clip',
    descMy: 'ရေကူးကန်ဘေးထိုင်ခုံပေါ်တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Real Summer Holiday Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Sunscreen၊ Body Oil၊ မျက်မှန်၊ Summer Drink နှင့် Resort Product များ',
    bestForLabelEn: 'Sunscreen, Summer Skincare, Eyewear & Poolside Goods',
    buildPrompt: () =>
      `A bright natural vacation video shot handheld on a smartphone beside a sunlit swimming pool with shimmering blue water softly blurred behind as a hand holds up and turns the exact product from the reference image in clear summer sunshine while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_riverfront_walkway_phone',
    number: 1577,
    name: 'Raw Phone Riverfront Walk Breeze Clip',
    descMy: 'မြစ်ကမ်းဘေးလမ်းလျှောက်ရင်း ညနေခင်းအလင်းတွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Breezy Walk Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ညနေခင်းလမ်းလျှောက် Lifestyle၊ ဖက်ရှင်၊ Gadget နှင့် Pet Product များ',
    bestForLabelEn: 'Scenic Afternoon Walk Phone Clips for All Products',
    buildPrompt: () =>
      `An easygoing handheld smartphone video filmed while strolling along a sunlit riverfront promenade with sparkling water and trees softly blurred behind as a hand lifts and tilts the exact product from the reference image in warm afternoon light while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_green_field_walk_phone_clip',
    number: 1578,
    name: 'Raw Phone Sunny Meadow Walk Clip',
    descMy: 'စိမ်းလန်းသောမြက်ခင်းပြင်ပေါ်လမ်းလျှောက်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Fresh Outdoor Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'wellness', 'pet', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'pet_care', 'fashion_apparel'],
    bestForLabelMy: 'Pet Product၊ Organic Skincare၊ Outdoor Wear နှင့် Natural Product များ',
    bestForLabelEn: 'Pet Care, Organic Beauty, Outdoor Apparel & Wellness',
    buildPrompt: () =>
      `A fresh natural handheld smartphone clip filmed outdoors walking beside a sunlit green park meadow under bright sky daylight as a hand holds up and smoothly turns the exact product from the reference image toward the phone lens while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_mall_escalator_handheld_phone',
    number: 1579,
    name: 'Raw Phone Mall Walk & Hold Clip',
    descMy: 'Shopping Center အတွင်းလျှောက်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Casual Shopping Vlog Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'ဖက်ရှင်၊ အလှကုန်၊ Gadget နှင့် City Shopping Vlog Product များ',
    bestForLabelEn: 'City Shopping Vlog Fashion, Beauty & Tech Clips',
    buildPrompt: () =>
      `A candid handheld smartphone vlog clip walking gently through a bright sunlit shopping center corridor with blurred modern storefronts passing behind as a hand displays and tilts the exact product from the reference image in clear ambient light while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_salon_mirror_table_phone',
    number: 1580,
    name: 'Raw Phone Beauty Salon Counter Clip',
    descMy: 'အလှပြင်ဆိုင်မှန်စားပွဲရှေ့တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Hair & Beauty Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Haircare၊ Styling Tools၊ Skincare၊ Makeup နှင့် Salon-Grade Product များ',
    bestForLabelEn: 'Haircare, Styling Tools, Makeup & Salon Beauty Finds',
    buildPrompt: () =>
      `An authentic handheld smartphone video shot at a bright modern beauty salon mirror counter in flattering natural daylight as a hand picks up and smoothly rotates the exact product from the reference image cleanly toward the phone camera while keeping the exact product shape, colors, and logos completely unchanged.`,
  },

  // 1581-1590: Picnics, Roadtrips, Coworking, Night Bazaars & Real Everyday Moments
  {
    id: 'pvd_picnic_grass_blanket_phone',
    number: 1581,
    name: 'Raw Phone Park Picnic Blanket Clip',
    descMy: 'ပန်းခြံမြက်ခင်းပျော်ပွဲစားခင်းပေါ်တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Real Weekend Picnic Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'pet', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'အစားအသောက်၊ Sunscreen၊ နွေရာသီဖက်ရှင်နှင့် Weekend Pet/Outdoor Product များ',
    bestForLabelEn: 'Weekend Picnic Snacks, Sunscreen, Apparel & Pet Finds',
    buildPrompt: () =>
      `A cheerful unpolished smartphone clip filmed handheld above a casual woven picnic cloth on sunlit park grass as a hand lifts and tilts the exact product from the reference image in open afternoon daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pvd_sunset_roadside_stop_phone',
    number: 1582,
    name: 'Raw Phone Sunset Drive Stop Clip',
    descMy: 'ညနေခင်းခရီးသွားရင်း လမ်းဘေးရှုခင်းလှလှတွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Sunset Roadtrip Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Roadtrip၊ Travel Gear၊ ဖက်ရှင်၊ ရေမွှေးနှင့် Golden-Hour Product များ',
    bestForLabelEn: 'Sunset Roadtrip Smartphone Clips for Travel & Lifestyle',
    buildPrompt: () =>
      `A warm authentic handheld smartphone clip filmed at a scenic roadside lookout during golden sunset with glowing amber sky blurred behind as a hand holds up and gently turns the exact product from the reference image in natural sunset light while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_city_bridge_breeze_phone',
    number: 1583,
    name: 'Raw Phone Pedestrian Bridge Walk Clip',
    descMy: 'မြို့တွင်းလူကူးတံတားပေါ်လျှောက်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Urban Daylight Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Urban Streetwear၊ Portable Tech၊ မျက်မှန်နှင့် နေ့စဉ်သုံး Product များ',
    bestForLabelEn: 'Urban Streetwear, Portable Tech & Everyday Carry',
    buildPrompt: () =>
      `A natural handheld smartphone video shot while walking across a bright open-air city pedestrian bridge with blurred skyline buildings and clear sky behind as a hand holds and slightly turns the exact product from the reference image in crisp daylight while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_coworking_table_phone_clip',
    number: 1584,
    name: 'Raw Phone Coworking Desk Clip',
    descMy: 'Coworking Space စားပွဲပေါ်တွင် အလုပ်လုပ်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Creator Workday Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'home', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Tech Gadget၊ Laptop Accessories၊ ဓာတ်ဘူးနှင့် Productivity Product များ',
    bestForLabelEn: 'Tech Gadgets, Tumblers, Desk Gear & Creator Essentials',
    buildPrompt: () =>
      `A relatable handheld smartphone clip filmed at a bright shared wooden coworking table beside a laptop and coffee cup in soft natural daylight as a hand lifts and angles the exact product from the reference image cleanly toward the phone camera while preserving the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_coffee_cup_tote_walk_phone',
    number: 1585,
    name: 'Raw Phone Errand Tote & Coffee Walk',
    descMy: 'အပြင်ထွက်ကော်ဖီဝယ်ပြန်လာရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Daily Routine Walk Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'နေ့စဉ်သုံး ဖက်ရှင်၊ အိတ်၊ အလှကုန်နှင့် Lifestyle Product များ',
    bestForLabelEn: 'Daily-Routine Beauty, Apparel, Bags & Portable Tech',
    buildPrompt: () =>
      `A candid handheld smartphone lifestyle clip walking along a sunny neighborhood street with casual everyday motion as a hand holds up and shows the exact product from the reference image cleanly in open morning daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pvd_outdoor_stairs_sit_phone',
    number: 1586,
    name: 'Raw Phone Sunny Outdoor Steps Clip',
    descMy: 'နေသာသော အပြင်ဘက်လှေကားထစ်လေးပေါ်ထိုင်ပြီး ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Street Aesthetic Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['fashion', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'Streetwear၊ ဖိနပ်၊ အိတ်၊ Gadget နှင့် Youth Fashion Product များ',
    bestForLabelEn: 'Streetwear, Sneakers, Bags, Tech & Youth Fashion',
    buildPrompt: () =>
      `An effortless handheld smartphone clip filmed while seated on sunlit concrete café steps outdoors in bright natural daylight as a hand holds and subtly turns the exact product from the reference image toward the phone lens while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_night_bazaar_handheld_phone',
    number: 1587,
    name: 'Raw Phone Night Market Handheld Clip',
    descMy: 'ညဈေးတန်းလျှောက်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Authentic Night-Out Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Mini Fan၊ Powerbank၊ Night-Out ဖက်ရှင်နှင့် Everyday Gadget များ',
    bestForLabelEn: 'Mini Fans, Powerbanks, Streetwear & Night-Out Essentials',
    buildPrompt: () =>
      `A genuine handheld smartphone vlog clip walking through a lively warm-lit outdoor night market with colorful stall lights softly blurred behind as a hand holds the exact product from the reference image clearly in bright warm ambient light while keeping the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_sunny_bus_stop_wait_phone',
    number: 1588,
    name: 'Raw Phone Street-Side Waiting Clip',
    descMy: 'လမ်းဘေးကားစောင့်နေချိန် ကိုယ်တိုင်ဖုန်းဖြင့်အမြန်ရိုက်ပြသည့် Real Everyday Commute Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Portable Fan၊ Sunscreen၊ မျက်မှန်၊ Earbuds နှင့် Commute Product များ',
    bestForLabelEn: 'Portable Fans, Sunscreen, Eyewear & Daily Commute Tech',
    buildPrompt: () =>
      `A spontaneous handheld smartphone clip filmed outdoors while waiting along a shaded sunlit city street with soft passing traffic blurred behind as a hand raises and angles the exact product from the reference image in clear daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_garden_cafe_wood_table_phone',
    number: 1589,
    name: 'Raw Phone Garden Cafe Wood Table Clip',
    descMy: 'ဥယျာဉ်ကော်ဖီဆိုင် သစ်သားစားပွဲပေါ်တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Cozy Outdoor Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ ဖက်ရှင် Accessories နှင့် Aesthetic Product များ',
    bestForLabelEn: 'Garden-Cafe Beauty, Perfume, Accessories & Drinks',
    buildPrompt: () =>
      `A warm natural handheld smartphone clip shot over a rustic wooden table inside a leafy outdoor garden café bathed in dappled afternoon sunshine as a hand picks up and gently turns the exact product from the reference image toward the phone lens while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_friend_table_pass_phone_clip',
    number: 1590,
    name: 'Raw Phone Showing-a-Friend Cafe Clip',
    descMy: 'သူငယ်ချင်းကို ကော်ဖီဆိုင်စားပွဲမှာ ထုတ်ပြနေသလို ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ထားသည့် Word-of-Mouth Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Word-of-Mouth Recommend စတိုင် Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Friendly Show-and-Tell Smartphone Clips for All Products',
    buildPrompt: () =>
      `A natural candid smartphone clip filmed across a sunlit café table as a hand enthusiastically lifts and tilts the exact product from the reference image forward as if showing a great find to a friend in bright real-life daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },

  // 1591-1600: Real Outdoor Travel Moments, Street Pockets & #1600 Outdoor Phone Master
  {
    id: 'pvd_open_trunk_roadtrip_phone',
    number: 1591,
    name: 'Raw Phone Roadtrip Car Trunk Clip',
    descMy: 'ခရီးထွက်ချိန် ကားနောက်ဖုံးဖွင့်ထားသည့်နေရာတွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Travel Gear Phone Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'home', 'fashion', 'pet', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Camping/Car Gear၊ ခရီးဆောင်အိတ်၊ ဓာတ်ဘူး၊ Pet နှင့် Outdoor Product များ',
    bestForLabelEn: 'Roadtrip Gear, Car Essentials, Travel Bags & Pet Supplies',
    buildPrompt: () =>
      `An authentic handheld smartphone travel clip filmed outdoors beside an open SUV trunk packed neatly for a weekend trip in bright morning daylight as a hand lifts and shows the exact product from the reference image cleanly toward the phone camera while preserving the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_shaded_tree_walk_phone_clip',
    number: 1592,
    name: 'Raw Phone Shaded Tree-Lined Path Clip',
    descMy: 'သစ်ပင်အရိပ်အေးအေးလမ်းလေးပေါ်လျှောက်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Fresh Daylight Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'သဘာဝအလင်းလှလှဖြင့် ပြသလိုသော Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Natural Shaded Daylight Phone Clips for All Products',
    buildPrompt: () =>
      `A soothing handheld smartphone walk along a sunlit tree-lined neighborhood path with soft dappled shadows flickering gently across the ground as a hand holds up and angles the exact product from the reference image in flattering open shade while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_bright_plaza_daylight_phone',
    number: 1593,
    name: 'Raw Phone Sunny City Plaza Clip',
    descMy: 'နေသာသော မြို့လယ် Plaza ရင်ပြင်တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Crisp Urban Daylight Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Urban Fashion၊ မျက်မှန်၊ Sunscreen၊ Gadget နှင့် နေ့စဉ်သုံး Product များ',
    bestForLabelEn: 'Urban Fashion, Eyewear, Sunscreen & Daily Tech',
    buildPrompt: () =>
      `A crisp candid smartphone video shot handheld in a bright open city plaza with clean modern architecture softly blurred behind as a hand holds and rotates the exact product from the reference image in clear afternoon sunshine while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pvd_ferry_railing_wind_phone',
    number: 1594,
    name: 'Raw Phone Waterfront Ferry Breeze Clip',
    descMy: 'ကူးတို့သင်္ဘော/မြစ်ကမ်းလက်ရန်းဘေးတွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Real Travel Breeze Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Travel Essentials၊ Sunscreen၊ မျက်မှန်၊ ဖက်ရှင်နှင့် Camera/Gadget များ',
    bestForLabelEn: 'Waterfront Travel Beauty, Eyewear, Apparel & Tech',
    buildPrompt: () =>
      `A breezy handheld smartphone clip filmed by a sunlit waterfront ferry railing with sparkling rippled water blurred behind as a hand holds up and gently tilts the exact product from the reference image in open coastal daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_temple_alley_sunlight_phone',
    number: 1595,
    name: 'Raw Phone Quiet Heritage Lane Clip',
    descMy: 'နေရောင်လှလှကျနေသော လမ်းကြားဟောင်းလေးထဲလျှောက်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Warm Cultural Vlog Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'general'],
    bestForLabelMy: 'ဖက်ရှင်၊ လက်မှု/Boutique Product၊ ရေမွှေးနှင့် Aesthetic Lifestyle များ',
    bestForLabelEn: 'Boutique Fashion, Artisan Goods, Fragrance & Travel Vlogs',
    buildPrompt: () =>
      `A warm atmospheric handheld smartphone video walking through a quiet sunlit old-town stone lane with textured warm walls blurred behind as a hand holds and turns the exact product from the reference image in soft golden daylight while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_golden_hour_car_window_phone',
    number: 1596,
    name: 'Raw Phone Golden-Hour Car Window Clip',
    descMy: 'ညနေခင်းရွှေရောင်နေခြည်ကျနေသော ကားပြတင်းပေါက်ဘေးတွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Warm Car UGC',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Lip Gloss၊ ရေမွှေး၊ မျက်မှန်၊ ဖက်ရှင်နှင့် Golden-Hour Car Review များ',
    bestForLabelEn: 'Golden-Hour Car Review Beauty, Perfume, Eyewear & Tech',
    buildPrompt: () =>
      `A flattering golden-hour handheld smartphone clip shot inside a parked car as warm late-afternoon sunbeams slant through the side window onto a hand gently rotating the exact product from the reference image cleanly in frame while keeping the exact product design, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'pvd_quick_pocket_pull_street_phone',
    number: 1597,
    name: 'Raw Phone Street Quick-Pull Check',
    descMy: 'အပြင်လမ်းလျှောက်ရင်း အိတ်ကပ်/လွယ်အိတ်ထဲမှချက်ချင်းထုတ်ပြီး ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Candid Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'Earbuds၊ Mini Perfume၊ Lip Balm၊ Powerbank နှင့် Pocket Product များ',
    bestForLabelEn: 'Pocket-Sized Tech, Lip Care, Mini Perfumes & Daily Carry',
    buildPrompt: () =>
      `A spontaneous candid smartphone video filmed handheld outdoors on a bright sunny street as a hand pulls the exact product from the reference image out of a casual bag or pocket and shows it cleanly toward the phone lens in open daylight while preserving the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'pvd_candid_outdoor_scale_phone',
    number: 1598,
    name: 'Raw Phone Outdoor True-Size Hold',
    descMy: 'အပြင်ဘက်သဘာဝအလင်းထဲတွင် လက်ထဲကိုင်ပြီး အရွယ်အစားအမှန်ကို ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Trust Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရွယ်အစားနှင့် အရောင်အမှန်သက်သေပြလိုသော Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Outdoor True-Size & True-Color Phone Clips for All Products',
    buildPrompt: () =>
      `An honest handheld smartphone scale-and-color check shot outdoors in bright even open daylight with softly blurred park trees behind as a hand holds and rotates the exact product from the reference image clearly in palm view while preserving the exact product proportions, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_real_vlog_daily_carry_phone',
    number: 1599,
    name: 'Raw Phone Daily-Carry Mini Vlog',
    descMy: 'တစ်နေ့တာအပြင်ထွက် Vlog ရိုက်နေရင်း ကိုယ်တိုင်ဖုန်းကင်မရာဖြင့် Product ကို ချပြသည့် Natural Vlog Clip',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Daily Vlog နှင့် Authentic Lifestyle Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Authentic Daily-Vlog Smartphone Clips for All Products',
    buildPrompt: () =>
      `An organic mini-vlog video shot on a handheld smartphone while out running sunlit daytime errands as a hand lifts the exact product from the reference image into natural foreground focus and tilts it casually to show real everyday appeal while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_authentic_outdoor_phone_1600',
    number: 1600,
    name: 'Authentic Daily Phone Vlog #1600 Master',
    descMy: 'အပြင်ဘက်သဘာဝနေရောင်နှင့် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ခံစားချက် အသဘာဝဆုံး #1600 Master Phone Vlog',
    styleCategory: 'raw_phone_outdoor_daily',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'High-Trust Real-Phone TikTok & Reels Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'All High-Trust Outdoor Smartphone UGC & Daily Vlog Ads',
    buildPrompt: () =>
      `A flagship authentic #1600 outdoor daily-vlog clip shot on a handheld smartphone in crisp sunlit open daylight with genuine organic hand movement as a hand smoothly raises, turns, and highlights the exact product from the reference image in razor-sharp phone focus while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
];
