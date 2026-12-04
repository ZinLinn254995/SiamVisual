import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type ApparelParcelUnboxingPromptStyleId =
  | 'aunb_poly_mailer_tear_bed'
  | 'aunb_scissors_snip_parcel_pov'
  | 'aunb_frosted_ziplock_bag_slide'
  | 'aunb_cardboard_box_cutter_open'
  | 'aunb_overhead_bed_haul_unfold'
  | 'aunb_doorstep_parcel_carry_in'
  | 'aunb_desk_topdown_parcel_reveal'
  | 'aunb_tissue_paper_part_reveal'
  | 'aunb_folded_garment_lift_shake'
  | 'aunb_fabric_softness_squeeze_check'
  | 'aunb_seam_stitching_quality_zoom'
  | 'aunb_hangtag_reveal_flip'
  | 'aunb_collar_label_closeup_check'
  | 'aunb_first_impression_hanger_lift'
  | 'aunb_two_piece_set_dual_pullout'
  | 'aunb_heavyweight_hoodie_bag_pull'
  | 'aunb_denim_jeans_bundle_unroll'
  | 'aunb_crisp_tshirt_fold_snap'
  | 'aunb_flowy_dress_bag_bloom'
  | 'aunb_knit_sweater_fluff_unbox'
  | 'aunb_linen_shirt_crinkle_unfold'
  | 'aunb_activewear_pouch_stretch_check'
  | 'aunb_pajama_set_cozy_unbox'
  | 'aunb_jacket_zipper_test_unbox'
  | 'aunb_skirt_pleat_fan_unfold'
  | 'aunb_cargo_pants_pocket_inspect'
  | 'aunb_inner_lining_flip_proof'
  | 'aunb_fabric_breathability_light_hold'
  | 'aunb_true_color_window_daylight'
  | 'aunb_rug_floor_aesthetic_haul'
  | 'aunb_sofa_cushion_casual_unbox'
  | 'aunb_wooden_table_minimal_unbox'
  | 'aunb_asmr_polybag_crinkle_macro'
  | 'aunb_asmr_tape_peel_parcel_open'
  | 'aunb_asmr_zipper_pouch_glide'
  | 'aunb_asmr_fabric_brush_hand_sweep'
  | 'aunb_parcel_stack_pick_hero'
  | 'aunb_quick_snap_unfold_transition'
  | 'aunb_expectation_vs_real_unbox'
  | 'aunb_price_worth_quality_pinch'
  | 'aunb_pocket_depth_hand_test_unbox'
  | 'aunb_button_placket_detail_unbox'
  | 'aunb_elastic_waistband_pull_check'
  | 'aunb_cuff_ribbing_closeup_unbox'
  | 'aunb_unbox_to_closet_rack_hang'
  | 'aunb_unbox_to_flatlay_outfit_pair'
  | 'aunb_unbox_to_suitcase_pack_ready'
  | 'aunb_morning_sunbeam_bedroom_unbox'
  | 'aunb_cozy_night_lamp_parcel_haul'
  | 'aunb_tiktok_shop_viral_haul_finale';

export interface ApparelParcelUnboxingReadyMadePromptStyle {
  id: ApparelParcelUnboxingPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'apparel_parcel_unboxing';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const APPAREL_PARCEL_UNBOXING_READY_MADE_PROMPT_STYLES: ApparelParcelUnboxingReadyMadePromptStyle[] = [
  // 1201-1210: Classic Parcel Opening, Mailer & First Reveal POVs
  {
    id: 'aunb_poly_mailer_tear_bed',
    number: 1201,
    name: 'Apparel Poly Mailer Bed Tear',
    descMy: 'အိပ်ရာပေါ်တွင် အဝတ်အစားပါဆယ် Poly Mailer အိတ်ကို လက်ဖြင့်ဆွဲဖောက်ပြီး အထည်ကိုထုတ်ပြသသော TikTok Haul ပုံစံ',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'T-Shirt၊ ဂါဝန်၊ ရှပ်အင်္ကျီနှင့် Online ပါဆယ်အဝတ်အစားအားလုံး',
    bestForLabelEn: 'All Online Apparel Parcels & TikTok Shop Clothing',
    buildPrompt: () =>
      `A realistic first-person apparel unboxing video on a bright sunlit white linen bed where two hands tear open a matte courier poly mailer bag and smoothly slide out the neatly folded exact garment from the reference image, unfolding it in crisp natural daylight while preserving the exact clothing design, fabric texture, colors, stitching, and logos completely unchanged.`,
  },
  {
    id: 'aunb_scissors_snip_parcel_pov',
    number: 1202,
    name: 'Apparel Scissors Snip Parcel POV',
    descMy: 'ကတ်ကြေးလေးဖြင့် ပါဆယ်အိတ်အပေါ်ပိုင်းကို ညှပ်ဖွင့်ပြီး အဝတ်အစားထုတ်ပြသသော ရှင်းလင်းသည့် POV Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'နေ့စဉ်ဝတ် အင်္ကျီ၊ ဘောင်းဘီနှင့် ဖက်ရှင်ပါဆယ်များ',
    bestForLabelEn: 'Everyday Tops, Bottoms & Fashion Parcels',
    buildPrompt: () =>
      `A crisp top-down POV clothing unboxing clip where hands neatly snip the top edge of a shipping parcel bag with minimal aesthetic scissors and pull out the exact garment from the reference image onto a clean tabletop, unfolding the sleeves and front cleanly while keeping the exact garment silhouette, pattern, colors, and labels completely unchanged.`,
  },
  {
    id: 'aunb_frosted_ziplock_bag_slide',
    number: 1203,
    name: 'Frosted Garment Zip-Bag Slide',
    descMy: 'အဝတ်အစားထည့်သော Frosted Zip-Lock အိတ်ကို ဇစ်ဆွဲဖွင့်ပြီး အထည်ကို ချောမွေ့စွာဆွဲထုတ်ပြသသောပုံစံ',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Brand ပါသော T-Shirt၊ Hoodie၊ Activewear နှင့် ရှပ်အင်္ကျီများ',
    bestForLabelEn: 'Branded Tees, Hoodies, Activewear & Shirts',
    buildPrompt: () =>
      `A clean close-up apparel unboxing shot showing hands gliding open the slider on a frosted matte garment zip-lock pouch and smoothly pulling out the exact folded garment from the reference image, lifting it into soft studio daylight while preserving the exact fabric weave, colors, print, and brand tags unchanged.`,
  },
  {
    id: 'aunb_cardboard_box_cutter_open',
    number: 1204,
    name: 'Apparel Shipping Box Cutter Slice',
    descMy: 'ကတ်ထူပါဆယ်ဘူးကို ဓားလေးဖြင့် ခွဲဖွင့်ပြီး အတွင်းမှ အဝတ်အစားကို ဖွင့်ပြသသောပုံစံ',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဂျာကင်၊ Hoodie၊ ဝတ်စုံအစုံလိုက်နှင့် Box ပါဆယ်အဝတ်အစား',
    bestForLabelEn: 'Jackets, Hoodies, Outfit Sets & Boxed Apparel',
    buildPrompt: () =>
      `A tactile overhead clothing unboxing video where hands slice the seal tape of a neat kraft apparel shipping box with a mini ceramic box cutter, fold back the flaps, and lift out the exact garment from the reference image neatly nestled inside while keeping the exact clothing design, colors, and details completely unchanged.`,
  },
  {
    id: 'aunb_overhead_bed_haul_unfold',
    number: 1205,
    name: 'Overhead Bed Haul Full Unfold',
    descMy: 'အိပ်ရာပေါ်မှ အပေါ်စီးကင်မရာဖြင့် အဝတ်အစားကို ပါဆယ်မှထုတ်ပြီး အပြည့်အဝဖြန့်ခင်းပြသသော Haul Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဂါဝန်၊ အင်္ကျီအပွ၊ ဘောင်းဘီနှင့် အဝတ်အစား Haul ဗီဒီယိုများ',
    bestForLabelEn: 'Dresses, Oversized Tees, Pants & Haul Videos',
    buildPrompt: () =>
      `A bright overhead bedroom haul unboxing shot where hands open a freshly delivered clothing package on a beige duvet and unfold the exact garment from the reference image completely flat to reveal its full cut and silhouette, maintaining the exact garment proportions, colors, stitching, and logos completely unchanged.`,
  },
  {
    id: 'aunb_doorstep_parcel_carry_in',
    number: 1206,
    name: 'Doorstep Apparel Parcel Carry-In',
    descMy: 'အိမ်တံခါးဝမှ အဝတ်အစားပါဆယ်ကို ယူဝင်လာပြီး စားပွဲပေါ်တွင် ချက်ချင်းဖောက်ပြသသော UGC Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'TikTok Shop Delivery အဝတ်အစား ပါဆယ်အားလုံး',
    bestForLabelEn: 'TikTok Shop Fashion Deliveries & UGC Hauls',
    buildPrompt: () =>
      `An authentic UGC apparel unboxing sequence transitioning from hands picking up a fresh clothing courier parcel inside a sunlit entryway to opening it on a warm wooden console and lifting out the exact garment from the reference image, keeping the exact clothing design, colors, fabric texture, and logos intact and unchanged.`,
  },
  {
    id: 'aunb_desk_topdown_parcel_reveal',
    number: 1207,
    name: 'Clean Desk Top-Down Garment Unbox',
    descMy: 'သပ်ရပ်သော စားပွဲပေါ်တွင် အပေါ်စီးကင်မရာဖြင့် အဝတ်အစားပါဆယ်ကို သပ်သပ်ရပ်ရပ်ဖောက်ပြသသောပုံစံ',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'T-Shirt၊ Polo၊ ရှပ်အင်္ကျီနှင့် စကတ်များ',
    bestForLabelEn: 'Tees, Polos, Shirts & Skirts',
    buildPrompt: () =>
      `A minimalist top-down desk apparel unboxing video on a matte cream desk surface where hands open a clean shipping pouch, remove the neatly folded exact garment from the reference image, and open the folds symmetrically in bright diffused daylight while preserving the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_tissue_paper_part_reveal',
    number: 1208,
    name: 'Crisp Tissue Paper Garment Part',
    descMy: 'ပါဆယ်အတွင်းရှိ Tissue စက္ကူလွှာကို ဘေးနှစ်ဖက်သို့ ဖယ်ဖွင့်ပြီး အဝတ်အစားကို တဖြည်းဖြည်းပေါ်လာစေသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Local Brand အဝတ်အစား၊ ရှပ်အင်္ကျီနှင့် ဂါဝန်များ',
    bestForLabelEn: 'Local Fashion Brands, Shirts & Dresses',
    buildPrompt: () =>
      `A satisfying close-up clothing unboxing shot where hands peel off a small round seal sticker and gently part crisp white tissue paper inside an open apparel parcel to reveal the exact garment from the reference image folded neatly beneath, keeping the exact fabric texture, colors, and details completely unchanged.`,
  },
  {
    id: 'aunb_folded_garment_lift_shake',
    number: 1209,
    name: 'Unbox Lift & Gentle Shake-Out',
    descMy: 'ပါဆယ်မှထုတ်ပြီးနောက် အဝတ်အစားကို လေထဲမြှောက်၍ ဖြည်းညင်းစွာခါချကာ အထည်ကျပုံပြသသောပုံစံ',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဂါဝန်၊ ရှပ်အင်္ကျီ၊ Linen နှင့် အထည်ကျလှသောအဝတ်များ',
    bestForLabelEn: 'Dresses, Shirts, Linen & Flowy Garments',
    buildPrompt: () =>
      `A dynamic apparel unboxing clip where hands pull the exact garment from the reference image out of its parcel sleeve, hold it by the shoulders, and give one light graceful shake-out in soft natural light so the fabric drapes smoothly without distortion while keeping the exact garment cut, colors, and logos completely unchanged.`,
  },
  {
    id: 'aunb_fabric_softness_squeeze_check',
    number: 1210,
    name: 'Unbox Fabric Softness Pinch Test',
    descMy: 'ပါဆယ်ဖောက်ပြီး ချက်ချင်း အထည်သားနူးညံ့မှုနှင့် ထူထဲမှုကို လက်ဖြင့်ကိုင်စမ်းပြသသော Unboxing Proof',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cotton Tee၊ Knitwear၊ Hoodie နှင့် အသားကောင်းအဝတ်များ',
    bestForLabelEn: 'Cotton Tees, Knitwear, Hoodies & Soft Fabrics',
    buildPrompt: () =>
      `An honest close-up apparel unboxing proof shot where hands unpack the exact garment from the reference image from its clear pouch and gently pinch and rub the fabric between thumb and fingers to show real thickness and plush softness while preserving the exact knit texture, colors, and design completely unchanged.`,
  },

  // 1211-1220: Quality Inspection, Details & Garment-Specific Parcel Reveals
  {
    id: 'aunb_seam_stitching_quality_zoom',
    number: 1211,
    name: 'Unbox Stitching & Seam Quality Zoom',
    descMy: 'အဝတ်အစားပါဆယ်ဖောက်ပြီး ချုပ်ရိုးချုပ်သား သေသပ်မှုကို အနီးကပ် Macro ဆွဲပြသသော Trust-Building Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ချုပ်ရိုးသေသပ်သော ရှပ်၊ ဂျင်း၊ ဂျာကင်နှင့် Brand အဝတ်များ',
    bestForLabelEn: 'Quality-Stitched Shirts, Denim, Jackets & Apparel',
    buildPrompt: () =>
      `A detailed macro apparel unboxing inspection shot where hands open a clothing parcel, smooth out the exact garment from the reference image, and guide the camera closely along the neat shoulder seam and hem stitching in crisp daylight while preserving the exact garment construction, color, and details completely unchanged.`,
  },
  {
    id: 'aunb_hangtag_reveal_flip',
    number: 1212,
    name: 'Unbox Hangtag & Brand Tag Flip',
    descMy: 'ပါဆယ်ဖောက်ပြီး အဝတ်အစားတွင် တွဲလျက်ပါလာသော Hangtag လေးကို လက်ဖြင့်လှန်ပြသသော Brand New Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Hangtag ပါသော Brand New အဝတ်အစားအားလုံး',
    bestForLabelEn: 'Brand-New Tagged Apparel & Fashion Pieces',
    buildPrompt: () =>
      `A crisp apparel unboxing close-up showing hands removing the exact garment from the reference image out of its protective sleeve and lightly flipping the attached paper hangtag beside the fabric in clean natural lighting while keeping the exact garment design, colors, stitching, and logos intact and unchanged.`,
  },
  {
    id: 'aunb_collar_label_closeup_check',
    number: 1213,
    name: 'Unbox Neckline & Collar Check',
    descMy: 'အဝတ်အစားပါဆယ်ဖောက်ပြီး လည်ပင်းကော်လာပုံစံနှင့် အတွင်းတံဆိပ် သပ်ရပ်မှုကို အနီးကပ်စစ်ပြသသောပုံစံ',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'T-Shirt၊ Polo၊ ရှပ်အင်္ကျီနှင့် Sweater များ',
    bestForLabelEn: 'T-Shirts, Polos, Collared Shirts & Sweaters',
    buildPrompt: () =>
      `A clean apparel unboxing inspection clip where hands unpack the exact garment from the reference image on a sunlit table and smooth across the crisp ribbed neckline and collar structure to highlight clean finishing while keeping the exact garment design, colors, and original tags completely unchanged.`,
  },
  {
    id: 'aunb_first_impression_hanger_lift',
    number: 1214,
    name: 'Unbox Straight to Wooden Hanger',
    descMy: 'ပါဆယ်အိတ်ထဲမှ အဝတ်အစားကို ထုတ်ပြီး ချက်ချင်း သစ်သားချိတ်တွင် ချိတ်မြှောက်ပြသသော Clean Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ရှပ်အင်္ကျီ၊ ဂါဝန်၊ ဘလေဇာနှင့် ချိတ်ပြရန်သင့်တော်သောအဝတ်များ',
    bestForLabelEn: 'Shirts, Dresses, Blazers & Hanging Apparel',
    buildPrompt: () =>
      `A smooth apparel unboxing sequence where hands pull the exact garment from the reference image out of its parcel pouch, slip it neatly onto a natural wooden hanger, and lift it up against a bright cream bedroom wall to reveal the full silhouette while preserving the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_two_piece_set_dual_pullout',
    number: 1215,
    name: 'Two-Piece Outfit Set Parcel Pull',
    descMy: 'အပေါ်အောက် ဝတ်စုံအစုံလိုက်ကို ပါဆယ်ထဲမှ တစ်ထည်ချင်းစီ ဆွဲထုတ်ပြီး ယှဉ်ခင်းပြသသော Co-Ord Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Co-Ord Set၊ ညဝတ်ဝတ်စုံ၊ အားကစားဝတ်စုံအစုံလိုက်များ',
    bestForLabelEn: 'Two-Piece Co-Ord Sets, Lounge Sets & Matching Outfits',
    buildPrompt: () =>
      `A bright overhead apparel unboxing video where hands open a zipped delivery pouch on a clean white bed and pull out the exact matching garment set from the reference image, arranging the unfolded outfit neatly side by side in soft daylight while keeping the exact garment colors, fabric texture, and details unchanged.`,
  },
  {
    id: 'aunb_heavyweight_hoodie_bag_pull',
    number: 1216,
    name: 'Heavyweight Hoodie Parcel Unbox',
    descMy: 'အသားထူ Hoodie / Sweatshirt ကို ပါဆယ်အိတ်ထဲမှ ဆွဲထုတ်ပြီး ခေါင်းစွပ်နှင့်အထည်ထုထည်ကို ပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Hoodie၊ Sweatshirt၊ Fleece Pullover နှင့် Streetwear',
    bestForLabelEn: 'Heavyweight Hoodies, Sweatshirts & Streetwear',
    buildPrompt: () =>
      `A tactile streetwear apparel unboxing shot where hands open a matte frosted pouch and lift out the thick folded exact garment from the reference image onto a clean tabletop, unfolding the sleeves and hood to show substantial fabric weight while keeping the exact garment graphics, colors, and stitching completely unchanged.`,
  },
  {
    id: 'aunb_denim_jeans_bundle_unroll',
    number: 1217,
    name: 'Denim Jeans Parcel Unroll Reveal',
    descMy: 'ဂျင်းဘောင်းဘီ သို့မဟုတ် ဂျင်းဂျာကင်ကို ပါဆယ်မှထုတ်ပြီး အလိပ်ဖြည်ကာ ဂျင်းသားအရောင်ပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဂျင်းဘောင်းဘီ၊ ဂျင်းစကတ်နှင့် ဂျင်းဂျာကင်များ',
    bestForLabelEn: 'Denim Jeans, Denim Skirts & Denim Jackets',
    buildPrompt: () =>
      `A crisp overhead apparel unboxing clip where hands open a kraft parcel bag, lift out the rolled exact garment from the reference image, and unroll it cleanly across a warm timber surface to reveal the authentic weave, hardware, and wash while preserving the exact garment design, color, and details completely unchanged.`,
  },
  {
    id: 'aunb_crisp_tshirt_fold_snap',
    number: 1218,
    name: 'Crisp Graphic Tee Fold-to-Open',
    descMy: 'ခေါက်ထားသော T-Shirt ကို ပါဆယ်မှထုတ်ပြီး တစ်ချက်တည်း ဖြန့်ဖွင့်ကာ အရှေ့ဒီဇိုင်းပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Graphic T-Shirt၊ Oversized Tee နှင့် Basic Cotton Tee များ',
    bestForLabelEn: 'Graphic Tees, Oversized Tees & Cotton Basics',
    buildPrompt: () =>
      `A snappy apparel unboxing shot where hands slide the neatly folded exact garment from the reference image out of its protective poly sleeve on a bright table and smoothly unfold it open to display the clean front layout and print with zero distortion, keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_flowy_dress_bag_bloom',
    number: 1219,
    name: 'Flowy Dress Parcel Unfold Bloom',
    descMy: 'ဂါဝန်ကို ပါဆယ်အိတ်ထဲမှ ထုတ်ပြီး ဂါဝန်အနားစလေးများ ပွင့်ထွက်လာအောင် ဖြန့်ပြသသော Aesthetic Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Maxi Dress၊ Midi Dress၊ ပန်းပွင့်ဂါဝန်နှင့် ကိုရီးယားစတိုင်ဂါဝန်များ',
    bestForLabelEn: 'Flowy Dresses, Sundresses & Korean-Style Dresses',
    buildPrompt: () =>
      `A breezy sunlit bedroom apparel unboxing video where hands withdraw the exact garment from the reference image from its tidy delivery pouch and gracefully fan open the skirt and waist across a soft ivory bedspread, showcasing airy fabric drape while preserving the exact pattern, colors, and design completely unchanged.`,
  },
  {
    id: 'aunb_knit_sweater_fluff_unbox',
    number: 1220,
    name: 'Cozy Knit Sweater Parcel Fluff',
    descMy: 'သိုးမွှေး/Knitwear ဆွယ်တာကို ပါဆယ်ထဲမှထုတ်ပြီး နူးညံ့ပွယောင်းသော အထည်သားကို အနီးကပ်ပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cardigan၊ Knit Sweater နှင့် ဆောင်းရာသီအနွေးထည်များ',
    bestForLabelEn: 'Cardigans, Knit Sweaters & Cozy Winter Tops',
    buildPrompt: () =>
      `A warm cozy apparel unboxing close-up where hands open a clothing delivery bag on a cream knit throw and gently lift and fluff out the exact garment from the reference image, letting soft afternoon window light graze the tactile knit loops while keeping the exact garment color, pattern, and design completely unchanged.`,
  },

  // 1221-1230: Functional Feature Proofs & Real-Home Unboxing Settings
  {
    id: 'aunb_linen_shirt_crinkle_unfold',
    number: 1221,
    name: 'Breezy Linen Shirt Parcel Unfold',
    descMy: 'Linen ရှပ်အင်္ကျီကို ပါဆယ်မှထုတ်ပြီး သဘာဝ Linen အထည်သားနှင့် လေဝင်လေထွက်ကောင်းပုံပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Linen ရှပ်အင်္ကျီ၊ Linen ဘောင်းဘီနှင့် နွေရာသီအဝတ်များ',
    bestForLabelEn: 'Linen Shirts, Linen Trousers & Summer Wear',
    buildPrompt: () =>
      `A sunlit natural-aesthetic apparel unboxing shot where hands open a recyclable paper mailer on a pale oak table and unfold the exact garment from the reference image, gently smoothing the airy woven surface in warm daylight while preserving the exact garment design, texture, buttons, and colors completely unchanged.`,
  },
  {
    id: 'aunb_activewear_pouch_stretch_check',
    number: 1222,
    name: 'Activewear Unbox & Stretch Test',
    descMy: 'အားကစားဝတ်စုံကို ပါဆယ်အိတ်ထဲမှထုတ်ပြီး ချက်ချင်း အထည်ဆွဲဆန့်အား Stretch Test လုပ်ပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Gym Wear၊ Yoga Leggings၊ Sports Bra နှင့် Athletic Tees',
    bestForLabelEn: 'Activewear, Leggings, Sports Tops & Gym Sets',
    buildPrompt: () =>
      `A crisp functional apparel unboxing video where hands slide the exact garment from the reference image out of a matte zip pouch on a clean studio bench and gently tug a small section of fabric to prove smooth four-way stretch recovery while keeping the exact garment shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'aunb_pajama_set_cozy_unbox',
    number: 1223,
    name: 'Sleepwear & Loungewear Bed Unbox',
    descMy: 'ညဝတ်အင်္ကျီနှင့် အိမ်နေရင်းဝတ်စုံကို အိပ်ရာပေါ်တွင် ပါဆယ်ဖောက်ပြီး ပေါ့ပါးနူးညံ့ပုံပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ညဝတ်ဝတ်စုံ၊ Satin Pajama နှင့် Loungewear များ',
    bestForLabelEn: 'Pajama Sets, Sleepwear & Home Loungewear',
    buildPrompt: () =>
      `A relaxing golden-morning apparel unboxing clip on freshly made linen bedding where hands open a soft-touch delivery bag and unfold the exact garment from the reference image, letting a hand glide lightly over the smooth fabric while preserving the exact garment print, piping, colors, and details completely unchanged.`,
  },
  {
    id: 'aunb_jacket_zipper_test_unbox',
    number: 1224,
    name: 'Outerwear Unbox & Smooth Zip Test',
    descMy: 'ဂျာကင် သို့မဟုတ် Windbreaker ကို ပါဆယ်ဖောက်ပြီး ဇစ်ချောမွေ့မှုကို အနီးကပ်ဆွဲစမ်းပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဂျာကင်၊ Bomber၊ Windbreaker နှင့် Zip Hoodie များ',
    bestForLabelEn: 'Jackets, Bombers, Windbreakers & Zip Hoodies',
    buildPrompt: () =>
      `A sharp detail-focused apparel unboxing video where hands unpack the exact garment from the reference image from a protective shipping bag onto a clean table and smoothly glide the front closure hardware up and down to showcase build quality while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_skirt_pleat_fan_unfold',
    number: 1225,
    name: 'Skirt Parcel Unbox & Pleat Fan',
    descMy: 'စကတ်ကို ပါဆယ်ထဲမှထုတ်ပြီး အတွန့်အခေါက်နှင့် ခါးပုံစံလှပမှုကို ဖြန့်ပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Pleated Skirt၊ Mini Skirt၊ Midi Skirt နှင့် ဂါဝန်အောက်ပိုင်းများ',
    bestForLabelEn: 'Pleated Skirts, Mini Skirts & Midi Skirts',
    buildPrompt: () =>
      `A clean overhead apparel unboxing video where hands remove the exact garment from the reference image from a clear sleeve on a bright cream surface and softly fan out the lower drape to highlight crisp construction and shape while keeping the exact garment silhouette, colors, and texture completely unchanged.`,
  },
  {
    id: 'aunb_cargo_pants_pocket_inspect',
    number: 1226,
    name: 'Trousers Unbox & Cut Inspect',
    descMy: 'ဘောင်းဘီကို ပါဆယ်ဖောက်ပြီး ခါးသား၊ အိတ်ကပ်နှင့် ခြေထောက်အကျယ် Cut ကို ဖြန့်ပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cargo ဘောင်းဘီ၊ Wide-Leg Pants၊ Chino နှင့် Slacks များ',
    bestForLabelEn: 'Cargo Pants, Wide-Leg Trousers & Chinos',
    buildPrompt: () =>
      `A practical overhead apparel unboxing clip where hands open a shipping pouch, lay out the exact garment from the reference image full-length on a clean light-wood floor rug, and briefly show the waistband and pocket construction while preserving the exact garment cut, stitching, and colors completely unchanged.`,
  },
  {
    id: 'aunb_inner_lining_flip_proof',
    number: 1227,
    name: 'Unbox Inner Lining & Finish Proof',
    descMy: 'ပါဆယ်ဖောက်ပြီး အဝတ်အစားအတွင်းသားချုပ်ပုံနှင့် Lining ပါဝင်မှုကို လှန်ပြသသော ယုံကြည်မှုတိုး Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဘလေဇာ၊ ဂါဝန်၊ စကတ်၊ ဂျာကင်နှင့် အတွင်းသားကောင်းသောအဝတ်များ',
    bestForLabelEn: 'Blazers, Lined Dresses, Skirts & Outerwear',
    buildPrompt: () =>
      `A trust-building apparel unboxing shot where hands remove the exact garment from the reference image from its delivery wrap, display the front cleanly, and gently turn back one corner to reveal neat interior finishing and lining before smoothing it back flat with the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_fabric_breathability_light_hold',
    number: 1228,
    name: 'Unbox Window Opacity & Weave Check',
    descMy: 'ပါဆယ်ဖောက်ပြီး အဝတ်အစားကို ပြတင်းပေါက်အလင်းရှေ့မြှောက်၍ အထည်ပါး/ထူ အနေအထားစစ်ပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အဖြူရောင်အင်္ကျီ၊ Chiffon၊ Linen နှင့် နွေရာသီအထည်များ',
    bestForLabelEn: 'White Tops, Chiffon, Linen & Summer Fabrics',
    buildPrompt: () =>
      `An informative apparel unboxing video where hands unpack the exact garment from the reference image from its shipping pouch and hold it briefly up beside soft sunlit window light to honestly demonstrate fabric density and breathability while preserving the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'aunb_true_color_window_daylight',
    number: 1229,
    name: 'Unbox True-Color Daylight Proof',
    descMy: 'ပါဆယ်ဖောက်ပြီး သဘာဝနေရောင်အောက်တွင် အဝတ်အစား၏ အရောင်အမှန်ကို မပြောင်းလဲဘဲ ပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အရောင်လှသော Pastel၊ Earth-Tone နှင့် Fashion Apparel အားလုံး',
    bestForLabelEn: 'Pastel, Earth-Tone & Color-Sensitive Apparel',
    buildPrompt: () =>
      `A color-accurate natural-daylight apparel unboxing video beside a bright window where hands open a courier bag and unfold the exact garment from the reference image on a neutral beige cloth, showing true-to-life color tone with zero harsh filters while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_rug_floor_aesthetic_haul',
    number: 1230,
    name: 'Boucle Rug Floor Apparel Haul',
    descMy: 'အိမ်ကြမ်းပြင် Boucle ကော်ဇောလှလှပေါ်တွင် ပါဆယ်ဖောက်ပြီး အဝတ်အစားဖြန့်ခင်းပြသသော Aesthetic Haul',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Streetwear၊ ဂါဝန်၊ Oversized Tee နှင့် TikTok Haul များ',
    bestForLabelEn: 'Streetwear, Dresses, Oversized Tops & Hauls',
    buildPrompt: () =>
      `An aesthetic lifestyle apparel unboxing shot filmed from above a plush cream woven floor rug where hands open a fashion parcel and spread out the exact garment from the reference image smoothly in warm morning sunlight, keeping the exact garment silhouette, colors, texture, and logos completely unchanged.`,
  },

  // 1231-1240: ASMR Sensory Apparel Unboxings & Cozy Lifestyle Angles
  {
    id: 'aunb_sofa_cushion_casual_unbox',
    number: 1231,
    name: 'Cozy Sofa Casual Clothing Unbox',
    descMy: 'ဧည့်ခန်းဆိုဖာပေါ်တွင် သက်တောင့်သက်သာ ပါဆယ်ဖောက်ပြီး အဝတ်အစားထုတ်ကြည့်သည့် Relatable UGC ပုံစံ',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'နေ့စဉ်ဝတ် Casual Wear၊ Hoodie နှင့် Loungewear များ',
    bestForLabelEn: 'Casual Everyday Wear, Hoodies & Loungewear',
    buildPrompt: () =>
      `A relatable UGC apparel unboxing video set on a warm beige linen sofa where hands open a fresh clothing delivery package and pull out the exact garment from the reference image, holding it up naturally to inspect the front in soft living-room daylight while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_wooden_table_minimal_unbox',
    number: 1232,
    name: 'Warm Oak Table Minimal Apparel Unbox',
    descMy: 'သစ်သားစားပွဲသန့်သန့်ပေါ်တွင် Minimalist စတိုင်ဖြင့် အဝတ်အစားပါဆယ်ဖောက်ပြသသောပုံစံ',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Minimalist ဖက်ရှင်၊ ရှပ်အင်္ကျီ၊ Polo နှင့် Earth-Tone အဝတ်များ',
    bestForLabelEn: 'Minimalist Fashion, Shirts, Polos & Earth-Tone Wear',
    buildPrompt: () =>
      `A calm minimalist apparel unboxing shot on a clean light-oak dining table where hands neatly unseal a matte parcel bag, slide out the exact garment from the reference image, and unfold it with deliberate slow movements in natural window light while preserving the exact garment colors, fabric grain, and logos unchanged.`,
  },
  {
    id: 'aunb_asmr_polybag_crinkle_macro',
    number: 1233,
    name: 'ASMR Garment Bag Crinkle Unbox',
    descMy: 'အဝတ်အစားအိတ်ဖွင့်သံနှင့် အထည်ထုတ်သံကို အာရုံခံစားရစေမည့် အနီးကပ် ASMR Unboxing ပုံစံ',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ASMR ကြိုက်သူများအတွက် အဝတ်အစား ပါဆယ်အားလုံး',
    bestForLabelEn: 'ASMR Apparel Unboxings & Crisp Packaged Clothing',
    buildPrompt: () =>
      `An intimate macro ASMR apparel unboxing video focusing closely on hands peeling the crisp adhesive strip of a clear garment sleeve and slowly drawing out the exact garment from the reference image with tactile precision in soft side lighting while preserving the exact garment weave, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_asmr_tape_peel_parcel_open',
    number: 1234,
    name: 'ASMR Box Tape Peel Clothing Reveal',
    descMy: 'ပါဆယ်ဘူးတိပ်ကို ဖြည်းညင်းစွာခွာဖွင့်ပြီး အတွင်းမှအဝတ်အစားကို ဖော်ပြသသော ASMR Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Box ဖြင့်ပို့သော ဖက်ရှင်အဝတ်အစားနှင့် ဝတ်စုံများ',
    bestForLabelEn: 'Boxed Apparel Parcels & Fashion Deliveries',
    buildPrompt: () =>
      `A soothing macro ASMR clothing unboxing clip showing hands peeling paper packing tape cleanly off a kraft apparel box, parting the inner wrap, and revealing the neatly folded exact garment from the reference image in warm studio light while keeping the exact garment texture, colors, and details completely unchanged.`,
  },
  {
    id: 'aunb_asmr_zipper_pouch_glide',
    number: 1235,
    name: 'ASMR Slider Pouch Slow Glide Unbox',
    descMy: 'Frosted Zip-Lock အဝတ်အိတ်၏ ဇစ်ကို ဖြည်းဖြည်းချင်းဆွဲဖွင့်ပြီး အထည်ထုတ်ပြသသော ASMR Macro Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Zip-Bag ဖြင့်ထုပ်ပိုးသော Streetwear၊ Activewear နှင့် Brand အဝတ်များ',
    bestForLabelEn: 'Zip-Pouch Streetwear, Activewear & Branded Apparel',
    buildPrompt: () =>
      `A crisp ASMR close-up apparel unboxing video where fingertips slowly slide open the smooth zipper track of a translucent frosted clothing pouch and glide out the exact garment from the reference image onto a clean linen surface while keeping the exact garment fabric, colors, stitching, and logos completely unchanged.`,
  },
  {
    id: 'aunb_asmr_fabric_brush_hand_sweep',
    number: 1236,
    name: 'ASMR Unbox Hand-Over-Fabric Sweep',
    descMy: 'ပါဆယ်ဖောက်ပြီး အဝတ်အစားမျက်နှာပြင်ပေါ်သို့ လက်ဖဝါးဖြင့် ဖြည်းညင်းစွာသပ်ပြသသော Sensory Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Velvet၊ Satin၊ Cotton၊ Knit နှင့် အထည်သားထူးခြားသောအဝတ်များ',
    bestForLabelEn: 'Textured Cotton, Satin, Knit & Soft-Touch Apparel',
    buildPrompt: () =>
      `A sensory ASMR apparel unboxing close-up where hands unfold the exact garment from the reference image out of its parcel wrap and slowly sweep an open palm across the fabric surface to emphasize tactile quality in soft directional light while preserving the exact garment texture, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_parcel_stack_pick_hero',
    number: 1237,
    name: 'Haul Stack Pick & Hero Garment Unbox',
    descMy: 'ပါဆယ်အထုပ်လေးများစုပုံထားသည့်ထဲမှ အဓိကပါဆယ်ကို ရွေးဖောက်ပြီး အဝတ်အစားထုတ်ပြသသော TikTok Haul Hook',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'TikTok Shop Haul နှင့် Bestseller အဝတ်အစားများ',
    bestForLabelEn: 'TikTok Shop Clothing Hauls & Viral Fashion Finds',
    buildPrompt: () =>
      `An engaging TikTok haul apparel unboxing shot starting with a neat stack of soft courier parcels on a sunlit bed, where hands pick the top hero package, open it smoothly, and unveil the exact garment from the reference image completely unfolded while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_quick_snap_unfold_transition',
    number: 1238,
    name: 'Finger-Snap Parcel-to-Unfold Reveal',
    descMy: 'ပါဆယ်အိတ်ပေါ် လက်ဖျောက်တစ်ချက်တီးလိုက်သည်နှင့် အဝတ်အစားအပြည့်အဝဖြန့်ခင်းပြီးသားဖြစ်သွားသော Viral Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Scroll-Stopping TikTok နှင့် Reels ဖက်ရှင် Unboxing များ',
    bestForLabelEn: 'Viral TikTok & Reels Apparel Transitions',
    buildPrompt: () =>
      `A snappy viral-style overhead apparel unboxing video where a closed clothing parcel sits on a clean cream bedsheet, a hand snaps fingers cleanly over it, and the frame seamlessly reveals the exact garment from the reference image freshly unfolded in crisp symmetry with the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_expectation_vs_real_unbox',
    number: 1239,
    name: 'Honest First-Look Parcel Reveal',
    descMy: 'Online မှမှာထားသော အဝတ်အစားကို တကယ်ရောက်လာသည့်အတိုင်း ပွင့်ပွင့်လင်းလင်းဖောက်ပြသသော Real Review Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Customer Trust တိုးစေမည့် Real-Life ဖက်ရှင်အဝတ်အစားများ',
    bestForLabelEn: 'Honest Review & Real-Delivery Fashion Clips',
    buildPrompt: () =>
      `An authentic handheld-feel apparel unboxing review clip in natural bedroom daylight where hands tear open a real delivery mailer, pull out the exact garment from the reference image, and hold it cleanly toward the camera showing true drape and construction while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_price_worth_quality_pinch',
    number: 1240,
    name: 'Value-Proof Heavy Fabric Unbox',
    descMy: 'ဈေးနှုန်းနှင့်တန်အောင် အထည်သားထူထဲသပ်ရပ်မှုကို ပါဆယ်ဖောက်ပြရင်း သက်သေပြသော Conversion Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဈေးတန်ပြီး အရည်အသွေးကောင်းသော TikTok Shop အဝတ်အစားများ',
    bestForLabelEn: 'High-Value TikTok Shop Apparel & Everyday Basics',
    buildPrompt: () =>
      `A persuasive detail-rich apparel unboxing video where hands unpack the exact garment from the reference image from a shipping bag, fold back the sleeve cuff and hem in crisp daylight to highlight dense weave and clean overlock finish while keeping the exact garment design, colors, and logos completely unchanged.`,
  },

  // 1241-1250: Detail Tests, Post-Unbox Styling & Viral Haul Finales
  {
    id: 'aunb_pocket_depth_hand_test_unbox',
    number: 1241,
    name: 'Unbox Pocket Depth Hand Check',
    descMy: 'အဝတ်အစားပါဆယ်ဖောက်ပြီး အိတ်ကပ်အနက်နှင့် သုံးရလွယ်ကူမှုကို လက်ထည့်စမ်းပြသသော Practical Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အိတ်ကပ်ပါသော ဘောင်းဘီ၊ ဂါဝန်၊ ဂျာကင်နှင့် Hoodie များ',
    bestForLabelEn: 'Pants, Pocket Dresses, Jackets & Hoodies',
    buildPrompt: () =>
      `A helpful practical apparel unboxing clip where hands open a clothing parcel on a clean table, lay out the exact garment from the reference image, and smoothly slide a hand into its pocket area to demonstrate real everyday utility while keeping the exact garment shape, colors, stitching, and logos completely unchanged.`,
  },
  {
    id: 'aunb_button_placket_detail_unbox',
    number: 1242,
    name: 'Unbox Button & Placket Macro Check',
    descMy: 'ရှပ်အင်္ကျီ/ကာဒီဂန် ပါဆယ်ဖောက်ပြီး ကြယ်သီးတန်းနှင့် အနားသပ်လက်ရာကို အနီးကပ်ပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ရှပ်အင်္ကျီ၊ Cardigan၊ Polo နှင့် ကြယ်သီးပါသော ဂါဝန်များ',
    bestForLabelEn: 'Button-Down Shirts, Cardigans, Polos & Dresses',
    buildPrompt: () =>
      `A clean macro apparel unboxing video where hands remove the exact garment from the reference image from its folded parcel sleeve and lightly trace along the front button placket or collar closure in soft natural daylight while keeping the exact garment design, buttons, colors, and logos completely unchanged.`,
  },
  {
    id: 'aunb_elastic_waistband_pull_check',
    number: 1243,
    name: 'Unbox Waistband Stretch Comfort Check',
    descMy: 'ဘောင်းဘီ/စကတ် ပါဆယ်ဖောက်ပြီး ခါးသားသက်တောင့်သက်သာ ဆွဲဆန့်နိုင်ပုံကို ပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ခါးသားရေကြိုးပါသော ဘောင်းဘီ၊ စကတ်၊ ဂါဝန်နှင့် Loungewear များ',
    bestForLabelEn: 'Elastic-Waist Pants, Skirts, Joggers & Loungewear',
    buildPrompt: () =>
      `A clear overhead apparel unboxing demo where hands unpack the exact garment from the reference image from a delivery pouch onto a bright white sheet and gently pull the waistband slightly outward and back to prove comfortable fit flexibility while keeping the exact garment cut, colors, and details unchanged.`,
  },
  {
    id: 'aunb_cuff_ribbing_closeup_unbox',
    number: 1244,
    name: 'Unbox Sleeve Cuff & Hem Close-Up',
    descMy: 'ပါဆယ်ဖောက်ပြီး လက်ကောက်ဝတ် Ribbing နှင့် အောက်နားသပ် ချုပ်ပုံကို အနီးကပ်စစ်ပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Hoodie၊ Sweater၊ လက်ရှည်အင်္ကျီနှင့် ဂျာကင်များ',
    bestForLabelEn: 'Hoodies, Sweaters, Long-Sleeve Tops & Jackets',
    buildPrompt: () =>
      `A refined close-up apparel unboxing clip where hands take the exact garment from the reference image out of its clear shipping bag, unfold the sleeves neatly, and hold the sleeve cuff and lower hem toward soft daylight to highlight neat tailoring while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_unbox_to_closet_rack_hang',
    number: 1245,
    name: 'Unbox-to-Wardrobe Rack Hang',
    descMy: 'ပါဆယ်ဖောက်ပြီး အဝတ်အစားကို ချက်ချင်း အဝတ်တန်းပေါ်တင်ချိတ်ကာ ဗီရိုအလှနှင့်တွဲပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'နေ့စဉ်ဝတ် ဖက်ရှင်အဝတ်အစားနှင့် Capsule Wardrobe များ',
    bestForLabelEn: 'Capsule Wardrobe Apparel & Everyday Fashion',
    buildPrompt: () =>
      `A smooth aesthetic apparel unboxing sequence where hands pull the exact garment from the reference image from a tidy shipping parcel, place it on a slim matte hanger, and slide it onto a sunlit minimalist bedroom clothing rack while keeping the exact garment silhouette, colors, texture, and logos unchanged.`,
  },
  {
    id: 'aunb_unbox_to_flatlay_outfit_pair',
    number: 1246,
    name: 'Unbox Into Styled Outfit Flatlay',
    descMy: 'ပါဆယ်ဖောက်ထုတ်လိုက်သော အဝတ်အစားကို အိပ်ရာပေါ်တွင် အိတ်၊ မျက်မှန်တို့နှင့် တွဲဖက် Flatlay ခင်းပြသသော Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'OOTD တွဲဝတ်ပြရန် အင်္ကျီ၊ ဂါဝန်၊ စကတ်နှင့် ဘောင်းဘီများ',
    bestForLabelEn: 'OOTD Tops, Dresses, Skirts & Styling Pieces',
    buildPrompt: () =>
      `A curated overhead apparel unboxing video where hands open a fashion delivery pouch on a crisp white duvet and smoothly unfold the exact garment from the reference image beside minimal sunglasses and a neutral tote for an instant outfit flatlay while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_unbox_to_suitcase_pack_ready',
    number: 1247,
    name: 'Vacation Haul Unbox & Pack Check',
    descMy: 'ခရီးသွားရန်မှာထားသော အဝတ်အစားကို ပါဆယ်ဖောက်ပြီး ခရီးဆောင်အိတ်ဘေးတွင် ဖြန့်ပြသသော Vacation Haul Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ခရီးသွားဂါဝန်၊ Resort Linen နှင့် Vacation Outfit များ',
    bestForLabelEn: 'Vacation Dresses, Resort Linen & Travel Outfits',
    buildPrompt: () =>
      `A cheerful travel-haul apparel unboxing video beside an open cream carry-on suitcase where hands open a shipping mailer, unfold the exact garment from the reference image smoothly in warm sunlight, and showcase its easy-pack lightweight drape while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_morning_sunbeam_bedroom_unbox',
    number: 1248,
    name: 'Morning Sunbeam Window Parcel Unbox',
    descMy: 'မနက်ခင်းနေရောင်ခြည်တန်းကျနေသော အခန်းထဲတွင် အဝတ်အစားပါဆယ်ကို အေးအေးဆေးဆေးဖောက်ပြသသော Aesthetic Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ကိုရီးယားစတိုင်ဖက်ရှင်၊ Linen နှင့် Aesthetic အဝတ်အစားများ',
    bestForLabelEn: 'Korean-Style Fashion, Linen & Soft Aesthetic Wear',
    buildPrompt: () =>
      `A serene morning-light apparel unboxing shot with soft window shadow stripes falling across a cream linen bed as hands unseal a tidy parcel bag and unfold the exact garment from the reference image gently into the sunbeam while keeping the exact garment cut, fabric weave, colors, and logos completely unchanged.`,
  },
  {
    id: 'aunb_cozy_night_lamp_parcel_haul',
    number: 1249,
    name: 'Cozy Warm-Lamp Evening Parcel Unbox',
    descMy: 'ညနေခင်းမီးအိမ်အလင်းနွေးနွေးအောက်တွင် အိမ်ပြန်ရောက်ချိန် ပါဆယ်ဖောက်ပြသသော Cozy Clothing Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ညဝတ်ဝတ်စုံ၊ Knitwear၊ Hoodie နှင့် Cozy အဝတ်အစားများ',
    bestForLabelEn: 'Loungewear, Knitwear, Hoodies & Cozy Apparel',
    buildPrompt: () =>
      `A warm evening bedroom apparel unboxing clip lit by a soft bedside lamp and clean fill light where hands snip open a courier parcel on a cozy duvet and unfold the exact garment from the reference image smoothly, highlighting rich natural texture while preserving the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'aunb_tiktok_shop_viral_haul_finale',
    number: 1250,
    name: 'Viral Apparel Haul Master Unboxing',
    descMy: 'ပါဆယ်ဖောက်ခြင်း၊ အထည်ဖြန့်ပြခြင်းနှင့် အသားအနီးကပ်ပြသခြင်းတို့ကို တစ်ဆက်တည်းချောမွေ့စွာပြသသော Hero Unboxing',
    styleCategory: 'apparel_parcel_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'TikTok Shop နှင့် Reels အတွက် Bestseller အဝတ်အစားအားလုံး',
    bestForLabelEn: 'All Bestselling Apparel & High-Converting Fashion Ads',
    buildPrompt: () =>
      `A high-converting commercial-clean apparel unboxing video where hands smoothly open a crisp fashion parcel on a sunlit cream table, lift and unfold the exact garment from the reference image to full display, and briefly tilt the fabric into soft light to show real drape while preserving the exact garment design, colors, and logos unchanged.`,
  },
];
