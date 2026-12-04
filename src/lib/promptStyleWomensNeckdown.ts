import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type WomensNeckdownPromptStyleId =
  | 'wnd_mirror_graceful_turn'
  | 'wnd_bright_white_studio_fit'
  | 'wnd_korean_cream_studio'
  | 'wnd_front_side_silhouette_pivot'
  | 'wnd_neckline_collarbone_adjust'
  | 'wnd_sleeve_wrist_smooth'
  | 'wnd_waistline_hem_flatter'
  | 'wnd_hands_on_hips_stance'
  | 'wnd_back_detail_turn_check'
  | 'wnd_vertical_tilt_neck_to_hem'
  | 'wnd_midi_dress_gentle_twirl'
  | 'wnd_chiffon_breeze_ripple'
  | 'wnd_satin_slip_light_sheen'
  | 'wnd_aline_dress_step_walk'
  | 'wnd_wrap_dress_waist_tie'
  | 'wnd_pleated_skirt_sway'
  | 'wnd_evening_gown_slow_glide'
  | 'wnd_sundress_sunlight_spin'
  | 'wnd_bodycon_smooth_turn'
  | 'wnd_linen_coord_relaxed_sway'
  | 'wnd_silk_blouse_cuff_drape'
  | 'wnd_cardigan_button_smooth'
  | 'wnd_cropped_knit_waist_fit'
  | 'wnd_tailored_blazer_lapel_fix'
  | 'wnd_office_window_chic_stand'
  | 'wnd_puff_sleeve_volume_turn'
  | 'wnd_ribbed_top_daylight_fit'
  | 'wnd_minimal_cafe_latte_pose'
  | 'wnd_trench_coat_belt_tie'
  | 'wnd_tweed_jacket_boutique_glow'
  | 'wnd_high_waist_jeans_walk'
  | 'wnd_wide_leg_trouser_stride'
  | 'wnd_baby_tee_mirror_check'
  | 'wnd_oversized_hoodie_cozy_tuck'
  | 'wnd_pilates_activewear_fit'
  | 'wnd_tennis_skirt_sporty_sway'
  | 'wnd_cozy_loungewear_morning'
  | 'wnd_soft_knit_touch_closeup'
  | 'wnd_coastal_resort_breeze'
  | 'wnd_autumn_knit_balcony_warmth'
  | 'wnd_fabric_stretch_softness_proof'
  | 'wnd_daylight_opacity_drape_check'
  | 'wnd_finger_snap_tryon_pop'
  | 'wnd_sunbeam_fabric_sweep'
  | 'wnd_side_profile_waist_drape'
  | 'wnd_fitting_room_curtain_reveal'
  | 'wnd_sit_to_stand_crease_test'
  | 'wnd_golden_hour_terrace_sway'
  | 'wnd_boutique_mirror_chic_step'
  | 'wnd_womens_lookbook_master_orbit';

export interface WomensNeckdownReadyMadePromptStyle {
  id: WomensNeckdownPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'womens_neckdown_tryon';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const WOMENS_NECKDOWN_READY_MADE_PROMPT_STYLES: WomensNeckdownReadyMadePromptStyle[] = [
  // 1151-1160: Mirror, Clean Studio & E-Commerce Fit Checks
  {
    id: 'wnd_mirror_graceful_turn',
    number: 1151,
    name: "Women's Mirror Neck-Down Turn",
    descMy: 'အမျိုးသမီးမော်ဒယ်က လည်ပင်းအောက်ပိုင်းသာပြပြီး မှန်ရှေ့တွင် အဝတ်အစား Fit ကို ညင်သာစွာလှည့်ပြသသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် အင်္ကျီ၊ ဂါဝန်၊ စကတ်နှင့် ဝတ်စုံအားလုံး',
    bestForLabelEn: "All Women's Tops, Dresses, Skirts & Outfits",
    buildPrompt: () =>
      `A clean faceless neck-down try-on video cropped strictly below the chin showing a female model wearing the exact product from the reference image in front of a bright full-length studio mirror, turning gracefully left and right to showcase realistic fit and drape while keeping the exact garment design, fabric texture, colors, patterns, and logos completely unchanged.`,
  },
  {
    id: 'wnd_bright_white_studio_fit',
    number: 1152,
    name: "Women's Clean White Studio Fit",
    descMy: 'အဖြူရောင်စတူဒီယိုနောက်ခံတွင် အမျိုးသမီးဝတ် အင်္ကျီ/ဂါဝန်ကို Neck-Down ရှင်းရှင်းလင်းလင်းပြသသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် E-Commerce Catalog အဝတ်အစားအားလုံး',
    bestForLabelEn: "Women's E-Commerce Apparel & Basics",
    buildPrompt: () =>
      `A crisp e-commerce faceless neck-down try-on shot framed strictly from the collarbone to the lower hem of a female model wearing the exact product from the reference image against a bright seamless white studio backdrop with soft flattering daylight, shifting posture gently to highlight authentic drape while preserving the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'wnd_korean_cream_studio',
    number: 1153,
    name: "Women's Korean Cream Lookbook",
    descMy: 'ကိုရီးယားစတိုင် Cream ရောင်နွေးထွေးသော စတူဒီယိုတွင် အမျိုးသမီးဖက်ရှင်ကို Neck-Down နူးညံ့စွာပြသခြင်း',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ကိုရီးယားစတိုင် Blouse၊ ဂါဝန်၊ Cardigan နှင့် Minimalist ဖက်ရှင်',
    bestForLabelEn: "Korean-Style Blouses, Dresses & Knitwear",
    buildPrompt: () =>
      `A soft Korean-boutique faceless neck-down try-on clip with no face visible showing a female model standing in warm cream studio daylight wearing the exact product from the reference image, turning gently with effortless elegance so delicate pleats and soft fabric movement shine clearly while preserving the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_front_side_silhouette_pivot',
    number: 1154,
    name: "Women's Front-to-Side Fit Pivot",
    descMy: 'အမျိုးသမီးဝတ် အဝတ်အစား၏ အရှေ့နှင့် ဘေးတိုက် Silhouette ကို Neck-Down ဖြင့် ချောမွေ့စွာလှည့်ပြသသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် ဂါဝန်၊ Blouse၊ Knit Top နှင့် ဘောင်းဘီ',
    bestForLabelEn: "Women's Dresses, Blouses, Tops & Pants",
    buildPrompt: () =>
      `A smooth faceless neck-down fit-check video framed strictly from the neck down showing a female model wearing the exact product from the reference image, pivoting smoothly from straight front to a 45-degree side angle in bright natural window light so waist contour, sleeve line, and hem fall are unmistakably clear while keeping the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'wnd_neckline_collarbone_adjust',
    number: 1155,
    name: "Women's Neckline & Shoulder Fix",
    descMy: 'လည်ပင်းပေါက်ဒီဇိုင်းနှင့် ပခုံးအကျကို လက်ဖြင့်ညင်သာစွာ ညှိပြသော အမျိုးသမီး Neck-Down Close-Up ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Square-Neck၊ V-Neck၊ Off-Shoulder၊ Collar Blouse နှင့် ဂါဝန်',
    bestForLabelEn: "Women's Blouses, Neckline Tops & Dresses",
    buildPrompt: () =>
      `A delicate faceless neck-down close-up try-on shot cropped cleanly below the chin showing a female model wearing the exact product from the reference image while softly smoothing the neckline and shoulder straps with slender hands in soft daylight, faithfully preserving the exact garment cut, trim, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_sleeve_wrist_smooth',
    number: 1156,
    name: "Women's Sleeve & Cuff Smooth",
    descMy: 'အမျိုးသမီးဝတ် လက်ရှည်အင်္ကျီ/Cardigan ၏ လက်အကျနှင့် လက်ဖျားဒီဇိုင်းကိုပြသသော Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'လက်ရှည် Blouse၊ Cardigan၊ Knitwear နှင့် ဂါဝန်လက်ရှည်',
    bestForLabelEn: "Women's Long-Sleeve Tops, Blouses & Knits",
    buildPrompt: () =>
      `A graceful faceless neck-down close-up cropped below the neck showing a female model wearing the exact product from the reference image gently smoothing one wrist cuff and lifting her forearm slightly in bright diffused daylight to showcase sleeve flow and delicate stitching while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_waistline_hem_flatter',
    number: 1157,
    name: "Women's Waist & Hem Fit Demo",
    descMy: 'ခါးအချိုးကျမှုနှင့် အင်္ကျီအောက်နားအရှည် Fit ကို လက်ဖြင့်သပ်ပြသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cropped Top၊ Fitted Blouse၊ Peplum နှင့် ခါးကျဂါဝန်များ',
    bestForLabelEn: "Women's Cropped Tops, Fitted Blouses & Dresses",
    buildPrompt: () =>
      `A practical faceless neck-down try-on shot framed from collarbone to hips showing a female model wearing the exact product from the reference image, gently resting her fingertips at the waist and letting the bottom hem settle smoothly in clean studio light to demonstrate true length and flattering shape while keeping the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'wnd_hands_on_hips_stance',
    number: 1158,
    name: "Women's Confident Waist Stance",
    descMy: 'ခါးထောက်ပြီး ယုံကြည်မှုရှိရှိ ကိုယ်ဟန်ပြသသော အမျိုးသမီး Neck-Down Try-On ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် Blazer၊ Co-ord Set၊ ဂါဝန်နှင့် နေ့စဉ်ဖက်ရှင်',
    bestForLabelEn: "Women's Blazers, Co-Ord Sets & Everyday Chic",
    buildPrompt: () =>
      `A chic faceless neck-down try-on clip cropped strictly below the chin showing a female model wearing the exact product from the reference image placing one hand lightly on her hip and shifting her weight smoothly in sunlit studio lighting to highlight balanced tailoring and silhouette while preserving the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_back_detail_turn_check',
    number: 1159,
    name: "Women's Back-View Fit Turn",
    descMy: 'အင်္ကျီ/ဂါဝန်၏ နောက်ကျောဇစ်၊ ကြိုးချည်ဒီဇိုင်းနှင့် Back Fit ကို လှည့်ပြသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Back-Tie ဂါဝန်၊ Backless Top၊ Blouse နှင့် အမျိုးသမီးဝတ်စုံ',
    bestForLabelEn: "Women's Dresses, Back-Detail Tops & Sets",
    buildPrompt: () =>
      `A smooth faceless neck-down try-on video framed strictly from the nape of the neck downward showing a female model wearing the exact product from the reference image turning gracefully from front three-quarter angle to full back view in soft bright daylight so back seams, closures, and clean fit show clearly while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'wnd_vertical_tilt_neck_to_hem',
    number: 1160,
    name: "Women's Slow Neck-to-Hem Tilt",
    descMy: 'လည်ပင်းမှ အောက်နားအထိ ကင်မရာဖြည်းဖြည်းဆင်းရိုက်ပြသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဂါဝန်ရှည်၊ Maxi Dress၊ Jumpsuit နှင့် အမျိုးသမီးဝတ်စုံရှည်များ',
    bestForLabelEn: "Women's Full-Length Dresses, Jumpsuits & Sets",
    buildPrompt: () =>
      `A graceful slow vertical camera tilt starting strictly below the chin and gliding smoothly down to the lower hem of a female model wearing the exact product from the reference image in bright warm studio light, highlighting every seam, gather, and fabric sheen with no face shown while preserving the exact garment design, colors, and logos completely unchanged.`,
  },

  // 1161-1170: Dresses, Skirts & Flowy Feminine Motion
  {
    id: 'wnd_midi_dress_gentle_twirl',
    number: 1161,
    name: "Women's Dress Gentle Twirl",
    descMy: 'ဂါဝန်အောက်နားလေး လှပစွာဝဲဖြာသွားအောင် ညင်သာစွာလှည့်ပြသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Midi ဂါဝန်၊ Maxi ဂါဝန်၊ A-Line ဂါဝန်နှင့် Flowy စကတ်များ',
    bestForLabelEn: "Women's Midi Dresses, Maxi Dresses & Skirts",
    buildPrompt: () =>
      `A dreamy slow-motion faceless neck-down try-on video cropped strictly below the chin showing a female model wearing the exact product from the reference image performing a soft graceful half-twirl in sunlit cream studio light so the skirt flares and settles fluidly while keeping the exact garment print, cut, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_chiffon_breeze_ripple',
    number: 1162,
    name: "Women's Chiffon Breeze Flow",
    descMy: 'လေနုအေးတိုက်ခတ်မှုအောက် Chiffon/ပိုးသားဂါဝန်လေး ပေါ့ပါးစွာလွင့်နေသော Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Chiffon ဂါဝန်၊ ပိုးသား Blouse၊ နွေရာသီအင်္ကျီနှင့် ပေါ့ပါးအထည်များ',
    bestForLabelEn: "Women's Chiffon, Silk & Airy Summer Wear",
    buildPrompt: () =>
      `An airy sunlit faceless neck-down try-on shot cropped below the neck showing a female model wearing the exact product from the reference image standing near sheer sunlit curtains as a gentle breeze ripples the lightweight fabric in delicate slow waves, faithfully preserving the exact garment pattern, drape, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_satin_slip_light_sheen',
    number: 1163,
    name: "Women's Satin Liquid Sheen",
    descMy: 'Satin/Silk အထည်သား၏ ပြောင်လက်ချောမွေ့မှုကို အလင်းရောင်ဖြင့်ပြသသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Satin ဂါဝန်၊ Slip Dress၊ ပိုးသား Blouse နှင့် ညနေခင်းဝတ်စုံ',
    bestForLabelEn: "Women's Satin Dresses, Slip Tops & Silk Wear",
    buildPrompt: () =>
      `A luminous editorial faceless neck-down try-on clip cropped below the chin showing a female model wearing the exact product from the reference image shifting slowly under soft golden window light so rich liquid-satin highlights glide smoothly across the fabric while keeping the exact garment cut, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_aline_dress_step_walk',
    number: 1164,
    name: "Women's Daylight Walk-In Fit",
    descMy: 'နေရောင်လင်းလင်းအောက် လမ်းလျှောက်ဝင်လာပြီး ဂါဝန်/ဝတ်စုံအကျကိုပြသသော Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'နေ့စဉ်ဝတ် ဂါဝန်၊ ဝမ်းဆက်ဝတ်စုံနှင့် Casual Chic ဖက်ရှင်',
    bestForLabelEn: "Women's Day Dresses, Co-Ords & Casual Chic",
    buildPrompt: () =>
      `A natural sunlit faceless neck-down try-on tracking shot cropped strictly from the collarbone down showing a female model wearing the exact product from the reference image taking three graceful steps forward across a bright minimalist gallery floor so viewers see authentic walking drape while keeping the exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_wrap_dress_waist_tie',
    number: 1165,
    name: "Women's Wrap & Belt Waist Tie",
    descMy: 'ခါးစည်းကြိုးလေးချည်ပြပြီး ခါးသိမ်အချိုးကျမှုကိုပြသသော အမျိုးသမီး Neck-Down Try-On ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Wrap ဂါဝန်၊ ခါးစည်းပါ Blouse၊ Belted Dress နှင့် ဝတ်စုံ',
    bestForLabelEn: "Women's Wrap Dresses, Belted Tops & Robes",
    buildPrompt: () =>
      `A clean faceless neck-down close-up try-on shot cropped below the chin showing a female model wearing the exact product from the reference image gently adjusting and smoothing the waist gather with both hands in warm bright daylight to highlight flattering waist definition while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_pleated_skirt_sway',
    number: 1166,
    name: "Women's Skirt & Hem Sway",
    descMy: 'ခါးမှအောက်ပိုင်း စကတ်အတွန့်လေးများ လှုပ်ခတ်ပြသသော အမျိုးသမီး Waist-Down/Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Pleated စကတ်၊ Midi စကတ်၊ Mini စကတ်နှင့် ဂါဝန်အောက်နား',
    bestForLabelEn: "Women's Pleated, Midi & A-Line Skirts",
    buildPrompt: () =>
      `A graceful faceless try-on shot framed from the lower chest down to the ankles showing a female model wearing the exact product from the reference image swaying gently side to side in bright soft studio light so crisp pleats and fluid hemline movement dance naturally while keeping the exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_evening_gown_slow_glide',
    number: 1167,
    name: "Women's Evening Party Glide",
    descMy: 'ပွဲတက်ဂါဝန်/ညနေခင်းဝတ်စုံကို နွေးထွေးသောအလင်းအောက် Neck-Down ခမ်းနားစွာပြသသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ပွဲတက်ဂါဝန်၊ Cocktail Dress၊ Evening Wear နှင့် ဇိမ်ခံဝတ်စုံ',
    bestForLabelEn: "Women's Evening Gowns & Party Dresses",
    buildPrompt: () =>
      `An elegant faceless neck-down try-on shot cropped strictly below the chin showing a female model wearing the exact product from the reference image gliding smoothly across a warm softly lit marble hall with subtle golden rim highlights illuminating the luxurious silhouette while preserving the exact garment design, shimmer, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_sundress_sunlight_spin',
    number: 1168,
    name: "Women's Garden Daylight Sway",
    descMy: 'သဘာဝနေရောင်ခြည်နွေးနွေးအောက် နွေရာသီဂါဝန်လေးကို Neck-Down လှပစွာဝတ်ပြသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ပန်းပွင့်ဂါဝန်၊ Summer Sundress၊ Cotton ဂါဝန်နှင့် Resort ဖက်ရှင်',
    bestForLabelEn: "Women's Floral Sundresses & Summer Wear",
    buildPrompt: () =>
      `A radiant outdoor faceless neck-down try-on clip cropped below the neck showing a female model wearing the exact product from the reference image standing amid soft sunlit garden bokeh, turning gently as warm dappled sunlight dances across the fabric while keeping the exact floral or solid design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_bodycon_smooth_turn',
    number: 1169,
    name: "Women's Fitted Silhouette Turn",
    descMy: 'ကိုယ်လုံးအချိုးကျ Fitted/Bodycon ဂါဝန်နှင့် Top ကို Neck-Down သပ်ရပ်စွာလှည့်ပြသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Bodycon ဂါဝန်၊ Fitted Knit Dress၊ Ribbed Top နှင့် Slim Fit',
    bestForLabelEn: "Women's Bodycon Dresses & Fitted Tops",
    buildPrompt: () =>
      `A polished faceless neck-down try-on video cropped strictly below the chin showing a female model wearing the exact product from the reference image turning slowly from front to three-quarter side angle under clean soft studio light to highlight smooth contour fit and stretchy fabric recovery while preserving the exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_linen_coord_relaxed_sway',
    number: 1170,
    name: "Women's Linen Co-Ord Ease",
    descMy: 'ပေါ့ပါးသော Linen ဝမ်းဆက်ဝတ်စုံကို Neck-Down သက်တောင့်သက်သာဝတ်ပြသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Linen ဝမ်းဆက်၊ Cotton Set၊ ဂါဝန်ပွပွနှင့် Resort Wear',
    bestForLabelEn: "Women's Linen Sets, Matching Co-Ords & Cotton Wear",
    buildPrompt: () =>
      `A serene Mediterranean-light faceless neck-down try-on shot cropped below the chin showing a female model wearing the exact product from the reference image standing beside a textured cream limestone wall, shifting effortlessly to showcase relaxed breathable linen drape while keeping the exact garment weave, colors, and logos completely unchanged.`,
  },

  // 1171-1180: Blouses, Knitwear, Cardigans & Office Chic
  {
    id: 'wnd_silk_blouse_cuff_drape',
    number: 1171,
    name: "Women's Silk Blouse Drape",
    descMy: 'အမျိုးသမီးဝတ် ပိုးသား/Chiffon Blouse ၏ နူးညံ့သောအကျကိုပြသသော Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ရုံးဝတ် Blouse၊ Silk ရှပ်၊ Satin Top နှင့် Bow-Tie Blouse',
    bestForLabelEn: "Women's Silk Blouses & Work Tops",
    buildPrompt: () =>
      `A refined faceless neck-down try-on clip cropped strictly below the jawline showing a female model wearing the exact product from the reference image smoothing the fluid front placket in soft morning daylight to showcase luminous breathable drape and delicate tailoring while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_cardigan_button_smooth',
    number: 1172,
    name: "Women's Cardigan Soft Layer",
    descMy: 'Cardigan အပေါ်ထပ်လေး၏ ကြယ်သီးနှင့် အသားနူးညံ့မှုကိုပြသသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Knit Cardigan၊ Cropped Cardigan၊ Sweater နှင့် အပေါ်ထပ်လေးများ',
    bestForLabelEn: "Women's Cardigans, Knit Layers & Boleros",
    buildPrompt: () =>
      `A warm cozy faceless neck-down try-on shot cropped below the chin showing a female model wearing the exact product from the reference image gently smoothing the front knit buttons and soft sleeve cuff in bright cream daylight while faithfully preserving the exact knit pattern, buttons, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_cropped_knit_waist_fit',
    number: 1173,
    name: "Women's Cropped Top Fit Check",
    descMy: 'Cropped Top/Knit လေး၏ ခါးအရှည်အတိအကျနှင့် Fit ကိုပြသသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cropped Top၊ Baby Tee၊ Cropped Knit နှင့် Trendy Tops',
    bestForLabelEn: "Women's Cropped Tops & Trendy Knitwear",
    buildPrompt: () =>
      `A crisp faceless neck-down try-on shot framed from collarbone to upper hips showing a female model wearing the exact product from the reference image turning gently in bright daylight so viewers clearly see exact cropped length, rib hem sit, and comfortable sleeve fit while preserving the exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_tailored_blazer_lapel_fix',
    number: 1174,
    name: "Women's Chic Blazer Lapel",
    descMy: 'အမျိုးသမီးဝတ် Blazer ကုတ်အင်္ကျီ၏ ပခုံးအကျနှင့် ခါးသပ်ရပ်မှုကိုပြသသော Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် Blazer၊ Office Suit နှင့် Smart Jacket များ',
    bestForLabelEn: "Women's Tailored Blazers & Office Jackets",
    buildPrompt: () =>
      `A sharp modern faceless neck-down try-on clip cropped strictly below the neck showing a female model wearing the exact product from the reference image adjusting the crisp tailored lapels and stepping forward subtly in bright studio daylight while preserving the exact blazer cut, buttons, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_office_window_chic_stand',
    number: 1175,
    name: "Women's Office Chic Daylight",
    descMy: 'ရုံးခန်းပြတင်းပေါက်အလင်းရောင်တွင် အမျိုးသမီးရုံးဝတ်စုံကို Neck-Down သပ်ရပ်စွာပြသသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးရုံးဝတ် ရှပ်၊ Blouse၊ စတိုင်ဘောင်းဘီနှင့် Pencil စကတ်',
    bestForLabelEn: "Women's Officewear, Blouses & Work Trousers",
    buildPrompt: () =>
      `A polished workplace faceless neck-down try-on shot cropped cleanly below the chin showing a female model wearing the exact product from the reference image standing beside a sunlit modern office window, turning slightly to highlight crisp smart-casual elegance while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_puff_sleeve_volume_turn',
    number: 1176,
    name: "Women's Statement Sleeve Turn",
    descMy: 'Puff Sleeve/လက်ဖောင်းအင်္ကျီနှင့် ဖက်ရှင်လက်ဒီဇိုင်းကို ပေါ်လွင်စေသော Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Puff-Sleeve Blouse၊ Ruffle Top၊ Princess ဂါဝန်နှင့် Feminine Tops',
    bestForLabelEn: "Women's Puff-Sleeve, Ruffle & Statement Tops",
    buildPrompt: () =>
      `A charming faceless neck-down try-on video cropped below the chin showing a female model wearing the exact product from the reference image rotating gently in bright airy daylight to highlight sculptural sleeve volume, delicate gathers, and feminine proportions while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_ribbed_top_daylight_fit',
    number: 1177,
    name: "Women's Ribbed Basic Fit",
    descMy: 'နေ့စဉ်ဝတ် Ribbed Cotton Top နှင့် Basic Tee ၏ Fit ကိုပြသသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Ribbed Tank၊ Basic Tee၊ Long-Sleeve Basic နှင့် Innerwear Tops',
    bestForLabelEn: "Women's Ribbed Tanks, Tees & Everyday Basics",
    buildPrompt: () =>
      `A clean minimalist faceless neck-down try-on shot cropped strictly below the neck showing a female model wearing the exact product from the reference image in soft natural window light, shifting shoulders calmly to reveal fine ribbed texture and flattering everyday fit while preserving the exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_minimal_cafe_latte_pose',
    number: 1178,
    name: "Women's Aesthetic Cafe Try-On",
    descMy: 'Aesthetic ကော်ဖီဆိုင်အလင်းရောင်တွင် အမျိုးသမီးဖက်ရှင်ကို Neck-Down သဘာဝကျကျပြသသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cafe Date ဂါဝန်၊ Blouse၊ Cardigan နှင့် Weekend OOTD ဖက်ရှင်',
    bestForLabelEn: "Women's Cafe OOTD, Dresses & Weekend Chic",
    buildPrompt: () =>
      `A warm lifestyle faceless neck-down try-on clip cropped cleanly below the chin showing a female model wearing the exact product from the reference image standing by a sunlit minimalist cafe table holding an iced latte, turning slightly to show effortless real-life drape while preserving the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_trench_coat_belt_tie',
    number: 1179,
    name: "Women's Coat & Outerwear Drape",
    descMy: 'Trench Coat နှင့် အပေါ်ထပ်ကုတ်အင်္ကျီ၏ အကျအနနှင့် ခါးစည်းကိုပြသသော Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Trench Coat၊ Wool Coat၊ Long Cardigan နှင့် Outerwear များ',
    bestForLabelEn: "Women's Trench Coats, Wool Coats & Outerwear",
    buildPrompt: () =>
      `An editorial autumn faceless neck-down try-on shot framed from neck to mid-calf showing a female model wearing the exact product from the reference image stepping smoothly forward in crisp soft daylight so the coat lapels and fluid hem glide gracefully while keeping the exact garment design, buttons, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_tweed_jacket_boutique_glow',
    number: 1180,
    name: "Women's Tweed & Parisian Chic",
    descMy: 'Tweed ဂျာကင်နှင့် Boutique ဖက်ရှင်၏ အထည်အသားအနုစိတ်ကိုပြသသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Tweed ဂျာကင်၊ Chanel-Style Set၊ Pearl-Button Top နှင့် Luxury Chic',
    bestForLabelEn: "Women's Tweed Jackets & Parisian Boutique Wear",
    buildPrompt: () =>
      `A refined Parisian-boutique faceless neck-down try-on shot cropped below the chin showing a female model wearing the exact product from the reference image in bright sunlit cream wainscoting light, rotating gently to showcase intricate woven texture and structured trim while keeping the exact garment design, colors, and logos completely unchanged.`,
  },

  // 1181-1190: Casual Everyday, Denim, Athleisure & Cozy Home
  {
    id: 'wnd_high_waist_jeans_walk',
    number: 1181,
    name: "Women's High-Waist Denim Fit",
    descMy: 'ခါးမြင့်ဂျင်းဘောင်းဘီ၏ ခါးအကျနှင့် ခြေတံရှည်စေသော Fit ကိုပြသသော Waist-Down/Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် High-Waist Jeans၊ Straight Jeans နှင့် Denim Shorts',
    bestForLabelEn: "Women's High-Waist Jeans & Denim",
    buildPrompt: () =>
      `A crisp faceless try-on shot framed from the upper waist down to the shoes showing a female model wearing the exact product from the reference image pivoting smoothly and taking two effortless steps in bright studio daylight so true high-waist fit, hip contour, and leg line show clearly while keeping the exact denim wash, seams, colors, and logos unchanged.`,
  },
  {
    id: 'wnd_wide_leg_trouser_stride',
    number: 1182,
    name: "Women's Wide-Leg Trouser Flow",
    descMy: 'Wide-Leg စတိုင်ဘောင်းဘီပွ၏ လမ်းလျှောက်လိုက်တိုင်း ဝဲကျလှပမှုကိုပြသသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Wide-Leg ဘောင်းဘီ၊ Palazzo၊ Linen ဘောင်းဘီနှင့် ရုံးဝတ်ဘောင်းဘီ',
    bestForLabelEn: "Women's Wide-Leg Pants, Palazzos & Slacks",
    buildPrompt: () =>
      `A fluid faceless lower-body try-on tracking shot framed from lower chest to floor showing a female model wearing the exact product from the reference image walking gracefully across sunlit travertine tiles so the wide-leg fabric drapes and flows with every stride while preserving the exact garment cut, pleats, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_baby_tee_mirror_check',
    number: 1183,
    name: "Women's Casual Tee Mirror Check",
    descMy: 'နေ့စဉ်ဝတ် T-Shirt/Casual Top ကို မှန်ရှေ့ Neck-Down သဘာဝကျကျဝတ်ပြသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် T-Shirt၊ Graphic Tee၊ Baby Tee နှင့် Casual Tops',
    bestForLabelEn: "Women's Everyday Tees & Casual Tops",
    buildPrompt: () =>
      `A relatable bright-bedroom faceless neck-down try-on clip cropped strictly below the chin showing a female model wearing the exact product from the reference image turning casually in front of a clean full-length mirror in crisp daylight to show effortless everyday fit while keeping the exact design, print, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_oversized_hoodie_cozy_tuck',
    number: 1184,
    name: "Women's Cozy Oversized Hoodie",
    descMy: 'Oversized Hoodie/Sweatshirt ၏ နွေးထွေးချစ်စရာ Fit ကိုပြသသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် Oversized Hoodie၊ Sweatshirt နှင့် Zip Hoodie',
    bestForLabelEn: "Women's Oversized Hoodies & Sweatshirts",
    buildPrompt: () =>
      `A cozy lifestyle faceless neck-down try-on shot cropped below the neck showing a female model wearing the exact product from the reference image sliding her hands warmly into the front pocket and turning softly in sunlit room light to show plush relaxed drape while preserving the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_pilates_activewear_fit',
    number: 1185,
    name: "Women's Pilates Activewear Fit",
    descMy: 'Yoga/Pilates အားကစားဝတ်စုံ၏ ကိုယ်လုံးအချိုးကျမှုနှင့် Stretch ဖြစ်မှုကိုပြသသော Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Yoga Set၊ Pilates Activewear၊ Sports Bra၊ Leggings နှင့် Gym Wear',
    bestForLabelEn: "Women's Yoga, Pilates & Gym Activewear",
    buildPrompt: () =>
      `A clean sunlit studio faceless neck-down try-on clip cropped strictly below the chin showing an athletic female model wearing the exact product from the reference image doing a smooth graceful side stretch and posture turn to highlight buttery-soft sculpting fit and flexible comfort while keeping the exact design, seams, colors, and logos unchanged.`,
  },
  {
    id: 'wnd_tennis_skirt_sporty_sway',
    number: 1186,
    name: "Women's Sporty Athleisure Sway",
    descMy: 'Tennis Skirt/Sport Dress နှင့် Athleisure ဝတ်စုံကို လန်းဆန်းစွာပြသသော Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Tennis Skirt၊ Sport Dress၊ Zip Active Top နှင့် Athleisure',
    bestForLabelEn: "Women's Tennis Skirts, Sport Dresses & Athleisure",
    buildPrompt: () =>
      `A fresh energetic faceless neck-down try-on video cropped below the neck showing a female model wearing the exact product from the reference image taking a light playful pivot in bright morning sunlight so crisp sporty lines and pleated movement look lively while preserving the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_cozy_loungewear_morning',
    number: 1187,
    name: "Women's Soft Pajama & Loungewear",
    descMy: 'ညအိပ်ဝတ်စုံနှင့် အိမ်နေရင်းဝတ်စုံ၏ နူးညံ့သက်တောင့်သက်သာရှိမှုကိုပြသသော Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် ညအိပ်ဝတ်စုံ၊ Silk Pajama၊ Loungewear Set နှင့် Robe',
    bestForLabelEn: "Women's Pajamas, Loungewear Sets & Homewear",
    buildPrompt: () =>
      `A peaceful morning faceless neck-down try-on shot cropped cleanly below the chin showing a female model wearing the exact product from the reference image beside a sunlit cream linen bed, smoothing the ultra-soft fabric gently to convey breathable sleep-in comfort while keeping the exact pattern, piping, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_soft_knit_touch_closeup',
    number: 1188,
    name: "Women's Plush Knit Touch Macro",
    descMy: 'Knit/Sweater အထည်သားနူးညံ့မှုကို လက်ဖြင့်ညင်သာစွာပွတ်ပြသော အမျိုးသမီး Neck-Down Close-Up ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cashmere Knit၊ Soft Sweater၊ Mohair Cardigan နှင့် ဆောင်းတွင်းဝတ်စုံ',
    bestForLabelEn: "Women's Soft Knits, Sweaters & Cozy Cardigans",
    buildPrompt: () =>
      `A tactile sensory faceless neck-down close-up cropped strictly below the chin showing a female model wearing the exact product from the reference image gently brushing her fingertips across the plush woven chest in warm diffused daylight to highlight cloud-soft non-itchy texture while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'wnd_coastal_resort_breeze',
    number: 1189,
    name: "Women's Beach & Resort Drape",
    descMy: 'ကမ်းခြေ/ခရီးသွားဝတ်စုံကို ရွှေရောင်နေရောင်နှင့် လေနုအေးအောက် Neck-Down လှပစွာပြသသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Beach ဂါဝန်၊ Resort Wear၊ Cover-Up နှင့် Vacation ဝတ်စုံများ',
    bestForLabelEn: "Women's Beach Dresses, Cover-Ups & Resort Wear",
    buildPrompt: () =>
      `A breezy coastal faceless neck-down try-on video cropped below the collarbone showing a female model wearing the exact product from the reference image standing on a sunlit white terrace with soft ocean-breeze motion rippling the airy fabric gracefully while keeping the exact garment cut, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_autumn_knit_balcony_warmth',
    number: 1190,
    name: "Women's Cozy Balcony Warm Light",
    descMy: 'ဝရန်တာနွေးထွေးသောနေရောင်အောက်တွင် အမျိုးသမီး Knitwear/Jacket ကို Neck-Down ပြသသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Sweater၊ Cardigan၊ Autumn Jacket နှင့် Cozy Layering ဖက်ရှင်',
    bestForLabelEn: "Women's Autumn Knits, Cardigans & Layers",
    buildPrompt: () =>
      `A warm golden-morning faceless neck-down try-on clip cropped below the chin showing a female model wearing the exact product from the reference image holding a warm ceramic cup near a sunlit balcony railing, shifting softly to reveal inviting textured drape while keeping the exact garment design, colors, and logos completely unchanged.`,
  },

  // 1191-1200: High-Converting TikTok Fit Proof, Texture & Hero Showcase
  {
    id: 'wnd_fabric_stretch_softness_proof',
    number: 1191,
    name: "Women's Stretch & Softness Proof",
    descMy: 'အထည်သားနူးညံ့ပြီး ရုန်းအားကောင်းကြောင်း လက်ဖြင့်ဆွဲပြသော အမျိုးသမီး Neck-Down TikTok Proof ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Stretch ဖြစ်သော အမျိုးသမီးဝတ် Top၊ ဂါဝန်၊ Leggings နှင့် ဘောင်းဘီ',
    bestForLabelEn: "Women's Stretch Tops, Dresses, Leggings & Pants",
    buildPrompt: () =>
      `A high-converting TikTok faceless neck-down proof clip cropped strictly below the chin showing a female model wearing the exact product from the reference image, gently pinching and stretching the side fabric slightly then releasing it to prove smooth elastic recovery and soft comfort while preserving the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'wnd_daylight_opacity_drape_check',
    number: 1192,
    name: "Women's True-Color Daylight Fit",
    descMy: 'သဘာဝနေရောင်စစ်စစ်အောက် အရောင်မှန်နှင့် အထည်သားသေသပ်မှုကိုပြသသော Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အရောင်လှပြီး အသားကောင်းသော အမျိုးသမီးဝတ် အင်္ကျီနှင့် ဂါဝန်အားလုံး',
    bestForLabelEn: "Women's True-Color Dresses, Blouses & Basics",
    buildPrompt: () =>
      `A crystal-clear natural-window-light faceless neck-down try-on video cropped below the chin showing a female model wearing the exact product from the reference image turning calmly under pure balanced daylight so true color accuracy, opaque lining quality, and smooth drape are clearly visible while keeping the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'wnd_finger_snap_tryon_pop',
    number: 1193,
    name: "Women's Finger-Snap Try-On Pop",
    descMy: 'လက်ဖျောက်တီးလိုက်တာနဲ့ အမျိုးသမီးဝတ်စုံအလှလေး ဝတ်ပြီးသားပြောင်းပြသော Neck-Down TikTok Hook',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'TikTok Shop Viral အမျိုးသမီးဝတ် ဂါဝန်/အင်္ကျီအားလုံး',
    bestForLabelEn: "All Viral Women's TikTok Shop Apparel",
    buildPrompt: () =>
      `A snappy viral TikTok faceless neck-down try-on reveal cropped strictly below the chin where a female model snaps her fingers in bright aesthetic room light and smoothly reveals herself wearing the exact product from the reference image with a gentle flattering turn while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_sunbeam_fabric_sweep',
    number: 1194,
    name: "Women's Sunbeam Texture Macro",
    descMy: 'နေရောင်တန်းအောက် အထည်သား၊ ဇာပန်းနှင့် ချုပ်ရိုးအနုစိတ်ကိုပြသသော Neck-Down Macro ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဇာအင်္ကျီ၊ Embroidery ဂါဝန်၊ Linen၊ Silk နှင့် အနုစိတ်အထည်များ',
    bestForLabelEn: "Women's Lace, Embroidered, Silk & Linen Wear",
    buildPrompt: () =>
      `A poetic macro faceless neck-down shot cropped strictly from shoulder to waist showing a female model wearing the exact product from the reference image as soft diagonal window sunbeams glide across the bodice, highlighting delicate weave, embroidery, or sheen while preserving the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_side_profile_waist_drape',
    number: 1195,
    name: "Women's Side-Profile Fit Check",
    descMy: 'ဘေးတိုက်ရှုထောင့်မှ ခါးအကျနှင့် ဂါဝန်/အင်္ကျီ Silhouette ကိုပြသသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ခါးကျဂါဝန်၊ Blouse၊ ဘောင်းဘီနှင့် Silhouette လှသောဝတ်စုံများ',
    bestForLabelEn: "Women's Tailored Dresses, Tops & Trousers",
    buildPrompt: () =>
      `A clean studio faceless neck-down try-on shot captured from a crisp side profile below the chin showing a female model wearing the exact product from the reference image against a warm cream plaster wall, pivoting smoothly to three-quarter front view to highlight flattering waist and hip drape while keeping the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'wnd_fitting_room_curtain_reveal',
    number: 1196,
    name: "Women's Fitting Room Reveal",
    descMy: 'အဝတ်လဲခန်းလိုက်ကာဖွင့်ထွက်လာပြီး မှန်ရှေ့ Fit စစ်ပြသော အမျိုးသမီး Neck-Down Try-On ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် Try-On Haul နှင့် Boutique New-Arrival အဝတ်အစား',
    bestForLabelEn: "Women's Try-On Hauls & Boutique Arrivals",
    buildPrompt: () =>
      `An authentic boutique-mirror faceless neck-down try-on clip cropped strictly below the chin showing a female model stepping smoothly out past a soft ivory linen fitting-room curtain wearing the exact product from the reference image, turning gracefully under flattering boutique light while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'wnd_sit_to_stand_crease_test',
    number: 1197,
    name: "Women's Sit-to-Stand Drape Test",
    descMy: 'ထိုင်ရာမှထရပ်ပြပြီး အဝတ်အစား မတွန့်ကြေဘဲ အကျလှကြောင်းပြသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Wrinkle-Free ဂါဝန်၊ ရုံးဝတ် Blouse၊ စကတ်နှင့် စတိုင်ဘောင်းဘီ',
    bestForLabelEn: "Women's Wrinkle-Free Dresses, Blouses & Pants",
    buildPrompt: () =>
      `A realistic wear-test faceless neck-down video cropped strictly below the neck showing a female model wearing the exact product from the reference image rising gracefully from a minimalist cream stool to a poised standing posture, demonstrating smooth wrinkle-resistant fall while preserving the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_golden_hour_terrace_sway',
    number: 1198,
    name: "Women's Golden Hour Sunset Sway",
    descMy: 'ညနေခင်းရွှေရောင်နေရောင်အောက်တွင် အမျိုးသမီးဝတ်စုံကို Neck-Down နွေးထွေးလှပစွာပြသသောပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Date-Night ဂါဝန်၊ Satin Top၊ Linen ဝတ်စုံနှင့် Summer ဖက်ရှင်',
    bestForLabelEn: "Women's Date-Night Dresses & Golden-Hour Chic",
    buildPrompt: () =>
      `A dreamy golden-hour faceless neck-down try-on shot cropped cleanly below the chin showing a female model wearing the exact product from the reference image swaying gently on a sunlit warm stone terrace as rich sunset rim light kisses the fabric edges while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_boutique_mirror_chic_step',
    number: 1199,
    name: "Women's OOTD Mirror Step-Back",
    descMy: 'မှန်ရှေ့မှ ခြေတစ်လှမ်းနောက်ဆုတ်ပြီး အဝတ်အစားတစ်ထည်လုံး Fit ကိုပြသော အမျိုးသမီး Neck-Down ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် OOTD ဂါဝန်၊ Co-ord Set၊ ဘောင်းဘီနှင့် ဖက်ရှင်အားလုံး',
    bestForLabelEn: "Women's Full-Outfit OOTD & Mirror Try-Ons",
    buildPrompt: () =>
      `A trendy OOTD faceless neck-down try-on clip cropped strictly below the chin showing a female model taking one graceful step back before an arched minimalist mirror wearing the exact product from the reference image in bright morning room light so full outfit proportions shine effortlessly while keeping the exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'wnd_womens_lookbook_master_orbit',
    number: 1200,
    name: "Women's 180° Neck-Down Hero Orbit",
    descMy: 'အမျိုးသမီးဝတ်စုံတစ်ထည်လုံးကို Neck-Down ဖြင့် ကင်မရာ 180° ချောမွေ့စွာပတ်ရိုက်ပြသော Hero ပုံစံ',
    styleCategory: 'womens_neckdown_tryon',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသမီးဝတ် Best-Seller Hero ဂါဝန်/အင်္ကျီ/ဝတ်စုံအားလုံး',
    bestForLabelEn: "All Women's Hero Apparel & Flagship Releases",
    buildPrompt: () =>
      `A cinema-grade faceless neck-down hero try-on shot cropped strictly below the chin as the camera orbits smoothly 180 degrees around a female model wearing the exact product from the reference image in luminous soft studio daylight, revealing front, side, and waist fit with boutique polish while keeping the exact garment design, texture, colors, and logos completely unchanged.`,
  },
];
