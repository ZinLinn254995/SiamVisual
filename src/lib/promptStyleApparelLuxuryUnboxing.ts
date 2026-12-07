import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type ApparelLuxuryUnboxingPromptStyleId =
  | 'blux_magnetic_fashion_box_open'
  | 'blux_satin_ribbon_bow_untie'
  | 'blux_wax_seal_tissue_part'
  | 'blux_cotton_dustbag_drawstring_pull'
  | 'blux_garment_carrier_zip_reveal'
  | 'blux_boutique_shopping_bag_lift'
  | 'blux_velvet_drawer_box_slide'
  | 'blux_marble_counter_boutique_unbox'
  | 'blux_silk_tissue_layered_fold_open'
  | 'blux_gold_foil_sleeve_garment_pull'
  | 'blux_paris_atelier_hatbox_reveal'
  | 'blux_linen_keepsake_trunk_open'
  | 'blux_thankyou_card_to_garment_reveal'
  | 'blux_grosgrain_ribbon_slow_glide'
  | 'blux_frosted_acrylic_box_lift'
  | 'blux_champagne_silk_lined_box'
  | 'blux_tailored_blazer_suitbag_unbox'
  | 'blux_cashmere_knit_cedar_box_open'
  | 'blux_silk_dress_ivory_box_bloom'
  | 'blux_evening_gown_tiered_box_reveal'
  | 'blux_designer_shirt_collar_card_unbox'
  | 'blux_luxury_denim_canvas_pouch_unbox'
  | 'blux_atelier_hanger_velvet_lift'
  | 'blux_white_glove_couture_unbox'
  | 'blux_sunlit_travertine_table_unbox'
  | 'blux_parisian_apartment_parquet_unbox'
  | 'blux_hotel_suite_bed_boutique_unbox'
  | 'blux_dressing_room_vanity_unbox'
  | 'blux_minimal_monochrome_box_open'
  | 'blux_botanical_dried_flower_gift_unbox'
  | 'blux_bridal_pearl_tissue_unbox'
  | 'blux_holiday_red_ribbon_apparel_gift'
  | 'blux_birthday_gift_wrap_garment_open'
  | 'blux_couples_matching_giftbox_unbox'
  | 'blux_unbox_to_brass_rack_presentation'
  | 'blux_unbox_to_garment_steamer_prep'
  | 'blux_unbox_care_guide_card_reveal'
  | 'blux_embossed_paper_wrap_peel'
  | 'blux_suede_pouch_apparel_slide'
  | 'blux_mirror_tray_boutique_unbox'
  | 'blux_editorial_shadow_play_box_open'
  | 'blux_slowmo_ribbon_flutter_unbox'
  | 'blux_golden_hour_terrace_boutique_unbox'
  | 'blux_private_showroom_table_unbox'
  | 'blux_minimal_kraft_eco_boutique_unbox'
  | 'blux_scented_sachet_wardrobe_unbox'
  | 'blux_handwritten_note_apparel_unbox'
  | 'blux_overhead_symmetry_luxury_box'
  | 'blux_flagship_vip_client_unbox'
  | 'blux_couture_atelier_grand_unboxing';

export interface ApparelLuxuryUnboxingReadyMadePromptStyle {
  id: ApparelLuxuryUnboxingPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'apparel_luxury_unboxing';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const APPAREL_LUXURY_UNBOXING_READY_MADE_PROMPT_STYLES: ApparelLuxuryUnboxingReadyMadePromptStyle[] = [
  // 1251-1260: Signature Boutique Boxes, Ribbons & Atelier Packaging
  {
    id: 'blux_magnetic_fashion_box_open',
    number: 1251,
    name: 'Magnetic Fashion Box Apparel Unbox',
    descMy: 'သံလိုက်အဖုံးပါ Luxury ဖက်ရှင်ဘူးကို ဖွင့်လိုက်ပြီး အထဲမှအဝတ်အစားကို ခန့်ညားစွာဖော်ပြသသော Boutique Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Premium ဂါဝန်၊ ရှပ်အင်္ကျီ၊ Knitwear နှင့် Local Brand အဝတ်အစားများ',
    bestForLabelEn: 'Premium Dresses, Shirts, Knitwear & Fashion Brands',
    buildPrompt: () =>
      `A luxury boutique apparel unboxing video on a sunlit ivory marble table where hands smoothly lift the magnetic flip-lid of a matte cream rigid fashion box, part crisp translucent tissue paper, and reveal the neatly folded exact garment from the reference image while keeping the exact garment design, fabric weave, colors, and logos completely unchanged.`,
  },
  {
    id: 'blux_satin_ribbon_bow_untie',
    number: 1252,
    name: 'Satin Ribbon Bow Apparel Unbox',
    descMy: 'ဖဲကြိုးချည်ထားသော ဖက်ရှင်လက်ဆောင်ဘူးကို ဖြည်းညင်းစွာဖြည်ဖွင့်ပြီး အဝတ်အစားထုတ်ပြသသော Luxury Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'လက်ဆောင်ပေးရန် ဂါဝန်၊ Silk ရှပ်နှင့် Boutique ဝတ်စုံများ',
    bestForLabelEn: 'Gift-Ready Dresses, Silk Shirts & Boutique Apparel',
    buildPrompt: () =>
      `An elegant close-up apparel unboxing clip where hands delicately pull one end of a champagne satin ribbon bow tied around a matte boutique clothing box, lift the lid cleanly, and unveil the exact garment from the reference image folded inside in soft editorial daylight while keeping the exact garment colors, design, and logos unchanged.`,
  },
  {
    id: 'blux_wax_seal_tissue_part',
    number: 1253,
    name: 'Wax-Sealed Tissue Couture Unbox',
    descMy: 'ဖယောင်းတံဆိပ်ကပ်ထားသော Tissue စက္ကူလွှာကို ဖွင့်လှစ်ပြီး အဝတ်အစားကို ခမ်းနားစွာပြသသော Atelier Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Designer ဖက်ရှင်၊ ပွဲတက်ဂါဝန်နှင့် Atelier အဝတ်အစားများ',
    bestForLabelEn: 'Designer Fashion, Occasion Dresses & Atelier Pieces',
    buildPrompt: () =>
      `A refined editorial apparel unboxing shot where hands gently lift an embossed gold wax seal holding crisp ivory tissue wrap inside a boutique clothing box and fold back the layers to reveal the exact garment from the reference image in warm gallery lighting while preserving the exact garment texture, colors, and details unchanged.`,
  },
  {
    id: 'blux_cotton_dustbag_drawstring_pull',
    number: 1254,
    name: 'Cotton Dust-Bag Garment Unbox',
    descMy: 'ချည်သား Dust-Bag ကြိုးဆွဲအိတ်ကို ဖြည်ဖွင့်ပြီး အဝတ်အစားကို သပ်ရပ်စွာဆွဲထုတ်ပြသသော Quiet-Luxury Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Quiet-Luxury Knitwear၊ Linen၊ ရှပ်နှင့် Designer အဝတ်များ',
    bestForLabelEn: 'Quiet-Luxury Knitwear, Linen, Shirts & Designer Wear',
    buildPrompt: () =>
      `A serene quiet-luxury apparel unboxing video on a warm travertine console where hands loosen the woven drawstrings of an unbleached organic cotton garment dust bag and smoothly withdraw the exact garment from the reference image, unfolding it in soft natural light while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_garment_carrier_zip_reveal',
    number: 1255,
    name: 'Boutique Garment Bag Zip Reveal',
    descMy: 'အဝတ်အစားချိတ်ထည့်သော Boutique Garment Carrier ဇစ်ကို ဆွဲဖွင့်ပြီး ဝတ်စုံကို ဖော်ပြသသော VIP Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Suit၊ ဘလေဇာ၊ Coat နှင့် ပွဲတက်ဂါဝန်များ',
    bestForLabelEn: 'Suits, Blazers, Coats & Evening Dresses',
    buildPrompt: () =>
      `A sleek showroom apparel unboxing shot where a structured cream breathable garment carrier hangs on a brushed brass rail and hands smoothly pull down the full-length zipper, parting the cover to unveil the exact garment from the reference image hanging crisply inside while preserving the exact garment cut, colors, and logos unchanged.`,
  },
  {
    id: 'blux_boutique_shopping_bag_lift',
    number: 1256,
    name: 'Boutique Shopping Bag Haul Unbox',
    descMy: 'Boutique ဆိုင်ကြီးမှဝယ်လာသော စက္ကူအိတ်လှလှထဲမှ အဝတ်အစားဘူး/အထည်ကို ထုတ်ပြသသော Shopping Unbox',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Flagship Brand အဝတ်အစား၊ ဂါဝန်နှင့် Premium Streetwear',
    bestForLabelEn: 'Flagship Brand Apparel, Dresses & Premium Fashion',
    buildPrompt: () =>
      `A polished fashion-haul unboxing video on a sunlit apartment table where hands reach into a structured cream boutique paper shopping bag with woven rope handles, lift out the tissue-wrapped package, and unfold the exact garment from the reference image cleanly while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'blux_velvet_drawer_box_slide',
    number: 1257,
    name: 'Pull-Out Drawer Apparel Box Unbox',
    descMy: 'ဆွဲဖွင့်ရသော Drawer-Style Luxury ဘူးထဲမှ အဝတ်အစားကို ဆွဲထုတ်ပြသသော Premium Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Silk ရှပ်၊ Cashmere၊ ညဝတ်ဝတ်စုံနှင့် Luxury Tops များ',
    bestForLabelEn: 'Silk Shirts, Cashmere, Luxury Loungewear & Tops',
    buildPrompt: () =>
      `A tactile luxury apparel unboxing clip where fingertips pull a satin tab to glide open a heavyweight matte drawer-style fashion box on a pale limestone surface, revealing the neatly folded exact garment from the reference image resting on ivory tissue while keeping the exact garment texture, colors, and logos unchanged.`,
  },
  {
    id: 'blux_marble_counter_boutique_unbox',
    number: 1258,
    name: 'Marble Boutique Counter Unbox',
    descMy: 'စကျင်ကျောက် Boutique ကောင်တာပေါ်တွင် ဖက်ရှင်ဘူးဖွင့်ပြီး အဝတ်အစားဖြန့်ပြသသော Flagship Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Designer အဝတ်အစား၊ Tailored ဝတ်စုံနှင့် Boutique Collection',
    bestForLabelEn: 'Designer Apparel, Tailored Wear & Boutique Collections',
    buildPrompt: () =>
      `A high-fashion flagship apparel unboxing shot on a veined white Calacatta marble boutique counter where hands lift the lid of a minimalist box and carefully unfold the exact garment from the reference image under soft architectural lighting while preserving the exact garment silhouette, fabric texture, colors, and logos unchanged.`,
  },
  {
    id: 'blux_silk_tissue_layered_fold_open',
    number: 1259,
    name: 'Double-Fold Tissue Atelier Reveal',
    descMy: 'နှစ်ထပ်ခေါက်ထားသော Tissue စက္ကူလွှာကို ဘယ်ညာဖြည်းညင်းစွာဖွင့်ပြီး အဝတ်အစားကို ပေါ်လာစေသော Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'နူးညံ့သော Silk၊ Satin၊ Chiffon နှင့် Premium ဂါဝန်များ',
    bestForLabelEn: 'Silk, Satin, Chiffon & Delicate Boutique Garments',
    buildPrompt: () =>
      `An ultra-clean overhead boutique apparel unboxing shot where two hands symmetrically unfold layered sheer ivory tissue sheets inside a rigid fashion box to unveil the exact garment from the reference image centered neatly below, preserving the exact garment fabric sheen, stitching, colors, and logos completely unchanged.`,
  },
  {
    id: 'blux_gold_foil_sleeve_garment_pull',
    number: 1260,
    name: 'Foil-Edged Sleeve Garment Slide',
    descMy: 'ရွှေရောင်အနားကွပ် Boutique Envelope အိတ်ထဲမှ အဝတ်အစားကို ချောမွေ့စွာဆွဲထုတ်ပြသသော Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Silk Top၊ Scarf၊ ရှပ်အင်္ကျီနှင့် Premium Basics များ',
    bestForLabelEn: 'Silk Tops, Shirts, Resort Wear & Premium Basics',
    buildPrompt: () =>
      `A crisp editorial apparel unboxing video where hands open a refined matte ivory envelope garment sleeve accented with subtle gold trim and smoothly slide out the neatly folded exact garment from the reference image onto a clean linen table while keeping the exact garment design, colors, and logos completely unchanged.`,
  },

  // 1261-1270: Garment-Specific Luxury Unboxings & Couture Presentation
  {
    id: 'blux_paris_atelier_hatbox_reveal',
    number: 1261,
    name: 'Round Atelier Box Apparel Reveal',
    descMy: 'ပဲရစ်ဖက်ရှင်စတိုင် အဝိုင်းပုံ Luxury Box အဖုံးဖွင့်ပြီး အဝတ်အစားထုတ်ပြသသော Editorial Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ပဲရစ်စတိုင် ဂါဝန်၊ Cardigan၊ Knitwear နှင့် Boutique ဖက်ရှင်',
    bestForLabelEn: 'Parisian Dresses, Cardigans, Knitwear & Boutique Sets',
    buildPrompt: () =>
      `A charming Parisian atelier apparel unboxing video where hands lift the circular lid of a cream cylindrical fashion box resting on a sunlit oak parquet floor and gently lift out the exact garment from the reference image nestled in soft tissue while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'blux_linen_keepsake_trunk_open',
    number: 1262,
    name: 'Linen-Wrapped Fashion Trunk Unbox',
    descMy: 'Linen အသားကပ်ထားသော Keepsake ဖက်ရှင်ဘူးကြီးကို ဖွင့်ပြီး အဝတ်အစားထုတ်ပြသသော Heritage Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Heritage ဖက်ရှင်၊ Linen ဝတ်စုံ၊ Coat နှင့် Capsule Collection',
    bestForLabelEn: 'Heritage Fashion, Linen Sets, Coats & Capsule Pieces',
    buildPrompt: () =>
      `An heirloom-luxury apparel unboxing shot where hands open the brushed brass clasp of a sand-colored linen-wrapped fashion box on a warm stone table and unfold the exact garment from the reference image in golden natural daylight while keeping the exact garment texture, buttons, colors, and logos completely unchanged.`,
  },
  {
    id: 'blux_thankyou_card_to_garment_reveal',
    number: 1263,
    name: 'Boutique Note Card to Garment Reveal',
    descMy: 'ဖက်ရှင်ဘူးဖွင့်လိုက်ချိန် အပေါ်ဆုံးမှ Thank-You Card လေးကို ဖယ်လိုက်ပြီး အဝတ်အစားပေါ်လာစေသော Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Local Boutique Brand များနှင့် လက်ဆောင်အဝတ်အစားများ',
    bestForLabelEn: 'Boutique Fashion Labels & Gift Apparel Orders',
    buildPrompt: () =>
      `A thoughtful boutique apparel unboxing video where hands open a clean cream clothing box, gently lift away a minimalist thick cotton welcome card resting on top, and part the tissue underneath to unveil the exact garment from the reference image while keeping the exact garment design, colors, and logos completely unchanged.`,
  },
  {
    id: 'blux_grosgrain_ribbon_slow_glide',
    number: 1264,
    name: 'Black Grosgrain Ribbon Luxury Unbox',
    descMy: 'အနက်ရောင် Grosgrain ဖဲကြိုးကို ဖြည်းညင်းစွာဆွဲဖြုတ်ပြီး ဖက်ရှင်ဘူးထဲမှ အဝတ်အစားဖော်ပြသသော Couture Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Monochrome ဖက်ရှင်၊ ဘလေဇာ၊ ပွဲတက်ဝတ်စုံနှင့် Luxury Apparel',
    bestForLabelEn: 'Monochrome Fashion, Blazers, Evening Wear & Luxury Tops',
    buildPrompt: () =>
      `A classic Parisian monochrome apparel unboxing clip where hands slowly unloop a crisp black grosgrain ribbon across a stark white rigid fashion box, lift the cover, and reveal the exact garment from the reference image folded immaculately inside while preserving the exact garment cut, colors, and logos completely unchanged.`,
  },
  {
    id: 'blux_frosted_acrylic_box_lift',
    number: 1265,
    name: 'Frosted Acrylic Capsule Box Unbox',
    descMy: 'ခေတ်မီ Frosted Acrylic Display ဘူးအဖုံးကို မြှောက်ဖွင့်ပြီး အဝတ်အစားထုတ်ပြသသော Modern Luxury Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Limited Edition Streetwear၊ Designer Tee နှင့် Capsule Drops',
    bestForLabelEn: 'Limited Streetwear Drops & Modern Designer Apparel',
    buildPrompt: () =>
      `A sleek contemporary apparel unboxing video where hands lift a translucent frosted acrylic cover off a minimalist collector fashion box on a concrete plinth and lift out the neatly folded exact garment from the reference image in crisp studio lighting while preserving the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_champagne_silk_lined_box',
    number: 1266,
    name: 'Champagne Silk-Lined Box Unbox',
    descMy: 'Champagne ပိုးသားခင်းထားသော ဖက်ရှင်ဘူးကို ဖွင့်ပြီး အဝတ်အစားကို တောက်ပစွာပြသသော Luxury Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ပိုးထည်၊ ညနေခင်းဂါဝန်၊ Satin ဝတ်စုံနှင့် Bridal Guest Wear',
    bestForLabelEn: 'Silk Garments, Evening Dresses & Satin Fashion',
    buildPrompt: () =>
      `An opulent soft-lit apparel unboxing shot where hands open a sculpted champagne-toned boutique box lined in smooth silk fabric to unveil the exact garment from the reference image resting gracefully inside, gently lifting one fold to show natural luster while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_tailored_blazer_suitbag_unbox',
    number: 1267,
    name: 'Tailored Blazer Suit-Box Reveal',
    descMy: 'ဘလေဇာ/ကုတ်အင်္ကျီထည့်သော Tailored Suit Box ကို ဖွင့်ပြီး ပခုံးသားနှင့် လက်ရာပြသသော Menswear/Womenswear Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဘလေဇာ၊ Suit Jacket၊ Trench Coat နှင့် Tailored Outerwear',
    bestForLabelEn: 'Blazers, Suit Jackets, Coats & Tailored Outerwear',
    buildPrompt: () =>
      `A sharp sartorial apparel unboxing video where hands open a wide charcoal-and-ivory bespoke tailoring box, part acid-free garment paper, and lift out the exact garment from the reference image by the shoulders to showcase crisp structured drape while keeping the exact garment lapels, buttons, colors, and logos unchanged.`,
  },
  {
    id: 'blux_cashmere_knit_cedar_box_open',
    number: 1268,
    name: 'Cashmere & Knit Cedar-Box Unbox',
    descMy: 'သစ်မွှေးသေတ္တာ/Boutique ဘူးဖွင့်ပြီး နူးညံ့သော Knitwear နှင့် Sweater ကို ထုတ်ပြသသော Luxury Winter Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cashmere၊ Wool Sweater၊ Cardigan နှင့် Premium Knitwear',
    bestForLabelEn: 'Cashmere, Wool Sweaters, Cardigans & Luxury Knits',
    buildPrompt: () =>
      `A warm tactile luxury apparel unboxing close-up where hands open a minimalist wooden-accented knitwear box, fold back soft cream wrapping paper, and lift the plush exact garment from the reference image into golden side light to show rich knit density while keeping the exact garment color, texture, and logos unchanged.`,
  },
  {
    id: 'blux_silk_dress_ivory_box_bloom',
    number: 1269,
    name: 'Ivory Boutique Box Dress Lift',
    descMy: 'ဆင်စွယ်ရောင် Boutique ဘူးကြီးထဲမှ ဂါဝန်ကို ဖြည်းညင်းစွာမြှောက်ထုတ်ပြီး အထည်လှုပ်ခတ်ပုံပြသသော Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Silk Dress၊ Midi Dress၊ Slip Dress နှင့် Cocktail ဂါဝန်များ',
    bestForLabelEn: 'Silk Dresses, Slip Dresses & Occasion Gowns',
    buildPrompt: () =>
      `A graceful luxury apparel unboxing video where hands lift the lid of an oversized ivory boutique box on a sunlit cream sofa and smoothly raise the exact garment from the reference image out of gossamer tissue so the fabric ripples softly in daylight while preserving the exact garment cut, colors, and logos completely unchanged.`,
  },
  {
    id: 'blux_evening_gown_tiered_box_reveal',
    number: 1270,
    name: 'Couture Occasion Dress Box Unbox',
    descMy: 'ပွဲတက်ဝတ်စုံကြီးထည့်သော Couture ဘူးကို ဖွင့်လှစ်ပြီး ခမ်းနားသောဝတ်စုံအလှကို ဖော်ပြသသော Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ပွဲတက်ဂါဝန်၊ ညစာစားပွဲဝတ်စုံနှင့် Statement ဖက်ရှင်များ',
    bestForLabelEn: 'Evening Gowns, Formal Dresses & Statement Pieces',
    buildPrompt: () =>
      `A cinematic couture apparel unboxing sequence in a bright dressing salon where hands untie a silk ribbon on a grand archival dress box, sweep open layered tissue paper, and unveil the exact garment from the reference image gleaming softly under warm chandelier-diffused light with the exact design, colors, and logos unchanged.`,
  },

  // 1271-1280: Luxury Spaces, White-Glove Handling & Editorial Locations
  {
    id: 'blux_designer_shirt_collar_card_unbox',
    number: 1271,
    name: 'Crisp Dress-Shirt Boutique Box Unbox',
    descMy: 'ရှပ်အင်္ကျီထည့်သော Boutique ဘူးကိုဖွင့်ပြီး ကော်လာသပ်ရပ်မှုနှင့် ခေါက်ပုံလှပမှုကို ပြသသော Menswear/Office Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Office ရှပ်အင်္ကျီ၊ Dress Shirt၊ Polo နှင့် Smart-Casual Tops',
    bestForLabelEn: 'Dress Shirts, Office Shirts, Polos & Smart-Casual',
    buildPrompt: () =>
      `A crisp tailored apparel unboxing clip on a walnut valet table where hands open a structured shirt box, lift away the translucent parchment sheet, and reveal the immaculately pressed exact garment from the reference image in clean studio daylight while keeping the exact garment collar, fabric, colors, and logos unchanged.`,
  },
  {
    id: 'blux_luxury_denim_canvas_pouch_unbox',
    number: 1272,
    name: 'Canvas Archive Bag Denim Unbox',
    descMy: 'အသားထူ Canvas ကြိုးဆွဲအိတ်ထဲမှ Premium ဂျင်းဘောင်းဘီ/ဂျာကင်ကို ထုတ်ပြသသော Artisan Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Selvedge ဂျင်း၊ Designer ဂျင်းဘောင်းဘီနှင့် Workwear ဂျာကင်များ',
    bestForLabelEn: 'Selvedge Denim, Designer Jeans & Artisan Jackets',
    buildPrompt: () =>
      `An artisan fashion unboxing video on a warm oak studio bench where hands unfasten a heavyweight natural canvas archive bag and slide out the neatly folded exact garment from the reference image, unfolding it cleanly to display authentic twill weave and hardware while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_atelier_hanger_velvet_lift',
    number: 1273,
    name: 'Unbox Onto Velvet Boutique Hanger',
    descMy: 'Boutique ဘူးဖွင့်ပြီး အဝတ်အစားကို ကတ္တီပါချိတ်လှလှပေါ်တင်မြှောက်ပြသသော Luxury Presentation Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Silk Top၊ ဂါဝန်၊ ရှပ်အင်္ကျီနှင့် Boutique ဝတ်စုံများ',
    bestForLabelEn: 'Silk Tops, Dresses, Blouses & Boutique Wear',
    buildPrompt: () =>
      `An upscale apparel unboxing sequence where hands take the exact garment from the reference image out of an open cream boutique box, drape it smoothly onto a slim champagne-gold velvet hanger, and hold it up against bright architectural plaster walls while preserving the exact garment silhouette, colors, and logos unchanged.`,
  },
  {
    id: 'blux_white_glove_couture_unbox',
    number: 1274,
    name: 'White-Glove Atelier Garment Unbox',
    descMy: 'လက်အိတ်ဖြူလေးစွပ်ထားသော လက်များဖြင့် Luxury ဖက်ရှင်ဘူးဖွင့်ပြီး အဝတ်အစားကို ဂရုတစိုက်ပြသသော Couture Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'High-End Couture၊ Silk၊ Cashmere နှင့် VIP ဖက်ရှင်များ',
    bestForLabelEn: 'High-End Couture, Silk, Cashmere & VIP Fashion',
    buildPrompt: () =>
      `A prestige couture apparel unboxing clip where white-gloved atelier hands smoothly lift the matte lid of a luxury fashion box on a travertine table, fold back crisp tissue paper, and present the exact garment from the reference image with museum-grade care while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_sunlit_travertine_table_unbox',
    number: 1275,
    name: 'Sunlit Travertine Stone Table Unbox',
    descMy: 'နေရောင်ကျနေသော Travertine ကျောက်စားပွဲပေါ်တွင် Luxury ဖက်ရှင်ဘူးဖွင့်ပြသသော Editorial Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Resort Wear၊ Linen၊ Minimalist နှင့် Quiet-Luxury ဖက်ရှင်',
    bestForLabelEn: 'Resort Wear, Linen & Quiet-Luxury Fashion',
    buildPrompt: () =>
      `A sunlit architectural apparel unboxing shot on a warm honed travertine stone table with soft botanical shadows where hands open a sand-beige boutique box and unfold the exact garment from the reference image smoothly, showcasing refined texture while preserving the exact garment cut, colors, and logos unchanged.`,
  },
  {
    id: 'blux_parisian_apartment_parquet_unbox',
    number: 1276,
    name: 'Parisian Apartment Parquet Unbox',
    descMy: 'ပဲရစ်တိုက်ခန်း ပါကေးကြမ်းပြင်ပေါ်တွင် Boutique ဘူးဖွင့်ပြီး အဝတ်အစားထုတ်ပြသသော Chic Fashion Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Chic ဂါဝန်၊ ဘလေဇာ၊ Trench Coat နှင့် European Style ဖက်ရှင်',
    bestForLabelEn: 'Chic Dresses, Blazers, Coats & Parisian Fashion',
    buildPrompt: () =>
      `An effortless Parisian lifestyle apparel unboxing video on herringbone oak parquet flooring flooded with tall-window daylight where hands untie a cream boutique box and lift out the exact garment from the reference image cleanly while keeping the exact garment design, fabric texture, colors, and logos completely unchanged.`,
  },
  {
    id: 'blux_hotel_suite_bed_boutique_unbox',
    number: 1277,
    name: '5-Star Hotel Suite Bed Apparel Unbox',
    descMy: 'ကြယ်ငါးပွင့်ဟိုတယ်အခန်း အိပ်ရာဖြူဖြူပေါ်တွင် Boutique အဝတ်အစားဘူးဖွင့်ပြသသော Luxury Lifestyle Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Resort ဂါဝန်၊ ညနေခင်းဝတ်စုံ၊ Silk နှင့် Vacation Luxury Wear',
    bestForLabelEn: 'Resort Dresses, Evening Wear & Luxury Travel Outfits',
    buildPrompt: () =>
      `A lavish 5-star hotel suite apparel unboxing shot on crisp pressed white hotel linens bathed in warm golden window light where hands open a luxury fashion house box and smoothly unfold the exact garment from the reference image across the duvet while keeping the exact garment silhouette, colors, and logos unchanged.`,
  },
  {
    id: 'blux_dressing_room_vanity_unbox',
    number: 1278,
    name: 'Walk-In Closet Island Apparel Unbox',
    descMy: 'Walk-In Closet အဝတ်လဲခန်းအလယ်စားပွဲပေါ်တွင် ဖက်ရှင်ဘူးဖွင့်ပြသသော Luxury Wardrobe Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Wardrobe Staple များ၊ ဘလေဇာ၊ ဂါဝန်နှင့် Luxury Basics',
    bestForLabelEn: 'Luxury Wardrobe Staples, Blazers, Dresses & Basics',
    buildPrompt: () =>
      `An aspirational walk-in wardrobe apparel unboxing video on a glass-and-marble closet island surrounded by softly lit neutral shelves where hands open a cream rigid clothing box and unveil the exact garment from the reference image neatly unfolded while preserving the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_minimal_monochrome_box_open',
    number: 1279,
    name: 'Matte Black Luxury Box Apparel Open',
    descMy: 'အနက်ရောင် Matte Luxury ဘူးထဲမှ အဝတ်အစားကို ထင်ရှားပေါ်လွင်အောင် ဖွင့်ပြသသော Bold Editorial Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အမျိုးသားဝတ် Premium ဖက်ရှင်၊ Streetwear နှင့် Bold Designer Wear',
    bestForLabelEn: "Premium Men's Apparel, Luxury Streetwear & Designer Wear",
    buildPrompt: () =>
      `A sleek high-contrast apparel unboxing shot on a dark slate studio table where hands lift the matte black rigid lid of a luxury fashion box, part crisp charcoal tissue paper, and reveal the exact garment from the reference image illuminated by a soft overhead key light with the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_botanical_dried_flower_gift_unbox',
    number: 1280,
    name: 'Botanical Ribbon Boutique Gift Unbox',
    descMy: 'ပန်းခြောက်လေးနှင့် ဖဲကြိုးအလှဆင်ထားသော ဖက်ရှင်လက်ဆောင်ဘူးကို ဖွင့်ပြသသော Romantic Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ပန်းပွင့်ဂါဝန်၊ Linen ဝတ်စုံ၊ လက်ဆောင်အဝတ်အစားနှင့် Cottagecore',
    bestForLabelEn: 'Floral Dresses, Linen Sets, Gift Apparel & Romantic Wear',
    buildPrompt: () =>
      `A romantic boutique apparel unboxing video on a sunlit linen table where hands slip a tiny dried baby-breath sprig from a linen ribbon bow, open the cream gift box, and unfold the exact garment from the reference image gently in soft daylight while keeping the exact garment pattern, colors, and logos unchanged.`,
  },

  // 1281-1290: Gift-Ready, Seasonal & Sensory Boutique Rituals
  {
    id: 'blux_bridal_pearl_tissue_unbox',
    number: 1281,
    name: 'Pearl-Tied Ivory Couture Box Unbox',
    descMy: 'ပုလဲသီးအလှပါ ဖဲကြိုးဖြည်ပြီး အဖြူ/Pastel ဝတ်စုံကို ဖွင့်ပြသသော Bridal & Occasion Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'မင်္ဂလာပွဲတက်ဂါဝန်၊ Satin Dress၊ အဖြူရောင်ဝတ်စုံနှင့် Silk Wear',
    bestForLabelEn: 'Bridal Guest Dresses, White Gowns, Satin & Silk Wear',
    buildPrompt: () =>
      `A delicate luminous apparel unboxing video where hands untie a sheer organza ribbon accented with a subtle pearl pin on a pearlescent white fashion box, fold back soft tissue, and unveil the exact garment from the reference image in airy diffused light while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_holiday_red_ribbon_apparel_gift',
    number: 1282,
    name: 'Festive Velvet-Ribbon Apparel Gift Unbox',
    descMy: 'ပွဲတော်ရာသီ ကတ္တီပါဖဲကြိုးချည် လက်ဆောင်ဘူးကို ဖွင့်ပြီး အဝတ်အစားထုတ်ပြသသော Holiday Gift Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ပွဲတော်လက်ဆောင် Sweater၊ ဂါဝန်၊ ဂျာကင်နှင့် ဝတ်စုံများ',
    bestForLabelEn: 'Holiday Gift Apparel, Sweaters, Dresses & Jackets',
    buildPrompt: () =>
      `A warm festive luxury apparel unboxing clip with soft golden bokeh lights in the background where hands untie a deep burgundy velvet ribbon on an ivory fashion gift box, lift the lid, and unveil the exact garment from the reference image folded neatly inside while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_birthday_gift_wrap_garment_open',
    number: 1283,
    name: 'Birthday Boutique Apparel Gift Reveal',
    descMy: 'မွေးနေ့လက်ဆောင်အဖြစ် ထုပ်ပိုးထားသော ဖက်ရှင်ဘူးကို ဖွင့်ပြီး အဝတ်အစားထုတ်ပြသသော Special Gift Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'မွေးနေ့လက်ဆောင်ပေးရန် အဝတ်အစားနှင့် ဖက်ရှင်အားလုံး',
    bestForLabelEn: 'Birthday Gift Clothing & Special Occasion Apparel',
    buildPrompt: () =>
      `A joyful elevated apparel unboxing video on a bright sunlit table beside a minimal glass vase of white tulips where hands open a ribboned pastel-cream fashion gift box and lift out the exact garment from the reference image cleanly while preserving the exact garment silhouette, colors, texture, and logos unchanged.`,
  },
  {
    id: 'blux_couples_matching_giftbox_unbox',
    number: 1284,
    name: 'Couple Gift-Box Apparel Reveal',
    descMy: 'စုံတွဲလက်ဆောင် Boutique ဘူးလှလှကို ဖွင့်ပြီး အဝတ်အစားကို အတူတကွ ဖော်ပြသသော Gift Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Couple ရှပ်၊ Matching Hoodie၊ ညဝတ်ဝတ်စုံနှင့် Unisex ဖက်ရှင်',
    bestForLabelEn: 'Couple Apparel, Matching Sets & Unisex Fashion',
    buildPrompt: () =>
      `A warm aesthetic apparel unboxing shot where two pairs of hands together lift the lid of a sleek neutral boutique gift box on a sunlit wooden table, part the tissue paper, and unfold the exact garment from the reference image smoothly while keeping the exact garment design, colors, stitching, and logos completely unchanged.`,
  },
  {
    id: 'blux_unbox_to_brass_rack_presentation',
    number: 1285,
    name: 'Boutique Unbox to Brass Rail Hang',
    descMy: 'Luxury ဘူးထဲမှ အဝတ်အစားကို ထုတ်ပြီး ရွှေရောင် Brass ချိတ်တန်းပေါ်တင်ပြသသော Showroom Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Boutique ဂါဝန်၊ ဘလေဇာ၊ ရှပ်နှင့် Designer Outerwear',
    bestForLabelEn: 'Boutique Dresses, Blazers, Shirts & Designer Outerwear',
    buildPrompt: () =>
      `A refined showroom apparel unboxing sequence where hands withdraw the exact garment from the reference image from a luxury rigid box, place it smoothly on a wooden hanger, and hang it on a minimalist brushed-brass boutique rail in soft daylight while keeping the exact garment cut, colors, and logos unchanged.`,
  },
  {
    id: 'blux_unbox_to_garment_steamer_prep',
    number: 1286,
    name: 'Boutique Unbox & Gentle Steam Prep',
    descMy: 'ဖက်ရှင်ဘူးထဲမှ အဝတ်အစားကို ထုတ်ချိတ်ပြီး ရေနွေးငွေ့မီးပူလေးဖြင့် အထည်ကျအောင်ပြင်ပြသသော Atelier Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Linen၊ Silk၊ ရှပ်အင်္ကျီ၊ ဂါဝန်နှင့် ဘလေဇာများ',
    bestForLabelEn: 'Linen, Silk, Dress Shirts, Dresses & Blazers',
    buildPrompt: () =>
      `A polished backstage-boutique apparel unboxing video where hands remove the exact garment from the reference image from a tissue-lined fashion box, hang it cleanly on a sunlit rack, and pass a sleek handheld garment steamer lightly beside it as the fabric drapes immaculately with the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_unbox_care_guide_card_reveal',
    number: 1287,
    name: 'Care-Guide Envelope to Garment Unbox',
    descMy: 'Boutique ဘူးထဲမှ ဂရုစိုက်နည်း Care Card အိတ်လေးကို ဖွင့်ပြပြီး အဝတ်အစားကို ဆက်လက်ပြသသော Branded Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Premium Local Brand များ၊ Silk၊ Linen နှင့် Wool အဝတ်များ',
    bestForLabelEn: 'Premium Fashion Labels, Silk, Linen & Wool Garments',
    buildPrompt: () =>
      `A brand-elevating apparel unboxing close-up where hands open a matte cream boutique clothing box, set aside a tiny embossed fabric-care envelope cleanly to the side, and unfold the exact garment from the reference image in bright editorial daylight while keeping the exact garment weave, colors, and logos unchanged.`,
  },
  {
    id: 'blux_embossed_paper_wrap_peel',
    number: 1288,
    name: 'Embossed Wrapping Paper Fold Unbox',
    descMy: 'Boutique စက္ကူထုပ်ကို သပ်သပ်ရပ်ရပ်ဖြည်ဖွင့်ပြီး အဝတ်အစားကို အနီးကပ်ဖော်ပြသသော Editorial Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Minimalist ရှပ်၊ Knitwear၊ ဂါဝန်နှင့် Boutique ဖက်ရှင်',
    bestForLabelEn: 'Minimalist Shirts, Knitwear, Dresses & Boutique Pieces',
    buildPrompt: () =>
      `An editorial overhead apparel unboxing shot where hands gently unpeel a matte seal on textured cotton-paper boutique wrap resting on a pale stone tabletop and smoothly fold back the four corners to reveal the exact garment from the reference image untouched with the exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'blux_suede_pouch_apparel_slide',
    number: 1289,
    name: 'Soft Suede Sleeve Apparel Unbox',
    descMy: 'နူးညံ့သော Suede အိတ်လှလှထဲမှ အဝတ်အစားကို ဆွဲထုတ်ပြသသော Ultra-Luxury Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cashmere၊ Silk၊ Knitwear နှင့် VIP Capsule အဝတ်များ',
    bestForLabelEn: 'Cashmere, Silk, Knitwear & VIP Capsule Apparel',
    buildPrompt: () =>
      `A sumptuous close-up apparel unboxing clip on a warm travertine desk where hands undo the minimal snap flap of a taupe suede garment pouch and smoothly slide out the neatly folded exact garment from the reference image into soft natural light while preserving the exact garment fabric, colors, and logos unchanged.`,
  },
  {
    id: 'blux_mirror_tray_boutique_unbox',
    number: 1290,
    name: 'Reflected Mirror-Table Luxury Unbox',
    descMy: 'မှန်မျက်နှာပြင်စားပွဲပေါ်တွင် Boutique ဘူးဖွင့်ပြီး အဝတ်အစားကို အလင်းပြန်အလှနှင့်တွဲပြသသော Editorial Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Evening Wear၊ Satin၊ Metallic နှင့် High-Fashion Apparel',
    bestForLabelEn: 'Evening Wear, Satin & High-Fashion Apparel',
    buildPrompt: () =>
      `A luminous studio apparel unboxing shot on a clean architectural glass-and-mirror vanity table where hands lift the lid of a minimalist white fashion box and raise the exact garment from the reference image gently above subtle soft reflections while keeping the exact garment design, colors, and logos completely unchanged.`,
  },

  // 1291-1300: Editorial Cinema, VIP Client Rituals & #1300 Grand Atelier Unboxing
  {
    id: 'blux_editorial_shadow_play_box_open',
    number: 1291,
    name: 'Architectural Shadow-Play Box Unbox',
    descMy: 'ပြတင်းပေါက်အရိပ်အလင်းလိုင်းလှလှများအောက်တွင် ဖက်ရှင်ဘူးဖွင့်ပြသသော Magazine-Style Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Editorial ဖက်ရှင်၊ Linen၊ Monochrome နှင့် Designer Wear',
    bestForLabelEn: 'Editorial Fashion, Linen, Monochrome & Designer Pieces',
    buildPrompt: () =>
      `A magazine-grade editorial apparel unboxing video bathed in crisp architectural sunlight and soft venetian-blind shadow lines across a plaster table as hands open a matte ivory fashion box and unfold the exact garment from the reference image smoothly while keeping the exact garment cut, colors, and logos unchanged.`,
  },
  {
    id: 'blux_slowmo_ribbon_flutter_unbox',
    number: 1292,
    name: 'Slow-Motion Ribbon Glide Apparel Unbox',
    descMy: 'ဖဲကြိုးပြေကျသွားပုံနှင့် အဝတ်အစားပေါ်လာပုံကို Slow-Motion ဖြင့် ညက်ညောစွာရိုက်ပြသသော Luxury Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Luxury ဂါဝန်၊ Silk ရှပ်နှင့် Premium Fashion Campaign များ',
    bestForLabelEn: 'Luxury Dresses, Silk Shirts & Fashion Campaigns',
    buildPrompt: () =>
      `A silky slow-motion apparel unboxing shot capturing a pale champagne ribbon gliding gracefully off a cream boutique box as hands lift the lid and part sheer tissue paper to unveil the exact garment from the reference image in dreamy studio daylight while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_golden_hour_terrace_boutique_unbox',
    number: 1293,
    name: 'Golden-Hour Terrace Boutique Unbox',
    descMy: 'နေဝင်ချိန်ရွှေရောင်အလင်းကျနေသော ဝရန်တာစားပွဲပေါ်တွင် Boutique အဝတ်အစားဘူးဖွင့်ပြသသော Resort Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Resort Wear၊ နွေရာသီဂါဝန်၊ Linen နှင့် Holiday ဖက်ရှင်',
    bestForLabelEn: 'Resort Wear, Summer Dresses, Linen & Holiday Fashion',
    buildPrompt: () =>
      `A sun-drenched golden-hour apparel unboxing video on a limestone Mediterranean balcony table where hands open a cream ribboned fashion box and lift out the exact garment from the reference image into warm sunset light as a gentle breeze touches the fabric while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_private_showroom_table_unbox',
    number: 1294,
    name: 'Private VIP Showroom Table Unbox',
    descMy: 'Private VIP ဖက်ရှင် Showroom စားပွဲပေါ်တွင် အထူးဧည့်သည်အတွက် ဘူးဖွင့်ပြသသော Luxury Experience Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Tailored ဝတ်စုံ၊ Designer Outerwear နှင့် High-Ticket ဖက်ရှင်',
    bestForLabelEn: 'Tailored Apparel, Designer Outerwear & High-Ticket Fashion',
    buildPrompt: () =>
      `An exclusive private-showroom apparel unboxing clip on a brushed oak salon table with warm architectural uplighting where hands open a bespoke garment box and present the exact garment from the reference image unfolded with effortless poise while preserving the exact garment silhouette, colors, and logos unchanged.`,
  },
  {
    id: 'blux_minimal_kraft_eco_boutique_unbox',
    number: 1295,
    name: 'Organic Eco-Boutique Box Unbox',
    descMy: 'သဘာဝ Kraft ဘူးနှင့် ချည်ကြိုးလေးဖြင့် ထုပ်ပိုးထားသော Eco-Boutique အဝတ်အစား Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Organic Cotton၊ Linen၊ Sustainable နှင့် Earth-Tone ဖက်ရှင်',
    bestForLabelEn: 'Organic Cotton, Linen & Sustainable Fashion Brands',
    buildPrompt: () =>
      `An earthy sustainable-boutique apparel unboxing video on a sunlit raw-wood table where hands untie soft cotton twine around a textured recycled kraft apparel box, lift the lid, and unveil the exact garment from the reference image wrapped in unbleached tissue while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_scented_sachet_wardrobe_unbox',
    number: 1296,
    name: 'Scented Linen Sachet Boutique Unbox',
    descMy: 'မွှေးရနံ့ Linen အိတ်သေးလေးပါတွဲထည့်ထားသော Boutique အဝတ်အစားဘူးကို ဖွင့်ပြသသော Sensory Luxury Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Boutique ညဝတ်ဝတ်စုံ၊ Silk၊ ဂါဝန်နှင့် Feminine ဖက်ရှင်',
    bestForLabelEn: 'Boutique Sleepwear, Silk, Dresses & Feminine Fashion',
    buildPrompt: () =>
      `A refined sensory boutique apparel unboxing shot where hands open a cream rigid fashion box, gently lift a tiny tied linen wardrobe sachet resting beside the tissue fold, and reveal the exact garment from the reference image smoothly underneath in soft daylight while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_handwritten_note_apparel_unbox',
    number: 1297,
    name: 'Atelier Ribbon & Calligraphy Note Unbox',
    descMy: 'လက်ရေးလှ Calligraphy ကတ်လေးနှင့် ဖဲကြိုးပါ Boutique ဘူးကိုဖွင့်ပြီး အဝတ်အစားထုတ်ပြသသော Bespoke Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Bespoke အဝတ်အစား၊ Local Designer Brand နှင့် လက်ဆောင်ဖက်ရှင်',
    bestForLabelEn: 'Bespoke Apparel, Indie Fashion Labels & Luxury Gifts',
    buildPrompt: () =>
      `A bespoke boutique apparel unboxing clip on a pale cream linen tabletop where hands open a ribbon-tied clothing box, briefly hold up a textured deckle-edge boutique card, and gently unfold the exact garment from the reference image beneath soft window light while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_overhead_symmetry_luxury_box',
    number: 1298,
    name: 'Overhead Symmetry Boutique Box Reveal',
    descMy: 'အပေါ်တည့်တည့်မှ အချိုးကျကျ ရိုက်ကူးထားသော Luxury Fashion Box ဖွင့်ပြသည့် Clean Commercial Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Brand Campaign၊ E-Commerce Ad နှင့် Luxury အဝတ်အစားအားလုံး',
    bestForLabelEn: 'Brand Campaigns, E-Commerce Ads & All Luxury Apparel',
    buildPrompt: () =>
      `A razor-sharp symmetrical bird's-eye apparel unboxing video centered over a matte ivory boutique box on a warm stone surface where two hands lift the lid straight off, open the tissue symmetrically, and reveal the exact garment from the reference image in crisp commercial lighting with the exact design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_flagship_vip_client_unbox',
    number: 1299,
    name: 'Flagship VIP Delivery Trunk Unbox',
    descMy: 'Flagship ဆိုင်ကြီးမှ VIP Customer ထံပို့ပေးသော ဖက်ရှင်ဘူးကြီးကို ဖွင့်ပြသသော Prestige Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Signature Collection၊ Coat၊ ဘလေဇာနှင့် Premium ဂါဝန်များ',
    bestForLabelEn: 'Signature Collections, Coats, Blazers & Premium Dresses',
    buildPrompt: () =>
      `A prestige VIP client apparel unboxing video in a sunlit luxury living salon where hands untie the wide silk ribbon of a flagship boutique presentation box, part layered tissue, and lift out the exact garment from the reference image with slow cinematic grace while keeping the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'blux_couture_atelier_grand_unboxing',
    number: 1300,
    name: 'Grand Atelier #1300 Master Unboxing',
    descMy: 'ဖဲကြိုးဖြည်ခြင်း၊ Luxury ဘူးဖွင့်ခြင်းနှင့် အဝတ်အစားအထည်သားအလှဖော်ပြခြင်းတို့ ပြီးပြည့်စုံသော #1300 Master Unboxing',
    styleCategory: 'apparel_luxury_unboxing',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Flagship Luxury ဖက်ရှင်နှင့် Hero Campaign အဝတ်အစားအားလုံး',
    bestForLabelEn: 'All Flagship Luxury Apparel & Hero Fashion Campaigns',
    buildPrompt: () =>
      `A breathtaking flagship fashion-house apparel unboxing commercial in warm sunlit marble elegance where hands glide open a satin ribbon, lift a cream couture box lid, part gossamer tissue, and smoothly elevate the exact garment from the reference image into golden editorial light while preserving the exact garment design, fabric weave, colors, and logos completely unchanged.`,
  },
];
