import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type RawPhoneHomePromptStyleId =
  | 'rph_handheld_bed_daylight_clip'
  | 'rph_study_desk_phone_pan'
  | 'rph_window_curtain_natural_hold'
  | 'rph_sofa_cushion_casual_phone'
  | 'rph_kitchen_counter_real_phone'
  | 'rph_vanity_mirror_phone_shot'
  | 'rph_propped_phone_table_demo'
  | 'rph_overhead_bedsheet_phone_tilt'
  | 'rph_tap_to_focus_phone_zoom'
  | 'rph_one_hand_film_other_hold'
  | 'rph_bedroom_floor_rug_phone'
  | 'rph_wooden_dining_table_phone'
  | 'rph_morning_pillow_wake_phone'
  | 'rph_night_bedside_lamp_phone'
  | 'rph_balcony_railing_breeze_phone'
  | 'rph_closet_hanger_mirror_phone'
  | 'rph_bathroom_shelf_daylight_phone'
  | 'rph_living_room_coffee_table_phone'
  | 'rph_home_office_keyboard_phone'
  | 'rph_afternoon_sunbeam_wall_phone'
  | 'rph_rainy_window_bedroom_phone'
  | 'rph_minimal_white_wall_phone_clip'
  | 'rph_kitchen_sink_bright_phone'
  | 'rph_pantry_table_restock_phone'
  | 'rph_bookshelf_corner_phone_clip'
  | 'rph_armchair_cozy_lap_phone'
  | 'rph_entryway_console_quick_phone'
  | 'rph_dressing_table_stool_phone'
  | 'rph_fan_breeze_bedroom_phone'
  | 'rph_laundry_folded_basket_phone'
  | 'rph_floor_mirror_neckdown_phone'
  | 'rph_desk_tripod_static_review'
  | 'rph_phone_2x_telephoto_detail'
  | 'rph_phone_05x_wide_room_show'
  | 'rph_candid_spin_on_table_phone'
  | 'rph_true_color_no_filter_phone'
  | 'rph_quick_flip_back_label_phone'
  | 'rph_size_next_to_hand_phone'
  | 'rph_casual_nod_approval_phone'
  | 'rph_warm_ceiling_light_evening_phone'
  | 'rph_open_window_city_bg_phone'
  | 'rph_plant_pot_windowsill_phone'
  | 'rph_tv_stand_living_room_phone'
  | 'rph_tiled_floor_daylight_phone'
  | 'rph_couch_blanket_cozy_phone'
  | 'rph_morning_curtain_gap_phone'
  | 'rph_countertop_water_glass_phone'
  | 'rph_quick_shelf_grab_phone'
  | 'rph_honest_home_tiktok_review'
  | 'rph_authentic_home_phone_master';

export interface RawPhoneHomeReadyMadePromptStyle {
  id: RawPhoneHomePromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'raw_phone_ugc_home';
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

export const RAW_PHONE_HOME_READY_MADE_PROMPT_STYLES: RawPhoneHomeReadyMadePromptStyle[] = [
  // 1501-1510: Everyday Natural Handheld Home Smartphone Shots
  {
    id: 'rph_handheld_bed_daylight_clip',
    number: 1501,
    name: 'Raw Phone Bedside Daylight Clip',
    descMy: 'အိပ်ရာပေါ်တွင် သဘာဝပြတင်းပေါက်အလင်းဖြင့် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ထားသလို Real UGC ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ကြော်ငြာမဆန်ဘဲ ယုံကြည်မှုအမြင့်ဆုံး TikTok Shop Product အားလုံး',
    bestForLabelEn: 'All Authentic TikTok Shop & Organic Home UGC Products',
    buildPrompt: () =>
      `A raw authentic vertical video shot on a handheld smartphone in a real sunlit bedroom with gentle natural camera micro-movement as a hand holds and turns the exact product from the reference image above casual cotton bedding in unedited window daylight while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_study_desk_phone_pan',
    number: 1502,
    name: 'Raw Phone Wooden Study Desk Pan',
    descMy: 'သာမန်သစ်သားစားပွဲပေါ်တင်ထားသော Product ကို ကိုယ်တိုင်ဖုန်းဖြင့် ဘေးတိုက်ဖြည်းညင်းစွာရိုက်ပြသည့်ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Gadget၊ အလှကုန်၊ စာရေးကိရိယာနှင့် နေ့စဉ်သုံး Product အားလုံး',
    bestForLabelEn: 'Gadgets, Beauty, Stationery & Everyday Desk Finds',
    buildPrompt: () =>
      `An unpolished natural smartphone video shot handheld across an everyday wooden study desk with casual home items softly out of focus behind as the phone camera slowly arcs around the exact product from the reference image in real room daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_window_curtain_natural_hold',
    number: 1503,
    name: 'Raw Phone Window Light Real Hold',
    descMy: 'ပြတင်းပေါက်ဘေးရပ်ပြီး Studio မီးမပါဘဲ ကိုယ်တိုင်ဖုန်းကင်မရာဖြင့် ရိုက်ပြသည့် သဘာဝအလင်းပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရောင်အမှန်နှင့် အသားအနေအထားအမှန်ပြလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products Needing Raw No-Studio Natural Phone Light',
    buildPrompt: () =>
      `A candid shot-on-phone clip standing beside an apartment window with soft sheer curtains and realistic smartphone exposure as a hand holds up and gently tilts the exact product from the reference image in pure outdoor window light while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_sofa_cushion_casual_phone',
    number: 1504,
    name: 'Raw Phone Living Room Sofa Clip',
    descMy: 'ဧည့်ခန်းဆိုဖာပေါ်ထိုင်ရင်း ကိုယ်တိုင်ဖုန်းဖြင့် ပေါ့ပေါ့ပါးပါးရိုက်ပြသည့် Honest Review ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Real Buyer Review စတိုင် Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Relatable Buyer-Review Clips for All Products',
    buildPrompt: () =>
      `A relatable handheld smartphone review video filmed casually from a lived-in home sofa in soft afternoon indoor light as a hand holds and rotates the exact product from the reference image close to the phone lens with realistic natural motion while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_kitchen_counter_real_phone',
    number: 1505,
    name: 'Raw Phone Everyday Kitchen Counter',
    descMy: 'အိမ်မီးဖိုချောင်ကောင်တာပေါ်တွင် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ထားသလို သဘာဝကျသော Home Demo ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['home', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'မီးဖိုချောင်သုံး၊ ဖြည့်စွက်စာ၊ အစားအသောက်နှင့် အိမ်သုံး Product များ',
    bestForLabelEn: 'Kitchen Tools, Supplements, Food, Drinks & Pet Care',
    buildPrompt: () =>
      `A genuine shot-on-smartphone clip filmed handheld in a real everyday home kitchen with natural overhead room light and window daylight as the phone camera moves closer to the exact product from the reference image resting on a clean counter while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_vanity_mirror_phone_shot',
    number: 1506,
    name: 'Raw Phone Bathroom Mirror Clip',
    descMy: 'အိမ်ရေချိုးခန်း/အလှပြင်မှန်ရှေ့တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ထားသော သဘာဝ Routine ဗီဒီယိုပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ မျက်နှာသစ်၊ Serum၊ Haircare နှင့် နေ့စဉ်သုံးအလှကုန်များ',
    bestForLabelEn: 'Skincare, Cleansers, Haircare & Everyday Beauty',
    buildPrompt: () =>
      `An authentic handheld phone-camera video filmed in front of a real home bathroom mirror under everyday natural vanity lighting as a hand picks up and angles the exact product from the reference image smoothly for the camera while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_propped_phone_table_demo',
    number: 1507,
    name: 'Propped Phone Tabletop Static Shot',
    descMy: 'စားပွဲပေါ်ဖုန်းလေးထောင်ထားပြီး ကိုယ်တိုင်လက်ဖြင့် Product ကို ရှေ့တိုးပြသသည့် Real Creator Setup ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Talking-Free နှင့် Hands-Only Affiliate Review Product အားလုံး',
    bestForLabelEn: 'Static Phone-Tripod Hands-Only Affiliate Demos',
    buildPrompt: () =>
      `A natural static smartphone video as if propped neatly on a home table in ordinary room daylight where two hands enter frame, set down and gently turn the exact product from the reference image directly in front of the phone camera while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_overhead_bedsheet_phone_tilt',
    number: 1508,
    name: 'Raw Phone Top-Down Bed Sheet Shot',
    descMy: 'အိပ်ရာခင်းပေါ်တင်ထားသော Product ကို ကိုယ်တိုင်ဖုန်းအပေါ်မှကိုင်ပြီး အနီးကပ်ငုံ့ရိုက်သည့် Real UGC ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'general'],
    bestForLabelMy: 'အဝတ်အစား၊ အိတ်၊ ဖိနပ်၊ အလှကုန်နှင့် Online Shopping Find များ',
    bestForLabelEn: 'Apparel, Accessories, Beauty & Everyday Online Finds',
    buildPrompt: () =>
      `A candid overhead shot-on-phone clip looking straight down onto lightly wrinkled white cotton bedsheets in natural bedroom daylight as the handheld smartphone gently dips closer to inspect the exact product from the reference image while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_tap_to_focus_phone_zoom',
    number: 1509,
    name: 'Raw Phone Tap-to-Focus Close-Up',
    descMy: 'ဖုန်းကင်မရာကို Product အနားကပ်ပြီး Focus ချက်ချင်းကြည်တက်လာသလို သဘာဝကျကျရိုက်ပြသည့်ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Detail နှင့် အသားအနေအထားအစစ်ကို ဖုန်းကင်မရာဖြင့်ပြလိုသော Product များ',
    bestForLabelEn: 'All Products Needing Real Smartphone Autofocus Proof',
    buildPrompt: () =>
      `A realistic handheld smartphone close-up in natural home window light where a hand brings the exact product from the reference image closer to the phone lens as authentic phone autofocus snaps razor-sharp onto its surface details while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_one_hand_film_other_hold',
    number: 1510,
    name: 'One-Hand Phone Film, One-Hand Hold',
    descMy: 'လက်တစ်ဖက်ကဖုန်းကိုင်ရိုက်ပြီး ကျန်လက်တစ်ဖက်က Product ကို ကိုင်လှည့်ပြသည့် အသဘာဝဆုံး Real Phone Style',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'တကယ်ဝယ်သုံးသူကိုယ်တိုင်ရိုက်တင်သလို ခံစားရစေမည့် Product အားလုံး',
    bestForLabelEn: 'Ultra-Authentic Real-Buyer Single-Hand Phone Clips',
    buildPrompt: () =>
      `An ultra-authentic raw smartphone clip filmed with one hand while the other hand holds and casually turns the exact product from the reference image in front of a cozy sunlit home wall, featuring subtle organic handheld phone movement while keeping the exact product shape, colors, and logos completely unchanged.`,
  },

  // 1511-1520: Real Rooms, Cozy Corners & Everyday Home Surface Phone Clips
  {
    id: 'rph_bedroom_floor_rug_phone',
    number: 1511,
    name: 'Raw Phone Bedroom Rug Floor Shot',
    descMy: 'အိပ်ခန်းကြမ်းပြင်ကော်ဇောပေါ်တွင် Product ကိုချပြီး ကိုယ်တိုင်ဖုန်းဖြင့် ငုံ့ရိုက်ပြသည့် Casual UGC ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['fashion', 'home', 'pet', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen', 'pet_care', 'electronics_gadget'],
    bestForLabelMy: 'အဝတ်အစား၊ ဖိနပ်၊ အိတ်၊ အိမ်သုံးနှင့် Pet Product များ',
    bestForLabelEn: 'Clothing, Shoes, Bags, Home Goods & Pet Products',
    buildPrompt: () =>
      `A natural handheld smartphone clip filmed slightly from above a cozy woven bedroom floor rug in soft morning daylight as the phone camera glides smoothly over the exact product from the reference image to show true real-life texture while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_wooden_dining_table_phone',
    number: 1512,
    name: 'Raw Phone Home Dining Table Clip',
    descMy: 'အိမ်ထမင်းစားပွဲသစ်သားပေါ်တွင် သဘာဝအလင်းဖြင့် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြသည့် Family-Home UGC ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['home', 'wellness', 'beauty', 'gadget'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'general'],
    bestForLabelMy: 'အိမ်သုံးပစ္စည်း၊ အစားအသောက်၊ ဗီတာမင်နှင့် နေ့စဉ်သုံး Product များ',
    bestForLabelEn: 'Household Staples, Food, Wellness & Family Essentials',
    buildPrompt: () =>
      `A genuine handheld smartphone video shot across a real warm-wood family dining table in bright natural home daylight with everyday chairs softly blurred behind as the camera moves gently around the exact product from the reference image while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_morning_pillow_wake_phone',
    number: 1513,
    name: 'Raw Phone Lazy Morning Bed Clip',
    descMy: 'မနက်အိပ်ရာထချိန် ခေါင်းအုံးနှင့်စောင်ကြားတွင် ကိုယ်တိုင်ဖုန်းဖြင့် ရိုက်ပြသည့် Authentic Morning UGC ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Morning Skincare၊ ညဝတ်ဝတ်စုံ၊ Lip Care နှင့် Bedside Gadget များ',
    bestForLabelEn: 'Morning Skincare, Sleepwear, Lip Care & Bedside Tech',
    buildPrompt: () =>
      `An intimate raw phone-camera video filmed in soft early-morning bedroom light on unmade pastel cotton pillows as a hand casually lifts and tilts the exact product from the reference image toward the smartphone lens while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_night_bedside_lamp_phone',
    number: 1514,
    name: 'Raw Phone Warm Night-Lamp Clip',
    descMy: 'ညဘက်ခုတင်ဘေးမီးအိမ်အလင်းနွေးနွေးဖြင့် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ထားသော Cozy Night Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'home', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Night Skincare၊ ဖယောင်းတိုင်၊ Sleep Care နှင့် Nightstand Gadget များ',
    bestForLabelEn: 'Night Skincare, Candles, Sleep Wellness & Cozy Gadgets',
    buildPrompt: () =>
      `A cozy unedited-feel smartphone video shot handheld at night in a quiet bedroom lit naturally by a warm bedside table lamp as a hand holds and slowly angles the exact product from the reference image in clear warm light while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_balcony_railing_breeze_phone',
    number: 1515,
    name: 'Raw Phone Apartment Balcony Clip',
    descMy: 'တိုက်ခန်းဝရန်တာတွင်ရပ်ပြီး ပြင်ပနေရောင်ဖြင့် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြသည့် Real Balcony UGC ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'နေရောင်အောက်အရောင်အမှန်ပြလိုသော ဖက်ရှင်၊ အလှကုန်နှင့် Lifestyle Product များ',
    bestForLabelEn: 'True-Daylight Balcony Phone Clips for All Products',
    buildPrompt: () =>
      `A fresh candid smartphone video filmed handheld on a real residential apartment balcony with blurred neighborhood skyline and trees behind as a hand holds up and turns the exact product from the reference image in bright open daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_closet_hanger_mirror_phone',
    number: 1516,
    name: 'Raw Phone Bedroom Wardrobe Clip',
    descMy: 'အိပ်ခန်းအဝတ်ဗီရိုရှေ့တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Real Fashion Haul/Wardrobe Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['fashion', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'အဝတ်အစား၊ အိတ်၊ ဖိနပ်၊ ရေမွှေးနှင့် OOTD ဖက်ရှင် Product များ',
    bestForLabelEn: 'Wardrobe Apparel, Handbags, Shoes & Everyday Perfumes',
    buildPrompt: () =>
      `An authentic handheld phone video shot in front of an everyday home bedroom wardrobe with casually hung clothes softly visible behind as a hand displays and turns the exact product from the reference image in natural bedroom daylight while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_bathroom_shelf_daylight_phone',
    number: 1517,
    name: 'Raw Phone Bathroom Sink Counter Clip',
    descMy: 'အိမ်ရေချိုးခန်းဘေစင်ဘေးတွင် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြသည့် Real Skincare Shelf Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'မျက်နှာသစ်၊ Toner၊ Serum၊ Body Wash နှင့် Bath Product များ',
    bestForLabelEn: 'Cleansers, Toners, Serums, Bath & Grooming Products',
    buildPrompt: () =>
      `A genuine shot-on-phone clip filmed handheld beside a real white ceramic bathroom sink in clean everyday morning light as the phone camera glides closer to the exact product from the reference image while a hand lifts and angles it naturally, keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_living_room_coffee_table_phone',
    number: 1518,
    name: 'Raw Phone Coffee Table Quick Clip',
    descMy: 'ဧည့်ခန်းကော်ဖီစားပွဲပေါ်တင်ပြီး ကိုယ်တိုင်ဖုန်းဖြင့် ပေါ့ပေါ့ပါးပါးရိုက်ပြသည့် Real Living Room UGC',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အိမ်သုံး၊ Gadget၊ ဖယောင်းတိုင်၊ အလှကုန်နှင့် နေ့စဉ်သုံး Product များ',
    bestForLabelEn: 'Everyday Home, Tech, Decor & Lifestyle Phone Clips',
    buildPrompt: () =>
      `A casual handheld smartphone shot moving gently toward a warm living-room coffee table in natural afternoon window light where the exact product from the reference image rests beside a magazine, tilting slightly to show realistic everyday scale while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'rph_home_office_keyboard_phone',
    number: 1519,
    name: 'Raw Phone Laptop & Keyboard Desk Clip',
    descMy: 'အိမ်အလုပ်စားပွဲ Keyboard ဘေးတွင် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြသည့် Work-From-Home Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['gadget', 'home', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'WFH Gadget၊ Earbuds၊ Charger၊ Hand Cream နှင့် Desk Product များ',
    bestForLabelEn: 'WFH Tech, Desk Accessories, Tumblers & Hand Care',
    buildPrompt: () =>
      `A natural work-from-home smartphone clip shot handheld over a lived-in desk beside a laptop and mechanical keyboard in ambient room daylight as a hand lifts and rotates the exact product from the reference image cleanly toward the phone lens while preserving the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'rph_afternoon_sunbeam_wall_phone',
    number: 1520,
    name: 'Raw Phone Afternoon Sunbeam Wall Clip',
    descMy: 'ညနေခင်းအိမ်နံရံပေါ်နေရောင်ကျနေချိန် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Golden Home Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Aesthetic Skincare၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Golden-Light Product များ',
    bestForLabelEn: 'Golden-Hour Aesthetic Home Phone Clips for Beauty & Fashion',
    buildPrompt: () =>
      `An organic handheld smartphone clip filmed against an ordinary painted home wall crossed by warm late-afternoon window sunlight as a hand raises the exact product from the reference image into the sunbeam and tilts it softly while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },

  // 1521-1530: Lived-In Home Angles, Windowsills, Mirrors & Everyday Rooms
  {
    id: 'rph_rainy_window_bedroom_phone',
    number: 1521,
    name: 'Raw Phone Rainy-Day Bedroom Clip',
    descMy: 'မိုးအုံ့သောနေ့ အိပ်ခန်းပြတင်းပေါက်အလင်းအေးအေးဖြင့် ကိုယ်တိုင်ဖုန်းရိုက်ပြသည့် Chill Home Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Cozy Home၊ Skincare၊ Knitwear၊ ကော်ဖီ/လက်ဖက်ရည်နှင့် Relaxing Product များ',
    bestForLabelEn: 'Cozy Rainy-Day Home, Skincare, Knitwear & Warm Drinks',
    buildPrompt: () =>
      `A calm raw smartphone clip filmed handheld beside a rain-dotted bedroom window in soft overcast natural light as a hand gently holds and inspects the exact product from the reference image with subtle genuine handheld movement while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_minimal_white_wall_phone_clip',
    number: 1522,
    name: 'Raw Phone Plain Apartment Wall Clip',
    descMy: 'အိမ်နံရံအဖြူရိုးရိုးရှေ့တွင် ကိုယ်တိုင်ဖုန်းကင်မရာဖြင့် ရှင်းရှင်းလင်းလင်းရိုက်ပြသည့် Clean Phone UGC',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ရှင်းလင်းပြီး Real-Life ဆန်သော Affiliate Product အားလုံး',
    bestForLabelEn: 'Clean Real-Wall Smartphone UGC for All Products',
    buildPrompt: () =>
      `A crisp natural shot-on-phone clip held in front of a plain everyday white apartment wall lit purely by nearby window daylight as a hand presents and slowly turns the exact product from the reference image with authentic smartphone clarity while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_kitchen_sink_bright_phone',
    number: 1523,
    name: 'Raw Phone Kitchen Window Daylight Clip',
    descMy: 'မီးဖိုချောင်ပြတင်းပေါက်ဘေး သဘာဝအလင်းဖြင့် ကိုယ်တိုင်ဖုန်းရိုက်ပြသည့် Home Helper Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['home', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'မီးဖိုချောင်သန့်ရှင်းရေး၊ ဓာတ်ဘူး၊ ဖြည့်စွက်စာနှင့် အိမ်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Kitchen Helpers, Cleaning Tools, Bottles & Home Finds',
    buildPrompt: () =>
      `A candid handheld phone-camera clip in a bright everyday kitchen right next to a sunlit window as a hand holds up and turns the exact product from the reference image cleanly above the countertop with realistic smartphone depth of field while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_pantry_table_restock_phone',
    number: 1524,
    name: 'Raw Phone Home Restock Counter Clip',
    descMy: 'အိမ်တွင်းပစ္စည်းဖြည့်တင်းချိန် စားပွဲပေါ်တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Restock UGC Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['home', 'wellness', 'beauty', 'pet'],
    bestForProfiles: ['home_kitchen', 'wellness_supplement', 'skincare_beauty', 'pet_care'],
    bestForLabelMy: 'အိမ်သုံး Restock၊ ဗီတာမင်၊ Pet Food နှင့် နေ့စဉ်သုံး Consumables များ',
    bestForLabelEn: 'Home Restocks, Pantry Staples, Vitamins & Pet Supplies',
    buildPrompt: () =>
      `An organic TikTok restock video shot handheld on a smartphone in a bright home kitchen where a hand sets down and gently taps the exact product from the reference image on a clean counter in everyday room daylight while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_bookshelf_corner_phone_clip',
    number: 1525,
    name: 'Raw Phone Cozy Bookshelf Corner Clip',
    descMy: 'အိမ်စာအုပ်စင်ထောင့်လေးရှေ့တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Warm Home Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['home', 'gadget', 'beauty', 'fashion'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Aesthetic Home၊ Gadget၊ Stationery နှင့် Gift Product များ',
    bestForLabelEn: 'Cozy Home, Desk Tech, Bookshelf Decor & Gift Finds',
    buildPrompt: () =>
      `A warm authentic handheld smartphone video shot in front of a cozy home wooden bookshelf softly out of focus behind as a hand holds and slowly angles the exact product from the reference image in soft natural window light while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_armchair_cozy_lap_phone',
    number: 1526,
    name: 'Raw Phone Armchair Seated Review Clip',
    descMy: 'ထိုင်ခုံပေါ်ထိုင်ရင်း ပေါင်ပေါ်အနီးကပ် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြသည့် Real Customer Review Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ပွင့်ပွင့်လင်းလင်း Review ပုံစံပြလိုသော Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Casual Seated Buyer-Review Phone Clips for All Products',
    buildPrompt: () =>
      `A genuine seated buyer-review video shot handheld on a smartphone in natural home living-room light as hands hold and inspect the exact product from the reference image casually above a cozy armchair lap while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_entryway_console_quick_phone',
    number: 1527,
    name: 'Raw Phone Entryway Table Quick Clip',
    descMy: 'အိမ်အဝင်ဝစားပွဲလေးပေါ်တွင် အပြင်မထွက်ခင် ကိုယ်တိုင်ဖုန်းဖြင့်အမြန်ရိုက်ပြသည့် Daily Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'ရေမွှေး၊ မျက်မှန်၊ အိတ်၊ ဖိနပ်နှင့် အပြင်ထွက်ခါနီးသုံး Product များ',
    bestForLabelEn: 'Everyday Grab Perfumes, Eyewear, Bags & Tech',
    buildPrompt: () =>
      `A spontaneous handheld smartphone clip filmed at a bright apartment entryway table beside everyday keys and a small dish as a hand lifts and tilts the exact product from the reference image in natural doorway daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_dressing_table_stool_phone',
    number: 1528,
    name: 'Raw Phone Dressing Table Close-Up',
    descMy: 'အလှပြင်စားပွဲပေါ်တွင် နေ့စဉ်သုံးအလှကုန်များကြား ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် GRWM Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Makeup၊ Skincare၊ ရေမွှေး၊ Haircare နှင့် Jewelry Product များ',
    bestForLabelEn: 'Makeup, Skincare, Perfume & Dressing-Table Essentials',
    buildPrompt: () =>
      `A relatable GRWM smartphone video shot handheld over a lived-in wooden dressing table bathed in soft bedroom window light as a hand picks up and gently turns the exact product from the reference image toward the phone lens while preserving the exact product design, colors, finish, and logos unchanged.`,
  },
  {
    id: 'rph_fan_breeze_bedroom_phone',
    number: 1529,
    name: 'Raw Phone Sunlit Curtain Breeze Clip',
    descMy: 'ပြတင်းပေါက်လိုက်ကာလေတိုက်နေသော အိပ်ခန်းထဲတွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Airy Home Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'နွေရာသီအဝတ်အစား၊ Linen၊ Sunscreen၊ ရေမွှေးနှင့် Fresh Home Product များ',
    bestForLabelEn: 'Summer Apparel, Sunscreen, Fragrance & Airy Home Goods',
    buildPrompt: () =>
      `A breezy natural smartphone clip filmed handheld in a sunny bedroom with sheer curtains swaying lightly in the background as a hand holds up and slowly angles the exact product from the reference image in bright realistic daylight while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_laundry_folded_basket_phone',
    number: 1530,
    name: 'Raw Phone Fresh Linen & Home Care Clip',
    descMy: 'သပ်ရပ်စွာခေါက်ထားသော အဝတ်တောင်းဘေးတွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Home-Life Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['home', 'fashion', 'beauty'],
    bestForProfiles: ['home_kitchen', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'အိမ်သုံးသန့်ရှင်းရေး၊ Fabric Mist၊ အဝတ်အစားနှင့် Home-Care Product များ',
    bestForLabelEn: 'Home Care, Fabric Mists, Apparel & Laundry Essentials',
    buildPrompt: () =>
      `A genuine home-life smartphone clip shot handheld beside neatly folded fresh cotton towels in bright natural room daylight as a hand lifts and tilts the exact product from the reference image cleanly toward the phone camera while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },

  // 1531-1540: Real Phone Camera Tricks (0.5x, 2x, Mirror, No-Filter Proofs)
  {
    id: 'rph_floor_mirror_neckdown_phone',
    number: 1531,
    name: 'Raw Phone Full-Mirror Faceless Clip',
    descMy: 'အိပ်ခန်းမှန်ကြီးရှေ့တွင် မျက်နှာမပါဘဲ ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြသည့် Mirror Self-Film UGC ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'အဝတ်အစား၊ အိတ်၊ ဖုန်းကာဗာ၊ ရေမွှေးနှင့် Mirror Selfie Product များ',
    bestForLabelEn: 'Apparel, Bags, Cases, Fragrance & Faceless Mirror UGC',
    buildPrompt: () =>
      `A candid faceless neck-down mirror video shot on a handheld smartphone in a sunlit home bedroom cropped strictly below the chin as one hand films in the mirror and the other presents the exact product from the reference image in natural daylight while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'rph_desk_tripod_static_review',
    number: 1532,
    name: 'Mini Phone Tripod Desk Review',
    descMy: 'စားပွဲပေါ် Phone Tripod လေးတင်ပြီး ကိုယ်တိုင်လက်ဖြင့် Product ကို ရှင်းရှင်းလင်းလင်းပြသသည့် Creator Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Review & Product Demo ရှင်းရှင်းလင်းလင်းပြလိုသော Product အားလုံး',
    bestForLabelEn: 'Clean Mini-Tripod Smartphone Reviews for All Products',
    buildPrompt: () =>
      `A steady natural smartphone video filmed from a small desk tripod in soft real room window light as hands bring the exact product from the reference image into clear view, turn it smoothly front and side, and set it down cleanly while keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_phone_2x_telephoto_detail',
    number: 1533,
    name: 'Phone 2x Portrait Lens Detail Clip',
    descMy: 'ဖုန်း 2x Portrait မှန်ဘီလူးဖြင့် နောက်ခံသဘာဝအတိုင်းဝါးပြီး Product ကို အနီးကပ်ရိုက်ပြသည့်ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အနီးကပ် Detail ကြည်လင်လှပစေလိုသော Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Smartphone 2x Portrait Detail Clips for All Products',
    buildPrompt: () =>
      `A crisp natural video shot on a smartphone 2x lens indoors with realistic soft home background blur as a hand holds and gently tilts the exact product from the reference image in natural window daylight, showing honest sharp detail while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_phone_05x_wide_room_show',
    number: 1534,
    name: 'Phone 0.5x Wide-Angle Casual Clip',
    descMy: 'ဖုန်း 0.5x Wide Lens စတိုင်ဖြင့် Gen-Z TikTok ဆန်ဆန် ကိုယ်တိုင်ကိုင်ရိုက်ပြသည့် Fun Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Gen-Z ဖက်ရှင်၊ Trendy Gadget၊ အလှကုန်နှင့် Viral TikTok Product များ',
    bestForLabelEn: 'Gen-Z Trendy Fashion, Gadgets, Beauty & Viral Finds',
    buildPrompt: () =>
      `A trendy Gen-Z style handheld smartphone video captured with a slightly wide natural phone perspective in a bright lived-in room as a hand holds the exact product from the reference image cleanly forward in natural daylight while keeping the exact product proportions, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_candid_spin_on_table_phone',
    number: 1535,
    name: 'Raw Phone Finger-Spin Table Check',
    descMy: 'စားပွဲပေါ်တင်ထားသော Product ကို လက်ချောင်းလေးဖြင့် ဖြည်းညင်းစွာလှည့်ပြီး ကိုယ်တိုင်ဖုန်းရိုက်ပြသည့်ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'ဘူး၊ ပုလင်း၊ Gadget နှင့် 360° လှည့်ပြလိုသော Product များ',
    bestForLabelEn: 'Bottles, Jars, Gadgets & Tabletop 360° Phone Checks',
    buildPrompt: () =>
      `A raw unedited-feel smartphone video filmed handheld at a home wooden table in natural window light where fingertips gently spin the exact product from the reference image around on the tabletop so viewers see every side cleanly while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_true_color_no_filter_phone',
    number: 1536,
    name: 'Raw Phone Zero-Filter True-Color Clip',
    descMy: 'Filter လုံးဝမပါဘဲ ဖုန်းကင်မရာအစစ်ဖြင့် နေရောင်အောက် Product အရောင်အမှန်ကို သက်သေပြရိုက်ကူးပုံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'အရောင်အမှန်သက်သေပြရန်လိုအပ်သော နှုတ်ခမ်းနီ၊ အလှကုန်နှင့် အဝတ်အစားများ',
    bestForLabelEn: 'Color-True Makeup, Apparel, Home & Accessories Proof',
    buildPrompt: () =>
      `An honest zero-filter handheld smartphone clip filmed directly in clean natural daylight by a home window as a hand slowly turns the exact product from the reference image to prove true-to-life color and material accuracy while keeping the exact product design, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'rph_quick_flip_back_label_phone',
    number: 1537,
    name: 'Raw Phone Front-to-Back Trust Flip',
    descMy: 'ကိုယ်တိုင်ဖုန်းရိုက်ရင်း Product ၏ အရှေ့နှင့်အနောက်ကို ချက်ချင်းလှန်ပြပြီး ယုံကြည်မှုတိုးစေသော Real Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ရှေ့နောက်အစစ်အမှန်ပြသလိုသော Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Trust-Building Front-and-Back Smartphone Clips',
    buildPrompt: () =>
      `A trustworthy handheld smartphone review video in natural home daylight where a hand holds the exact product from the reference image up to the phone camera, calmly flips it to show the back, and returns smoothly to the front while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_size_next_to_hand_phone',
    number: 1538,
    name: 'Raw Phone Palm-Size Comparison Clip',
    descMy: 'လက်ဖဝါးပေါ်တင်ပြီး Product အရွယ်အစားအမှန်ကို ကိုယ်တိုင်ဖုန်းကင်မရာဖြင့် ရှင်းရှင်းလင်းလင်းရိုက်ပြသည့်ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရွယ်အစားတိကျစွာပြလိုသော Online Product အားလုံး',
    bestForLabelEn: 'Real Palm-Scale Reference Phone Clips for All Products',
    buildPrompt: () =>
      `An honest handheld smartphone scale-check clip shot in real home daylight looking slightly down at an open palm holding the exact product from the reference image so buyers immediately see its authentic everyday size while preserving the exact product proportions, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_casual_nod_approval_phone',
    number: 1539,
    name: 'Raw Phone Casual Tilt-In Approval',
    descMy: 'ကိုယ်တိုင်ဖုန်းရိုက်ရင်း Product ကို ကင်မရာရှေ့အသာအယာတိုးပြလိုက်သည့် Natural TikTok Recommend ပုံစံ',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'သူငယ်ချင်းညွှန်းပေးသလို TikTok Affiliate Product အားလုံး',
    bestForLabelEn: 'Friendly Recommendation Phone Clips for All Products',
    buildPrompt: () =>
      `A natural friendly smartphone UGC clip shot handheld in a bright cozy apartment where a hand brings the exact product from the reference image slightly forward toward the phone camera with a subtle appreciative tilt in soft window light while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'rph_warm_ceiling_light_evening_phone',
    number: 1540,
    name: 'Raw Phone Evening Room Light Clip',
    descMy: 'ညဘက်အိမ်မီးချောင်း/မီးသီးအလင်းရိုးရိုးအောက်တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Real Night Home Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ညဘက်အိမ်တွင်တကယ်ရိုက်တင်သလို သဘာဝကျသော Product များ',
    bestForLabelEn: 'Real Indoor Evening Smartphone Clips for All Products',
    buildPrompt: () =>
      `An authentic evening smartphone video filmed handheld in a comfortable home room under ordinary warm indoor ceiling light as a hand holds and rotates the exact product from the reference image clearly in foreground focus while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },

  // 1541-1550: Everyday Home Details & #1550 Authentic Home Phone Master
  {
    id: 'rph_open_window_city_bg_phone',
    number: 1541,
    name: 'Raw Phone Condo Window Skyline Clip',
    descMy: 'ကွန်ဒိုပြတင်းပေါက်အပြင်ဘက်မြို့ပြရှုခင်းရှေ့တွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Modern Condo Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'ကွန်ဒို Lifestyle၊ Skincare၊ Gadget နှင့် ဖက်ရှင် Product များ',
    bestForLabelEn: 'Condo Lifestyle Beauty, Tech, Fragrance & Fashion',
    buildPrompt: () =>
      `A crisp handheld smartphone video shot beside a high-rise condo window with softly blurred daytime city buildings outside as a hand holds up and gently angles the exact product from the reference image in bright natural light while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_plant_pot_windowsill_phone',
    number: 1542,
    name: 'Raw Phone Windowsill Houseplant Clip',
    descMy: 'ပြတင်းပေါက်ဘောင်အပင်အိုးလေးဘေးတွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Fresh Home Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'home', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'Organic Skincare၊ အိမ်အလှဆင်၊ ကျန်းမာရေးနှင့် သဘာဝ Product များ',
    bestForLabelEn: 'Botanical Skincare, Home Decor, Wellness & Natural Goods',
    buildPrompt: () =>
      `A natural sunlit smartphone video filmed handheld near an apartment windowsill beside a small potted green houseplant as the phone camera glides gently past and settles cleanly on the exact product from the reference image while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_tv_stand_living_room_phone',
    number: 1543,
    name: 'Raw Phone Living Room Shelf Clip',
    descMy: 'ဧည့်ခန်းစင်ပေါ်တင်ထားသော Product ကို ကိုယ်တိုင်ဖုန်းကိုင်၍ အနီးကပ်သွားရိုက်ပြသည့် Home Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['home', 'gadget', 'beauty'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'Home Gadget၊ Diffuser၊ ဖယောင်းတိုင်၊ Speaker နှင့် အိမ်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Home Gadgets, Diffusers, Speakers & Living-Room Decor',
    buildPrompt: () =>
      `A candid handheld smartphone clip moving casually closer to a tidy wooden living-room media console in everyday daylight where the exact product from the reference image sits cleanly displayed, angling smoothly to highlight real-life scale while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'rph_tiled_floor_daylight_phone',
    number: 1544,
    name: 'Raw Phone Bright Floor Daylight Clip',
    descMy: 'နေရောင်ကျနေသော အိမ်ကြွေပြား/ပါကေးကြမ်းပြင်ပေါ်တွင် ကိုယ်တိုင်ဖုန်းဖြင့် ငုံ့ရိုက်ပြသည့် Real Home Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['fashion', 'home', 'pet', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen', 'pet_care', 'electronics_gadget'],
    bestForLabelMy: 'ဖိနပ်၊ အိတ်၊ အိမ်သုံးစက်ပစ္စည်းနှင့် Pet Product များ',
    bestForLabelEn: 'Footwear, Bags, Home Appliances & Pet Products',
    buildPrompt: () =>
      `An unpolished authentic smartphone video filmed handheld looking down at sunlit pale wood or tile home flooring as the phone camera pans smoothly around the exact product from the reference image in natural window light while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_couch_blanket_cozy_phone',
    number: 1545,
    name: 'Raw Phone Cozy Throw-Blanket Clip',
    descMy: 'ဆိုဖာစောင်နုနုလေးပေါ်တင်ပြီး ကိုယ်တိုင်ဖုန်းဖြင့် အနီးကပ်ရိုက်ပြသည့် Soft Home UGC Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['fashion', 'beauty', 'home', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'အဝတ်အစား၊ Knitwear၊ Skincare၊ Plush နှင့် Cozy Product များ',
    bestForLabelEn: 'Cozy Apparel, Skincare, Home Comfort & Pet Goods',
    buildPrompt: () =>
      `A soft casual smartphone clip filmed handheld above a crumpled cream knit blanket draped on a home couch in gentle afternoon daylight as a hand gently turns the exact product from the reference image toward the phone lens while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_morning_curtain_gap_phone',
    number: 1546,
    name: 'Raw Phone Sunlit Curtain Gap Clip',
    descMy: 'မနက်ခင်းလိုက်ကာကြားမှ နေရောင်တန်းလေးထဲတွင် ကိုယ်တိုင်ဖုန်းဖြင့်ရိုက်ပြသည့် Natural Aesthetic Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Soft Aesthetic Product များ',
    bestForLabelEn: 'Soft Morning-Light Skincare, Fragrance & Fashion Clips',
    buildPrompt: () =>
      `An authentic golden-morning handheld smartphone video inside a quiet bedroom where natural sunlight slips through a curtain gap onto a hand gently holding and tilting the exact product from the reference image in crisp phone focus while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_countertop_water_glass_phone',
    number: 1547,
    name: 'Raw Phone Kitchen Morning Routine Clip',
    descMy: 'မနက်ခင်းရေဖန်ခွက်လေးဘေးတွင် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ပြသည့် Healthy Daily Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ['wellness', 'home', 'beauty'],
    bestForProfiles: ['wellness_supplement', 'beverage_food', 'home_kitchen', 'skincare_beauty'],
    bestForLabelMy: 'Collagen၊ Vitamin၊ ကျန်းမာရေးဖြည့်စွက်စာ၊ ဓာတ်ဘူးနှင့် Wellness Product များ',
    bestForLabelEn: 'Collagen, Vitamins, Supplements & Healthy Routine Products',
    buildPrompt: () =>
      `A genuine handheld smartphone morning-routine video at a sunlit home kitchen counter beside a clear glass of water as a hand lifts and slowly turns the exact product from the reference image in natural room daylight while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'rph_quick_shelf_grab_phone',
    number: 1548,
    name: 'Raw Phone Quick Home Shelf Pick',
    descMy: 'အိမ်စင်ပေါ်မှ Product ကို ကိုယ်တိုင်ဖုန်းရိုက်ရင်း ချက်ချင်းလှမ်းကောက်ပြသည့် Spontaneous UGC Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'နေ့စဉ်တကယ်သုံးနေပုံပြလိုသော Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Spontaneous Daily-Use Smartphone Clips for All Products',
    buildPrompt: () =>
      `A spontaneous handheld smartphone clip in a bright everyday home room where the phone camera follows a hand quickly picking the exact product from the reference image off a tidy wooden shelf and tilting it cleanly toward the lens while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'rph_honest_home_tiktok_review',
    number: 1549,
    name: 'Raw Phone Honest TikTok Home Review',
    descMy: 'ကြော်ငြာမဆန်ဘဲ တကယ့်ဝယ်သူအိမ်မှာ ဖုန်းနဲ့ရိုက်တင်ထားသလို အသဘာဝဆုံး Honest Review Phone Clip',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Conversion အမြင့်ဆုံး Real-Buyer Style TikTok Shop Product အားလုံး',
    bestForLabelEn: 'High-Converting Honest Buyer-Review Phone Videos',
    buildPrompt: () =>
      `An ultra-relatable raw handheld smartphone review video filmed in an ordinary sunlit apartment room with natural phone exposure and gentle organic hand movement as a hand holds, turns, and displays the exact product from the reference image honestly while keeping its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'rph_authentic_home_phone_master',
    number: 1550,
    name: 'Authentic Home Phone UGC Master',
    descMy: 'အိမ်တွင်းသဘာဝအလင်းနှင့် ကိုယ်တိုင်ဖုန်းကိုင်ရိုက်ခံစားချက် အပြည့်အဝပါဝင်သော Master Home Phone UGC',
    styleCategory: 'raw_phone_ugc_home',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Home UGC နှင့် Real-Life TikTok Shop Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'All Organic Home Smartphone UGC & TikTok Shop Ads',
    buildPrompt: () =>
      `A flagship authentic handheld smartphone video filmed in natural sunlit home daylight with subtle real-life phone movement and crisp focus as a hand smoothly lifts, rotates, and brings the exact product from the reference image close to the lens while preserving the exact product design, colors, and logos completely unchanged.`,
  },
];
