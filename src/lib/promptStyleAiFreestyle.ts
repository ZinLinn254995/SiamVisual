import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type AiFreestylePromptStyleId =
  | 'ai_total_freestyle'
  | 'ai_surprise_me_wildcard'
  | 'ai_viral_algorithm_pick'
  | 'ai_oscar_director_improv'
  | 'ai_no_rules_sandbox'
  | 'ai_scroll_stopper_instinct'
  | 'ai_random_world_generator'
  | 'ai_superbowl_ad_brain'
  | 'ai_unexpected_plot_twist'
  | 'ai_art_gallery_rebel'
  | 'ai_unhinged_viral_chaos'
  | 'ai_fever_dream_journey'
  | 'ai_physics_broken_playground'
  | 'ai_brainrot_meme_energy'
  | 'ai_glitched_reality_trip'
  | 'ai_giant_vs_tiny_madness'
  | 'ai_surreal_weird_commercial'
  | 'ai_plotless_pure_vibes'
  | 'ai_everything_everywhere_burst'
  | 'ai_dream_logic_transitions'
  | 'ai_genre_roulette_mix'
  | 'ai_random_time_era_jump'
  | 'ai_anime_meets_live_action'
  | 'ai_random_animation_shift'
  | 'ai_music_video_extravaganza'
  | 'ai_documentary_parody_improv'
  | 'ai_epic_trailer_imagination'
  | 'ai_video_game_world_improv'
  | 'ai_myth_legend_retelling'
  | 'ai_retro_future_fusion'
  | 'ai_random_character_cast'
  | 'ai_random_animal_costar'
  | 'ai_product_comes_alive_improv'
  | 'ai_tiny_civilization_story'
  | 'ai_alien_planet_adventure'
  | 'ai_everyday_turns_magical'
  | 'ai_silent_comedy_improv'
  | 'ai_emotional_mini_film'
  | 'ai_hero_origin_story'
  | 'ai_secret_door_mystery'
  | 'ai_impossible_camera_flight'
  | 'ai_one_take_wonder'
  | 'ai_satisfying_loop_improv'
  | 'ai_elemental_chaos_magic'
  | 'ai_color_explosion_freestyle'
  | 'ai_optical_illusion_improv'
  | 'ai_luxury_or_chaos_flip'
  | 'ai_future_2099_commercial'
  | 'ai_dream_machine_max'
  | 'ai_ultimate_surprise_finale';

export interface AiFreestyleReadyMadePromptStyle {
  id: AiFreestylePromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'ai_freestyle';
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

export const AI_FREESTYLE_READY_MADE_PROMPT_STYLES: AiFreestyleReadyMadePromptStyle[] = [
  // 301-310: Pure Open-Canvas & Director Freestyle
  {
    id: 'ai_total_freestyle',
    number: 301,
    name: 'Total AI Freestyle',
    descMy: 'AI ကိုယ်တိုင် စိတ်ကြိုက်ဇာတ်လမ်း၊ ရှုခင်းနဲ့ ရိုက်ကူးပုံ အကုန်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Product အားလုံးအတွက် AI စိတ်ကြိုက် Freestyle ဖန်တီးမှု',
    bestForLabelEn: 'All Products — Complete AI Creative Freedom',
    buildPrompt: () =>
      `You have complete creative freedom to invent any wildly original, unforgettable video scene, setting, motion, and visual story starring the exact product from the reference image as the centerpiece, surprising the viewer with bold imagination while preserving the exact product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_surprise_me_wildcard',
    number: 302,
    name: 'Surprise Me Wildcard',
    descMy: 'ဘာထွက်လာမလဲ ကြိုမမှန်းနိုင်အောင် AI ကိုယ်တိုင် အံ့ဩစရာတစ်ခုဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ကြိုမမှန်းနိုင်သော Surprise Viral Video ပစ္စည်းအားလုံး',
    bestForLabelEn: 'All Products — Unpredictable Wildcard Concepts',
    buildPrompt: () =>
      `Surprise me with whatever completely unexpected, unpredictable, and wildly entertaining video concept your imagination invents around the exact product from the reference image, choosing any setting, mood, or action freely while keeping the exact product design, colors, and logos intact and unchanged.`,
  },
  {
    id: 'ai_viral_algorithm_pick',
    number: 303,
    name: 'AI Viral Mastermind',
    descMy: 'AI ကိုယ်တိုင် TikTok မှာ အပေါက်ဆုံးဖြစ်မယ့် Idea ကို ရွေးချယ်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok နှင့် Reels တွင် Viral ဖြစ်ချင်သော Product အားလုံး',
    bestForLabelEn: 'All TikTok & Reels Viral Product Campaigns',
    buildPrompt: () =>
      `Act as an unconstrained viral video mastermind and freely invent the single most addictive, share-worthy, eye-catching short video scene you can imagine featuring the exact product from the reference image, with total freedom over visuals and pacing while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_oscar_director_improv',
    number: 304,
    name: 'Oscar Director Improv',
    descMy: 'အော်စကာဆုရ ဒါရိုက်တာလို AI စိတ်ကြိုက် ရုပ်ရှင်ဆန်ဆန် ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ရုပ်ရှင်ဆန်ဆန် အမိုက်စားဖန်တီးလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products — Visionary Auteur Cinema',
    buildPrompt: () =>
      `Direct a breathtaking, unscripted cinematic masterpiece with complete artistic freedom as a visionary award-winning film director, inventing any lighting, world, and camera choreography around the exact product from the reference image while faithfully preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_no_rules_sandbox',
    number: 305,
    name: 'Zero-Rules Creative Sandbox',
    descMy: 'ဘာစည်းကမ်းမှမထားဘဲ AI စိတ်ကူးရှိသလောက် လွတ်လပ်စွာ ကစားဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'စမ်းသပ်ဖန်တီးချင်သော Creative Product အားလုံး',
    bestForLabelEn: 'All Products — Experimental Sandbox Mode',
    buildPrompt: () =>
      `Break every conventional advertising rule and go completely wild inside an open creative sandbox, freely inventing whatever bizarre, gorgeous, or jaw-dropping visual spectacle you want around the exact product from the reference image while keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_scroll_stopper_instinct',
    number: 306,
    name: 'Scroll-Stopper Instinct',
    descMy: 'ပထမ ၁ စက္ကန့်နဲ့ ကြည့်သူကို ဆွဲဆောင်နိုင်မယ့် မြင်ကွင်းကို AI စိတ်ကြိုက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'First-Second Hook အားကောင်းချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Instant Scroll-Stopping Hooks',
    buildPrompt: () =>
      `Follow your sharpest creative instinct to invent an instant first-second scroll-stopping visual hook and unfold whatever mesmerizing sequence you choose around the exact product from the reference image, keeping the exact product design, packaging, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_random_world_generator',
    number: 307,
    name: 'Random World Generator',
    descMy: 'AI ကိုယ်တိုင် မထင်မှတ်ထားတဲ့ ကမ္ဘာတစ်ခုကို ကျပန်းဖန်တီးပြီး Product ကိုပြသခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ထူးခြားသော World-Building ကြော်ငြာ Product အားလုံး',
    bestForLabelEn: 'All Products — Spontaneous Fantasy & Real Worlds',
    buildPrompt: () =>
      `Spontaneously generate any extraordinary, richly detailed imaginary or real-world universe of your own choosing and stage an unforgettable showcase for the exact product from the reference image inside it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_superbowl_ad_brain',
    number: 308,
    name: 'Super Bowl Ad Freestyle',
    descMy: 'ဘတ်ဂျက်အကန့်အသတ်မရှိတဲ့ ကြော်ငြာကြီးလို AI စိတ်ကြိုက် ခမ်းနားစွာဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ကြီးကျယ်ခမ်းနားသော Hero Campaign Product အားလုံး',
    bestForLabelEn: 'All Products — Unlimited-Budget Commercial Spectacle',
    buildPrompt: () =>
      `Imagine you have an unlimited Hollywood commercial budget and total creative control to dream up an outrageous, iconic, big-spectacle Super Bowl style ad starring the exact product from the reference image, keeping the exact product design, colors, and logos intact and unchanged.`,
  },
  {
    id: 'ai_unexpected_plot_twist',
    number: 309,
    name: 'Unexpected Plot Twist',
    descMy: 'အစကတစ်မျိုး အဆုံးမှာ မထင်မှတ်ထားတဲ့ Twist ကို AI ကိုယ်တိုင်ထည့်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ကြည့်ရှုသူကို အံ့ဩစေချင်သော Viral Product အားလုံး',
    bestForLabelEn: 'All Products — Clever Visual Plot Twists',
    buildPrompt: () =>
      `Freely invent any ordinary-looking opening scene that suddenly flips into a hilariously brilliant or mind-blowing visual plot twist centered on the exact product from the reference image, with full creative freedom over the surprise while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_art_gallery_rebel',
    number: 310,
    name: 'Avant-Garde Art Rebel',
    descMy: 'ခေတ်လွန်အနုပညာရှင်တစ်ယောက်လို AI စိတ်ကြိုက် ထူးထူးခြားခြား ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'general'],
    bestForLabelMy: 'ဖက်ရှင်၊ ရေမွှေး၊ အလှကုန်နှင့် Art-House ပစ္စည်းများ',
    bestForLabelEn: 'Fashion, Fragrance, Beauty & Art-House Brands',
    buildPrompt: () =>
      `Unleash your inner avant-garde visual artist and freely sculpt a bold, experimental, museum-worthy moving art piece around the exact product from the reference image using whatever unexpected textures, shapes, and rhythms inspire you, keeping the exact product design, colors, and logos completely unchanged.`,
  },

  // 311-320: Unhinged, Chaotic & Fever-Dream Freedom
  {
    id: 'ai_unhinged_viral_chaos',
    number: 311,
    name: 'Unhinged Viral Chaos',
    descMy: 'ဘာတွေဖြစ်ကုန်မှန်းမသိအောင် ရယ်စရာနဲ့ အံ့ဩစရာရောနေတဲ့ Chaos ကို AI စိတ်ကြိုက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok Gen-Z Viral နှင့် Unhinged ကြော်ငြာအားလုံး',
    bestForLabelEn: 'Gen-Z Viral & Unhinged Brand Chaos',
    buildPrompt: () =>
      `Go completely unhinged in the funniest, wildest, most chaotic internet-viral way possible, letting anything absurd and energetic happen around the exact product from the reference image as the calm iconic star of the madness, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_fever_dream_journey',
    number: 312,
    name: 'Wild AI Fever Dream',
    descMy: 'အိပ်မက်ဆန်းကြီးလို စိတ်ကူးယဉ်ဆန်ဆန် AI လုပ်ချင်ရာလုပ်ခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'စိတ်ကူးယဉ်ဆန်ပြီး မျက်စိမလွှဲနိုင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Surreal AI Fever-Dream Visuals',
    buildPrompt: () =>
      `Create a vivid, unpredictable, kaleidoscopic AI fever dream where your imagination runs completely untamed with impossible scenery, whimsical surprises, and surreal beauty orbiting the exact product from the reference image, keeping the exact product shape, colors, and logos completely intact and unchanged.`,
  },
  {
    id: 'ai_physics_broken_playground',
    number: 313,
    name: 'Broken Physics Playground',
    descMy: 'ရူပဗေဒနိယာမတွေအကုန်ဖျက်ပြီး AI စိတ်ကြိုက် ဆန်းဆန်းပြားပြား ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Gadget၊ Beauty၊ ဖိနပ်နှင့် Sci-Fi ဆန်သော Product အားလုံး',
    bestForLabelEn: 'Tech, Beauty, Sneakers & Gravity-Defying Ideas',
    buildPrompt: () =>
      `Throw away all laws of gravity, time, and physics and freely invent an impossible playground where environments melt, float, invert, or orbit in whatever crazy way you choose around the exact product from the reference image, faithfully preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_brainrot_meme_energy',
    number: 314,
    name: 'Absurd Internet Meme Energy',
    descMy: 'အင်တာနက် Meme စတိုင် ပေါက်ကရဆန်ဆန် Viral ဖြစ်အောင် AI စိတ်ကြိုက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Meme ကြိုက်သော လူငယ် Audience နှင့် Viral ပစ္စည်းအားလုံး',
    bestForLabelEn: 'Youth Audience & Absurdist Meme-Era Products',
    buildPrompt: () =>
      `Channel pure chaotic internet-meme absurdity and freely cook up the most hilariously random, hyper-creative, WTF-style visual scenario you can dream up starring the exact product from the reference image, while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_glitched_reality_trip',
    number: 315,
    name: 'Glitched Reality Trip',
    descMy: 'လက်တွေ့ကမ္ဘာ Glitch ဖြစ်ပြီး AI စိတ်ကြိုက် Dimension ပြောင်းဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Tech၊ Streetwear၊ Gaming နှင့် Modern Product များ',
    bestForLabelEn: 'Tech, Streetwear, Gaming & Modern Brands',
    buildPrompt: () =>
      `Let reality itself spontaneously glitch, fracture, and reassemble into whatever alternate dimensions your imagination invents around the exact product from the reference image, giving you full freedom over every visual distortion outside the product while preserving its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_giant_vs_tiny_madness',
    number: 316,
    name: 'Random Scale Madness',
    descMy: 'ပစ္စည်းအရွယ်အစားနဲ့ ပတ်ဝန်းကျင်ကို AI စိတ်ကြိုက် ကြီးလိုက်သေးလိုက် ကစားခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရွယ်အစားကစားပြီး အံ့ဩစေချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Playful Macro & Monumental Scale',
    buildPrompt: () =>
      `Freely play with wild, unexpected proportions—making the exact product from the reference image towering like a skyscraper or tiny inside a whimsical miniature surprise—inventing whatever dramatic scale shift you prefer while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_surreal_weird_commercial',
    number: 317,
    name: 'Weird Genius Commercial',
    descMy: 'ထူးဆန်းပေမဲ့ မကြည့်ဘဲမနေနိုင်တဲ့ Genius ကြော်ငြာကို AI စိတ်ကြိုက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ထူးခြားပြီး မှတ်မိလွယ်ချင်သော Brand Product အားလုံး',
    bestForLabelEn: 'All Products — Unforgettable Quirky Commercials',
    buildPrompt: () =>
      `Invent a wonderfully weird, eccentric, genius-level Japanese-or-European-inspired surreal commercial with total freedom to throw in quirky props, bizarre moments, and playful twists around the exact product from the reference image, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_plotless_pure_vibes',
    number: 318,
    name: 'Pure Hypnotic Vibes',
    descMy: 'ဇာတ်လမ်းမလိုဘဲ ကြည့်လို့မဝတဲ့ Visual Vibe ကို AI စိတ်ကြိုက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Aesthetic နှင့် Atmospheric Visual Product အားလုံး',
    bestForLabelEn: 'All Products — Pure Mesmerizing Atmosphere',
    buildPrompt: () =>
      `Forget traditional storytelling and freely craft a pure, hypnotic, sensory-rich visual vibe using whatever dreamlike atmosphere, motion, textures, and lighting feel most captivating around the exact product from the reference image, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_everything_everywhere_burst',
    number: 319,
    name: 'Multiverse Everything Burst',
    descMy: 'စကြဝဠာပေါင်းစုံက မြင်ကွင်းတွေကို AI စိတ်ကြိုက် တစ်ပြိုင်နက် ဖောက်ထွက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'High-Energy Multiverse ကြော်ငြာ Product အားလုံး',
    bestForLabelEn: 'All Products — Rapid Multiverse Mashup',
    buildPrompt: () =>
      `Rapidly blast the exact product from the reference image through a wild rapid-fire sequence of completely unrelated, wildly imaginative multiverse realities invented entirely by you, keeping the exact product anchored at center frame with its design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_dream_logic_transitions',
    number: 320,
    name: 'Dream-Logic Morph Cut',
    descMy: 'အိပ်မက်ထဲကလို မြင်ကွင်းတစ်ခုကနေ နောက်တစ်ခု AI စိတ်ကြိုက် ပြောင်းလဲဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Smooth Transition နှင့် Magic Reveal Product အားလုံး',
    bestForLabelEn: 'All Products — Seamless Dream-Logic Transitions',
    buildPrompt: () =>
      `Use surreal dream-logic transitions where the background and surroundings fluidly morph into whatever wild, unrelated, beautiful scenes your imagination conjures next while the exact product from the reference image stays solid, crisp, and completely unchanged in design, colors, and logos.`,
  },

  // 321-330: Genre Roulette & Style-Mashup Freedom
  {
    id: 'ai_genre_roulette_mix',
    number: 321,
    name: 'Movie Genre Roulette',
    descMy: 'Action၊ Comedy၊ Sci-Fi၊ Fantasy ကြိုက်တဲ့ရုပ်ရှင်စတိုင်ကို AI ကိုယ်တိုင်ရွေးဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ရုပ်ရှင်စတိုင် ကျပန်းစမ်းသပ်ချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Spontaneous Film Genre Selection',
    buildPrompt: () =>
      `Spin a creative roulette wheel of cinema genres—sci-fi, heist, rom-com, fantasy, western, or action—and freely shoot an unforgettable mini-scene in whichever genre or wild mashup you choose starring the exact product from the reference image, keeping its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_random_time_era_jump',
    number: 322,
    name: 'Random Time-Era Jump',
    descMy: 'ရှေးခေတ်၊ ၉၀ ခုနှစ်၊ အနာဂတ် ကြိုက်တဲ့ခေတ်ကို AI စိတ်ကြိုက် ခုန်ကူးဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အချိန်ခရီးသွား Theme နှင့် Product အားလုံး',
    bestForLabelEn: 'All Products — Spontaneous Time-Travel Eras',
    buildPrompt: () =>
      `Freely transport the exact product from the reference image into any era of history or the distant future—ancient kingdoms, roaring twenties, neon eighties, or cyberpunk centuries—inventing a dazzling time-jump showcase while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_anime_meets_live_action',
    number: 323,
    name: 'Anime Meets Live-Action',
    descMy: 'Anime နဲ့ လက်တွေ့လူသားကမ္ဘာကို AI စိတ်ကြိုက် ရောမွှေဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness', 'pet'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'skincare_beauty', 'general'],
    bestForLabelMy: 'လူငယ်ဖက်ရှင်၊ Gadget၊ သောက်စရာ၊ Beauty နှင့် Anime Vibe',
    bestForLabelEn: 'Streetwear, Tech, Drinks, Beauty & Hybrid Anime Ads',
    buildPrompt: () =>
      `Freely collide expressive hand-drawn anime visual energy with crisp photorealistic live-action footage in whatever exhilarating, creative hybrid scene you imagine starring the exact product from the reference image, faithfully keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_random_animation_shift',
    number: 324,
    name: 'Shape-Shifting Art Styles',
    descMy: '3D၊ Claymation၊ 2D၊ Live-Action စတိုင်တွေကို AI စိတ်ကြိုက် ပြောင်းကစားခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Creative Mixed-Media Campaign Product အားလုံး',
    bestForLabelEn: 'All Products — Mixed-Media Art Style Shifts',
    buildPrompt: () =>
      `Playfully shift the surrounding world through whatever mixed-media art styles you desire—stop-motion clay, origami, oil painting, glossy 3D, or real life—while keeping the exact product from the reference image sharp, hero-lit, and completely unchanged in design, colors, and logos.`,
  },
  {
    id: 'ai_music_video_extravaganza',
    number: 325,
    name: 'Wild Music Video Cut',
    descMy: 'MTV Music Video ကြီးလို AI စိတ်ကြိုက် အမိုက်စား ဖြတ်တောက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'ဖက်ရှင်၊ အလှကုန်၊ နားကြပ်၊ ရေမွှေးနှင့် High-Energy Brand များ',
    bestForLabelEn: 'Fashion, Beauty, Audio, Fragrance & Pop-Style Ads',
    buildPrompt: () =>
      `Improvise a dazzling, high-energy pop music video spectacle with total freedom over wild lighting rigs, dynamic fisheye angles, rhythmic transitions, and bold visual flair starring the exact product from the reference image, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_documentary_parody_improv',
    number: 326,
    name: 'Mockumentary Improv',
    descMy: 'သဘာဝမှတ်တမ်းရုပ်ရှင်လို ပေါ့ပေါ့ပါးပါး AI စိတ်ကြိုက် ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Storytelling နှင့် ဟာသဆန်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Quirky Nature or Office Mockumentary',
    buildPrompt: () =>
      `Freely improvise a witty wildlife-or-workplace mockumentary moment discovering the exact product from the reference image in its hilarious invented natural habitat, letting your creativity drive the quirky framing and reactions while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_epic_trailer_imagination',
    number: 327,
    name: 'Blockbuster Trailer Improv',
    descMy: 'ရုပ်ရှင် Trailer ကြီးလို ရင်ခုန်စိတ်လှုပ်ရှားစရာ AI စိတ်ကြိုက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Launch Campaign နှင့် Epic Reveal Product အားလုံး',
    bestForLabelEn: 'All Products — Dramatic Movie-Trailer Launches',
    buildPrompt: () =>
      `Turn the exact product from the reference image into the mythic centerpiece of an improvised blockbuster movie trailer, freely inventing monumental dramatic vistas, intense reveals, and heroic camera sweeps while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_video_game_world_improv',
    number: 328,
    name: 'Random Video Game World',
    descMy: 'ဂိမ်းကမ္ဘာတစ်ခုခုထဲ ရောက်သွားသလို AI စိတ်ကြိုက် ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'home', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'general'],
    bestForLabelMy: 'Gaming Gear၊ Gadget၊ Energy Drink နှင့် Streetwear',
    bestForLabelEn: 'Gaming, Tech, Drinks, Streetwear & Playful Brands',
    buildPrompt: () =>
      `Drop the exact product from the reference image into any wildly fun, imaginative video-game world of your choice—cozy RPG village, neon racing track, or legendary loot chest—freely animating a playable-feeling showcase while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_myth_legend_retelling',
    number: 329,
    name: 'Myth & Legend Improv',
    descMy: 'ဒဏ္ဍာရီပုံပြင်ဆန်ဆန် ဇာတ်လမ်းတစ်ပုဒ်ကို AI စိတ်ကြိုက် ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'general'],
    bestForLabelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာ၊ Skincare နှင့် Luxury Product များ',
    bestForLabelEn: 'Fragrance, Jewelry, Skincare & Mythic Storytelling',
    buildPrompt: () =>
      `Invent a brand-new visual myth or enchanted folklore legend from scratch where mystical skies, ancient wonders, or fantastical guardians celebrate the exact product from the reference image, with complete artistic freedom while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_retro_future_fusion',
    number: 330,
    name: 'Retro-Future Fusion Lab',
    descMy: 'အတိတ်နဲ့ အနာဂတ်ဒီဇိုင်းတွေကို AI စိတ်ကြိုက် ပေါင်းစပ်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Gadget၊ ဖက်ရှင်၊ Home Decor နှင့် Design-Forward Product များ',
    bestForLabelEn: 'Tech, Fashion, Home Decor & Design Products',
    buildPrompt: () =>
      `Freely fuse nostalgic vintage aesthetics with wildly imaginative sci-fi futurism in whatever stylish retro-futuristic world you dream up around the exact product from the reference image, faithfully preserving the exact product shape, colors, and logos completely unchanged.`,
  },

  // 331-340: Character, Creature & Story Improv Freedom
  {
    id: 'ai_random_character_cast',
    number: 331,
    name: 'Random Character Cast',
    descMy: 'ဘယ်လို Character တွေပါမလဲဆိုတာ AI ကိုယ်တိုင် ကျပန်းရွေးချယ်သရုပ်ဆောင်ခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Character Storytelling စမ်းသပ်ချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Spontaneous Character Casting',
    buildPrompt: () =>
      `Cast any unforgettable, wildly original character or colorful ensemble your imagination invents and let them spontaneously interact with, admire, or use the exact product from the reference image in an inventive mini-story, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_random_animal_costar',
    number: 332,
    name: 'Surprise Animal Co-Star',
    descMy: 'ချစ်စရာ သို့မဟုတ် ထူးဆန်းတဲ့ တိရစ္ဆာန် Co-Star ကို AI ကိုယ်တိုင်ရွေးထည့်ခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Pet ပစ္စည်းအပါအဝင် Viral ဖြစ်စေချင်သော Product အားလုံး',
    bestForLabelEn: 'Pet Care & All Cute/Viral Animal-Starring Ads',
    buildPrompt: () =>
      `Pick any delightfully unexpected real or fantastical animal co-star you want—from a tiny red panda to a dramatic llama—and freely invent a charming, hilarious, or awe-inspiring scene with the exact product from the reference image, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_product_comes_alive_improv',
    number: 333,
    name: 'Living World Improv',
    descMy: 'Product ဘေးက ပတ်ဝန်းကျင်အရာဝတ္ထုတွေ အသက်ဝင်လာအောင် AI စိတ်ကြိုက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အိမ်သုံး၊ Beauty၊ မုန့်၊ Gadget နှင့် Creative Showcase များ',
    bestForLabelEn: 'Home, Beauty, Snacks, Tech & Living-Prop Scenes',
    buildPrompt: () =>
      `Bring the entire room and everyday objects around the exact product from the reference image playfully to life in whatever whimsical animated choreography your imagination invents, celebrating the product as the hero while keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_tiny_civilization_story',
    number: 334,
    name: 'Secret Tiny Civilization',
    descMy: 'လူသေးသေးလေးတွေရဲ့ ကမ္ဘာလေးကို AI စိတ်ကြိုက် စိတ်ကူးယဉ်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အသေးစိတ် ချစ်စရာ Miniature World Product အားလုံး',
    bestForLabelEn: 'All Products — Imaginative Miniature Worlds',
    buildPrompt: () =>
      `Freely imagine a secret bustling civilization of miniature characters discovering, celebrating, or building a magical world around the towering exact product from the reference image, letting your creativity design every charming tiny detail while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_alien_planet_adventure',
    number: 335,
    name: 'Alien Planet Expedition',
    descMy: 'ဂြိုဟ်သစ်တစ်ခုပေါ်က စွန့်စားခန်းကို AI စိတ်ကြိုက် ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Tech၊ Skincare၊ ဖက်ရှင်နှင့် Sci-Fi စိတ်ကူးယဉ် Product များ',
    bestForLabelEn: 'Tech, Skincare, Fashion & Sci-Fi Adventure Ads',
    buildPrompt: () =>
      `Invent an extraordinary alien planet filled with bioluminescent wonders, strange floating landscapes, or curious cosmic explorers discovering the exact product from the reference image, with complete freedom over the sci-fi world while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_everyday_turns_magical',
    number: 336,
    name: 'Ordinary Turns Magical',
    descMy: 'သာမန်နေ့စဉ်မြင်ကွင်းကနေ AI စိတ်ကြိုက် မှော်ဆန်တဲ့ကမ္ဘာအဖြစ် ပြောင်းဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'နေ့စဉ်သုံး ပစ္စည်းများကို မှော်ဆန်စွာပြသလိုသော Product အားလုံး',
    bestForLabelEn: 'All Daily Essentials — Magical Transformation Improv',
    buildPrompt: () =>
      `Begin in any mundane everyday moment and freely let the exact product from the reference image trigger whatever breathtaking magical transformation of the surrounding world your imagination creates, while faithfully preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_silent_comedy_improv',
    number: 337,
    name: 'Silent Comedy Improv',
    descMy: 'အသံမပါဘဲ ကြည့်ရုံနဲ့ ရယ်ရမယ့် ဟာသဇာတ်လမ်းကို AI စိတ်ကြိုက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အသံမပါဘဲ ရယ်ရမည့် Silent TikTok Product အားလုံး',
    bestForLabelEn: 'All Products — Improvised Visual Slapstick Comedy',
    buildPrompt: () =>
      `Freely improvise a laugh-out-loud silent visual comedy gag with expressive physical acting, clever timing, and playful surprises revolving around the exact product from the reference image, keeping the exact product shape, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'ai_emotional_mini_film',
    number: 338,
    name: 'Heartwarming Mini Film',
    descMy: 'ရင်ထဲထိမယ့် ဇာတ်လမ်းတိုလေးတစ်ပုဒ်ကို AI စိတ်ကြိုက် ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['home', 'beauty', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'pet_care', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'လက်ဆောင်ပစ္စည်း၊ အိမ်သုံး၊ Pet နှင့် ခံစားချက်ပါသော Brand များ',
    bestForLabelEn: 'Gifts, Home, Pet Care & Emotional Storytelling',
    buildPrompt: () =>
      `Freely craft a touching, heartwarming cinematic mini-story with authentic human warmth, golden lighting, and an unexpected feel-good moment centered around the exact product from the reference image, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_hero_origin_story',
    number: 339,
    name: 'Product Origin Legend',
    descMy: 'ဒီ Product ဘယ်လိုမွေးဖွားလာလဲဆိုတဲ့ စိတ်ကူးယဉ်ဇာတ်လမ်းကို AI ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hero Launch နှင့် Brand Story ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Imaginative Origin Story Reveals',
    buildPrompt: () =>
      `Freely imagine an epic, whimsical, or futuristic origin story showing how the exact product from the reference image dramatically arrives or awakens into the world, inventing any spectacle you desire while keeping the final exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_secret_door_mystery',
    number: 340,
    name: 'Mystery Portal Discovery',
    descMy: 'လျှို့ဝှက်တံခါးတစ်ချပ်ဖွင့်လိုက်ပြီး ဘာတွေ့မလဲ AI စိတ်ကြိုက် ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Unboxing နှင့် Mystery Reveal Product အားလုံး',
    bestForLabelEn: 'All Products — Suspenseful Mystery Door Reveals',
    buildPrompt: () =>
      `Have the camera glide through an intriguing secret door, hidden vault, or glowing portal into whatever astonishing surprise world your imagination invents to unveil the exact product from the reference image, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 341-350: Experimental Camera, Visual FX & Pure AI Imagination
  {
    id: 'ai_impossible_camera_flight',
    number: 341,
    name: 'Impossible Camera Flight',
    descMy: 'လက်တွေ့ကင်မရာနဲ့ မရိုက်နိုင်တဲ့ ပျံသန်းမှုမျိုးကို AI စိတ်ကြိုက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Dynamic Camera နှင့် Wow-Factor Product အားလုံး',
    bestForLabelEn: 'All Products — Impossible FPV & Macro Camera Flights',
    buildPrompt: () =>
      `Invent an impossible, gravity-defying camera flight—soaring through keyholes, clouds, mirrors, or imaginary architecture of your own design—before locking smoothly onto the exact product from the reference image with its exact design, colors, and logos completely intact and unchanged.`,
  },
  {
    id: 'ai_one_take_wonder',
    number: 342,
    name: 'Wild One-Take Wonder',
    descMy: 'ကင်မရာတစ်ချက်မှ မဖြတ်ဘဲ အံ့ဩစရာတွေဆက်တိုက်ဖြစ်အောင် AI စိတ်ကြိုက်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Seamless Continuous Shot ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Unbroken Single-Shot Spectacle',
    buildPrompt: () =>
      `Choreograph a jaw-dropping unbroken single continuous take where wild, clever, unexpected visual events unfold effortlessly around the exact product from the reference image entirely according to your creative vision, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_satisfying_loop_improv',
    number: 343,
    name: 'Hypnotic Satisfying Improv',
    descMy: 'ကြည့်လို့ကောင်းပြီး စိတ်ချမ်းသာစရာ Visual ကို AI စိတ်ကြိုက် ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Oddly Satisfying Loop နှင့် ASMR-Vibe Product အားလုံး',
    bestForLabelEn: 'All Products — Oddly Satisfying Visual Improv',
    buildPrompt: () =>
      `Freely invent the most oddly satisfying, buttery-smooth, mesmerizing visual choreography of textures, motion, reflections, or cascading elements you can dream up around the exact product from the reference image, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_elemental_chaos_magic',
    number: 344,
    name: 'Wild Elements Remix',
    descMy: 'ရေ၊ မီး၊ လေ၊ လျှပ်စစ်၊ ပန်းပွင့်တွေကို AI စိတ်ကြိုက် ရောစပ်ကစားခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'beverage_food', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ သောက်စရာ၊ Gadget နှင့် Elemental Ad များ',
    bestForLabelEn: 'Skincare, Perfume, Drinks, Tech & Elemental FX',
    buildPrompt: () =>
      `Freely remix any wild combination of natural or cosmic elements—water, fire, lightning, petals, aurora, ice, or stardust—into whatever breathtaking elemental showcase inspires you around the exact product from the reference image, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_color_explosion_freestyle',
    number: 345,
    name: 'Color & Light Freestyle',
    descMy: 'အရောင်အလင်းတွေကို AI စိတ်ကြိုက် အလှဆုံးပေါက်ကွဲဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'beverage_food', 'general'],
    bestForLabelMy: 'Makeup၊ ဖက်ရှင်၊ Tech၊ သောက်စရာနှင့် Vibrant Launch များ',
    bestForLabelEn: 'Beauty, Fashion, Tech, Drinks & Bold Color Launches',
    buildPrompt: () =>
      `Paint the screen freely with an electrifying symphony of unexpected colors, glowing light trails, prisms, and dynamic bursts of your own artistic invention framing the exact product from the reference image, while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_optical_illusion_improv',
    number: 346,
    name: 'Mind-Bending Illusion',
    descMy: 'မျက်စိလှည့်စားတဲ့ Optical Illusion ကို AI စိတ်ကြိုက် တီထွင်ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ကြည့်သူတွေ ပြန်ရစ်ကြည့်ချင်မယ့် Viral Product အားလုံး',
    bestForLabelEn: 'All Products — Rewatch-Worthy Optical Illusions',
    buildPrompt: () =>
      `Freely invent a clever, mind-bending optical illusion, forced-perspective trick, or Escher-like visual twist that makes viewers replay the video in amazement around the exact product from the reference image, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_luxury_or_chaos_flip',
    number: 347,
    name: 'Luxury-to-Wild Flip',
    descMy: 'အစမှာ ဇိမ်ခံကြော်ငြာလိုလုပ်ပြီး AI စိတ်ကြိုက် မထင်မှတ်တာ ပြောင်းဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Contrast Twist နှင့် ဖောက်ထွက်ချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Serious-to-Wild Surprise Flip',
    buildPrompt: () =>
      `Start like a super-serious ultra-luxury perfume commercial and then abruptly flip into whatever wildly playful, absurd, or high-energy creative twist your imagination chooses starring the exact product from the reference image, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ai_future_2099_commercial',
    number: 348,
    name: 'Year 2099 Ad Improv',
    descMy: '၂၀၉၉ ခုနှစ်က ကြော်ငြာတစ်ခုလို AI စိတ်ကြိုက် အနာဂတ်ဆန်ဆန် ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Tech၊ Skincare၊ ဖက်ရှင်နှင့် Future-Forward Brand များ',
    bestForLabelEn: 'Tech, Skincare, Fashion & Futuristic Ads',
    buildPrompt: () =>
      `Imagine how an eccentric visionary commercial from the year 2099 would advertise the exact product from the reference image, freely inventing futuristic cities, holographic flair, and sci-fi surprises while keeping the exact product design, colors, and logos faithfully unchanged.`,
  },
  {
    id: 'ai_dream_machine_max',
    number: 349,
    name: 'AI Imagination Overdrive',
    descMy: 'AI ရဲ့ စိတ်ကူးဉာဏ်ကို ၁၀၀% အပြည့်ဖွင့်ပြီး အမိုက်ဆုံး Visual ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'AI စွမ်းအားအပြည့် စမ်းသပ်ချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Maximum AI Visual Imagination',
    buildPrompt: () =>
      `Push your video-generation imagination to 100% overdrive and freely invent the boldest, most visually jaw-dropping, never-before-seen cinematic spectacle you are capable of creating around the exact product from the reference image, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'ai_ultimate_surprise_finale',
    number: 350,
    name: "Ultimate AI Dealer's Choice",
    descMy: 'ဘာမဆိုလုပ်ခွင့်ပေးထားပြီး AI အကောင်းဆုံးထင်တဲ့ Masterpiece ကို ဖန်တီးခိုင်းသောပုံစံ',
    styleCategory: 'ai_freestyle',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'AI ကို ၁၀၀% လွတ်လပ်ခွင့်ပေးချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Ultimate Dealer’s Choice Freedom',
    buildPrompt: () =>
      `Dealer's choice with zero creative limits: do literally whatever you think will create the most extraordinary, entertaining, unforgettable video masterpiece featuring the exact product from the reference image—funny, surreal, epic, or magical—while preserving the exact product design, colors, and logos completely unchanged.`,
  },
];
