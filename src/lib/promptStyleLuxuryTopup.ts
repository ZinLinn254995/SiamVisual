import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type LuxuryTopupPromptStyleId =
  | 'lux_travertine_sun_steps'
  | 'lux_parisian_haussmann_salon'
  | 'lux_roman_colonnade_dawn'
  | 'lux_brutalist_concrete_beam'
  | 'lux_mirrored_penthouse_sunset'
  | 'lux_milan_boutique_vitrine'
  | 'lux_japanese_hinoki_sanctuary'
  | 'lux_backlit_honey_onyx_slab'
  | 'lux_spiral_staircase_vogue'
  | 'lux_brushed_champagne_brass'
  | 'lux_emerald_velvet_cushion'
  | 'lux_burgundy_satin_drape'
  | 'lux_liquid_gold_leaf_gild'
  | 'lux_calfskin_leather_tray'
  | 'lux_fluted_glass_refraction'
  | 'lux_cashmere_ivory_fold'
  | 'lux_rose_gold_mirror_halo'
  | 'lux_smoked_quartz_pedestal'
  | 'lux_vogue_cover_flash'
  | 'lux_chiaroscuro_renaissance'
  | 'lux_monochrome_noir_gloss'
  | 'lux_silhouette_rim_eclipse'
  | 'lux_botanical_shadow_gobo'
  | 'lux_haute_runway_catwalk'
  | 'lux_split_tone_amber_cobalt'
  | 'lux_baccarat_crystal_prism'
  | 'lux_silk_scrim_softbox_pan'
  | 'lux_riviera_yacht_deck'
  | 'lux_five_star_marble_vanity'
  | 'lux_private_jet_window_gold'
  | 'lux_candlelit_champagne_gala'
  | 'lux_lacquer_collector_vault'
  | 'lux_italian_villa_terrace'
  | 'lux_bespoke_perfumer_organ'
  | 'lux_red_carpet_paparazzi_glow';

export interface LuxuryTopupReadyMadePromptStyle {
  id: LuxuryTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'luxury_editorial';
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
  'fragrance_jewelry',
  'skincare_beauty',
  'fashion_apparel',
  'electronics_gadget',
  'home_kitchen',
  'wellness_supplement',
  'beverage_food',
  'pet_care',
  'general',
];

export const LUXURY_TOPUP_READY_MADE_PROMPT_STYLES: LuxuryTopupReadyMadePromptStyle[] = [
  // 426-434: Architectural & Quiet-Luxury Stone/Space
  {
    id: 'lux_travertine_sun_steps',
    number: 426,
    name: 'Travertine Sunlit Steps',
    descMy: 'ခေတ်မီ Travertine ကျောက်လှေကားထစ်ပေါ် နေရောင်ခြည်နွေးနွေးဖြင့် Quiet Luxury ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Clean Luxury Skincare၊ ရေမွှေး၊ ဖက်ရှင်အသုံးအဆောင်နှင့် အိမ်သုံးပစ္စည်း',
    bestForLabelEn: 'Quiet-Luxury Skincare, Perfume, Fashion & Homeware',
    buildPrompt: () =>
      `Present the exact product from the reference image poised elegantly atop sculpted stepped cream travertine stone blocks bathed in warm golden afternoon sunbeams, with a silky slow editorial push-in that preserves the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_parisian_haussmann_salon',
    number: 427,
    name: 'Parisian Haussmann Salon',
    descMy: 'ပါရီမြို့ ဇိမ်ခံအိမ်တော်ခန်းမကြီး၏ နံရံပန်းဆွဲနှင့် နေရောင်ခြည် Editorial ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'beauty', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'ရေမွှေး၊ ဖက်ရှင်အိတ်/ဖိနပ်၊ လက်ဝတ်ရတနာနှင့် Haute Beauty',
    bestForLabelEn: 'Perfume, Designer Bags, Jewelry & Parisian Beauty',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a refined herringbone-oak console inside a sunlit Parisian Haussmann salon with ornate white wall moldings and soft sheer curtains drifting gently, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_roman_colonnade_dawn',
    number: 428,
    name: 'Roman Colonnade Dawn',
    descMy: 'ရောမကျောက်တိုင်တန်းကြီးများကြား မနက်ခင်းရွှေရောင်နေခြည်ဖြင့် ခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Signature ရေမွှေး၊ နာရီ၊ ဖက်ရှင်နှင့် Premium Prestige Product များ',
    bestForLabelEn: 'Signature Fragrance, Watches, Couture & Heritage Goods',
    buildPrompt: () =>
      `Display the exact product in the reference image standing majestically on a classical limestone plinth framed by tall Roman marble colonnades glowing in soft rose-gold dawn sunlight, with a stately slow camera glide preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_brutalist_concrete_beam',
    number: 429,
    name: 'Brutalist Concrete Light Beam',
    descMy: 'ခေတ်သစ် Brutalist ကွန်ကရစ်ဗိသုကာနှင့် အလင်းတန်းစူးရှသော High-Fashion ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'Flagship Tech၊ Men Fragrance၊ Minimalist Fashion နှင့် Modern Design',
    bestForLabelEn: 'Flagship Tech, Men Fragrance, Avant-Garde Fashion & Design',
    buildPrompt: () =>
      `Capture an avant-garde luxury architectural shot of the exact product from the reference image centered on a raw sculpted concrete block sliced by a crisp diagonal shaft of studio sunlight, with a slow deliberate camera drift preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_mirrored_penthouse_sunset',
    number: 430,
    name: 'Penthouse Golden Hour Skyline',
    descMy: 'အထပ်မြင့် Penthouse မှန်ပြတင်းနောက်ခံ ညနေခင်းရွှေရောင် ဇိမ်ခံမြင်ကွင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'နာရီ၊ ဖုန်း/နားကြပ်၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Executive Lifestyle',
    bestForLabelEn: 'Watches, Flagship Tech, Perfume & Executive Lifestyle',
    buildPrompt: () =>
      `Present the exact product from the reference image on a sleek dark marble table beside floor-to-ceiling penthouse windows overlooking a glowing golden-hour city skyline in creamy bokeh, with a smooth cinematic camera pan keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_milan_boutique_vitrine',
    number: 431,
    name: 'Milan Boutique Glass Vitrine',
    descMy: 'မီလန် Flagship ဆိုင်ကြီး၏ ဖန်ပြတိုက်ခန်းထဲ ခမ်းနားစွာ ခင်းကျင်းပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'လက်ဝတ်ရတနာ၊ နာရီ၊ Designer အိတ်/ဖိနပ်နှင့် Luxury Flagship Item',
    bestForLabelEn: 'Fine Jewelry, Watches, Designer Goods & Flagship Items',
    buildPrompt: () =>
      `Showcase the exact product in the reference image enshrined inside a bespoke Milanese luxury flagship glass display vitrine lined with champagne brass trim and soft pinpoint gallery lights, with a refined camera push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_japanese_hinoki_sanctuary',
    number: 432,
    name: 'Japanese Hinoki Sanctuary',
    descMy: 'ဂျပန် Hinoki သစ်သားနှင့် ငြိမ်းချမ်းသော Wabi-Sabi Quiet Luxury ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'wellness_supplement', 'beverage_food'],
    bestForLabelMy: 'Botanical Skincare၊ Tea/Wellness၊ Aroma Diffuser နှင့် Zen Luxury',
    bestForLabelEn: 'Botanical Skincare, Tea, Home Fragrance & Zen Luxury',
    buildPrompt: () =>
      `Present the exact product from the reference image resting calmly on a silky pale Japanese hinoki cypress slab beside textured shoji-diffused morning light and warm plaster shadows, with a serene slow camera glide keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_backlit_honey_onyx_slab',
    number: 433,
    name: 'Backlit Honey Onyx Slab',
    descMy: 'အတွင်းမှ အလင်းဖောက်ထွင်းတောက်ပသော Honey Onyx ကျောက်ပြား ဇိမ်ခံနောက်ခံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Anti-Aging Serum၊ ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် Amber Gold Product များ',
    bestForLabelEn: 'Serums, Perfume, Fine Jewelry & Warm Luxury Goods',
    buildPrompt: () =>
      `Illuminate the exact product from the reference image positioned gracefully before a luminous backlit slab of veined golden honey onyx radiating rich warm amber veins across a dark boutique studio, with a slow majestic push-in preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_spiral_staircase_vogue',
    number: 434,
    name: 'Sculptural Spiral Atelier',
    descMy: 'ခေတ်မီ ခရုပတ်လှေကားဗိသုကာ အလင်းအမှောင်ဖြင့် Vogue ဆန်ဆန် ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'ဖက်ရှင်၊ မျက်မှန်၊ ဖိနပ်/အိတ်၊ ရေမွှေးနှင့် High-Design Product များ',
    bestForLabelEn: 'Fashion, Eyewear, Handbags, Perfume & Architectural Design',
    buildPrompt: () =>
      `Frame the exact product in the reference image on a crisp ivory sculptural pedestal inside a sweeping minimalist spiral-staircase atelier washed in soft gallery skylight, using a fluid curved camera orbit that keeps the exact product design, colors, and logos completely unchanged.`,
  },

  // 435-443: Haute Couture Fabrics, Metals & Precious Materials
  {
    id: 'lux_brushed_champagne_brass',
    number: 435,
    name: 'Brushed Champagne Brass',
    descMy: 'ရွှေဝါနု Brushed Brass သတ္တုပြားအလင်းပြန်မှုဖြင့် ခမ်းနားထည်ဝါစွာ ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'ရေမွှေး၊ နာရီ၊ Flagship Gadget နှင့် Metallic Luxury Packaging',
    bestForLabelEn: 'Perfume, Watches, Flagship Tech & Metallic Goods',
    buildPrompt: () =>
      `Display the exact product from the reference image resting on a satin-brushed champagne brass architectural stage catching smooth warm metallic specular highlights as the camera slowly glides past, preserving the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'lux_emerald_velvet_cushion',
    number: 436,
    name: 'Emerald Velvet Cushion',
    descMy: 'မြစိမ်းရောင် ကတ္တီပါခေါင်းအုံးပေါ်တွင် ရတနာကဲ့သို့ တန်ဖိုးထားပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'beauty', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'လက်ဝတ်ရတနာ၊ နာရီ၊ ရေမွှေး၊ VIP Skincare နှင့် Gift Item များ',
    bestForLabelEn: 'Fine Jewelry, Watches, Perfume & Regal Gift Sets',
    buildPrompt: () =>
      `Present the exact product from the reference image nestled royally atop a plush deep emerald-green velvet cushion lit by a warm sculpting spotlight and delicate golden rim accents, with a slow stately camera push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_burgundy_satin_drape',
    number: 437,
    name: 'Royal Burgundy Satin Drape',
    descMy: 'ဝိုင်နီရောင် Satin ပိုးသားလှိုင်းများကြား ညဉ့်နက်ဇိမ်ခံ Editorial ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'နှုတ်ခမ်းနီ/Makeup၊ Evening ရေမွှေး၊ ဖက်ရှင်နှင့် Evening Luxury',
    bestForLabelEn: 'Lipsticks, Evening Fragrance, Couture Fashion & Gifts',
    buildPrompt: () =>
      `Showcase the exact product in the reference image framed by sumptuous folds of glossy royal burgundy silk satin rippling softly in moody candle-warm editorial light, with a silky smooth camera glide keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_liquid_gold_leaf_gild',
    number: 438,
    name: 'Floating 24K Gold Leaf',
    descMy: '၂၄ ကာရက် ရွှေဆိုင်းပါးလေးများ လေထဲဝဲပျံနေသော Royal Luxury ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Anti-Aging Gold Serum၊ ရေမွှေး၊ Collagen နှင့် Prestige Gift များ',
    bestForLabelEn: 'Gold Serums, Luxury Perfume, Supplements & VIP Gifts',
    buildPrompt: () =>
      `Create a regal slow-motion luxury studio scene where delicate translucent flakes of 24-karat gold leaf drift gracefully through warm amber air around the exact product from the reference image on dark slate, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_calfskin_leather_tray',
    number: 439,
    name: 'Saddle Leather Valet Tray',
    descMy: 'အရည်အသွေးမြင့် သားရေဗန်းနှင့် ရွှေချုပ်ရိုးအသေးစိတ် Old-Money ဇိမ်ခံပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'gadget', 'home', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'နာရီ၊ ပိုက်ဆံအိတ်/အိတ်၊ Men Grooming၊ Gadget နှင့် Old-Money Vibe',
    bestForLabelEn: 'Watches, Leather Goods, Grooming, Tech & Old-Money Style',
    buildPrompt: () =>
      `Present the exact product from the reference image resting cleanly inside a hand-stitched cognac calfskin leather valet tray on a warm walnut study desk bathed in late-afternoon library sunlight, with a refined camera glide keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_fluted_glass_refraction',
    number: 440,
    name: 'Fluted Reeded Glass Glow',
    descMy: 'အစင်းကြောင်း Fluted ဖန်သားနောက်ကွယ်မှ အနုပညာဆန်စွာ အလင်းပြန်ဟပ်ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'home', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'Skincare ပုလင်း၊ ရေမွှေး၊ Home Diffuser နှင့် Modern Editorial',
    bestForLabelEn: 'Skincare Bottles, Perfume, Diffusers & Modern Editorial',
    buildPrompt: () =>
      `Showcase the exact product in the reference image sharply in front of sleek vertical fluted glass panels that scatter soft luminous editorial light stripes across a serene neutral studio, with a silky lateral camera slide keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_cashmere_ivory_fold',
    number: 441,
    name: 'Ivory Cashmere Soft Fold',
    descMy: 'ဆင်စွယ်ရောင် Cashmere သိုးမွှေးထည်အခေါက်များပေါ် နူးညံ့သော Quiet Luxury ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'ဖက်ရှင်၊ Cozy Skincare၊ Body Care၊ ရေမွှေးနှင့် Quiet Luxury',
    bestForLabelEn: 'Fashion, Cozy Skincare, Body Care, Perfume & Quiet Luxury',
    buildPrompt: () =>
      `Display the exact product from the reference image nestled softly against luxuriously draped ivory cashmere knit folds illuminated by gentle creamy north-window daylight, with a calm editorial camera push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_rose_gold_mirror_halo',
    number: 442,
    name: 'Rose Gold Mirror Halo',
    descMy: 'Rose Gold မှန်ကွင်းအလင်းပြန်မှုဖြင့် နူးညံ့တောက်ပသော Feminine Luxury ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Makeup၊ Serum၊ လက်ဝတ်ရတနာ၊ ဖုန်းအပိုပစ္စည်းနှင့် Feminine Luxury',
    bestForLabelEn: 'Makeup, Serums, Jewelry, Hair Tools & Feminine Luxury',
    buildPrompt: () =>
      `Illuminate the exact product from the reference image centered before a sculptural circular rose-gold mirror ring casting soft blush-champagne reflections across a glossy cream vanity surface, with a smooth gliding push-in keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_smoked_quartz_pedestal',
    number: 443,
    name: 'Smoked Quartz Crystal Plinth',
    descMy: 'မီးခိုးရောင် Quartz ကျောက်သလင်းတုံးပေါ် ခမ်းနားစွာ တင်ပြသော High-Jewelry ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာ၊ နာရီ၊ Dark Skincare နှင့် Flagship Tech',
    bestForLabelEn: 'Perfume, Fine Jewelry, Watches & High-Design Tech',
    buildPrompt: () =>
      `Showcase the exact product in the reference image elevated on a faceted translucent smoked-quartz crystal block glowing softly from beneath with crisp architectural edge highlights in a dark atelier, keeping the exact product design, colors, and logos faithfully preserved and unchanged.`,
  },

  // 444-452: High-Fashion Magazine & Runway Editorial Lighting
  {
    id: 'lux_vogue_cover_flash',
    number: 444,
    name: 'Editorial Strobe Flash Frame',
    descMy: 'ဖက်ရှင်မဂ္ဂဇင်း Cover ရိုက်ကွင်းလို ပြတ်သားတောက်ပသော Strobe Flash Editorial ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ဖက်ရှင်၊ အလှကုန်၊ Gadget နှင့် Magazine Cover Look ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — High-Fashion Magazine Strobe Editorial',
    buildPrompt: () =>
      `Capture a crisp high-fashion magazine studio shoot of the exact product from the reference image on a seamless glossy alabaster cyclorama punctuated by rhythmic soft editorial strobe highlights and sculpted shadows, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_chiaroscuro_renaissance',
    number: 445,
    name: 'Chiaroscuro Fine-Art Light',
    descMy: 'ပန်းချီကားတစ်ချပ်လို အလင်းအမှောင်ကွဲပြားထင်ရှားသော Fine-Art Editorial ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Artisanal ရေမွှေး၊ ဖယောင်းတိုင်၊ Wine/Coffee နှင့် Heritage Luxury',
    bestForLabelEn: 'Artisanal Perfume, Candles, Specialty Drinks & Fine Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image in dramatic fine-art chiaroscuro lighting with a single warm painterly beam emerging from deep velvety shadow across dark antique stone, using a slow reverent push-in that preserves the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_monochrome_noir_gloss',
    number: 446,
    name: 'High-Contrast Noir Gloss',
    descMy: 'အဖြူအမည်း Noir အလင်းပြန်မှုနှင့် Product အရောင်သာ ထင်းနေသော Couture ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'ဖက်ရှင်၊ မျက်မှန်၊ နာရီ၊ Gadget နှင့် Bold Packaging Product များ',
    bestForLabelEn: 'Couture Fashion, Eyewear, Watches, Tech & Bold Packaging',
    buildPrompt: () =>
      `Showcase the exact product in the reference image resting on a mirror-black piano-gloss stage inside a stark monochrome architectural studio so the product's true colors shine vibrantly as the sole focal point, with a sleek gliding camera preserving its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_silhouette_rim_eclipse',
    number: 447,
    name: 'Golden Eclipse Rim Reveal',
    descMy: 'အမှောင်ထဲမှ ရွှေရောင်အနားကွပ်အလင်းတန်းဖြင့် Product ပုံရိပ်တဖြည်းဖြည်း ပေါ်လာသောပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hero Launch၊ Gadget၊ ရေမွှေး၊ Skincare နှင့် Luxury Teaser များ',
    bestForLabelEn: 'Hero Launches, Tech, Perfume & Dramatic Luxury Reveals',
    buildPrompt: () =>
      `Reveal the exact product from the reference image as a glowing golden eclipse halo slowly rises behind it in a pitch-black luxury studio, tracing crisp luminous rim light along its silhouette before softly illuminating its front while keeping its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_botanical_shadow_gobo',
    number: 448,
    name: 'Palm Leaf Editorial Gobo',
    descMy: 'နေရောင်ခြည်နှင့် အရွက်အရိပ်များ ဖြတ်သန်းနေသော Resort Luxury Magazine ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Sunscreen၊ Summer ဖက်ရှင်၊ မျက်မှန်၊ ရေမွှေးနှင့် Resort Skincare',
    bestForLabelEn: 'Sunscreen, Summer Fashion, Eyewear & Resort Beauty',
    buildPrompt: () =>
      `Capture a sun-drenched resort magazine commercial of the exact product from the reference image on a warm sandstone ledge while graceful swaying palm-frond shadow patterns dance slowly across the sunlit plaster backdrop, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_haute_runway_catwalk',
    number: 449,
    name: 'Paris Runway Spotlight Walk',
    descMy: 'ဖက်ရှင်ရှိုး Runway စင်မြင့်ထက် မီးမောင်းတန်းများအောက် ခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'ဖိနပ်/အိတ်၊ အဝတ်အထည်၊ Makeup၊ ရေမွှေးနှင့် Statement Product များ',
    bestForLabelEn: 'Bags, Footwear, Apparel, Makeup & Statement Drops',
    buildPrompt: () =>
      `Present the exact product in the reference image elevated on a gleaming polished obsidian fashion-week runway framed by rhythmic rows of overhead couture spotlights fading into moody bokeh, with a confident low-angle push-in preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_split_tone_amber_cobalt',
    number: 450,
    name: 'Amber & Slate Studio Split',
    descMy: 'နွေးထွေးသော Amber နှင့် အေးမြသော Slate အလင်းနှစ်ရောင်စပ် Editorial ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Flagship Gadget၊ Men Skincare/Perfume၊ နာရီနှင့် Modern Luxury',
    bestForLabelEn: 'Flagship Tech, Men Fragrance, Watches & Editorial Luxury',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a brushed dark slate pedestal sculpted by refined split-tone studio lighting blending warm amber key light on one edge and cool twilight slate fill on the other, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_baccarat_crystal_prism',
    number: 451,
    name: 'Crystal Chandelier Prism Beam',
    descMy: 'Crystal ဖန်မီးဆိုင်းအလင်းတန်းများ ဖြာထွက်နေသော Haute Perfumery ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'ရေမွှေးပုလင်း၊ လက်ဝတ်ရတနာ၊ Glass Skincare နှင့် Festive Luxury',
    bestForLabelEn: 'Perfume Bottles, Jewelry, Glass Skincare & Crystal Luxury',
    buildPrompt: () =>
      `Illuminate the exact product from the reference image beneath subtle off-camera crystal chandelier prisms that cast shimmering diamond light flares and fine spectral sparkles across a white marble salon table, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'lux_silk_scrim_softbox_pan',
    number: 452,
    name: 'Studio Softbox Highlight Sweep',
    descMy: 'Professional ကြော်ငြာ Studio မှ ချောမွေ့သော အလင်းပြေး Highlight ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Product အမျိုးအစားအားလုံး (TV-Commercial Clean Luxury Sheen)',
    bestForLabelEn: 'All Products — Commercial Studio Highlight Sweep',
    buildPrompt: ({ atmosphereCue }) =>
      `Create an ultra-polished television-grade commercial shot of the exact product in the reference image inside a ${atmosphereCue} as a silky studio softbox reflection glides smoothly across its contours in steady slow motion, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 453-460: VIP Lifestyle, Yacht, Hotel & Collector Prestige
  {
    id: 'lux_riviera_yacht_deck',
    number: 453,
    name: 'French Riviera Yacht Deck',
    descMy: 'ပင်လယ်ပြာနှင့် ကျွန်းသစ်ရွက်လှေကုန်းပတ်ထက် နေရောင်ခြည်ဖြင့် ဇိမ်ခံပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'beauty', 'wellness', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'မျက်မှန်၊ Sunscreen၊ ရေမွှေး၊ Resort ဖက်ရှင်နှင့် Summer Luxury',
    bestForLabelEn: 'Eyewear, Sunscreen, Perfume, Resortwear & Yacht Luxury',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a polished teakwood superyacht table with sparkling turquoise Mediterranean sea bokeh and crisp golden Riviera sunlight behind it, using a gentle floating camera glide preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_five_star_marble_vanity',
    number: 454,
    name: 'Five-Star Suite Marble Vanity',
    descMy: 'ကြယ်ငါးပွင့် ဟိုတယ်အခန်း စကျင်ကျောက်မှန်တင်ခုံပေါ် Morning Luxury ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ Haircare၊ ရေမွှေး၊ Bath & Body နှင့် Hotel Aesthetic',
    bestForLabelEn: 'Skincare, Haircare, Perfume & Five-Star Suite Aesthetic',
    buildPrompt: () =>
      `Present the exact product in the reference image arranged gracefully on a veined Calacatta marble bathroom vanity inside a five-star luxury hotel suite with warm brass sconce glow and soft morning sunlight, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_private_jet_window_gold',
    number: 455,
    name: 'Private Jet Cabin Sunlight',
    descMy: 'ကိုယ်ပိုင်လေယာဉ် ပြတင်းပေါက်နံဘေး တိမ်တိုက်နှင့် ရွှေနေခြည် Jet-Set Luxury ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'Travel Skincare၊ နားကြပ်/Gadget၊ မျက်မှန်၊ နာရီနှင့် Jet-Set Item',
    bestForLabelEn: 'Travel Skincare, Audio Tech, Watches & Jet-Set Luxury',
    buildPrompt: () =>
      `Display the exact product from the reference image perched neatly on a cream leather-trimmed private jet cabin table beside an oval window glowing with golden sunset clouds above the horizon, with a smooth serene camera push-in preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_candlelit_champagne_gala',
    number: 456,
    name: 'Candlelit Gala Evening Table',
    descMy: 'ဖယောင်းတိုင်မီးနှင့် ဖန်ခွက်တောက်ပမှုများကြား ညစာစားပွဲ Gala Luxury ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'beverage_food', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Evening ရေမွှေး၊ လက်ဝတ်ရတနာ၊ Fine Dining/Drink နှင့် Gift Set',
    bestForLabelEn: 'Evening Perfume, Jewelry, Fine Beverages & Gala Gifts',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a crisp ivory linen gala table surrounded by softly blurred sparkling crystal stemware and warm flickering taper-candle bokeh lights, with an elegant slow camera orbit keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_lacquer_collector_vault',
    number: 457,
    name: 'Piano Lacquer Collector Box',
    descMy: 'တောက်ပြောင်သော အနက်ရောင် Lacquer သေတ္တာထဲ VIP Collector ပစ္စည်းကဲ့သို့ ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Limited Edition၊ နာရီ၊ လက်ဝတ်ရတနာ၊ Flagship Tech နှင့် Collector Item',
    bestForLabelEn: 'Limited Editions, Watches, Jewelry & Flagship Collector Gear',
    buildPrompt: () =>
      `Reveal the exact product in the reference image presented inside an open high-gloss black piano-lacquer collector presentation case lined with warm champagne suede under crisp museum key lighting, with a slow cinematic push-in keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_italian_villa_terrace',
    number: 458,
    name: 'Italian Villa Sun Terrace',
    descMy: 'အီတလီ ကျောက်ဗီလာ ဝရန်တာထက် နွေးထွေးသော နေဝင်ဆည်းဆာ Resort Luxury ပုံစံ',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Citrus/Floral ရေမွှေး၊ Skincare၊ ဖက်ရှင်၊ Olive/Food နှင့် Resort Vibe',
    bestForLabelEn: 'Perfume, Skincare, Summer Fashion & Mediterranean Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image on a sunlit travertine balustrade of a grand Italian cliffside villa terrace bathed in warm Tuscan golden-hour light with soft cypress shadows, using a dreamy slow camera glide preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'lux_bespoke_perfumer_organ',
    number: 459,
    name: 'Atelier Perfumer Marble Bar',
    descMy: 'ရေမွှေးပညာရှင်၏ ဇိမ်ခံ Atelier စားပွဲထက် ဖန်ပုလင်းအလင်းတန်းများဖြင့် ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ['beauty', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'ရေမွှေး၊ Serum၊ Essential Oil၊ Diffuser နှင့် Apothecary Luxury',
    bestForLabelEn: 'Perfume, Serums, Essential Oils & Bespoke Apothecary',
    buildPrompt: () =>
      `Showcase the exact product from the reference image at center stage on a bespoke Parisian perfumer's dark veined marble counter backed by softly blurred amber apothecary glass silhouettes glowing in warm atelier light, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'lux_red_carpet_paparazzi_glow',
    number: 460,
    name: 'Red Carpet Gala Prestige',
    descMy: 'ကော်ဇောနီပွဲတော် ကင်မရာမီးတလက်လက်ကြား VIP Hero Product အဖြစ် ပြသခြင်း',
    styleCategory: 'luxury_editorial',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hero Launch၊ ဖက်ရှင်၊ Makeup၊ ရေမွှေးနှင့် VIP Prestige Product အားလုံး',
    bestForLabelEn: 'All Products — Red Carpet VIP Gala Hero Spotlight',
    buildPrompt: () =>
      `Elevate the exact product in the reference image onto a sleek dark mirrored gala pedestal surrounded by distant warm golden camera-flash bokeh sparkles and regal velvet-crimson ambient reflections, with a dramatic slow push-in preserving the exact product design, colors, and logos unchanged.`,
  },
];
