import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type UnboxingDemoPromptStyleId =
  | 'demo_magnetic_giftbox_open'
  | 'demo_kraft_mailer_unfold'
  | 'demo_tissue_paper_peel'
  | 'demo_sliding_drawer_box'
  | 'demo_velvet_pouch_reveal'
  | 'demo_acrylic_case_lid_lift'
  | 'demo_travel_pouch_unzip'
  | 'demo_satin_ribbon_unbox'
  | 'demo_mystery_parcel_slice'
  | 'demo_foam_insert_cradle'
  | 'demo_knolling_grid_overhead'
  | 'demo_vanity_morning_flatlay'
  | 'demo_monochrome_color_flatlay'
  | 'demo_marble_sink_flatlay'
  | 'demo_edc_desk_flatlay'
  | 'demo_gym_bag_essentials_lay'
  | 'demo_acrylic_tray_flatlay'
  | 'demo_beach_tote_flatlay'
  | 'demo_window_shadow_flatlay'
  | 'demo_gift_bundle_flatlay'
  | 'demo_waterproof_droplet_proof'
  | 'demo_featherlight_scale_proof'
  | 'demo_texture_swatch_beside'
  | 'demo_pocket_size_palm_scale'
  | 'demo_ingredient_botanical_ring'
  | 'demo_cool_frost_fresh_proof'
  | 'demo_split_light_before_after'
  | 'demo_macro_craftsmanship_scan'
  | 'demo_matte_grip_surface_test'
  | 'demo_crystal_purity_backlight'
  | 'demo_turntable_360_studio'
  | 'demo_pure_white_catalog_sweep'
  | 'demo_warm_beige_ecom_studio'
  | 'demo_duotone_colorblock_stage'
  | 'demo_glossy_mirror_packshot'
  | 'demo_tiered_acrylic_risers'
  | 'demo_negative_space_ad_frame'
  | 'demo_beauty_dish_softbox_pro'
  | 'demo_floating_shadow_packshot'
  | 'demo_hero_pedestal_spec_clean'
  | 'demo_tiktok_haul_table_lineup'
  | 'demo_whats_in_my_bag_spill'
  | 'demo_nightstand_routine_grab'
  | 'demo_mirror_cabinet_shelf_pick'
  | 'demo_car_console_daily_reach'
  | 'demo_workday_desk_companion'
  | 'demo_carryon_pouch_travel_check'
  | 'demo_cozy_couch_parcel_haul'
  | 'demo_kitchen_counter_daily_hero'
  | 'demo_five_star_bestseller_stage';

export interface UnboxingDemoReadyMadePromptStyle {
  id: UnboxingDemoPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'unboxing_demo_lab';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const UNBOXING_DEMO_READY_MADE_PROMPT_STYLES: UnboxingDemoReadyMadePromptStyle[] = [
  // 851–860: Unboxing, Mailer Box & First-Impression Opens
  {
    id: 'demo_magnetic_giftbox_open',
    number: 851,
    name: 'Magnetic Rigid Box Unbox',
    descMy: 'သံလိုက်အဖုံး Premium ဘူးကို ညင်သာစွာဖွင့်ပြသော First-Impression Unboxing',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Luxury Skincare၊ ရေမွှေး၊ Smartphone/Watch နှင့် Gift Box Product များ',
    bestForLabelEn: 'Luxury Skincare, Perfume, Flagship Tech & Rigid Gift Boxes',
    buildPrompt: () =>
      `Film a crisp first-person tabletop unboxing where clean manicured hands gently lift the hinged lid of a matte-cream magnetic presentation box, smoothly revealing the exact product from the reference image nestled cleanly inside soft molded padding under bright natural window light while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_kraft_mailer_unfold',
    number: 852,
    name: 'Eco Kraft Mailer Unfold',
    descMy: 'Online မှာယူလာသော Kraft ပါဆယ်ဘူးကို ဖွင့်ထုတ်ပြသသည့် TikTok Unboxing',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'TikTok Shop Best Seller၊ Organic Skincare၊ Supplement နှင့် Pet Product များ',
    bestForLabelEn: 'TikTok Shop Deliveries, Organic Beauty, Supplements & Pet Goods',
    buildPrompt: () =>
      `Shoot an authentic sunlit overhead unboxing where a neat corrugated kraft e-commerce mailer box opens cleanly on a warm oak desk, parting crisp shredded eco-paper to spotlight the exact product from the reference image resting pristine inside, keeping its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'demo_tissue_paper_peel',
    number: 853,
    name: 'Crisp Tissue Paper Peel',
    descMy: 'ပါးလွှာသော Tissue စက္ကူလွှာကို ဖယ်လိုက်ပြီး Product ထင်ရှားပေါ်လာမှု',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Boutique Skincare၊ ဖက်ရှင်အဝတ်အထည်/အိတ်၊ ဖယောင်းတိုင်နှင့် Gift Set များ',
    bestForLabelEn: 'Boutique Beauty, Fashion Accessories, Candles & Curated Gifts',
    buildPrompt: () =>
      `Capture a tactile close-up unboxing where delicate translucent white wrapping tissue paper folds smoothly back to left and right inside a clean boutique parcel box, unveiling the exact product from the reference image bathed in soft daylight while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_sliding_drawer_box',
    number: 854,
    name: 'Slide-Out Sleeve Drawer Unbox',
    descMy: 'ဆွဲထုတ်ရသော Drawer ဘူးပုံစံဖြင့် ချောမွေ့စွာ ဖွင့်ပြသမှု',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'လက်ဝတ်ရတနာ၊ နာရီ၊ Earbuds/Gadget၊ Lipstick နှင့် Premium Serum များ',
    bestForLabelEn: 'Jewelry, Watches, Earbuds, Lipsticks & Luxury Serums',
    buildPrompt: () =>
      `Present a sleek satisfying studio unboxing where a ribbed-ribbon pull tab smoothly slides an inner tray out of a minimalist architectural sleeve box on a light travertine tabletop, bringing the exact product from the reference image cleanly into hero focus while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_velvet_pouch_reveal',
    number: 855,
    name: 'Velvet Drawstring Pouch Pull',
    descMy: 'ကတ္တီပါအိတ်ကြိုးလေး ဖြည်ပြီး အတွင်းမှ Product ထုတ်ပြသမှု',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Jewelry/Sunglasses၊ Luxury Perfume၊ Hair Tool နှင့် Compact Tech များ',
    bestForLabelEn: 'Fine Jewelry, Sunglasses, Perfumes & Premium Portable Tech',
    buildPrompt: () =>
      `Film an intimate luxury unboxing on a sunlit linen vanity where a soft champagne velvet drawstring pouch loosens gently and unveils the exact product from the reference image resting cleanly beside it in crisp macro focus, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'demo_acrylic_case_lid_lift',
    number: 856,
    name: 'Clear Acrylic Display Lift',
    descMy: 'ကြည်လင်သော Acrylic ဖန်အဖုံးကို မတင်ဖွင့်ပြသော Clean Unboxing',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Collector Gadget၊ Modern Skincare၊ Watch/Eyewear နှင့် Clean Design Item များ',
    bestForLabelEn: 'Modern Tech, Skincare Bottles, Eyewear & Display Collectibles',
    buildPrompt: () =>
      `Showcase a pristine modern unboxing where a crystal-clear museum-grade acrylic showcase cover lifts smoothly upward off a white studio base, revealing the exact product from the reference image sparkling under crisp softbox highlights while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_travel_pouch_unzip',
    number: 857,
    name: 'Travel Organizer Zip-Open',
    descMy: 'ခရီးဆောင် Pouch အိတ် ဇစ်ဖွင့်ပြီး အတွင်းမှ Product ကို ဖော်ပြမှု',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'gadget', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Travel Skincare/Makeup၊ Powerbank/Cable၊ Daily Supplement နှင့် Mini Item များ',
    bestForLabelEn: 'Travel Skincare, Tech Organizers, Mini Grooming & Carry-On Goods',
    buildPrompt: () =>
      `Shoot an authentic aesthetic POV demo where a quilted cream cosmetic travel pouch unzips cleanly on a bright hotel vanity desk, neatly displaying the exact product from the reference image positioned front and center inside while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_satin_ribbon_unbox',
    number: 858,
    name: 'Satin Ribbon Untie Reveal',
    descMy: 'ပိုးဖဲကြိုးလေး ဖြည်လိုက်ပြီး လက်ဆောင်ဘူးအဖုံး ဖွင့်ပြသမှု',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Gift Set၊ ရေမွှေး၊ လက်ဝတ်ရတနာ၊ ချောကလက်/လက်ဖက်ရည်နှင့် Special Edition များ',
    bestForLabelEn: 'Gift Sets, Perfume, Jewelry, Chocolates & Special Editions',
    buildPrompt: () =>
      `Capture a graceful slow-motion unboxing where a delicate ivory satin bow unties effortlessly atop a textured gift box and the lid lifts cleanly away to spotlight the exact product from the reference image in warm editorial daylight, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_mystery_parcel_slice',
    number: 859,
    name: 'TikTok Parcel Arrival Open',
    descMy: 'အိမ်ရှေ့ရောက်လာသော ပါဆယ်ထုပ်ကို ချက်ချင်းဖွင့်ပြသည့် Real Unboxing',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion', 'wellness', 'pet'],
    bestForProfiles: [
      'skincare_beauty',
      'home_kitchen',
      'electronics_gadget',
      'fashion_apparel',
      'wellness_supplement',
      'pet_care',
    ],
    bestForLabelMy: 'TikTok Shop Viral Product အားလုံး၊ Flash Sale Order နှင့် Fast-Delivery Ad များ',
    bestForLabelEn: 'All TikTok Shop Best Sellers, Haul Orders & Delivery Ads',
    buildPrompt: () =>
      `Film a relatable bright-daylight desk unboxing where clean hands smoothly peel back the shipping seal of a fresh cardboard delivery parcel and lift out the exact product from the reference image straight toward the camera in sharp natural focus, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_foam_insert_cradle',
    number: 860,
    name: 'Precision Molded Tray Reveal',
    descMy: 'တိကျစွာ ပုံသွင်းထားသော Foam Tray ထဲမှ Product ကို ခမ်းနားစွာ ပြသမှု',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['gadget', 'beauty', 'home', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'Smartphone/Audio/Camera၊ Beauty Device၊ Smart Watch နှင့် Precision Tool များ',
    bestForLabelEn: 'Smartphones, Audio Gear, Beauty Devices & Precision Tools',
    buildPrompt: () =>
      `Present a razor-sharp tech-review style unboxing where a sleek matte charcoal packaging lid rises smoothly to showcase the exact product from the reference image seated snugly inside a precision-cut protective cradle under soft overhead studio lighting, keeping its original design, logo, colors, and packaging completely intact and unchanged.`,
  },

  // 861–870: Overhead Flatlay & Aesthetic Knolling Grids
  {
    id: 'demo_knolling_grid_overhead',
    number: 861,
    name: 'Precision Knolling 90° Grid',
    descMy: 'အပေါ်တည့်တည့်မှ ၉၀ ဒီဂရီ အတိအကျ စီတန်းထားသော Clean Knolling Flatlay',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['gadget', 'fashion', 'home', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'home_kitchen', 'skincare_beauty'],
    bestForLabelMy: 'EDC Tech/Gadget၊ Travel Kit၊ Skincare Set နှင့် Minimalist Catalog Ad များ',
    bestForLabelEn: 'EDC Tech, Travel Kits, Skincare Routines & Minimalist Catalogs',
    buildPrompt: () =>
      `Shoot an ultra-satisfying top-down 90-degree overhead knolling flatlay on a seamless matte light-gray board where subtle minimalist lifestyle accessories align in crisp parallel geometry around the exact product from the reference image centered cleanly as the unmistakable hero, with a gentle vertical zoom-in preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_vanity_morning_flatlay',
    number: 862,
    name: 'Sunlit Vanity Routine Flatlay',
    descMy: 'မနက်ခင်း နေရောင်ကျနေသော အလှပြင်စားပွဲ အပေါ်စီး Flatlay မြင်ကွင်း',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Morning Skincare၊ Sunscreen/Serum၊ Makeup/Lip နှင့် Perfume Routine များ',
    bestForLabelEn: 'Morning Skincare, Sunscreens, Makeup Staples & Daily Perfumes',
    buildPrompt: () =>
      `Capture a dreamy overhead vanity flatlay on warm cream travertine stone bathed in dappled morning sunlight beside a small hand mirror, silk hair clip, and cotton pads, placing the exact product from the reference image squarely at the visual centerpiece while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_monochrome_color_flatlay',
    number: 863,
    name: 'Monochrome Color-Pop Flatlay',
    descMy: 'တစ်ရောင်တည်း တောက်ပသော နောက်ခံပေါ်တွင် အပေါ်စီး Color-Pop Flatlay',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Trendy Cosmetics၊ Colorful Tech/Case၊ Drink/Snack နှင့် Paid Social Static/Motion Ad များ',
    bestForLabelEn: 'Bold Cosmetics, Colorful Tech, Drinks & High-CTR Social Ads',
    buildPrompt: () =>
      `Create a punchy studio overhead flatlay on a crisp pastel-toned seamless backdrop with clean sculpted geometric risers and crisp directional sunlight shadows framing the exact product from the reference image centered in bold commercial clarity, keeping its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'demo_marble_sink_flatlay',
    number: 864,
    name: 'Spa Marble Counter Flatlay',
    descMy: 'စကျင်ကျောက် Spa စားပွဲပေါ်တွင် သန့်ရှင်းလတ်ဆတ်သော Overhead Flatlay',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Cleanser/Toner/Serum၊ Body Wash၊ Oral Care နှင့် Bathroom Essential များ',
    bestForLabelEn: 'Cleansers, Serums, Body Care, Oral Care & Spa Essentials',
    buildPrompt: () =>
      `Film a serene overhead flatlay across white veined Carrara marble accented with a folded waffle-knit white hand towel, smooth river pebbles, and a few clean water droplets framing the exact product from the reference image in bright crisp spa daylight, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_edc_desk_flatlay',
    number: 865,
    name: 'Clean Tech Desk EDC Flatlay',
    descMy: 'အလုပ်စားပွဲပေါ်မှ နေ့စဉ်သုံး Tech & Lifestyle အပေါ်စီး Flatlay',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['gadget', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Powerbank/Earbuds/Mouse၊ Watch/Wallet၊ Tumbler နှင့် Office Essential များ',
    bestForLabelEn: 'Everyday Tech, Watches, Wallets, Tumblers & Office Essentials',
    buildPrompt: () =>
      `Shoot a sharp top-down everyday-carry flatlay on a matte walnut and felt desk mat alongside a closed silver laptop corner, minimalist notebook, and ceramic espresso cup, highlighting the exact product from the reference image cleanly at the center with a smooth slow overhead glide keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_gym_bag_essentials_lay',
    number: 866,
    name: 'Active Wellness Gym Flatlay',
    descMy: 'Gym နှင့် ကျန်းမာရေးလေ့ကျင့်ခန်းသုံး ပစ္စည်းများ အပေါ်စီး Flatlay',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['wellness', 'fashion', 'beauty', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'beverage_food', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Protein/Electrolyte/Collagen၊ Activewear၊ Sport Watch နှင့် Deodorant/Mist များ',
    bestForLabelEn: 'Supplements, Hydration, Activewear, Sport Tech & Gym Essentials',
    buildPrompt: () =>
      `Present an energetic sunlit overhead wellness flatlay on a pale sage-green yoga mat surrounded neatly by a rolled gym towel, minimalist wireless earbuds, and water bottle silhouette, spotlighting the exact product from the reference image sharply at center frame while preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_acrylic_tray_flatlay',
    number: 867,
    name: 'Fluted Glass Tray Flatlay',
    descMy: 'ဖန်လင်ဗန်းလှလှပေါ်တွင် Aesthetic ကျကျ စီစဉ်ထားသော Flatlay',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'home', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Perfume/Serum၊ Jewelry၊ Candle နှင့် Korean-Style Aesthetic Decor များ',
    bestForLabelEn: 'Perfumes, Serums, Jewelry, Candles & Korean Aesthetic Goods',
    buildPrompt: () =>
      `Capture a refined overhead flatlay centering the exact product from the reference image atop a chic fluted crystal glass vanity tray resting on warm beige boucle fabric with soft prism sunlight rays dancing across the rim, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'demo_beach_tote_flatlay',
    number: 868,
    name: 'Summer Vacation Tote Flatlay',
    descMy: 'ကမ်းခြေခရီးသွားအိတ်နှင့် နွေရာသီသုံးပစ္စည်းများ အပေါ်စီး Flatlay',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'SPF Sunscreen၊ Sunglasses/Hat၊ Summer Mist နှင့် Portable Fan/Speaker များ',
    bestForLabelEn: 'Sunscreens, Sunglasses, Summer Mists & Vacation Accessories',
    buildPrompt: () =>
      `Shoot a sun-drenched vacation overhead flatlay on a striped ivory-and-sand woven beach towel beside a straw tote corner, tortoiseshell sunglasses, and soft palm-frond shadow patterns, positioning the exact product from the reference image crisply at the hero focal point while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_window_shadow_flatlay',
    number: 869,
    name: 'Golden Window Shadow Flatlay',
    descMy: 'ပြတင်းပေါက်အလင်းရိပ်လှလှကျနေသော Minimalist Overhead Flatlay',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Clean Skincare၊ Perfume၊ Specialty Coffee/Tea နှင့် Minimalist Brand များ',
    bestForLabelEn: 'Clean Skincare, Minimalist Perfumes, Coffee & Editorial Brands',
    buildPrompt: () =>
      `Create an effortlessly chic overhead flatlay on warm matte limestone plaster crossed by crisp golden-hour window blind shadows shifting gently in slow motion around the exact product from the reference image centered in pristine focus, keeping its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'demo_gift_bundle_flatlay',
    number: 870,
    name: 'Curated Gift Bundle Flatlay',
    descMy: 'လက်ဆောင် Set ပုံစံ စနစ်တကျ စီစဉ်ပြသထားသော Overhead Flatlay',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'Value Bundle၊ Gift Box Campaign၊ Holiday Promo နှင့် Multi-Item Offer များ',
    bestForLabelEn: 'Value Bundles, Gift Boxes, Promo Sets & Seasonal Offers',
    buildPrompt: () =>
      `Present a polished boutique overhead flatlay on soft ivory cotton paper accented with a draped champagne silk ribbon, dried baby's breath stems, and an open gift-box corner framing the exact product from the reference image as the undeniable centerpiece, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },

  // 871–880: Texture, Swatch, Durability & Visual Proof Demos
  {
    id: 'demo_waterproof_droplet_proof',
    number: 871,
    name: 'Water-Resistant Bead Roll Proof',
    descMy: 'ရေစက်လေးများ လိမ့်ဆင်းပြပြီး ရေစိုခံအရည်အသွေးကို သက်သေပြ Demo',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Waterproof Earbuds/Watch၊ Water-Resistant Sunscreen/Makeup၊ Rain Gear နှင့် Coat များ',
    bestForLabelEn: 'Waterproof Tech, Sweatproof Makeup, Outdoor Gear & Coated Fabrics',
    buildPrompt: () =>
      `Capture a crisp studio proof demonstration where fine crystal-clear water mist beads cleanly on a dark hydrophobic slate platform surrounding the exact product from the reference image, rolling away effortlessly in razor-sharp slow motion while keeping the original product design, logo, colors, and packaging completely dry, clear, and unchanged.`,
  },
  {
    id: 'demo_featherlight_scale_proof',
    number: 872,
    name: 'Featherlight Weightless Demo',
    descMy: 'ငှက်မွှေးလေးများနှင့် ယှဉ်ပြပြီး ပေါ့ပါးသက်သာမှုကို ဖော်ပြသော Visual Proof',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Lightweight Sunscreen/Cushion၊ Ultra-Light Sneaker/Bag၊ Earbuds နှင့် Mini Fan များ',
    bestForLabelEn: 'Weightless Skincare, Light Footwear, Mini Tech & Airy Bedding',
    buildPrompt: () =>
      `Create an airy high-clarity commercial proof where soft pure-white swan feathers drift gently downward around the exact product from the reference image poised effortlessly on a minimalist glass balance plinth in bright airy daylight, communicating featherlight comfort while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_texture_swatch_beside',
    number: 873,
    name: 'Editorial Swatch & Texture Pair',
    descMy: 'Cream/Gel Texture ဆွဲပြချက်ဘေးတွင် Product ကို ပြတ်သားစွာ တွဲပြ Demo',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Moisturizer/Sunscreen/Serum၊ Foundation/Lip Tint၊ Body Butter နှင့် Mask များ',
    bestForLabelEn: 'Creams, Sunscreens, Serums, Foundations & Lip Products',
    buildPrompt: () =>
      `Film a high-converting beauty-lab macro shot presenting the exact product from the reference image standing crisp and spotless on glossy white ceramic beside a neat, silky pearlescent cosmetic cream swatch smoothly swept across the surface in crisp daylight, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_pocket_size_palm_scale',
    number: 874,
    name: 'In-Hand Size & Scale Demo',
    descMy: 'လက်ဖဝါးပေါ်တင်ပြီး တကယ့်အရွယ်အစားနှင့် သယ်ဆောင်ရလွယ်ကူမှု ပြသ Demo',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Compact Skincare/Lip၊ Mini Powerbank/Earbuds၊ Travel Perfume နှင့် Pocket Gadget များ',
    bestForLabelEn: 'Pocket Tech, Travel Beauty, Compact Perfumes & Daily Carry Items',
    buildPrompt: () =>
      `Shoot a trustworthy close-up scale demonstration where a clean manicured hand holds and gently tilts the exact product from the reference image toward the camera against a softly blurred bright modern living room, showing realistic portable hand-fit proportions while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_ingredient_botanical_ring',
    number: 875,
    name: 'Pure Ingredient Botanical Halo',
    descMy: 'သဘာဝပါဝင်ပစ္စည်း အရွက်/အသီးလေးများ ဝန်းရံပြီး အာနိသင်ဖော်ပြ Demo',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Vitamin C/Aloe/Green Tea Skincare၊ Herbal Supplement၊ Natural Drink နှင့် Organic Care များ',
    bestForLabelEn: 'Botanical Skincare, Herbal Supplements, Natural Drinks & Eco Care',
    buildPrompt: () =>
      `Showcase a fresh clean-beauty proof shot presenting the exact product from the reference image on a wet frosted glass plinth encircled by dewy green botanical leaves, fresh citrus slices, and pure glistening water drops under bright crisp daylight, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_cool_frost_fresh_proof',
    number: 876,
    name: 'Chilled Condensation Fresh Proof',
    descMy: 'အေးမြလတ်ဆတ်သော ရေငွေ့စက်လေးများဖြင့် Cooling အာနိသင်ဖော်ပြ Demo',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Soothing Gel/Sheet Mask၊ Cold Beverage၊ Cooling Mist နှင့် Mini Portable Fan များ',
    bestForLabelEn: 'Cooling Gels, Cold Drinks, Soothing Mists & Portable Cooling Tech',
    buildPrompt: () =>
      `Present a refreshing studio proof visual where the exact product from the reference image rests atop a sleek chilled slate slab flanked by crystal-clear melting ice cubes and cool drifting vapor wisps under crisp cyan-white studio light, preserving the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'demo_split_light_before_after',
    number: 877,
    name: 'Dull-to-Radiant Light Sweep Proof',
    descMy: 'အလင်းမှိန်မှ တောက်ပလင်းထိန်သွားသော Transformation Proof စတိုင်',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Brightening/Glow Skincare၊ LED Lamp/Tech၊ Cleaning Tool နှင့် Stain Remover များ',
    bestForLabelEn: 'Glow Skincare, Lighting Tech, Cleaning Tools & Whitening Care',
    buildPrompt: () =>
      `Create a compelling visual-transformation commercial where a crisp vertical beam of brilliant sunlit radiance glides smoothly from left to right across a minimalist studio stage, turning muted dim shadows into sparkling luminous clarity around the exact product from the reference image while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_macro_craftsmanship_scan',
    number: 878,
    name: 'Macro Craftsmanship Detail Pass',
    descMy: 'ထုတ်ကုန်၏ အနုစိတ်လက်ရာနှင့် အရည်အသွေးကို Macro Lens ဖြင့် ဖြတ်ပြ Demo',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Leather Bag/Watch၊ Aluminum Gadget၊ Glass Bottle Perfume နှင့် Premium Homeware များ',
    bestForLabelEn: 'Watches, Leather Goods, Precision Tech, Glass Bottles & Cookware',
    buildPrompt: () =>
      `Film a razor-sharp macro craftsmanship inspection where a smooth precision slider glides closely past crisp edges, textures, and reflections of the exact product from the reference image illuminated by grazing studio key light, highlighting genuine build quality while keeping its original design, logo, colors, and packaging completely accurate and unchanged.`,
  },
  {
    id: 'demo_matte_grip_surface_test',
    number: 879,
    name: 'Studio Durability & Balance Proof',
    descMy: 'ခိုင်ခံ့တည်ငြိမ်မှုနှင့် အရည်အသွေးကို ကျောက်တုံးစင်ပေါ်တွင် ပြသသော Demo',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['gadget', 'home', 'fashion', 'pet'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Phone Case/Rugged Gadget၊ Insulated Bottle၊ Kitchen Tool နှင့် Durable Pet Gear များ',
    bestForLabelEn: 'Protective Cases, Insulated Bottles, Cookware & Tough Pet Gear',
    buildPrompt: () =>
      `Showcase a confident engineering-lab visual presenting the exact product from the reference image poised firmly atop stacked raw granite and brushed-steel geometric blocks under crisp architectural studio lighting, conveying rock-solid durability while keeping its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'demo_crystal_purity_backlight',
    number: 880,
    name: 'Clinical Lab Purity Backlight',
    descMy: 'သန့်စင်မှုနှင့် Clinical Grade အရည်အသွေးကို ဖော်ပြသော ဓာတ်ခွဲခန်းအလင်း',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Derma Skincare/Serum၊ Probiotic/Vitamin၊ Water Filter နှင့် Clean Formula များ',
    bestForLabelEn: 'Derma Skincare, Clinical Supplements, Filters & Pure Formulas',
    buildPrompt: () =>
      `Present a clean clinical-grade studio proof shot where the exact product from the reference image stands atop a gleaming white backlit frosted-glass lab bench flanked by minimal clear glass beakers and soft pure-white diffusion glow, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },

  // 881–890: Studio E-Commerce Packshots & Conversion Stages
  {
    id: 'demo_turntable_360_studio',
    number: 881,
    name: 'Clean 360° E-Com Turntable',
    descMy: 'E-Commerce စတူဒီယို စင်ပေါ်တွင် ချောမွေ့စွာ လှည့်ပြသော 360° Packshot',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'gadget', 'home', 'fashion', 'wellness', 'pet'],
    bestForProfiles: [
      'skincare_beauty',
      'electronics_gadget',
      'home_kitchen',
      'fashion_apparel',
      'wellness_supplement',
      'pet_care',
    ],
    bestForLabelMy: 'TikTok Shop Product Video၊ Catalog Listing နှင့် Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'TikTok Shop Listings, Catalog Videos & All Product Categories',
    buildPrompt: () =>
      `Create a super-clean commercial e-commerce studio shot where the exact product from the reference image rotates smoothly at a steady pace atop a matte white motorized turntable against a soft neutral gray infinity cyclorama with balanced softbox reflections, keeping the original product design, logo, colors, and packaging completely accurate and unchanged.`,
  },
  {
    id: 'demo_pure_white_catalog_sweep',
    number: 882,
    name: 'Pure White Infinity Packshot',
    descMy: 'အဖြူရောင်နောက်ခံသန့်သန့်ဖြင့် နိုင်ငံတကာအဆင့် E-Commerce Packshot',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'gadget', 'home', 'fashion', 'wellness', 'pet'],
    bestForProfiles: [
      'electronics_gadget',
      'skincare_beauty',
      'home_kitchen',
      'fashion_apparel',
      'wellness_supplement',
      'pet_care',
    ],
    bestForLabelMy: 'Amazon/Shopee/TikTok Shop Main Video၊ Clean Brand Ad နှင့် Product အားလုံး',
    bestForLabelEn: 'Marketplace Hero Videos, Clean Catalogs & Universal E-Com Ads',
    buildPrompt: () =>
      `Deliver a flagship commercial packshot presenting the exact product from the reference image centered cleanly on a seamless bright pure-white studio sweep with soft realistic contact shadows and a silky subtle camera push-in, preserving the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'demo_warm_beige_ecom_studio',
    number: 883,
    name: 'Warm Cream Minimalist Packshot',
    descMy: 'နွေးထွေးသော Cream/Beige စတူဒီယိုနောက်ခံ Modern Brand Packshot',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'K-Beauty/Minimal Skincare၊ Modern Homeware၊ Fashion နှင့် Wellness Brand များ',
    bestForLabelEn: 'Minimalist Skincare, Modern Homeware, Fashion & Wellness Brands',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a smooth warm-oatmeal matte plaster pedestal against a soft creamy beige studio backdrop with gentle sculptural sunlight gradients and a slow calm camera glide, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_duotone_colorblock_stage',
    number: 884,
    name: 'Two-Tone Color-Block Stage',
    descMy: 'အရောင်နှစ်စပ် ခေတ်မီ Color-Block စင်မြင့် High-CTR ကြော်ငြာစတိုင်',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Paid Social Performance Ad၊ Trendy Makeup၊ Drink/Snack နှင့် Youth Gadget များ',
    bestForLabelEn: 'Performance Social Ads, Trendy Makeup, Drinks & Youth Tech',
    buildPrompt: () =>
      `Create a scroll-stopping modern performance-ad stage featuring crisp complementary pastel color-block studio planes and stepped geometric risers framing the exact product from the reference image under crisp high-key studio lighting, keeping its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'demo_glossy_mirror_packshot',
    number: 885,
    name: 'Crisp Reflection Studio Sweep',
    descMy: 'ကြမ်းပြင်မှန်ရိပ်ထင်ဟပ်နေသော ပြောင်လက်သည့် Premium Studio Packshot',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['gadget', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Smartphone/Audio၊ Perfume Bottle၊ Luxury Cosmetics နှင့် Watch များ',
    bestForLabelEn: 'Smartphones, Audio Gear, Perfumes, Watches & Glossy Packaging',
    buildPrompt: () =>
      `Present the exact product from the reference image standing on a mirror-smooth glossy studio acrylic sheet that casts a crisp subtle reflection beneath it against a clean soft-gradient charcoal-to-silver studio backdrop, with a silky slow orbital camera move preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_tiered_acrylic_risers',
    number: 886,
    name: 'Frosted Acrylic Riser Showcase',
    descMy: 'အဆင့်ဆင့် Frosted Acrylic စင်လေးများပေါ်တွင် ခေတ်မီစွာ ပြသမှု',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Skincare/Makeup၊ Sunglasses/Jewelry၊ Earbuds နှင့် Modern Boutique Item များ',
    bestForLabelEn: 'Skincare, Makeup, Eyewear, Earbuds & Boutique Showcases',
    buildPrompt: () =>
      `Showcase the exact product from the reference image elevated on interlocking translucent frosted-acrylic display cubes with clean pastel ambient edge light and soft studio shadows, gliding smoothly forward while keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'demo_negative_space_ad_frame',
    number: 887,
    name: 'Text-Safe Ad Copy Framing',
    descMy: 'စာသား/ဈေးနှုန်း ထည့်ရန် နေရာလွတ်ချန်ထားသော Ad-Ready Framing စတိုင်',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'gadget', 'home', 'fashion', 'wellness', 'pet'],
    bestForProfiles: [
      'skincare_beauty',
      'electronics_gadget',
      'home_kitchen',
      'fashion_apparel',
      'wellness_supplement',
      'pet_care',
    ],
    bestForLabelMy: 'TikTok/FB Promo Ad၊ Price Overlay Video၊ Flash Sale နှင့် Brand Banner များ',
    bestForLabelEn: 'Promo Videos, Price Overlays, Flash Sales & Text-Ready Ad Frames',
    buildPrompt: () =>
      `Compose an ad-ready commercial frame placing the exact product from the reference image cleanly in the lower-center hero third on a sleek matte sandstone ledge while keeping the upper backdrop airy, smooth, and uncluttered for clean graphic readability, with a gentle subtle push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_beauty_dish_softbox_pro',
    number: 888,
    name: 'Pro Softbox Beauty-Dish Shoot',
    descMy: 'စတူဒီယို Softbox အလင်းဖြင့် အသေးစိတ်အရောင်အသွေး ပေါ်လွင်စေသော Packshot',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Cosmetics/Serum၊ Luxury Packaging၊ Jewelry နှင့် High-Detail Product များ',
    bestForLabelEn: 'Cosmetics, Luxury Packaging, Jewelry & Color-Accurate Packshots',
    buildPrompt: () =>
      `Capture a studio-photographer grade commercial close-up of the exact product from the reference image lit by sculpted dual strip-softboxes that trace sleek crisp specular highlight lines down its silhouette against a clean neutral dove-gray backdrop, keeping the original product design, logo, colors, and packaging completely faithful and unchanged.`,
  },
  {
    id: 'demo_floating_shadow_packshot',
    number: 889,
    name: 'Clean Floating Shadow Studio',
    descMy: 'စတူဒီယိုလေထဲတွင် ညင်သာစွာ ပေါ်လွင်ပြီး အောက်မှ အရိပ်ကျနေသော Packshot',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Sneaker/Headphone၊ Modern Skincare၊ Canned Drink နှင့် Sleek Hero Launch များ',
    bestForLabelEn: 'Sneakers, Headphones, Skincare Bottles & Sleek Hero Launches',
    buildPrompt: () =>
      `Present the exact product from the reference image hovering gently just above a clean minimalist off-white studio floor with a soft diffused drop shadow directly underneath, bobbing subtly in smooth weightless motion while keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'demo_hero_pedestal_spec_clean',
    number: 890,
    name: 'Architectural Concrete Podium',
    descMy: 'ခေတ်မီ ကွန်ကရစ်စင်မြင့်ပေါ်တွင် သန့်ရှင်းခန့်ညားသော Hero Packshot',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Smart Home/Tech၊ Men Grooming/Perfume၊ Watch နှင့် Modern Industrial Design များ',
    bestForLabelEn: 'Smart Home Tech, Men Grooming, Watches & Industrial Design',
    buildPrompt: () =>
      `Showcase the exact product from the reference image standing boldly atop a smooth honed-concrete cylindrical podium bathed in crisp angled daylight against a clean architectural studio wall, with a steady slow slider move preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 891–900: UGC Desk, Bag & Real-Buyer Haul Showcases
  {
    id: 'demo_tiktok_haul_table_lineup',
    number: 891,
    name: 'TikTok Shop Haul Table Spotlight',
    descMy: 'TikTok Shop မှ ဝယ်လာသော ပစ္စည်းများထဲမှ အကြိုက်ဆုံး Hero ကို ဖော်ပြ UGC',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'TikTok Shop Affiliate Video၊ Best-Buy Haul နှင့် Viral Must-Have Product များ',
    bestForLabelEn: 'TikTok Shop Affiliate Clips, Haul Videos & Viral Must-Haves',
    buildPrompt: () =>
      `Film an authentic bright-bedroom UGC shopping-haul shot on a clean white vanity desk with softly blurred shopping bags behind, sliding the exact product from the reference image smoothly to center foreground in crisp natural daylight while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_whats_in_my_bag_spill',
    number: 892,
    name: "What's In My Bag Essential Reveal",
    descMy: 'လက်ကိုင်အိတ်ထဲမှ နေ့စဉ်မပါမဖြစ် ပစ္စည်းအဖြစ် ထုတ်ပြသော UGC စတိုင်',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Lip Gloss/Hand Cream/Sunscreen၊ Earbuds/Powerbank၊ Mini Perfume နှင့် Daily Carry များ',
    bestForLabelEn: 'Lip Care, Mini Perfumes, Earbuds, Powerbanks & Everyday Essentials',
    buildPrompt: () =>
      `Capture a relatable "What's in My Bag" cafe-table UGC scene beside a softly opened cream leather tote bag, stylish sunglasses, and iced coffee glass, placing the exact product from the reference image sharply in front center focus with natural warm daylight keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_nightstand_routine_grab',
    number: 893,
    name: 'Bedside Nightstand Routine Pick',
    descMy: 'ညအိပ်ရာဘေး စားပွဲပေါ်မှ ညတိုင်းသုံးဖြစ်သော Favorite Item UGC မြင်ကွင်း',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'Night Serum/Lip Mask၊ Sleep Supplement၊ Diffuser နှင့် Bedside Charger များ',
    bestForLabelEn: 'Night Skincare, Sleep Supplements, Diffusers & Bedside Tech',
    buildPrompt: () =>
      `Film a cozy evening UGC bedside routine shot on a warm oak nightstand lit by a soft glowing linen table lamp beside a ceramic water glass and open book, highlighting the exact product from the reference image in sharp foreground focus while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_mirror_cabinet_shelf_pick',
    number: 894,
    name: 'Bathroom Shelfie Top-Pick Demo',
    descMy: 'ရေချိုးခန်း မှန်ဘီရိုစင်ပေါ်မှ နေ့စဉ်သုံး Top-Pick UGC မြင်ကွင်း',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Facial Cleanser/Toner/Serum၊ Toothpaste/Oral Care၊ Haircare နှင့် Daily Beauty များ',
    bestForLabelEn: 'Cleansers, Serums, Oral Care, Haircare & Shelfie Essentials',
    buildPrompt: () =>
      `Shoot a crisp aesthetic bathroom-shelfie UGC clip featuring clean glass shelves lit by soft morning vanity light, gliding gently into sharp hero focus on the exact product from the reference image standing prominently at front center while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_car_console_daily_reach',
    number: 895,
    name: 'On-The-Go Car Console Demo',
    descMy: 'ကားအတွင်းပိုင်း Console ပေါ်တွင် အလွယ်တကူ အသုံးပြုနိုင်မှုပြ UGC စတိုင်',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['gadget', 'beauty', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Car Charger/Phone Mount/Air Freshener၊ Sunscreen Stick၊ Tumbler နှင့် Travel Item များ',
    bestForLabelEn: 'Car Accessories, Sun Sticks, Travel Tumblers & On-The-Go Gear',
    buildPrompt: () =>
      `Capture a realistic sunlit daytime UGC clip inside a clean modern car interior resting the exact product from the reference image neatly on the sleek leather center console with soft blurred sunlit trees outside the window, keeping its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'demo_workday_desk_companion',
    number: 896,
    name: 'Work-From-Home Desk Companion',
    descMy: 'အလုပ်စားပွဲဘေးတွင် တစ်နေ့လုံး တွဲသုံးဖြစ်သော WFH UGC မြင်ကွင်း',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['gadget', 'home', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Desk Fan/Lamp/Mouse/Stand၊ Coffee Mug၊ Hand Cream/Mist နှင့် Ergonomic Gadget များ',
    bestForLabelEn: 'WFH Tech, Desk Lamps, Tumblers, Face Mists & Office Upgrades',
    buildPrompt: () =>
      `Film a relatable bright work-from-home desk UGC shot beside a clean keyboard, monitor glow, and iced latte glass, pushing gently into sharp close-up on the exact product from the reference image sitting conveniently within arm's reach while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_carryon_pouch_travel_check',
    number: 897,
    name: 'Airport Carry-On Essential Check',
    descMy: 'ခရီးသွားလက်ဆွဲအိတ်နှင့် Passport ဘေးတွင် ပြသသော Travel UGC စတိုင်',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Travel-Size Skincare၊ Universal Adapter/Powerbank၊ Packing Cube နှင့် Flight Essential များ',
    bestForLabelEn: 'Travel Skincare, Powerbanks, Adapters & Carry-On Essentials',
    buildPrompt: () =>
      `Shoot an authentic travel-prep UGC scene on a bright sunlit bed beside an open hardshell carry-on suitcase, neatly folded cream knitwear, and a passport holder, spotlighting the exact product from the reference image crisply in the foreground while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_cozy_couch_parcel_haul',
    number: 898,
    name: 'Cozy Sofa Weekend Haul Demo',
    descMy: 'ဧည့်ခန်းဆိုဖာ စားပွဲပေါ်တွင် အပန်းဖြေရင်း ဖွင့်ပြသည့် Real-Buyer UGC',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['home', 'beauty', 'fashion', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Home Comfort Item၊ Cozy Loungewear၊ Pet Toy/Treat နှင့် Weekend Skincare များ',
    bestForLabelEn: 'Home Comfort Goods, Loungewear, Pet Finds & Weekend Self-Care',
    buildPrompt: () =>
      `Capture a warm lived-in UGC living-room scene on a natural wood coffee table beside a plush cream boucle sofa throw and sunlit houseplant shadow, highlighting the exact product from the reference image cleanly at hero center while keeping its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'demo_kitchen_counter_daily_hero',
    number: 899,
    name: 'Morning Kitchen Counter Staple',
    descMy: 'မနက်ခင်း မီးဖိုချောင်ကောင်တာပေါ်မှ နေ့စဉ်သုံး Hero Product UGC',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['home', 'wellness', 'pet', 'beauty'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'Kitchen Gadget/Appliance၊ Collagen/Protein/Matcha၊ Eco Dish Care နှင့် Pet Food များ',
    bestForLabelEn: 'Kitchen Gadgets, Matcha & Supplements, Eco Cleaning & Pet Food',
    buildPrompt: () =>
      `Film a bright inviting morning kitchen UGC showcase on a clean quartz countertop with soft golden sunbeams, ceramic mug, and wooden cutting board softly blurred behind, focusing sharply on the exact product from the reference image in front while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'demo_five_star_bestseller_stage',
    number: 900,
    name: '5-Star Customer Favorite Showcase',
    descMy: 'ဝယ်ယူသူအကြိုက်ဆုံး 5-Star Best Seller အဖြစ် ခမ်းနားသန့်ရှင်းစွာ ပြသမှု',
    styleCategory: 'unboxing_demo_lab',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home', 'wellness', 'pet'],
    bestForProfiles: [
      'skincare_beauty',
      'electronics_gadget',
      'fashion_apparel',
      'home_kitchen',
      'wellness_supplement',
      'pet_care',
    ],
    bestForLabelMy: 'Top-Rated Best Seller၊ Repeat-Purchase Product နှင့် Trust-Building Hero Ad အားလုံး',
    bestForLabelEn: 'Top-Rated Best Sellers, Customer Favorites & Trust-Building Ads',
    buildPrompt: () =>
      `Present the exact product from the reference image elevated on a luminous warm-ivory marble showcase plinth accented with subtle floating golden-light bokeh sparks and crisp commercial studio lighting engineered for a flagship customer-favorite ad, gliding smoothly forward while keeping the original product design, logo, colors, and packaging completely faithful and unchanged.`,
  },
];
