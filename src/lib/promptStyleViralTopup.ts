import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type ViralTopupPromptStyleId =
  | 'fooh_helicopter_sky_drop'
  | 'fooh_hot_air_balloon_float'
  | 'fooh_bridge_monument_reveal'
  | 'fooh_crane_rooftop_install'
  | 'fooh_bus_stop_glass_burst'
  | 'fooh_stadium_jumbotron_pop'
  | 'fooh_cargo_ship_harbor_float'
  | 'fooh_mall_atrium_chandelier'
  | 'fooh_train_station_platform'
  | 'fooh_zip_up_building_wrap'
  | 'tiktok_match_cut_hand_clap'
  | 'tiktok_camera_cover_wipe'
  | 'tiktok_phone_screen_pullout'
  | 'tiktok_doorstep_parcel_magic'
  | 'tiktok_fridge_door_pov'
  | 'tiktok_car_trunk_reveal'
  | 'tiktok_bag_dump_flatlay'
  | 'tiktok_mirror_tap_switch'
  | 'tiktok_finger_snap_outfit_pop'
  | 'tiktok_whip_pan_desk_glowup'
  | 'tiktok_gachapon_capsule_pop'
  | 'tiktok_slot_machine_jackpot'
  | 'tiktok_conveyor_belt_hero'
  | 'tiktok_spotlight_curtain_drop'
  | 'tiktok_shopping_cart_zoom'
  | 'tiktok_mystery_vault_unlock'
  | 'tiktok_domino_chain_trigger'
  | 'tiktok_scratch_card_reveal'
  | 'tiktok_zip_lock_peel_hook'
  | 'tiktok_polaroid_shake_alive'
  | 'tiktok_five_star_rain_hook'
  | 'tiktok_sold_out_restock_rush'
  | 'tiktok_before_after_slider_wipe'
  | 'tiktok_magnifying_zoom_hook'
  | 'tiktok_countdown_flash_reveal'
  | 'tiktok_neon_price_tag_pop'
  | 'tiktok_floating_halo_musthave';

export interface ViralTopupReadyMadePromptStyle {
  id: ViralTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'viral_tiktok_hooks';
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
  'beverage_food',
  'electronics_gadget',
  'home_kitchen',
  'fashion_apparel',
  'wellness_supplement',
  'pet_care',
  'general',
];

export const VIRAL_TOPUP_READY_MADE_PROMPT_STYLES: ViralTopupReadyMadePromptStyle[] = [
  // 351-360: FOOH & Giant Viral City Hooks
  {
    id: 'fooh_helicopter_sky_drop',
    number: 351,
    name: 'Helicopter Sky Drop FOOH',
    descMy: 'ရဟတ်ယာဉ်ဖြင့် Product အကြီးကြီးကို မြို့လယ်ကောင်သို့ ချပေးသော Viral FOOH Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Launch Campaign နှင့် Viral FOOH Product အားလုံး',
    bestForLabelEn: 'All Products — Viral FOOH City Launch',
    buildPrompt: () =>
      `A hyper-realistic handheld viral FOOH street video where a helicopter slowly lowers a giant monumental version of the exact product from the reference image into a sunlit downtown plaza as amazed pedestrians film with phones, preserving the exact product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'fooh_hot_air_balloon_float',
    number: 352,
    name: 'Giant Balloon City Float',
    descMy: 'မိုးပျံပူဖောင်းကြီးဖြင့် Product ကို မြို့ကောင်းကင်ပေါ်တွင် လွင့်မျောပြသသော FOOH ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'beverage_food', 'general'],
    bestForLabelMy: 'အလှကုန်၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Eye-Catching Launch များ',
    bestForLabelEn: 'Beauty, Perfume, Fashion & Sky-High Viral Launches',
    buildPrompt: () =>
      `A viral street-level FOOH video capturing a giant floating version of the exact product from the reference image drifting gracefully across a blue golden-hour city skyline suspended beneath colorful balloons, keeping the exact product design, colors, and logos completely intact and unchanged.`,
  },
  {
    id: 'fooh_bridge_monument_reveal',
    number: 353,
    name: 'City Bridge Monument FOOH',
    descMy: 'မြို့ကြီးတံတားပေါ်တွင် Product အကြီးကြီး ပေါ်လာသော အံ့ဩဖွယ် FOOH Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Brand ကြီးဆန်ဆန် Viral ဖြစ်ချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Monumental Landmark FOOH',
    buildPrompt: () =>
      `A realistic smartphone-filmed FOOH viral clip showing a towering colossal display of the exact product from the reference image emerging proudly beside an iconic sunlit city suspension bridge while traffic glides below, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'fooh_crane_rooftop_install',
    number: 354,
    name: 'Rooftop Crane Install FOOH',
    descMy: 'ကရိန်းကြီးဖြင့် Product ကို မိုးမျှော်တိုက်ခေါင်မိုးပေါ် တင်နေသော Viral FOOH ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Tech Gadget၊ ဖက်ရှင်၊ Beauty နှင့် New-Drop Product များ',
    bestForLabelEn: 'Tech, Fashion, Beauty & Major Drop Campaigns',
    buildPrompt: () =>
      `A convincing candid street-view FOOH clip where a towering yellow construction crane carefully hoists a gigantic version of the exact product from the reference image onto a modern glass skyscraper rooftop against crisp daylight clouds, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'fooh_bus_stop_glass_burst',
    number: 355,
    name: 'Bus Stop Glass Pop-Out',
    descMy: 'ဘတ်စ်ကားမှတ်တိုင် ကြော်ငြာဘုတ်ထဲကနေ Product အပြင်သို့ 3D ထွက်လာသော Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: '3D Optical Pop-Out ကြိုက်သော TikTok Product အားလုံး',
    bestForLabelEn: 'All Products — 3D Street Poster Pop-Out',
    buildPrompt: () =>
      `A crisp handheld street-level FOOH video where a glowing urban bus-stop poster seamlessly transforms as the exact product from the reference image bursts smoothly out of the glass frame into real 3D street space, preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'fooh_stadium_jumbotron_pop',
    number: 356,
    name: 'Stadium Jumbotron 3D Pop',
    descMy: 'အားကစားကွင်း ဖန်သားပြင်ကြီးထဲကနေ Product 3D ပေါက်ထွက်လာသော Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'wellness_supplement', 'general'],
    bestForLabelMy: 'Energy Drink၊ ဖိနပ်၊ အားကစားပစ္စည်းနှင့် Gadget များ',
    bestForLabelEn: 'Drinks, Sneakers, Sports Gear & Tech Launches',
    buildPrompt: () =>
      `An electric stadium crowd-perspective FOOH video where a massive glowing arena jumbotron projects the exact product from the reference image leaping outward in dazzling 3D above cheering fans under stadium floodlights, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'fooh_cargo_ship_harbor_float',
    number: 357,
    name: 'Harbor Cargo Giant Float',
    descMy: 'မြစ်/ဆိပ်ကမ်းပေါ်တွင် Product အကြီးကြီး သင်္ဘောနဲ့မျောလာသော Viral FOOH ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'Hydrating Skincare၊ သောက်စရာ၊ ဖက်ရှင်နှင့် Summer Campaign',
    bestForLabelEn: 'Skincare, Drinks, Fashion & Waterfront FOOH',
    buildPrompt: () =>
      `A photorealistic waterfront FOOH video shot from a city promenade showing a sleek barge gliding across sparkling blue harbor water carrying a colossal statue-sized exact product from the reference image in crisp sunlight, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'fooh_mall_atrium_chandelier',
    number: 358,
    name: 'Mall Atrium Giant Drop',
    descMy: 'Shopping Mall အလယ်ခန်းမကြီးထဲတွင် Product အကြီးကြီး ဆင်းသက်လာသော Viral FOOH ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'အလှကုန်၊ ဖက်ရှင်၊ ရေမွှေးနှင့် Premium Shopping Mall Vibe',
    bestForLabelEn: 'Beauty, Fashion, Fragrance & Luxury Mall Drops',
    buildPrompt: () =>
      `A realistic escalator-view viral FOOH video inside a bright luxury shopping mall atrium where an enormous shimmering installation of the exact product from the reference image descends gently beneath the glass skylight as shoppers look up in awe, keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'fooh_train_station_platform',
    number: 359,
    name: 'Express Train Giant Arrival',
    descMy: 'အမြန်ရထားပေါ်တွင် Product အကြီးကြီးတင်ပြီး ဘူတာရုံထဲဝင်လာသော Viral FOOH ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Fast-Delivery Promo နှင့် Viral Arrival Hook အားလုံး',
    bestForLabelEn: 'All Products — Express Arrival FOOH Hook',
    buildPrompt: () =>
      `A handheld commuter-perspective FOOH video at a sleek sunlit urban train platform where a gleaming express train glides smoothly into view carrying an oversized hero display of the exact product from the reference image on its roof, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'fooh_zip_up_building_wrap',
    number: 360,
    name: 'Building Zipper Reveal FOOH',
    descMy: 'တိုက်အကြီးကြီးရဲ့ အဖုံးဇစ်ကို ဆွဲဖွင့်လိုက်ပြီး Product ပေါ်လာသော Viral FOOH ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'ဖက်ရှင်၊ အိတ်၊ အလှကုန်နှင့် Grand Reveal Campaign များ',
    bestForLabelEn: 'Fashion, Bags, Beauty & Grand FOOH Reveals',
    buildPrompt: () =>
      `A viral street-level FOOH illusion where a giant fabric wrap covering an entire city corner building smoothly unzips from top to bottom, revealing a colossal 3D showcase of the exact product from the reference image glowing inside, faithfully preserving its exact design, colors, and logos completely unchanged.`,
  },

  // 361-370: Scroll-Stopping Transition & POV Hooks
  {
    id: 'tiktok_match_cut_hand_clap',
    number: 361,
    name: 'Hand-Clap Snap Reveal',
    descMy: 'လက်ခုပ်တစ်ချက်တီးလိုက်တာနဲ့ Product ချက်ချင်းပေါ်လာသော Snappy TikTok Transition ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Fast-Paced TikTok Transition ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Fast Hand-Clap Transition Hook',
    buildPrompt: () =>
      `A snappy viral TikTok transition shot where hands clap briskly in center frame and on the exact impact beat the exact product from the reference image snaps magically into crisp hero focus on a bright aesthetic table, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_camera_cover_wipe',
    number: 362,
    name: 'Lens-Cover Wipe Hook',
    descMy: 'ကင်မရာမှန်ဘီလူးကို လက်နဲ့အုပ်ဖယ်လိုက်တာနဲ့ Product အလှဆုံးပေါ်လာသော TikTok Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'UGC Creator စတိုင် Quick Reveal Product အားလုံး',
    bestForLabelEn: 'All Products — Smooth Lens-Wipe Reveal',
    buildPrompt: () =>
      `A clean creator-style TikTok hook opening with a hand sweeping smoothly across the camera lens to wipe directly into a sunlit hero close-up of the exact product from the reference image styled on a modern minimalist surface, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_phone_screen_pullout',
    number: 363,
    name: 'Pull Out Of Phone Screen',
    descMy: 'ဖုန်း Screen ထဲက ပုံကို လက်နဲ့ဆွဲထုတ်လိုက်တာနဲ့ အပြင်မှာတကယ်ရလာသော Viral Magic Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok Shop Online Shopping Hook Product အားလုံး',
    bestForLabelEn: 'All Online Shopping & TikTok Shop Cart Hooks',
    buildPrompt: () =>
      `A viral TikTok shopping illusion where a hand reaches right into a glowing smartphone screen showing an online store and magically pulls the real 3D exact product from the reference image straight out into crisp bright daylight, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_doorstep_parcel_magic',
    number: 364,
    name: 'Doorstep Parcel Burst',
    descMy: 'အိမ်ရှေ့ရောက်လာတဲ့ ပါဆယ်ဘူးလေး အလိုလိုပွင့်ထွက်ပြီး Product ပေါ်လာသော Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Online Delivery နှင့် Unboxing Viral Product အားလုံး',
    bestForLabelEn: 'All E-Commerce Delivery & Unboxing Hooks',
    buildPrompt: () =>
      `A bright viral doorstep POV hook where a freshly delivered parcel box sits in warm morning sunlight, pops open smoothly on its own with crisp kinetic energy, and elevates the exact product from the reference image cleanly upward, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_fridge_door_pov',
    number: 365,
    name: 'Fridge Door Open POV',
    descMy: 'ရေခဲသေတ္တာတံခါးဖွင့်လိုက်ချိန် အတွင်းထဲကနေ Product ကို မြင်ရသော POV Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['wellness', 'beauty', 'home', 'pet'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'အအေး/သောက်စရာ၊ Skincare၊ မုန့်နှင့် မီးဖိုချောင်ပစ္စည်းများ',
    bestForLabelEn: 'Drinks, Cooling Skincare, Snacks & Kitchen Items',
    buildPrompt: () =>
      `A crisp viral inside-the-fridge POV shot where the door swings open toward the camera revealing cool clean lighting and an excited hand reaching straight for the exact product from the reference image front and center on the shelf, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_car_trunk_reveal',
    number: 366,
    name: 'Car Trunk Surprise Reveal',
    descMy: 'ကားနောက်ဖုံးဖွင့်လိုက်တာနဲ့ Product ကို အံ့ဩစရာထုတ်ပြသော POV Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['fashion', 'home', 'gadget', 'wellness', 'pet'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen', 'electronics_gadget', 'general'],
    bestForLabelMy: 'ခရီးသွားပစ္စည်း၊ ကားသုံးပစ္စည်း၊ ဖက်ရှင်နှင့် လက်ဆောင်',
    bestForLabelEn: 'Travel Gear, Car Accessories, Fashion & Surprise Gifts',
    buildPrompt: () =>
      `A sunlit POV TikTok hook filmed from inside a sleek car trunk as the hatch lifts smoothly open to reveal the exact product from the reference image neatly staged as a hero surprise against warm golden outdoor light, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_bag_dump_flatlay',
    number: 367,
    name: 'Viral Bag-Dump Spill',
    descMy: 'အိတ်ထဲကပစ္စည်းတွေ သွန်ချလိုက်ပြီး Product ကို အဓိက Highlight ပြသော What-In-My-Bag Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Everyday Carry၊ နှုတ်ခမ်းနီ၊ ရေမွှေး၊ နားကြပ်နှင့် ဖက်ရှင်',
    bestForLabelEn: 'EDC Essentials, Makeup, Perfume, Earbuds & Accessories',
    buildPrompt: () =>
      `A trendy overhead What-Is-In-My-Bag TikTok hook where a chic tote tips gracefully onto a bright linen table and aesthetic everyday essentials tumble out cleanly with the exact product from the reference image landing right in crisp center focus, preserving its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_mirror_tap_switch',
    number: 368,
    name: 'Mirror-Tap Instant Switch',
    descMy: 'မှန်ကို လက်နဲ့တစ်ချက်ခေါက်လိုက်တာနဲ့ Product ကိုင်ထားတဲ့ Glow-Up မြင်ကွင်းပြောင်းသွားသောပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'GRWM၊ Skincare၊ Makeup နှင့် ဖက်ရှင် Glow-Up များ',
    bestForLabelEn: 'GRWM, Skincare, Makeup & Fashion Glow-Ups',
    buildPrompt: () =>
      `A snappy viral GRWM mirror transition where fingers tap twice on a bright vanity mirror, triggering an instant crisp match-cut to a radiant confident showcase featuring the exact product from the reference image front and center, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_finger_snap_outfit_pop',
    number: 369,
    name: 'Finger-Snap Hero Swap',
    descMy: 'လက်ဖျောက်တစ်ချက်တီးလိုက်တာနဲ့ သာမန်စားပွဲကနေ အမိုက်စား Hero Set ပြောင်းသွားသောပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Before-After Vibe နှင့် Quick Upgrade Product အားလုံး',
    bestForLabelEn: 'All Products — Instant Finger-Snap Glow-Up',
    buildPrompt: () =>
      `A punchy TikTok transition starting on a plain empty surface until a crisp finger snap instantaneously transforms the lighting and scene into a stunning hero display showcasing the exact product from the reference image, faithfully preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_whip_pan_desk_glowup',
    number: 370,
    name: 'Whip-Pan Desk Glow-Up',
    descMy: 'ကင်မရာအမြန်လှည့်လိုက်တာနဲ့ ရှုပ်ပွနေရာကနေ Product ပါတဲ့ Aesthetic Setup ဖြစ်သွားသောပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Desk Setup၊ Gadget၊ Home Decor နှင့် Vanity Product များ',
    bestForLabelEn: 'Desk Tech, Home Decor, Organizers & Vanity Finds',
    buildPrompt: () =>
      `An energetic TikTok whip-pan transition that blurs rapidly from a dull cluttered corner straight into a spotless, sunlit aesthetic setup spotlighting the exact product from the reference image as the gleaming centerpiece, keeping the exact product design, colors, and logos completely unchanged.`,
  },

  // 371-380: Gamified, Interactive & Viral Trend Hooks
  {
    id: 'tiktok_gachapon_capsule_pop',
    number: 371,
    name: 'Gachapon Capsule Pop',
    descMy: 'ဂျပန် Gachapon ဘောလုံးလေး ပွင့်ထွက်လာပြီး Product ထွက်ပေါ်လာသော ချစ်စရာ Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'pet', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'pet_care', 'general'],
    bestForLabelMy: 'Mini Beauty၊ Blind-Box Vibe၊ Gadget နှင့် ချစ်စရာပစ္စည်းများ',
    bestForLabelEn: 'Mini Beauty, Collectibles, Tech & Cute Blind-Box Drops',
    buildPrompt: () =>
      `A playful Japanese gachapon viral hook where a glossy translucent capsule rolls into center frame on a pastel studio floor, pops cleanly open with celebratory sparkle, and unveils the exact product from the reference image upright inside, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_slot_machine_jackpot',
    number: 372,
    name: 'Jackpot Reel Lock-In',
    descMy: 'Jackpot ဘီးလုံး ၃ ခုလည်ပြီး Product ၃ ခုတန်းညီ ထွက်ပေါ်လာသော Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Flash Sale၊ Lucky Deal နှင့် Viral Promo Product အားလုံး',
    bestForLabelEn: 'All Products — Flash Sale & Jackpot Deal Hooks',
    buildPrompt: () =>
      `A bright kinetic jackpot-style viral animation where three gleaming studio display reels spin briskly and lock into a winning row showcasing the exact product from the reference image bathed in warm golden celebration light, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_conveyor_belt_hero',
    number: 373,
    name: 'Factory Conveyor Hero',
    descMy: 'စက်ရုံ Conveyor ခါးပတ်ပေါ်ကနေ Product လေး ရွေ့လာပြီး Spotlight အောက်ရပ်သွားသော Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Satisfying Loop နှင့် Modern Brand Product အားလုံး',
    bestForLabelEn: 'All Products — Sleek Conveyor Line Hero Hook',
    buildPrompt: () =>
      `A clean oddly satisfying viral clip where a minimalist pastel conveyor belt smoothly glides the exact product from the reference image into a crisp center spotlight beam before pausing for a sharp hero close-up, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_spotlight_curtain_drop',
    number: 374,
    name: 'VIP Spotlight Rope Drop',
    descMy: 'VIP ကြိုးတန်းဖွင့်ပြီး အလင်းတန်းကြီးအောက် Product ကို ခမ်းနားစွာပြသသော Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Exclusive Launch၊ ရေမွှေး၊ ဖက်ရှင်နှင့် Limited Edition',
    bestForLabelEn: 'Exclusive Drops, Perfume, Fashion & VIP Launches',
    buildPrompt: () =>
      `A bold VIP viral reveal where red velvet ropes unhook and dramatic overhead spotlights snap on one by one to illuminate the exact product from the reference image on a gleaming center plinth, faithfully preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_shopping_cart_zoom',
    number: 375,
    name: 'Add-To-Cart Kinetic Zoom',
    descMy: 'ဈေးခြင်းတောင်းလေးထဲကို Product ချောမွေ့စွာခုန်ဝင်သွားသော Shopping Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Add-to-Cart CTA အားကောင်းချင်သော TikTok Shop Product အားလုံး',
    bestForLabelEn: 'All TikTok Shop Products — Add-to-Cart Hook',
    buildPrompt: () =>
      `An upbeat kinetic commercial hook where a sleek glossy miniature shopping cart rolls briskly across a bright pastel tabletop, stops dead center, and catches the exact product from the reference image landing cleanly upright inside, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_mystery_vault_unlock',
    number: 376,
    name: 'Safe Vault Dial Unlock',
    descMy: 'လျှို့ဝှက်မီးခံသေတ္တာတံခါးကြီး ဖွင့်လိုက်ပြီး အထဲက Product ထွက်ပေါ်လာသော Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'general'],
    bestForLabelMy: 'လျှို့ဝှက် Secret Formula၊ Tech၊ ရေမွှေးနှင့် Premium Product',
    bestForLabelEn: 'Secret Formulas, Tech, Luxury & High-Value Items',
    buildPrompt: () =>
      `A suspenseful TikTok hook where a heavy metallic bank-vault dial clicks swiftly into place and the vault door swings smoothly open with glowing golden rim light revealing the exact product from the reference image inside, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_domino_chain_trigger',
    number: 377,
    name: 'Domino Chain Reveal',
    descMy: 'ဒိုမီနိုတုံးလေးတွေ ဆက်တိုက်လဲကျသွားပြီး နောက်ဆုံးမှာ Product ကို ထုတ်ပြသော Satisfying Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Retention ကောင်းပြီး ကြည့်လို့ကောင်းသော Product အားလုံး',
    bestForLabelEn: 'All Products — High-Retention Domino Chain Hook',
    buildPrompt: () =>
      `A hypnotic viral retention hook following a swift cascade of glossy pastel domino tiles toppling in perfect rhythm across a sunlit studio table to trigger a sleek pedestal lift revealing the exact product from the reference image, keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_scratch_card_reveal',
    number: 378,
    name: 'Gold Scratch-Off Reveal',
    descMy: 'ရွှေရောင် Scratch Card လွှာကို ခြစ်ဖယ်လိုက်တာနဲ့ Product ပေါ်လာသော Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Promo Deal၊ Surprise Reveal နှင့် Gift Product အားလုံး',
    bestForLabelEn: 'All Products — Interactive Scratch-Off Reveal',
    buildPrompt: () =>
      `A tactile viral reveal where a shimmering metallic gold foil layer smoothly scratches and peels away across the frame to uncover a crisp, brightly lit 3D hero view of the exact product from the reference image, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_zip_lock_peel_hook',
    number: 379,
    name: 'Peel-Back Sticker Reveal',
    descMy: 'စတစ်ကာစာရွက်လွှာကို ခွာလိုက်တာနဲ့ အောက်က Product ချောမွေ့စွာပေါ်လာသော Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen', 'general'],
    bestForLabelMy: 'Clean Aesthetic၊ Skincare၊ ဖက်ရှင်နှင့် Packaging လှသောပစ္စည်း',
    bestForLabelEn: 'Clean Aesthetic, Skincare, Fashion & Packaging',
    buildPrompt: () =>
      `A crisp, oddly satisfying TikTok opening where a clean matte paper sheet peels diagonally back like a fresh sticker across the screen, unveiling the exact product from the reference image gleaming on a bright studio surface, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_polaroid_shake_alive',
    number: 380,
    name: 'Polaroid Photo Come Alive',
    descMy: 'Polaroid ဓာတ်ပုံလေး ခါလိုက်တာနဲ့ ပုံထဲက Product အပြင်မှာအသက်ဝင်ထွက်လာသော Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'pet_care', 'general'],
    bestForLabelMy: 'Aesthetic Beauty၊ ဖက်ရှင်၊ လက်ဆောင်နှင့် Lifestyle Product များ',
    bestForLabelEn: 'Aesthetic Beauty, Fashion, Gifts & Lifestyle Picks',
    buildPrompt: () =>
      `A charming viral TikTok magic trick where a hand shakes a freshly printed Polaroid photo on a sunlit desk until the image smoothly expands into living reality with the exact product from the reference image standing crisp and three-dimensional, keeping its exact design, colors, and logos unchanged.`,
  },

  // 381-387: High-Converting Social Proof & Visual Proof Hooks
  {
    id: 'tiktok_five_star_rain_hook',
    number: 381,
    name: 'Five-Star Shower Hook',
    descMy: 'ရွှေရောင်ကြယ် ၅ ပွင့်လေးတွေ Product ပတ်လည်မှာ ဝဲကျလာသော Social Proof Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Review ကောင်းပြီး 5-Star Best-Seller Product အားလုံး',
    bestForLabelEn: 'All 5-Star Reviewed & Top-Rated Best-Sellers',
    buildPrompt: () =>
      `A sleek high-converting viral showcase where glossy 3D golden five-star icons rain gently and orbit with sparkling reflections around the exact product from the reference image on a crisp bright pedestal, faithfully preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_sold_out_restock_rush',
    number: 382,
    name: 'Restock Shelf Rush',
    descMy: 'ကုန်သွားတဲ့ စတိုးစင်ပေါ်မှာ Product တွေ အသစ်ပြန်ပြည့်လာပြီး အလင်းတန်းထိုးပြသော Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Restock ဖြစ်လာသော လူကြိုက်များ Viral Product အားလုံး',
    bestForLabelEn: 'All Back-In-Stock & Viral Restock Best-Sellers',
    buildPrompt: () =>
      `A dynamic fast-paced retail restock hook showing an empty boutique shelf rapidly filling in snappy stop-motion beats until one gleaming hero spotlight isolates the exact product from the reference image front and center, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_before_after_slider_wipe',
    number: 383,
    name: 'Wipe-Line Before & After',
    descMy: 'မျဉ်းတန်းလေး ဆွဲဖြတ်သွားတာနဲ့ မူလမွဲခြောက်ရာကနေ Product နဲ့ တောက်ပလာသော Visual Proof Hook',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Skincare၊ သန့်ရှင်းရေးပစ္စည်း၊ Lighting နှင့် Result ပြပစ္စည်းများ',
    bestForLabelEn: 'Skincare, Cleaning, Lighting & Visible-Result Items',
    buildPrompt: () =>
      `A crisp visual-proof TikTok hook where a glowing vertical wipe-line sweeps smoothly across frame, transforming a dull muted backdrop into a radiant sparkling studio scene featuring the exact product from the reference image in sharp hero focus, preserving its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'tiktok_magnifying_zoom_hook',
    number: 384,
    name: 'Hyper-Zoom Texture Hook',
    descMy: 'အဝေးကနေ Product ရဲ့ အသေးစိတ်အထိ အရှိန်ပြင်းပြင်း Zoom ထိုးဝင်ပြသော TikTok Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Texture နှင့် Build Quality အရည်အသွေးပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Rapid Crash-Zoom Quality Hook',
    buildPrompt: () =>
      `A punchy TikTok crash-zoom hook diving rapidly from a wide bright lifestyle shot straight into a razor-sharp macro close-up of the exact product from the reference image, showcasing crisp surface quality while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_countdown_flash_reveal',
    number: 385,
    name: '3-2-1 Flash Cut Reveal',
    descMy: '၃-၂-၁ အရှိန်ပြင်း Flash Cut တွေနဲ့ Product ကို ရှုထောင့်စုံမှ ဆက်တိုက်ပြသသော Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'High-Tempo Beat-Sync TikTok ကြော်ငြာ Product အားလုံး',
    bestForLabelEn: 'All Products — Rapid Beat-Sync Flash Reveal',
    buildPrompt: () =>
      `A high-tempo beat-synced viral hook using three rapid rhythmic studio angle flashes—front, side, and top-down—culminating in a crisp slow-motion hero glide around the exact product from the reference image, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_neon_price_tag_pop',
    number: 386,
    name: 'Viral Boutique Window Stop',
    descMy: 'လမ်းလျှောက်သွားရင်း ဆိုင်မှန်ပြတင်းပေါက်ထဲက Product ကို ချက်ချင်းရပ်ကြည့်မိသော Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'ဖက်ရှင်၊ အိတ်၊ ဖိနပ်၊ ရေမွှေးနှင့် Boutique Display Product များ',
    bestForLabelEn: 'Fashion, Bags, Footwear, Fragrance & Boutique Picks',
    buildPrompt: () =>
      `A relatable street-walk POV TikTok hook moving smoothly along a vibrant city sidewalk before stopping abruptly in front of a glowing minimalist boutique display window spotlighting the exact product from the reference image, preserving its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tiktok_floating_halo_musthave',
    number: 387,
    name: 'Holy-Grail Halo Spotlight',
    descMy: 'Product ပေါ်ကနေ ကောင်းကင်အလင်းတန်းလို Halo ကျလာပြီး Must-Have ဖြစ်ကြောင်းပြသော Viral Hook ပုံစံ',
    styleCategory: 'viral_tiktok_hooks',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Holy-Grail Must-Have TikTok Viral Product အားလုံး',
    bestForLabelEn: 'All Products — Holy-Grail Must-Have Spotlight',
    buildPrompt: () =>
      `A dramatic scroll-stopping TikTok Holy-Grail reveal where a radiant circular halo beam breaks through soft studio haze to illuminate the exact product from the reference image levitating gently above a clean marble plinth, preserving the exact product design, colors, and logos completely unchanged.`,
  },
];
