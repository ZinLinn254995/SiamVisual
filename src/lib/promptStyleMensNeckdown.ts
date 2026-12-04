import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type MensNeckdownPromptStyleId =
  | 'mnd_mirror_360_turn'
  | 'mnd_bright_studio_fit'
  | 'mnd_minimal_grey_cyclorama'
  | 'mnd_front_side_pivot'
  | 'mnd_collar_shoulder_smooth'
  | 'mnd_sleeve_cuff_rollup'
  | 'mnd_hem_waist_tuck_check'
  | 'mnd_hands_in_pockets_stand'
  | 'mnd_back_seam_turn_check'
  | 'mnd_vertical_tilt_neck_to_hem'
  | 'mnd_button_down_collar_adjust'
  | 'mnd_polo_placket_detail'
  | 'mnd_blazer_lapel_straighten'
  | 'mnd_watch_cuff_sleeve_peek'
  | 'mnd_office_window_daylight'
  | 'mnd_minimal_desk_lean'
  | 'mnd_suit_jacket_button_fasten'
  | 'mnd_linen_shirt_breeze_sway'
  | 'mnd_tailored_trouser_stride'
  | 'mnd_espresso_bar_smart_casual'
  | 'mnd_oversized_tee_drop_shoulder'
  | 'mnd_heavyweight_hoodie_adjust'
  | 'mnd_bomber_jacket_zip_up'
  | 'mnd_denim_jacket_pocket_slide'
  | 'mnd_urban_sidewalk_walk'
  | 'mnd_cargo_pants_step_track'
  | 'mnd_graphic_tee_chest_push'
  | 'mnd_layered_overshirt_sway'
  | 'mnd_crossbody_strap_drape'
  | 'mnd_concrete_loft_street_pose'
  | 'mnd_gym_compression_fit_check'
  | 'mnd_athletic_tee_stretch_move'
  | 'mnd_tracksuit_jacket_zip'
  | 'mnd_golf_polo_posture_turn'
  | 'mnd_knit_sweater_texture_brush'
  | 'mnd_fleece_pullover_arm_fold'
  | 'mnd_windbreaker_collar_zip'
  | 'mnd_puffer_jacket_warm_hug'
  | 'mnd_home_loungewear_mug_hold'
  | 'mnd_resort_linen_patio_walk'
  | 'mnd_fabric_stretch_recovery'
  | 'mnd_breathable_breeze_ripple'
  | 'mnd_snap_transition_tryon'
  | 'mnd_sunbeam_weave_sweep'
  | 'mnd_side_profile_silhouette'
  | 'mnd_sit_to_stand_fit_test'
  | 'mnd_backpack_strap_shoulder_fit'
  | 'mnd_golden_hour_balcony_lean'
  | 'mnd_fitting_room_curtain_step'
  | 'mnd_mens_lookbook_master_orbit';

export interface MensNeckdownReadyMadePromptStyle {
  id: MensNeckdownPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'mens_neckdown_tryon';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const MENS_NECKDOWN_READY_MADE_PROMPT_STYLES: MensNeckdownReadyMadePromptStyle[] = [
  // 1101-1110: Mirror, Studio & Clean E-Commerce Fit Checks
  {
    id: 'mnd_mirror_360_turn',
    number: 1101,
    name: "Men's Mirror Neck-Down Turn",
    descMy: 'အမျိုးသားမော်ဒယ်က လည်ပင်းအောက်ပိုင်းသာပြပြီး မှန်ရှေ့တွင် အဝတ်အစား Fit ကို ဘေးစောင်းလှည့်ပြသသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် T-Shirt၊ ရှပ်အင်္ကျီ၊ ဂျာကင်နှင့် ဘောင်းဘီအားလုံး',
    bestForLabelEn: "All Men's Tops, Shirts, Jackets & Pants",
    buildPrompt: () =>
      `A clean faceless neck-down try-on video cropped strictly below the chin showing a male model wearing the exact product from the reference image in front of a bright studio mirror, turning smoothly left and right to showcase the realistic fit and drape while keeping the exact garment design, fabric texture, colors, stitching, and logos completely unchanged.`,
  },
  {
    id: 'mnd_bright_studio_fit',
    number: 1102,
    name: "Men's Clean White Studio Fit",
    descMy: 'အဖြူရောင်စတူဒီယိုနောက်ခံတွင် အမျိုးသားဝတ် အင်္ကျီ/ဝတ်စုံကို လည်ပင်းအောက်ပိုင်း Neck-Down ရှင်းရှင်းလင်းလင်းပြသသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် E-Commerce Catalog အဝတ်အစားအားလုံး',
    bestForLabelEn: "Men's E-Commerce Apparel & Basics",
    buildPrompt: () =>
      `A crisp e-commerce faceless neck-down try-on shot framed strictly from the collarbone to the lower hem of a male model wearing the exact product from the reference image against a bright seamless white studio backdrop with soft even lighting, gently shifting posture to highlight natural fabric fall while preserving the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_minimal_grey_cyclorama',
    number: 1103,
    name: "Men's Soft Grey Lookbook Stand",
    descMy: 'မီးခိုးနုရောင်စတူဒီယိုတွင် အမျိုးသားဝတ်စုံကို မျက်နှာမပါဘဲ Neck-Down ပုံစံဖြင့် ခန့်ညားစွာပြသခြင်း',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် ရှပ်၊ Polo၊ Knitwear နှင့် Minimalist ဖက်ရှင်',
    bestForLabelEn: "Men's Minimalist Tops, Polos & Knitwear",
    buildPrompt: () =>
      `A refined neck-down try-on shot with no face visible featuring a male model standing calmly in front of a soft matte warm-grey studio wall wearing the exact product from the reference image, making subtle shoulder and torso shifts in diffused key light while keeping the exact garment silhouette, colors, texture, and logos completely unchanged.`,
  },
  {
    id: 'mnd_front_side_pivot',
    number: 1104,
    name: "Men's Front-to-Side Fit Pivot",
    descMy: 'အမျိုးသားဝတ် အဝတ်အစား၏ အရှေ့ဘက်နှင့် ဘေးတိုက် Fit ကို Neck-Down ဖြင့် ချောမွေ့စွာလှည့်ပြသသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် ရှပ်၊ T-Shirt၊ Hoodie နှင့် ဘောင်းဘီ',
    bestForLabelEn: "Men's Shirts, Tees, Hoodies & Trousers",
    buildPrompt: () =>
      `A smooth faceless neck-down fit-check video framed from the neck down showing a male model wearing the exact product from the reference image, pivoting gracefully from a straight front view to a 45-degree side angle in natural daylight so viewers see chest, waist, and sleeve fit clearly while preserving the exact garment details, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_collar_shoulder_smooth',
    number: 1105,
    name: "Men's Collar & Shoulder Adjust",
    descMy: 'အမျိုးသားမော်ဒယ်က လည်ပင်းကော်လာနှင့် ပခုံးသားကို လက်ဖြင့်သပ်ရပ်စွာညှိပြသော Neck-Down Close-Up ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် ရှပ်အင်္ကျီ၊ Polo၊ ဂျာကင်နှင့် ကော်လာပါအင်္ကျီ',
    bestForLabelEn: "Men's Collared Shirts, Polos & Jackets",
    buildPrompt: () =>
      `A crisp neck-down close-up try-on shot cropped below the chin showing a male model wearing the exact product from the reference image while naturally adjusting the neckline and smoothing the shoulder seams with both hands in soft studio daylight, faithfully preserving the exact garment design, stitching, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_sleeve_cuff_rollup',
    number: 1106,
    name: "Men's Sleeve Cuff Roll-Up",
    descMy: 'အမျိုးသားဝတ် လက်ရှည်အင်္ကျီလက်မောင်းကို စတိုင်ကျကျ ခေါက်တင်ပြသော Neck-Down Try-On ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် လက်ရှည်ရှပ်၊ Overshirt နှင့် Denim ဂျာကင်',
    bestForLabelEn: "Men's Long-Sleeve Shirts & Overshirts",
    buildPrompt: () =>
      `A stylish faceless neck-down try-on shot cropped strictly below the neck showing a male model wearing the exact product from the reference image while neatly rolling up one forearm sleeve cuff in warm natural window light, showcasing fabric weight and crisp tailoring while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_hem_waist_tuck_check',
    number: 1107,
    name: "Men's Hem & Waist Tuck Demo",
    descMy: 'အင်္ကျီအောက်နားကို အပြင်ချဝတ်ပုံနှင့် ခါးထဲထည့်ဝတ်ပုံ Fit ကိုပြသသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် T-Shirt၊ Polo၊ ရှပ်နှင့် Chino ဘောင်းဘီ',
    bestForLabelEn: "Men's Tees, Polos, Shirts & Chinos",
    buildPrompt: () =>
      `A practical faceless neck-down try-on shot framed from chest to mid-thigh showing a male model wearing the exact product from the reference image, gently lifting and letting the bottom hem fall smoothly over the waistband to demonstrate true garment length and clean fit while preserving the exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_hands_in_pockets_stand',
    number: 1108,
    name: "Men's Relaxed Pocket Stance",
    descMy: 'ဘောင်းဘီအိတ်ကပ်ထဲ လက်ထည့်ပြီး သက်တောင့်သက်သာရပ်ပြသော အမျိုးသား Neck-Down Try-On ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် နေ့စဉ်သုံးအင်္ကျီ၊ ဂျာကင်နှင့် ဘောင်းဘီများ',
    bestForLabelEn: "Men's Everyday Tops, Jackets & Pants",
    buildPrompt: () =>
      `An effortless neck-down try-on shot cropped strictly below the chin showing a male model wearing the exact product from the reference image, sliding both hands casually into trouser pockets and shifting weight slightly in clean soft daylight to show authentic relaxed fit while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_back_seam_turn_check',
    number: 1109,
    name: "Men's Back-View Shoulder Turn",
    descMy: 'အဝတ်အစား၏ နောက်ကျောဘက် ပခုံးချုပ်ရိုးနှင့် Back Print/Fit ကို လှည့်ပြသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Back Print T-Shirt၊ Hoodie၊ ဂျာကင်နှင့် အမျိုးသားဝတ်စုံ',
    bestForLabelEn: "Men's Back-Print Tees, Hoodies & Jackets",
    buildPrompt: () =>
      `A clean faceless neck-down try-on video framed from the base of the neck downward showing a male model wearing the exact product from the reference image, smoothly turning from three-quarter front to full back view under bright studio lighting to showcase shoulder structure and back fit while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_vertical_tilt_neck_to_hem',
    number: 1110,
    name: "Men's Slow Neck-to-Hem Tilt",
    descMy: 'လည်ပင်းကော်လာမှ အောက်နားအထိ ကင်မရာဖြည်းဖြည်းဆင်းရိုက်ပြသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် ရှပ်၊ ကုတ်အင်္ကျီ၊ Co-ord Set နှင့် ဘောင်းဘီရှည်',
    bestForLabelEn: "Men's Full-Length Tops, Sets & Pants",
    buildPrompt: () =>
      `A slow vertical camera tilt starting strictly below the chin and gliding smoothly downward to the lower hem of a male model wearing the exact product from the reference image in crisp studio daylight, highlighting every seam, button, and fabric weave with zero face shown while preserving the exact garment design, colors, and logos completely unchanged.`,
  },

  // 1111-1120: Shirts, Polos, Blazers & Smart-Office Try-On
  {
    id: 'mnd_button_down_collar_adjust',
    number: 1111,
    name: "Men's Oxford Button-Down Fit",
    descMy: 'အမျိုးသားဝတ် Oxford ရှပ်အင်္ကျီကြယ်သီးနှင့် ကော်လာကို ညှိပြသော Neck-Down Try-On ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Oxford ရှပ်၊ ရုံးဝတ်ရှပ်နှင့် Dress Shirt',
    bestForLabelEn: "Men's Oxford & Dress Shirts",
    buildPrompt: () =>
      `A sharp faceless neck-down try-on shot cropped cleanly below the jawline showing a male model wearing the exact product from the reference image, fastening the upper button and smoothing the crisp front placket in bright modern apartment light while preserving the exact shirt cut, fabric weave, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_polo_placket_detail',
    number: 1112,
    name: "Men's Smart Polo Neck-Down",
    descMy: 'အမျိုးသားဝတ် Polo အင်္ကျီ၏ ကော်လာနှင့် ရင်ဘတ်အသားအရည်အသွေးကိုပြသသော Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Polo ရှပ်၊ Knit Polo နှင့် Smart-Casual',
    bestForLabelEn: "Men's Pique & Knit Polo Shirts",
    buildPrompt: () =>
      `A clean neck-down try-on video with no face in frame featuring a male model wearing the exact product from the reference image in soft sunlit studio lighting, lightly straightening the collar edge and turning slightly to reveal the athletic chest and sleeve fit while keeping the exact garment texture, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_blazer_lapel_straighten',
    number: 1113,
    name: "Men's Tailored Blazer Lapel",
    descMy: 'အမျိုးသားဝတ် Blazer/Suit အင်္ကျီကော်လာကို လက်ဖြင့်သပ်ရပ်စွာညှိပြသော Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Blazer၊ Suit ဂျာကင်နှင့် Formal ဝတ်စုံ',
    bestForLabelEn: "Men's Blazers, Suits & Tailored Jackets",
    buildPrompt: () =>
      `An editorial faceless neck-down try-on shot cropped strictly below the neck showing a male model wearing the exact product from the reference image, pulling gently down on both jacket lapels to display razor-sharp tailoring and structured shoulders in soft architectural light while preserving the exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_watch_cuff_sleeve_peek',
    number: 1114,
    name: "Men's Watch-Cuff Wrist Adjust",
    descMy: 'လက်ကောက်ဝတ်နာရီနှင့် အင်္ကျီလက်အဖျားကို ညှိပြသော Gentleman Neck-Down Try-On ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် ရှပ်လက်ရှည်၊ Suit နှင့် Knitwear',
    bestForLabelEn: "Men's Dress Shirts, Blazers & Sweaters",
    buildPrompt: () =>
      `A refined neck-down close-up shot with face cropped out showing a male model wearing the exact product from the reference image, adjusting his wrist cuff beside a minimalist steel wristwatch in warm natural light to highlight refined sleeve length and fabric craftsmanship while preserving the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_office_window_daylight',
    number: 1115,
    name: "Men's Office Window Fit Check",
    descMy: 'ရုံးခန်းပြတင်းပေါက်အလင်းရောင်တွင် အမျိုးသားရုံးဝတ်စုံကို Neck-Down ရိုက်ပြသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် ရုံးဝတ်ရှပ်၊ စတိုင်ဘောင်းဘီနှင့် Blazer',
    bestForLabelEn: "Men's Workwear Shirts, Slacks & Blazers",
    buildPrompt: () =>
      `A bright modern office faceless neck-down try-on clip framed from neck to hip showing a male model wearing the exact product from the reference image beside a sunlit glass window, turning gently with natural executive posture so the crisp drape shines clearly while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_minimal_desk_lean',
    number: 1116,
    name: "Men's Creative Desk Lean Fit",
    descMy: 'စားပွဲဘေးတွင် သက်တောင့်သက်သာမှီရပ်ပြီး အမျိုးသားဝတ်စုံ Fit ကိုပြသသော Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Smart-Casual ရှပ်၊ Cardigan၊ Sweater နှင့် Chino ဘောင်းဘီ',
    bestForLabelEn: "Men's Smart-Casual Shirts, Knits & Chinos",
    buildPrompt: () =>
      `A natural lifestyle faceless neck-down try-on shot cropped below the chin showing a male model wearing the exact product from the reference image leaning casually against a clean oak studio table, shifting posture effortlessly to show everyday comfort while preserving the exact garment design, fabric texture, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_suit_jacket_button_fasten',
    number: 1117,
    name: "Men's Jacket Button Fasten",
    descMy: 'အပေါ်ထပ်ဂျာကင်/ကုတ်ကြယ်သီးတပ်ပြပြီး ခါးအချိုးကျမှုကိုပြသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် ကုတ်အင်္ကျီ၊ Blazer၊ Shacket နှင့် Jacket',
    bestForLabelEn: "Men's Coats, Blazers, Shackets & Jackets",
    buildPrompt: () =>
      `A smooth slow-motion faceless neck-down try-on shot framed strictly from neck to thigh showing a male model wearing the exact product from the reference image while cleanly fastening the center front button and smoothing the torso drape in crisp daylight, keeping the exact garment cut, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_linen_shirt_breeze_sway',
    number: 1118,
    name: "Men's Linen Breeze Drape",
    descMy: 'လေနုအေးတိုက်ခတ်မှုအောက် အမျိုးသားဝတ် Linen ရှပ်အသားပေါ့ပါးမှုကိုပြသော Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Linen ရှပ်၊ နွေရာသီအင်္ကျီနှင့် ပေါ့ပါးအထည်များ',
    bestForLabelEn: "Men's Linen Shirts & Breathable Summer Tops",
    buildPrompt: () =>
      `A breezy sunlit faceless neck-down try-on video cropped below the chin showing a male model wearing the exact product from the reference image standing on a warm neutral terrace as a gentle breeze ripples the lightweight fabric naturally, preserving the exact garment weave, fit, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_tailored_trouser_stride',
    number: 1119,
    name: "Men's Waist-Down Trouser Walk",
    descMy: 'ခါးမှခြေကျင်းဝတ်အထိ အမျိုးသားဝတ် ဘောင်းဘီအကျအနကို လမ်းလျှောက်ပြသော Neck-Down/Waist-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် ဂျင်းဘောင်းဘီ၊ စတိုင်ဘောင်းဘီ၊ Chino နှင့် Cargo',
    bestForLabelEn: "Men's Trousers, Chinos, Jeans & Slacks",
    buildPrompt: () =>
      `A crisp faceless try-on tracking shot framed from the lower chest down to the ankles showing a male model wearing the exact product from the reference image walking steadily across a sunlit minimalist studio floor to showcase clean leg drape, crease movement, and true fit while preserving the exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_espresso_bar_smart_casual',
    number: 1120,
    name: "Men's Cafe Counter Smart Fit",
    descMy: 'ကော်ဖီဆိုင်ကောင်တာတွင် အမျိုးသားဝတ် Smart-Casual ကို Neck-Down သဘာဝကျကျပြသသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Polo၊ ရှပ်၊ Knit Tee နှင့် Weekend ဖက်ရှင်',
    bestForLabelEn: "Men's Weekend Smart-Casual Apparel",
    buildPrompt: () =>
      `A warm lifestyle faceless neck-down try-on shot cropped cleanly below the chin showing a male model wearing the exact product from the reference image holding an iced coffee cup beside a minimalist cafe window in soft morning sunlight, turning slightly to highlight effortless everyday drape while preserving the exact garment design, colors, and logos unchanged.`,
  },

  // 1121-1130: Streetwear, Tees, Hoodies & Denim Try-On
  {
    id: 'mnd_oversized_tee_drop_shoulder',
    number: 1121,
    name: "Men's Oversized Tee Drop-Fit",
    descMy: 'အမျိုးသားဝတ် Oversized T-Shirt ၏ ပခုံးအကျနှင့် Boxy Fit ကိုပြသသော Neck-Down Try-On ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Oversized T-Shirt၊ Heavyweight Cotton Tee',
    bestForLabelEn: "Men's Oversized & Heavyweight Tees",
    buildPrompt: () =>
      `A trendy faceless neck-down try-on clip cropped below the neck showing a male model wearing the exact product from the reference image against a bright minimalist concrete backdrop, shifting his shoulders gently to demonstrate the relaxed boxy drape and crisp neckline rib while keeping the exact design, prints, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_heavyweight_hoodie_adjust',
    number: 1122,
    name: "Men's Hoodie Drawstring Adjust",
    descMy: 'အမျိုးသားဝတ် Hoodie ၏ အသားထူထဲမှုနှင့် ကြိုး/အိတ်ကပ် Fit ကိုပြသော Neck-Down Try-On ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Hoodie၊ Sweatshirt နှင့် Pullover များ',
    bestForLabelEn: "Men's Hoodies, Crewnecks & Sweatshirts",
    buildPrompt: () =>
      `A cozy streetwear faceless neck-down try-on video cropped strictly below the chin showing a male model wearing the exact product from the reference image, neatly adjusting the neckline cords and tucking hands into the front pocket in crisp daylight to highlight heavyweight fleece structure while keeping the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_bomber_jacket_zip_up',
    number: 1123,
    name: "Men's Jacket Smooth Zip-Up",
    descMy: 'အမျိုးသားဝတ် ဂျာကင်ဇစ်ကို ဆွဲတင်ပြီး အကျအန Fit ကိုပြသသော Neck-Down Try-On ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Bomber Jacket၊ Zip Hoodie နှင့် Varsity ဂျာကင်',
    bestForLabelEn: "Men's Bomber, Varsity & Zip Jackets",
    buildPrompt: () =>
      `A crisp faceless neck-down try-on close-up cropped below the jawline showing a male model wearing the exact product from the reference image smoothly zipping up the front closure and turning slightly to display the structured sleeve and torso fit in bright studio light, preserving the exact garment design, hardware, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_denim_jacket_pocket_slide',
    number: 1124,
    name: "Men's Denim Layer Neck-Down",
    descMy: 'အမျိုးသားဝတ် ဂျင်းဂျာကင်၏ ချုပ်ရိုးနှင့် Rugged Fit ကို Neck-Down ဖြင့်ပြသသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Denim ဂျာကင်၊ Workwear နှင့် ဂျင်းအထည်များ',
    bestForLabelEn: "Men's Denim Jackets & Workwear",
    buildPrompt: () =>
      `A sharp urban-daylight faceless neck-down try-on clip cropped below the chin showing a male model wearing the exact product from the reference image, hooking his thumbs comfortably into the side pockets and rotating gently to highlight authentic rugged fabric texture and stitching while keeping the exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_urban_sidewalk_walk',
    number: 1125,
    name: "Men's Streetwalk Neck-Down",
    descMy: 'မြို့ပြလမ်းမပေါ်တွင် အမျိုးသားဝတ် Streetwear ကို Neck-Down လမ်းလျှောက်ရိုက်ပြသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Streetwear၊ T-Shirt၊ Hoodie နှင့် ဂျင်းဘောင်းဘီ',
    bestForLabelEn: "Men's Streetwear Outfits & Casual Sets",
    buildPrompt: () =>
      `A smooth gimbal tracking faceless neck-down try-on shot cropped strictly from the neck downward following a male model wearing the exact product from the reference image walking naturally along a sunlit minimalist city sidewalk, showing natural garment swing and real-world drape while keeping the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_cargo_pants_step_track',
    number: 1126,
    name: "Men's Cargo & Denim Stride",
    descMy: 'Cargo နှင့် Streetwear ဘောင်းဘီများ၏ အိတ်ကပ်နှင့် ခြေထောက်အကျကို လျှောက်ပြသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Cargo ဘောင်းဘီ၊ Baggy Jeans နှင့် Joggers',
    bestForLabelEn: "Men's Cargo Pants, Baggy Jeans & Joggers",
    buildPrompt: () =>
      `A dynamic faceless lower-body try-on tracking shot framed from waist to sneakers showing a male model wearing the exact product from the reference image striding confidently across clean urban pavement in crisp daylight so viewers clearly see pocket placement, relaxed volume, and hem stack while preserving the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_graphic_tee_chest_push',
    number: 1127,
    name: "Men's Chest Print Slow Push-In",
    descMy: 'အမျိုးသားဝတ် Graphic Tee ရင်ဘတ်ပုံနှိပ်နှင့် အထည်သားကို အနီးကပ် Zoom ထိုးပြသော Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Graphic T-Shirt၊ Logo Sweatshirt နှင့် Streetwear Tops',
    bestForLabelEn: "Men's Graphic Tees & Printed Sweatshirts",
    buildPrompt: () =>
      `A crisp slow push-in faceless neck-down shot cropped strictly below the chin focusing on a male model wearing the exact product from the reference image in bright neutral studio lighting, gently standing tall so the chest fit, print clarity, and cotton weave stand out sharply while keeping the exact artwork, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_layered_overshirt_sway',
    number: 1128,
    name: "Men's Open Overshirt Layer Sway",
    descMy: 'အပေါ်ထပ် Overshirt/Flannel ကို ဖွင့်ဝတ်ပြီး အထည်လွင့်ခတ်မှုပြသသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Overshirt၊ Flannel ရှပ်နှင့် အပေါ်ထပ်အင်္ကျီ',
    bestForLabelEn: "Men's Overshirts, Flannels & Layering Pieces",
    buildPrompt: () =>
      `A smooth faceless neck-down try-on clip cropped below the neck showing a male model wearing the exact product from the reference image turning gently in bright daylight so the open front layers glide and flow smoothly with natural fabric weight while preserving the exact pattern, buttons, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_crossbody_strap_drape',
    number: 1129,
    name: "Men's Street Outfit + Sling Fit",
    descMy: 'ဘေးလွယ်အိတ်လေးနှင့်တွဲဝတ်ထားသော အမျိုးသား Streetwear ကို Neck-Down ဖြင့် စတိုင်ကျကျပြသခြင်း',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် T-Shirt၊ Hoodie၊ Streetwear နှင့် Everyday Wear',
    bestForLabelEn: "Men's Everyday Streetwear & Casual Tops",
    buildPrompt: () =>
      `A candid sunlit faceless neck-down try-on shot cropped below the chin showing a male model wearing the exact product from the reference image styled effortlessly for a city day out, shifting posture naturally in soft golden street light so the garment proportions look authentic while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_concrete_loft_street_pose',
    number: 1130,
    name: "Men's Loft Studio Editorial",
    descMy: 'Modern Concrete Loft စတူဒီယိုတွင် အမျိုးသားဖက်ရှင်ကို Neck-Down Editorial ပုံစံပြသခြင်း',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Premium Streetwear၊ Jacket နှင့် Minimalist ဖက်ရှင်',
    bestForLabelEn: "Men's Modern Streetwear & Editorial Apparel",
    buildPrompt: () =>
      `A high-fashion faceless neck-down try-on video framed strictly from neck to knees inside a sunlit industrial concrete loft showing a male model wearing the exact product from the reference image, stepping forward calmly with structured presence while faithfully preserving the exact garment cut, texture, colors, and logos completely unchanged.`,
  },

  // 1131-1140: Activewear, Athleisure, Loungewear & Seasonal Try-On
  {
    id: 'mnd_gym_compression_fit_check',
    number: 1131,
    name: "Men's Activewear Fit Check",
    descMy: 'အမျိုးသားဝတ် Gym/အားကစားအင်္ကျီ၏ ကိုယ်လုံးအချိုးကျမှုနှင့် Stretch ဖြစ်မှုကိုပြသော Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Gym Tee၊ Compression Shirt နှင့် အားကစားဝတ်စုံ',
    bestForLabelEn: "Men's Gym Tees, Compression & Activewear",
    buildPrompt: () =>
      `A crisp athletic faceless neck-down try-on shot cropped strictly below the chin showing a fit male model wearing the exact product from the reference image in a bright modern gym studio, rotating his shoulders smoothly to demonstrate breathable stretch and sculpted athletic fit while keeping the exact garment design, seams, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_athletic_tee_stretch_move',
    number: 1132,
    name: "Men's Sport Stretch Motion",
    descMy: 'အားကစားလှုပ်ရှားမှုလုပ်ရင်း အင်္ကျီအသားပျော့ပျောင်းမှုကိုပြသသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Dry-Fit Tee၊ Running Tank နှင့် Sport Shorts',
    bestForLabelEn: "Men's Running Tops, Dry-Fit & Sport Sets",
    buildPrompt: () =>
      `A clean slow-motion faceless neck-down try-on video cropped below the neck showing a male model wearing the exact product from the reference image stretching his arms overhead and across his chest in sunlit studio light to prove unrestricted athletic mobility while preserving the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_tracksuit_jacket_zip',
    number: 1133,
    name: "Men's Athleisure Tracksuit Fit",
    descMy: 'အမျိုးသားဝတ် Tracksuit နှင့် Sport Jacket ကို Neck-Down ဖြင့် လန်းဆန်းစွာဝတ်ပြသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Tracksuit၊ Zip Jacket နှင့် Joggers Set',
    bestForLabelEn: "Men's Tracksuits, Zip Tops & Athleisure",
    buildPrompt: () =>
      `A sleek faceless neck-down try-on shot framed from the collar down showing a male model wearing the exact product from the reference image in a bright contemporary corridor, zipping the collar smoothly and pivoting slightly to highlight clean sporty lines while keeping the exact garment design, stripes, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_golf_polo_posture_turn',
    number: 1134,
    name: "Men's Club Polo Outdoor Light",
    descMy: 'သဘာဝနေရောင်အောက်တွင် အမျိုးသားဝတ် Golf/Sport Polo ကို Neck-Down သပ်ရပ်စွာပြသသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Golf Polo၊ Breathable Polo နှင့် Smart Sport',
    bestForLabelEn: "Men's Golf Polos & Performance Shirts",
    buildPrompt: () =>
      `A bright outdoor faceless neck-down try-on clip cropped below the jawline showing a male model wearing the exact product from the reference image against soft blurred sunlit greenery, rotating his torso smoothly to showcase breathable performance drape while preserving the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_knit_sweater_texture_brush',
    number: 1135,
    name: "Men's Knit Sweater Soft Touch",
    descMy: 'အမျိုးသားဝတ် Knit/Sweater အသားနူးညံ့မှုကို လက်ဖြင့်ပွတ်ပြသော Neck-Down Close-Up ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Sweater၊ Knitwear နှင့် Cardigan များ',
    bestForLabelEn: "Men's Sweaters, Knitwear & Cardigans",
    buildPrompt: () =>
      `A tactile cozy faceless neck-down close-up cropped strictly below the chin showing a male model wearing the exact product from the reference image in warm soft autumn window light, brushing his hand gently across the knit chest to showcase plush woven texture while keeping the exact pattern, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_fleece_pullover_arm_fold',
    number: 1136,
    name: "Men's Cozy Pullover Arm-Cross",
    descMy: 'လက်ပိုက်ပြီး နွေးထွေးသက်တောင့်သက်သာရှိမှုကိုပြသသော အမျိုးသား Neck-Down Try-On ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Fleece၊ Crewneck၊ Hoodie နှင့် ဆောင်းတွင်းအင်္ကျီ',
    bestForLabelEn: "Men's Fleece, Pullovers & Cold-Weather Tops",
    buildPrompt: () =>
      `A warm lifestyle faceless neck-down try-on shot cropped below the neck showing a male model wearing the exact product from the reference image casually folding his arms across his chest in soft golden room lighting to highlight cozy sleeve volume and structured fit while preserving the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_windbreaker_collar_zip',
    number: 1137,
    name: "Men's Outdoor Windbreaker Fit",
    descMy: 'လေကာဂျာကင်/မိုးကာဂျာကင်၏ ကော်လာနှင့် Outdoor Fit ကိုပြသသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Windbreaker၊ Outdoor Jacket နှင့် Rain Shell',
    bestForLabelEn: "Men's Windbreakers & Outdoor Shells",
    buildPrompt: () =>
      `A crisp outdoor-light faceless neck-down try-on video cropped below the chin showing a male model wearing the exact product from the reference image zipping the high collar and smoothing the weather-ready chest panel in clean morning daylight while faithfully preserving the exact garment design, zippers, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_puffer_jacket_warm_hug',
    number: 1138,
    name: "Men's Winter Puffer Silhouette",
    descMy: 'ဆောင်းတွင်း Puffer/Coat ဂျာကင်၏ ဖောင်းကြွလှပသော Silhouette ကိုပြသသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Puffer ဂျာကင်၊ Down Jacket နှင့် Winter Coat',
    bestForLabelEn: "Men's Puffer Jackets & Winter Outerwear",
    buildPrompt: () =>
      `A clean winter-editorial faceless neck-down try-on shot framed from neck to hip showing a male model wearing the exact product from the reference image in crisp cool daylight, turning gently to display plush quilted loft and structured sleeve silhouette while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_home_loungewear_mug_hold',
    number: 1139,
    name: "Men's Home Loungewear Comfort",
    descMy: 'အိမ်တွင်းဝတ်/ညအိပ်ဝတ်စုံ၏ ပေါ့ပါးသက်တောင့်သက်သာရှိမှုကိုပြသသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် အိမ်နေရင်းဝတ်စုံ၊ ညအိပ်ဝတ်စုံနှင့် Soft Cotton Tee',
    bestForLabelEn: "Men's Loungewear, Pajamas & Home Sets",
    buildPrompt: () =>
      `A serene morning faceless neck-down try-on video cropped below the chin showing a male model wearing the exact product from the reference image holding a warm ceramic mug beside soft sunlit linen curtains to convey breathable home comfort while keeping the exact garment cut, fabric texture, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_resort_linen_patio_walk',
    number: 1140,
    name: "Men's Vacation Resort Try-On",
    descMy: 'ခရီးသွား/ကမ်းခြေစတိုင် အမျိုးသားဝတ် ရှပ်နှင့်ဘောင်းဘီတိုကို Neck-Down လှပစွာပြသသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Resort ရှပ်၊ Hawaiian ရှပ်၊ Linen Set နှင့် ဘောင်းဘီတို',
    bestForLabelEn: "Men's Resort Shirts, Linen Sets & Shorts",
    buildPrompt: () =>
      `A sunlit vacation faceless neck-down try-on shot cropped strictly from the collarbone down showing a male model wearing the exact product from the reference image strolling slowly across a warm sandstone balcony in golden coastal light so the breezy summer drape flows naturally while keeping the exact garment design, colors, and logos unchanged.`,
  },

  // 1141-1150: Macro Fabric, Movement & High-Converting TikTok Fit Proof
  {
    id: 'mnd_fabric_stretch_recovery',
    number: 1141,
    name: "Men's Fabric Stretch Proof",
    descMy: 'အထည်သားရုန်းအားကောင်းပြီး ပြန်ကျုံ့ပုံကို လက်ဖြင့်ဆွဲပြသော အမျိုးသား Neck-Down Proof ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Stretch ဖြစ်သော အမျိုးသားဝတ် T-Shirt၊ Polo၊ ဘောင်းဘီနှင့် Gym Wear',
    bestForLabelEn: "Men's Stretch Tees, Polos, Pants & Activewear",
    buildPrompt: () =>
      `A high-converting TikTok faceless neck-down proof shot cropped strictly below the chin showing a male model wearing the exact product from the reference image, gently pinching and stretching a small section of fabric at the side waist then releasing it to show instant smooth recovery while keeping the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_breathable_breeze_ripple',
    number: 1142,
    name: "Men's Cooling Airflow Ripple",
    descMy: 'အထည်သားအေးမြပြီး လေဝင်လေထွက်ကောင်းကြောင်း လေလှိုင်းဖြင့်ပြသသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Ice-Silk Tee၊ Cooling Polo၊ Linen နှင့် နွေရာသီအမျိုးသားဝတ်',
    bestForLabelEn: "Men's Ice-Silk, Cooling & Breathable Apparel",
    buildPrompt: () =>
      `A refreshing slow-motion faceless neck-down try-on shot cropped below the neck showing a male model wearing the exact product from the reference image in bright airy daylight as a soft cool breeze ripples cleanly across the fabric surface, highlighting lightweight breathability while preserving the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_snap_transition_tryon',
    number: 1143,
    name: "Men's Finger-Snap Try-On Pop",
    descMy: 'လက်ဖျောက်တီးလိုက်တာနဲ့ အမျိုးသားဝတ်စုံအမိုက်စား ဝတ်ပြီးသားပြောင်းပြသော Neck-Down TikTok Hook',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'TikTok Shop Viral အမျိုးသားဝတ် အင်္ကျီ/ဝတ်စုံအားလုံး',
    bestForLabelEn: "All Viral Men's TikTok Shop Apparel",
    buildPrompt: () =>
      `A snappy viral TikTok faceless neck-down try-on reveal cropped strictly below the chin where a male model snaps his fingers in crisp bright bedroom daylight and showcases himself wearing the exact product from the reference image with confident shoulders-back posture, keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_sunbeam_weave_sweep',
    number: 1144,
    name: "Men's Sunlight Texture Close-Up",
    descMy: 'နေရောင်တန်းအောက် အထည်ရက်လုပ်ပုံနှင့် ချုပ်ရိုးအသေးစိတ်ကိုပြသသော အမျိုးသား Neck-Down Macro ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အထည်အသားကောင်းမွန်သော အမျိုးသားဝတ် ရှပ်၊ Knit၊ Linen နှင့် Tee',
    bestForLabelEn: "Men's Fine Cotton, Linen, Knit & Tailored Wear",
    buildPrompt: () =>
      `A cinematic macro faceless neck-down shot cropped strictly from shoulder to waist showing a male model wearing the exact product from the reference image as warm diagonal window sunbeams glide slowly across the chest, revealing rich natural fabric weave and precision stitching while preserving the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_side_profile_silhouette',
    number: 1145,
    name: "Men's Side-Profile Fit Check",
    descMy: 'ဘေးတိုက်ရှုထောင့်မှ အင်္ကျီ/ဘောင်းဘီ အကျအန Silhouette ကိုပြသသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Slim Fit၊ Boxy Fit နှင့် Tailored အဝတ်အစားများ',
    bestForLabelEn: "Men's Slim, Boxy & Tailored Silhouettes",
    buildPrompt: () =>
      `A clean architectural faceless neck-down try-on shot captured from a crisp side profile below the chin showing a male model wearing the exact product from the reference image against a bright sunlit plaster wall, turning smoothly to front three-quarter view to highlight clean silhouette balance while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_sit_to_stand_fit_test',
    number: 1146,
    name: "Men's Sit-to-Stand Crease Test",
    descMy: 'ထိုင်ရာမှထရပ်ပြပြီး အင်္ကျီ/ဘောင်းဘီ မတွန့်ကြေဘဲ အကျလှကြောင်းပြသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Wrinkle-Free ရှပ်၊ စတိုင်ဘောင်းဘီ၊ Chino နှင့် ရုံးဝတ်စုံ',
    bestForLabelEn: "Men's Wrinkle-Free Shirts & Office Trousers",
    buildPrompt: () =>
      `A realistic wear-test faceless neck-down video cropped strictly below the neck showing a male model wearing the exact product from the reference image rising smoothly from a minimalist studio stool to a tall standing stance, proving clean wrinkle-resistant drape and everyday comfort while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_backpack_strap_shoulder_fit',
    number: 1147,
    name: "Men's Commute Ready Neck-Down",
    descMy: 'နေ့စဉ်အပြင်ထွက်/အလုပ်သွားဝတ်ပုံကို ပခုံးလွယ်အိတ်နှင့်တွဲပြသော အမျိုးသား Neck-Down ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် နေ့စဉ်သုံး ရှပ်၊ T-Shirt၊ Polo နှင့် Jacket',
    bestForLabelEn: "Men's Daily Commute Tops & Outerwear",
    buildPrompt: () =>
      `A crisp everyday-style faceless neck-down try-on clip cropped below the jawline showing a male model wearing the exact product from the reference image stepping out into soft bright morning light, adjusting his collar cleanly for a polished daily commute look while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_golden_hour_balcony_lean',
    number: 1148,
    name: "Men's Golden Hour Terrace Fit",
    descMy: 'ညနေခင်းရွှေရောင်နေရောင်အောက်တွင် အမျိုးသားဝတ်စုံကို Neck-Down နွေးထွေးစွာပြသသောပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Date-Night ရှပ်၊ Knit Polo၊ Linen နှင့် ဂျာကင်',
    bestForLabelEn: "Men's Date-Night, Knitwear & Evening Casual",
    buildPrompt: () =>
      `A warm golden-hour faceless neck-down try-on shot cropped cleanly below the chin showing a male model wearing the exact product from the reference image leaning casually by a sunlit modern terrace railing, turning subtly to catch rich sunset rim light on the fabric while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mnd_fitting_room_curtain_step',
    number: 1149,
    name: "Men's Fitting Room Reveal",
    descMy: 'အဝတ်လဲခန်းလိုက်ကာဖွင့်ထွက်လာပြီး Fit စစ်ပြသော အမျိုးသား Neck-Down Try-On ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Try-On Haul နှင့် New-Arrival အဝတ်အစားအားလုံး',
    bestForLabelEn: "Men's Try-On Hauls & Boutique New Arrivals",
    buildPrompt: () =>
      `An authentic boutique-mirror faceless neck-down try-on shot cropped strictly below the neck showing a male model stepping out smoothly past a neutral linen fitting-room curtain wearing the exact product from the reference image, turning gently to inspect the crisp fit under warm boutique lighting while keeping the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'mnd_mens_lookbook_master_orbit',
    number: 1150,
    name: "Men's 180° Neck-Down Hero Orbit",
    descMy: 'အမျိုးသားဝတ်စုံတစ်ထည်လုံးကို Neck-Down ဖြင့် ကင်မရာ 180° ချောမွေ့စွာပတ်ရိုက်ပြသော Hero ပုံစံ',
    styleCategory: 'mens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Best-Seller Hero အင်္ကျီ/ဝတ်စုံအားလုံး',
    bestForLabelEn: "All Men's Hero Apparel & Flagship Releases",
    buildPrompt: () =>
      `A sleek cinema-grade faceless neck-down hero try-on shot cropped strictly below the chin as the camera orbits smoothly 180 degrees around a male model wearing the exact product from the reference image in soft sculptural studio daylight, revealing front, side, and shoulder fit with crisp precision while keeping the exact garment design, texture, colors, and logos completely unchanged.`,
  },
];
