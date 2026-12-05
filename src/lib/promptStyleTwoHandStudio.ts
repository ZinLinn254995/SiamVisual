import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type TwoHandStudioPromptStyleId =
  | 'ths_white_backdrop_cradle'
  | 'ths_slow_360_two_hand_turn'
  | 'ths_cream_studio_front_present'
  | 'ths_matte_grey_precision_hold'
  | 'ths_black_velvet_dramatic_hold'
  | 'ths_topdown_marble_palm_frame'
  | 'ths_travertine_overhead_display'
  | 'ths_warm_oak_symmetrical_hold'
  | 'ths_linen_table_gentle_cradle'
  | 'ths_frosted_glass_underlit_hold'
  | 'ths_hold_and_point_feature_macro'
  | 'ths_one_hand_steady_finger_trace'
  | 'ths_double_palm_lift_to_camera'
  | 'ths_side_profile_angle_pivot'
  | 'ths_back_and_front_smooth_flip'
  | 'ths_softbox_specular_tilt'
  | 'ths_rim_light_silhouette_present'
  | 'ths_sunbeam_stripe_two_hand_hold'
  | 'ths_prism_refraction_studio_hold'
  | 'ths_golden_reflector_glow_hold'
  | 'ths_scale_size_palm_reference'
  | 'ths_ergonomic_two_hand_grip_feel'
  | 'ths_tactile_surface_thumb_glide'
  | 'ths_edge_craftsmanship_macro_turn'
  | 'ths_label_logo_centered_frame'
  | 'ths_weight_balance_palm_poise'
  | 'ths_gentle_pinch_texture_proof'
  | 'ths_white_glove_museum_present'
  | 'ths_manicured_editorial_beauty_hold'
  | 'ths_clean_masculine_hands_grip'
  | 'ths_soft_pastel_backdrop_hold'
  | 'ths_terrazzo_surface_overhead_hold'
  | 'ths_concrete_minimal_brutalist_hold'
  | 'ths_silk_drape_backdrop_cradle'
  | 'ths_spotlight_beam_center_present'
  | 'ths_shallow_dof_macro_push_in'
  | 'ths_slow_motion_hand_elevation'
  | 'ths_symmetrical_fingertip_pinch'
  | 'ths_cupped_palms_hero_offer'
  | 'ths_diagonal_tilt_light_sweep'
  | 'ths_double_hand_steadicam_orbit'
  | 'ths_clean_arch_niche_studio_hold'
  | 'ths_warm_sand_plaster_backdrop_hold'
  | 'ths_chrome_reflection_desk_hold'
  | 'ths_water_caustic_light_studio_hold'
  | 'ths_crisp_catalog_hero_turn'
  | 'ths_soft_fog_rim_editorial_hold'
  | 'ths_split_warm_cool_light_hold'
  | 'ths_luxury_jeweler_inspection_hold'
  | 'ths_studio_master_two_hand_finale';

export interface TwoHandStudioReadyMadePromptStyle {
  id: TwoHandStudioPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'two_hand_studio_showcase';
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

export const TWO_HAND_STUDIO_READY_MADE_PROMPT_STYLES: TwoHandStudioReadyMadePromptStyle[] = [
  // 1301-1310: Clean Commercial Studio & Architectural Surface Two-Hand Holds
  {
    id: 'ths_white_backdrop_cradle',
    number: 1301,
    name: 'Two-Hand Clean White Studio Cradle',
    descMy: 'အဖြူရောင်စတူဒီယိုနောက်ခံတွင် လက်နှစ်ဖက်ဖြင့် Product ကို သပ်ရပ်စွာကိုင်မြှောက်ပြသသော Clean Commercial ပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'E-Commerce Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'All E-Commerce Products & Clean Catalog Clips',
    buildPrompt: () =>
      `A crisp commercial studio showcase shot against a seamless pure white backdrop where two clean hands gently cradle and present the exact product from the reference image in soft even key lighting, subtly angling it to show clear depth while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_slow_360_two_hand_turn',
    number: 1302,
    name: 'Two-Hand Smooth 360° Product Turn',
    descMy: 'လက်နှစ်ဖက်ဖြင့် Product ကို ဖြည်းညင်းစွာလှည့်ပတ်ပြပြီး ရှေ့နောက်ဘေး အားလုံးမြင်သာစေသော Studio Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ဒီဇိုင်းအပြည့်အစုံပြလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products Needing Full-Angle Inspection',
    buildPrompt: () =>
      `A smooth studio close-up video where both hands gently hold and slowly rotate the exact product from the reference image across a soft neutral cyclorama, revealing its front, side curves, and finish under balanced diffused lighting while keeping the exact product proportions, colors, surface details, and logos completely unchanged.`,
  },
  {
    id: 'ths_cream_studio_front_present',
    number: 1303,
    name: 'Warm Cream Studio Two-Hand Present',
    descMy: 'နွေးထွေးသော Cream ရောင်စတူဒီယိုနောက်ခံတွင် လက်နှစ်ဖက်ဖြင့် Product ကို အလယ်တည့်တည့်တင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ ဖက်ရှင်၊ အိမ်သုံးနှင့် Aesthetic Product များ',
    bestForLabelEn: 'Skincare, Fashion, Home & Warm Aesthetic Products',
    buildPrompt: () =>
      `A refined editorial studio video set against a warm matte cream backdrop where both hands symmetrically hold the exact product from the reference image centered in frame, tilting it slightly toward soft diffused daylight while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_matte_grey_precision_hold',
    number: 1304,
    name: 'Matte Grey Tech Two-Hand Hold',
    descMy: 'မီးခိုးရောင် Matte Studio နောက်ခံတွင် လက်နှစ်ဖက်ဖြင့် Product ကို တိကျသေသပ်စွာကိုင်ပြသသော Modern Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Gadget၊ နာရီ၊ စက်ပစ္စည်းနှင့် Minimalist Product များ',
    bestForLabelEn: 'Gadgets, Tech Accessories & Minimalist Products',
    buildPrompt: () =>
      `A sleek studio product presentation against a smooth slate-grey seamless background where both hands hold the exact product from the reference image with poised precision, shifting slightly to catch crisp edge highlights while keeping the exact product geometry, finish, colors, and logos completely unchanged.`,
  },
  {
    id: 'ths_black_velvet_dramatic_hold',
    number: 1305,
    name: 'Obsidian Studio Spotlight Two-Hand Hold',
    descMy: 'အနက်ရောင်စတူဒီယိုနောက်ခံတွင် မီးရောင်တန်းအောက် လက်နှစ်ဖက်ဖြင့် Product ကို ထင်ရှားစွာကိုင်ပြသသော Luxury ပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'gadget', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာ၊ Premium Gadget နှင့် Luxury Product များ',
    bestForLabelEn: 'Perfumes, Jewelry, Premium Tech & Luxury Goods',
    buildPrompt: () =>
      `A dramatic luxury studio showcase against a deep matte charcoal backdrop where a focused overhead soft spotlight illuminates two hands carefully presenting the exact product from the reference image, turning it gently so refined specular glints travel across its surface while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ths_topdown_marble_palm_frame',
    number: 1306,
    name: 'Overhead Marble Two-Hand Frame',
    descMy: 'စကျင်ကျောက်စားပွဲအပေါ်မှ အပေါ်စီးကင်မရာဖြင့် လက်နှစ်ဖက်က Product ကို ဘောင်ခတ်ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'အလှကုန်၊ ရေမွှေး၊ ကျန်းမာရေးနှင့် Boutique Product များ',
    bestForLabelEn: 'Beauty, Fragrance, Wellness & Boutique Products',
    buildPrompt: () =>
      `A crisp top-down studio shot over a veined white marble surface where both hands enter symmetrically from the bottom frame to gently hold and tilt the exact product from the reference image under soft bright overhead light while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_travertine_overhead_display',
    number: 1307,
    name: 'Travertine Stone Two-Hand Showcase',
    descMy: 'Travertine ကျောက်မျက်နှာပြင်ပေါ်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို အေးချမ်းခန့်ညားစွာ ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Quiet-Luxury အလှကုန်၊ ဖက်ရှင်နှင့် အိမ်အလှဆင်ပစ္စည်းများ',
    bestForLabelEn: 'Quiet-Luxury Skincare, Apparel & Home Decor',
    buildPrompt: () =>
      `An architectural studio showcase above a warm honed travertine stone slab where two hands cradle the exact product from the reference image softly in natural side daylight, gently rotating it to highlight authentic surface craft while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ths_warm_oak_symmetrical_hold',
    number: 1308,
    name: 'Warm Oak Table Two-Hand Hold',
    descMy: 'သစ်သားစားပွဲနွေးနွေးပေါ်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို အချိုးကျကျ ကိုင်မြှောက်ပြသသော Minimalist Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အိမ်သုံး၊ အစားအသောက်၊ ဖက်ရှင်နှင့် သဘာဝဆန်သော Product များ',
    bestForLabelEn: 'Home Goods, Food & Beverage, Apparel & Natural Products',
    buildPrompt: () =>
      `A clean warm-minimalist studio shot above a pale natural oak tabletop where both hands hold the exact product from the reference image steady in soft window-style studio lighting, angling it slightly left and right while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_linen_table_gentle_cradle',
    number: 1309,
    name: 'Soft Linen Backdrop Two-Hand Cradle',
    descMy: 'Linen အထည်နောက်ခံနုနုပေါ်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို နူးညံ့စွာပွေ့ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ အဝတ်အစား၊ အိမ်သုံးနှင့် Organic Product များ',
    bestForLabelEn: 'Skincare, Apparel, Organic & Soft Aesthetic Products',
    buildPrompt: () =>
      `A soft tactile studio close-up over draped oatmeal linen where both hands gently cradle the exact product from the reference image and lift it slightly into warm diffused light, showcasing fine material detail while preserving the exact product silhouette, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_frosted_glass_underlit_hold',
    number: 1310,
    name: 'Frosted Glass Glow Two-Hand Hold',
    descMy: 'အောက်မှအလင်းနုနုထွက်နေသော Frosted Glass ပေါ်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Modern Studio ပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'Serum၊ ရေမွှေး၊ Tech Gadget နှင့် Clean Beauty Product များ',
    bestForLabelEn: 'Serums, Perfumes, Tech Gadgets & Clean Beauty',
    buildPrompt: () =>
      `A modern glowing studio presentation held gently above a softly underlit frosted glass plane where both hands support and angle the exact product from the reference image so clean luminous rim highlights outline its form while preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 1311-1320: Macro Inspection, Finger Pointing, Texture & Feature Demonstrations
  {
    id: 'ths_hold_and_point_feature_macro',
    number: 1311,
    name: 'Hold & Point Hero Feature Macro',
    descMy: 'လက်တစ်ဖက်က Product ကို ငြိမ်ငြိမ်ကိုင်ထားပြီး ကျန်လက်တစ်ဖက်က အဓိကအစိတ်အပိုင်းကို ညွှန်ပြသသော Demo Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Feature ထူးခြားချက်ပြသလိုသော Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'All Products With Key Visual Features to Highlight',
    buildPrompt: () =>
      `A crystal-clear studio macro demonstration where one hand holds the exact product from the reference image steady in bright softbox lighting while the other hand smoothly points to and highlights its signature design detail without blocking the view, preserving the exact product shape, colors, texture, and logos unchanged.`,
  },
  {
    id: 'ths_one_hand_steady_finger_trace',
    number: 1312,
    name: 'Steady Palm & Slow Finger Trace',
    descMy: 'လက်တစ်ဖက်က Product ကို ပင့်ကိုင်ထားပြီး ကျန်လက်ချောင်းလေးဖြင့် မျက်နှာပြင်အသားကို ဖြည်းညင်းစွာသပ်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'မျက်နှာပြင် Finish နှင့် အသားအနေအထားကောင်းသော Product များ',
    bestForLabelEn: 'Textured, Matte, Glossy or Tactile Products',
    buildPrompt: () =>
      `An intimate macro studio close-up where the left hand cradles the exact product from the reference image calmly while fingertips of the right hand glide gently along its contour to emphasize premium craftsmanship and finish, keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_double_palm_lift_to_camera',
    number: 1313,
    name: 'Two-Hand Slow Push Toward Lens',
    descMy: 'လက်နှစ်ဖက်ဖြင့် Product ကို ကင်မရာမှန်ဘီလူးအနီးသို့ ဖြည်းညင်းစွာတိုးပြပြီး အသေးစိတ်ပေါ်လွင်စေသော Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အသေးစိတ်အလှကို အနီးကပ်ပြသလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products Needing Dramatic Close-Up Focus',
    buildPrompt: () =>
      `A smooth studio close-up clip against a clean soft-grey backdrop where both hands hold the exact product from the reference image securely and bring it smoothly closer toward the camera lens into razor-sharp macro focus while preserving the exact product geometry, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_side_profile_angle_pivot',
    number: 1314,
    name: 'Two-Hand Side Profile Thickness Pivot',
    descMy: 'လက်နှစ်ဖက်ဖြင့် Product ကို ဘေးတိုက်အနေအထားသို့ ဖြည်းညင်းစွာလှည့်ပြပြီး ပါးလွှာမှု/အချိုးအစားပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'ဖုန်း/Gadget၊ အိတ်၊ အဝတ်အစားနှင့် ပါးလွှာသပ်ရပ်သော Product များ',
    bestForLabelEn: 'Slim Tech, Bags, Apparel & Sculpted Products',
    buildPrompt: () =>
      `A clean commercial studio shot where both hands hold the exact product from the reference image facing forward and smoothly pivot it into a crisp side profile to showcase its slim silhouette and side detailing in soft key light while preserving the exact product proportions, colors, and logos completely unchanged.`,
  },
  {
    id: 'ths_back_and_front_smooth_flip',
    number: 1315,
    name: 'Two-Hand Front-to-Back Honest Flip',
    descMy: 'လက်နှစ်ဖက်ဖြင့် Product ၏ အရှေ့ဘက်မှ အနောက်ဘက်သို့ ချောမွေ့စွာလှည့်ပြပြီး အပြည့်အစုံစစ်ဆေးပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ရှေ့နောက်အချက်အလက်နှင့် ဒီဇိုင်းပြလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products Where Front & Back Details Matter',
    buildPrompt: () =>
      `A trustworthy e-commerce studio demo where two hands hold the exact product from the reference image in bright neutral lighting, smoothly turning it from front view to back view and back to front with calm steady control while preserving the exact product structure, colors, labels, and logos completely unchanged.`,
  },
  {
    id: 'ths_softbox_specular_tilt',
    number: 1316,
    name: 'Softbox Specular Sheen Two-Hand Tilt',
    descMy: 'Softbox အလင်းတန်းပေါ်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ဖြည်းညင်းစွာစောင်းပြပြီး တောက်ပမှုပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'gadget', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'ဖန်ပုလင်း၊ Metallic Gadget၊ လက်ဝတ်ရတနာနှင့် Glossy Product များ',
    bestForLabelEn: 'Glass Bottles, Metallic Tech, Jewelry & Glossy Finishes',
    buildPrompt: () =>
      `A precision commercial studio video where both hands gently tilt the exact product from the reference image beneath a large overhead softbox so silky white light reflections glide smoothly across its contours, preserving the exact product finish, colors, shape, and logos completely unchanged.`,
  },
  {
    id: 'ths_rim_light_silhouette_present',
    number: 1317,
    name: 'Dual Rim-Light Sculpted Two-Hand Hold',
    descMy: 'ဘေးနှစ်ဖက်မှ Rim Light အလင်းကွပ်ဖြင့် လက်နှစ်ဖက်က Product ကို ကိုင်ပြသသော Cinematic Studio ပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['gadget', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'Premium Gadget၊ ရေမွှေး၊ ဖန်ထည်နှင့် High-End Product များ',
    bestForLabelEn: 'Premium Tech, Fragrance & Sculptural Products',
    buildPrompt: () =>
      `A cinematic dark-grey studio shot lit by crisp dual rim lights where two steady hands hold and slowly rotate the exact product from the reference image, carving luminous highlights along every edge while keeping the exact product design, colors, materials, and logos completely unchanged.`,
  },
  {
    id: 'ths_sunbeam_stripe_two_hand_hold',
    number: 1318,
    name: 'Sunbeam Shadow-Line Two-Hand Hold',
    descMy: 'နေရောင်ခြည်အလင်းတန်းလိုင်းလှလှများထဲတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Editorial Studio ပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Aesthetic Brand Product များ',
    bestForLabelEn: 'Skincare, Perfume, Fashion & Editorial Brands',
    buildPrompt: () =>
      `An editorial studio clip bathed in crisp diagonal sunlight bands against a warm plaster wall where both hands gently raise and angle the exact product from the reference image into the golden beam, accentuating authentic texture while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ths_prism_refraction_studio_hold',
    number: 1319,
    name: 'Prism Rainbow Caustic Two-Hand Hold',
    descMy: 'သက်တန့်ရောင် Prism အလင်းပြန်လှလှလေးများကြားတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'ရေမွှေး၊ Serum၊ Jewelry နှင့် ဖန်ထည်/အလှကုန် Product များ',
    bestForLabelEn: 'Perfumes, Serums, Jewelry & Luminous Beauty Products',
    buildPrompt: () =>
      `A dreamy clean studio shot on a soft ivory background dusted with delicate optical prism rainbow highlights where both hands gracefully cradle and turn the exact product from the reference image in clear daylight while keeping the exact product shape, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'ths_golden_reflector_glow_hold',
    number: 1320,
    name: 'Warm Gold-Bounce Two-Hand Hold',
    descMy: 'ရွှေရောင်အလင်းပြန်နွေးနွေးအောက်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ဇိမ်ခံဆန်ဆန်ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Luxury Skincare၊ ရေမွှေး၊ Vitamin နှင့် Gold-Accent Product များ',
    bestForLabelEn: 'Luxury Beauty, Fragrance, Supplements & Warm-Toned Goods',
    buildPrompt: () =>
      `A warm prestige studio video bathed in soft golden bounce light against a champagne-beige wall where both hands gently hold and tilt the exact product from the reference image, giving its surfaces a refined luminous sheen while preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 1321-1330: Ergonomics, Scale Reference, Tactile Craft & Hand Styling
  {
    id: 'ths_scale_size_palm_reference',
    number: 1321,
    name: 'True-Size Two-Palm Scale Proof',
    descMy: 'Product ၏ အရွယ်အစားအမှန်ကို ဝယ်သူချက်ချင်းခန့်မှန်းနိုင်အောင် လက်ဖဝါးနှစ်ဖက်ပေါ်တင်ပြသသော Scale Demo',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရွယ်အစားတိကျစွာပြလိုသော Online Product အားလုံး',
    bestForLabelEn: 'All Online Products Where Real-World Size Matters',
    buildPrompt: () =>
      `A clear honest e-commerce scale demonstration against a clean light studio background where two open palms hold and frame the exact product from the reference image at chest height so viewers immediately grasp its true real-world size while preserving the exact product proportions, colors, and logos completely unchanged.`,
  },
  {
    id: 'ths_ergonomic_two_hand_grip_feel',
    number: 1322,
    name: 'Natural Ergonomic Two-Hand Grip',
    descMy: 'လက်နှစ်ဖက်ဖြင့် ကိုင်တွယ်ရလွယ်ကူသက်တောင့်သက်သာရှိပုံကို အနီးကပ်ကိုင်ပြသသော Ergonomic Studio Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Handheld Gadget၊ အိမ်သုံးကိရိယာ၊ ရေဘူးနှင့် ကိုင်တွယ်သုံးရသောပစ္စည်းများ',
    bestForLabelEn: 'Handheld Gadgets, Tools, Bottles & Daily Essentials',
    buildPrompt: () =>
      `A clean studio close-up demonstrating comfortable handling as both hands naturally grip, shift, and turn the exact product from the reference image in crisp diffused lighting to show balanced ergonomics and solid build quality while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_tactile_surface_thumb_glide',
    number: 1323,
    name: 'Macro Thumb-Glide Texture Proof',
    descMy: 'လက်နှစ်ဖက်ဖြင့် Product ကိုကိုင်ပြီး လက်မလေးဖြင့် အပေါ်ယံအသားနူးညံ့သေသပ်မှုကို ပွတ်ပြသသော Macro Demo',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Matte Finish၊ သားရေ၊ အထည်၊ Ceramic နှင့် အသားကောင်း Product များ',
    bestForLabelEn: 'Matte, Leather, Fabric, Ceramic & Textured Products',
    buildPrompt: () =>
      `An ultra-sharp studio macro video where two hands hold the exact product from the reference image steadily while both thumbs lightly glide across its surface finish under raking side light to reveal authentic fine grain and craftsmanship while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ths_edge_craftsmanship_macro_turn',
    number: 1324,
    name: 'Precision Edge & Finish Macro Turn',
    descMy: 'Product ၏ အနားသပ်၊ ချုပ်ရိုးနှင့် လက်ရာသေသပ်မှုကို လက်နှစ်ဖက်ဖြင့် အနီးကပ်စောင်းလှည့်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['fashion', 'gadget', 'home', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'အိတ်၊ ဖိနပ်၊ အဝတ်အစား၊ Gadget နှင့် လက်ရာအဓိက Product များ',
    bestForLabelEn: 'Bags, Footwear, Apparel, Gadgets & Precision Craft',
    buildPrompt: () =>
      `A crisp macro studio inspection shot where two steady hands slowly tilt and rotate the exact product from the reference image close to the lens, letting soft directional light reveal clean seams, edges, and surface build while preserving the exact product geometry, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_label_logo_centered_frame',
    number: 1325,
    name: 'Centered Brand Front Two-Hand Frame',
    descMy: 'Product ၏ ရှေ့မျက်နှာစာနှင့် Brand တံဆိပ်ကို လက်နှစ်ဖက်က ဘေးနှစ်ဖက်မှ သေသပ်စွာဘောင်ခတ်ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Brand တံဆိပ်နှင့် ရှေ့ဒီဇိုင်းထင်ရှားစေလိုသော Product အားလုံး',
    bestForLabelEn: 'All Branded Products Needing Clear Front-Label Focus',
    buildPrompt: () =>
      `A sharp commercial front-on studio shot where both hands gently hold the left and right edges of the exact product from the reference image without covering its center face, holding it proudly in soft balanced studio light while keeping the exact product design, colors, typography, and logos completely unchanged.`,
  },
  {
    id: 'ths_weight_balance_palm_poise',
    number: 1326,
    name: 'Subtle Weight & Poise Two-Hand Lift',
    descMy: 'လက်နှစ်ဖက်ဖြင့် Product ကို ဖြည်းညင်းစွာမြှောက်ချိန်ပြပြီး ခိုင်ခံ့တည်ငြိမ်သော အရည်အသွေးခံစားရစေသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['gadget', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'home_kitchen', 'skincare_beauty'],
    bestForLabelMy: 'ဖန်ပုလင်း၊ Metal Gadget၊ Ceramic နှင့် Quality ကောင်း Product များ',
    bestForLabelEn: 'Glass, Metal Tech, Ceramic & Solid-Build Products',
    buildPrompt: () =>
      `A poised studio showcase clip against a neutral matte backdrop where both hands gently lift and balance the exact product from the reference image with slow controlled motion, subtly conveying solid substantial build quality while keeping the exact product form, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'ths_gentle_pinch_texture_proof',
    number: 1327,
    name: 'Two-Hand Softness & Flex Material Proof',
    descMy: 'လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်၍ အသားနူးညံ့မှု သို့မဟုတ် ပျော့ပျောင်းမှုကို အသာအယာစမ်းပြသသော Studio Demo',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['fashion', 'beauty', 'home', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'အဝတ်အစား၊ အိတ်၊ Silicone၊ Cushion နှင့် နူးညံ့သော Product များ',
    bestForLabelEn: 'Apparel, Soft Goods, Cushions, Silicone & Pliable Products',
    buildPrompt: () =>
      `A tactile clean studio close-up where both hands hold the exact product from the reference image in bright diffused light and gently feel its authentic material softness and resilience without distorting its shape, preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_white_glove_museum_present',
    number: 1328,
    name: 'White-Glove Atelier Two-Hand Present',
    descMy: 'လက်အိတ်ဖြူစွပ်ထားသော လက်နှစ်ဖက်ဖြင့် Product ကို ပြတိုက်အဆင့် ဇိမ်ခံဆန်ဆန်ကိုင်ပြသသော Couture Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'High-Ticket Luxury၊ လက်ဝတ်ရတနာ၊ နာရီ၊ ရေမွှေးနှင့် Designer Product များ',
    bestForLabelEn: 'Luxury Watches, Jewelry, Designer Pieces & High-Ticket Goods',
    buildPrompt: () =>
      `A museum-grade luxury studio showcase against a warm alabaster backdrop where two white-gloved atelier hands carefully cradle and slowly turn the exact product from the reference image under soft gallery lighting while keeping the exact product craftsmanship, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'ths_manicured_editorial_beauty_hold',
    number: 1329,
    name: 'Editorial Manicured Two-Hand Hold',
    descMy: 'သပ်ရပ်လှပသော လက်နှစ်ဖက်ဖြင့် Product ကို Beauty Magazine စတိုင် နူးညံ့စွာကိုင်ပြသသော Studio Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'အလှကုန်၊ Skincare၊ ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် အမျိုးသမီးသုံး Product များ',
    bestForLabelEn: 'Skincare, Cosmetics, Fragrance & Women-Focused Products',
    buildPrompt: () =>
      `A glossy beauty-editorial studio video against a soft blush-ivory backdrop where two gracefully posed manicured hands gently frame and tilt the exact product from the reference image in luminous diffused key light while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_clean_masculine_hands_grip',
    number: 1330,
    name: 'Clean Menswear & Tech Two-Hand Hold',
    descMy: 'တည်ငြိမ်ခန့်ညားသော အမျိုးသားလက်နှစ်ဖက်ဖြင့် Product ကို Studio အလင်းအောက်တွင် ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'အမျိုးသားသုံး Gadget၊ နာရီ၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Grooming Product များ',
    bestForLabelEn: "Men's Tech, Grooming, Watches, Fragrance & Apparel",
    buildPrompt: () =>
      `A sharp modern studio presentation against a matte graphite backdrop where two clean masculine hands confidently hold and subtly rotate the exact product from the reference image in crisp directional studio lighting while preserving the exact product geometry, colors, texture, and logos completely unchanged.`,
  },

  // 1331-1340: Aesthetic Studio Backdrops, Props-Free Framing & Camera Motion
  {
    id: 'ths_soft_pastel_backdrop_hold',
    number: 1331,
    name: 'Soft Pastel Studio Two-Hand Hold',
    descMy: 'Pastel အရောင်နုစတူဒီယိုနောက်ခံတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ချစ်စရာကောင်းအောင် ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'fashion', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'ကိုရီးယားစတိုင် အလှကုန်၊ ချစ်စရာ Gadget၊ ဖက်ရှင်နှင့် Gift Product များ',
    bestForLabelEn: 'K-Beauty, Cute Accessories, Pastel Goods & Gifts',
    buildPrompt: () =>
      `A bright cheerful pastel-studio showcase against a smooth soft-sage and cream backdrop where both hands gently hold and present the exact product from the reference image with airy softbox lighting while keeping the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_terrazzo_surface_overhead_hold',
    number: 1332,
    name: 'Terrazzo Surface Two-Hand Display',
    descMy: 'Terrazzo ကျောက်ပြားနောက်ခံပေါ်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ခေတ်မီစွာကိုင်ပြသသော Overhead Studio ပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'home', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Skincare၊ အိမ်သုံး၊ ကျန်းမာရေးနှင့် Modern Lifestyle Product များ',
    bestForLabelEn: 'Skincare, Homeware, Wellness & Modern Lifestyle Goods',
    buildPrompt: () =>
      `A crisp top-down studio shot positioned over a clean pale terrazzo stone surface where two hands hold and subtly tilt the exact product from the reference image in bright diffused daylight while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_concrete_minimal_brutalist_hold',
    number: 1333,
    name: 'Raw Concrete Minimal Two-Hand Hold',
    descMy: 'Concrete မီးခိုးရောင် Minimalist နောက်ခံတွင် လက်နှစ်ဖက်ဖြင့် Product ကို Cool ဆန်ဆန်ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['gadget', 'fashion', 'home', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Streetwear၊ Minimalist Tech၊ ရေမွှေးနှင့် Industrial Design Product များ',
    bestForLabelEn: 'Streetwear, Minimalist Tech, Fragrance & Modern Design',
    buildPrompt: () =>
      `An architectural brutalist-minimal studio video against smooth raw light-grey concrete where both hands hold the exact product from the reference image with crisp stillness and a slow slight turn in sculptural side light while keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'ths_silk_drape_backdrop_cradle',
    number: 1334,
    name: 'Flowing Silk Backdrop Two-Hand Cradle',
    descMy: 'ပိုးသားလှိုင်းလေးများခင်းထားသော နောက်ခံရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို နူးညံ့စွာကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'ရေမွှေး၊ Serum၊ ပိုးထည်၊ လက်ဝတ်ရတနာနှင့် Premium Beauty များ',
    bestForLabelEn: 'Perfumes, Serums, Silk Apparel & Luxury Beauty',
    buildPrompt: () =>
      `A luminous studio close-up against softly rippling champagne silk drapery out of focus behind where both hands delicately cradle and present the exact product from the reference image in warm glowing key light while keeping the exact product design, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'ths_spotlight_beam_center_present',
    number: 1335,
    name: 'Center Spotlight Two-Hand Hero Hold',
    descMy: 'စတူဒီယိုအလယ်မှ Spotlight အလင်းစက်ဝိုင်းထဲသို့ လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်တင်ပြသသော Dramatic Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hero Launch နှင့် အာရုံစိုက်မှုအပြည့်ရလိုသော Product အားလုံး',
    bestForLabelEn: 'Hero Product Launches & High-Focus Ads',
    buildPrompt: () =>
      `A focused commercial studio shot where a soft circular spotlight illuminates the center of a matte warm-taupe backdrop as two hands raise the exact product from the reference image smoothly into the beam and hold it steady while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_shallow_dof_macro_push_in',
    number: 1336,
    name: 'Shallow-DOF Camera Push Two-Hand Hold',
    descMy: 'နောက်ခံဝါးဝါး Bokeh ဖြင့် လက်နှစ်ဖက်ကိုင်ထားသော Product ဆီသို့ ကင်မရာဖြည်းညင်းစွာတိုးရိုက်သည့် Cinema ပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Cinematic Ad နှင့် Premium Look လိုအပ်သော Product အားလုံး',
    bestForLabelEn: 'All Products Needing Cinematic Shallow Depth of Field',
    buildPrompt: () =>
      `A cinematic 85mm shallow-depth-of-field studio shot slowly pushing toward two hands calmly holding the exact product from the reference image in front of a softly blurred luminous studio backdrop, locking tack-sharp focus on the product while keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ths_slow_motion_hand_elevation',
    number: 1337,
    name: 'Slow-Motion Graceful Two-Hand Lift',
    descMy: 'အောက်ဘက်မှနေ၍ လက်နှစ်ဖက်ဖြင့် Product ကို Slow-Motion ဖြည်းညင်းစွာမြှောက်တင်ပြသသော Hero Reveal',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Commercial Ad နှင့် Premium Intro လိုအပ်သော Product အားလုံး',
    bestForLabelEn: 'Commercial Intros & Premium Hero Product Videos',
    buildPrompt: () =>
      `A silky slow-motion commercial studio shot against a clean pale stone backdrop where both hands smoothly elevate the exact product from the reference image from the lower edge up into center frame, pausing gracefully in soft studio light while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ths_symmetrical_fingertip_pinch',
    number: 1338,
    name: 'Symmetrical Fingertip Precision Hold',
    descMy: 'လက်နှစ်ဖက်၏ လက်ချောင်းထိပ်လေးများဖြင့် Product ကို ဘေးနှစ်ဖက်မှ ပေါ့ပါးသေသပ်စွာညှပ်ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'gadget', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'သေးငယ်သပ်ရပ်သော အလှကုန်၊ Earbuds၊ Jewelry နှင့် Compact Product များ',
    bestForLabelEn: 'Compact Cosmetics, Earbuds, Jewelry & Small Accessories',
    buildPrompt: () =>
      `A minimalist editorial studio close-up against a clean warm-white wall where the fingertips of both hands delicately hold the outer sides of the exact product from the reference image in balanced symmetry so the entire front remains unobstructed while preserving the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'ths_cupped_palms_hero_offer',
    number: 1339,
    name: 'Cupped Palms Gentle Offering Hold',
    descMy: 'လက်ခုပ်နှစ်ဖက်ပေါ်တွင် Product ကို တန်ဖိုးထားမြတ်နိုးသလို ညင်သာစွာတင်ပြသသော Studio Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry', 'pet_care'],
    bestForLabelMy: 'Skincare၊ ကျန်းမာရေး၊ ဖယောင်းတိုင်၊ ရေမွှေးနှင့် Care Product များ',
    bestForLabelEn: 'Skincare, Wellness, Candles, Fragrance & Care Products',
    buildPrompt: () =>
      `A serene studio close-up where two gently cupped hands cradle the exact product from the reference image upward like a cherished treasure against a softly lit cream backdrop, subtly turning wrists in warm diffused light while keeping the exact product form, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_diagonal_tilt_light_sweep',
    number: 1340,
    name: 'Diagonal Wrist Tilt Light Sweep',
    descMy: 'လက်နှစ်ဖက်ဖြင့် Product ကို စောင်းတင်လှည့်ပြပြီး မျက်နှာပြင်ပေါ်အလင်းပြေးသွားပုံပြသသော Studio Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Screen/Glass ပါသော Gadget၊ ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် Finish လှ Product များ',
    bestForLabelEn: 'Glass/Metallic Tech, Fragrance, Jewelry & Sleek Finishes',
    buildPrompt: () =>
      `A sleek studio product clip where both hands hold the exact product from the reference image at a subtle dynamic diagonal and tilt it gently across a soft studio strip light so a crisp glossy sheen sweeps cleanly across the surface while preserving the exact product design, colors, and logos unchanged.`,
  },

  // 1341-1350: Signature Editorial Studio & Master Two-Hand Commercial Finales
  {
    id: 'ths_double_hand_steadicam_orbit',
    number: 1341,
    name: 'Half-Orbit Camera Around Two Hands',
    descMy: 'လက်နှစ်ဖက်ဖြင့် Product ကို ငြိမ်ငြိမ်ကိုင်ထားစဉ် ကင်မရာက ဘေးမှပတ်၍ ချောမွေ့စွာရိုက်ကူးသော Orbit Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: '3D အမြင်ပေါ်လွင်စေလိုသော Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'All Products Needing Smooth 3D Dimensional Views',
    buildPrompt: () =>
      `A smooth motorized studio orbit shot gliding 90 degrees around two steady hands holding the exact product from the reference image against a seamless neutral backdrop, revealing dimensional depth and true proportions while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_clean_arch_niche_studio_hold',
    number: 1342,
    name: 'Plaster Arch Niche Two-Hand Present',
    descMy: 'မုခ်ခုံးပုံစံ Plaster နံရံအလှရှေ့တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသော Boutique Studio ပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ အိမ်အလှဆင်နှင့် Boutique Brand များ',
    bestForLabelEn: 'Skincare, Fragrance, Home Decor & Boutique Brands',
    buildPrompt: () =>
      `An elevated Mediterranean-studio showcase framed in front of a softly lit matte plaster arch niche where both hands hold and subtly angle the exact product from the reference image in warm sculptural daylight while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_warm_sand_plaster_backdrop_hold',
    number: 1343,
    name: 'Warm Sand Textured Wall Two-Hand Hold',
    descMy: 'သဲရောင် Textured Plaster နံရံနောက်ခံတွင် လက်နှစ်ဖက်ဖြင့် Product ကို အနုပညာဆန်ဆန်ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Earth-Tone ဖက်ရှင်၊ Organic Skincare နှင့် Minimalist Product များ',
    bestForLabelEn: 'Earth-Tone Apparel, Organic Beauty & Minimalist Goods',
    buildPrompt: () =>
      `An organic artisan studio video set before a warm sand-toned limewash wall where two hands hold and gently turn the exact product from the reference image in soft diffused afternoon-style key light while keeping the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_chrome_reflection_desk_hold',
    number: 1344,
    name: 'Mirrored Studio Surface Two-Hand Hold',
    descMy: 'မှန်မျက်နှာပြင်စားပွဲအထက်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်မြှောက်ပြီး အရိပ်ပြန်အလှနှင့်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'gadget', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'ရေမွှေး၊ Cosmetic၊ Tech Gadget နှင့် Modern Luxury Product များ',
    bestForLabelEn: 'Fragrance, Cosmetics, Tech & Modern Luxury Products',
    buildPrompt: () =>
      `A sleek studio product clip filmed just above a clean mirrored tabletop where two hands hold the exact product from the reference image calmly above its crisp soft reflection, tilting slightly in balanced studio lighting while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ths_water_caustic_light_studio_hold',
    number: 1345,
    name: 'Water-Ripple Light Two-Hand Hold',
    descMy: 'ရေလှိုင်းအလင်းပြန်လေးများ ဖြတ်ပြေးနေသော Studio နောက်ခံတွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Hydrating Skincare၊ Sunscreen၊ ရေမွှေးနှင့် လန်းဆန်းသော Product များ',
    bestForLabelEn: 'Hydrating Skincare, Sunscreen, Fragrance & Fresh Goods',
    buildPrompt: () =>
      `A refreshing studio showcase against a bright alabaster wall shimmering with gentle sunlit water-caustic ripples where both hands hold and turn the exact product from the reference image smoothly while keeping the exact product design, colors, finish, and logos completely unchanged.`,
  },
  {
    id: 'ths_crisp_catalog_hero_turn',
    number: 1346,
    name: 'E-Commerce Catalog Precision Two-Hand Turn',
    descMy: 'အရောင်အမှန်အတိုင်း Daylight 5600K Studio အလင်းအောက်တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ဘယ်ညာလှည့်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရောင်အမှန်နှင့် Detail ရှင်းရှင်းလင်းလင်းပြလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products Requiring True-Color Commercial Accuracy',
    buildPrompt: () =>
      `A color-accurate 5600K daylight studio video against a crisp light-neutral sweep where both hands hold the exact product from the reference image and execute a slow controlled left-center-right turn with zero color cast while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_soft_fog_rim_editorial_hold',
    number: 1347,
    name: 'Soft Haze Backlit Studio Two-Hand Hold',
    descMy: 'နောက်ဘက်မှ အလင်းမြူနုနုဖြာထွက်နေသော Studio တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ခမ်းနားစွာကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Hero Campaign၊ ရေမွှေး၊ Gadget နှင့် Statement Product များ',
    bestForLabelEn: 'Hero Campaigns, Fragrance, Tech & Statement Products',
    buildPrompt: () =>
      `An atmospheric luxury studio shot backlit through subtle soft haze against a deep warm-grey backdrop where both hands present the exact product from the reference image forward into crisp front fill light while preserving the exact product shape, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'ths_split_warm_cool_light_hold',
    number: 1348,
    name: 'Dual-Tone Warm & Cool Two-Hand Studio',
    descMy: 'တစ်ဖက်မှအလင်းနွေးနှင့် တစ်ဖက်မှအလင်းအေးပေါင်းစပ်ထားသော Studio တွင် လက်နှစ်ဖက်ဖြင့် Product ကို ကိုင်ပြသသောပုံစံ',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ['gadget', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'Tech Gadget၊ Gaming/Audio၊ ရေမွှေးနှင့် ခေတ်မီ Product များ',
    bestForLabelEn: 'Tech Gadgets, Audio Gear, Fragrance & Modern Products',
    buildPrompt: () =>
      `A stylized commercial studio close-up combining subtle warm amber key light on one side and crisp cool ice-blue rim light on the opposite edge as both hands steadily hold and angle the exact product from the reference image while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ths_luxury_jeweler_inspection_hold',
    number: 1349,
    name: 'Master Craftsman Two-Hand Inspection',
    descMy: 'လက်မှုပညာရှင်ကဲ့သို့ လက်နှစ်ဖက်ဖြင့် Product ကို ဂရုတစိုက်ကိုင်တွယ်စစ်ဆေးပြသသော High-Trust Studio Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'လက်ရာသေသပ်မှုနှင့် Quality အသားပေး Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Craftsmanship-Driven & Premium Quality Products',
    buildPrompt: () =>
      `A refined macro craftsmanship video in soft overhead studio light where two composed hands cradle the exact product from the reference image, tilting it smoothly to highlight meticulous finish, alignment, and authentic build quality while preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'ths_studio_master_two_hand_finale',
    number: 1350,
    name: 'Studio Master Two-Hand Hero Showcase',
    descMy: 'လက်နှစ်ဖက်ဖြင့် ကိုင်မြှောက်ခြင်း၊ လှည့်ပြခြင်းနှင့် အနီးကပ်တင်ပြခြင်းတို့ ပြီးပြည့်စုံသော Hero Studio Showcase',
    styleCategory: 'two_hand_studio_showcase',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Commercial Ad နှင့် Product Hero Showcase အားလုံး',
    bestForLabelEn: 'All Hero Commercial Ads & Flagship Product Showcases',
    buildPrompt: () =>
      `A flagship commercial studio showcase in luminous softbox lighting against a warm alabaster cyclorama where two clean hands smoothly lift, gently turn, and hold the exact product from the reference image in razor-sharp center focus while preserving the exact product design, colors, texture, and logos completely unchanged.`,
  },
];
