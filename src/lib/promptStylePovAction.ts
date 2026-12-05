import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type PovActionPromptStyleId =
  | 'pva_lens_hand_wipe_reveal'
  | 'pva_curtain_pull_morning_pov'
  | 'pva_drawer_slide_open_spot'
  | 'pva_cabinet_door_open_find'
  | 'pva_suitcase_unzip_travel_pick'
  | 'pva_backpack_pocket_pull_pov'
  | 'pva_desk_slide_catch_pov'
  | 'pva_palm_toss_catch_playful'
  | 'pva_mirror_steam_wipe_reveal'
  | 'pva_quick_whip_pan_reveal'
  | 'pva_escalator_mall_ride_pov'
  | 'pva_subway_commute_window_pov'
  | 'pva_bicycle_basket_park_pov'
  | 'pva_coffee_walk_cup_pair_pov'
  | 'pva_umbrella_rain_walk_pov'
  | 'pva_neon_alley_night_walk_pov'
  | 'pva_pier_boardwalk_ocean_pov'
  | 'pva_mountain_overlook_lift_pov'
  | 'pva_waterfall_mist_trail_pov'
  | 'pva_bamboo_grove_stroll_pov'
  | 'pva_cherry_blossom_breeze_pov'
  | 'pva_autumn_leaves_walk_pov'
  | 'pva_snowy_window_warm_mug_pov'
  | 'pva_fireplace_hearth_cozy_pov'
  | 'pva_rooftop_twilight_lights_pov'
  | 'pva_fashion_front_row_hold_pov'
  | 'pva_studio_behind_scenes_pov'
  | 'pva_vlog_desk_setup_place_pov'
  | 'pva_fridge_chilled_grab_pov'
  | 'pva_pantry_shelf_reach_pov'
  | 'pva_gym_treadmill_break_pov'
  | 'pva_yoga_mat_unroll_grab_pov'
  | 'pva_vanity_drawer_treasure_pov'
  | 'pva_bedside_alarm_wake_pov'
  | 'pva_balcony_door_step_out_pov'
  | 'pva_terrace_brunch_table_pov'
  | 'pva_boutique_counter_slide_pov'
  | 'pva_car_glovebox_reveal_pov'
  | 'pva_roadtrip_scenic_stop_pov'
  | 'pva_sunset_ferry_deck_pov'
  | 'pva_night_market_lantern_pov'
  | 'pva_cozy_cinema_lounge_pov'
  | 'pva_rack_focus_hand_lift_pov'
  | 'pva_double_tap_macro_snap_pov'
  | 'pva_finger_snap_swap_in_pov'
  | 'pva_slowmo_walk_and_turn_pov'
  | 'pva_low_angle_step_up_pov'
  | 'pva_sunflare_pass_across_pov'
  | 'pva_day_in_the_life_montage_pov'
  | 'pva_grand_milestone_1500_pov';

export interface PovActionReadyMadePromptStyle {
  id: PovActionPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'pov_action_cinematic';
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

export const POV_ACTION_READY_MADE_PROMPT_STYLES: PovActionReadyMadePromptStyle[] = [
  // 1451-1460: Viral POV Transitions, Drawer/Door Reveals & Motion Hooks
  {
    id: 'pva_lens_hand_wipe_reveal',
    number: 1451,
    name: 'POV Hand-Wipe Lens Reveal',
    descMy: 'လက်တစ်ဖက်က ကင်မရာမှန်ဘီလူးကိုဖြတ်သပ်လိုက်သည်နှင့် ကိုယ်တိုင်လက်ထဲတွင် Product ပေါ်လာသည့် Viral POV Hook',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Scroll ရပ်ကြည့်စေမည့် Viral TikTok & Reels Product အားလုံး',
    bestForLabelEn: 'All Products for Viral POV Transition Hooks',
    buildPrompt: () =>
      `A snappy first-person POV transition video in a bright sunlit room where a hand sweeps briefly past the camera lens and pulls away to reveal the exact product from the reference image held crisp and centered at eye level, gently tilting in soft daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_curtain_pull_morning_pov',
    number: 1452,
    name: 'POV Morning Curtain Pull Reveal',
    descMy: 'မနက်ခင်းလိုက်ကာကို ကိုယ်တိုင်ဆွဲဖွင့်လိုက်ပြီး နေရောင်ထဲတွင် Product ကို ကိုင်မြှောက်ကြည့်သည့် Morning Vlog POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Morning Skincare၊ ဖက်ရှင်၊ အိမ်သုံးနှင့် Lifestyle Vlog Product များ',
    bestForLabelEn: 'Morning Routine Beauty, Wellness, Home & Fashion',
    buildPrompt: () =>
      `An uplifting first-person POV morning vlog shot where one hand pulls back sheer white window curtains to flood a clean bedroom with golden sunshine before lifting the exact product from the reference image into bright eye-level light while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_drawer_slide_open_spot',
    number: 1453,
    name: 'POV Tidy Drawer Slide-Open Pick',
    descMy: 'သပ်ရပ်သော အံဆွဲကို ကိုယ်တိုင်ဆွဲဖွင့်ပြီး အထဲမှ Product ကို ကောက်ယူကြည့်သည့် Satisfying Organization POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အလှကုန်၊ Gadget၊ ဖက်ရှင် Accessories နှင့် အိမ်သုံး Product များ',
    bestForLabelEn: 'Beauty, Gadgets, Accessories & Home Organization Finds',
    buildPrompt: () =>
      `A satisfying first-person POV shot looking down as a hand smoothly slides open a neat minimalist wooden drawer, spots the exact product from the reference image resting cleanly inside, and lifts it toward eye level in bright daylight while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_cabinet_door_open_find',
    number: 1454,
    name: 'POV Mirror Cabinet Open Grab',
    descMy: 'မှန်ဗီရိုတံခါးကို ကိုယ်တိုင်ဖွင့်လိုက်ပြီး အထဲမှ Product ကို လှမ်းယူပြသည့် Daily Routine POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ ဗီတာမင်နှင့် နေ့စဉ် Routine Product များ',
    bestForLabelEn: 'Skincare, Fragrance, Supplements & Daily Cabinet Staples',
    buildPrompt: () =>
      `A crisp first-person POV routine video where a hand swings open a clean white vanity cabinet door in soft morning light, reaches directly for the exact product from the reference image on a tidy glass shelf, and brings it into sharp eye-level focus while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_suitcase_unzip_travel_pick',
    number: 1455,
    name: 'POV Carry-On Travel Pack Pick',
    descMy: 'ခရီးဆောင်အိတ်ဖွင့်ပြီး ခရီးသွားမပါမဖြစ် Product ကို ကိုယ်တိုင်ထုတ်ပြသည့် Travel Vlog POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'ခရီးဆောင်အလှကုန်၊ ဖက်ရှင်၊ Powerbank၊ Gadget နှင့် Travel Essentials',
    bestForLabelEn: 'Travel Skincare, Vacation Apparel, Tech & Packable Goods',
    buildPrompt: () =>
      `An exciting first-person POV travel-prep clip looking down into a neatly organized open cream carry-on suitcase on a sunlit bed as hands lift out the exact product from the reference image and tilt it cleanly toward eye level while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_backpack_pocket_pull_pov',
    number: 1456,
    name: 'POV Backpack Quick-Pull Essential',
    descMy: 'ကျောပိုးအိတ်ဇစ်ဖွင့်ပြီး အထဲမှ Product ကို ကိုယ်တိုင်ဆွဲထုတ်ပြသည့် Everyday Carry POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Gadget၊ ဓာတ်ဘူး၊ နေ့စဉ်သုံးနှင့် ကျောင်းသား/ရုံးဝန်ထမ်း Product များ',
    bestForLabelEn: 'EDC Gadgets, Bottles, Campus & Commuter Essentials',
    buildPrompt: () =>
      `An authentic first-person POV everyday-carry video looking down at a clean minimalist backpack on a wooden bench as hands unzip the front compartment, pull out the exact product from the reference image, and hold it cleanly in daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_desk_slide_catch_pov',
    number: 1457,
    name: 'POV Smooth Counter Slide & Catch',
    descMy: 'စားပွဲမျက်နှာပြင်ပေါ်မှ လျှောတိုက်လာသော Product ကို ကိုယ်တိုင်လက်ဖြင့်ဖမ်းယူပြီး မြှောက်ပြသည့် Action POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['gadget', 'beauty', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'သွက်လက်သော TikTok Hook လိုအပ်သည့် Gadget၊ အလှကုန်နှင့် နေ့စဉ်သုံးများ',
    bestForLabelEn: 'Dynamic TikTok Hooks for Tech, Beauty & Compact Goods',
    buildPrompt: () =>
      `A slick first-person POV action clip looking down a smooth sunlit wooden counter as the exact product from the reference image glides gracefully across the tabletop right into the viewer's waiting hands, which lift and present it crisp and steady while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_palm_toss_catch_playful',
    number: 1458,
    name: 'POV Playful Micro-Toss & Catch',
    descMy: 'လက်ထဲမှ Product ကို ပေါ့ပါးစွာ အနည်းငယ်မြှောက်ဖမ်းပြီး ကင်မရာရှေ့တည့်တည့်ပြသသည့် Energetic POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['gadget', 'beauty', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'wellness_supplement', 'general'],
    bestForLabelMy: 'ပေါ့ပါးကျစ်လျစ်သော Gadget၊ Earbuds၊ Cosmetic နှင့် Pocket Product များ',
    bestForLabelEn: 'Compact Tech, Earbuds, Cosmetics & Pocket-Sized Goods',
    buildPrompt: () =>
      `A lively first-person POV UGC hook in a sunlit modern room where hands give the exact product from the reference image a gentle controlled micro-toss a few inches upward, catch it cleanly in crisp focus, and angle the front smoothly toward eye level while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_mirror_steam_wipe_reveal',
    number: 1459,
    name: 'POV Frosted Mirror Wipe Reveal',
    descMy: 'ရေငွေ့ရိုက်နေသော မှန်မျက်နှာပြင်ကို လက်ဖြင့်သုတ်ဖယ်လိုက်ပြီး ကိုယ်တိုင်ကိုင်ထားသော Product ပေါ်လာသည့် Aesthetic POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ မျက်နှာသစ်၊ Serum၊ Body Care နှင့် Spa Product များ',
    bestForLabelEn: 'Skincare, Cleansers, Bath Care & Spa Products',
    buildPrompt: () =>
      `A viral-aesthetic first-person POV bathroom shot where a hand smoothly wipes away soft mist across a bright sunlit vanity mirror to reveal the viewer's hand clearly holding up the exact product from the reference image in sharp focus while preserving the exact product shape, colors, finish, and logos unchanged.`,
  },
  {
    id: 'pva_quick_whip_pan_reveal',
    number: 1460,
    name: 'POV Whip-Pan Instant Discovery',
    descMy: 'ကင်မရာကို ဘေးသို့မြန်မြန်လှည့်လိုက်သည်နှင့် ကိုယ်တိုင်လက်ထဲတွင် Product ကို အနီးကပ်မြင်ရသည့် Dynamic Vlog POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Fast-Paced Vlog နှင့် High-Energy TikTok Product အားလုံး',
    bestForLabelEn: 'Fast-Paced Vlog & High-Energy TikTok Hooks',
    buildPrompt: () =>
      `An energetic first-person POV vlog transition starting with a swift smooth whip-pan across a sunlit modern apartment that locks sharply onto hands holding up the exact product from the reference image at eye level in bright natural light while keeping the exact product design, colors, texture, and logos unchanged.`,
  },

  // 1461-1470: Commuting, City Motion, Scenic Nature & Travel Action POVs
  {
    id: 'pva_escalator_mall_ride_pov',
    number: 1461,
    name: 'POV Bright Mall Escalator Ride',
    descMy: 'Shopping Mall စက်လှေကားစီးနေရင်း ကိုယ်တိုင်ရှုထောင့်မှ Product ကို ကိုင်ပြသည့် Urban Shopping POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'ဖက်ရှင်၊ အလှကုန်၊ Gadget နှင့် City Shopping Vlog Product များ',
    bestForLabelEn: 'Shopping Vlog Fashion, Beauty, Tech & Accessories',
    buildPrompt: () =>
      `A modern urban first-person POV vlog clip riding smoothly up a sunlit glass-atrium mall escalator with softly blurred boutique levels moving behind as hands hold and gently angle the exact product from the reference image in clear daylight while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_subway_commute_window_pov',
    number: 1462,
    name: 'POV City Transit Commute Hold',
    descMy: 'မြို့ပတ်ရထား/BTS စီးနေရင်း ကိုယ်တိုင်ရှုထောင့်မှ နေ့စဉ်သုံး Product ကို ကိုင်ကြည့်သည့် Commuter POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Earbuds၊ Powerbank၊ Mini Fan၊ Lip Care နှင့် Commute Product များ',
    bestForLabelEn: 'Earbuds, Portable Fans, Powerbanks & Commute Staples',
    buildPrompt: () =>
      `An authentic city-commuter first-person POV shot inside a clean bright sunlit urban metro car with soft moving skyline bokeh through the window as hands lift and inspect the exact product from the reference image cleanly at eye level while keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_bicycle_basket_park_pov',
    number: 1463,
    name: 'POV Park Bicycle Stop & Hold',
    descMy: 'ပန်းခြံထဲစက်ဘီးရပ်နားချိန် ကိုယ်တိုင်ရှုထောင့်မှ Product ကို မြှောက်ကြည့်သည့် Sunny Outdoor POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['fashion', 'beauty', 'wellness', 'gadget'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'ရေဘူး၊ Sunscreen၊ မျက်မှန်၊ နွေရာသီဖက်ရှင်နှင့် Outdoor Product များ',
    bestForLabelEn: 'Tumblers, Sunscreen, Sunglasses & Active Outdoor Goods',
    buildPrompt: () =>
      `A breezy sunny-day first-person POV clip paused on a sunlit leafy park bike path overlooking a woven wicker bicycle basket as hands lift the exact product from the reference image cleanly into crisp morning light while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_coffee_walk_cup_pair_pov',
    number: 1464,
    name: 'POV Morning Coffee Stroll Pair',
    descMy: 'မနက်ခင်းလမ်းလျှောက်ရင်း လက်တစ်ဖက်ကကော်ဖီခွက်နှင့် ကျန်လက်တစ်ဖက်က Product ကို ကိုင်ပြသည့် Clean Girl POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Clean-Girl Aesthetic အလှကုန်၊ ဖက်ရှင် Accessories နှင့် Gadget များ',
    bestForLabelEn: 'Clean-Girl Aesthetic Beauty, Tech & Everyday Fashion',
    buildPrompt: () =>
      `A trendy morning-stroll first-person POV clip walking down a sunlit sidewalk where one hand holds an iced coffee slightly to the side while the other hand brings the exact product from the reference image into crisp center eye-level focus in golden daylight while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_umbrella_rain_walk_pov',
    number: 1465,
    name: 'POV Clear Umbrella Rainy Walk',
    descMy: 'မိုးရေစက်ကျနေသော ထီးအကြည်အောက်လမ်းလျှောက်ရင်း ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်ပြသည့် Rainy Vlog POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Waterproof အလှကုန်၊ မိုးတွင်းဖက်ရှင်၊ Gadget နှင့် Moody Vlog Product များ',
    bestForLabelEn: 'Waterproof Beauty, Rainy-Season Apparel & Moody Tech',
    buildPrompt: () =>
      `An atmospheric first-person POV walk beneath a clear rain-beaded umbrella along a softly glistening Tokyo-style sidewalk as hands hold up and subtly tilt the exact product from the reference image into clean diffused daylight while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_neon_alley_night_walk_pov',
    number: 1466,
    name: 'POV Neon Night Alley Stroll',
    descMy: 'ညဘက် Neon မီးရောင်လှပသောလမ်းကြားလျှောက်ရင်း ကိုယ်တိုင်ရှုထောင့်မှ Product ကို ကိုင်ပြသည့် Cyberpunk Vlog POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Tech Gadget၊ Streetwear၊ ရေမွှေးနှင့် Nightlife Product များ',
    bestForLabelEn: 'Tech Gadgets, Streetwear, Fragrance & Nightlife Gear',
    buildPrompt: () =>
      `A vivid cinematic first-person POV walk through a glowing night-time neon city lane with colorful bokeh signs blurred ahead as soft balanced front light illuminates hands holding and turning the exact product from the reference image cleanly at eye level while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_pier_boardwalk_ocean_pov',
    number: 1467,
    name: 'POV Ocean Boardwalk Breeze Walk',
    descMy: 'ပင်လယ်ကမ်းစပ်တံတားပေါ်လမ်းလျှောက်ရင်း ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို မြှောက်ပြသည့် Coastal Vlog POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Sunscreen၊ Summer ဖက်ရှင်၊ မျက်မှန်၊ Resort နှင့် Travel Product များ',
    bestForLabelEn: 'Coastal Vacation Beauty, Apparel, Drinks & Tech',
    buildPrompt: () =>
      `A sun-kissed first-person POV walk along a weathered wooden ocean pier overlooking sparkling blue water ahead as hands lift the exact product from the reference image into bright coastal sunshine and rotate it gently while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_mountain_overlook_lift_pov',
    number: 1468,
    name: 'POV Mountain Overlook Summit Lift',
    descMy: 'တောင်ထိပ်ရှုခင်းကျယ်ရှေ့ရောက်ချိန် ကိုယ်တိုင်ရှုထောင့်မှ Product ကို ဂုဏ်ယူစွာမြှောက်ပြသည့် Adventure POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Outdoor Gear၊ ဓာတ်ဘူး၊ ဂျာကင်၊ Backpack နှင့် Adventure Tech',
    bestForLabelEn: 'Outdoor Gear, Tumblers, Outerwear & Adventure Tech',
    buildPrompt: () =>
      `An inspiring first-person POV adventure shot stepping up to a sunlit mountain ridge overlooking misty layered peaks as hands raise the exact product from the reference image into crisp alpine daylight and angle it proudly while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_waterfall_mist_trail_pov',
    number: 1469,
    name: 'POV Emerald Waterfall Trail Hold',
    descMy: 'ရေတံခွန်စိမ်းစိမ်းလေးရှေ့တွင် ကိုယ်တိုင်မျက်လုံးရှုထောင့်မှ Product ကို မြှောက်ကြည့်သည့် Fresh Nature POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Hydrating Skincare၊ Sunscreen၊ ရေဘူးနှင့် Refreshing Product များ',
    bestForLabelEn: 'Hydrating Skincare, Botanical Beauty, Drinks & Outdoor Tech',
    buildPrompt: () =>
      `A refreshing first-person POV nature shot standing before a softly blurred cascading forest waterfall wrapped in sunlit mist as hands lift the exact product from the reference image cleanly into bright natural eye-level light while keeping the exact product design, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'pva_bamboo_grove_stroll_pov',
    number: 1470,
    name: 'POV Sunlit Bamboo Forest Stroll',
    descMy: 'နေရောင်ဖြတ်ကျနေသော ဝါးတောလမ်းလေးထဲလျှောက်ရင်း ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်ပြသည့် Zen POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Organic Skincare၊ Herbal Wellness၊ Eco-Friendly နှင့် Zen Product များ',
    bestForLabelEn: 'Organic Skincare, Herbal Wellness & Eco-Luxury Goods',
    buildPrompt: () =>
      `A tranquil first-person POV walk down a peaceful sunlit bamboo forest path with tall emerald stalks softly blurred ahead as hands lift and gently turn the exact product from the reference image in golden dappled light while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },

  // 1471-1480: Seasonal Magic, Cozy Rituals, Active Home & Behind-the-Scenes POVs
  {
    id: 'pva_cherry_blossom_breeze_pov',
    number: 1471,
    name: 'POV Cherry Blossom Breeze Walk',
    descMy: 'ချယ်ရီပန်းပွင့်လေးများကြွေနေသောလမ်းတွင် ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို မြှောက်ကြည့်သည့် Spring POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'ပန်းရနံ့ရေမွှေး၊ Spring Skincare၊ ကိုရီးယား/ဂျပန်စတိုင် ဖက်ရှင်များ',
    bestForLabelEn: 'Floral Perfumes, Spring Beauty & Pastel Fashion',
    buildPrompt: () =>
      `A romantic first-person POV spring stroll beneath blooming pink cherry blossom branches with soft petals drifting past in clear morning light as hands raise and turn the exact product from the reference image into sharp eye-level focus while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_autumn_leaves_walk_pov',
    number: 1472,
    name: 'POV Golden Autumn Park Stroll',
    descMy: 'ဆောင်းဦးရွက်ဝါလေးများကြားလမ်းလျှောက်ရင်း ကိုယ်တိုင်ရှုထောင့်မှ Product ကို ကိုင်ပြသည့် Autumn Vlog POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['fashion', 'beauty', 'wellness', 'home'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Earth-Tone ဖက်ရှင်၊ Knitwear၊ ရေမွှေး၊ ကော်ဖီနှင့် Autumn Product များ',
    bestForLabelEn: 'Earth-Tone Fashion, Cozy Fragrance, Knits & Seasonal Goods',
    buildPrompt: () =>
      `A warm crisp first-person POV walk along a tree-lined avenue glowing with golden autumn foliage softly blurred ahead as hands hold up and tilt the exact product from the reference image into rich amber afternoon sunlight while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_snowy_window_warm_mug_pov',
    number: 1473,
    name: 'POV Winter Snow Window Cozy Hold',
    descMy: 'နှင်းကျနေသောပြတင်းပေါက်ဘေး နွေးထွေးသည့်အခန်းထဲတွင် ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်ကြည့်သည့် Winter POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Moisturizer၊ Lip Care၊ အနွေးထည်၊ ဖယောင်းတိုင်နှင့် Cozy Gift Product များ',
    bestForLabelEn: 'Winter Skincare, Cozy Apparel, Candles & Holiday Gifts',
    buildPrompt: () =>
      `A cozy winter first-person POV clip standing beside a frosted timber window overlooking gently falling snow outside while warm indoor lighting illuminates hands lifting and turning the exact product from the reference image in clear eye-level focus while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_fireplace_hearth_cozy_pov',
    number: 1474,
    name: 'POV Fireside Hearth Glow Hold',
    descMy: 'မီးလင်းဖိုအလင်းနွေးနွေးရှေ့ထိုင်ရင်း ကိုယ်တိုင်ရှုထောင့်မှ Product ကို ကိုင်ပြသည့် Luxury Cabin POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'home_kitchen', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Luxury ဖယောင်းတိုင်၊ ရေမွှေး၊ Knitwear နှင့် Premium Home Product များ',
    bestForLabelEn: 'Luxury Candles, Fragrance, Knitwear & Cozy Home Goods',
    buildPrompt: () =>
      `An intimate luxury-cabin first-person POV shot seated near a softly flickering stone fireplace blurred gently ahead as clean warm fill light illuminates hands cradling and rotating the exact product from the reference image at eye level while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_rooftop_twilight_lights_pov',
    number: 1475,
    name: 'POV Twilight String-Lights Terrace',
    descMy: 'ညနေမှောင်ရီပျိုးချိန် မီးသီးလေးများထွန်းထားသော Terrace တွင် ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်ပြသည့် Evening POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'Evening ရေမွှေး၊ ပွဲတက်ဖက်ရှင်၊ Gadget နှင့် Ambient Lifestyle Product များ',
    bestForLabelEn: 'Evening Perfume, Party Fashion, Tech & Romantic Lifestyle',
    buildPrompt: () =>
      `A magical blue-hour first-person POV clip on a cozy rooftop lounge draped with warm glowing bistro string lights softly blurred behind as hands hold up and tilt the exact product from the reference image into clear flattering light while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_fashion_front_row_hold_pov',
    number: 1476,
    name: 'POV Fashion Showroom Front-Row Hold',
    descMy: 'ဖက်ရှင် Showroom ရှေ့တန်းတွင်ထိုင်နေရင်း ကိုယ်တိုင်ရှုထောင့်မှ Product ကို ကိုင်ပြသည့် VIP Fashion POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Designer ဖက်ရှင်၊ Luxury အလှကုန်၊ ရေမွှေးနှင့် Statement Accessories',
    bestForLabelEn: 'Designer Fashion, Luxury Beauty & Statement Accessories',
    buildPrompt: () =>
      `A chic insider first-person POV clip seated front-row inside a sleek architectural fashion showroom bathed in crisp gallery spotlights as hands lift and gently rotate the exact product from the reference image at eye level while preserving the exact product design, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'pva_studio_behind_scenes_pov',
    number: 1477,
    name: 'POV Creator Studio Desk Behind-the-Scenes',
    descMy: 'Creator စတူဒီယိုစားပွဲပေါ်မှ Product ကို ကိုယ်တိုင်ကောက်ယူပြီး ကင်မရာမီးအောက်ပြသည့် BTS POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['gadget', 'beauty', 'home', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'home_kitchen', 'general'],
    bestForLabelMy: 'Creator Gear၊ Tech Gadget၊ အလှကုန်နှင့် Studio-Ready Product များ',
    bestForLabelEn: 'Creator Tech, Gadgets, Beauty & Behind-the-Scenes Clips',
    buildPrompt: () =>
      `An authentic behind-the-scenes first-person POV clip in a sunlit creator studio with a softbox edge softly visible in the background as hands pick up the exact product from the reference image off a matte desk and tilt it cleanly into crisp studio light while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_vlog_desk_setup_place_pov',
    number: 1478,
    name: 'POV Aesthetic Desk Setup Placement',
    descMy: 'သပ်ရပ်သော စားပွဲပေါ်သို့ ကိုယ်တိုင်လက်ဖြင့် Product ကို နေရာတကျတင်ချပြီး အလှကြည့်သည့် Setup Vlog POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Desk Setup Gadget၊ မီးအိမ်၊ အိမ်အလှဆင်၊ Skincare နှင့် Organizer များ',
    bestForLabelEn: 'Desk Setups, Home Decor, Gadgets & Countertop Staples',
    buildPrompt: () =>
      `A satisfying first-person POV setup-vlog video looking down at a clean sunlit oak desk as hands gently place the exact product from the reference image into its hero spot beside a minimal lamp, then pause to admire its crisp silhouette while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_fridge_chilled_grab_pov',
    number: 1479,
    name: 'POV Mini-Fridge Chilled Grab',
    descMy: 'ရေခဲသေတ္တာတံခါးဖွင့်ပြီး အေးမြနေသော Product ကို ကိုယ်တိုင်လှမ်းယူကြည့်သည့် Fresh Grab POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'အချိုရည်၊ Sheet Mask၊ Cooling Skincare၊ Eye Serum နှင့် Wellness Drinks',
    bestForLabelEn: 'Chilled Drinks, Cooling Skincare, Masks & Wellness',
    buildPrompt: () =>
      `A crisp refreshing first-person POV shot opening a clean bright sunlit skincare or kitchen refrigerator door, reaching directly in to lift out the exact product from the reference image, and holding it cleanly at eye level in bright natural light while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_pantry_shelf_reach_pov',
    number: 1480,
    name: 'POV Organized Pantry Shelf Reach',
    descMy: 'သပ်ရပ်စွာစီထားသော မီးဖိုချောင်/Pantry စင်ပေါ်မှ Product ကို ကိုယ်တိုင်လှမ်းယူပြသည့် Home Restock POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['home', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'မီးဖိုချောင်သုံး၊ ဖြည့်စွက်စာ၊ အစားအသောက်၊ Pet Food နှင့် Home Restock များ',
    bestForLabelEn: 'Pantry Restocks, Supplements, Kitchen & Pet Supplies',
    buildPrompt: () =>
      `A tidy aesthetic first-person POV restock shot facing neatly organized bright wooden pantry shelves as hands reach forward, take down the exact product from the reference image, and bring it clearly into eye-level daylight while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },

  // 1481-1490: Fitness, Brunch, Roadtrip, Night Market & Boutique Motion POVs
  {
    id: 'pva_gym_treadmill_break_pov',
    number: 1481,
    name: 'POV Post-Workout Hydration Break',
    descMy: 'လေ့ကျင့်ခန်းပြီးချိန် ကိုယ်တိုင်လက်လှမ်းယူပြီး Product ကို ကြည့်ပြသည့် Active Fitness POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['wellness', 'gadget', 'fashion'],
    bestForProfiles: ['wellness_supplement', 'beverage_food', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Electrolyte/Protein၊ ရေဘူး၊ Smartwatch/Earbuds နှင့် Fitness Gear',
    bestForLabelEn: 'Post-Workout Drinks, Supplements, Fitness Tech & Gear',
    buildPrompt: () =>
      `A crisp first-person POV fitness-vlog clip inside a bright sunlit studio taking a breather beside sleek workout gear as hands pick up and raise the exact product from the reference image into clear eye-level daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_yoga_mat_unroll_grab_pov',
    number: 1482,
    name: 'POV Sunlit Yoga Mat Session Grab',
    descMy: 'နေရောင်ကျနေသော Yoga ဖျာပေါ်တွင် ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကောက်ယူပြသည့် Mindful Wellness POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['wellness', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['wellness_supplement', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Yoga/Pilates Wear၊ Wellness Product၊ Facial Mist နှင့် Active Accessories',
    bestForLabelEn: 'Pilates & Yoga Gear, Facial Mists, Wellness & Activewear',
    buildPrompt: () =>
      `A calm sunlit first-person POV wellness shot looking down at a sage-toned yoga mat on pale hardwood flooring as hands reach over, lift the exact product from the reference image into soft golden morning light, and tilt it gently while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_vanity_drawer_treasure_pov',
    number: 1483,
    name: 'POV Acrylic Beauty Organizer Pick',
    descMy: 'အလှကုန်စင်အကြည်ထဲမှ ကိုယ်အကြိုက်ဆုံး Product ကို ကိုယ်တိုင်ရွေးထုတ်ကြည့်သည့် Beauty Lover POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Lipstick၊ Blush၊ Serum၊ ရေမွှေးနှင့် Makeup/Skincare Collection များ',
    bestForLabelEn: 'Makeup, Lip Products, Serums, Perfumes & Beauty Staples',
    buildPrompt: () =>
      `A clean glossy first-person POV beauty clip looking down at a sparkling minimalist vanity organizer in bright window light as hands pick out the exact product from the reference image and elevate it into sharp eye-level focus while preserving the exact product shape, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'pva_bedside_alarm_wake_pov',
    number: 1484,
    name: 'POV First-Thing-In-The-Morning Hold',
    descMy: 'မနက်အိပ်ရာနိုးနိုးချင်း နေရောင်နုနုထဲတွင် ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်ပြသည့် Authentic Morning POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'မနက်ခင်းနေ့စဉ်သုံး Skincare၊ Gadget၊ ဖက်ရှင်နှင့် Wellness Product များ',
    bestForLabelEn: 'Morning Routine Beauty, Wellness, Tech & Home Finds',
    buildPrompt: () =>
      `A gentle first-person POV wake-up video looking across sunlit white linen pillows as hands reach forward, hold the exact product from the reference image up into warm early-morning window light, and slowly rotate it while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_balcony_door_step_out_pov',
    number: 1485,
    name: 'POV Sliding Balcony Door Step-Out',
    descMy: 'ဝရန်တာတံခါးဖွင့်ပြီး အပြင်နေရောင်ထဲလျှောက်ထွက်ရင်း ကိုယ်တိုင်လက်ထဲမှ Product ကို ပြသသည့် Daylight Vlog POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'နေရောင်အောက်တွင် အရောင်လှပေါ်လွင်စေလိုသော Product အားလုံး',
    bestForLabelEn: 'Fresh Daylight Transitions for Beauty, Fashion & Tech',
    buildPrompt: () =>
      `A fresh first-person POV vlog shot stepping smoothly through an open sunlit glass balcony door into crisp outdoor air as hands bring the exact product from the reference image up into bright natural sunshine and angle it gently while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_terrace_brunch_table_pov',
    number: 1486,
    name: 'POV Sunny Terrace Brunch Table Hold',
    descMy: 'နေသာသော Brunch စားပွဲတွင်ထိုင်ရင်း ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်ပြသည့် Weekend Lifestyle POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'electronics_gadget'],
    bestForLabelMy: 'Weekend ဖက်ရှင်၊ ရေမွှေး၊ မျက်မှန်၊ Lip Gloss နှင့် Chic Carry Product များ',
    bestForLabelEn: 'Weekend Brunch Beauty, Fragrance, Eyewear & Chic Carry',
    buildPrompt: () =>
      `A chic first-person POV lifestyle clip seated at a sunlit white-linen garden brunch table with softly blurred glassware nearby as hands pick up and turn the exact product from the reference image in glowing morning daylight while keeping the exact product design, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'pva_boutique_counter_slide_pov',
    number: 1487,
    name: 'POV Marble Boutique Counter Present',
    descMy: 'Boutique ဆိုင်စကျင်ကျောက်ကောင်တာပေါ်မှ Product ကို ကိုယ်တိုင်လက်လှမ်းယူကြည့်သည့် Luxury Shopping POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Luxury ရေမွှေး၊ လက်ဝတ်ရတနာ၊ ဖက်ရှင်နှင့် Flagship Brand Product များ',
    bestForLabelEn: 'Luxury Fragrance, Jewelry, Fashion & Flagship Retail',
    buildPrompt: () =>
      `An upscale first-person POV retail moment standing before a polished white marble boutique counter as hands lift the exact product from the reference image off a minimalist stone display tray and inspect it smoothly in soft showroom lighting while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_car_glovebox_reveal_pov',
    number: 1488,
    name: 'POV Car Console Quick-Grab',
    descMy: 'ကားအလယ် Console မှ Product ကို ကိုယ်တိုင်လှမ်းကောက်ကြည့်သည့် Car-Essentials POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'ကားသုံး Gadget၊ Charger၊ Air Freshener၊ မျက်မှန်နှင့် Lip/Hand Care များ',
    bestForLabelEn: 'Car Tech, Chargers, Eyewear & Road-Ready Essentials',
    buildPrompt: () =>
      `A practical first-person POV clip seated inside a clean sunlit parked car looking down toward the center console as hands reach over, pick up the exact product from the reference image, and hold it steadily into natural window daylight while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_roadtrip_scenic_stop_pov',
    number: 1489,
    name: 'POV Scenic Coastal Roadtrip Stop',
    descMy: 'ကမ်းခြေလမ်းခရီးရပ်နားချိန် ရှုခင်းလှလှရှေ့တွင် ကိုယ်တိုင်ရှုထောင့်မှ Product ကို မြှောက်ကြည့်သည့် Roadtrip POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Travel Gear၊ ဓာတ်ဘူး၊ Sunscreen၊ Camera/Gadget နှင့် Roadtrip Product များ',
    bestForLabelEn: 'Roadtrip Essentials, Tumblers, Sunscreen & Portable Tech',
    buildPrompt: () =>
      `A breezy first-person POV roadtrip moment stepping out at a sunlit coastal highway overlook with blue cliffs and sparkling sea blurred ahead as hands lift and gently rotate the exact product from the reference image in golden daylight while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_sunset_ferry_deck_pov',
    number: 1490,
    name: 'POV Sunset Boat Deck Breeze Hold',
    descMy: 'နေဝင်ချိန်သင်္ဘောကုန်းပတ်ပေါ်မှ ရေပြင်ကြည့်ရင်း ကိုယ်တိုင်ရှုထောင့်မှ Product ကို မြှောက်ပြသည့် Vacation POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Resort Wear၊ ရေမွှေး၊ မျက်မှန်၊ Sunscreen နှင့် Vacation Lifestyle Product များ',
    bestForLabelEn: 'Resort Wear, Fragrance, Eyewear & Sunset Vacation Clips',
    buildPrompt: () =>
      `A glowing golden-hour first-person POV clip standing at the railing of a gentle sunset ferry deck with shimmering amber water softly blurred ahead as hands lift the exact product from the reference image into warm coastal sunlight while keeping the exact product shape, colors, and logos completely unchanged.`,
  },

  // 1491-1500: Night Markets, Cinematic Focus Pulls, Viral Snaps & #1500 Grand POV Finale
  {
    id: 'pva_night_market_lantern_pov',
    number: 1491,
    name: 'POV Lantern Night Market Stroll',
    descMy: 'မီးပုံးရောင်စုံလင်းနေသော ညဈေးတန်းလျှောက်ရင်း ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်ပြသည့် Festive Vlog POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Festive/Night-Out ဖက်ရှင်၊ Mini Fan၊ Gadget နှင့် Lifestyle Product များ',
    bestForLabelEn: 'Night Market Vlogs, Portable Tech, Fashion & Drinks',
    buildPrompt: () =>
      `A lively first-person POV walk through a glowing evening lantern market with warm golden bokeh lights floating in the distance as soft clear fill light illuminates hands holding up and turning the exact product from the reference image at eye level while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_cozy_cinema_lounge_pov',
    number: 1492,
    name: 'POV Cozy Home Lounge Evening Hold',
    descMy: 'ညဘက်ရုပ်ရှင်ကြည့်အနားယူခန်းတွင် ကိုယ်တိုင်မြင်ကွင်းဖြင့် Product ကို ကိုင်ပြသည့် Chill Night POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['home', 'gadget', 'wellness', 'beauty'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Cozy Home၊ Projector/Gadget၊ Snack/Drink နှင့် Night Self-Care Product များ',
    bestForLabelEn: 'Cozy Night-In Gadgets, Snacks, Home Comfort & Self-Care',
    buildPrompt: () =>
      `A relaxed first-person POV evening shot from a plush lounge sofa lit by warm ambient cove lighting as hands comfortably lift and gently turn the exact product from the reference image in clear soft foreground light while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_rack_focus_hand_lift_pov',
    number: 1493,
    name: 'POV Cinematic Background-to-Product Rack Focus',
    descMy: 'နောက်ခံရှုခင်းမှ ကိုယ်တိုင်လက်ထဲမြှောက်လိုက်သော Product ဆီသို့ Focus ချက်ချင်းပြောင်းကျသည့် Cinema POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Cinematic Reel နှင့် Premium Hero Reveal လိုအပ်သော Product အားလုံး',
    bestForLabelEn: 'Cinematic Rack-Focus Reveals for All Product Types',
    buildPrompt: () =>
      `A cinematic first-person POV shot starting focused on a sunlit minimalist room before hands smoothly raise the exact product from the reference image into the foreground as the lens pulls tack-sharp rack focus directly onto it while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_double_tap_macro_snap_pov',
    number: 1494,
    name: 'POV Snappy Zoom-In Detail Beat',
    descMy: 'ကိုယ်တိုင်လက်ထဲကိုင်ထားသော Product ကို စည်းချက်ကျကျ နှစ်ဆင့်နီးကပ်ပြသသည့် TikTok Beat-Sync POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Music Beat-Sync TikTok & Reels Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Beat-Sync TikTok & Reels Product Highlights',
    buildPrompt: () =>
      `A crisp rhythm-friendly first-person POV video in bright natural window light where hands hold the exact product from the reference image cleanly at eye level, smoothly bringing it one step closer into sharp macro detail to spotlight authentic texture while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pva_finger_snap_swap_in_pov',
    number: 1495,
    name: 'POV Finger-Snap Instant Appear',
    descMy: 'လက်ဗလာရှေ့တွင် လက်ဖျောက်တစ်ချက်တီးလိုက်သည်နှင့် ကိုယ်တိုင်လက်ထဲ Product ရောက်လာသည့် Magic POV Hook',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Magic Transition TikTok Hook လိုအပ်သော Product အားလုံး',
    bestForLabelEn: 'Magic Transition TikTok Hooks for All Products',
    buildPrompt: () =>
      `A snappy viral first-person POV transition clip in a bright sunlit neutral room where an open empty hand snaps its fingers cleanly at eye level and seamlessly transitions to holding the exact product from the reference image in sharp focus while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_slowmo_walk_and_turn_pov',
    number: 1496,
    name: 'POV Silky Slow-Motion Sunlit Glide',
    descMy: 'နေရောင်လှလှထဲလျှောက်သွားရင်း ကိုယ်တိုင်လက်ထဲမှ Product ကို Slow-Motion ဖြင့် ညက်ညောစွာလှည့်ပြသည့် POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Aesthetic Slow-Mo Reel နှင့် Luxury Lifestyle Product အားလုံး',
    bestForLabelEn: 'Silky Slow-Motion Aesthetic Reels for All Products',
    buildPrompt: () =>
      `A dreamy 60fps slow-motion first-person POV glide walking smoothly through a bright sunlit architectural courtyard as hands slowly rotate the exact product from the reference image in glowing natural daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'pva_low_angle_step_up_pov',
    number: 1497,
    name: 'POV Skyward Lift Against Blue Sky',
    descMy: 'ကြည်လင်သောကောင်းကင်ပြာဘက်သို့ ကိုယ်တိုင်မျက်လုံးရှုထောင့်မှ Product ကို မြှောက်ကြည့်သည့် Uplifting POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Sunscreen၊ အချိုရည်၊ Summer ဖက်ရှင်နှင့် Fresh Energy Product များ',
    bestForLabelEn: 'Sunscreen, Refreshing Drinks, Summer Fashion & Tech',
    buildPrompt: () =>
      `An uplifting first-person POV shot tilting slightly upward toward a crisp clear blue sky scattered with soft white clouds as hands elevate the exact product from the reference image into bright clean sunshine and angle it smoothly while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_sunflare_pass_across_pov',
    number: 1498,
    name: 'POV Golden Sun-Flare Sweep',
    descMy: 'ကိုယ်တိုင်လက်ဖြင့် Product ကို နေရောင်ခြည်တန်းဖြတ်သွားအောင် ဖြည်းညင်းစွာလှုပ်ရှားပြသည့် Cinematic Lens-Flare POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'ရေမွှေး၊ ဖန်ပုလင်း၊ မျက်မှန်၊ လက်ဝတ်ရတနာနှင့် Glossy Product များ',
    bestForLabelEn: 'Perfumes, Glassware, Eyewear, Jewelry & Luminous Goods',
    buildPrompt: () =>
      `A radiant cinematic first-person POV shot facing warm late-afternoon window sunlight as hands slowly glide the exact product from the reference image through a delicate golden lens flare so natural luminous glints dance along its edges while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_day_in_the_life_montage_pov',
    number: 1499,
    name: 'POV Day-In-The-Life Continuous Carry',
    descMy: 'မနက်အိမ်မှထွက်ချိန်မှ နေ့လယ်ခင်းအထိ ကိုယ်တိုင်လက်ထဲမခွဲတမ်းသုံးနေပုံပြသည့် Day-In-The-Life Vlog POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'နေ့စဉ်မပါမဖြစ် Everyday Essential Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Everyday Essentials for Day-In-The-Life Vlog Ads',
    buildPrompt: () =>
      `An engaging day-in-the-life first-person POV vlog shot moving naturally from a sunlit apartment table toward an airy bright doorway as hands hold and gently inspect the exact product from the reference image in effortless authentic daylight while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'pva_grand_milestone_1500_pov',
    number: 1500,
    name: 'Grand Milestone #1500 Master Action POV',
    descMy: 'လှမ်းယူခြင်း၊ အလင်းထဲမြှောက်တင်ခြင်းနှင့် Cinematic Rack-Focus ပြသခြင်းတို့ ပြီးပြည့်စုံသော #1500 Master POV',
    styleCategory: 'pov_action_cinematic',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Flagship Viral POV Commercial နှင့် Hero Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'All Flagship Viral POV Commercials & Hero Launches',
    buildPrompt: () =>
      `A breathtaking flagship #1500 first-person POV commercial shot filmed seamlessly through the viewer's own eyes in a sun-drenched modern architectural space as hands reach out, smoothly lift the exact product from the reference image into razor-sharp foreground rack focus, and rotate it through golden light while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
];
