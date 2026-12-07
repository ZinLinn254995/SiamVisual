import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type ArtTopupPromptStyleId =
  | 'art_impasto_oil_strokes'
  | 'art_kintsugi_gold_ceramic'
  | 'art_sumi_e_ink_wash'
  | 'art_acrylic_fluid_pour'
  | 'art_terrazzo_confetti_stone'
  | 'art_stained_glass_cathedral'
  | 'art_bauhaus_color_blocks'
  | 'art_pop_art_halftone_burst'
  | 'art_pastel_chalk_cloud'
  | 'art_gold_mosaic_tiles'
  | 'art_terracotta_pottery_wheel'
  | 'art_blown_murano_glass'
  | 'art_carved_plaster_bas_relief'
  | 'art_paper_quilling_ribbons'
  | 'art_crushed_velvet_ripples'
  | 'art_woven_rattan_craft'
  | 'art_translucent_resin_amber'
  | 'art_corrugated_frosted_acrylic'
  | 'art_molten_chrome_droplets'
  | 'art_ceramic_glaze_drip'
  | 'art_kinetic_pendulum_wave'
  | 'art_op_art_hypnotic_stripes'
  | 'art_floating_ribbons_gradient'
  | 'art_inflatable_gloss_bubbles'
  | 'art_glass_domino_cascade'
  | 'art_magnetic_ferrofluid_spikes'
  | 'art_chromatic_sand_mandala'
  | 'art_floating_neon_noodles'
  | 'art_mirror_shard_collage'
  | 'art_silk_tulle_color_layers'
  | 'art_agate_geode_rings'
  | 'art_iridescent_soap_film'
  | 'art_molten_chocolate_silk'
  | 'art_frosted_ice_relief'
  | 'art_marble_vein_macro'
  | 'art_metallic_foil_crinkle'
  | 'art_botanical_pressed_paper'
  | 'art_woodgrain_sculpted_waves'
  | 'art_light_shadow_sculpture';

export interface ArtTopupReadyMadePromptStyle {
  id: ArtTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'abstract_art';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

const ALL_CATEGORIES: ProductCategoryKey[] = [
  'beauty',
  'gadget',
  'home',
  'fashion',
  'wellness',
  'pet',
];

const ALL_PROFILES: PromptProductProfile[] = [
  'skincare_beauty',
  'fragrance_jewelry',
  'fashion_apparel',
  'home_kitchen',
  'electronics_gadget',
  'beverage_food',
  'wellness_supplement',
  'pet_care',
  'general',
];

export const ART_TOPUP_READY_MADE_PROMPT_STYLES: ArtTopupReadyMadePromptStyle[] = [
  // 605-614: Fine Art Painting, Pigments & Brushwork
  {
    id: 'art_impasto_oil_strokes',
    number: 605,
    name: 'Impasto Oil Brushwork',
    descMy: 'ထူထဲကြွရွသော ဆီဆေးပန်းချီစုတ်ချက်များ နောက်ခံဖြင့် အနုပညာမြောက်စွာ ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Makeup/Lipstick၊ ရေမွှေး၊ Creative Skincare နှင့် Artistic Brand',
    bestForLabelEn: 'Makeup, Perfume, Artisanal Skincare & Fine-Art Brands',
    buildPrompt: () =>
      `Present the exact product from the reference image on a clean gallery plinth in front of a richly textured sculptural impasto oil-painting backdrop with lush creamy palette-knife brushstrokes catching warm directional gallery light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_kintsugi_gold_ceramic',
    number: 606,
    name: 'Kintsugi Gold Seam Ceramic',
    descMy: 'ဂျပန် Kintsugi ရွှေမျဉ်းဆက် ကြွေထည်အနုပညာဖြင့် တန်ဖိုးထားပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Repair/Anti-Aging Skincare၊ J-Beauty၊ Tea/Ceramic နှင့် Luxury Craft',
    bestForLabelEn: 'Repair Skincare, J-Beauty, Artisanal Tea & Craft Goods',
    buildPrompt: () =>
      `Showcase the exact product in the reference image standing gracefully on a matte charcoal handmade ceramic slab veined with gleaming Japanese kintsugi 24k-gold lacquer seams under soft serene museum lighting, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_sumi_e_ink_wash',
    number: 607,
    name: 'Zen Sumi-e Brush Ink',
    descMy: 'အာရှမင်နက်စုတ်ချက် Sumi-e ပန်းချီလှိုင်းများ ရွေ့လျားနေသော ငြိမ်းချမ်းသည့်ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Asian Skincare၊ လက်ဖက်ရည်/Matcha၊ ရေမွှေးနှင့် Minimalist Brand',
    bestForLabelEn: 'Asian Skincare, Tea/Matcha, Perfume & Zen Minimal Brands',
    buildPrompt: () =>
      `Display the exact product from the reference image before an airy off-white rice-paper studio backdrop as expressive black sumi-e calligraphy ink strokes unfurl softly in graceful slow motion behind it, preserving the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'art_acrylic_fluid_pour',
    number: 608,
    name: 'Marbled Acrylic Fluid Pour',
    descMy: 'ရောင်စုံ Acrylic ဆေးရည်လှိုင်းများ ရောယှက်စီးဆင်းနေသော Modern Fluid Art ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Makeup/Nail Care၊ Phone Case၊ ဖက်ရှင်နှင့် Colorful Modern Brand',
    bestForLabelEn: 'Makeup, Phone Accessories, Fashion & Vibrant Fluid Art',
    buildPrompt: () =>
      `Frame the exact product from the reference image cleanly atop a sleek glossy pedestal surrounded by hypnotic slow-moving ribbons of marbled pastel-and-gold fluid acrylic art swirling smoothly across the studio floor, keeping the exact product spotless with its design, colors, and logos unchanged.`,
  },
  {
    id: 'art_terrazzo_confetti_stone',
    number: 609,
    name: 'Artisan Terrazzo Stone',
    descMy: 'ရောင်စုံကျောက်စလေးများမြှုပ်ထားသော Terrazzo ခေတ်မီဒီဇိုင်းမျက်နှာပြင်ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['home', 'beauty', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Modern အိမ်သုံးပစ္စည်း၊ Clean Skincare၊ Candle နှင့် Lifestyle Brand',
    bestForLabelEn: 'Modern Homeware, Clean Skincare, Candles & Lifestyle Goods',
    buildPrompt: () =>
      `Present the exact product in the reference image arranged artfully on a sun-warmed Italian terrazzo stone plinth speckled with pastel mineral chips and crisp architectural shadows in bright studio daylight, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_stained_glass_cathedral',
    number: 610,
    name: 'Cathedral Stained Glass Glow',
    descMy: 'ရောင်စုံမှန်ပန်းချီမှ နေရောင်ခြည်အလင်းတန်းများ ဖြာကျနေသော ခမ်းနားသည့်ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာ၊ ဖန်ပုလင်း Skincare နှင့် Jewel-Tone Luxury',
    bestForLabelEn: 'Perfume, Jewelry, Glassware & Jewel-Tone Art Campaigns',
    buildPrompt: () =>
      `Illuminate the exact product from the reference image on a pale limestone block bathed in jewel-toned emerald, sapphire, and amber light projections streaming from an artistic stained-glass window off-camera, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'art_bauhaus_color_blocks',
    number: 611,
    name: 'Bauhaus Bold Color Blocks',
    descMy: 'Bauhaus ခေတ်သစ်ဂျီဩမေတြီ အရောင်တုံးများနှင့် Graphic Design ဆန်သောပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['home', 'gadget', 'fashion', 'beauty'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Design-Forward Gadget၊ မျက်မှန်/ဖက်ရှင်၊ Homeware နှင့် Graphic Brand',
    bestForLabelEn: 'Design Tech, Eyewear, Modern Homeware & Graphic Brands',
    buildPrompt: () =>
      `Showcase the exact product from the reference image centered within a crisp Bauhaus modernist set of matte cobalt, terracotta, and cream geometric arches and spheres shifting smoothly in clean graphic symmetry, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_pop_art_halftone_burst',
    number: 612,
    name: 'Retro Pop-Art Halftone',
    descMy: 'တောက်ပစိုပြည်တဲ့ Pop-Art အရောင်တောက်တောက် Graphic Studio ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['fashion', 'beauty', 'wellness', 'gadget'],
    bestForProfiles: ['beverage_food', 'fashion_apparel', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Snack/Soda၊ နှုတ်ခမ်းနီ/Makeup၊ Streetwear နှင့် Bold Youth Brand',
    bestForLabelEn: 'Snacks, Drinks, Bold Makeup, Streetwear & Pop-Art Ads',
    buildPrompt: () =>
      `Present the exact product in the reference image on a punchy vibrant yellow-and-coral pop-art graphic studio pedestal surrounded by playful floating geometric halftone circles and crisp hard studio shadows, keeping the exact product design, colors, and logos razor-sharp and completely unchanged.`,
  },
  {
    id: 'art_pastel_chalk_cloud',
    number: 613,
    name: 'Soft Chalk Pastel Bloom',
    descMy: 'နူးညံ့သော မြေဖြူပန်းချီ Pastel အမှုန်အမွှားလှိုင်းများ ဝဲပျံနေသောပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Face Powder/Blush၊ Matte Makeup၊ Soft Apparel နှင့် Pastel Beauty',
    bestForLabelEn: 'Powders, Blush, Matte Cosmetics & Soft Pastel Campaigns',
    buildPrompt: () =>
      `Capture an ethereal slow-motion art studio shot where velvety clouds of soft blush, lilac, and buttercream chalk-pastel pigment drift gracefully behind the exact product from the reference image on matte plaster, keeping the exact product spotless with its design, colors, and logos unchanged.`,
  },
  {
    id: 'art_gold_mosaic_tiles',
    number: 614,
    name: 'Byzantine Gold Tile Mosaic',
    descMy: 'တလက်လက်တောက်ပနေသော ရွှေရောင်ကြွေပြားငယ် Mosaic နံရံနောက်ခံ အနုပညာပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Luxury ရေမွှေး၊ လက်ဝတ်ရတနာ၊ Anti-Aging Serum နှင့် Festive Gift',
    bestForLabelEn: 'Luxury Perfume, Jewelry, Gold Skincare & Artisan Gifts',
    buildPrompt: () =>
      `Display the exact product from the reference image perched on a dark stone column in front of a handcrafted shimmering mosaic wall of tiny beveled gold and ivory glass tiles catching rippling warm studio glints, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 615-624: Sculptural Materials, Clay, Glass & Tactile Crafts
  {
    id: 'art_terracotta_pottery_wheel',
    number: 615,
    name: 'Sculpted Terracotta Clay',
    descMy: 'လက်လုပ်အိုးထိန်းစက် မြေနီရောင် Terracotta ပန်းပု texture များဖြင့် ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Clay Mask/Natural Skincare၊ Home Decor၊ Ceramic နှင့် Earthy Brand',
    bestForLabelEn: 'Clay Masks, Natural Skincare, Home Decor & Earthy Goods',
    buildPrompt: () =>
      `Showcase the exact product in the reference image nestled among warm handcrafted unglazed terracotta pottery arches and ribbed ceramic vessels glowing in late-afternoon studio sunlight, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_blown_murano_glass',
    number: 616,
    name: 'Blown Murano Glass Swirl',
    descMy: 'အီတလီ Murano ဖန်မှုတ်အနုပညာ ရောင်စုံဖန်လှိုင်းများကြား တောက်ပစွာ ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'ဖန်ပုလင်း ရေမွှေး၊ Serum၊ Home Glassware နှင့် Artistic Luxury',
    bestForLabelEn: 'Glass Perfume, Serums, Home Glassware & Italian Art Vibes',
    buildPrompt: () =>
      `Present the exact product from the reference image flanked by translucent hand-blown Venetian Murano glass ribbon sculptures swirling with turquoise and amber light refractions on a bright gallery stage, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'art_carved_plaster_bas_relief',
    number: 617,
    name: 'Carved Plaster Bas-Relief',
    descMy: 'ဖြူဖွေးသပ်ရပ်သော ကျောက်ပန်းပု Bas-Relief နံရံထွင်းလက်ရာနောက်ခံဖြင့် ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Clean Skincare၊ Bridal/Floral ရေမွှေး၊ Minimalist Home နှင့် Gallery Ad',
    bestForLabelEn: 'Clean Skincare, Floral Perfume, Minimalist Home & Art Ads',
    buildPrompt: () =>
      `Display the exact product from the reference image standing on a matte alabaster shelf backed by an intricate pure-white carved botanical plaster bas-relief wall softly raked by warm side-lighting, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_paper_quilling_ribbons',
    number: 618,
    name: 'Layered Paper Cutout Diorama',
    descMy: 'အလွှာလိုက် စက္ကူဖြတ်ညှပ် Paper-Cut 3D အနုပညာမြင်ကွင်းဖြင့် ချစ်စရာဖန်တီးပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Gift Set၊ Stationery၊ Skincare၊ Snack နှင့် Craft-Style Campaign များ',
    bestForLabelEn: 'All Products — Tactile Layered Paper-Cut 3D Craft Stage',
    buildPrompt: () =>
      `Frame the exact product in the reference image as the centerpiece inside a handcrafted multi-layered pastel paper-cut shadow-box diorama with crisp architectural paper waves casting soft warm studio shadows, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_crushed_velvet_ripples',
    number: 619,
    name: 'Sculpted Velvet Ripple Waves',
    descMy: 'နူးညံ့တောက်ပသော ကတ္တီပါလှိုင်းတွန့် Texture များဖြင့် အနုပညာဆန်စွာ ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Velvet Lipstick၊ ရေမွှေး၊ ဖက်ရှင်အိတ်/ဖိနပ်နှင့် Rich Texture Brand',
    bestForLabelEn: 'Velvet Makeup, Perfume, Handbags & Plush Texture Brands',
    buildPrompt: () =>
      `Showcase the exact product from the reference image emerging cleanly atop sculptural flowing ripples of deep plum and champagne crushed-velvet fabric catching soft directional studio sheen in slow motion, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_woven_rattan_craft',
    number: 620,
    name: 'Woven Natural Rattan Texture',
    descMy: 'သဘာဝကြိမ်ယက်လက်မှု Texture နှင့် နွေးထွေးသော နေရောင်ခြည် Artisanal ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['home', 'beauty', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Summer ဖက်ရှင်၊ Organic Skincare၊ Home Decor နှင့် Resort/Craft Item',
    bestForLabelEn: 'Resort Fashion, Organic Skincare, Home Decor & Craft Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image on a finely woven natural rattan and light-oak surface dappled with warm woven-basket sunlight shadow patterns in an airy artisanal studio, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_translucent_resin_amber',
    number: 621,
    name: 'Botanical Amber Resin Block',
    descMy: 'ကြည်လင်နွေးထွေးသော ပယင်းရောင် Resin ကျောက်တုံးအနုပညာဖြင့် တောက်ပစွာ ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Amber/Woody ရေမွှေး၊ Oil Serum၊ လက်ဝတ်ရတနာနှင့် Warm Luxury',
    bestForLabelEn: 'Amber Perfume, Facial Oils, Jewelry & Warm Craft Goods',
    buildPrompt: () =>
      `Display the exact product in the reference image resting beside glowing backlit cubes of translucent honey-amber art resin suspending tiny preserved golden petals, casting warm amber caustics across pale stone while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_corrugated_frosted_acrylic',
    number: 622,
    name: 'Translucent Pastel Acrylic Blocks',
    descMy: 'ကြည်လင် Pastel ရောင် Acrylic မှန်တုံးများနှင့် ခေတ်မီ Studio Design ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'K-Beauty/Modern Skincare၊ Tech Accessory၊ မျက်မှန်နှင့် Minimalist Brand',
    bestForLabelEn: 'Modern Skincare, Tech Accessories, Eyewear & Clean Design',
    buildPrompt: () =>
      `Showcase the exact product from the reference image posed on overlapping geometric blocks of frosted pastel peach, mint, and clear acrylic casting luminous colored translucent shadows in crisp modern daylight, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_molten_chrome_droplets',
    number: 623,
    name: 'Floating Mercury Chrome Drops',
    descMy: 'တောက်ပြောင်နေသော ပြဒါးငွေရောင် Chrome အစက်လုံးများ လေထဲဝဲပျံနေသော Modern Art ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'Flagship Tech၊ မျက်မှန်/နာရီ၊ Metallic Makeup နှင့် Avant-Garde Ad',
    bestForLabelEn: 'Flagship Tech, Eyewear, Watches & Chrome Art Campaigns',
    buildPrompt: () =>
      `Present the exact product from the reference image hovering serenely in a bright minimalist gallery studio surrounded by gleaming mirror-polished liquid-mercury chrome spheres drifting slowly in zero gravity, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'art_ceramic_glaze_drip',
    number: 624,
    name: 'Kiln-Fired Ceramic Glaze',
    descMy: 'မီးဖုတ်ကြွေရည်စီးဆင်း Texture လှပသော ဂျပန်/နော်ဒစ် ကြွေထည်အနုပညာပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['home', 'beauty', 'wellness'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ Ceramic Mug၊ Artisanal Skincare နှင့် Nordic Home',
    bestForLabelEn: 'Coffee/Tea, Tableware, Artisanal Skincare & Nordic Home',
    buildPrompt: () =>
      `Display the exact product in the reference image perched atop a handmade speckled stoneware pedestal glazed in flowing glossy celadon-blue and cream ceramic drips under soft gallery window light, keeping the exact product design, colors, and logos completely unchanged.`,
  },

  // 625-634: Kinetic 3D Motion, Op-Art & Contemporary Installations
  {
    id: 'art_kinetic_pendulum_wave',
    number: 625,
    name: 'Kinetic Brass Pendulum Wave',
    descMy: 'ကြေးဝါရောင် Kinetic ဘောလုံးလေးများ စည်းချက်ညီညီ လွှဲယမ်းနေသော ခေတ်သစ်အနုပညာပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['gadget', 'fashion', 'home', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'နာရီ၊ Precision Tech၊ Desk Decor၊ ရေမွှေးနှင့် Hypnotic Motion Ad',
    bestForLabelEn: 'Watches, Precision Tech, Desk Decor & Kinetic Motion Ads',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a sleek dark marble stage while a synchronized kinetic sculpture of gleaming brushed-brass spheres swings smoothly in a hypnotic sine wave behind it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_op_art_hypnotic_stripes',
    number: 626,
    name: 'Monochrome Op-Art Stripes',
    descMy: 'အဖြူအမည်း Op-Art လှိုင်းကြောင်းများကြား Product သာ ထင်းထင်းပေါ်နေသော Graphic ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Bold Fashion၊ မျက်မှန်၊ Graphic Packaging နှင့် High-Impact Social Ad',
    bestForLabelEn: 'Bold Fashion, Eyewear, Graphic Packaging & Op-Art Ads',
    buildPrompt: () =>
      `Present the exact product from the reference image standing sharply at center frame against a sleek gently undulating monochrome black-and-white optical-art ribbon backdrop so the product pops vividly in crisp relief, preserving its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_floating_ribbons_gradient',
    number: 627,
    name: 'Iridescent Gradient Ribbons',
    descMy: 'အရောင်ပြေး 3D ဖဲကြိုးလှိုင်းကြီးများ ချောမွေ့စွာ ဝဲပျံလှုပ်ရှားနေသော Modern 3D Art ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Skincare၊ Tech Gadget၊ ဖက်ရှင်နှင့် Sleek 3D Motion Brand များ',
    bestForLabelEn: 'All Products — Fluid 3D Iridescent Gradient Ribbon Art',
    buildPrompt: () =>
      `Animate broad sculptural translucent 3D glass-gradient ribbons shimmering in soft coral, violet, and aqua sweeping gracefully in slow motion behind the exact product from the reference image in a clean modern studio, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_inflatable_gloss_bubbles',
    number: 628,
    name: 'Glossy Inflatable Sculptures',
    descMy: 'တောက်ပြောင်ဖောင်းကားနေသော ခေတ်သစ် 3D Balloon Art ပုံသဏ္ဌာန်များဖြင့် ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'Trendy Makeup၊ Streetwear၊ Phone Case နှင့် Playful 3D Aesthetic',
    bestForLabelEn: 'Trendy Makeup, Streetwear, Phone Cases & Pop 3D Art',
    buildPrompt: () =>
      `Showcase the exact product in the reference image framed by oversized glossy pastel metallic inflatable balloon-art torus shapes gently bobbing in bright clean gallery lighting, keeping the exact product sharp and its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_glass_domino_cascade',
    number: 629,
    name: 'Translucent Glass Domino Wave',
    descMy: 'ကြည်လင်တောက်ပသော ဖန်ပြားလေးများ Domino လို စည်းချက်ညီညီ လှိုင်းထနေသောပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'gadget', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ Gadget နှင့် Satisfying Kinetic Design Ad',
    bestForLabelEn: 'Skincare, Perfume, Tech & Satisfying Kinetic Installations',
    buildPrompt: () =>
      `Create a crisp minimalist studio installation where a curved row of frosted translucent glass domino slabs tilts gently in a synchronized slow-motion ripple catching prism sunlight behind the exact product from the reference image, keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_magnetic_ferrofluid_spikes',
    number: 630,
    name: 'Liquid Ferrofluid Sculpture',
    descMy: 'သံလိုက်စက်ကွင်းအရည် Ferrofluid အနက်ရောင်လှိုင်းများ အနုပညာဆန်စွာ ကြွတက်နေသောပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Flagship Audio/Tech၊ Dark Luxury Perfume၊ နာရီနှင့် Avant-Garde Ad',
    bestForLabelEn: 'Flagship Tech, Dark Perfume, Watches & Sculptural Science Art',
    buildPrompt: () =>
      `Display the exact product from the reference image standing on an elevated matte-black stone plinth encircled by glossy liquid-black magnetic ferrofluid undulating into hypnotic geometric spikes in slow motion under crisp rim lights, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'art_chromatic_sand_mandala',
    number: 631,
    name: 'Flowing Sand-Art Mandala',
    descMy: 'ရောင်စုံသဲမှုန်လေးများ ညီညာလှပသော Mandala ပုံစံ စီးဆင်းဖန်တီးနေသောပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Herbal Wellness၊ Spa/Aroma၊ Mineral Makeup နှင့် Mindful Brand',
    bestForLabelEn: 'Wellness, Spa/Aroma, Mineral Beauty & Artisanal Sand Art',
    buildPrompt: () =>
      `Present the exact product from the reference image centered on a smooth sunlit stone disc as fine streams of warm terracotta, cream, and gold sand form symmetrical concentric ripple patterns outward around it in gentle slow motion, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'art_floating_neon_noodles',
    number: 632,
    name: 'Sculptural Pastel Tube Loops',
    descMy: 'ချောမွေ့ကွေးကောက်သော Pastel 3D ပြွန်ကွင်းပန်းပုများကြား ခေတ်မီစွာ ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Modern Skincare၊ Earbuds/Gadget၊ Colorful Home နှင့် Clean 3D Brand',
    bestForLabelEn: 'Modern Skincare, Audio Tech, Home Decor & Soft 3D Art',
    buildPrompt: () =>
      `Showcase the exact product in the reference image framed by smooth looping pastel-mint, cream, and butter-yellow matte 3D sculptural tubes floating effortlessly in bright architectural studio daylight, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_mirror_shard_collage',
    number: 633,
    name: 'Cubist Mirror Facet Collage',
    descMy: 'ဂျီဩမေတြီ မှန်ချပ်အပိုင်းအစများဖြင့် Cubist ခေတ်သစ်အနုပညာပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'ရေမွှေး၊ မျက်မှန်၊ လက်ဝတ်ရတနာ၊ ဖက်ရှင်နှင့် Editorial Art Campaign',
    bestForLabelEn: 'Perfume, Eyewear, Jewelry, Fashion & Cubist Editorial Ads',
    buildPrompt: () =>
      `Frame the exact product from the reference image sharply at center stage amid artfully angled floating geometric mirror facets reflecting shards of warm golden and cobalt gallery light without obscuring the product, preserving its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_silk_tulle_color_layers',
    number: 634,
    name: 'Translucent Tulle Color Veils',
    descMy: 'ပါးလွှာကြည်လင်သော ရောင်စုံဇာပိုးအလွှာလေးများ လေထဲဝဲလွင့်နေသော နူးညံ့သည့်ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['fashion', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'Floral ရေမွှေး၊ Sheer Makeup၊ ဖက်ရှင်နှင့် Feminine Editorial Art',
    bestForLabelEn: 'Floral Perfume, Sheer Beauty, Fashion & Airy Art Shoots',
    buildPrompt: () =>
      `Present the exact product from the reference image illuminated softly as sheer overlapping curtains of blush, lavender, and champagne organza tulle billow gracefully behind it in ethereal backlit slow motion, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },

  // 635-643: Organic Textures, Minerals & Sensory Surfaces
  {
    id: 'art_agate_geode_rings',
    number: 635,
    name: 'Banded Blue Agate Geode',
    descMy: 'အပြာရောင်နှင့် ရွှေရောင်လှိုင်းစင်းပါ Agate ကျောက်သားအနုပညာမျက်နှာပြင်ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'လက်ဝတ်ရတနာ၊ ရေမွှေး၊ Mineral Skincare နှင့် Crystal Home Decor',
    bestForLabelEn: 'Jewelry, Perfume, Mineral Skincare & Geode Home Decor',
    buildPrompt: () =>
      `Display the exact product in the reference image resting on a polished slice of natural translucent sapphire-blue banded agate edged with delicate gold crystal druzy catching bright studio light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_iridescent_soap_film',
    number: 636,
    name: 'Rainbow Soap-Film Iridescence',
    descMy: 'ဆပ်ပြာပူဖောင်းမျက်နှာပြင်လို သက်တံ့ရောင်ပြေး အလင်းလှိုင်းများ ရွေ့လျားနေသောပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Cleanser/Glow Skincare၊ Iridescent Makeup၊ ရေမွှေးနှင့် Modern Tech',
    bestForLabelEn: 'Glow Skincare, Cleansers, Cosmetics, Perfume & Iridescent Tech',
    buildPrompt: () =>
      `Showcase the exact product from the reference image cleanly against a mesmerizing macro backdrop of shimmering liquid-rainbow soap-film colors swirling in luminous pearlescent waves under crisp studio light, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_molten_chocolate_silk',
    number: 637,
    name: 'Glossy Cocoa Velvet Ribbons',
    descMy: 'တောက်ပြောင်ချောမွေ့သော ချောကလက်ကတ္တီပါလှိုင်းများ စီးဆင်းနေသော Rich Texture ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['wellness', 'beauty', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'ချောကလက်/ကော်ဖီ၊ Protein Shake၊ Cocoa Body Butter နှင့် Warm Beauty',
    bestForLabelEn: 'Chocolate/Coffee, Protein Drinks, Body Butter & Rich Treats',
    buildPrompt: () =>
      `Create a decadent slow-motion commercial where glossy ribbons of velvety dark molten chocolate swirl gracefully across a warm bronze studio backdrop behind the exact product from the reference image, keeping the exact product spotless with its design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_frosted_ice_relief',
    number: 638,
    name: 'Carved Ice Relief Sculpture',
    descMy: 'ပန်းပုထွင်းထားသော ရေခဲတုံးအကြည် အလင်းပြန်ဟပ်မှုဖြင့် လန်းဆန်းခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'gadget'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fragrance_jewelry', 'electronics_gadget'],
    bestForLabelMy: 'Iced Drink၊ Cooling Skincare၊ Fresh Perfume နှင့် Crystal Luxury',
    bestForLabelEn: 'Iced Drinks, Cooling Skincare, Fresh Perfume & Ice Art',
    buildPrompt: () =>
      `Present the exact product from the reference image perched atop a hand-carved crystal-clear architectural ice sculpture with fluted translucent ridges refracting cool silvery studio beams, keeping the exact product dry, crisp, and completely unchanged in design, colors, and logos.`,
  },
  {
    id: 'art_marble_vein_macro',
    number: 639,
    name: 'Emerald & Gold Marble Veins',
    descMy: 'မြစိမ်းရောင်နှင့် ရွှေကြောစင်း စကျင်ကျောက်သား Texture ဖြင့် ခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Luxury Skincare၊ ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် Premium Homeware',
    bestForLabelEn: 'Luxury Skincare, Perfume, Jewelry & Stone Texture Goods',
    buildPrompt: () =>
      `Display the exact product in the reference image framed against dramatic slabs of deep forest-emerald marble laced with gleaming warm golden mineral veins under soft gallery spotlights, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_metallic_foil_crinkle',
    number: 640,
    name: 'Crinkled Silver Foil Studio',
    descMy: 'တွန့်ကြေတောက်ပနေသော ငွေရောင်သတ္တုပြား Texture ဖြင့် Avant-Garde ဖက်ရှင်ပုံစံ',
    styleCategory: 'abstract_art',
    bestForCategories: ['fashion', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'Avant-Garde ဖက်ရှင်၊ Audio/Tech Gadget၊ Metallic Makeup နှင့် Street Drop',
    bestForLabelEn: 'Avant-Garde Fashion, Audio Tech, Metallic Beauty & Drops',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a crisp matte plinth in front of a sculpted wall of artistically crinkled mirror-silver metallic foil shimmering with high-fashion editorial light reflections, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_botanical_pressed_paper',
    number: 641,
    name: 'Pressed Flower Handmade Paper',
    descMy: 'ပန်းပွင့်ခြောက်လေးများမြှုပ်ထားသော လက်လုပ်စက္ကူ Texture ဖြင့် နူးညံ့စွာ ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Organic Skincare၊ Herbal Tea၊ Floral Perfume နှင့် Eco Gift Set',
    bestForLabelEn: 'Organic Skincare, Herbal Tea, Floral Perfume & Eco Gifts',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on deckle-edged artisanal handmade cotton paper delicately embedded with real pressed wildflowers bathed in gentle warm morning window light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_woodgrain_sculpted_waves',
    number: 642,
    name: 'Carved Walnut Contour Waves',
    descMy: 'လှိုင်းတွန့်ပုံစံထွင်းထုထားသော သစ်ကြားသား Woodgrain ပန်းပုဖြင့် နွေးထွေးစွာ ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ['home', 'gadget', 'beauty', 'fashion'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Home Decor၊ Audio Speaker၊ Woody Perfume၊ ကော်ဖီနှင့် Craft Tech',
    bestForLabelEn: 'Home Decor, Audio Speakers, Woody Perfume & Craft Tech',
    buildPrompt: () =>
      `Display the exact product in the reference image nestled upon smoothly carved topographic waves of rich dark walnut woodgrain catching soft golden side-lighting in an architectural design studio, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'art_light_shadow_sculpture',
    number: 643,
    name: 'Kinetic Light & Shadow Gallery',
    descMy: 'အနုပညာပြခန်းအတွင်း ရွေ့လျားနေသော အလင်းနှင့်အရိပ်ပန်းပုများကြား ပြသခြင်း',
    styleCategory: 'abstract_art',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Product အမျိုးအစားအားလုံး (Contemporary Museum Light-Art Showcase)',
    bestForLabelEn: 'All Products — Contemporary Light & Shadow Art Installation',
    buildPrompt: () =>
      `Elevate the exact product from the reference image inside a minimalist contemporary art gallery where sculpted geometric ribbons of warm sunlight and velvety shadow glide poetically across smooth plaster walls in slow motion, preserving its exact design, colors, and logos completely unchanged.`,
  },
];
