import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type ApparelDisplayPromptStyleId =
  | 'garment_ghost_mannequin_360'
  | 'garment_weightless_breeze_float'
  | 'garment_atelier_spotlight_hover'
  | 'garment_silhouette_to_lit_reveal'
  | 'garment_studio_fan_wave_motion'
  | 'garment_suspended_wire_gallery'
  | 'garment_pure_white_ghost_ecom'
  | 'garment_sculptural_pedestal_drape'
  | 'garment_slowmo_silk_billow'
  | 'garment_rotating_linen_mannequin'
  | 'garment_brass_boutique_rack'
  | 'garment_cedar_hanger_spotlight'
  | 'garment_sunlit_closet_rail'
  | 'garment_seongsu_chrome_rack'
  | 'garment_parisian_velvet_hanger'
  | 'garment_boutique_window_golden'
  | 'garment_industrial_pipe_rack'
  | 'garment_teak_wall_peg_hang'
  | 'garment_backlit_showroom_rail'
  | 'garment_rack_pull_forward_hero'
  | 'garment_linen_bed_outfit_flatlay'
  | 'garment_travertine_quiet_flatlay'
  | 'garment_concrete_streetwear_grid'
  | 'garment_folded_boutique_marble'
  | 'garment_suitcase_packing_flatlay'
  | 'garment_monochrome_table_lay'
  | 'garment_autumn_knit_flatlay'
  | 'garment_resort_straw_flatlay'
  | 'garment_clean_catalog_overhead'
  | 'garment_capsule_trio_styling'
  | 'garment_macro_weave_fiber_glide'
  | 'garment_precision_stitch_scan'
  | 'garment_backlit_breathable_glow'
  | 'garment_hand_brush_softness_feel'
  | 'garment_water_repellent_beads'
  | 'garment_steam_wrinkle_refresh'
  | 'garment_collar_button_macro'
  | 'garment_fleece_knit_plush_macro'
  | 'garment_zipper_hardware_glint'
  | 'garment_sunlit_colorfast_vibrancy'
  | 'garment_frosted_zipbag_unbox'
  | 'garment_tissue_boutique_box_open'
  | 'garment_garment_bag_unzip_reveal'
  | 'garment_kraft_apparel_mailer'
  | 'garment_satin_ribbon_dress_box'
  | 'garment_fresh_steamed_atelier'
  | 'garment_hangtag_prestige_macro'
  | 'garment_cotton_tote_pullout'
  | 'garment_shopping_bag_tissue_peek'
  | 'garment_signature_1100_atelier';

export interface ApparelDisplayReadyMadePromptStyle {
  id: ApparelDisplayPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'apparel_fabric_display';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const APPAREL_DISPLAY_READY_MADE_PROMPT_STYLES: ApparelDisplayReadyMadePromptStyle[] = [
  // 1051–1060: Ghost Mannequin, Floating & Kinetic Garment Reveals
  {
    id: 'garment_ghost_mannequin_360',
    number: 1051,
    name: 'Invisible Ghost Mannequin 360°',
    descMy: 'Model မပါဘဲ 3D Ghost Mannequin ပုံစံ ၃၆၀° ချောမွေ့စွာ လှည့်ပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'E-Commerce အဝတ်အထည်အားလုံး၊ Hoodie/Shirt/Jacket/Dress နှင့် Clean Catalog များ',
    bestForLabelEn: 'All E-Commerce Apparel, Shirts, Jackets, Hoodies & Clean Catalogs',
    buildPrompt: () =>
      `Create a sleek invisible ghost-mannequin studio showcase where the exact clothing item from the reference image holds a crisp natural three-dimensional tailored form suspended cleanly in mid-air against a soft off-white studio cyclorama, rotating smoothly 360 degrees while keeping the original garment cut, stitching, print, logo, and colors completely unchanged.`,
  },
  {
    id: 'garment_weightless_breeze_float',
    number: 1052,
    name: 'Weightless Floating Breeze Garment',
    descMy: 'လေထဲတွင် ညင်သာစွာ ပေါ်လွင်ပြီး လေပြေတိုက်ခတ်နေသော Floating Garment',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Lightweight Tee/Shirt၊ Summer Dress၊ Activewear နှင့် Breathable Apparel များ',
    bestForLabelEn: 'Lightweight Tees, Summer Dresses, Activewear & Breathable Fabrics',
    buildPrompt: () =>
      `Showcase the exact clothing piece from the reference image floating weightlessly in bright airy sunlit studio space as a soft slow-motion breeze sends gentle fluid ripples across the fabric surface, highlighting ultra-light comfort while keeping the original garment silhouette, print, logo, and colors completely intact and unchanged.`,
  },
  {
    id: 'garment_atelier_spotlight_hover',
    number: 1053,
    name: 'Dark Atelier Spotlight Levitation',
    descMy: 'အမှောင်စတူဒီယို မီးမောင်းတန်းအောက် လေထဲဝဲပျံနေသော Luxury Garment',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Designer Jacket၊ Streetwear Drop၊ Luxury Knit နှင့် Hero Launch များ',
    bestForLabelEn: 'Designer Jackets, Streetwear Drops, Luxury Knits & Hero Launches',
    buildPrompt: () =>
      `Present the exact garment from the reference image hovering serenely inside a dramatic dark couture atelier illuminated by a crisp overhead gallery spotlight that carves sculptural shadows across every seam and fold, gliding gently forward while keeping the original garment design, logo, and colors completely unchanged.`,
  },
  {
    id: 'garment_silhouette_to_lit_reveal',
    number: 1054,
    name: 'Rim-Light Silhouette Garment Reveal',
    descMy: 'အနားသတ်အလင်း Silhouette မှ တဖြည်းဖြည်း လင်းထိန်ပေါ်လာသော အထည် Reveal',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Limited Streetwear၊ Outerwear/Coat၊ Formal Suit နှင့် New Drop Teaser များ',
    bestForLabelEn: 'Limited Streetwear, Coats, Tailored Suits & Fashion Teasers',
    buildPrompt: () =>
      `Begin with crisp backlit rim-lighting outlining the silhouette of the exact clothing item from the reference image against a matte obsidian studio backdrop before warm front key lights swell smoothly up to reveal every intricate weave, logo, and true color completely faithfully and unchanged.`,
  },
  {
    id: 'garment_studio_fan_wave_motion',
    number: 1055,
    name: 'Slow-Mo Wind Wave Drape Study',
    descMy: 'အနှေးပြကွက် လေလှိုင်းဖြင့် အထည်သားပျော့ပျောင်းပုံကို အနီးကပ်ပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Silk/Satin/Chiffon ဂါဝန်၊ Linen Shirt၊ Scarf နှင့် Flowy ဖက်ရှင်များ',
    bestForLabelEn: 'Silk, Satin, Chiffon, Linen Shirts & Soft Draping Apparel',
    buildPrompt: () =>
      `Film a hypnotic 120fps studio textile motion study where the exact garment from the reference image hangs gracefully against a warm cream plaster wall as gentle studio air currents create elegant flowing wave ripples through the hem and sleeves, preserving its original cut, pattern, and colors completely unchanged.`,
  },
  {
    id: 'garment_suspended_wire_gallery',
    number: 1056,
    name: 'Minimalist Museum Suspended Display',
    descMy: 'အနုပညာပြခန်းလို ကြိုးပါးလေးဖြင့် ချိတ်ဆွဲပြသထားသော Gallery Display',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Designer Piece၊ Graphic Streetwear၊ Couture Dress နှင့် Exhibition Look များ',
    bestForLabelEn: 'Designer Pieces, Graphic Streetwear, Couture & Gallery Concepts',
    buildPrompt: () =>
      `Showcase the exact clothing piece from the reference image suspended cleanly like a prized modern textile sculpture inside a sunlit white-cube art gallery with crisp natural skylight shadows falling across the polished floor below, orbiting slowly while keeping the original garment design, print, and colors completely unchanged.`,
  },
  {
    id: 'garment_pure_white_ghost_ecom',
    number: 1057,
    name: 'Pure White Catalog Ghost Shot',
    descMy: 'အဖြူရောင်နောက်ခံသန့်သန့်ဖြင့် Marketplace စံချိန်မီ Ghost Mannequin Shot',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'TikTok Shop/Shopee/Lazada Main Video နှင့် အဝတ်အထည်အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Marketplace Hero Clips, Online Stores & Universal Apparel Catalogs',
    buildPrompt: () =>
      `Deliver an ultra-clean e-commerce catalog motion packshot presenting the exact clothing item from the reference image in crisp invisible ghost-mannequin form centered against a seamless bright pure-white studio backdrop with true-to-life color accuracy and a gentle subtle zoom-in keeping the original garment completely unchanged.`,
  },
  {
    id: 'garment_sculptural_pedestal_drape',
    number: 1058,
    name: 'Sculptural Stone Pedestal Drape',
    descMy: 'ကျောက်သားစင်မြင့်ပေါ်တွင် အထည်သားအနုပညာဆန်ဆန် တင်ပြသသော Display',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cashmere/Wool Knitwear၊ Linen Set၊ Silk Scarf/Top နှင့် Quiet-Luxury များ',
    bestForLabelEn: 'Cashmere Knits, Linen Apparel, Silk Tops & Quiet-Luxury Brands',
    buildPrompt: () =>
      `Present the exact garment from the reference image artistically arranged and draped over a warm travertine stone architectural block bathed in angled golden studio window light, gliding smoothly past to showcase rich fabric weight and texture while keeping the original garment design, logo, and colors completely unchanged.`,
  },
  {
    id: 'garment_slowmo_silk_billow',
    number: 1059,
    name: 'Airy Sunlight Billow Drop',
    descMy: 'နေရောင်ခြည်အောက် အထည်သား ညင်သာစွာ လေထဲဝဲကျလာသော Slow-Mo Reveal',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Summer Dress၊ Soft Cotton Tee၊ Loungewear နှင့် Breathable Linen များ',
    bestForLabelEn: 'Summer Dresses, Soft Cotton Tees, Loungewear & Breezy Linen',
    buildPrompt: () =>
      `Capture a dreamy slow-motion studio reveal where the exact clothing piece from the reference image settles gently downward in soft golden morning sunbeams onto a clean ivory linen surface with natural airy fabric flow, preserving the exact garment cut, print, logo, and colors completely sharp and unchanged.`,
  },
  {
    id: 'garment_rotating_linen_mannequin',
    number: 1060,
    name: 'Couture Linen Dress-Form Spin',
    descMy: 'စက်ချုပ် Atelier မှ Linen Mannequin ကိုယ်ထည်ပေါ်တွင် ဝတ်ဆင်လှည့်ပြမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Tailored Dress၊ Blazer/Suit၊ Bridal/Occasion Wear နှင့် Boutique Brand များ',
    bestForLabelEn: 'Tailored Dresses, Blazers, Suits, Bridal & Atelier Couture',
    buildPrompt: () =>
      `Showcase the exact garment from the reference image fitted cleanly onto a classic cream-linen couture atelier dress form with a turned walnut base rotating smoothly in warm Parisian-atelier morning light, keeping the original garment tailoring, buttons, pattern, and colors completely accurate and unchanged.`,
  },

  // 1061–1070: Boutique Hangers, Clothing Racks & Showroom Displays
  {
    id: 'garment_brass_boutique_rack',
    number: 1061,
    name: 'Brushed-Brass Boutique Rail Hero',
    descMy: 'ရွှေကြေးဝါ Boutique အဝတ်ချိတ်တန်းပေါ်တွင် ခမ်းနားစွာ ချိတ်ဆွဲပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Boutique Dress၊ Blouse/Shirt၊ Coat/Blazer နှင့် Premium Online Shop များ',
    bestForLabelEn: 'Boutique Dresses, Blouses, Blazers & Luxury Fashion Shops',
    buildPrompt: () =>
      `Present the exact clothing item from the reference image hanging crisply on a sleek brushed-brass minimalist boutique clothing rail against a warm limewashed plaster wall crossed by soft sunlit window shadows, gliding smoothly forward while keeping the original garment cut, details, and colors completely unchanged.`,
  },
  {
    id: 'garment_cedar_hanger_spotlight',
    number: 1062,
    name: 'Sculpted Walnut Hanger Spotlight',
    descMy: 'သစ်သားညို Hanger ပေါ်တွင် Spotlight ထိုးပြီး ခန့်ညားစွာ ပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Menswear Suit/Jacket၊ Dress Shirt၊ Wool Coat နှင့် Tailored Apparel များ',
    bestForLabelEn: 'Menswear Suits, Jackets, Dress Shirts & Tailored Coats',
    buildPrompt: () =>
      `Showcase the exact garment from the reference image suspended proudly on a contoured dark-walnut luxury hanger with brushed-brass hook centered under warm directional gallery lighting against a clean taupe backdrop, keeping the original garment silhouette, collar, stitching, and colors completely intact and unchanged.`,
  },
  {
    id: 'garment_sunlit_closet_rail',
    number: 1063,
    name: 'Sunlit Minimalist Wardrobe Rail',
    descMy: 'မနက်ခင်းနေရောင်ကျနေသော Minimalist ဗီရိုအဝတ်တန်း Hero ပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Everyday Casual၊ Linen/Cotton Top၊ Knitwear နှင့် Capsule Wardrobe များ',
    bestForLabelEn: 'Everyday Casuals, Cotton Tops, Knitwear & Capsule Wardrobes',
    buildPrompt: () =>
      `Film a calm bright lifestyle clothing showcase where the exact garment from the reference image hangs front-and-center on a natural oak wardrobe rail flanked by softly blurred neutral garments in warm morning window sunlight, pushing smoothly into hero focus while keeping the original garment completely unchanged.`,
  },
  {
    id: 'garment_seongsu_chrome_rack',
    number: 1064,
    name: 'Seoul Concept Store Chrome Rack',
    descMy: 'ဆိုးလ် Concept Store စတိုင် Chrome သတ္တုအဝတ်တန်း ခေတ်မီ Display',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'K-Fashion၊ Trendy Streetwear၊ Oversized Tee/Hoodie နှင့် Modern Brand များ',
    bestForLabelEn: 'K-Fashion, Streetwear, Oversized Tees, Hoodies & Trendy Brands',
    buildPrompt: () =>
      `Capture a sleek trendy Seoul Seongsu showroom shot featuring the exact clothing piece from the reference image displayed cleanly on a mirror-chrome architectural steel garment rack against raw light concrete walls and crisp linear gallery lighting, preserving its original design, graphics, and colors completely unchanged.`,
  },
  {
    id: 'garment_parisian_velvet_hanger',
    number: 1065,
    name: 'Parisian Velvet Hanger Alcove',
    descMy: 'ပါရီစတိုင် နံရံမုခ်ခုံးလေးထဲ ကတ္တီပါ Hanger ဖြင့် ချိတ်ဆွဲပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Silk/Satin Dress၊ Feminine Blouse၊ Bridal Robe နှင့် Romantic Boutique များ',
    bestForLabelEn: 'Silk Dresses, Feminine Blouses, Lace Pieces & Boutique Drops',
    buildPrompt: () =>
      `Present the exact garment from the reference image suspended delicately on a slim ivory velvet hanger inside a classic Parisian paneled cream wall alcove lit by soft romantic afternoon daylight, swaying almost imperceptibly while keeping the original garment pattern, lace or stitching, and colors completely unchanged.`,
  },
  {
    id: 'garment_boutique_window_golden',
    number: 1066,
    name: 'Flagship Boutique Window Display',
    descMy: 'ဇိမ်ခံဖက်ရှင်ဆိုင်ကြီး၏ မှန်ပြတင်းပေါက် Golden-Hour Display မြင်ကွင်း',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'New Season Hero Piece၊ Statement Coat/Dress နှင့် Flagship Launch များ',
    bestForLabelEn: 'Seasonal Hero Pieces, Statement Coats, Dresses & Launches',
    buildPrompt: () =>
      `Showcase the exact clothing item from the reference image displayed as the star piece inside an upscale flagship boutique window framed by warm golden-hour street reflections, travertine display blocks, and crisp museum-grade track spotlights, keeping the original garment design, logo, and colors completely intact and unchanged.`,
  },
  {
    id: 'garment_industrial_pipe_rack',
    number: 1067,
    name: 'Urban Loft Matte-Black Rail',
    descMy: 'Urban Loft အနက်ရောင်သံပိုက် အဝတ်တန်းနှင့် ခပ်မိုက်မိုက် Streetwear Display',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Denim Jacket၊ Graphic Hoodie၊ Streetwear/Workwear နှင့် Menswear များ',
    bestForLabelEn: 'Denim, Hoodies, Workwear, Streetwear & Menswear Collections',
    buildPrompt: () =>
      `Shoot an authentic urban-loft fashion showroom clip where the exact garment from the reference image hangs sharply on a matte-black industrial steel pipe rack against textured whitewashed brick bathed in crisp loft window light, gliding smoothly forward while keeping the original garment completely sharp and unchanged.`,
  },
  {
    id: 'garment_teak_wall_peg_hang',
    number: 1068,
    name: 'Minimalist Oak Wall-Peg Hang',
    descMy: 'သစ်သားနံရံချိတ်လေးပေါ်တွင် ရိုးရှင်းသပ်ရပ်စွာ ချိတ်ဆွဲပြသသော Look',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Linen Shirt၊ Knit Cardigan၊ Tote/Jacket နှင့် Scandi Minimalist Brand များ',
    bestForLabelEn: 'Linen Shirts, Cardigans, Lightweight Jackets & Scandi Apparel',
    buildPrompt: () =>
      `Present the exact clothing item from the reference image hanging naturally from a smooth turned-oak minimalist wall peg against a warm sun-dappled cream plaster wall with gentle leaf shadows shifting slowly across the surface, keeping the original garment cut, texture, and colors completely unchanged.`,
  },
  {
    id: 'garment_backlit_showroom_rail',
    number: 1069,
    name: 'Backlit Frosted-Glass Showroom',
    descMy: 'နောက်ခံအလင်းလင်းနေသော မှန်နံရံရှေ့ ခေတ်မီ Showroom အဝတ်တန်း',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Activewear/Techwear၊ Modern Menswear၊ Minimalist Dress နှင့် Studio Launch များ',
    bestForLabelEn: 'Activewear, Techwear, Modern Menswear & Minimalist Showrooms',
    buildPrompt: () =>
      `Showcase the exact garment from the reference image hanging cleanly on a sleek brushed-steel showroom rail in front of a softly luminous backlit frosted-glass architectural wall that highlights its crisp tailored outline and true color fidelity, preserving the original garment design and details completely unchanged.`,
  },
  {
    id: 'garment_rack_pull_forward_hero',
    number: 1070,
    name: 'Boutique Rack Hero Pull-Forward',
    descMy: 'အဝတ်တန်းပေါ်မှ အခြားအဝတ်များကြား ဒီဝတ်စုံကို ရှေ့သို့ထုတ်ပြသော Hook',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Best-Seller Pick၊ New Arrival Highlight နှင့် TikTok Boutique Hook များ',
    bestForLabelEn: 'Best-Seller Picks, New Arrivals & Boutique Shopping Hooks',
    buildPrompt: () =>
      `Film a snappy high-converting boutique hook where a clean hand gently parts neutral garments along a brass showroom rack and brings the hanger holding the exact clothing item from the reference image forward into crisp bright hero focus, keeping the original garment design, logo, and colors completely unchanged.`,
  },

  // 1071–1080: Aesthetic Outfit Flatlays & Folded Boutique Styling
  {
    id: 'garment_linen_bed_outfit_flatlay',
    number: 1071,
    name: 'Crisp Linen Bed Outfit Flatlay',
    descMy: 'အဖြူရောင် Linen အိပ်ရာခင်းပေါ်တွင် Aesthetic ကျကျ ခင်းကျင်းပြသသော Flatlay',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Everyday OOTD Set၊ Summer Dress၊ Pajama/Loungewear နှင့် Instagram Fashion များ',
    bestForLabelEn: 'Everyday OOTD Sets, Dresses, Loungewear & Cozy Fashion Flatlays',
    buildPrompt: () =>
      `Shoot an aesthetic sunlit overhead flatlay where the exact clothing piece from the reference image is neatly styled flat atop softly rumpled crisp ivory linen bedding beside subtle sunlit sunglasses and a small neutral bag corner, keeping the original garment shape, pattern, logo, and colors completely unchanged.`,
  },
  {
    id: 'garment_travertine_quiet_flatlay',
    number: 1072,
    name: 'Travertine Stone Quiet-Luxury Lay',
    descMy: 'Travertine ကျောက်ပြားပေါ်တွင် အဆင့်အတန်းမြင့် Quiet-Luxury Flatlay',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cashmere/Silk/Linen ဝတ်စုံ၊ Minimalist Shirt/Blazer နှင့် Boutique Brand များ',
    bestForLabelEn: 'Quiet-Luxury Apparel, Silk, Linen, Knitwear & Boutique Sets',
    buildPrompt: () =>
      `Capture a refined top-down luxury apparel flatlay arranging the exact garment from the reference image cleanly across warm honed cream travertine stone accented with soft architectural window shadows and a subtle gold bracelet edge, preserving the original garment texture, stitching, and colors completely unchanged.`,
  },
  {
    id: 'garment_concrete_streetwear_grid',
    number: 1073,
    name: 'Concrete Floor Streetwear Flatlay',
    descMy: 'ကွန်ကရစ်ကြမ်းပြင်ပေါ်တွင် Streetwear Hoodie/Tee ခပ်မိုက်မိုက် ခင်းပြမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Graphic Tee/Hoodie၊ Baggy Jeans/Cargo၊ Varsity Jacket နှင့် Streetwear Drop များ',
    bestForLabelEn: 'Graphic Tees, Hoodies, Cargo Pants, Denim & Streetwear Drops',
    buildPrompt: () =>
      `Film a crisp overhead streetwear flatlay on smooth raw gray architectural concrete showcasing the exact garment from the reference image laid out with authentic boxy streetwear folds alongside subtle cap and sneaker edge accents, gliding gently down while keeping the original graphic, fabric, and colors completely unchanged.`,
  },
  {
    id: 'garment_folded_boutique_marble',
    number: 1074,
    name: 'Boutique Folded Stack on Marble',
    descMy: 'စကျင်ကျောက်စားပွဲပေါ်တွင် သပ်ရပ်စွာ ခေါက်တင်ပြသထားသော Boutique Stack',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Polo/T-Shirt၊ Knit Sweater၊ Denim နှင့် Basic Everyday Apparel များ',
    bestForLabelEn: 'Polos, Tees, Sweaters, Denim & Boutique Folded Presentations',
    buildPrompt: () =>
      `Present the exact clothing item from the reference image crisply boutique-folded atop a sunlit white Carrara marble showroom table with soft directional sidelight emphasizing rich fabric thickness, knit gauge, and clean logo placement, keeping the original garment colors and details completely intact and unchanged.`,
  },
  {
    id: 'garment_suitcase_packing_flatlay',
    number: 1075,
    name: 'Vacation Carry-On Outfit Flatlay',
    descMy: 'ခရီးဆောင်သေတ္တာဘေးတွင် ခရီးသွားဝတ်စုံအဖြစ် ခင်းကျင်းပြသသော Flatlay',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Travel/Vacation Outfit၊ Wrinkle-Free Dress/Set၊ Linen Shirt နှင့် Resort Wear များ',
    bestForLabelEn: 'Vacation Outfits, Resort Wear, Travel Sets & Packing Essentials',
    buildPrompt: () =>
      `Shoot a bright wanderlust overhead flatlay on pale oak flooring beside an open ivory ribbed carry-on suitcase, straw hat rim, and passport sleeve, spotlighting the exact garment from the reference image neatly styled as the hero travel outfit while keeping its original pattern, logo, and colors completely unchanged.`,
  },
  {
    id: 'garment_monochrome_table_lay',
    number: 1076,
    name: 'Studio Color-Matched Flatlay',
    descMy: 'စတူဒီယိုနောက်ခံအရောင်နှင့် လိုက်ဖက်ညီသော Clean Editorial Flatlay',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Trendy Top/Dress၊ Activewear Set၊ Streetwear နှင့် Paid Social Ad များ',
    bestForLabelEn: 'Trendy Tops, Activewear Sets, Streetwear & High-CTR Social Ads',
    buildPrompt: () =>
      `Create a crisp overhead studio apparel flatlay laying the exact garment from the reference image with art-directed sculptural folds on a smooth complementary matte pastel paper sweep bathed in bright crisp editorial sunlight shadows, keeping the original garment cut, print, and colors completely unchanged.`,
  },
  {
    id: 'garment_autumn_knit_flatlay',
    number: 1077,
    name: 'Cozy Autumn Wood-Table Flatlay',
    descMy: 'နွေးထွေးသော သစ်သားစားပွဲပေါ် ဆောင်းဦး/ဆောင်းတွင်းဝတ်စုံ Flatlay ပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Sweater/Cardigan၊ Wool Coat၊ Flannel Shirt နှင့် Fall/Winter Apparel များ',
    bestForLabelEn: 'Sweaters, Cardigans, Coats, Flannels & Fall-Winter Collections',
    buildPrompt: () =>
      `Capture a cozy warm-toned overhead fashion flatlay on honeyed natural oak planks accented with a ceramic coffee cup edge and subtle golden autumn sunlight streaming across the exact garment from the reference image laid neatly at center frame, preserving its original weave, design, and colors completely unchanged.`,
  },
  {
    id: 'garment_resort_straw_flatlay',
    number: 1078,
    name: 'Coastal Resort Sand-Stone Flatlay',
    descMy: 'ကမ်းခြေ Resort ကျောက်ပြားပေါ်တွင် နွေရာသီဝတ်စုံနှင့် နေရောင်ခြည် Flatlay',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Beach Dress၊ Linen Shorts/Top၊ Swimwear နှင့် Tropical Summer Fashion များ',
    bestForLabelEn: 'Beach Dresses, Summer Linen, Swimwear & Tropical Resort Wear',
    buildPrompt: () =>
      `Present a sunlit tropical resort overhead flatlay on pale coral limestone crossed by gently swaying palm-leaf shadows beside a woven raffia tote corner, showcasing the exact clothing item from the reference image cleanly centered with its original print, cut, and colors completely sharp and unchanged.`,
  },
  {
    id: 'garment_clean_catalog_overhead',
    number: 1079,
    name: 'Pure White E-Com Garment Flatlay',
    descMy: 'အဖြူရောင်နောက်ခံသန့်သန့်ပေါ် ၉၀° အပေါ်စီး E-Commerce Garment Flatlay',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Online Fashion Catalog အားလုံး၊ T-Shirt/Shirt/Pants နှင့် Clean Storefront များ',
    bestForLabelEn: 'All Online Fashion Stores, Tees, Shirts, Pants & Clean Catalogs',
    buildPrompt: () =>
      `Deliver a razor-sharp 90-degree overhead commercial garment flatlay presenting the exact clothing piece from the reference image pressed neatly flat on a seamless pure-white studio tabletop with even shadowless color-true lighting and a gentle smooth zoom-in keeping the original garment completely unchanged.`,
  },
  {
    id: 'garment_capsule_trio_styling',
    number: 1080,
    name: 'Boutique Stylist Table Pairing',
    descMy: 'ဖက်ရှင် Stylist စားပွဲပေါ်တွင် အိတ်/မျက်မှန်အရိပ်များနှင့် တွဲဖက်ခင်းပြမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Complete Outfit Inspiration၊ Office/Casual Wear နှင့် High-AOV Styling Ad များ',
    bestForLabelEn: 'Outfit Inspiration, Capsule Styling & High-Conversion Fashion Ads',
    buildPrompt: () =>
      `Shoot a chic stylist-curated overhead flatlay on a matte warm-stone studio table pairing the exact clothing item from the reference image at center stage with minimal neutral accessories softly framing the corners in bright editorial daylight, preserving the original garment design, logo, and colors completely unchanged.`,
  },

  // 1081–1090: Fabric Texture, Stitching, Stretch & Quality Proof Macros
  {
    id: 'garment_macro_weave_fiber_glide',
    number: 1081,
    name: 'Ultra-Macro Fabric Weave Glide',
    descMy: 'အထည်သားရက်လုပ်ပုံနှင့် ချည်မျှင်အရည်အသွေးကို Macro Lens ဖြင့် ဖြတ်ပြ Demo',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Premium Cotton/Linen/Silk/Wool နှင့် အထည်သားအရည်အသွေး အသားပေး Brand များ',
    bestForLabelEn: 'Premium Cotton, Linen, Silk, Wool & Quality-First Apparel Brands',
    buildPrompt: () =>
      `Film a luxurious cinema-macro slider pass gliding closely over the surface of the exact garment from the reference image under soft grazing directional sunlight to highlight genuine rich fabric weave, tactile softness, and crisp fiber quality before pulling smoothly back to reveal the full garment completely unchanged.`,
  },
  {
    id: 'garment_precision_stitch_scan',
    number: 1082,
    name: 'Tailored Seam & Stitch Craft Macro',
    descMy: 'ချုပ်ရိုးချုပ်သား သပ်ရပ်တိကျမှုကို အနီးကပ်ပြသပြီး အရည်အသွေးသက်သေပြ Demo',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Tailored Suit/Blazer၊ Raw Denim၊ Premium Shirt နှင့် Craftsmanship Apparel များ',
    bestForLabelEn: 'Tailored Suits, Denim, Premium Shirts & Quality-Crafted Garments',
    buildPrompt: () =>
      `Capture a precision tailoring close-up gliding smoothly along crisp seams, hem edges, and clean structural lines of the exact clothing item from the reference image laid on a warm atelier worktable in crisp natural light, emphasizing authentic craftsmanship while keeping the original garment design and colors completely unchanged.`,
  },
  {
    id: 'garment_backlit_breathable_glow',
    number: 1083,
    name: 'Sunlit Breathable Airy Fabric Proof',
    descMy: 'နေရောင်ခြည်ဖောက်ထွင်းပြပြီး လေဝင်လေထွက်ကောင်း ပေါ့ပါးမှု သက်သေပြ Demo',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Summer Linen/Cotton၊ Cooling Activewear၊ Chiffon နှင့် Tropical Climate Wear များ',
    bestForLabelEn: 'Summer Linen, Cooling Activewear, Breathable Cotton & Chiffon',
    buildPrompt: () =>
      `Showcase a refreshing textile-proof close-up where warm natural morning sunlight gently backlights the exact garment from the reference image rippling lightly in a soft breeze against a bright airy window, proving lightweight breathable comfort while keeping the original garment cut, print, and colors completely unchanged.`,
  },
  {
    id: 'garment_hand_brush_softness_feel',
    number: 1084,
    name: 'Tactile Hand-Brush Softness Feel',
    descMy: 'လက်ဖြင့် ညင်သာစွာ ပွတ်သပ်ပြပြီး အထည်သားနူးညံ့အိစက်မှုကို ခံစားရစေသော Demo',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Soft Cotton Tee၊ Cashmere/Knit၊ Silk/Satin Pajama နှင့် Loungewear များ',
    bestForLabelEn: 'Soft Cotton Tees, Cashmere Knits, Silk Loungewear & Cozy Sets',
    buildPrompt: () =>
      `Film a satisfying sensory close-up where a clean manicured hand glides gently across the draped surface of the exact garment from the reference image resting on a sunlit linen table, highlighting velvety tactile softness and smooth fabric recovery while keeping the original garment design, logo, and colors completely unchanged.`,
  },
  {
    id: 'garment_water_repellent_beads',
    number: 1085,
    name: 'Water-Repellent Raindrop Bead Roll',
    descMy: 'အထည်ပေါ် ရေစက်လိမ့်ဆင်းပြပြီး ရေစိုခံ/အစွန်းခံအရည်အသွေး သက်သေပြ Demo',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Windbreaker/Rain Jacket၊ Performance Pants၊ Outdoor Coat နှင့် Techwear များ',
    bestForLabelEn: 'Windbreakers, Outdoor Jackets, Techwear & Water-Repellent Pants',
    buildPrompt: () =>
      `Capture a crisp 120fps studio proof demonstration where sparkling crystal-clear water droplets land lightly on a taut angled surface of the exact outerwear garment from the reference image and bead up cleanly rolling smoothly off in slow motion, keeping the original garment design, logo, and colors completely intact and unchanged.`,
  },
  {
    id: 'garment_steam_wrinkle_refresh',
    number: 1086,
    name: 'Atelier Steam Refresh Crisp Finish',
    descMy: 'ရေနွေးငွေ့ Steam ပါးပါးလေးဖြတ်သွားပြီး သပ်ရပ်ပြောင်လက်သွားသော Atelier Demo',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Dress Shirt၊ Silk Blouse၊ Suit/Blazer၊ Gown နှင့် Boutique Ready-to-Wear များ',
    bestForLabelEn: 'Dress Shirts, Silk Blouses, Suits, Gowns & Ready-to-Wear Apparel',
    buildPrompt: () =>
      `Film a serene couture-atelier preparation shot where delicate wisps of sunlit white garment-steamer vapor drift gently upward past the exact clothing piece from the reference image hanging crisply on a wooden hanger, leaving it spotless and impeccably smooth while preserving its original design and colors completely unchanged.`,
  },
  {
    id: 'garment_collar_button_macro',
    number: 1087,
    name: 'Collar, Lapel & Button Craft Close-Up',
    descMy: 'ကော်လာ၊ ကြယ်သီးနှင့် အင်္ကျီလည်ပင်းပိုင်း အနုစိတ်လက်ရာကို အနီးကပ်ပြသ Demo',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Button-Down Shirt၊ Polo၊ Blazer/Trench Coat နှင့် Tailored Dress များ',
    bestForLabelEn: 'Button-Down Shirts, Polos, Blazers, Coats & Tailored Dresses',
    buildPrompt: () =>
      `Shoot an editorial macro focus-pull sweeping smoothly across the crisp neckline, collar structure, and fine trims of the exact garment from the reference image bathed in soft warm gallery sidelight, showcasing luxury attention to detail while keeping the original garment design, logo, and colors completely unchanged.`,
  },
  {
    id: 'garment_fleece_knit_plush_macro',
    number: 1088,
    name: 'Cozy Knit & Heavyweight Plush Macro',
    descMy: 'ချည်ထိုးသားနှင့် Heavyweight အထည်သား ထူထဲနွေးထွေးမှုကို အနီးကပ်ပြသ Demo',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Heavyweight Hoodie၊ Cable-Knit Sweater၊ Fleece Jacket နှင့် Winter Wear များ',
    bestForLabelEn: 'Heavyweight Hoodies, Sweaters, Fleece Jackets & Cozy Knitwear',
    buildPrompt: () =>
      `Present a warm golden-light close-up gliding slowly across the rich plush texture and substantial heavyweight drape of the exact garment from the reference image folded gracefully on a sunlit oak console, communicating cozy premium warmth while preserving the original garment pattern, logo, and colors completely unchanged.`,
  },
  {
    id: 'garment_zipper_hardware_glint',
    number: 1089,
    name: 'Hardware, Zip & Trim Specular Glint',
    descMy: 'ဇစ်၊ သတ္တုကွင်းနှင့် Detail Hardware များ၏ တောက်ပသပ်ရပ်မှုကို အနီးကပ်ပြ Demo',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Zip Hoodie/Jacket၊ Leather/Denim Wear၊ Cargo Pants နှင့် Utility Outerwear များ',
    bestForLabelEn: 'Zip Jackets, Denim, Leather Apparel, Cargos & Utility Wear',
    buildPrompt: () =>
      `Capture a sleek dark-studio macro pass where crisp moving key light catches subtle metallic sheen along structural accents, edges, and crisp tailoring of the exact garment from the reference image before pulling smoothly out to full silhouette view, keeping the original garment design, hardware, and colors completely unchanged.`,
  },
  {
    id: 'garment_sunlit_colorfast_vibrancy',
    number: 1090,
    name: 'True-Color Daylight Vibrancy Pass',
    descMy: 'သဘာဝနေရောင်ခြည်အောက် အဝတ်အစား၏ တကယ့်အရောင်အသွေးအစစ်ကို ပြသ Demo',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Colorful Dress/Top၊ Printed Apparel၊ Summer Shirt နှင့် Color-Accurate Shop Ad များ',
    bestForLabelEn: 'Colorful Dresses, Printed Tops, Summer Wear & True-Color Ads',
    buildPrompt: () =>
      `Film a crisp natural-daylight showcase beside a floor-to-ceiling studio window where pure bright sunlight illuminates the exact clothing item from the reference image hanging cleanly on a minimalist stand, displaying rich true-to-life dye vibrancy and print clarity while keeping the original garment completely unchanged.`,
  },

  // 1091–1100: Apparel Packaging, Garment Bags & Brand Unboxing
  {
    id: 'garment_frosted_zipbag_unbox',
    number: 1091,
    name: 'Frosted Zip-Pouch Apparel Unbox',
    descMy: 'ခေတ်မီ Frosted Zip-Lock အဝတ်အိတ်ကို ဖွင့်ထုတ်ပြသသော TikTok Brand Unboxing',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Streetwear Tee/Hoodie၊ Activewear Set၊ Online Clothing Brand နှင့် TikTok Shop များ',
    bestForLabelEn: 'Streetwear Drops, Activewear, Online Brands & TikTok Apparel',
    buildPrompt: () =>
      `Film a super-satisfying overhead fashion unboxing on a clean sunlit oak desk where manicured hands smoothly unzip a sleek matte-frosted reusable apparel pouch and unfold the exact clothing item from the reference image neatly into crisp view, keeping the original garment print, logo, and colors completely unchanged.`,
  },
  {
    id: 'garment_tissue_boutique_box_open',
    number: 1092,
    name: 'Luxury Tissue Apparel Box Open',
    descMy: 'ဇိမ်ခံအဝတ်အထည် Gift Box မှ Tissue စက္ကူဖယ်ပြီး ဝတ်စုံထုတ်ပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Boutique Dress၊ Silk Shirt၊ Cashmere Sweater နှင့် Luxury Fashion Gift များ',
    bestForLabelEn: 'Boutique Dresses, Silk Shirts, Luxury Knits & Fashion Gifts',
    buildPrompt: () =>
      `Capture a refined first-person unboxing on a warm cream marble counter where a rigid ivory fashion-house box opens cleanly and crisp translucent tissue folds smoothly back to reveal the exact garment from the reference image neatly folded inside in soft daylight, keeping the original garment completely unchanged.`,
  },
  {
    id: 'garment_garment_bag_unzip_reveal',
    number: 1093,
    name: 'Atelier Garment Bag Slow Unzip',
    descMy: 'Suit/Dress Garment Bag ဇစ်ကို အနှေးဆွဲဖွင့်ပြီး ဝတ်စုံပေါ်ထွက်လာမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Tailored Suit/Blazer၊ Evening Gown၊ Wool Coat နှင့် Designer Couture များ',
    bestForLabelEn: 'Tailored Suits, Evening Gowns, Designer Coats & Formal Wear',
    buildPrompt: () =>
      `Present a dramatic luxury-tailor reveal where a matte-black breathable cotton garment cover hanging on a brass rack unzips smoothly downward and parts open to spotlight the exact clothing item from the reference image impeccably pressed inside under warm showroom lights, keeping the original garment completely unchanged.`,
  },
  {
    id: 'garment_kraft_apparel_mailer',
    number: 1094,
    name: 'Eco Fashion Mailer Pull-Tab Open',
    descMy: 'Eco-Friendly ဖက်ရှင်ပါဆယ်အိတ် ဆွဲဖောက်ပြီး ဝတ်စုံအသစ် ထုတ်ပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Sustainable Fashion၊ Everyday Tee/Jeans နှင့် Fast-Shipping TikTok Shop များ',
    bestForLabelEn: 'Sustainable Apparel, Casual Basics & Fast-Shipping Fashion Shops',
    buildPrompt: () =>
      `Shoot an authentic bright-daylight tabletop unboxing where a neat recyclable kraft clothing parcel tears open cleanly along its pull strip and reveals the exact garment from the reference image freshly folded and crisp on a sunny linen desk, preserving its original design, logo, and colors completely unchanged.`,
  },
  {
    id: 'garment_satin_ribbon_dress_box',
    number: 1095,
    name: 'Satin-Ribbon Couture Box Unveil',
    descMy: 'ပိုးဖဲကြိုးချည် ဖက်ရှင်သေတ္တာဖွင့်ပြီး အဝတ်အစားလက်ဆောင် ထုတ်ပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Occasion Dress၊ Silk Pajama/Robe၊ Gift Apparel နှင့် Special Collection များ',
    bestForLabelEn: 'Occasion Dresses, Silk Robes, Fashion Gifts & Special Editions',
    buildPrompt: () =>
      `Film a graceful slow-motion gift unboxing on a sunlit Parisian boudoir vanity where a champagne satin ribbon unknots effortlessly off a textured blush apparel gift box, lifting the lid to unveil the exact garment from the reference image nestled cleanly inside with its original design and colors completely unchanged.`,
  },
  {
    id: 'garment_fresh_steamed_atelier',
    number: 1096,
    name: 'Tailor Atelier Ready-to-Wear Reveal',
    descMy: 'ဒီဇိုင်နာစက်ချုပ်ခန်းမှ လတ်လတ်ဆတ်ဆတ် ပြီးစီးထွက်ပေါ်လာသော Atelier Reveal',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Designer Brand၊ Custom/Boutique Tailoring၊ Linen/Silk Dress နှင့် Artisan Label များ',
    bestForLabelEn: 'Designer Labels, Boutique Tailoring, Linen & Artisan Fashion',
    buildPrompt: () =>
      `Showcase the exact clothing piece from the reference image presented proudly on a minimalist brass atelier stand inside a sunlit fashion designer studio with softly blurred fabric bolts and sketchbooks behind, pushing smoothly forward while keeping the original garment cut, details, and colors completely unchanged.`,
  },
  {
    id: 'garment_hangtag_prestige_macro',
    number: 1097,
    name: 'Boutique Finish & Detail Hero Glide',
    descMy: 'အဝတ်အထည်၏ ဘရန်းအဆင့်အတန်းနှင့် သပ်ရပ်သော Finish ကို ဂုဏ်ယူစွာ ပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Branded Clothing Line၊ Local Designer Brand၊ Streetwear နှင့် Boutique Launch များ',
    bestForLabelEn: 'Branded Clothing Lines, Local Designers, Streetwear & Boutiques',
    buildPrompt: () =>
      `Capture a crisp luxury-brand presentation gliding smoothly from a tight macro of pristine fabric drape and fine tailored edge finishing outward to frame the entire exact garment from the reference image hanging cleanly in warm boutique lighting, preserving every original logo, pattern, and color completely unchanged.`,
  },
  {
    id: 'garment_cotton_tote_pullout',
    number: 1098,
    name: 'Canvas Boutique Tote Pull-Out',
    descMy: 'ချည်သား Boutique Tote အိတ်ထဲမှ ဝတ်စုံအသစ်ကို ထုတ်ပြသသော Aesthetic UGC',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Casual Streetwear၊ Korean Boutique၊ Eco Fashion နှင့် Weekend Haul များ',
    bestForLabelEn: 'Casual Streetwear, Korean Boutiques, Eco Apparel & Weekend Hauls',
    buildPrompt: () =>
      `Film a relatable bright-morning UGC haul shot on a sunny wooden table where a natural unbleached cotton boutique tote bag sits open beside fresh flowers as clean hands smoothly lift and display the exact clothing item from the reference image clearly to the lens, keeping its original design and colors completely unchanged.`,
  },
  {
    id: 'garment_shopping_bag_tissue_peek',
    number: 1099,
    name: 'Flagship Shopping Bag Reveal',
    descMy: 'Flagship ဆိုင်ကြီး၏ Shopping Bag ထဲမှ ဝတ်စုံအသစ်ကို ထုတ်ယူပြသမှု',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Shopping Haul Video၊ New Collection Drop နှင့် Boutique Flagship Ad များ',
    bestForLabelEn: 'Shopping Hauls, New Collection Drops & Boutique Flagship Clips',
    buildPrompt: () =>
      `Present a chic sunlit dressing-room haul clip where a matte-ivory luxury boutique shopping bag with woven cord handles sits on a marble bench while the exact garment from the reference image is lifted cleanly out and held smoothly in crisp hero view, preserving its original silhouette, print, and colors completely unchanged.`,
  },
  {
    id: 'garment_signature_1100_atelier',
    number: 1100,
    name: 'Signature Fashion House #1100 Finale',
    descMy: 'Style ၁,၁၀၀ ပြည့် အထူး Fashion House ခမ်းနားဆုံး Atelier Garment Showcase',
    styleCategory: 'apparel_fabric_display',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Flagship Fashion Brand၊ Signature Collection နှင့် အဝတ်အထည်အားလုံးအတွက် အထူး #1100 Style',
    bestForLabelEn: 'Flagship Fashion Houses, Signature Drops & Universal #1100 Apparel',
    buildPrompt: () =>
      `Create the ultimate fashion-house signature showcase presenting the exact clothing item from the reference image suspended cleanly in invisible sculptural form at the center of a grand sunlit limestone-and-brass Paris couture salon bathed in golden cathedral window beams and gentle slow-motion fabric movement, keeping the original garment design, stitching, logo, and colors completely intact and unchanged.`,
  },
];
