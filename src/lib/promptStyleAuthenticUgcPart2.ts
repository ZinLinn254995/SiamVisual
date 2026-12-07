import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type AuthenticUgcPart2CategoryId = 'two_hand_demo' | 'apparel_tryon';

export type AuthenticUgcPart2StyleId =
  // 4. Hands-On Demo, Home Unboxing & Natural Phone ASMR (24)
  | 'thl_sunlit_window_ugc_hold'
  | 'thl_daylight_label_pinch_check'
  | 'thl_size_in_hand_scale_demo'
  | 'thl_two_hand_texture_feel'
  | 'thl_functional_open_close_demo'
  | 'thl_desk_before_after_tidy'
  | 'thl_build_quality_weight_check'
  | 'thl_cafe_table_two_hand_show'
  | 'thl_bedside_lamp_two_hand_check'
  | 'thl_couch_lap_two_hand_show'
  | 'unb_bed_poly_mailer_scissors'
  | 'unb_kitchen_table_tape_slice'
  | 'unb_desk_bubble_wrap_peel'
  | 'unb_delivery_box_flap_open'
  | 'unb_tissue_paper_wood_unwrap'
  | 'unb_haul_bag_bed_unpack'
  | 'unb_window_gift_lid_lift'
  | 'asmr_phone_mic_wood_tap'
  | 'asmr_window_protective_film_peel'
  | 'asmr_cap_twist_pump_closeup'
  | 'asmr_crinkle_pouch_bed_unwrap'
  | 'asmr_tactile_surface_glide_daylight'
  | 'asmr_quiet_linen_setdown_turn'
  | 'asmr_calm_morning_window_closeup'
  // 5. Bedroom Mirror Apparel Try-On — Neck-Down (24: 10 Men + 10 Women + 4 Home Garment)
  | 'mnd_mirror_360_turn'
  | 'mnd_propped_phone_window_fit'
  | 'mnd_sleeve_roll_mirror_check'
  | 'mnd_collar_chest_handheld_zoom'
  | 'mnd_hem_tuck_untuck_mirror'
  | 'mnd_pocket_stance_living_room'
  | 'mnd_hallway_mirror_side_drape'
  | 'mnd_step_toward_propped_phone'
  | 'mnd_bed_edge_sit_stand_check'
  | 'mnd_closet_mirror_layer_slipon'
  | 'wnd_mirror_graceful_turn'
  | 'wnd_window_daylight_fabric_sway'
  | 'wnd_sleeve_shoulder_mirror_adjust'
  | 'wnd_waist_silhouette_mirror_check'
  | 'wnd_step_back_hem_movement'
  | 'wnd_handheld_fabric_pinch_stretch'
  | 'wnd_closet_mirror_side_profile'
  | 'wnd_bedroom_mirror_ootd_check'
  | 'wnd_cardigan_slipon_mirror_check'
  | 'wnd_morning_daylight_mirror_sway'
  | 'garment_bedroom_hanger_daylight'
  | 'garment_bed_linen_two_hand_fold'
  | 'garment_window_stitch_weave_phone'
  | 'garment_closet_rack_pull_drape';

export interface AuthenticUgcPart2Style {
  id: AuthenticUgcPart2StyleId;
  name: string;
  descMy: string;
  styleCategory: AuthenticUgcPart2CategoryId;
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

const APPAREL_CATS: ProductCategoryKey[] = ['fashion'];
const APPAREL_PROFILES: PromptProductProfile[] = ['fashion_apparel'];

export const AUTHENTIC_UGC_PART2_STYLES: AuthenticUgcPart2Style[] = [
  // ============================================================================
  // 4. HANDS-ON DEMO, HOME UNBOXING & NATURAL PHONE ASMR (24 Styles)
  // ============================================================================
  {
    id: 'thl_sunlit_window_ugc_hold',
    name: 'Sunlit Window Two-Hand Hold',
    descMy: 'ပြတင်းပေါက်နေရောင်ခြည်အောက် လက်နှစ်ဖက်နဲ့ကိုင်လှည့်ပြတဲ့ Real UGC Demo',
    styleCategory: 'two_hand_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရောင်အမှန်နဲ့ အသေးစိတ်ကို လက်နှစ်ဖက်ကိုင်ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Natural Window Two-Hand Hold Demo',
    buildPrompt: () =>
      `A genuine smartphone video filmed casually in front of a bright apartment window where two real hands hold and slowly rotate the exact product from the reference image in soft natural daylight so viewers see every true detail, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_daylight_label_pinch_check',
    name: 'Two-Hand Label & Detail Close-Up',
    descMy: 'လက်နှစ်ဖက်နဲ့ကိုင်ပြီး အနီးကပ်စာသားနဲ့ အသေးစိတ်ညွှန်ပြတဲ့ ဖုန်းရိုက် Demo',
    styleCategory: 'two_hand_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ပါဝင်ပစ္စည်း၊ Brand Label နှင့် Build Detail ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Two-Hand Label & Detail Phone Check',
    buildPrompt: () =>
      `An authentic handheld smartphone close-up filmed in natural room daylight where one hand steadies the exact product from the reference image while the other hand points casually to its label and finish details, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_size_in_hand_scale_demo',
    name: 'Two-Hand Real-Size Scale Check',
    descMy: 'လက်ဖဝါးနှစ်ဖက်ပေါ်တင်ပြီး တကယ့်အရွယ်အစားအမှန်ပြတဲ့ Real Scale Phone Demo',
    styleCategory: 'two_hand_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရွယ်အစားသိချင်ကြတဲ့ အိတ်၊ Gadget၊ Skincare နှင့် Home Product များ',
    bestForLabelEn: 'All Products — Honest Two-Hand Size & Scale Demo',
    buildPrompt: () =>
      `A real propped-phone UGC clip filmed over an everyday wooden table in natural daylight where two hands cradle and turn the exact product from the reference image cleanly at chest distance so buyers immediately understand its true size, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_two_hand_texture_feel',
    name: 'Two-Hand Material & Finish Rub',
    descMy: 'လက်နှစ်ဖက်နဲ့ ပစ္စည်းအသားနဲ့ မျက်နှာပြင်ကို ပွတ်သပ်စမ်းပြတဲ့ Tactile Phone Demo',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['fashion', 'beauty', 'home', 'gadget', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'home_kitchen', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'အိတ်၊ ဖိနပ်၊ အဝတ်အထည်၊ Ceramic နှင့် Matte/Glossy Product များ',
    bestForLabelEn: 'Bags, Fabrics, Leather, Home Goods & Tactile Finishes',
    buildPrompt: () =>
      `A candid smartphone close-up in honest window daylight where two natural human hands hold the exact product from the reference image and gently run fingers across its surface finish and edges to show real material feel, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_functional_open_close_demo',
    name: 'Two-Hand Hands-On Feature Demo',
    descMy: 'လက်နှစ်ဖက်နဲ့ အဖုံး/ဇစ်/ခလုတ် လက်တွေ့ဖွင့်ပိတ်စမ်းပြတဲ့ Practical Phone Demo',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Gadget၊ Organizer၊ အိတ်၊ မီးဖိုချောင်သုံးနှင့် Practical Product များ',
    bestForLabelEn: 'Gadgets, Bags, Kitchen Tools & Practical Demo Items',
    buildPrompt: () =>
      `A practical propped-phone UGC demo filmed on a lived-in home table in natural daylight where two hands smoothly hold, inspect, and demonstrate how the exact product from the reference image opens or operates in real life, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_desk_before_after_tidy',
    name: 'Real Desk Quick Tidy-Up Demo',
    descMy: 'ရှုပ်နေတဲ့စားပွဲပေါ် လက်နှစ်ဖက်နဲ့ Product ချပြီး သပ်ရပ်သွားပုံပြတဲ့ Problem-Fix Demo',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['home', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Organizer၊ Storage၊ Desk Gadget နှင့် သန့်ရှင်းရေးပစ္စည်းများ',
    bestForLabelEn: 'Organizers, Storage, Desk Gear & Everyday Solutions',
    buildPrompt: () =>
      `A relatable shot-on-phone demo filmed over a real home desk in daylight where two hands clear aside everyday mess and position the exact product from the reference image cleanly into place for a tidy practical setup, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_build_quality_weight_check',
    name: 'Two-Hand Sturdiness & Weight Check',
    descMy: 'လက်နှစ်ဖက်နဲ့ကိုင်ချိန်ပြီး ခိုင်ခံ့ပေါ့ပါးမှု စမ်းပြတဲ့ Honest Quality Phone Demo',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['gadget', 'home', 'fashion', 'pet'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Gadget၊ Tumbler၊ အိမ်သုံးပစ္စည်း၊ ဖိနပ်နှင့် ခိုင်ခံ့မှုအရေးကြီးသောပစ္စည်း',
    bestForLabelEn: 'Tech, Drinkware, Durable Home Gear & Pet Products',
    buildPrompt: () =>
      `An honest handheld smartphone video filmed in ordinary room daylight where two hands pass the exact product from the reference image gently back and forth and tilt its seams and base to prove solid everyday build quality, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_cafe_table_two_hand_show',
    name: 'Cafe Table Two-Hand Casual Show',
    descMy: 'ကော်ဖီဆိုင်စားပွဲပေါ် လက်နှစ်ဖက်နဲ့ အေးဆေးလှည့်ပြတဲ့ Everyday Outing Demo',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Lip Gloss၊ ရေမွှေး၊ မျက်မှန်၊ နားကြပ်နှင့် နေ့စဉ်သယ်ပစ္စည်းများ',
    bestForLabelEn: 'Cafe-Carry Beauty, Eyewear, Audio & Accessories',
    buildPrompt: () =>
      `A casual propped-phone clip recorded at a sunlit wooden cafe table beside an iced drink where two hands lift and casually rotate the exact product from the reference image in natural window light, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_bedside_lamp_two_hand_check',
    name: 'Evening Warm-Lamp Two-Hand Show',
    descMy: 'ညဘက်အခန်းမီးရောင်နွေးနွေးအောက် လက်နှစ်ဖက်နဲ့ကိုင်ပြတဲ့ Cozy Night Demo',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'Night Skincare၊ Sleep Wellness၊ Diffuser နှင့် Bedside Product များ',
    bestForLabelEn: 'Night Skincare, Aroma, Sleep Wellness & Bedside Gear',
    buildPrompt: () =>
      `A cozy unedited smartphone clip filmed by a warm bedside table lamp in the evening where two hands gently hold and turn the exact product from the reference image over a wooden nightstand, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'thl_couch_lap_two_hand_show',
    name: 'Cozy Couch Lap Two-Hand Show',
    descMy: 'ဆိုဖာပေါ်ထိုင်ပြီး ပေါင်ပေါ်/လက်နှစ်ဖက်ထဲကိုင်ပြတဲ့ ဖော်ရွေသဘာဝ Phone Demo',
    styleCategory: 'two_hand_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'မိတ်ဆွေကိုပြသလို ရင်းနှီးနွေးထွေးစွာပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Friendly Couch Two-Hand UGC Demo',
    buildPrompt: () =>
      `A friendly shot-on-phone clip filmed while sitting casually on a home sofa in soft afternoon daylight where two hands hold and angle the exact product from the reference image naturally toward a propped phone camera, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'unb_bed_poly_mailer_scissors',
    name: 'Bedspread Parcel Cut & Unbox',
    descMy: 'ကုတင်ပေါ်မှာ ပါဆယ်အိတ်ကို ကတ်ကြေးနဲ့ညှပ်ဖောက်ပြတဲ့ Real TikTok Shop Unboxing',
    styleCategory: 'two_hand_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok Shop Delivery Parcel ဖောက်ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Authentic Bedspread Parcel Unboxing',
    buildPrompt: () =>
      `A raw handheld smartphone unboxing clip filmed over a sunlit home bedsheet where two hands snip open an ordinary delivery mailer bag with household scissors and pull out the exact product from the reference image cleanly into daylight, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'unb_kitchen_table_tape_slice',
    name: 'Home Table Cardboard Box Unbox',
    descMy: 'အိမ်စားပွဲပေါ်မှာ ပါဆယ်ပုံးတိပ်ခွာပြီး ပစ္စည်းထုတ်ပြတဲ့ Natural Home Unboxing',
    styleCategory: 'two_hand_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ပုံးနဲ့လာသော အိမ်သုံး၊ Gadget၊ အလှကုန်နှင့် ဖိနပ်/အိတ်များ',
    bestForLabelEn: 'All Boxed Products — Real Kitchen-Table Unboxing',
    buildPrompt: () =>
      `An unpolished propped-phone unboxing video filmed over an everyday wooden kitchen table in natural room light where two hands open the cardboard shipping flaps and lift out the exact product from the reference image for a candid first look, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'unb_desk_bubble_wrap_peel',
    name: 'Desk Bubble-Wrap Peel Unbox',
    descMy: 'စားပွဲပေါ်မှာ Bubble Wrap အိတ်ကို ဖြည်ချပြီး Product ထုတ်ပြတဲ့ Real Delivery Unbox',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['beauty', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'ပုလင်း၊ မှန်သားအလှကုန်၊ Gadget နှင့် ဂရုတစိုက်ထုပ်ပိုးထားသောပစ္စည်း',
    bestForLabelEn: 'Glass Beauty, Perfume, Gadgets & Safely Packed Items',
    buildPrompt: () =>
      `A real-life smartphone unboxing clip filmed at a home desk in natural window daylight where two hands carefully unwrap protective bubble wrap to uncover the exact product from the reference image undamaged and ready to inspect, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'unb_delivery_box_flap_open',
    name: 'Quick Box Flap First-Reaction Unbox',
    descMy: 'ဘူးအဖုံးလှန်ဖွင့်ပြီး ပထမဆုံးမြင်လိုက်ရတဲ့အခိုက်အတန့်ပြတဲ့ Honest Phone Unboxing',
    styleCategory: 'two_hand_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'First-Impression Unboxing ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Honest First-Reaction Box Open',
    buildPrompt: () =>
      `A candid top-down smartphone clip filmed in natural home daylight where two hands lift open a neat inner product box flap on a wooden table and hold up the exact product from the reference image with genuine everyday motion, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'unb_tissue_paper_wood_unwrap',
    name: 'Wood Table Tissue Paper Unwrap',
    descMy: 'သစ်သားစားပွဲပေါ်မှာ ထုပ်ပိုးစက္ကူလေး ဖြည်ဖွင့်ပြတဲ့ နူးညံ့သဘာဝ Home Unboxing',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာ၊ အိတ်၊ အလှကုန်နှင့် Gift Item များ',
    bestForLabelEn: 'Perfume, Jewelry, Bags, Skincare & Giftable Orders',
    buildPrompt: () =>
      `A gentle shot-on-phone unboxing clip recorded on a sunlit wooden home table where two hands softly fold back crisp wrapping tissue paper to reveal the exact product from the reference image in warm window light, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'unb_haul_bag_bed_unpack',
    name: 'Casual Haul Bag Spill-Out Unbox',
    descMy: 'ကုတင်ပေါ်မှာ ဈေးဝယ်အိတ်ထဲကနေ ထုတ်ချပြီးပြတဲ့ Real TikTok Haul Clip',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['fashion', 'beauty', 'wellness', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Haul Video ရိုက်ချင်သော ဖက်ရှင်၊ Beauty၊ Snack နှင့် Pet Item များ',
    bestForLabelEn: 'Fashion, Beauty, Snacks & Casual Haul Unpacks',
    buildPrompt: () =>
      `A lively handheld smartphone haul clip filmed sitting on a bright bedroom bed as two hands open a shopping bag, lift out the exact product from the reference image onto the cotton bedspread, and turn it naturally toward the camera, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'unb_window_gift_lid_lift',
    name: 'Window Daylight Box Lid Lift',
    descMy: 'ပြတင်းပေါက်အလင်းအောက် ဘူးအဖုံးကို လက်နှစ်ဖက်နဲ့မဖွင့်ပြတဲ့ Clean Home Unbox',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'ဘူးလှသော ရေမွှေး၊ Gadget၊ Skincare နှင့် လက်ဆောင်ပစ္စည်းများ',
    bestForLabelEn: 'Boxed Perfume, Gadgets, Skincare & Giftable Sets',
    buildPrompt: () =>
      `A crisp natural smartphone unboxing video filmed beside a sunlit home window where two real hands lift the lid off a clean product box on a wooden table to show the exact product from the reference image seated neatly inside, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_phone_mic_wood_tap',
    name: 'Real Phone ASMR Fingernail Tap',
    descMy: 'သစ်သားစားပွဲပေါ် ဖုန်းအနီးကပ်ချပြီး လက်သည်းလေးနဲ့ခေါက်ပြတဲ့ Real Phone ASMR',
    styleCategory: 'two_hand_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Silent / ASMR ခံစားမှုနဲ့ ကြည့်ကောင်းစေမည့် Product အားလုံး',
    bestForLabelEn: 'All Products — Authentic Close Phone-Mic Tap ASMR',
    buildPrompt: () =>
      `A quiet close-up smartphone ASMR clip filmed on a real sunlit wooden desk where clean natural fingertips gently tap the side of the exact product from the reference image in calm room daylight with zero studio effects, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_window_protective_film_peel',
    name: 'Real Phone Seal & Sticker Peel ASMR',
    descMy: 'ပြတင်းပေါက်အလင်းအောက် အပေါ်ယံပလတ်စတစ်/စတစ်ကာလေး ဖြည်းဖြည်းခွာပြတဲ့ Phone ASMR',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['gadget', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Gadget၊ မှန်/အလှကုန်ဘူး၊ Packaging အသစ်စက်စက် Product များ',
    bestForLabelEn: 'Freshly Sealed Gadgets, Beauty Packaging & Home Goods',
    buildPrompt: () =>
      `A satisfying close-up smartphone ASMR clip recorded near a bright apartment window where two hands slowly peel a tiny clear freshness seal off the outer wrap beside the exact product from the reference image in honest natural daylight, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_cap_twist_pump_closeup',
    name: 'Real Phone Cap-Open Close-Up ASMR',
    descMy: 'အဖုံးလေးဖြည်းဖြည်းလှည့်ဖွင့်ပြတဲ့ အနီးကပ် Natural Daylight Phone ASMR',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Skincare ပုလင်း၊ ရေမွှေး၊ နှုတ်ခမ်းနီ၊ သောက်စရာနှင့် ဘူးပါ Product များ',
    bestForLabelEn: 'Skincare Bottles, Perfume, Lip Products & Drinks',
    buildPrompt: () =>
      `An intimate handheld smartphone ASMR close-up filmed on a sunlit home vanity table where two hands gently hold the exact product from the reference image and slowly prepare to open its cap in soft natural window light, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_crinkle_pouch_bed_unwrap',
    name: 'Real Phone Soft Pouch Unwrap ASMR',
    descMy: 'အိပ်ရာခင်းပေါ်မှာ အိတ်ပါးလေးဖြည်းဖြည်းဖြည်ပြတဲ့ ငြိမ်သက်သဘာဝ Phone ASMR',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Mask/Pouch Skincare၊ Snack၊ ဖက်ရှင်အိတ်ငယ်နှင့် Pet Treat များ',
    bestForLabelEn: 'Pouch Skincare, Snacks, Accessories & Pet Treats',
    buildPrompt: () =>
      `A calm close-up smartphone ASMR video filmed on soft cotton bed linen in quiet morning window daylight as two real hands gently unroll a crinkly wrapper to set out the exact product from the reference image cleanly, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_tactile_surface_glide_daylight',
    name: 'Real Phone Fingertip Texture ASMR',
    descMy: 'သဘာဝနေရောင်အောက် လက်ချောင်းလေးနဲ့ Product အသားပေါ် ဖြည်းဖြည်းပွတ်ပြတဲ့ Phone ASMR',
    styleCategory: 'two_hand_demo',
    bestForCategories: ['fashion', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'အထည်သား၊ သားရေအိတ်၊ Matte Gadget နှင့် Skincare Packaging များ',
    bestForLabelEn: 'Fabrics, Leather, Matte Tech & Textured Packaging',
    buildPrompt: () =>
      `A slow tactile smartphone close-up filmed by a sunlit home window where fingertips glide gently over the natural texture and edges of the exact product from the reference image in quiet real-room daylight, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_quiet_linen_setdown_turn',
    name: 'Quiet Table Set-Down & Turn ASMR',
    descMy: 'စားပွဲခင်းပေါ် Product ကို ညင်ညင်သာသာချပြီး လှည့်ပြတဲ့ Peaceful Phone ASMR',
    styleCategory: 'two_hand_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Stealth UGC နဲ့ On-Screen Text တွဲတင်ချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Quiet Stealth-UGC Phone Set-Down',
    buildPrompt: () =>
      `A peaceful shot-on-phone clip filmed over a sunlit linen-draped home table where two relaxed hands gently set down the exact product from the reference image and give it a subtle slow turn in quiet natural window light, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'asmr_calm_morning_window_closeup',
    name: 'Calm Morning Window Close-Up',
    descMy: 'မနက်ခင်းပြတင်းပေါက်အလင်းနွေးနွေးနဲ့ Product ကို အနီးကပ်အေးဆေးရိုက်ပြတဲ့ Phone Clip',
    styleCategory: 'two_hand_demo',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အလှဆုံးသဘာဝ Finish Shot အဖြစ် ပိတ်ချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Calm Natural-Daylight Closing Phone Shot',
    buildPrompt: ({ atmosphereCue }) =>
      `A calm handheld smartphone close-up filmed in gentle morning window daylight inside a ${atmosphereCue} where two hands rest beside and subtly frame the exact product from the reference image in quiet unedited clarity, preserving its original design, colors, and logos completely unchanged.`,
  },

  // ============================================================================
  // 5. BEDROOM MIRROR APPAREL TRY-ON — NECK-DOWN (24 Styles: 10 Men + 10 Women + 4 Home Garment)
  // ============================================================================
  {
    id: 'mnd_mirror_360_turn',
    name: "Men's Bedroom Mirror Neck-Down Turn",
    descMy: 'အခန်းမှန်ရှေ့မှာ အမျိုးသားဝတ်အင်္ကျီ/ဘောင်းဘီကို လည်ပင်းအောက်ကနေ သဘာဝကျကျလှည့်ပြမှု',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အမျိုးသားဝတ် အင်္ကျီ၊ Polo၊ Jacket နှင့် ဘောင်းဘီများ',
    bestForLabelEn: "Men's Shirts, Polos, Jackets & Everyday Apparel",
    buildPrompt: () =>
      `A candid handheld smartphone mirror try-on video filmed in an ordinary sunlit bedroom strictly cropped below the chin with no face visible as a man wearing the exact garment from the reference image turns casually from front to side in front of a full-length bedroom mirror, preserving the exact garment fit, fabric texture, colors, and details completely unchanged.`,
  },
  {
    id: 'mnd_propped_phone_window_fit',
    name: "Men's Propped-Phone Window Fit Check",
    descMy: 'ပြတင်းပေါက်ဘေး ဖုန်းထောင်ရိုက်ပြီး အမျိုးသားဝတ် Fit ကို လည်ပင်းအောက်ကနေပြမှု',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အမျိုးသားဝတ် T-Shirt၊ Hoodie၊ Shirt နှင့် နေ့စဉ်ဝတ်စုံ',
    bestForLabelEn: "Men's Tees, Hoodies, Shirts & Casual Outfits",
    buildPrompt: () =>
      `An authentic propped-phone apartment try-on clip framed faceless from the neck down in natural bedroom window daylight as a man stands casually wearing the exact garment from the reference image and shifts posture naturally to show real everyday drape, keeping the exact garment design, colors, and stitching completely unchanged.`,
  },
  {
    id: 'mnd_sleeve_roll_mirror_check',
    name: "Men's Sleeve-Roll Mirror Check",
    descMy: 'အခန်းမှန်ရှေ့ အင်္ကျီလက်ခေါက်တင်ညှိပြတဲ့ အမျိုးသားဝတ် Neck-Down ဖုန်းရိုက် Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အမျိုးသားဝတ် လက်ရှည်ရှပ်၊ Overshirt နှင့် Jacket များ',
    bestForLabelEn: "Men's Button-Downs, Overshirts & Casual Jackets",
    buildPrompt: () =>
      `A natural shot-on-phone mirror clip cropped strictly below the jawline in casual bedroom daylight as a man wearing the exact garment from the reference image casually adjusts and rolls up the sleeve cuff to show real fabric weight and comfort, keeping the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'mnd_collar_chest_handheld_zoom',
    name: "Men's Collar & Fabric Close-Up Check",
    descMy: 'လည်ပင်းကော်လာနဲ့ ရင်ဘတ်အထည်သားကို ဖုန်းနဲ့အနီးကပ်ရိုက်ပြတဲ့ Neck-Down Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'ကော်လာပုံစံနဲ့ အထည်သားအရည်အသွေးပြချင်သော အမျိုးသားဝတ်များ',
    bestForLabelEn: "Men's Polos, Knitwear & Quality-Fabric Tops",
    buildPrompt: () =>
      `A handheld smartphone close-up filmed strictly neck-down below the collarbone in honest apartment window daylight as a man wears the exact garment from the reference image and gently pinches the chest fabric to show natural softness and weave, preserving the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'mnd_hem_tuck_untuck_mirror',
    name: "Men's Hem Tuck & Untuck Fit Test",
    descMy: 'အင်္ကျီအောက်နား ထည့်ဝတ်/ထုတ်ဝတ် နှစ်မျိုးစလုံး မှန်ရှေ့စမ်းပြတဲ့ Neck-Down Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အမျိုးသားဝတ် ရှပ်အင်္ကျီ၊ T-Shirt နှင့် Polo များ',
    bestForLabelEn: "Men's Shirts, Tees & Versatile Everyday Tops",
    buildPrompt: () =>
      `A practical propped-phone bedroom mirror clip framed faceless from the neck down in everyday room light where a man wearing the exact garment from the reference image smooths down the hem and tests a casual front-tuck styling naturally, keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_pocket_stance_living_room',
    name: "Men's Living Room Casual Stance",
    descMy: 'ဧည့်ခန်းနေရောင်အောက် အိတ်ကပ်ထဲလက်ထည့်ပြီး Fit အနေအထားပြတဲ့ Neck-Down Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အမျိုးသားဝတ် ဘောင်းဘီ၊ Cargo၊ Chino နှင့် Casual Outfit များ',
    bestForLabelEn: "Men's Pants, Chinos, Shorts & Everyday Fits",
    buildPrompt: () =>
      `A candid propped-phone living-room clip cropped strictly below the neck with no face shown in natural afternoon daylight as a man wearing the exact garment from the reference image slips his hands casually into pockets and shifts weight naturally, preserving the exact garment cut, colors, and details completely unchanged.`,
  },
  {
    id: 'mnd_hallway_mirror_side_drape',
    name: "Men's Hallway Mirror Side-Profile",
    descMy: 'အိမ်စင်္ကြံမှန်ရှေ့ ဘေးတိုက်အနေအထားနဲ့ Fit ကျပုံပြတဲ့ Neck-Down ဖုန်းရိုက် Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အမျိုးသားဝတ် Oversized Tee၊ Hoodie၊ Jacket နှင့် ဘောင်းဘီ',
    bestForLabelEn: "Men's Oversized Fits, Hoodies, Jackets & Trousers",
    buildPrompt: () =>
      `A raw handheld smartphone mirror video in a bright apartment hallway cropped strictly neck-down with no face visible as a man wearing the exact garment from the reference image turns cleanly to a side profile to show real shoulder and back drape, preserving the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'mnd_step_toward_propped_phone',
    name: "Men's Two-Step Walk Toward Phone",
    descMy: 'ဖုန်းထောင်ထားရာဆီ ခြေလှမ်း ၂ လှမ်းလျှောက်ပြပြီး လှုပ်ရှားမှုအထည်သားပြတဲ့ Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'လမ်းလျှောက်ရင် Fit လှသော အမျိုးသားဝတ် ဘောင်းဘီနှင့် အင်္ကျီများ',
    bestForLabelEn: "Men's Everyday Trousers, Shirts & Activewear",
    buildPrompt: () =>
      `An authentic propped-phone home clip cropped strictly below the chin in natural room daylight as a man wearing the exact garment from the reference image takes two relaxed everyday steps closer to the camera so fabric movement looks completely real, preserving the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'mnd_bed_edge_sit_stand_check',
    name: "Men's Bed-Edge Comfort Sit Test",
    descMy: 'ကုတင်စွန်းထိုင်ကြည့်ထကြည့်ပြီး သက်သောင့်သက်သာဖြစ်မှုပြတဲ့ Neck-Down Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'သက်သောင့်သက်သာဖြစ်မှုအရေးကြီးသော အမျိုးသားဝတ် ဘောင်းဘီ/အိမ်နေရင်းဝတ်',
    bestForLabelEn: "Men's Comfort Pants, Loungewear & Stretchy Tees",
    buildPrompt: () =>
      `A real-life propped-phone bedroom clip cropped strictly from the neck down with no face shown as a man wearing the exact garment from the reference image stands up casually from the edge of a sunlit bed to show comfortable stretch and natural drape, preserving the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'mnd_closet_mirror_layer_slipon',
    name: "Men's Closet Mirror Quick Layering",
    descMy: 'အဝတ်ဗီရိုမှန်ရှေ့ အပေါ်ထပ်ဝတ်ညှိပြတဲ့ အမျိုးသားဝတ် Neck-Down ဖုန်းရိုက် Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အမျိုးသားဝတ် Jacket၊ Overshirt၊ Cardigan နှင့် Hoodie များ',
    bestForLabelEn: "Men's Jackets, Overshirts, Hoodies & Layers",
    buildPrompt: () =>
      `A casual smartphone mirror try-on clip filmed beside an open bedroom closet in soft room daylight strictly cropped below the neck with no face shown as a man adjusts the collar and front of the exact garment from the reference image, keeping the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'wnd_mirror_graceful_turn',
    name: "Women's Bedroom Mirror Neck-Down Turn",
    descMy: 'အခန်းမှန်ရှေ့မှာ အမျိုးသမီးဝတ်ဂါဝန်/အင်္ကျီကို လည်ပင်းအောက်ကနေ သဘာဝကျကျလှည့်ပြမှု',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အမျိုးသမီးဝတ် ဂါဝန်၊ Blouse၊ Top နှင့် နေ့စဉ်ဖက်ရှင်များ',
    bestForLabelEn: "Women's Dresses, Blouses, Tops & Daily Outfits",
    buildPrompt: () =>
      `A candid handheld smartphone mirror try-on clip filmed in a sunlit bedroom strictly cropped below the chin with no face visible as a woman wearing the exact garment from the reference image turns gently from front to side before a full-length bedroom mirror, preserving the exact garment fit, fabric drape, colors, and details completely unchanged.`,
  },
  {
    id: 'wnd_window_daylight_fabric_sway',
    name: "Women's Window Daylight Fabric Sway",
    descMy: 'ပြတင်းပေါက်အလင်းအောက် အထည်သားနူးညံ့လှပပုံ လှုပ်ရှားပြတဲ့ Neck-Down Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'Linen၊ Chiffon၊ Cotton ဂါဝန်နှင့် စကတ်များ',
    bestForLabelEn: "Women's Flowy Dresses, Skirts & Soft Linen Tops",
    buildPrompt: () =>
      `A natural propped-phone apartment video framed faceless from the neck down beside a bright sunlit bedroom window as a woman wearing the exact garment from the reference image shifts softly side to side to show natural breathable fabric sway, keeping the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'wnd_sleeve_shoulder_mirror_adjust',
    name: "Women's Sleeve & Shoulder Fit Check",
    descMy: 'ပခုံးနဲ့လက်အနေအထားကို အခန်းမှန်ရှေ့ သဘာဝကျကျညှိပြတဲ့ Neck-Down Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အမျိုးသမီးဝတ် Blouse၊ Crop Top၊ Knit Top နှင့် ဂါဝန်များ',
    bestForLabelEn: "Women's Blouses, Knit Tops, Crop Tops & Dresses",
    buildPrompt: () =>
      `A casual shot-on-phone mirror clip cropped strictly below the jawline in soft natural bedroom daylight as a woman wearing the exact garment from the reference image lightly smooths the shoulder seam and sleeve cuff to show flattering real-life fit, preserving the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'wnd_waist_silhouette_mirror_check',
    name: "Women's Waist & Silhouette Mirror Check",
    descMy: 'ခါးအကျနဲ့ ကိုယ်ဟန်အချိုးအစားကို မှန်ရှေ့သဘာဝကျကျပြတဲ့ Neck-Down Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'ခါးကျလှသော ဂါဝန်၊ စကတ်၊ ဘောင်းဘီရှည်နှင့် ဝတ်စုံများ',
    bestForLabelEn: "Women's Fitted Dresses, High-Waist Pants & Skirts",
    buildPrompt: () =>
      `An honest handheld smartphone bedroom mirror clip framed faceless from the neck down in everyday daylight as a woman wearing the exact garment from the reference image rests one hand lightly at her waist and turns slightly to highlight the natural waist fit, keeping the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'wnd_step_back_hem_movement',
    name: "Women's Step-Back Full Fit Check",
    descMy: 'ဖုန်းထောင်ထားရာကနေ နောက်နည်းနည်းဆုတ်ပြီး အပြည့်အစုံ Fit ပြတဲ့ Neck-Down Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'ဂါဝန်ရှည်၊ စကတ်ရှည်၊ Wide-Leg ဘောင်းဘီနှင့် ဝတ်စုံအပြည့်',
    bestForLabelEn: "Women's Maxi Dresses, Wide-Leg Pants & Full Sets",
    buildPrompt: () =>
      `A natural propped-phone home video cropped strictly below the neck with no face visible in bright living-room daylight as a woman wearing the exact garment from the reference image steps calmly back two paces to show full length and easy hem movement, preserving the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'wnd_handheld_fabric_pinch_stretch',
    name: "Women's Fabric Softness Pinch Check",
    descMy: 'ဝတ်ထားတဲ့အထည်သားကို လက်နဲ့ဆွဲစမ်းပြီး နူးညံ့ဆန့်နိုင်မှုပြတဲ့ Close Neck-Down Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အသားနူးညံ့/ဆန့်နိုင်သော Knitwear၊ Activewear၊ Loungewear နှင့် Top',
    bestForLabelEn: "Women's Knitwear, Loungewear, Activewear & Soft Tops",
    buildPrompt: () =>
      `A close handheld smartphone clip cropped strictly neck-down below the collarbone in honest window daylight as a woman wearing the exact garment from the reference image gently pinches and tugs the fabric to show real softness and comfortable stretch, keeping the exact garment design, colors, and weave completely unchanged.`,
  },
  {
    id: 'wnd_closet_mirror_side_profile',
    name: "Women's Closet Mirror Side Profile",
    descMy: 'အဝတ်ဗီရိုမှန်ရှေ့ ဘေးတိုက်အလှနဲ့ အထည်ကျပုံပြတဲ့ Neck-Down ဖုန်းရိုက် Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'ဂါဝန်၊ ဘောင်းဘီ၊ စကတ်နှင့် အမျိုးသမီးဝတ်အစုံ',
    bestForLabelEn: "Women's Dresses, Trousers, Skirts & Everyday Tops",
    buildPrompt: () =>
      `A candid handheld smartphone clip by a bedroom closet mirror cropped strictly below the chin with no face shown in soft daylight as a woman wearing the exact garment from the reference image pivots smoothly to a side angle showing honest everyday drape, keeping the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'wnd_bedroom_mirror_ootd_check',
    name: "Women's Casual Bedroom OOTD Check",
    descMy: 'အပြင်မထွက်ခင် အခန်းမှန်ရှေ့ OOTD ကြည့်နေသလို သဘာဝ Neck-Down Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အပြင်ထွက် OOTD ဝတ်စုံ၊ ဂါဝန်၊ Blazer နှင့် နေ့စဉ်ဖက်ရှင်',
    bestForLabelEn: "Women's Everyday OOTD, Going-Out Dresses & Sets",
    buildPrompt: () =>
      `A relatable handheld smartphone mirror video in a real lived-in bedroom strictly cropped below the neck with no face visible as a woman wearing the exact garment from the reference image does a quick natural pre-outing outfit check in soft morning daylight, preserving the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'wnd_cardigan_slipon_mirror_check',
    name: "Women's Outerwear Slip-On Mirror Check",
    descMy: 'Cardigan/Blazer အပေါ်ထပ်လေး မှန်ရှေ့ဝတ်ညှိပြတဲ့ Neck-Down ဖုန်းရိုက် Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'Cardigan၊ Blazer၊ Jacket နှင့် အပေါ်ထပ်အမျိုးသမီးဝတ်များ',
    bestForLabelEn: "Women's Cardigans, Blazers, Jackets & Layering Pieces",
    buildPrompt: () =>
      `A natural propped-phone bedroom mirror clip cropped strictly below the jawline with no face shown in warm window daylight as a woman adjusts the lapels and cuffs of the exact garment from the reference image comfortably over her outfit, preserving the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'wnd_morning_daylight_mirror_sway',
    name: "Women's Morning Daylight Mirror Sway",
    descMy: 'မနက်ခင်းနေရောင်နွေးနွေးအောက် မှန်ရှေ့အေးဆေးလှည့်ပြတဲ့ Cozy Neck-Down Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'ညအိပ်ဝတ်စုံ၊ Loungewear၊ ချည်သားဂါဝန်နှင့် Soft Casual များ',
    bestForLabelEn: "Women's Loungewear, Pajamas, Cotton Dresses & Soft Tops",
    buildPrompt: () =>
      `A calm handheld smartphone mirror video in soft golden morning bedroom daylight strictly cropped below the chin with no face visible as a woman wearing the exact garment from the reference image sways gently to show cozy effortless fit, keeping the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'garment_bedroom_hanger_daylight',
    name: 'Bedroom Window Wooden Hanger Hold',
    descMy: 'Model မပါဘဲ သစ်သားချိတ်လေးနဲ့ ပြတင်းပေါက်အလင်းအောက် ကိုင်ပြတဲ့ ဖုန်းရိုက် Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'ဝတ်မပြဘဲ အထည်တစ်ထည်လုံးပုံစံပြချင်သော အဝတ်အထည်အားလုံး',
    bestForLabelEn: 'All Apparel — Natural Window Hanger Phone Inspection',
    buildPrompt: () =>
      `A natural handheld smartphone video filmed beside a sunlit bedroom window where a real hand holds up a simple wooden hanger displaying the exact garment from the reference image and turns it slowly in natural daylight, preserving the exact garment cut, fabric texture, colors, and details completely unchanged.`,
  },
  {
    id: 'garment_bed_linen_two_hand_fold',
    name: 'Bedspread Flat-Lay Unfold & Show',
    descMy: 'ကုတင်ပေါ်မှာ အဝတ်အထည်ကို လက်နှစ်ဖက်နဲ့ဖြန့်ပြပြီး အသားပြတဲ့ Home Phone Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'အဝတ်အထည် အရောင်အမှန်နဲ့ ပုံစံအပြည့်အစုံ ဖြန့်ပြချင်သော အထည်များ',
    bestForLabelEn: 'All Apparel — Natural Bedspread Flat-Lay Phone Show',
    buildPrompt: () =>
      `A candid top-down smartphone clip filmed over a sunlit cotton bedsheet where two real hands gently smooth and unfold the exact garment from the reference image flat so buyers see its true shape and color in everyday daylight, keeping the exact garment design, colors, and stitching completely unchanged.`,
  },
  {
    id: 'garment_window_stitch_weave_phone',
    name: 'Handheld Stitching & Fabric Close-Up',
    descMy: 'ပြတင်းပေါက်အလင်းအောက် ချုပ်ရိုး၊ ကြယ်သီးနဲ့ အထည်သားကို ဖုန်းနဲ့အနီးကပ်စစ်ပြမှု',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'ချုပ်ရိုးသပ်ရပ်မှုနဲ့ အထည်သားအရည်အသွေးပြချင်သော အဝတ်အထည်အားလုံး',
    bestForLabelEn: 'All Apparel — Real Phone Stitching & Fabric Weave Zoom',
    buildPrompt: () =>
      `An honest handheld smartphone macro clip filmed beside a bright apartment window where fingers gently lift a corner of the exact garment from the reference image to highlight its real stitching, buttons, and fabric weave in clear natural daylight, preserving the exact garment design, colors, and details completely unchanged.`,
  },
  {
    id: 'garment_closet_rack_pull_drape',
    name: 'Closet Rack Pull-Out & Drape Hold',
    descMy: 'အိမ်အဝတ်စင်ထဲကနေ ဆွဲထုတ်ပြီး လက်နဲ့ကိုင်ပြတဲ့ Real Wardrobe Phone Clip',
    styleCategory: 'apparel_tryon',
    bestForCategories: APPAREL_CATS,
    bestForProfiles: APPAREL_PROFILES,
    bestForLabelMy: 'နေ့စဉ်ဝတ် အင်္ကျီ၊ ဂါဝန်၊ Jacket နှင့် Wardrobe Essentials များ',
    bestForLabelEn: 'All Apparel — Natural Home Closet Pull-Out Clip',
    buildPrompt: () =>
      `A realistic handheld smartphone clip filmed at a home bedroom clothes rack in natural daylight as a hand slides neighboring clothes aside and pulls forward the exact garment from the reference image on its hanger to show real everyday color and drape, preserving the exact garment design, colors, and details completely unchanged.`,
  },
];
