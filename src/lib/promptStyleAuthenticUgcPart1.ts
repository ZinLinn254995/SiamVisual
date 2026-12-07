import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type AuthenticUgcPart1CategoryId =
  | 'natural_phone_hooks'
  | 'raw_phone_ugc'
  | 'first_person_pov';

export type AuthenticUgcPart1StyleId =
  // 1. Natural Phone Hooks (24)
  | 'nph_pocket_pull_daylight_hook'
  | 'nph_tote_bag_find_hook'
  | 'nph_desk_clutter_swap_hook'
  | 'nph_parcel_corner_peek_hook'
  | 'nph_drawer_open_grab_hook'
  | 'nph_fridge_door_grab_hook'
  | 'nph_cafe_friend_slide_hook'
  | 'nph_phone_down_pickup_hook'
  | 'nph_morning_rush_grab_hook'
  | 'nph_suitcase_pack_fit_hook'
  | 'nph_car_console_reach_hook'
  | 'nph_mirror_double_take_hook'
  | 'nph_skeptic_daylight_check_hook'
  | 'nph_hand_wipe_room_hook'
  | 'nph_wood_table_tap_hook'
  | 'nph_back_to_front_turn_hook'
  | 'nph_detail_close_pullback_hook'
  | 'nph_shadow_tilt_up_hook'
  | 'nph_pouch_unzip_peek_hook'
  | 'nph_bed_haul_pull_hook'
  | 'nph_bedside_lamp_reach_hook'
  | 'nph_kitchen_counter_grab_hook'
  | 'nph_coworker_desk_spot_hook'
  | 'nph_this_or_that_pick_hook'
  // 2. Home & Daily Phone Clips (24)
  | 'rph_handheld_bed_daylight_clip'
  | 'rph_study_desk_everyday_clip'
  | 'rph_living_window_natural_clip'
  | 'rph_sofa_afternoon_chill_clip'
  | 'rph_kitchen_counter_real_clip'
  | 'rph_bathroom_vanity_mirror_clip'
  | 'rph_propped_phone_desk_review'
  | 'rph_linen_bedsheet_casual_clip'
  | 'rph_warm_bedside_lamp_clip'
  | 'rph_balcony_breeze_daylight_clip'
  | 'rph_entryway_console_grab_clip'
  | 'rph_floor_rug_casual_sit_clip'
  | 'pvd_sidewalk_walk_phone_clip'
  | 'pvd_cafe_iced_coffee_phone'
  | 'pvd_car_passenger_seat_phone'
  | 'pvd_mall_bench_shopping_phone'
  | 'pvd_park_bench_daylight_phone'
  | 'pvd_office_break_desk_phone'
  | 'pvd_commute_window_phone_clip'
  | 'pvd_bakery_window_seat_phone'
  | 'pvd_gym_bench_break_phone'
  | 'pvd_garden_cafe_wood_table_phone'
  | 'pvd_weekend_market_walk_phone'
  | 'pvd_hotel_desk_travel_phone'
  // 3. Natural First-Person POV (24)
  | 'pov_eye_level_pickup_desk'
  | 'pov_bag_dump_pullout'
  | 'pov_bedroom_drawer_open'
  | 'pov_morning_curtain_reach'
  | 'pov_bathroom_routine_mirror'
  | 'pov_kitchen_counter_daily_use'
  | 'pov_car_cupholder_reach'
  | 'pov_office_desk_daily_carry'
  | 'pov_couch_evening_unwind'
  | 'pov_cafe_tabletop_use'
  | 'pov_packing_tote_before_out'
  | 'pov_label_detail_close_check'
  | 'pov_hand_back_texture_test'
  | 'pov_zip_click_mechanism_test'
  | 'pov_front_door_heading_out'
  | 'pov_bedside_reach_before_sleep'
  | 'pov_rainy_window_indoor_use'
  | 'pov_shopping_bag_pullout'
  | 'pov_laptop_break_quick_reach'
  | 'pov_gym_bag_gear_grab'
  | 'pov_mirror_height_quick_check'
  | 'pov_sunlit_balcony_pause'
  | 'pov_shelf_tidy_placement'
  | 'pov_honest_first_impression_turn';

export interface AuthenticUgcPart1Style {
  id: AuthenticUgcPart1StyleId;
  name: string;
  descMy: string;
  styleCategory: AuthenticUgcPart1CategoryId;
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

export const AUTHENTIC_UGC_PART1_STYLES: AuthenticUgcPart1Style[] = [
  // ============================================================================
  // 1. NATURAL PHONE HOOKS (0-3s) — 24 Real Human Smartphone Opening Hooks
  // ============================================================================
  {
    id: 'nph_pocket_pull_daylight_hook',
    name: 'Jacket Pocket Pull-Out Hook',
    descMy: 'အင်္ကျီအိတ်ကပ်ထဲကနေ Product ကို သဘာဝကျကျဆွဲထုတ်ပြတဲ့ 0-3s ဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'အိတ်ဆောင် အလှကုန်၊ နားကြပ်၊ ရေမွှေး၊ Gadget နှင့် နေ့စဉ်သယ်ပစ္စည်း',
    bestForLabelEn: 'Pocket-Sized Beauty, Earbuds, Perfume & Daily Carry',
    buildPrompt: () =>
      `A candid handheld smartphone opening hook filmed in soft outdoor daylight where a real person reaches casually into a jacket pocket and pulls out the exact product from the reference image toward the phone lens with slight natural hand wobble, preserving the original product design, colors, shape, and logos completely unchanged.`,
  },
  {
    id: 'nph_tote_bag_find_hook',
    name: 'Tote Bag Reach-In Hook',
    descMy: 'အိတ်ထဲကို လက်နှိုက်ပြီး နေ့စဉ်မပါမဖြစ်ပစ္စည်းလို ထုတ်ပြတဲ့ ဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'အိတ်ထဲအမြဲဆောင်ထားရမည့် Beauty၊ ဖက်ရှင်နှင့် Gadget များ',
    bestForLabelEn: 'Everyday Tote Carry, Beauty, Tech & Accessories',
    buildPrompt: () =>
      `A raw unpolished smartphone opening hook shot handheld over a real wooden cafe table as a hand unzips a lived-in canvas tote bag and pulls out the exact product from the reference image in natural window daylight, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_desk_clutter_swap_hook',
    name: 'Push-Clutter-Aside Swap Hook',
    descMy: 'ရှုပ်နေတဲ့စားပွဲပေါ်က ပစ္စည်းဟောင်းကို ဘေးတွန်းဖယ်ပြီး Product ချပြတဲ့ Problem Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'သမားရိုးကျထက် ပိုကောင်းကြောင်းပြမည့် Product အားလုံး',
    bestForLabelEn: 'All Products — Real Desk Swap-Out Problem Hook',
    buildPrompt: () =>
      `A natural handheld smartphone opening hook filmed on a real lived-in home desk in morning window light where a hand pushes messy everyday clutter aside and sets down the exact product from the reference image clearly in frame, preserving the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_parcel_corner_peek_hook',
    name: 'Parcel Corner Peek Hook',
    descMy: 'ရောက်လာတဲ့ပါဆယ်ဘူးအစွန်းလေး ဟကြည့်ပြီး သိချင်စိတ်နှိုးဆွတဲ့ ဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok Shop Delivery & Curiosity Unboxing Product အားလုံး',
    bestForLabelEn: 'All Products — Real Delivery Parcel Peek Hook',
    buildPrompt: () =>
      `A casual shot-on-phone opening hook filmed handheld over a real bedroom bedspread where two hands peel back one corner of a freshly delivered cardboard parcel in natural room daylight to reveal a first glimpse of the exact product from the reference image inside, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_drawer_open_grab_hook',
    name: 'Bedroom Drawer Slide-Open Hook',
    descMy: 'အခန်းအံဆွဲလေး ဆွဲဖွင့်လိုက်ပြီး အထဲက Product ကို ချက်ချင်းလှမ်းယူပြတဲ့ Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'Vanity Skincare၊ လက်ဝတ်ရတနာ၊ Desk Gadget နှင့် အိမ်သုံးပစ္စည်း',
    bestForLabelEn: 'Vanity Skincare, Jewelry, Desk Tech & Home Organizers',
    buildPrompt: () =>
      `A natural handheld smartphone opening hook filmed from above as a person slides open an everyday wooden bedroom drawer in soft morning daylight and reaches directly for the exact product from the reference image nestled inside, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_fridge_door_grab_hook',
    name: 'Fridge Door Open Grab Hook',
    descMy: 'ရေခဲသေတ္တာတံခါးဖွင့်လိုက်ပြီး တန်းလှမ်းယူပြတဲ့ သဘာဝဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['wellness', 'beauty', 'home', 'pet'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'အအေး/သောက်စရာ၊ Healthy Snack၊ Cooling Skincare နှင့် မီးဖိုချောင်သုံး',
    bestForLabelEn: 'Drinks, Snacks, Cooling Skincare & Kitchen Items',
    buildPrompt: () =>
      `A raw real-life smartphone opening hook filmed handheld as a home refrigerator door swings open with ordinary fridge lighting and a hand reaches right past everyday groceries to grab the exact product from the reference image from the shelf, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_cafe_friend_slide_hook',
    name: 'Friend Cafe Table Slide Hook',
    descMy: 'သူငယ်ချင်းက ကော်ဖီဆိုင်စားပွဲပေါ်ကနေ Product လေးတိုးပေးလိုက်တဲ့ ဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'သူငယ်ချင်းအချင်းချင်း Recommend ပေးချင်စရာ Viral Product အားလုံး',
    bestForLabelEn: 'All Products — Casual Friend Recommendation Hook',
    buildPrompt: () =>
      `A candid handheld smartphone opening hook shot across a sunlit wooden cafe table beside an iced coffee cup where a friend gently slides the exact product from the reference image across the table toward the camera into natural focus, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_phone_down_pickup_hook',
    name: 'Put-Down-Phone Grab Hook',
    descMy: 'ဖုန်းချလိုက်ပြီး Product ကို ချက်ချင်းကောက်ကိုင်ကြည့်လိုက်တဲ့ 0-3s ဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Scroll နေသူတွေကို ချက်ချင်းရပ်ကြည့်စေမည့် Product အားလုံး',
    bestForLabelEn: 'All Products — Relatable Scroll-Breaker Hook',
    buildPrompt: () =>
      `A casual handheld smartphone opening hook in bright natural room daylight where a hand sets a second phone face-down on a lived-in wooden table and immediately picks up the exact product from the reference image closer to the camera, preserving its original design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_morning_rush_grab_hook',
    name: 'Morning Rush Vanity Grab Hook',
    descMy: 'မနက်ခင်းအလျင်လိုနေချိန် တခြားဟာတွေကျော်ပြီး ဒီ Product ကိုပဲ တန်းယူပြတဲ့ Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'မနက်ခင်းအချိန်ကုန်သက်သာစေသော Skincare၊ ဖက်ရှင်နှင့် Daily Item',
    bestForLabelEn: 'Time-Saving Morning Beauty, Tech & Everyday Items',
    buildPrompt: () =>
      `An authentic handheld smartphone opening hook shot in soft natural bedroom morning light where a hurried hand skips past ordinary messy vanity items and grabs only the exact product from the reference image cleanly off the table, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_suitcase_pack_fit_hook',
    name: 'Suitcase Packing Fit Hook',
    descMy: 'ခရီးဆောင်အိတ်ထဲ ပစ္စည်းတွေစီထည့်ရင်း ဒါလေးပါအောင်ထည့်ပြတဲ့ Travel Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['fashion', 'home', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'ခရီးသွားပစ္စည်း၊ Portable Gadget၊ Travel Skincare နှင့် Organizer',
    bestForLabelEn: 'Travel Gear, Compact Gadgets, Mini Beauty & Organizers',
    buildPrompt: () =>
      `A real-life handheld smartphone opening hook filmed over an open suitcase on a sunlit bedroom bed as two hands tuck the exact product from the reference image neatly into a compact corner pocket before zipping up, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_car_console_reach_hook',
    name: 'Parked Car Console Reach Hook',
    descMy: 'ကားထဲထိုင်နေရင်း ဘေးခုံ/Console ကနေ Product ကို လှမ်းယူပြတဲ့ ဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['gadget', 'beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'home_kitchen', 'beverage_food', 'general'],
    bestForLabelMy: 'ကားသုံးပစ္စည်း၊ ခရီးသွား Gadget၊ Lip Balm/Sunscreen နှင့် Tumbler',
    bestForLabelEn: 'Car Accessories, Commute Tech, Beauty & Drinkware',
    buildPrompt: () =>
      `A candid shot-on-phone opening hook filmed inside a parked car in natural side-window daylight where a hand reaches over to the center console and lifts the exact product from the reference image into clear handheld focus, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_mirror_double_take_hook',
    name: 'Bedroom Mirror Glance Hook',
    descMy: 'အခန်းမှန်တင်ခုံရှေ့ ဖြတ်ရိုက်ရင်း Product ပေါ်ပြန်လှည့်ရပ်ပြတဲ့ ဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Everyday Routine Product များ',
    bestForLabelEn: 'Skincare, Perfume, Fashion & Vanity Essentials',
    buildPrompt: () =>
      `A natural handheld smartphone opening hook panning casually past a lived-in bedroom dressing mirror in soft window daylight before pausing and tilting closer onto the exact product from the reference image resting on the table, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_skeptic_daylight_check_hook',
    name: 'Honest Skeptic First-Check Hook',
    descMy: 'တကယ်ကောင်းရဲ့လား စစ်ကြည့်သလို ပြတင်းပေါက်အလင်းအောက် ကိုင်စစ်ပြတဲ့ Trust Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Honest Review နဲ့ Quality ယုံကြည်မှုတည်ဆောက်မည့် Product အားလုံး',
    bestForLabelEn: 'All Products — Honest Skeptic Quality-Check Hook',
    buildPrompt: () =>
      `An unpolished handheld smartphone opening hook filmed by a bright home window where two real hands hold and tilt the exact product from the reference image slowly side to side as if inspecting its real build quality for the first time, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_hand_wipe_room_hook',
    name: 'Casual Hand-Over-Lens Hook',
    descMy: 'ဖုန်းကင်မရာရှေ့ လက်တစ်ချက်အုပ်ဖယ်လိုက်ပြီး အခန်းထဲက Product ကိုပြတဲ့ ဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Creator စတိုင် ရိုးရိုးရှင်းရှင်း Transition ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Casual Creator Lens-Wipe Hook',
    buildPrompt: () =>
      `A simple creator-style smartphone opening hook where a real hand casually passes across the phone lens and pulls away to reveal the exact product from the reference image sitting on a sunlit home desk in authentic everyday room lighting, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_wood_table_tap_hook',
    name: 'Casual Tabletop Double-Tap Hook',
    descMy: 'သစ်သားစားပွဲပေါ် Product ဘေး လက်ချောင်းနှစ်ချက်ခေါက်ပြီး ညွှန်ပြတဲ့ Real Phone Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ASMR ခံစားမှုနှင့် Natural Review ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Natural Finger-Tap Attention Hook',
    buildPrompt: () =>
      `A raw handheld smartphone opening hook filmed close on a real wooden home table in natural daylight where fingertips casually tap twice beside the exact product from the reference image and gently nudge it toward the phone camera, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_back_to_front_turn_hook',
    name: 'Back-to-Front Hand Pivot Hook',
    descMy: 'နောက်ဘက်အခြမ်းကနေ ရှေ့မျက်နှာစာကို လက်နဲ့ဖြည်းဖြည်းလှည့်ပြတဲ့ Curiosity Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ဒီဇိုင်းနှင့် Packaging ရှေ့ဘက်လှပသော Product အားလုံး',
    bestForLabelEn: 'All Products — Real Hand Back-to-Front Turn Hook',
    buildPrompt: () =>
      `A natural handheld smartphone opening hook starting on the back side of the exact product from the reference image on a sunlit home desk before real fingers calmly turn it around to show the front label clearly to the phone lens, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_detail_close_pullback_hook',
    name: 'Close Detail Pull-Back Hook',
    descMy: 'အစမှာ အနီးကပ်အစိတ်အပိုင်းလေးပြပြီးမှ ဖုန်းကိုနည်းနည်းပြန်ဆွဲခွာပြတဲ့ Curiosity Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Curiosity → Reveal Pattern နဲ့ အကိုက်ဆုံး Product အားလုံး',
    bestForLabelEn: 'All Products — Handheld Close-to-Full Pullback Hook',
    buildPrompt: () =>
      `A candid handheld smartphone opening hook starting very close on one tactile detail corner of the exact product from the reference image on a natural linen table before the creator smoothly pulls the phone slightly back to show the whole item, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_shadow_tilt_up_hook',
    name: 'Window Shadow Tilt-Up Hook',
    descMy: 'စားပွဲပေါ်က နေရောင်ခြည်အရိပ်လေးကနေ Product ဆီ ဖုန်းကင်မရာလှန်တင်ပြတဲ့ Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Aesthetic ရေမွှေး၊ အလှကုန်၊ အိမ်သုံးနှင့် ဖက်ရှင်ပစ္စည်းများ',
    bestForLabelEn: 'Natural Daylight Perfume, Skincare, Home & Design Picks',
    buildPrompt: () =>
      `An authentic handheld smartphone opening hook starting on the soft afternoon window shadow cast across a real wooden tabletop and gently tilting up onto the exact product from the reference image sitting in natural daylight, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_pouch_unzip_peek_hook',
    name: 'Travel Pouch Unzip Peek Hook',
    descMy: 'အိတ်သေးလေးဇစ်ဆွဲဖွင့်ပြီး အထဲက Product ကို ချောင်းပြတဲ့ Curiosity ဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Makeup Pouch၊ Tech Accessory၊ ဖက်ရှင်နှင့် ခရီးသွားပစ္စည်းများ',
    bestForLabelEn: 'Beauty Pouches, Tech Cases, Accessories & Travel Gear',
    buildPrompt: () =>
      `A casual shot-on-phone opening hook filmed on a sunlit bed or table as two real hands slowly unzip a fabric everyday pouch to reveal the exact product from the reference image tucked neatly inside, preserving its original design, colors, shape, and logos completely unchanged.`,
  },
  {
    id: 'nph_bed_haul_pull_hook',
    name: 'Shopping Bag Bed Pull-Out Hook',
    descMy: 'ကုတင်ပေါ်က ဈေးဝယ်အိတ်ထဲကနေ Product ကို ဆွဲထုတ်ပြတဲ့ Real Haul ဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Shopping Haul နှင့် New Buy ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Casual Bedroom Haul Pull-Out Hook',
    buildPrompt: () =>
      `A raw handheld smartphone opening hook filmed sitting on a cozy unmade bedroom bed in natural daylight as a hand reaches into a crinkly shopping bag and pulls out the exact product from the reference image toward the lens, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_bedside_lamp_reach_hook',
    name: 'Nightstand Warm-Lamp Reach Hook',
    descMy: 'ညဘက်မီးအိမ်ရောင်လေးအောက် ကုတင်ဘေးစားပွဲကနေ လှမ်းယူပြတဲ့ Cozy ဖုန်းရိုက် Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'Night Skincare၊ Sleep/Wellness၊ Charger နှင့် အိပ်ခန်းသုံးပစ္စည်း',
    bestForLabelEn: 'Night Skincare, Sleep Wellness, Chargers & Bedroom Items',
    buildPrompt: () =>
      `A quiet handheld smartphone opening hook filmed at night beside a warm ordinary bedside lamp where a relaxed hand reaches across a cluttered wooden nightstand to pick up the exact product from the reference image, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_kitchen_counter_grab_hook',
    name: 'Kitchen Counter Helper Grab Hook',
    descMy: 'မီးဖိုချောင်စားပွဲပေါ် အလုပ်လုပ်နေရင်း တန်းလှမ်းယူသုံးပြတဲ့ Real Problem Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['home', 'wellness', 'gadget', 'pet'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'မီးဖိုချောင်သုံး၊ သန့်ရှင်းရေး၊ သောက်စရာနှင့် Home Helper များ',
    bestForLabelEn: 'Kitchen Tools, Food & Drink, Cleaning & Home Helpers',
    buildPrompt: () =>
      `A natural handheld smartphone opening hook filmed over a real home kitchen counter in ordinary daylight as a hand reaches past daily dishes and grabs the exact product from the reference image ready to use, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_coworker_desk_spot_hook',
    name: 'Office Desk Eye-Catch Hook',
    descMy: 'ရုံးစားပွဲပေါ်မှာတွေ့ပြီး ဘေးလူက အနီးကပ်လှမ်းကြည့်သလို ရိုက်ပြတဲ့ Curiosity Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'ရုံးသုံး Gadget၊ Tumbler၊ Hand Cream နှင့် Desk Accessory များ',
    bestForLabelEn: 'Office Tech, Desk Tumblers, Beauty & Workspace Picks',
    buildPrompt: () =>
      `A casual handheld smartphone opening hook stepping up to a real everyday office desk beside a laptop and notebook as the phone moves naturally closer onto the exact product from the reference image in standard indoor daylight, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'nph_this_or_that_pick_hook',
    name: 'Everyday Choice Pick-Up Hook',
    descMy: 'စားပွဲပေါ်ကပစ္စည်းတွေကြား လက်ဝဲကြည့်ပြီး ဒီ Product ကိုပဲ တိတိကျကျရွေးယူပြတဲ့ Hook',
    styleCategory: 'natural_phone_hooks',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Winner Product ဖြစ်ကြောင်း ချက်ချင်းပြမည့် ပစ္စည်းအားလုံး',
    bestForLabelEn: 'All Products — Casual Everyday Winner-Pick Hook',
    buildPrompt: () =>
      `An authentic handheld smartphone opening hook shot over a sunlit wooden tabletop where a hand pauses briefly over ordinary everyday items before decisively picking up the exact product from the reference image into clear close focus, preserving its original design, colors, and logos completely unchanged.`,
  },

  // ============================================================================
  // 2. HOME & DAILY PHONE CLIPS — 24 Raw Human Smartphone Clips (12 Home + 12 Outdoor)
  // ============================================================================
  {
    id: 'rph_handheld_bed_daylight_clip',
    name: 'Raw Phone Bedside Daylight Clip',
    descMy: 'အိပ်ရာဘေးပြတင်းပေါက်အလင်းနဲ့ ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြတဲ့ အသဘာဝဆုံး Home Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ကြော်ငြာမဆန်ဘဲ ယုံကြည်မှုအမြင့်ဆုံးပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Authentic Bedside Morning Phone Clip',
    buildPrompt: () =>
      `A candid handheld smartphone video filmed by an ordinary person sitting near a sunlit bedroom window with real natural phone exposure and unmade linen sheets softly behind as one hand holds and gently tilts the exact product from the reference image, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_study_desk_everyday_clip',
    name: 'Raw Phone Study Desk Review Clip',
    descMy: 'စာကြည့်စားပွဲပေါ် ကိုယ်တိုင်ဖုန်းနဲ့ရိုက်ပြတဲ့ ရိုးရှင်းသဘာဝ Desk UGC Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Gadget၊ Desk Organizer၊ Skincare နှင့် နေ့စဉ်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Desk Gadgets, Organizers, Skincare & Daily Reviews',
    buildPrompt: () =>
      `An unpolished handheld smartphone clip filmed at a real lived-in home study desk beside a closed notebook and mug in casual room daylight as a hand turns the exact product from the reference image naturally toward the phone camera, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_living_window_natural_clip',
    name: 'Raw Phone Sunlit Window Hold',
    descMy: 'ဧည့်ခန်းပြတင်းပေါက် နေရောင်ခြည်နွေးနွေးအောက် ဖုန်းနဲ့ကိုင်ရိုက်ပြတဲ့ သဘာဝ Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရောင်မှန်နှင့် အသားအစစ်ကို သဘာဝအလင်းနဲ့ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — True-Color Window Daylight Phone Clip',
    buildPrompt: () =>
      `A genuine shot-on-phone clip recorded handheld beside a bright living-room window with sheer home curtains softly behind as a creator holds up the exact product from the reference image in clear true-to-life daylight, preserving the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_sofa_afternoon_chill_clip',
    name: 'Raw Phone Cozy Sofa Chill Clip',
    descMy: 'နေ့လယ်ခင်း ဆိုဖာပေါ်အေးဆေးထိုင်ရင်း ကိုယ်တိုင်ဖုန်းနဲ့ရိုက်ပြတဲ့ Casual Home Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အိမ်တွင်းသုံး၊ ဖက်ရှင်၊ Gadget၊ Pet Care နှင့် Lifestyle Product များ',
    bestForLabelEn: 'Home, Fashion, Tech, Pet Care & Casual Couch Reviews',
    buildPrompt: () =>
      `A relaxed handheld smartphone video filmed while lounging on a fabric living-room sofa in soft afternoon daylight with ordinary throw pillows in the background as a hand holds and turns the exact product from the reference image casually, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_kitchen_counter_real_clip',
    name: 'Raw Phone Kitchen Counter Clip',
    descMy: 'မီးဖိုချောင်စားပွဲပေါ် သဘာဝအလင်းနဲ့ ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြတဲ့ Kitchen UGC Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['home', 'wellness', 'pet', 'beauty'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'မီးဖိုချောင်သုံး၊ သောက်စရာ၊ ဖြည့်စွက်အာဟာရနှင့် အိမ်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Kitchen Tools, Food & Drink, Supplements & Home Goods',
    buildPrompt: () =>
      `A real everyday smartphone video filmed handheld over an ordinary home kitchen countertop with everyday jars and appliances blurred naturally behind as a hand picks up and shows the exact product from the reference image in plain kitchen light, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_bathroom_vanity_mirror_clip',
    name: 'Raw Phone Bathroom Vanity Clip',
    descMy: 'ရေချိုးခန်းဘေစင်မှန်ရှေ့ မီးရောင်သဘာဝနဲ့ ကိုယ်တိုင်ဖုန်းရိုက်ပြတဲ့ Routine UGC Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'မျက်နှာသစ်၊ Skincare၊ ဆံပင်သုံးနှင့် ရေချိုးခန်းသုံးပစ္စည်းများ',
    bestForLabelEn: 'Cleansers, Skincare, Haircare & Bathroom Essentials',
    buildPrompt: () =>
      `A candid shot-on-phone video recorded handheld at a real home bathroom vanity counter in honest overhead mirror lighting with tiled walls behind as a hand holds the exact product from the reference image clearly in frame, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_propped_phone_desk_review',
    name: 'Propped-Phone Hands-Free Desk Clip',
    descMy: 'ဖုန်းကိုစားပွဲပေါ်ထောင်ထားပြီး လက်နှစ်ဖက်လွတ်လွတ်လပ်လပ်ပြတဲ့ Propped Phone Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hands-Free Review နှင့် လက်နှစ်ဖက်ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Stationary Propped-Phone Desk Clip',
    buildPrompt: () =>
      `A steady unpolished smartphone video filmed from a phone casually propped up on a home wooden desk in soft window daylight as a person sits across from the lens holding and angling the exact product from the reference image naturally, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_linen_bedsheet_casual_clip',
    name: 'Raw Phone Bedspread Lay-Down Clip',
    descMy: 'အိပ်ရာခင်းပေါ် Product ချပြီး ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြတဲ့ Soft Home UGC Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry', 'pet_care'],
    bestForLabelMy: 'ဖက်ရှင်၊ အလှကုန်၊ ရေမွှေး၊ အိတ်နှင့် Cozy Home Product များ',
    bestForLabelEn: 'Fashion, Beauty, Perfume, Bags & Bedroom Finds',
    buildPrompt: () =>
      `A casual handheld smartphone clip looking down at the exact product from the reference image resting on softly wrinkled cotton bedsheets in natural morning bedroom light with gentle organic phone movement, preserving the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_warm_bedside_lamp_clip',
    name: 'Raw Phone Nightstand Lamp Clip',
    descMy: 'ညဘက်မီးအိမ်ရောင်လေးအောက် အိပ်ခန်းထဲ ကိုယ်တိုင်ဖုန်းရိုက်ပြတဲ့ Evening UGC Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'Night Routine Skincare၊ Candle/Aroma၊ Sleep Wellness နှင့် Gadget',
    bestForLabelEn: 'Night Skincare, Aroma, Sleep Wellness & Bedside Tech',
    buildPrompt: () =>
      `A cozy unedited smartphone clip filmed handheld beside a warm home bedside lamp in the evening with authentic slight low-light phone grain as a hand lifts and tilts the exact product from the reference image gently, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_balcony_breeze_daylight_clip',
    name: 'Raw Phone Balcony Daylight Clip',
    descMy: 'အိမ်ဝရန်တာ လေနုအေးနဲ့ သဘာဝနေရောင်အောက် ဖုန်းနဲ့ရိုက်ပြတဲ့ Fresh Home Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Sunscreen၊ ရေမွှေး၊ ဖက်ရှင်၊ သောက်စရာနှင့် Fresh Daylight Product များ',
    bestForLabelEn: 'Sunscreen, Perfume, Fashion, Drinks & Outdoor-Ready Items',
    buildPrompt: () =>
      `A fresh handheld smartphone clip filmed standing on a small apartment balcony in bright open daylight with potted plants and neighborhood roofs softly blurred behind as a hand holds up the exact product from the reference image naturally, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_entryway_console_grab_clip',
    name: 'Raw Phone Entryway Shelf Clip',
    descMy: 'အိမ်အဝင်ဝစင်ပေါ်ကနေ အပြင်မထွက်ခင် ဖုန်းနဲ့ရိုက်ပြတဲ့ Daily Grab Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home', 'pet'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'အိတ်၊ ဖိနပ်၊ မျက်မှန်၊ ရေမွှေး၊ Pet Leash နှင့် Go-Out Essentials',
    bestForLabelEn: 'Bags, Eyewear, Perfume, Pet Gear & Everyday Carry',
    buildPrompt: () =>
      `A realistic handheld smartphone clip filmed by a home entryway table near the front door in soft indoor daylight as a person picks up the exact product from the reference image beside everyday keys before heading out, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_floor_rug_casual_sit_clip',
    name: 'Raw Phone Floor Rug Casual Clip',
    descMy: 'အခန်းကြမ်းပြင်ကော်ဇောပေါ်ထိုင်ပြီး ကိုယ်တိုင်ဖုန်းရိုက်ပြတဲ့ ချစ်စရာ Home UGC Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['home', 'pet', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['home_kitchen', 'pet_care', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'အိမ်သုံးပစ္စည်း၊ Pet ပစ္စည်း၊ ဖိနပ်/အိတ်နှင့် Fitness Gear များ',
    bestForLabelEn: 'Home Finds, Pet Supplies, Footwear, Bags & Fitness Gear',
    buildPrompt: () =>
      `A natural handheld smartphone clip filmed while sitting casually on a woven living-room floor rug in soft afternoon daylight as a person holds and examines the exact product from the reference image close to the phone lens, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_sidewalk_walk_phone_clip',
    name: 'Raw Phone City Sidewalk Walk Clip',
    descMy: 'လမ်းဘေးပလက်ဖောင်းပေါ်လမ်းလျှောက်ရင်း ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြတဲ့ Street Phone Vlog',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အပြင်ထွက်သယ်သုံးရသော ဖက်ရှင်၊ Gadget၊ အလှကုန်နှင့် Daily Product များ',
    bestForLabelEn: 'Everyday-Carry Fashion, Tech, Beauty & Street Vlog Clips',
    buildPrompt: () =>
      `A candid handheld smartphone video filmed while walking casually down a sunlit city sidewalk with gentle natural walking sway and real street background as a hand holds up the exact product from the reference image in open daylight, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_cafe_iced_coffee_phone',
    name: 'Raw Phone Cafe Table Iced Coffee Clip',
    descMy: 'ကော်ဖီဆိုင်စားပွဲမှာ ကော်ဖီအေးခွက်လေးဘေး ကိုယ်တိုင်ဖုန်းရိုက်ပြတဲ့ Cafe Phone Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Lip Gloss၊ ရေမွှေး၊ Gadget၊ မျက်မှန်နှင့် Cafe-Carry Product များ',
    bestForLabelEn: 'Cafe-Carry Beauty, Gadgets, Eyewear & Everyday Accessories',
    buildPrompt: () =>
      `A natural unpolished smartphone clip shot handheld over a real sunlit cafe table beside a plastic iced-latte cup with casual cafe background softly blurred behind as a hand picks up and turns the exact product from the reference image in daylight, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_car_passenger_seat_phone',
    name: 'Raw Phone Car Seat Daylight Review',
    descMy: 'ကားထဲထိုင်နေရင်း ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြတဲ့ အသဘာဝဆုံး Car-Review Phone Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ကားထဲသဘာဝ Review ရိုက်ချင်သော TikTok Product အားလုံး',
    bestForLabelEn: 'All Products — Classic Parked-Car UGC Review Clip',
    buildPrompt: () =>
      `An authentic handheld smartphone video filmed from the passenger seat of a parked car in bright natural windshield daylight with real car interior visible behind as a hand holds and angles the exact product from the reference image casually, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_mall_bench_shopping_phone',
    name: 'Raw Phone Mall Bench Break Clip',
    descMy: 'Shopping Mall ထိုင်ခုံပေါ်နားရင်း ဝယ်လာတာလေးဖုန်းနဲ့ရိုက်ပြတဲ့ Shopping Phone Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'ဖက်ရှင်၊ အလှကုန်၊ Gadget နှင့် Shopping Find Product များ',
    bestForLabelEn: 'Fashion, Beauty, Gadgets & Mall Haul Clips',
    buildPrompt: () =>
      `A candid handheld smartphone clip recorded while sitting on a quiet shopping-mall walkway bench in natural indoor skylight with shoppers blurred in the distance as a hand shows the exact product from the reference image casually toward the lens, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_park_bench_daylight_phone',
    name: 'Raw Phone Park Bench Breeze Clip',
    descMy: 'ပန်းခြံခုံတန်းလေးပေါ် သစ်ပင်ရိပ်အောက် ကိုယ်တိုင်ဖုန်းရိုက်ပြတဲ့ Outdoor Daylight Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'သဘာဝအလင်းနဲ့ Outdoor Vibe ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Shaded Park Bench Natural Phone Clip',
    buildPrompt: () =>
      `A fresh handheld smartphone clip filmed sitting on a wooden park bench under dappled green tree shade in natural afternoon daylight as a hand holds up and gently rotates the exact product from the reference image, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_office_break_desk_phone',
    name: 'Raw Phone Office Desk Break Clip',
    descMy: 'ရုံးနားချိန် ကိုယ့်အလုပ်စားပွဲမှာ ဖုန်းနဲ့အမြန်ရိုက်ပြတဲ့ Working-Adult UGC Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'ရုံးသုံး Gadget၊ Tumbler၊ Hand Cream၊ Snack နှင့် Work Essentials',
    bestForLabelEn: 'Office Gadgets, Drinkware, Desk Beauty & Work Essentials',
    buildPrompt: () =>
      `An authentic handheld smartphone video shot at an ordinary office cubicle desk beside a laptop and keyboard in natural window and office light as a hand holds and shows the exact product from the reference image casually, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_commute_window_phone_clip',
    name: 'Raw Phone Window Commute Clip',
    descMy: 'ဘတ်စ်ကား/ရထား ပြတင်းပေါက်ဘေးထိုင်ရင်း ဖုန်းနဲ့ရိုက်ပြတဲ့ Daily Commute Vlog Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'နားကြပ်၊ Powerbank၊ Mini Fan၊ Lip Balm နှင့် Commute Essentials',
    bestForLabelEn: 'Audio, Portable Tech, Mini Fans & Daily Commute Carry',
    buildPrompt: () =>
      `A realistic handheld smartphone clip filmed near a sunlit transit window during a calm daytime commute with city buildings drifting softly outside as a hand holds the exact product from the reference image steady in foreground focus, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_bakery_window_seat_phone',
    name: 'Raw Phone Bakery Window Seat Clip',
    descMy: 'မုန့်ဆိုင်ပြတင်းပေါက်ဘေးခုံမှာ နေရောင်ခြည်လေးနဲ့ ဖုန်းရိုက်ပြတဲ့ Cozy Outing Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'ရေမွှေး၊ နှုတ်ခမ်းနီ၊ ဖက်ရှင်အသုံးအဆောင်နှင့် Lifestyle Item များ',
    bestForLabelEn: 'Perfume, Lip Products, Accessories & Cozy Outing Clips',
    buildPrompt: () =>
      `A warm candid handheld smartphone video filmed at a sunlit neighborhood bakery window counter with soft street daylight streaming in as a hand sets down and slightly angles the exact product from the reference image on the wooden ledge, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_gym_bench_break_phone',
    name: 'Raw Phone Gym Bench Break Clip',
    descMy: 'Gym နားချိန် ခုံတန်းပေါ်ကနေ ကိုယ်တိုင်ဖုန်းရိုက်ပြတဲ့ Active Lifestyle Phone Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['wellness', 'fashion', 'gadget', 'beauty'],
    bestForProfiles: ['wellness_supplement', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Fitness ဖြည့်စွက်အာဟာရ၊ ရေဘူး၊ Sport Earbuds နှင့် Activewear',
    bestForLabelEn: 'Supplements, Water Bottles, Sport Audio & Active Gear',
    buildPrompt: () =>
      `A real handheld smartphone clip recorded on a gym bench beside a towel and duffel bag in honest indoor daylight as a hand holds up the exact product from the reference image casually after a workout set, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_garden_cafe_wood_table_phone',
    name: 'Raw Phone Outdoor Garden Table Clip',
    descMy: 'ဥယျာဉ်ကော်ဖီဆိုင် အပြင်စားပွဲမှာ နေရောင်နွေးနွေးနဲ့ ဖုန်းရိုက်ပြတဲ့ Weekend Vlog Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Weekend Lifestyle နှင့် သဘာဝနေရောင်ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Outdoor Garden Cafe Smartphone Clip',
    buildPrompt: () =>
      `A natural handheld smartphone clip filmed at an outdoor garden cafe wooden table surrounded by green foliage in soft golden afternoon light as a hand gently turns the exact product from the reference image in frame, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_weekend_market_walk_phone',
    name: 'Raw Phone Weekend Market Stroll Clip',
    descMy: 'စနေ/တနင်္ဂနွေဈေးတန်း လမ်းလျှောက်ရင်း ဖုန်းနဲ့ကိုင်ပြတဲ့ Real Street Vlog Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'ဖက်ရှင်၊ မျက်မှန်၊ Sunscreen၊ Mini Fan နှင့် Outdoor Carry များ',
    bestForLabelEn: 'Fashion, Sunglasses, Sunscreen, Mini Fans & Market Carry',
    buildPrompt: () =>
      `An unscripted handheld smartphone clip shot while strolling casually through a sunlit outdoor weekend market with soft background bustle as a hand holds the exact product from the reference image clearly in natural daylight, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pvd_hotel_desk_travel_phone',
    name: 'Raw Phone Hotel Desk Travel Clip',
    descMy: 'ခရီးထွက်တည်းခိုခန်းစားပွဲပေါ် ကိုယ်တိုင်ဖုန်းရိုက်ပြတဲ့ Travel Routine Phone Clip',
    styleCategory: 'raw_phone_ugc',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Travel Skincare၊ Charger/Adapter၊ ခရီးဆောင်ပစ္စည်းနှင့် ဖက်ရှင်',
    bestForLabelEn: 'Travel Skincare, Chargers, Compact Gear & Trip Essentials',
    buildPrompt: () =>
      `A natural handheld smartphone clip filmed at a sunlit hotel room desk beside a travel pouch in soft window light as a hand picks up and angles the exact product from the reference image casually for a travel review, preserving its original design, colors, and logos completely unchanged.`,
  },

  // ============================================================================
  // 3. NATURAL FIRST-PERSON POV — 24 Real Human Eye-Level Smartphone POV Clips
  // ============================================================================
  {
    id: 'pov_eye_level_pickup_desk',
    name: 'POV Desk Pick-Up & Close Look',
    descMy: 'စားပွဲပေါ်ကနေ ကိုယ်တိုင်လက်နဲ့ကောက်ကိုင်ကြည့်နေသလို Eye-Level First-Person POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ကိုယ်တိုင်ကိုင်ကြည့်နေသလို ခံစားစေချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Natural Eye-Level Desk Pick-Up POV',
    buildPrompt: () =>
      `A realistic first-person POV smartphone video filmed from eye level over a sunlit home wooden desk as your own hand reaches forward, picks up the exact product from the reference image, and tilts it closer for an honest everyday look, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_bag_dump_pullout',
    name: "POV What's-In-My-Bag Pull-Out",
    descMy: 'ကိုယ့်အိတ်ထဲကနေ Product ကို ကိုယ်တိုင်ဆွဲထုတ်ပြနေသလို First-Person POV မြင်ကွင်း',
    styleCategory: 'first_person_pov',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'နေ့စဉ်အိတ်ဆောင် အလှကုန်၊ ရေမွှေး၊ နားကြပ်နှင့် ဖက်ရှင်အသုံးအဆောင်',
    bestForLabelEn: 'Daily-Carry Beauty, Perfume, Earbuds & Accessories',
    buildPrompt: () =>
      `A natural first-person POV smartphone clip looking down into an open everyday tote bag on a sunlit table as your hand reaches in and pulls out the exact product from the reference image into clear foreground focus, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_bedroom_drawer_open',
    name: 'POV Bedroom Drawer Morning Grab',
    descMy: 'အခန်းအံဆွဲဖွင့်ပြီး ကိုယ်တိုင်လှမ်းယူသုံးနေသလို First-Person POV မြင်ကွင်း',
    styleCategory: 'first_person_pov',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Skincare၊ လက်ဝတ်ရတနာ၊ Gadget နှင့် အိပ်ခန်းသုံးပစ္စည်းများ',
    bestForLabelEn: 'Skincare, Jewelry, Tech & Bedroom Drawer Essentials',
    buildPrompt: () =>
      `A candid first-person POV smartphone video filmed in soft morning room daylight as one hand pulls open a wooden bedroom drawer and lifts out the exact product from the reference image for daily use, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_morning_curtain_reach',
    name: 'POV Morning Window Curtain Open',
    descMy: 'မနက်ခင်းလိုက်ကာဖွင့်ပြီး ပြတင်းပေါက်ဘေးက Product ကို လှမ်းကိုင်တဲ့ First-Person POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Morning Skincare၊ Sunscreen၊ ရေမွှေး၊ ဖြည့်စွက်အာဟာရနှင့် Home Item',
    bestForLabelEn: 'Morning Skincare, Sunscreen, Perfume & Wellness',
    buildPrompt: () =>
      `A calm first-person POV smartphone clip where a hand pulls back a light bedroom curtain to let in fresh morning daylight and then picks up the exact product from the reference image from the windowsill table, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_bathroom_routine_mirror',
    name: 'POV Bathroom Morning Routine',
    descMy: 'မနက်ခင်း ဘေစင်မှန်ရှေ့ ကိုယ်တိုင်ယူသုံးနေသလို Real Routine First-Person POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'မျက်နှာသစ်၊ Serum၊ သွားတိုက်ဆေး၊ ဆံပင်သုံးနှင့် Daily Personal Care',
    bestForLabelEn: 'Cleansers, Serums, Oral Care & Daily Personal Care',
    buildPrompt: () =>
      `An authentic first-person POV smartphone clip at an ordinary home bathroom sink counter in soft natural room lighting as your hand picks up the exact product from the reference image beside a towel and cup for a morning routine, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_kitchen_counter_daily_use',
    name: 'POV Kitchen Counter Prep & Use',
    descMy: 'မီးဖိုချောင်စားပွဲပေါ် ကိုယ်တိုင်ကိုင်တွယ်အသုံးပြုနေသလို First-Person POV မြင်ကွင်း',
    styleCategory: 'first_person_pov',
    bestForCategories: ['home', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'မီးဖိုချောင်သုံး၊ ကော်ဖီ/လက်ဖက်ရည်၊ ဖြည့်စွက်အာဟာရနှင့် Pet Care',
    bestForLabelEn: 'Kitchen Tools, Coffee/Tea, Supplements & Pet Supplies',
    buildPrompt: () =>
      `A grounded first-person POV smartphone video looking down over a real home kitchen counter in daylight as your hands pick up and position the exact product from the reference image next to everyday cups and utensils, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_car_cupholder_reach',
    name: 'POV Car Seat Quick Reach',
    descMy: 'ကားထိုင်ခုံပေါ်ကနေ ကိုယ်တိုင်လက်လှမ်းယူသုံးနေသလို First-Person POV မြင်ကွင်း',
    styleCategory: 'first_person_pov',
    bestForCategories: ['gadget', 'beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'ကားသုံး Gadget၊ Tumbler၊ Lip Balm/Sunscreen နှင့် ခရီးသွားပစ္စည်း',
    bestForLabelEn: 'Car Accessories, Tumblers, On-the-Go Beauty & Tech',
    buildPrompt: () =>
      `A realistic first-person POV smartphone clip from inside a parked car in clear natural daylight as your hand reaches toward the console cupholder area and picks up the exact product from the reference image for a quick look, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_office_desk_daily_carry',
    name: 'POV Office Desk Workday Reach',
    descMy: 'အလုပ်လုပ်နေရင်း စားပွဲပေါ်က Product ကို ကိုယ်တိုင်လှမ်းကိုင်သုံးတဲ့ POV မြင်ကွင်း',
    styleCategory: 'first_person_pov',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'ရုံးသုံး Gadget၊ Hand Cream၊ Lip Balm၊ Tumbler နှင့် Desk Organizer',
    bestForLabelEn: 'Office Tech, Desk Beauty, Drinkware & Workspace Helpers',
    buildPrompt: () =>
      `A candid first-person POV smartphone video looking past a laptop keyboard on a sunlit work desk as your hand reaches out naturally to pick up and turn the exact product from the reference image in clear indoor daylight, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_couch_evening_unwind',
    name: 'POV Evening Couch Unwind',
    descMy: 'ညနေအလုပ်ပြန်ရောက်ပြီး ဆိုဖာပေါ်အေးဆေးထိုင်သုံးနေသလို First-Person POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['home', 'wellness', 'beauty', 'gadget', 'pet'],
    bestForProfiles: ['home_kitchen', 'wellness_supplement', 'skincare_beauty', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'အိမ်တွင်းအနားယူသုံး ပစ္စည်း၊ Skincare၊ Gadget နှင့် Pet Care',
    bestForLabelEn: 'Cozy Home, Relaxation Wellness, Tech & Pet Essentials',
    buildPrompt: () =>
      `A relaxed first-person POV smartphone clip filmed from a living-room couch in warm evening home lamp light as your hand lifts the exact product from the reference image from a low wooden coffee table into clear handheld view, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_cafe_tabletop_use',
    name: 'POV Cafe Table Casual Use',
    descMy: 'ကော်ဖီဆိုင်စားပွဲပေါ် ကိုယ်တိုင်ထုတ်သုံးနေသလို Natural First-Person POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'ကော်ဖီဆိုင်မှာ ထုတ်သုံးဖြစ်သော အလှကုန်၊ Gadget နှင့် ဖက်ရှင်',
    bestForLabelEn: 'Cafe-Carry Beauty, Gadgets, Accessories & Drinks',
    buildPrompt: () =>
      `A natural first-person POV smartphone video filmed sitting at a sunlit wooden cafe table beside an iced drink as your hand sets down and gently adjusts the exact product from the reference image in everyday daylight, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_packing_tote_before_out',
    name: 'POV Packing Bag Before Heading Out',
    descMy: 'အပြင်မထွက်ခင် အိတ်ထဲ Product ထည့်ပြနေသလို Get-Ready First-Person POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'အပြင်သွားတိုင်းမပါမဖြစ် အလှကုန်၊ ရေမွှေး၊ Powerbank နှင့် ဖက်ရှင်',
    bestForLabelEn: 'Go-Out Essentials, Beauty, Powerbanks & Daily Accessories',
    buildPrompt: () =>
      `A casual first-person POV smartphone clip looking down at an open shoulder bag on a sunlit entryway table as your hand holds up the exact product from the reference image briefly and slips it neatly inside, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_label_detail_close_check',
    name: 'POV Close Label & Craft Check',
    descMy: 'မျက်လုံးရှေ့တည့်တည့်ကပ်ပြီး အသေးစိတ်အရည်အသွေးစစ်ကြည့်နေသလို First-Person POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရည်အသွေး၊ စာသား၊ ချုပ်ရိုးနှင့် Detail စစ်ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Honest Eye-Level Detail Inspection POV',
    buildPrompt: () =>
      `An honest first-person POV smartphone video filmed in bright natural window light where your fingers bring the exact product from the reference image closer to eye level, tilting gently so the phone autofocuses clearly on its real surface and label while keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_hand_back_texture_test',
    name: 'POV Back-of-Hand Natural Check',
    descMy: 'လက်ဖမိုးနဲ့ယှဉ်ပြီး အရောင်/Texture စမ်းကြည့်နေသလို First-Person POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ နှုတ်ခမ်းနီ၊ Sunscreen၊ ရေမွှေးနှင့် လက်ဝတ်ရတနာ',
    bestForLabelEn: 'Skincare, Makeup, Sunscreen, Perfume & Jewelry',
    buildPrompt: () =>
      `A natural first-person POV smartphone clip by a sunlit home window showing one hand holding the exact product from the reference image right beside the other hand’s natural skin in honest daylight to show real size and tone, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_zip_click_mechanism_test',
    name: 'POV Hands-On Feature Check',
    descMy: 'ခလုတ်နှိပ်/ဇစ်ဖွင့်/အဖုံးဖွင့် လက်တွေ့စမ်းနေသလို First-Person POV မြင်ကွင်း',
    styleCategory: 'first_person_pov',
    bestForCategories: ['gadget', 'fashion', 'home', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'home_kitchen', 'skincare_beauty'],
    bestForLabelMy: 'အိတ်ဇစ်၊ Gadget ခလုတ်၊ မီးဖိုချောင်သုံးနှင့် Functional Product များ',
    bestForLabelEn: 'Bags, Gadgets, Home Tools & Functional Products',
    buildPrompt: () =>
      `A practical first-person POV smartphone video filmed in clear everyday room daylight as your fingers naturally handle and inspect the main functional opening, clasp, or edge of the exact product from the reference image, preserving its original design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_front_door_heading_out',
    name: 'POV Stepping Out Front Door',
    descMy: 'အိမ်တံခါးဖွင့်ပြီး Product ကိုင်ကာ အပြင်ထွက်လာသလို Daily Vlog POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'နေ့စဉ်အပြင်ထွက်သုံး ဖက်ရှင်၊ Sunscreen၊ Gadget နှင့် Pet Gear',
    bestForLabelEn: 'Everyday Outing Fashion, Tech, Beauty & Pet Gear',
    buildPrompt: () =>
      `A candid first-person POV smartphone clip walking casually toward an open apartment doorway into bright outdoor daylight while one hand holds the exact product from the reference image clearly in foreground view, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_bedside_reach_before_sleep',
    name: 'POV Bedtime Nightstand Reach',
    descMy: 'မအိပ်ခင် ကုတင်ဘေးက Product ကို ကိုယ်တိုင်လှမ်းယူနေသလို Cozy Night POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'Night Cream၊ Lip Mask၊ Sleep Wellness၊ Aroma နှင့် Bedside Tech',
    bestForLabelEn: 'Night Skincare, Lip Masks, Sleep Wellness & Bedside Tech',
    buildPrompt: () =>
      `A calm first-person POV smartphone clip filmed from the edge of a bed in warm ordinary bedside lamp light as your hand reaches over to pick up the exact product from the reference image from a wooden nightstand, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_rainy_window_indoor_use',
    name: 'POV Cozy Rainy-Window Indoor',
    descMy: 'အပြင်မှာမိုးအေးနေတုန်း အခန်းထဲပြတင်းပေါက်ဘေး ကိုင်သုံးနေသလို Cozy POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['home', 'wellness', 'beauty', 'fashion'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ Candle၊ Cozy Home၊ Skincare နှင့် Loungewear',
    bestForLabelEn: 'Warm Drinks, Candles, Cozy Home & Self-Care Products',
    buildPrompt: () =>
      `A quiet first-person POV smartphone video filmed indoors beside a cool overcast window with soft natural daylight as your hand holds and gently tilts the exact product from the reference image over a cozy wooden desk, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_shopping_bag_pullout',
    name: 'POV New-Purchase Bag Unpack',
    descMy: 'ဝယ်လာတဲ့အိတ်ထဲကနေ ကိုယ်တိုင်ထုတ်ကြည့်နေသလို First-Person Haul POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အသစ်ဝယ်လာကြောင်း Real Haul ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Casual First-Person Haul Unpack POV',
    buildPrompt: () =>
      `A natural first-person POV smartphone clip looking down at a paper shopping bag on a sunlit home table as your hands pull out the exact product from the reference image for an unpolished first-look reveal, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_laptop_break_quick_reach',
    name: 'POV Midday Laptop Break Reach',
    descMy: 'ကွန်ပျူတာသုံးနေရင်း ခဏနားပြီး Product ကို လှမ်းကိုင်သုံးတဲ့ Relatable POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['wellness', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'အလုပ်လုပ်ရင်းသုံးတဲ့ သောက်စရာ၊ Mist/Lip Balm၊ Gadget နှင့် Wellness',
    bestForLabelEn: 'Midday Refresh Drinks, Desk Beauty, Tech & Wellness',
    buildPrompt: () =>
      `A relatable first-person POV smartphone clip looking over an open laptop on a real home table in afternoon daylight as your hand pauses typing and reaches calmly for the exact product from the reference image beside the screen, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_gym_bag_gear_grab',
    name: 'POV Gym Bag Essential Grab',
    descMy: 'Gym အိတ်ထဲကနေ ကိုယ်တိုင်လှမ်းထုတ်ယူသလို Active Routine First-Person POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['wellness', 'fashion', 'beauty', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'fashion_apparel', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Workout Supplement၊ ရေဘူး၊ Sport Gear နှင့် Sweat-Care Beauty',
    bestForLabelEn: 'Workout Gear, Supplements, Bottles & Post-Gym Care',
    buildPrompt: () =>
      `A grounded first-person POV smartphone video filmed over an open sports duffel bag on a sunlit bench as your hand unzips a side pocket and pulls out the exact product from the reference image into clear handheld focus, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_mirror_height_quick_check',
    name: 'POV Mirror-Height Real Scale',
    descMy: 'မှန်ရှေ့မှာ ကိုယ်တိုင်ကိုင်ထောင်ပြီး အရွယ်အစားပြနေသလို First-Person POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရွယ်အစားအမှန်ကို မှန်ရှေ့သဘာဝကျကျပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Real-Life Mirror Scale Check POV',
    buildPrompt: () =>
      `A candid first-person POV smartphone clip filmed in front of an everyday bedroom mirror in soft window daylight as your hand holds up the exact product from the reference image at chest height so viewers see its true real-life scale, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_sunlit_balcony_pause',
    name: 'POV Sunlit Balcony Morning Pause',
    descMy: 'မနက်ခင်းဝရန်တာမှာ လေညင်းခံရင်း Product ကိုင်ကြည့်နေသလို Peaceful POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ Sunscreen၊ ရေမွှေးနှင့် Morning Wellness များ',
    bestForLabelEn: 'Morning Coffee/Tea, Sunscreen, Perfume & Wellness',
    buildPrompt: () =>
      `A peaceful first-person POV smartphone clip filmed standing on a sunny apartment balcony with natural morning light and soft outdoor breeze as your hand holds the exact product from the reference image cleanly in view, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_shelf_tidy_placement',
    name: 'POV Shelf Organize & Place',
    descMy: 'အိမ်စင်လေးပေါ် Product ကို ကိုယ်တိုင်သပ်သပ်ရပ်ရပ်နေရာချပြတဲ့ First-Person POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ['home', 'beauty', 'wellness', 'gadget', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'wellness_supplement', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'Organizer၊ Home Decor၊ Skincare Shelf နှင့် Daily Routine Product များ',
    bestForLabelEn: 'Organizers, Home Decor, Vanity & Shelf Essentials',
    buildPrompt: () =>
      `A clean yet authentic first-person POV smartphone clip in natural home daylight as your hand neatly places the exact product from the reference image onto an everyday wooden bedroom or kitchen shelf beside lived-in items, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pov_honest_first_impression_turn',
    name: 'POV Honest First-Impression Turn',
    descMy: 'ပထမဆုံးအကြိမ် ကိုယ်တိုင်လက်ထဲလှည့်ပတ်စစ်ကြည့်နေသလို Real Review POV',
    styleCategory: 'first_person_pov',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ပွင့်ပွင့်လင်းလင်း First-Impression Review ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Honest First-Impression Inspection POV',
    buildPrompt: () =>
      `A raw first-person POV smartphone video filmed in honest everyday window daylight as your hand lifts the exact product from the reference image and turns it slowly through front, side, and back angles with natural human motion, preserving its original design, colors, and logos completely unchanged.`,
  },
];
