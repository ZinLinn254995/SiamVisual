import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type RetroTopupPromptStyleId =
  | 'retro_kodachrome_60s_gold'
  | 'retro_cinestill_800t_halation'
  | 'retro_16mm_indie_festival'
  | 'retro_vhs_tracking_pastel'
  | 'retro_sepia_silent_cinema'
  | 'retro_medium_format_slide'
  | 'retro_darkroom_ruby_glow'
  | 'retro_film_projector_beam'
  | 'retro_contact_sheet_frames'
  | 'retro_technicolor_50s_pop'
  | 'retro_hongkong_90s_mood'
  | 'retro_french_new_wave_cafe'
  | 'retro_italian_la_dolce_vita'
  | 'retro_showa_tokyo_kissaten'
  | 'retro_seoul_90s_film_drama'
  | 'retro_british_heritage_study'
  | 'retro_miami_80s_pastel_vice'
  | 'retro_california_70s_roadtrip'
  | 'retro_european_orient_express'
  | 'retro_bangkok_vintage_shophouse'
  | 'retro_50s_chrome_diner'
  | 'retro_60s_mod_space_age'
  | 'retro_70s_disco_mirrorball'
  | 'retro_70s_warm_velvet_den'
  | 'retro_80s_cassette_boombox'
  | 'retro_80s_mall_atrium_fountain'
  | 'retro_90s_magazine_gloss'
  | 'retro_90s_clear_tech_pop'
  | 'retro_2000s_digicam_flash'
  | 'retro_grand_velvet_theatre'
  | 'retro_spaghetti_western_dust'
  | 'retro_spy_thriller_spotlight'
  | 'retro_vintage_pharmacy_glass'
  | 'retro_antique_brass_typewriter'
  | 'retro_classic_convertible_chrome'
  | 'retro_jazz_club_blue_smoke'
  | 'retro_golden_age_marquee_finale';

export interface RetroTopupReadyMadePromptStyle {
  id: RetroTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'retro_cinema';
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
  'fashion_apparel',
  'fragrance_jewelry',
  'skincare_beauty',
  'beverage_food',
  'electronics_gadget',
  'home_kitchen',
  'wellness_supplement',
  'pet_care',
  'general',
];

export const RETRO_TOPUP_READY_MADE_PROMPT_STYLES: RetroTopupReadyMadePromptStyle[] = [
  // 644-653: Iconic Film Stocks, Analog Formats & Darkroom Craft
  {
    id: 'retro_kodachrome_60s_gold',
    number: 644,
    name: 'Kodachrome 60s Sun Gold',
    descMy: '၆၀ ခုနှစ်များ Kodachrome ဖလင်အရောင် နွေးထွေးကြည်လင်သော နေရောင်ခြည်ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'beverage_food', 'skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'မျက်မှန်/ဖက်ရှင်၊ Sunscreen၊ Summer Drink နှင့် Nostalgic Lifestyle',
    bestForLabelEn: 'Eyewear, Fashion, Sunscreen, Drinks & 60s Nostalgia',
    buildPrompt: () =>
      `Capture a rich warm 1960s Kodachrome slide-film commercial of the exact product from the reference image resting on sun-baked travertine with vibrant nostalgic summer colors and fine organic film grain, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_cinestill_800t_halation',
    number: 645,
    name: 'CineStill 800T Night Halation',
    descMy: 'ညမီးရောင်ဘေး အနီရောင် Halation ဖလင်အလင်းလေးများ ဝန်းရံနေသော ညရုပ်ရှင်ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Night Streetwear၊ Audio/Camera Tech၊ Men Perfume နှင့် Midnight Drink',
    bestForLabelEn: 'Streetwear, Audio/Camera Tech, Night Perfume & Midnight Ads',
    buildPrompt: () =>
      `Shoot on moody tungsten-balanced 800T night cinema film featuring the exact product in the reference image on a sleek wet cafe counter surrounded by dreamy teal streetlights and soft red-amber film halation halos, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_16mm_indie_festival',
    number: 646,
    name: '16mm Indie Festival Reel',
    descMy: '16mm Indie ရုပ်ရှင်ပွဲတော်စတိုင် သဘာဝကျကျ အလင်းနှင့် ဖလင် Texture ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'home', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'Indie Skincare၊ Artisan Coffee၊ ဖက်ရှင်နှင့် Authentic Brand Film',
    bestForLabelEn: 'Indie Skincare, Coffee, Fashion & Authentic Film Brands',
    buildPrompt: () =>
      `Present the exact product from the reference image bathed in honest dappled afternoon window light on a linen-draped table with tactile 16mm art-house cinema texture and gentle poetic camera drift, keeping the exact product design, colors, and logos sharp and completely unchanged.`,
  },
  {
    id: 'retro_vhs_tracking_pastel',
    number: 647,
    name: '80s VHS Soft Glow Tape',
    descMy: '၈၀ ခုနှစ်များ VHS ဗီဒီယိုတိပ်ခွေ နွေးထွေးသော Nostalgic Glow ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Retro ဖိနပ်/ဖက်ရှင်၊ Headphone/Speaker၊ Snack နှင့် Nostalgia Drop',
    bestForLabelEn: 'Retro Sneakers, Headphones, Snacks & 80s Nostalgia Drops',
    buildPrompt: () =>
      `Create a charming 1980s vintage broadcast commercial look featuring the exact product from the reference image on a glossy pastel studio pedestal with dreamy analog VHS highlight bloom and smooth zoom-in, keeping the exact product crisp, legible, and completely unchanged in design, colors, and logos.`,
  },
  {
    id: 'retro_sepia_silent_cinema',
    number: 648,
    name: 'Golden Sepia Silent Film',
    descMy: 'ရှေးဟောင်းရွှေညိုရောင် Sepia ဂန္ထဝင်ရုပ်ရှင်အလင်းဖြင့် Heritage ဆန်စွာ ပြသခြင်း',
    styleCategory: 'retro_cinema',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'home_kitchen', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Heritage ရေမွှေး၊ လက်ဖက်ခြောက်/ကော်ဖီ၊ နာရီနှင့် Classic Gift Box',
    bestForLabelEn: 'Heritage Perfume, Tea/Coffee, Watches & Classic Keepsakes',
    buildPrompt: () =>
      `Display the exact product in the reference image on an antique mahogany table illuminated by warm flickering golden-sepia vintage cinema spotlighting and soft vignette shadows while keeping the product's true original colors, design, and logos clearly preserved and unchanged.`,
  },
  {
    id: 'retro_medium_format_slide',
    number: 649,
    name: 'Medium-Format Slide Frame',
    descMy: 'Hasselblad ဖလင်ကင်မရာကြီးလို အရောင်နက်ရှိုင်းပြတ်သားသော Analog Portrait ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Product အမျိုးအစားအားလုံး (Rich Medium-Format Film Commercial)',
    bestForLabelEn: 'All Products — Rich Medium-Format Analog Studio Look',
    buildPrompt: ({ atmosphereCue }) =>
      `Capture a tactile medium-format analog film commercial of the exact product from the reference image inside a ${atmosphereCue} with velvety tonal transitions, shallow optical depth, and gentle slow dolly movement, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_darkroom_ruby_glow',
    number: 650,
    name: 'Analog Darkroom Red Glow',
    descMy: 'ဓာတ်ပုံဆေးခန်း အနီရောင် Safelight အလင်းတန်းဖြင့် အနုပညာဆန်စွာ ပြသခြင်း',
    styleCategory: 'retro_cinema',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Camera/Audio Gadget၊ Bold ရေမွှေး၊ Streetwear နှင့် Moody Editorial',
    bestForLabelEn: 'Camera/Audio Tech, Bold Perfume, Streetwear & Moody Shoots',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a dark steel photography-darkroom bench rim-lit by a warm crimson safelight glow and clean neutral key light so the product stays vividly true to its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_film_projector_beam',
    number: 651,
    name: 'Dust-Lit Projector Beam',
    descMy: 'ရုပ်ရှင်ပရိုဂျက်တာအလင်းတန်းနှင့် ဖုန်မှုန်လေးများ ဝဲပျံနေသော Cinema Magic ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hero Launch၊ ရေမွှေး၊ နာရီ၊ Gadget နှင့် Dramatic Cinema Reveal',
    bestForLabelEn: 'All Products — Nostalgic Film-Projector Light Beam Reveal',
    buildPrompt: () =>
      `Illuminate the exact product in the reference image standing on a velvet stage inside a darkened vintage screening room as a warm flickering cinema projector light beam cuts through floating golden dust motes, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_contact_sheet_frames',
    number: 652,
    name: 'Vintage Film Contact Sheet',
    descMy: '35mm ဖလင်ကွက်တန်းလေးများပေါ် နေရောင်ခြည်ကျနေသော Photographer Studio ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'ဖက်ရှင်၊ မျက်မှန်၊ Camera/Tech Gadget နှင့် Editorial Beauty',
    bestForLabelEn: 'Fashion, Eyewear, Tech Gadgets & Editorial Beauty',
    buildPrompt: () =>
      `Present the exact product from the reference image atop an illuminated glass photographer's light-table scattered neatly with softly blurred 35mm vintage film negatives and warm tungsten loupe reflections, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'retro_technicolor_50s_pop',
    number: 653,
    name: '1950s Technicolor Studio',
    descMy: '၁၉၅၀ ပြည့်နှစ် Technicolor ရုပ်ရှင်လို စိုပြည်တောက်ပသော Vintage Color ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Classic Lipstick/Makeup၊ Retro Homeware၊ အဖျော်ယမကာနှင့် Colorful Brand',
    bestForLabelEn: 'Classic Makeup, Retro Kitchen, Drinks & Vibrant Heritage',
    buildPrompt: () =>
      `Film a lush 1950s Hollywood Technicolor studio commercial featuring the exact product from the reference image on a glossy turquoise-and-cream mid-century pedestal under rich golden three-point studio lamps, keeping the exact product design, colors, and logos completely unchanged.`,
  },

  // 654-663: World Cinema Aesthetics
  {
    id: 'retro_hongkong_90s_mood',
    number: 654,
    name: '90s Hong Kong Neon Romance',
    descMy: '၉၀ ခုနှစ် ဟောင်ကောင်ရုပ်ရှင် စိမ်းဝါနီ မီးရောင်နှင့် Romantic ညမြင်ကွင်း',
    styleCategory: 'retro_cinema',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Evening ရေမွှေး၊ ဖက်ရှင်၊ လက်ဖက်ရည်/အဖျော်နှင့် Moody Asian Cinema',
    bestForLabelEn: 'Evening Perfume, Fashion, Drinks & Moody Asian Cinema',
    buildPrompt: () =>
      `Capture a poetic 1990s Hong Kong arthouse cinema shot of the exact product from the reference image resting on a rain-kissed glass diner ledge bathed in emerald fluorescent and warm amber-red neon bokeh with dreamy step-printed motion trails, keeping its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'retro_french_new_wave_cafe',
    number: 655,
    name: '60s French New Wave Bistro',
    descMy: '၆၀ ခုနှစ် ပြင်သစ်ရုပ်ရှင် ပါရီလမ်းဘေးကော်ဖီဆိုင်လေးထဲ သဘာဝကျကျ ပြသခြင်း',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'မျက်မှန်၊ ရေမွှေး၊ ကော်ဖီ၊ Lipstick နှင့် Parisian Chic Lifestyle',
    bestForLabelEn: 'Eyewear, Perfume, Coffee, Lipstick & Parisian Chic Goods',
    buildPrompt: () =>
      `Present the exact product in the reference image on a small round marble-and-brass Parisian sidewalk bistro table bathed in dappled afternoon boulevard sunlight with classic 1960s French New Wave film warmth, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_italian_la_dolce_vita',
    number: 656,
    name: 'Italian Riviera 60s Cinema',
    descMy: '၆၀ ခုနှစ် အီတလီပင်လယ်ကမ်းခြေ ရုပ်ရှင်ဆန်သော နွေရာသီနေရောင်ခြည်ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'wellness', 'home'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'မျက်မှန်၊ Sunscreen၊ Citrus ရေမွှေး၊ Resort ဖက်ရှင်နှင့် Summer Brand',
    bestForLabelEn: 'Eyewear, Sunscreen, Citrus Perfume & Vintage Riviera Style',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a sunlit striped-umbrella Amalfi coast stone balcony overlooking sparkling vintage-blue Mediterranean water bathed in nostalgic 1960s Italian cinema golden sunlight, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_showa_tokyo_kissaten',
    number: 657,
    name: 'Showa Tokyo Coffee House',
    descMy: 'ဂျပန် Showa ခေတ် ရှေးဟောင်းကော်ဖီဆိုင်လေး၏ နွေးထွေးသော သစ်သားနှင့် မီးအိမ်အလင်းပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['home', 'wellness', 'beauty', 'gadget'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ Tumbler၊ J-Beauty နှင့် Cozy Retro Gadget',
    bestForLabelEn: 'Coffee/Tea, Tableware, J-Beauty & Cozy Vintage Tech',
    buildPrompt: () =>
      `Display the exact product from the reference image on a gleaming lacquered dark-wood counter inside a cozy Showa-era Tokyo kissaten coffeehouse illuminated by warm amber stained-glass pendant lamps and soft afternoon window rays, keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_seoul_90s_film_drama',
    number: 658,
    name: '90s Seoul Autumn Film Mood',
    descMy: '၉၀ ခုနှစ် ကိုရီးယားရုပ်ရှင် ဆောင်းဦးနေရောင်နှင့် ကြည်နူးဖွယ် Nostalgia ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'K-Beauty/Skincare၊ ဖက်ရှင်၊ Cozy Cafe Item နှင့် Romantic Gift',
    bestForLabelEn: 'K-Beauty, Autumn Fashion, Cozy Drinks & Romantic Gifts',
    buildPrompt: () =>
      `Present the exact product in the reference image on a warm wooden window bench inside a sunlit 1990s Seoul film-drama loft as golden ginkgo leaves drift gently outside the sheer-curtained glass window, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'retro_british_heritage_study',
    number: 659,
    name: 'Vintage London Heritage Club',
    descMy: 'ရှေးဟောင်းလန်ဒန် စာကြည့်ခန်း သားရေနှင့် မီးအိမ်စိမ်း နွေးထွေးခမ်းနားသောပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'Men Perfume/Grooming၊ နာရီ၊ သားရေအိတ်၊ ကော်ဖီနှင့် Heritage Gift',
    bestForLabelEn: 'Men Grooming, Watches, Leather Goods & Heritage Gifts',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a dark tufted-leather and oak library table bathed in the warm emerald-and-brass glow of a classic vintage banker's lamp inside an English heritage study, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_miami_80s_pastel_vice',
    number: 660,
    name: '80s Miami Pastel Sunset',
    descMy: '၈၀ ခုနှစ် မိုင်ယာမီ အုန်းပင်အရိပ်နှင့် ပန်းရောင်စိမ်းပြာ နေဝင်ဆည်းဆာ Retro ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'wellness', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'beverage_food', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'မျက်မှန်၊ Summer ဖက်ရှင်၊ အအေးဖျော်ရည်နှင့် Retro Lifestyle Brand',
    bestForLabelEn: 'Sunglasses, Summer Fashion, Cold Drinks & 80s Retro Vibes',
    buildPrompt: () =>
      `Present the exact product from the reference image on a pastel coral Art Deco poolside ledge silhouetted against swaying palm trees and a glowing 1980s flamingo-pink and turquoise sunset sky on warm 35mm film, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_california_70s_roadtrip',
    number: 661,
    name: '70s California Coast Film',
    descMy: '၇၀ ခုနှစ် ကယ်လီဖိုးနီးယားကမ်းခြေ ခရီးသွားရုပ်ရှင် နွေးထွေးသော Golden Film ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'wellness', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Sunscreen၊ မျက်မှန်/ဦးထုပ်၊ Casual ဖက်ရှင်နှင့် Outdoor Lifestyle',
    bestForLabelEn: 'Sunscreen, Eyewear, Casual Fashion & Coastal Roadtrip Ads',
    buildPrompt: () =>
      `Capture a sun-kissed 1970s Pacific Coast cinema commercial of the exact product in the reference image perched on a sunlit vintage wooden boardwalk overlooking hazy golden ocean surf with warm analog sun flare, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_european_orient_express',
    number: 662,
    name: 'Grand Vintage Train Cabin',
    descMy: 'ရှေးဟောင်းဥရောပဇိမ်ခံမီးရထားတွဲ ပြတင်းပေါက်ဘေး နေရောင်ခြည်ဖြင့် ခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Travel Skincare၊ ရေမွှေး၊ နာရီ၊ လက်ဖက်ရည်နှင့် Vintage Luxury',
    bestForLabelEn: 'Travel Skincare, Perfume, Watches, Tea & Classic Luxury',
    buildPrompt: () =>
      `Display the exact product from the reference image on a polished inlaid-wood dining table beneath a glowing Art Deco brass sconce inside a vintage luxury express train compartment as sunlit alpine scenery glides gently past the window, keeping its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'retro_bangkok_vintage_shophouse',
    number: 663,
    name: 'Vintage Asian Heritage Tea Room',
    descMy: 'ရှေးဟောင်းအာရှလက်ဖက်ရည်ခန်း သစ်သားပြတင်းတံခါးနှင့် နံနက်ခင်းနေခြည်ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['home', 'wellness', 'beauty', 'fashion'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'လက်ဖက်ရည်/ကော်ဖီ၊ Herbal Skincare၊ Traditional Snack နှင့် Local Heritage',
    bestForLabelEn: 'Tea/Coffee, Herbal Beauty, Artisanal Food & Heritage Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image on a classic patterned heritage tile table beside sunlit vintage wooden louvered shutters inside a warm Southeast Asian old-town tea salon with gentle drifting sunbeams, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 664-672: Decade Pop Culture (50s Diner, 60s Mod, 70s Disco, 80s Synth, 90s/00s)
  {
    id: 'retro_50s_chrome_diner',
    number: 664,
    name: '1950s Chrome Diner Booth',
    descMy: '၁၉၅၀ ခုနှစ် Chrome စားသောက်ဆိုင် ချယ်ရီနီနှင့် မီးနီယွန် ပျော်ရွှင်ဖွယ် Retro ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['wellness', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'အအေး/Milkshake၊ Snack၊ နှုတ်ခမ်းနီ/Makeup နှင့် Retro Kitchen Item',
    bestForLabelEn: 'Drinks, Snacks, Cherry-Red Makeup & Retro Kitchen Goods',
    buildPrompt: () =>
      `Showcase the exact product in the reference image on a gleaming speckled Formica and chrome 1950s American diner counter framed by softly blurred cherry-red vinyl booths and warm pastel neon window signage, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_60s_mod_space_age',
    number: 665,
    name: '60s Space-Age Mod Studio',
    descMy: '၆၀ ခုနှစ် Mod ခေတ် ခုံးဝိုင်းအဖြူရောင်နှင့် လိမ္မော်ရောင် Space-Age ဒီဇိုင်းပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Retro Speaker/Gadget၊ မျက်မှန်၊ Modern Homeware နှင့် Mod Fashion',
    bestForLabelEn: 'Retro Audio, Eyewear, Mod Homeware & Space-Age Design',
    buildPrompt: () =>
      `Frame the exact product from the reference image inside a playful 1960s space-age mod lounge featuring glossy white tulip pedestals, warm tangerine circular wall cutouts, and crisp retro studio spotlights, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_70s_disco_mirrorball',
    number: 666,
    name: '70s Disco Mirrorball Sparkle',
    descMy: '၇၀ ခုနှစ် Disco မှန်ဘောလုံးအလင်းစက်များ တလက်လက်လှည့်ပတ်နေသော Party Retro ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Glitter Makeup/Lip Gloss၊ Party ဖက်ရှင်၊ Speaker နှင့် Celebration Drop',
    bestForLabelEn: 'Shimmer Makeup, Party Fashion, Speakers & Festive Drops',
    buildPrompt: () =>
      `Illuminate the exact product from the reference image on a glossy mirrored studio pedestal as spinning 1970s disco mirrorball light flecks dance warmly across deep velvet curtains in dreamy golden slow motion, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_70s_warm_velvet_den',
    number: 667,
    name: '70s Warm Amber Lounge',
    descMy: '၇၀ ခုနှစ် ဝါညိုရောင် Amber နှင့် သစ်သားနံရံ နွေးထွေးသော Groovy Lounge ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['home', 'fashion', 'beauty', 'gadget'],
    bestForProfiles: ['home_kitchen', 'fragrance_jewelry', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'ဖယောင်းတိုင်/Diffuser၊ Warm ရေမွှေး၊ Speaker နှင့် Cozy Home Decor',
    bestForLabelEn: 'Candles, Warm Perfume, Audio & 70s Mid-Century Decor',
    buildPrompt: () =>
      `Present the exact product in the reference image on a travertine coffee table inside a cozy 1970s sunken living lounge bathed in warm mustard-amber globe-lamp light and rich teak wood paneling, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_80s_cassette_boombox',
    number: 668,
    name: '80s Cassette Neon Desk',
    descMy: '၈၀ ခုနှစ် ကက်ဆက်ခွေနှင့် Neon မီးရောင်စုံ Retro Music Desk ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Headphone/Earbuds၊ Bluetooth Speaker၊ Streetwear နှင့် Trendy Drink',
    bestForLabelEn: 'Headphones, Speakers, Streetwear & 80s Music Vibes',
    buildPrompt: () =>
      `Display the exact product from the reference image cleanly at front center on a sleek dark desk accented by softly blurred retro 1980s cassette tapes and glowing electric-teal and magenta ambient desk light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_80s_mall_atrium_fountain',
    number: 669,
    name: '80s Pastel Atrium Glow',
    descMy: '၈၀ ခုနှစ် ဖန်အမိုးခုံးနှင့် Pastel မီးရောင်စုံ Vapor-Mall Nostalgic ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'Pastel ဖက်ရှင်၊ Beauty၊ မျက်မှန်နှင့် Nostalgic Aesthetic Brand',
    bestForLabelEn: 'Pastel Fashion, Beauty, Eyewear & 80s Aesthetic Brands',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a gleaming peach-marble tiled atrium ledge surrounded by soft retro 1980s glass-skylight glow, indoor palms, and gentle pastel pink-and-aqua reflections, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_90s_magazine_gloss',
    number: 670,
    name: '90s Supermodel Editorial Gloss',
    descMy: '၉၀ ခုနှစ် ဖက်ရှင်မဂ္ဂဇင်းကြော်ငြာလို ပြတ်သားတောက်ပသော Studio Flash ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'electronics_gadget'],
    bestForLabelMy: 'Makeup/Skincare၊ ဖက်ရှင်အိတ်/မျက်မှန်၊ ရေမွှေးနှင့် Iconic Glossy Ad',
    bestForLabelEn: 'Makeup, Fashion Accessories, Perfume & 90s Glossy Ads',
    buildPrompt: () =>
      `Capture a crisp 1990s high-gloss fashion-magazine studio commercial of the exact product in the reference image on a seamless cool-gray cyclorama with punchy direct editorial flash sheen and soft analog film texture, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_90s_clear_tech_pop',
    number: 671,
    name: '90s Translucent Tech Vibe',
    descMy: '၉၀ ခုနှစ် ကြည်လင်ရောင်စုံ Translucent Acrylic နှင့် Playful Retro Tech ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Phone Case/Earbuds၊ Cute Tech၊ Trendy Beauty နှင့် Y2K Youth Brand',
    bestForLabelEn: 'Phone Cases, Earbuds, Cute Tech & Late-90s Pop Brands',
    buildPrompt: () =>
      `Present the exact product from the reference image displayed on glossy translucent atomic-purple and ice-blue clear acrylic risers reminiscent of iconic late-1990s transparent gadget design in bright playful studio light, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_2000s_digicam_flash',
    number: 672,
    name: 'Early-2000s Digicam Flash',
    descMy: '၂၀၀၀ ခုနှစ် Digicam ကင်မရာ Flash အလင်းလေးနဲ့ ခေတ်စားနေသော Y2K Candid ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Y2K ဖက်ရှင်၊ Lip Gloss/Makeup၊ Gen-Z Gadget နှင့် Viral Digicam Look',
    bestForLabelEn: 'Y2K Fashion, Lip Gloss, Gen-Z Tech & Viral Digicam Look',
    buildPrompt: () =>
      `Shoot an authentic early-2000s compact digital-camera candid commercial of the exact product from the reference image resting on a glossy vanity with crisp on-camera direct flash highlights and subtle nostalgic CCD warmth, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 673-680: Classic Cinema Genres, Theatres & Collector Nostalgia
  {
    id: 'retro_grand_velvet_theatre',
    number: 673,
    name: 'Grand Vintage Cinema Stage',
    descMy: 'ရှေးဟောင်းရုပ်ရှင်ရုံကြီး၏ အနီရောင်ကတ္တီပါစင်မြင့်နှင့် ရွှေရောင်မီးမောင်းပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hero Launch၊ Gift Set၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Grand Premiere Reveal',
    bestForLabelEn: 'All Products — Grand Classic Cinema Premiere Spotlight',
    buildPrompt: () =>
      `Present the exact product in the reference image centered on a gleaming polished dark-wood theatre stage framed by parted crimson velvet curtains and glowing gilded Art Deco footlights, with a majestic slow camera push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_spaghetti_western_dust',
    number: 674,
    name: 'Sunlit Western Cinema Horizon',
    descMy: 'ဂန္ထဝင် Western ရုပ်ရှင်လို နေဝင်ဆည်းဆာရွှေရောင်ဖုန်မှုန်နှင့် ခန့်ညားသောပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'သားရေအိတ်/ဖိနပ်၊ Woody/Tobacco Perfume၊ မျက်မှန်နှင့် Rugged Gear',
    bestForLabelEn: 'Leather Goods, Woody Perfume, Eyewear & Rugged Gear',
    buildPrompt: () =>
      `Showcase the exact product from the reference image perched heroically on a weathered sun-bleached timber rail overlooking sweeping golden desert mesas in classic anamorphic Western cinema sunset light with fine drifting dust motes, keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_spy_thriller_spotlight',
    number: 675,
    name: '60s Spy-Film Vault Beam',
    descMy: '၆၀ ခုနှစ် Spy ရုပ်ရှင်လို စူးရှသော မီးမောင်းတန်းနှင့် ခန့်ညားထည်ဝါသည့်ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'နာရီ၊ Men Perfume၊ Flagship Gadget၊ မျက်မှန်နှင့် Secret-Agent Vibe',
    bestForLabelEn: 'Watches, Men Fragrance, Sleek Gadgets & Spy-Film Prestige',
    buildPrompt: () =>
      `Reveal the exact product from the reference image resting on a brushed steel vault pedestal illuminated by a razor-sharp circular 1960s spy-thriller spotlight beam cutting through sleek cool-gray mist, with a poised cinematic push-in preserving its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'retro_vintage_pharmacy_glass',
    number: 676,
    name: '1920s Apothecary Glass Shelf',
    descMy: '၁၉၂၀ ခုနှစ် ရှေးဟောင်းဆေးစပ်ခန်း ဖန်ပုလင်းနှင့် ကြေးဝါစင်ပေါ် သန့်စင်စွာ ပြသခြင်း',
    styleCategory: 'retro_cinema',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Botanical Skincare၊ Essential Oil၊ Herbal Supplement နှင့် Apothecary Brand',
    bestForLabelEn: 'Botanical Skincare, Essential Oils, Herbal Care & Perfumery',
    buildPrompt: () =>
      `Display the exact product in the reference image on a gleaming marble-and-brass 1920s apothecary counter backed by softly blurred rows of glowing amber glass heritage bottles in warm sunlight, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'retro_antique_brass_typewriter',
    number: 677,
    name: 'Classic Author Desk Study',
    descMy: 'ရှေးဟောင်းလက်နှိပ်စက်နှင့် စာရေးစားပွဲ နွေးထွေးသော နေရောင်ခြည် Storytelling ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['home', 'fashion', 'beauty', 'wellness', 'gadget'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'fragrance_jewelry', 'electronics_gadget'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ Stationery/Desk Item၊ နာရီ၊ ဖယောင်းတိုင်နှင့် Gift',
    bestForLabelEn: 'Coffee/Tea, Desk Accessories, Watches, Candles & Gifts',
    buildPrompt: () =>
      `Present the exact product from the reference image on an antique walnut writer's desk beside a softly out-of-focus classic matte-black typewriter and warm sunlit linen curtains, with a gentle storytelling camera glide preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_classic_convertible_chrome',
    number: 678,
    name: 'Classic Vintage Car Hood',
    descMy: 'ရှေးဟောင်းပြိုင်ကား Chrome နှင့် နေဝင်ဆည်းဆာအလင်းပြန်မှု ခန့်ညားသောပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['fashion', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'electronics_gadget'],
    bestForLabelMy: 'မျက်မှန်၊ နာရီ၊ Men Perfume၊ Car Accessory နှင့် Classic Road-Trip Brand',
    bestForLabelEn: 'Eyewear, Watches, Men Perfume, Auto Gear & Vintage Luxury',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting safely atop the polished cream-and-chrome fender curve of a classic 1960s vintage roadster catching warm sunset coastal reflections in smooth analog film bokeh, keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_jazz_club_blue_smoke',
    number: 679,
    name: 'Midnight Jazz Club Spotlight',
    descMy: 'ညသန်းခေါင် Jazz ကလပ် အပြာရောင်နှင့် ရွှေရောင်မီးရောင် စွဲမက်ဖွယ် Retro ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Evening ရေမွှေး၊ Audio Speaker/Headphone၊ နာရီနှင့် Night-Out Luxury',
    bestForLabelEn: 'Evening Perfume, Audio Tech, Watches & Midnight Lounge',
    buildPrompt: () =>
      `Present the exact product in the reference image on a gleaming dark bistro table inside an intimate midnight vintage jazz lounge bathed in velvety sapphire backlighting, warm brass spotlighting, and faint drifting velvet haze, keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'retro_golden_age_marquee_finale',
    number: 680,
    name: 'Golden Age Cinema Marquee',
    descMy: 'ရွှေခေတ်ရုပ်ရှင်ရုံ မီးလုံးတန်းတလက်လက်နှင့် ခမ်းနားသော Premiere Finale ပုံစံ',
    styleCategory: 'retro_cinema',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Product အမျိုးအစားအားလုံး (Iconic Golden-Age Cinema Star Premiere)',
    bestForLabelEn: 'All Products — Iconic Golden-Age Movie Premiere Glow',
    buildPrompt: () =>
      `Elevate the exact product from the reference image on a glossy onyx premiere pedestal backed by softly blurred warm tungsten vintage movie-palace marquee bulbs twinkling in classic golden-age Hollywood bokeh, preserving the exact product design, colors, and logos completely unchanged.`,
  },
];
