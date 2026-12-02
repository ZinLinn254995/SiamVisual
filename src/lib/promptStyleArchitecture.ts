import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type ArchitecturePromptStyleId =
  | 'arch_eiffel_paris_balcony'
  | 'arch_dubai_skyline_glass'
  | 'arch_singapore_marina_bay'
  | 'arch_mount_fuji_torii_deck'
  | 'arch_rome_colosseum_arch'
  | 'arch_sydney_harbor_opera'
  | 'arch_london_thames_bridge'
  | 'arch_san_francisco_fog_gate'
  | 'arch_nyc_manhattan_penthouse'
  | 'arch_agra_marble_reflection'
  | 'arch_louvre_glass_pyramid'
  | 'arch_guggenheim_white_spiral'
  | 'arch_renaissance_marble_dome'
  | 'arch_brutalist_skylight_hall'
  | 'arch_greek_marble_colonnade'
  | 'arch_botanical_glass_conservatory'
  | 'arch_roman_bath_water_hall'
  | 'arch_zen_water_concrete_museum'
  | 'arch_versailles_mirror_hall'
  | 'arch_modern_sculpture_atrium'
  | 'arch_ando_concrete_light_slit'
  | 'arch_parametric_white_curves'
  | 'arch_marrakech_pink_riad'
  | 'arch_desert_monolith_courtyard'
  | 'arch_cliffside_cantilever_glass'
  | 'arch_spiral_travertine_stair'
  | 'arch_sunlit_colonnade_arches'
  | 'arch_terracotta_hacienda_arch'
  | 'arch_floating_glass_water_cube'
  | 'arch_nordic_timber_atrium'
  | 'arch_milan_galleria_arcade'
  | 'arch_place_vendome_vitrine'
  | 'arch_seoul_flagship_concept'
  | 'arch_ginza_glass_flagship'
  | 'arch_fifth_avenue_window'
  | 'arch_minimal_apothecary_wall'
  | 'arch_airport_luxury_dutyfree'
  | 'arch_art_deco_brass_salon'
  | 'arch_soho_castiron_showroom'
  | 'arch_kyoto_machiya_boutique'
  | 'arch_grand_central_sunbeams'
  | 'arch_venice_canal_stone_pier'
  | 'arch_orient_express_carriage'
  | 'arch_monaco_superyacht_deck'
  | 'arch_futuristic_airport_terminal'
  | 'arch_brooklyn_bridge_sunset'
  | 'arch_vienna_opera_balcony'
  | 'arch_alpine_panoramic_train'
  | 'arch_skyline_helipad_twilight'
  | 'arch_petra_sandstone_canyon';

export interface ArchitectureReadyMadePromptStyle {
  id: ArchitecturePromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'architecture_landmarks';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const ARCHITECTURE_READY_MADE_PROMPT_STYLES: ArchitectureReadyMadePromptStyle[] = [
  // 901–910: Iconic World Landmarks & Global Skylines
  {
    id: 'arch_eiffel_paris_balcony',
    number: 901,
    name: 'Paris Eiffel Haussmann Balcony',
    descMy: 'ပါရီမြို့ Eiffel Tower နောက်ခံနှင့် ရှေးဟောင်း Haussmann လသာဆောင်အလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Luxury Perfume၊ French Skincare/Makeup၊ ဖက်ရှင်အိတ်နှင့် Global Brand Ad များ',
    bestForLabelEn: 'Luxury Perfumes, French Skincare, Designer Bags & Couture Ads',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a wrought-iron Parisian Haussmann stone balcony at golden sunrise with the iconic Eiffel Tower silhouetted softly in warm champagne mist across the skyline, gliding smoothly forward while keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_dubai_skyline_glass',
    number: 902,
    name: 'Dubai Skyscraper Glass Terrace',
    descMy: 'ဒူဘိုင်း မိုးမျှော်တိုက်မြင့်ကြီးများ နောက်ခံနှင့် မှန်လသာဆောင် ဇိမ်ခံမြင်ကွင်း',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Luxury Watch/Perfume၊ Flagship Smartphone၊ High-Ticket Brand နှင့် VIP Launch များ',
    bestForLabelEn: 'Luxury Watches, Oud Perfume, Flagship Tech & VIP Launches',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a sleek glass-and-marble high-rise terrace overlooking the gleaming futuristic skyline of Dubai bathed in warm golden-hour desert sunlight, with an opulent slow parallax pan keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'arch_singapore_marina_bay',
    number: 903,
    name: 'Singapore Marina Twilight Deck',
    descMy: 'စင်ကာပူ Marina Bay မီးရောင်စုံနှင့် ညနေခင်း ခေတ်မီဗိသုကာမြင်ကွင်း',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Modern Tech/Gadget၊ Urban Skincare၊ Travel Fashion နှင့် ASEAN Flagship Ad များ',
    bestForLabelEn: 'Modern Tech, Urban Skincare, Travel Fashion & ASEAN Campaigns',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a polished dark-granite waterfront promenade balustrade overlooking Singapore's illuminated architectural bay skyline and shimmering blue-hour water reflections, with a crisp slow camera glide preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_mount_fuji_torii_deck',
    number: 904,
    name: 'Mount Fuji Observation Deck',
    descMy: 'ဂျပန် ဖူဂျီတောင်နှင်းဖုံးထိပ် နောက်ခံနှင့် သစ်သားရှုခင်းသာစင်မြင့်',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'J-Beauty Skincare၊ Matcha/Green Tea၊ Collagen နှင့် Precision Japanese Tech များ',
    bestForLabelEn: 'J-Beauty Skincare, Matcha & Tea, Collagen & Precision Tech',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a clean cedar-wood architectural overlook ledge facing the snow-capped silhouette of Mount Fuji glowing in crisp rose-gold dawn light above a tranquil mountain lake, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_rome_colosseum_arch',
    number: 905,
    name: 'Rome Travertine Archway Glow',
    descMy: 'ရောမရှေးဟောင်း ကျောက်သားမုခ်ခုံးကြီးများနှင့် နေဝင်ရွှေရောင်အလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Italian Leather/Sunglasses၊ Perfume၊ Espresso/Olive Oil နှင့် Heritage Luxury များ',
    bestForLabelEn: 'Italian Leather, Eyewear, Luxury Perfume & Heritage Goods',
    buildPrompt: () =>
      `Showcase the exact product from the reference image positioned on a sun-warmed ancient Roman travertine parapet framing iconic arched classical stone ruins glowing in honeyed Mediterranean sunset light, with a timeless slow slider pan keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_sydney_harbor_opera',
    number: 906,
    name: 'Sydney Sail Harbor Overlook',
    descMy: 'ဆစ်ဒနီဆိပ်ကမ်း အဖြူရောင်ရွက်လှေဗိသုကာနှင့် နေရောင်တောက်ပသော ရေပြင်',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'SPF Sunscreen၊ Clean Wellness/Vitamin၊ Resort Wear နှင့် Fresh Summer Brand များ',
    bestForLabelEn: 'Sunscreens, Clean Wellness, Resort Fashion & Fresh Lifestyle Ads',
    buildPrompt: () =>
      `Present the exact product from the reference image on a crisp white sandstone harbor terrace overlooking glistening turquoise bay waters and iconic sculpted white sail-shell architectural roofs under a bright sunlit coastal sky, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'arch_london_thames_bridge',
    number: 907,
    name: 'London Misty Bridge Embankment',
    descMy: 'လန်ဒန်မြို့ ရှေးဟောင်းကျောက်တံတားနှင့် မနက်ခင်းမြူနုဗိသုကာအလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'British Trench/Fashion၊ Men Cologne၊ English Tea နှင့် Classic Watch များ',
    bestForLabelEn: 'Classic Fashion, Colognes, Artisan Tea & Heritage Watches',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a weathered Portland-stone riverside parapet overlooking historic London neo-Gothic spires and arched bridge silhouettes softened by cool morning mist and warm amber streetlamp glow, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'arch_san_francisco_fog_gate',
    number: 908,
    name: 'Golden Bridge Coastal Fog Vista',
    descMy: 'အနီရောင်ကြိုးတံတားကြီးနှင့် ပင်လယ်မြူတိမ်လှိုင်း ခမ်းနားမြင်ကွင်း',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Silicon Valley Tech/Gadget၊ Outdoor Jacket၊ Specialty Coffee နှင့် Modern Startup Brand များ',
    bestForLabelEn: 'Modern Tech, Outdoor Apparel, Specialty Coffee & Startup Brands',
    buildPrompt: () =>
      `Present the exact product from the reference image set atop a sleek weathered-concrete coastal overlook railing with an iconic vermilion suspension bridge rising dramatically through sunlit rolling Pacific marine fog in the background, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_nyc_manhattan_penthouse',
    number: 909,
    name: 'Manhattan Penthouse Skyline Dusk',
    descMy: 'နယူးယောက် မန်ဟက်တန် မိုးမျှော်တိုက်မီးရောင်စုံ Penthouse မြင်ကွင်း',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Luxury Perfume၊ Night Skincare၊ Modern Watch/Tech နှင့် Cosmopolitan Brand များ',
    bestForLabelEn: 'Cosmopolitan Perfume, Night Skincare, Watches & Flagship Tech',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a dark polished slate penthouse terrace rail overlooking twinkling Manhattan Art-Deco skyscrapers and golden-blue twilight clouds, with a smooth high-fashion editorial dolly-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_agra_marble_reflection',
    number: 910,
    name: 'Ivory Marble Dome Reflection Pool',
    descMy: 'အဖြူရောင်စကျင်ကျောက် အမိုးခုံးဗိသုကာနှင့် ရေကန်ရောင်ပြန်အလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Royal Perfume/Jewelry၊ Whitening/Glow Skincare၊ Silk Fashion နှင့် Luxury Spa များ',
    bestForLabelEn: 'Royal Perfumes, Jewelry, Glow Skincare & Heritage Spa Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image on an inlaid white-marble garden ledge beside a serene symmetrical reflecting pool mirroring a grand ivory marble domed monument bathed in soft rose-gold sunrise mist, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 911–920: Museums, Galleries & Monumental Halls
  {
    id: 'arch_louvre_glass_pyramid',
    number: 911,
    name: 'Glass Pyramid Museum Courtyard',
    descMy: 'ဖန်ပိရမစ်ပြတိုက် ရင်ပြင်နှင့် ရှေးဟောင်းနန်းတော်ဗိသုကာ ညနေခင်းအလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Artistic Perfume၊ Couture Fashion၊ Luxury Watch နှင့် Flagship Design Item များ',
    bestForLabelEn: 'Artistic Perfumes, Couture Fashion, Watches & Iconic Design Goods',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a smooth limestone courtyard ledge overlooking a glowing geometric glass-and-steel museum pyramid illuminated against classic French sandstone colonnades at blue hour, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_guggenheim_white_spiral',
    number: 912,
    name: 'Spiral White Museum Rotunda',
    descMy: 'ခရုပတ်ပုံ အဖြူရောင်ပြတိုက်ခန်းမကြီးနှင့် ကောင်းကင်အလင်းပေါက် ဗိသုကာ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Minimalist Skincare၊ Award-Winning Gadget၊ Modern Home Design နှင့် Art Brand များ',
    bestForLabelEn: 'Minimalist Skincare, Design Tech, Modern Home & Gallery Brands',
    buildPrompt: () =>
      `Present the exact product from the reference image atop a clean gallery plinth inside a sweeping white spiral museum rotunda crowned by a sunlit geometric skylight dome casting soft sculptural shadows across curved gallery ramps, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_renaissance_marble_dome',
    number: 913,
    name: 'Renaissance Marble Rotunda Light',
    descMy: 'ရီနေဆွန်းခေတ် စကျင်ကျောက်အမိုးခုံးနှင့် အလင်းတန်းကျနေသော ခန်းမကြီး',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Haute Parfumerie၊ Fine Jewelry၊ Sculptural Skincare နှင့် Timeless Luxury များ',
    bestForLabelEn: 'Haute Parfumerie, Fine Jewelry, Luxury Beauty & Timeless Icons',
    buildPrompt: () =>
      `Showcase the exact product from the reference image illuminated by a dramatic single shaft of golden oculus sunlight inside a grand classical Renaissance marble rotunda with soaring coffered domes and travertine pillars, moving slowly forward while keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'arch_brutalist_skylight_hall',
    number: 914,
    name: 'Brutalist Concrete Skylight Hall',
    descMy: 'Brutalist ကွန်ကရစ်ဗိသုကာခန်းမကြီးနှင့် ပြတ်သားသော နေရောင်ခြည်အလင်းတန်း',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Avant-Garde Fashion၊ Minimalist Tech၊ Niche Perfume နှင့် Industrial Homeware များ',
    bestForLabelEn: 'Avant-Garde Fashion, Minimal Tech, Niche Scents & Design Objects',
    buildPrompt: () =>
      `Present the exact product from the reference image on a monolithic poured-concrete pedestal inside a monumental brutalist architectural gallery pierced by sharp diagonal skylight sunbeams slicing through cool architectural shadow, preserving the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_greek_marble_colonnade',
    number: 915,
    name: 'Ancient Doric Marble Colonnade',
    descMy: 'ရှေးဟောင်းဂရိ စကျင်ကျောက်တိုင်လုံးကြီးများနှင့် နေရောင်ခြည်ဗိသုကာ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Goddess/Glow Skincare၊ Gold Jewelry၊ Luxury Perfume နှင့် Olive/Mediterranean Brand များ',
    bestForLabelEn: 'Sculptural Skincare, Gold Jewelry, Luxury Scents & Classic Brands',
    buildPrompt: () =>
      `Showcase the exact product from the reference image elevated on a fluted white Pentelic marble capital flanked by towering ancient Greek Doric columns glowing in crisp Aegean golden-hour sunlight against a clear azure sky, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_botanical_glass_conservatory',
    number: 916,
    name: 'Victorian Glass Palm Conservatory',
    descMy: 'ဗစ်တိုးရီးယားခေတ် ဖန်အမိုးခုံး ပန်းဥယျာဉ်ဗိသုကာအတွင်း လတ်ဆတ်မြင်ကွင်း',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Botanical Skincare/Perfume၊ Herbal Tea၊ Clean Home Care နှင့် Organic Brand များ',
    bestForLabelEn: 'Botanical Beauty, Herbal Tea, Organic Home & Floral Perfumes',
    buildPrompt: () =>
      `Present the exact product from the reference image on a wrought-iron and white marble garden table inside a soaring Victorian iron-and-glass botanical conservatory filled with lush exotic palms and soft diffused glasshouse sunbeams, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'arch_roman_bath_water_hall',
    number: 917,
    name: 'Ancient Thermal Bath Water Hall',
    descMy: 'ရောမရှေးဟောင်း ရေပူစမ်းကျောက်သားခန်းမနှင့် ရေငွေ့အလင်းတန်းများ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Thermal Spring Skincare၊ Spa Body Care၊ Bath Salt နှင့် Mineral Beauty များ',
    bestForLabelEn: 'Thermal Skincare, Spa Body Care, Bath Salts & Mineral Formulas',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a smooth limestone ledge overlooking a tranquil turquoise ancient thermal bath pool framed by towering stone arches and luminous shafts of morning steam, keeping the original product design, logo, colors, and packaging completely dry, sharp, and unchanged.`,
  },
  {
    id: 'arch_zen_water_concrete_museum',
    number: 918,
    name: 'Japanese Zen Water Museum',
    descMy: 'ဂျပန်ခေတ်မီ ကွန်ကရစ်နှင့် ရေပြင်ငြိမ်သက်သော Zen ပြတိုက်ဗိသုကာ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'home', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'J-Beauty Minimalism၊ Aroma Diffuser၊ Precision Audio နှင့် Zen Lifestyle များ',
    bestForLabelEn: 'Minimal J-Beauty, Diffusers, Precision Audio & Zen Home Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image on a floating dark-stone plinth poised above a mirror-still shallow reflecting basin enclosed by serene smooth architectural concrete walls opening onto a misty green Japanese pine garden, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_versailles_mirror_hall',
    number: 919,
    name: 'Palace Hall of Mirrors Gilt',
    descMy: 'နန်းတော်ရွှေရောင်မှန်ခန်းမကြီးနှင့် ဖန်မီးဆိုင်းကြီးများ ခမ်းနားအလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Royal Luxury Perfume၊ Diamond Jewelry၊ Haute Couture နှင့် Prestige Gift များ',
    bestForLabelEn: 'Royal Perfumes, High Jewelry, Couture & Prestige Gift Editions',
    buildPrompt: () =>
      `Showcase the exact product from the reference image displayed atop a gilded marble console table inside a breathtaking royal European Hall of Mirrors lined with towering arched mirrors, sparkling crystal chandeliers, and golden baroque sunlight, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_modern_sculpture_atrium',
    number: 920,
    name: 'Contemporary Art Atrium Plinth',
    descMy: 'ခေတ်သစ်ပန်းပုပြခန်း အလင်းရောင်စုံ Atrium ဗိသုကာစင်မြင့်',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Design-Led Brand၊ Luxury Cosmetics၊ Modern Eyewear နှင့် Architectural Decor များ',
    bestForLabelEn: 'Design-Led Brands, Modern Cosmetics, Eyewear & Sculptural Decor',
    buildPrompt: () =>
      `Present the exact product from the reference image spotlighted like a prized museum masterpiece on a pure matte-white gallery pedestal inside a soaring sunlit contemporary art atrium with crisp travertine floors and minimalist architectural staircases behind it, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 921–930: Modernist, Sculptural & Minimalist Architectural Spaces
  {
    id: 'arch_ando_concrete_light_slit',
    number: 921,
    name: 'Minimal Concrete Light-Slit Chapel',
    descMy: 'ကွန်ကရစ်နံရံမှ အလင်းတန်းဖြတ်ကျနေသော ဂျပန်ခေတ်မီ Minimalist ဗိသုကာ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'Architectural Perfume၊ Minimal Tech၊ Luxury Serum နှင့် Clean Design Brand များ',
    bestForLabelEn: 'Architectural Scents, Minimal Tech, Serums & Design Icons',
    buildPrompt: () =>
      `Showcase the exact product from the reference image positioned on a crisp poured-concrete altar plinth bathed by a single dramatic geometric beam of sunlight pouring through a narrow architectural slit in a serene minimalist concrete wall, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_parametric_white_curves',
    number: 922,
    name: 'Parametric Flowing White Curves',
    descMy: 'လှိုင်းတွန့်ပုံစံ အဖြူရောင်အနာဂတ်ဗိသုကာ ခန်းမကြီးအတွင်း မြင်ကွင်း',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Next-Gen Tech၊ Biotech Skincare၊ Futuristic Sneaker နှင့် Smart Home များ',
    bestForLabelEn: 'Next-Gen Tech, Biotech Skincare, Futuristic Footwear & Smart Home',
    buildPrompt: () =>
      `Present the exact product from the reference image on a seamless sculptural white pedestal inside an ultra-modern parametric architectural pavilion with sweeping liquid-like white curved walls and soft indirect daylight ribbons, gliding smoothly forward while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_marrakech_pink_riad',
    number: 923,
    name: 'Terracotta Pink Riad Courtyard',
    descMy: 'ပန်းရောင်အုတ်နံရံ မုခ်ခုံးများနှင့် မော်ရိုကို Riad ရေကန်ဗိသုကာအလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Argan/Oil Skincare၊ Summer Fashion/Swimwear၊ Warm Perfume နှင့် Boho Home များ',
    bestForLabelEn: 'Glow Skincare, Resort Fashion, Warm Scents & Boutique Homeware',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a hand-troweled blush-terracotta ledge beside a serene emerald-tiled riad plunge pool framed by sculptural keyhole arches and warm sunlit Moroccan plaster shadows, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_desert_monolith_courtyard',
    number: 924,
    name: 'Desert Sandstone Monolith Villa',
    descMy: 'သဲကန္တာရ ကျောက်သားခေတ်မီအိမ်ကြီးနှင့် နေရောင်ခြည်ဗိသုကာအလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Bronzer/Sunscreen၊ Minimalist Luxury Fashion၊ Woody Perfume နှင့် Earth-Tone Brand များ',
    bestForLabelEn: 'Sun Care, Minimalist Fashion, Woody Perfumes & Earth-Tone Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image on a monolithic warm rammed-earth architectural bench framing a serene minimalist desert villa courtyard with crisp geometric shadow lines and distant golden red-rock cliffs at sunset, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'arch_cliffside_cantilever_glass',
    number: 925,
    name: 'Ocean Cliffside Glass Villa',
    descMy: 'ပင်လယ်ကမ်းပါးပေါ်မှ ခေတ်မီမှန်အိမ်ကြီးနှင့် သမုဒ္ဒရာရှုခင်းဗိသုကာ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Luxury Tech/Audio၊ Resort Eyewear၊ Marine Skincare နှင့် High-End Lifestyle များ',
    bestForLabelEn: 'Luxury Audio, Eyewear, Marine Skincare & Coastal Luxury Goods',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a minimalist cantilevered glass-and-travertine deck suspended dramatically above sparkling azure ocean swells crashing along rugged Mediterranean cliffs under bright coastal sunlight, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_spiral_travertine_stair',
    number: 926,
    name: 'Sculptural Travertine Spiral Stair',
    descMy: 'ခရုပတ်ပုံ Travertine ကျောက်လှေကားနှင့် နွေးထွေးသော ဗိသုကာအလင်း',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Quiet-Luxury Fashion၊ Clean Skincare၊ Ceramic Decor နှင့် Editorial Campaign များ',
    bestForLabelEn: 'Quiet-Luxury Fashion, Clean Skincare, Home Decor & Editorials',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a curved creamy travertine step at the focal point of a breathtaking sculptural spiral architectural staircase bathed in soft indirect skylight, gliding smoothly upward while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_sunlit_colonnade_arches',
    number: 927,
    name: 'Infinite Sunlit Stone Arches',
    descMy: 'တန်းစီနေသော ကျောက်သားမုခ်ခုံးစင်္ကြံကြီးနှင့် နေရောင်ခြည်အရိပ်အလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'Luxury Perfume၊ Resort Dress/Bag၊ Clean Skincare နှင့် Timeless Brand Ad များ',
    bestForLabelEn: 'Luxury Perfume, Resort Wear, Clean Beauty & Timeless Campaigns',
    buildPrompt: () =>
      `Showcase the exact product from the reference image centered on a pale limestone plinth at the mouth of a mesmerizing symmetrical corridor of receding sunlit sandstone arches casting rhythmic golden geometric shadows across the floor, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_terracotta_hacienda_arch',
    number: 928,
    name: 'Spanish Terracotta Courtyard',
    descMy: 'စပိန်စတိုင် Terracotta မုခ်ခုံးနှင့် သံလွင်ပင်ရိပ် နွေးထွေးဗိသုကာ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Natural Skincare/Oil၊ Artisan Food/Coffee၊ Linen Fashion နှင့် Warm Homeware များ',
    bestForLabelEn: 'Natural Oils, Artisan Foods, Linen Fashion & Warm Homeware',
    buildPrompt: () =>
      `Present the exact product from the reference image atop a warm handmade terracotta wall ledge inside a sunlit Mediterranean hacienda courtyard accented by silvery olive-tree branch shadows dancing gently across limewashed plaster walls, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_floating_glass_water_cube',
    number: 929,
    name: 'Lakefront Glass Pavilion Cube',
    descMy: 'ရေကန်အလယ်မှ ခေတ်မီမှန်အိမ်ငယ်နှင့် တောင်တန်းရောင်ပြန်ဗိသုကာ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['gadget', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Smart Home Tech၊ Hydrating Skincare၊ Air Purifier နှင့် Modern Wellness များ',
    bestForLabelEn: 'Smart Home Tech, Hydrating Skincare, Purifiers & Modern Wellness',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a minimalist dark-oak table inside a floor-to-ceiling frameless glass pavilion hovering over a glassy alpine lake with calm morning mountain mist outside, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'arch_nordic_timber_atrium',
    number: 930,
    name: 'Scandinavian Timber Glass Atrium',
    descMy: 'စကင်ဒီနေဗီးယား သစ်သားယက်မကြီးများနှင့် ဖန်အမိုးအလင်း Atrium',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['home', 'wellness', 'beauty', 'fashion'],
    bestForProfiles: ['home_kitchen', 'wellness_supplement', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Sustainable Brand၊ Eco Homeware၊ Clean Supplement နှင့် Nordic Minimalist Item များ',
    bestForLabelEn: 'Sustainable Brands, Eco Homeware, Supplements & Nordic Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image on a pale Nordic ash-wood architectural bench inside a bright soaring timber-ribbed atrium flooded with crisp northern daylight and indoor birch foliage, gliding gently forward while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 931–940: Luxury Flagship Boutiques & Retail Architecture
  {
    id: 'arch_milan_galleria_arcade',
    number: 931,
    name: 'Milan Glass Dome Fashion Arcade',
    descMy: 'မီလန်မြို့ ဖန်အမိုးခုံး ဇိမ်ခံရှော့ပင်းခန်းမကြီးနှင့် မိုဇေ့ကြမ်းပြင်အလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'beauty', 'home'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'Designer Bag/Shoe၊ Italian Perfume၊ Luxury Eyewear နှင့် High-Fashion Ad များ',
    bestForLabelEn: 'Designer Bags, Italian Perfume, Luxury Eyewear & High Fashion',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on an ornate polished-marble boutique pedestal inside a grand Milanese iron-and-glass vaulted luxury shopping arcade glowing with warm architectural daylight and mosaic floor reflections, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_place_vendome_vitrine',
    number: 932,
    name: 'Parisian High-Jewelry Vitrine',
    descMy: 'ပါရီဇိမ်ခံလက်ဝတ်ရတနာဆိုင်ကြီး၏ ဖန်ပြတင်းပေါက် Display စင်မြင့်',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Fine Jewelry/Watch၊ Prestige Perfume၊ Luxury Cream နှင့် Collector Edition များ',
    bestForLabelEn: 'Fine Jewelry, Luxury Watches, Prestige Perfume & VIP Editions',
    buildPrompt: () =>
      `Present the exact product from the reference image inside a bespoke Parisian flagship boutique glass vitrine trimmed in brushed champagne brass with warm pin-spot museum lighting and classic limestone square architecture softly glowing beyond the glass, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_seoul_flagship_concept',
    number: 933,
    name: 'Seoul Flagship Concept Store',
    descMy: 'ဆိုးလ်မြို့ ခေတ်မီ Flagship Concept Store ကျောက်သားနှင့် မှန်စင်မြင့်',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'K-Beauty Flagship၊ Trendy Eyewear/Bag၊ Modern Perfume နှင့် Aesthetic Tech များ',
    bestForLabelEn: 'K-Beauty Flagships, Eyewear, Modern Perfume & Trendy Tech',
    buildPrompt: () =>
      `Showcase the exact product from the reference image elevated on a sculpted raw-stone and brushed-aluminum retail island inside an ultra-trendy Seoul concept flagship store with dramatic soft linear architectural light tubes and clean concrete gallery walls, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_ginza_glass_flagship',
    number: 934,
    name: 'Tokyo Ginza Glass Tower Display',
    descMy: 'တိုကျို Ginza ဇိမ်ခံမှန်တိုက် Flagship စင်မြင့်နှင့် ညအလင်းတန်းများ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'gadget', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Luxury J-Beauty၊ Precision Watch/Camera၊ Flagship Tech နှင့် Premium Gift များ',
    bestForLabelEn: 'Luxury J-Beauty, Watches, Cameras & Ginza Flagship Launches',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a luminous frosted-glass architectural display plinth inside a soaring Tokyo Ginza luxury flagship showroom with warm gleaming city avenues glowing softly outside the geometric glass facade at dusk, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_fifth_avenue_window',
    number: 935,
    name: 'Fifth Avenue Flagship Showcase',
    descMy: 'နယူးယောက် Fifth Avenue ဇိမ်ခံဆိုင်ကြီး၏ Spotlight ပြတင်း Display',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Luxury Fashion/Bag၊ Holiday Perfume၊ Gift Box နှင့် Global Flagship Launch များ',
    bestForLabelEn: 'Luxury Fashion, Holiday Perfumes, Gift Sets & Flagship Windows',
    buildPrompt: () =>
      `Showcase the exact product from the reference image staged dramatically inside a glamorous Fifth Avenue department-store window showcase framed by brushed-gold art-deco moldings, warm theatrical spotlights, and soft evening city bokeh, preserving its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'arch_minimal_apothecary_wall',
    number: 936,
    name: 'Architectural Apothecary Boutique',
    descMy: 'သစ်သားနှင့် ကျောက်သားစင်တန်းများဖြင့် ခမ်းနားသော Apothecary ဆိုင်ခန်း',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Botanical Skincare၊ Essential Oil/Candle၊ Herbal Supplement နှင့် Hand Wash များ',
    bestForLabelEn: 'Botanical Skincare, Candles, Apothecary Oils & Herbal Wellness',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a sculptural monolithic dark-basalt basin counter inside a serene architectural apothecary boutique lined with warmly backlit cedar shelves and amber-glass calm, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_airport_luxury_dutyfree',
    number: 937,
    name: 'Global Luxury Duty-Free Rotunda',
    descMy: 'နိုင်ငံတကာလေဆိပ် ဇိမ်ခံ Duty-Free စင်မြင့်နှင့် တောက်ပသောအလင်း',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Travel Exclusive Skincare၊ Perfume၊ Sunglasses/Watch နှင့် Global Gift Set များ',
    bestForLabelEn: 'Travel Exclusives, Duty-Free Perfumes, Skincare & Luxury Tech',
    buildPrompt: () =>
      `Showcase the exact product from the reference image spotlighted on a gleaming backlit white-marble circular display island inside a glittering international luxury airport boutique atrium with sweeping architectural skylights overhead, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_art_deco_brass_salon',
    number: 938,
    name: 'Art-Deco Emerald & Brass Salon',
    descMy: 'Art-Deco အစိမ်းရင့်စကျင်ကျောက်နှင့် ကြေးဝါလိုင်းများ ဇိမ်ခံခန်းမ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Vintage-Luxury Perfume၊ Lipstick/Makeup၊ Jewelry နှင့် Barware/Home များ',
    bestForLabelEn: 'Art-Deco Perfumes, Glam Lipsticks, Jewelry & Luxury Homeware',
    buildPrompt: () =>
      `Present the exact product from the reference image on a fluted dark-emerald marble pedestal accented with gleaming geometric Art-Deco brushed-brass arches and warm frosted-globe chandelier light, gliding smoothly forward while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_soho_castiron_showroom',
    number: 939,
    name: 'Cast-Iron Loft Gallery Showroom',
    descMy: 'နယူးယောက် Cast-Iron Loft ပြခန်း မှန်ပြတင်းကြီးများနှင့် နေရောင်ခြည်',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'home', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'Designer Fashion/Sneaker၊ Modern Furniture/Decor၊ Audio Tech နှင့် Clean Beauty များ',
    bestForLabelEn: 'Designer Fashion, Modern Decor, Audio Tech & Clean Beauty',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a raw travertine display block inside a sunlit SoHo cast-iron loft showroom featuring soaring whitewashed brick walls, tall industrial arched windows, and warm afternoon sunbeams, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_kyoto_machiya_boutique',
    number: 940,
    name: 'Kyoto Wooden Machiya Boutique',
    descMy: 'ကျိုတိုရှေးဟောင်း သစ်သား Machiya ဆိုင်ခန်းနှင့် ကျောက်ဥယျာဉ်အလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Japanese Skincare၊ Matcha/Tea၊ Ceramic Homeware နှင့် Artisan Craft များ',
    bestForLabelEn: 'Japanese Skincare, Ceremonial Matcha, Ceramics & Artisan Crafts',
    buildPrompt: () =>
      `Present the exact product from the reference image atop a hand-planed dark hinoki wood counter inside a restored Kyoto machiya heritage boutique framing a tranquil sunlit moss courtyard garden through open shoji screens, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },

  // 941–950: Grand Transit, Maritime & Monumental Architectural Icons
  {
    id: 'arch_grand_central_sunbeams',
    number: 941,
    name: 'Grand Beaux-Arts Station Sunbeams',
    descMy: 'ရှေးဟောင်းဘူတာရုံကြီး၏ မှန်ပြတင်းမှ နေရောင်ခြည်တန်းကြီးများ ကျဆင်းမှု',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'Travel Luggage/Bag၊ Classic Watch၊ Perfume နှင့် Cinematic Brand Story များ',
    bestForLabelEn: 'Travel Goods, Classic Watches, Perfume & Cinematic Brand Stories',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a warm marble concourse balustrade inside a majestic Beaux-Arts railway terminal as dramatic volumetric morning sunbeams stream down through towering arched cathedral windows, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_venice_canal_stone_pier',
    number: 942,
    name: 'Venice Grand Canal Stone Pier',
    descMy: 'ဗင်းနစ်ရေလက်ကြား ကျောက်တံတားနှင့် ရှေးဟောင်းနန်းတော်ရေပြင်အလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Italian Perfume၊ Silk Scarf/Eyewear၊ Luxury Skincare နှင့် Gourmet Gift များ',
    bestForLabelEn: 'Italian Perfumes, Eyewear, Luxury Skincare & Gourmet Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image on a weathered Istrian-stone canal-side bollard overlooking shimmering emerald Venetian waters, classic terracotta palazzos, and softly gliding gondolas in golden late-afternoon sunlight, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_orient_express_carriage',
    number: 943,
    name: 'Luxury Heritage Train Salon',
    descMy: 'ဇိမ်ခံရှေးဟောင်းမီးရထားတွဲ သစ်သားပြောင်နှင့် ကြေးမီးအိမ် ခရီးသွားအလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Luxury Perfume/Watch၊ Leather Goods၊ Specialty Tea/Coffee နှင့် Heritage Gift များ',
    bestForLabelEn: 'Luxury Perfume, Leather Goods, Fine Tea & Heritage Travel Ads',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a crisp white-linen table beside a glowing brass Art-Deco table lamp inside an opulent marquetry-wood luxury sleeper train carriage as golden European countryside glides smoothly past the window, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_monaco_superyacht_deck',
    number: 944,
    name: 'Monaco Superyacht Teak Stern',
    descMy: 'မိုနာကို ဇိမ်ခံရွက်လှေကြီး၏ ကျွန်းသားကုန်းပတ်နှင့် ပင်လယ်ပြာအလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Luxury Watch/Sunglasses၊ Marine Perfume/Sunscreen၊ Resort Wear နှင့် VIP Tech များ',
    bestForLabelEn: 'Luxury Watches, Sunglasses, Resort Perfume & VIP Lifestyle Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a gleaming varnished teak stern table aboard a gleaming white superyacht moored in Monaco harbor with sparkling Riviera blue waters and sunlit hillside architecture behind it, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_futuristic_airport_terminal',
    number: 945,
    name: 'Futuristic Glass Airport Concourse',
    descMy: 'ခေတ်မီမှန်အမိုးခုံး လေဆိပ်ခန်းမကြီးနှင့် နိုင်ငံတကာခရီးသွားဗိသုကာ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Noise-Canceling Headphone၊ Travel Tech၊ Luggage/Bag နှင့် Flight Skincare များ',
    bestForLabelEn: 'Travel Tech, Headphones, Carry-On Bags & In-Flight Skincare',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a sleek polished-stone lounge ledge inside a breathtaking futuristic glass-and-steel international airport terminal flooded with crisp golden runway sunrise light, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'arch_brooklyn_bridge_sunset',
    number: 946,
    name: 'Gothic Stone Bridge Golden Dusk',
    descMy: 'နယူးယောက် ကျောက်သားကြိုးတံတားကြီးနှင့် နေဝင်ချိန် ရွှေရောင်မြို့ပြအလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Urban Sneaker/Streetwear၊ Camera/Headphone၊ Men Perfume နှင့် City Lifestyle များ',
    bestForLabelEn: 'Urban Footwear, Streetwear, Audio Tech & City Fragrances',
    buildPrompt: () =>
      `Present the exact product from the reference image positioned on a textured timber-and-steel promenade rail framing soaring Gothic granite suspension-bridge towers and dramatic steel cables glowing against a vibrant amber New York sunset skyline, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_vienna_opera_balcony',
    number: 947,
    name: 'Grand Opera House Royal Box',
    descMy: 'ဥရောပ အော်ပရာပြဇာတ်ရုံကြီး၏ ရွှေရောင်ကတ္တီပါ အထူးတန်းဗိသုကာအလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Evening Perfume၊ Fine Jewelry၊ Luxury Makeup နှင့် Gala Collection များ',
    bestForLabelEn: 'Evening Perfumes, Fine Jewelry, Glam Cosmetics & Gala Drops',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a crimson-velvet trimmed royal box ledge overlooking a dazzling gilded European grand opera house glowing with tiered warm golden balcony lights and crystal chandeliers, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_alpine_panoramic_train',
    number: 948,
    name: 'Swiss Alpine Panoramic Glass Train',
    descMy: 'ဆွစ်ဇာလန် နှင်းတောင်တန်းဖြတ် မှန်အမိုးရထားနှင့် ရှုခင်းသာဗိသုကာ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'gadget', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Winter Hydrating Skincare၊ Swiss Watch/Tech၊ Hot Cocoa/Coffee နှင့် Travel Gear များ',
    bestForLabelEn: 'Winter Skincare, Precision Watches, Hot Drinks & Alpine Travel',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a clean brushed-wood window table inside a sleek Swiss panoramic glass-roofed mountain train gliding past majestic snow-dusted alpine peaks and arched stone viaducts under crisp blue skies, keeping its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'arch_skyline_helipad_twilight',
    number: 949,
    name: 'Skyscraper Helipad Twilight Edge',
    descMy: 'မိုးမျှော်တိုက်ခေါင်မိုး Helipad နှင့် ညနေခင်း ၃၆၀° မြို့ပြမီးရောင်စုံ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Flagship Smartphone/Drone၊ Luxury Watch၊ Bold Men Perfume နှင့် Action Launch များ',
    bestForLabelEn: 'Flagship Tech, Drones, Luxury Watches & High-Altitude Launches',
    buildPrompt: () =>
      `Showcase the exact product from the reference image standing boldly on an illuminated concrete skyscraper rooftop helipad glowing with subtle perimeter amber lights overlooking a breathtaking 360-degree twilight metropolis skyline, orbiting smoothly while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'arch_petra_sandstone_canyon',
    number: 950,
    name: 'Rose-Red Carved Canyon Treasury',
    descMy: 'နှင်းဆီနီရောင် ကျောက်တောင်ထွင်း ရှေးဟောင်းဗိသုကာနှင့် ဖယောင်းတိုင်အလှ',
    styleCategory: 'architecture_landmarks',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Exotic Oud/Amber Perfume၊ Clay/Mineral Skincare၊ Gold Jewelry နှင့် Epic Campaign များ',
    bestForLabelEn: 'Exotic Perfumes, Mineral Skincare, Gold Jewelry & Epic Campaigns',
    buildPrompt: () =>
      `Present the exact product from the reference image on a hand-carved rose-red sandstone rock ledge at the mouth of a towering ancient canyon revealing a breathtaking carved classical stone temple facade glowing warmly in golden desert sunbeams, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
];
