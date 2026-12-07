import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type CharacterPromptStyleId =
  | 'fashion_model_runway_hold'
  | 'ugc_creator_unboxing'
  | 'morning_routine_glow'
  | 'beauty_editorial_portrait'
  | 'streetwear_urban_walk'
  | 'cozy_home_creator'
  | 'fitness_athlete_energy'
  | 'executive_office_chic'
  | 'luxury_gala_guest'
  | 'cafe_aesthetic_muse'
  | 'elegant_hand_present'
  | 'two_hand_hero_reveal'
  | 'master_chef_showcase'
  | 'skincare_specialist_demo'
  | 'barista_counter_pour'
  | 'tech_reviewer_closeup'
  | 'makeup_artist_studio'
  | 'artisan_workshop_pride'
  | 'traveler_scenic_hold'
  | 'happy_pet_owner_moment'
  | 'cute_3d_mascot_hug'
  | 'tiny_3d_crew_lifting'
  | 'chibi_character_cheer'
  | 'pixar_style_chef_present'
  | 'cute_fluffy_cat_curious'
  | 'playful_puppy_companion'
  | 'cute_bunny_meadow_hold'
  | 'teddy_bear_cozy_present'
  | 'mini_3d_delivery_hero'
  | 'miniature_painter_crew'
  | 'anime_heroine_sparkle'
  | 'cyberpunk_runner_hold'
  | 'friendly_ai_robot_present'
  | 'astronaut_zero_g_float'
  | 'futuristic_cyborg_showcase'
  | 'mecha_pilot_hangar'
  | 'virtual_idol_stage'
  | 'hologram_avatar_guide'
  | 'gamer_streamer_desk'
  | 'retro_80s_synth_hero'
  | 'fairy_wing_enchantment'
  | 'royal_queen_velvet_hold'
  | 'wizard_magic_reveal'
  | 'mermaid_ocean_offering'
  | 'golden_angel_halo'
  | 'samurai_mist_silhouette'
  | 'classic_gentleman_suit'
  | 'ballerina_graceful_spin'
  | 'superhero_power_landing'
  | 'mythical_phoenix_guardian';

export interface CharacterReadyMadePromptStyle {
  id: CharacterPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'character_showcase';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const CHARACTER_READY_MADE_PROMPT_STYLES: CharacterReadyMadePromptStyle[] = [
  // 101-110: Creators, Influencers & Lifestyle Models
  {
    id: 'fashion_model_runway_hold',
    number: 101,
    name: 'Fashion Model Runway Hold',
    descMy: 'ဖက်ရှင်မော်ဒယ်က Product ကို ကိုင်ပြီး စတိုင်ကျကျ ပြသသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'အိတ်၊ မျက်မှန်၊ ရေမွှေး၊ နာရီနှင့် Premium ဖက်ရှင်/အလှကုန်များ',
    bestForLabelEn: 'Bags, Eyewear, Perfume, Watches & High-Fashion Goods',
    buildPrompt: () =>
      `Create a sleek fashion commercial where a stylish runway model holds the exact product from the reference image confidently toward the camera under crisp studio lighting, with a smooth slow-motion push-in that preserves the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'ugc_creator_unboxing',
    number: 102,
    name: 'UGC Creator Unboxing',
    descMy: 'TikTok Creator က Product ကို ဝမ်းသာအားရ ဖွင့်ပြနေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion', 'wellness', 'pet'],
    bestForProfiles: [
      'skincare_beauty',
      'home_kitchen',
      'electronics_gadget',
      'fashion_apparel',
      'wellness_supplement',
      'pet_care',
    ],
    bestForLabelMy: 'TikTok Shop Product အားလုံး (Natural UGC Affiliate Video များ)',
    bestForLabelEn: 'All TikTok Shop Products for Authentic UGC Affiliate Clips',
    buildPrompt: () =>
      `Film a natural TikTok UGC-style video where a cheerful relatable young creator unboxes and lifts the exact product from the reference image toward the camera in bright daylight room lighting, keeping natural hand motion while preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'morning_routine_glow',
    number: 103,
    name: 'Morning Routine Glow',
    descMy: 'မနက်ခင်းအိပ်ရာထ Routine တွင် Product ကို ကိုင်ပြသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'မျက်နှာသစ်ဆေး၊ Sunscreen/Serum၊ ကော်ဖီ/ဖြည့်စွက်အာဟာရနှင့် Morning Care များ',
    bestForLabelEn: 'Cleansers, Sunscreen, Morning Drinks & Daily Self-Care',
    buildPrompt: () =>
      `Capture a fresh sunlit morning lifestyle scene where a smiling young woman in cozy loungewear holds up the exact product in the reference image beside a bright window, using gentle cinematic camera motion while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'beauty_editorial_portrait',
    number: 104,
    name: 'Beauty Editorial Portrait',
    descMy: 'အလှမော်ဒယ်က မျက်နှာအနီး Product ကို နူးညံ့စွာ ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Serum၊ နှုတ်ခမ်းနီ/Makeup၊ ရေမွှေးနှင့် လက်ဝတ်ရတနာများ',
    bestForLabelEn: 'Serums, Lipsticks, Makeup, Perfume & Fine Jewelry',
    buildPrompt: () =>
      `Create a luminous beauty campaign close-up where a radiant editorial model gently holds the exact product from the reference image near her glowing cheek under soft diffused studio light, with a silky slow camera push-in preserving the original product design, logo, colors, and packaging accurately.`,
  },
  {
    id: 'streetwear_urban_walk',
    number: 105,
    name: 'Streetwear Urban Walk',
    descMy: 'မြို့ပြလမ်းမပေါ် လမ်းလျှောက်ရင်း Product ကို စတိုင်ကျကျ ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'ဖိနပ်/အိတ်၊ မျက်မှန်၊ နားကြပ်၊ Energy Drink နှင့် Streetwear ပစ္စည်းများ',
    bestForLabelEn: 'Sneakers, Bags, Audio Gear, Drinks & Urban Streetwear',
    buildPrompt: () =>
      `Film a dynamic urban lifestyle clip where a confident streetwear model walks down a sunlit city boulevard and raises the exact product in the reference image clearly toward the lens, with smooth gimbal tracking keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'cozy_home_creator',
    number: 106,
    name: 'Cozy Home Creator',
    descMy: 'အိမ်တွင်းနေရောင်နွေးနွေးတွင် Creator က Product ကို ပြုံးပြနေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['home', 'beauty', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'အိမ်သုံးပစ္စည်း၊ Skincare၊ Aroma Diffuser နှင့် Everyday Lifestyle Item များ',
    bestForLabelEn: 'Home Goods, Skincare, Diffusers & Cozy Everyday Products',
    buildPrompt: () =>
      `Show a warm inviting home lifestyle scene where a friendly creator seated on a sunlit minimalist sofa holds and presents the exact product from the reference image with a natural genuine smile, using soft shallow depth of field while keeping the original product design, logo, colors, and packaging intact.`,
  },
  {
    id: 'fitness_athlete_energy',
    number: 107,
    name: 'Fitness Athlete Energy',
    descMy: 'အားကစားသမားက Gym တွင် Product ကို အားမာန်အပြည့် ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['wellness', 'fashion', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'beverage_food', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Protein/Supplement၊ အားကစားဝတ်စုံ/ဖိနပ်၊ Smart Watch နှင့် ရေဘူးများ',
    bestForLabelEn: 'Supplements, Activewear, Smartwatches, Shakers & Sport Drinks',
    buildPrompt: () =>
      `Create an energetic fitness commercial where an athletic model in a modern sunlit gym pauses mid-workout to hold up the exact product in the reference image with confident determination, using crisp slow-motion camera movement while preserving the original product design, logo, colors, and packaging unchanged.`,
  },
  {
    id: 'executive_office_chic',
    number: 108,
    name: 'Executive Office Chic',
    descMy: 'ခေတ်မီရုံးခန်းအတွင်း Professional ပုံစံဖြင့် Product ကို ပြသခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['gadget', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Laptop/Phone Gadget၊ နာရီ၊ ရုံးသုံးအိတ်၊ Tumbler နှင့် ကော်ဖီပစ္စည်းများ',
    bestForLabelEn: 'Work Tech, Watches, Office Bags, Tumblers & Coffee Gear',
    buildPrompt: () =>
      `Capture a polished modern workplace scene where a sharply dressed young professional at a sleek sunlit desk presents the exact product from the reference image smoothly toward the camera, with refined cinematic focus keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'luxury_gala_guest',
    number: 109,
    name: 'Luxury Gala Guest',
    descMy: 'ညစာစားပွဲ ဝတ်စုံအပြည့်ဖြင့် Product ကို ခမ်းနားစွာ ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Evening ရေမွှေး၊ လက်ဝတ်ရတနာ၊ Luxury Clutch အိတ်နှင့် Party Makeup များ',
    bestForLabelEn: 'Evening Perfume, Fine Jewelry, Clutches & Luxury Beauty',
    buildPrompt: () =>
      `Present a glamorous evening commercial where a poised woman in an elegant evening gown holds the exact product in the reference image gracefully against warm golden chandelier bokeh, with a slow cinematic camera push-in preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'cafe_aesthetic_muse',
    number: 110,
    name: 'Cafe Aesthetic Muse',
    descMy: 'ကော်ဖီဆိုင်စားပွဲတွင် စတိုင်ကျသော မော်ဒယ်က Product ကို ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['beverage_food', 'fashion_apparel', 'skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ Lip Gloss၊ မျက်မှန်၊ အိတ်နှင့် Aesthetic Lifestyle Item များ',
    bestForLabelEn: 'Coffee/Tea, Lip Gloss, Sunglasses, Handbags & Cafe Aesthetics',
    buildPrompt: () =>
      `Film a warm aesthetic cafe lifestyle clip where a stylish young model sitting by a sunlit coffee-shop window gently holds up the exact product from the reference image with a relaxed smile, using creamy bokeh and smooth camera motion while keeping the original product design, logo, colors, and packaging unchanged.`,
  },

  // 111-120: Hands, Chefs, Experts & Everyday Heroes
  {
    id: 'elegant_hand_present',
    number: 111,
    name: 'Elegant Hand Present',
    descMy: 'လက်တစ်ဖက်တည်းဖြင့် Product ကို သပ်ရပ်စွာ မြှောက်ပြသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'Skincare ပုလင်း၊ ရေမွှေး၊ ဖုန်း/နားကြပ်နှင့် လက်တစ်ဖက်ကိုင် Product အားလုံး',
    bestForLabelEn: 'Skincare Bottles, Perfume, Phones & All Handheld Products',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a clean studio commercial where a graceful well-manicured hand lifts and gently tilts the exact product from the reference image into soft sculpted light inside a ${atmosphereCue}, with a smooth close-up camera push-in preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'two_hand_hero_reveal',
    number: 112,
    name: 'Two-Hand Hero Reveal',
    descMy: 'လက်နှစ်ဖက်ဖွင့်ပြပြီး Product ကို အနီးကပ် မိတ်ဆက်သောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Product အမျိုးအစားအားလုံး (Clean Hands-Only Faceless Video များ)',
    bestForLabelEn: 'All Products Ideal for Clean Faceless Hand-Reveal Videos',
    buildPrompt: ({ atmosphereCue }) =>
      `Film a crisp faceless commercial where two hands smoothly part open to cradle and present the exact product in the reference image toward the camera inside a ${atmosphereCue}, keeping steady sharp focus while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'master_chef_showcase',
    number: 113,
    name: 'Master Chef Showcase',
    descMy: 'စားဖိုမှူးက မီးဖိုချောင်တွင် Product ကို ဂုဏ်ယူစွာ ပြသနေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['home', 'wellness'],
    bestForProfiles: ['home_kitchen', 'beverage_food'],
    bestForLabelMy: 'မီးဖိုချောင်အိုးခွက်၊ ဟင်းခတ်အမွှေးအကြိုင်၊ ဆော့စ်နှင့် အစားအသောက် Product များ',
    bestForLabelEn: 'Cookware, Kitchen Tools, Sauces, Spices & Gourmet Foods',
    buildPrompt: () =>
      `Create a vibrant culinary commercial where a charismatic smiling chef in a crisp white apron holds up the exact product from the reference image inside a warm sunlit gourmet kitchen, with smooth cinematic camera movement keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'skincare_specialist_demo',
    number: 114,
    name: 'Skincare Specialist Demo',
    descMy: 'အသားအရေကျွမ်းကျင်သူက Clinic Studio တွင် Product ကို ပြသခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Derma Skincare၊ Serum၊ Sunscreen၊ Collagen နှင့် ကျန်းမာရေးအလှကုန်များ',
    bestForLabelEn: 'Derma Skincare, Serums, Sunscreens & Clinical Wellness',
    buildPrompt: () =>
      `Present a trustworthy clinical-aesthetic commercial where a friendly skincare specialist in clean minimalist attire presents the exact product in the reference image inside a bright airy modern studio, with calm smooth camera framing preserving the original product design, logo, colors, and packaging accurately.`,
  },
  {
    id: 'barista_counter_pour',
    number: 115,
    name: 'Barista Counter Pour',
    descMy: 'Barista က ကော်ဖီဘားတွင် Product ကို နွေးထွေးစွာ မိတ်ဆက်ခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['home', 'wellness'],
    bestForProfiles: ['beverage_food', 'home_kitchen'],
    bestForLabelMy: 'ကော်ဖီမှုန့်၊ Matcha/Tea၊ ဓာတ်ဘူး/ခွက်နှင့် ကော်ဖီဖျော်စက်ပစ္စည်းများ',
    bestForLabelEn: 'Coffee, Matcha, Tea, Tumblers & Cafe Brewing Accessories',
    buildPrompt: () =>
      `Capture a warm artisanal coffee-bar scene where a friendly barista in a linen apron slides and showcases the exact product from the reference image across a sunlit wooden counter, with silky slow-motion focus keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'tech_reviewer_closeup',
    number: 116,
    name: 'Tech Reviewer Close-Up',
    descMy: 'Tech Reviewer က Studio စားပွဲတွင် Product ကို ကိုင်စစ်ပြသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['gadget', 'home'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'နားကြပ်၊ Power Bank၊ Smart Watch၊ ဖုန်းအပိုပစ္စည်းနှင့် Gadget များ',
    bestForLabelEn: 'Earbuds, Power Banks, Smartwatches & All Tech Gadgets',
    buildPrompt: () =>
      `Film a crisp modern tech-review commercial where a charismatic creator at a softly lit minimalist studio desk holds and turns the exact product in the reference image smoothly for the camera, preserving its exact original design, ports, logo, colors, and packaging without any distortion.`,
  },
  {
    id: 'makeup_artist_studio',
    number: 117,
    name: 'Makeup Artist Studio',
    descMy: 'မိတ်ကပ်ပညာရှင်က မှန်မီးရှေ့တွင် Product ကို ကိုင်ပြသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'Foundation၊ Lip Tint၊ Eyeshadow၊ Brush Set နှင့် Beauty Tool များ',
    bestForLabelEn: 'Foundations, Lip Tints, Makeup Palettes & Beauty Tools',
    buildPrompt: () =>
      `Create a glamorous backstage beauty clip where a stylish makeup artist in front of warm glowing vanity mirror lights holds up the exact product from the reference image proudly toward the camera, with smooth shallow-focus motion preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'artisan_workshop_pride',
    number: 118,
    name: 'Artisan Workshop Pride',
    descMy: 'လက်မှုပညာရှင်က အလုပ်ရုံနွေးနွေးတွင် Product ကို ဂုဏ်ယူစွာ ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['fashion', 'home', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'သားရေအိတ်/ဖိနပ်၊ Handmade ဖယောင်းတိုင်၊ လက်ဝတ်ရတနာနှင့် Craft Product များ',
    bestForLabelEn: 'Leather Goods, Handmade Candles, Jewelry & Craft Products',
    buildPrompt: () =>
      `Show a warm storytelling commercial where a skilled craftsman in a sunlit wooden artisan workshop gently inspects and presents the exact product in the reference image with quiet pride, using rich cinematic lighting while preserving the original product design, logo, colors, and packaging faithfully.`,
  },
  {
    id: 'traveler_scenic_hold',
    number: 119,
    name: 'Traveler Scenic Hold',
    descMy: 'ခရီးသွားတစ်ဦးက လှပသောရှုခင်းရှေ့တွင် Product ကို မြှောက်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Sunscreen၊ ခရီးဆောင်အိတ်/Power Bank၊ မျက်မှန်နှင့် Travel Essential များ',
    bestForLabelEn: 'Travel Skincare, Power Banks, Bags, Sunglasses & Outdoor Gear',
    buildPrompt: () =>
      `Film an inspiring golden-hour travel video where a smiling explorer standing before a breathtaking sunlit mountain and coastal view holds up the exact product from the reference image clearly in foreground focus, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'happy_pet_owner_moment',
    number: 120,
    name: 'Happy Pet Owner Moment',
    descMy: 'ချစ်စရာအိမ်မွေးတိရစ္ဆာန်ဘေးတွင် ပိုင်ရှင်က Product ကို ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['pet', 'home'],
    bestForProfiles: ['pet_care', 'home_kitchen'],
    bestForLabelMy: 'ကြောင်/ခွေး အစာ၊ Pet Shampoo၊ အရုပ်၊ အိမ်မွေးတိရစ္ဆာန်သုံးနှင့် အိမ်သန့်ရှင်းရေးပစ္စည်းများ',
    bestForLabelEn: 'Pet Food, Pet Grooming, Toys & Pet-Friendly Home Goods',
    buildPrompt: () =>
      `Capture a heartwarming home lifestyle scene where a cheerful pet owner sitting beside an adorable curious cat or puppy holds up the exact product in the reference image toward the camera in warm natural daylight, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 121-130: 3D Pixar-Style, Chibi & Cute Animated Characters
  {
    id: 'cute_3d_mascot_hug',
    number: 121,
    name: '3D Cute Mascot Hug',
    descMy: 'ချစ်စရာ 3D ကာတွန်း Mascot လေးက Product ကို ဖက်ပြနေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'home', 'pet', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'pet_care', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Viral TikTok Cute Ad များ၊ Skincare၊ Snack၊ Pet Care နှင့် Gift Product များ',
    bestForLabelEn: 'Viral Cute Ads, Skincare, Snacks, Pet Care & Gift Items',
    buildPrompt: () =>
      `Create a charming 3D animated commercial where an adorable glossy Pixar-style miniature mascot character joyfully hugs and presents the exact product from the reference image in bright playful studio light, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'tiny_3d_crew_lifting',
    number: 122,
    name: 'Tiny 3D Crew Lifting',
    descMy: '3D လူသေးလေးများစုပေါင်းပြီး Product ကို မ,တင်ပြသနေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['home', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Viral Creative Ad များ၊ အိမ်သုံးပစ္စည်း၊ Gadget၊ အစားအသောက်နှင့် Skincare များ',
    bestForLabelEn: 'Viral Miniature Ads, Home Goods, Tech, Snacks & Skincare',
    buildPrompt: () =>
      `Animate a delightful 3D miniature commercial where a cheerful team of tiny stylized 3D workers excitedly hoist and polish the giant exact product in the reference image onto a bright studio pedestal, while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'chibi_character_cheer',
    number: 123,
    name: 'Chibi Character Cheer',
    descMy: 'Chibi ကာတွန်းလေးက Product ဘေးတွင် ပျော်ရွှင်စွာ အားပေးနေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'K-Beauty/J-Beauty၊ ချိုချဉ်/Snack၊ Stationery နှင့် Cute Lifestyle Product များ',
    bestForLabelEn: 'K-Beauty, Snacks, Stationery & Cute Youth Lifestyle Goods',
    buildPrompt: () =>
      `Create an upbeat 3D commercial where an expressive cute chibi animated character hops excitedly beside the exact product from the reference image and points happily toward it with sparkling star accents, preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'pixar_style_chef_present',
    number: 124,
    name: 'Pixar-Style Chef Present',
    descMy: '3D ကာတွန်းစားဖိုမှူးလေးက Product ကို ဂုဏ်ယူစွာ တင်ဆက်ပြသခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['home', 'wellness'],
    bestForProfiles: ['beverage_food', 'home_kitchen'],
    bestForLabelMy: 'အစားအသောက်၊ ဟင်းခတ်ဆော့စ်၊ Snack နှင့် မီးဖိုချောင်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Food, Sauces, Snacks, Beverages & Kitchen Products',
    buildPrompt: () =>
      `Produce a charming 3D animated kitchen commercial where a cheerful Pixar-style miniature chef lifts a shiny cloche cover with a proud smile to unveil the exact product in the reference image in warm golden light, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'cute_fluffy_cat_curious',
    number: 125,
    name: 'Cute Fluffy Cat Curious',
    descMy: 'ချစ်စရာကြောင်လေးက Product ကို စိတ်ဝင်တစား ကြည့်ရှုနေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['pet', 'home', 'beauty', 'fashion'],
    bestForProfiles: ['pet_care', 'home_kitchen', 'skincare_beauty'],
    bestForLabelMy: 'ကြောင်စာ/ကြောင်သုံးပစ္စည်း၊ Cozy Home Item နှင့် Scroll-Stopping Cute Video များ',
    bestForLabelEn: 'Cat Supplies, Cozy Home Goods & Scroll-Stopping Cute Ads',
    buildPrompt: () =>
      `Create an irresistibly cute realistic video where a fluffy wide-eyed kitten tilts its head curiously and gently admires the exact product from the reference image sitting on a sunlit table, using soft shallow depth of field while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'playful_puppy_companion',
    number: 126,
    name: 'Playful Puppy Companion',
    descMy: 'ချစ်စရာခွေးပေါက်လေးက Product ဘေးတွင် မြူးထူးပျော်ရွှင်နေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['pet', 'home', 'wellness'],
    bestForProfiles: ['pet_care', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'ခွေးစာ/ခွေးသုံးပစ္စည်း၊ Pet Toy၊ အိမ်သန့်ရှင်းရေးနှင့် Family Lifestyle Item များ',
    bestForLabelEn: 'Dog Supplies, Pet Toys, Cleaning & Family Lifestyle Goods',
    buildPrompt: () =>
      `Film a joyful bright commercial where an adorable golden puppy wags its tail happily beside the exact product in the reference image on a clean sunlit wooden floor, with smooth warm camera motion keeping the original product completely intact, clean, and unchanged in design, logo, and colors.`,
  },
  {
    id: 'cute_bunny_meadow_hold',
    number: 127,
    name: 'Cute Bunny Meadow Hold',
    descMy: 'ယုန်ဖြူလေးက ပန်းခင်းထဲတွင် Product ကို ချစ်စရာကောင်းစွာ ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'Cruelty-Free/Gentle Skincare၊ Baby/Sensitive Care နှင့် Organic Product များ',
    bestForLabelEn: 'Gentle Skincare, Cruelty-Free Beauty, Baby & Organic Care',
    buildPrompt: () =>
      `Create a whimsical storybook commercial where a soft fluffy 3D white bunny in a sunlit pastel flower meadow gently stands beside and presents the exact product from the reference image, with dreamy camera motion keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'teddy_bear_cozy_present',
    number: 128,
    name: 'Teddy Bear Cozy Present',
    descMy: 'ဝက်ဝံရုပ်လေးက နွေးထွေးသောအလင်းအောက် Product ကို ပွေ့ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Gift Set၊ Baby Care၊ Night Skincare၊ အိပ်ရာသုံးနှင့် Cozy Gift Item များ',
    bestForLabelEn: 'Gift Sets, Baby Care, Sleep Care & Cozy Festive Presents',
    buildPrompt: () =>
      `Animate a heartwarming 3D commercial where an adorable plush teddy bear comes gently to life in warm fairy-lit bedroom glow and holds out the exact product in the reference image like a cherished gift, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'mini_3d_delivery_hero',
    number: 129,
    name: '3D Mini Delivery Hero',
    descMy: '3D Delivery ဇာတ်ကောင်လေးက Product ကို ပို့ဆောင်ပေးနေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['home', 'gadget', 'beauty', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Flash Sale / Fast Delivery TikTok Shop Product အားလုံး',
    bestForLabelEn: 'Flash Sale, Promo & Fast-Delivery TikTok Shop Campaigns',
    buildPrompt: () =>
      `Create a playful 3D animated spot where a cheerful miniature delivery character zips smoothly into frame on a cute scooter and proudly unveils the exact product from the reference image in bright studio lighting, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'miniature_painter_crew',
    number: 130,
    name: 'Miniature Painter Crew',
    descMy: '3D ပန်းချီဆရာသေးလေးများက Product ပတ်လည် အလှဆင်နေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Makeup၊ Colorful ဖက်ရှင်၊ Home Decor နှင့် Creative Launch Video များ',
    bestForLabelEn: 'Makeup, Colorful Fashion, Decor & Creative Storytelling Ads',
    buildPrompt: () =>
      `Animate a clever miniature-world commercial where tiny playful 3D artist characters brush shimmering sparkles onto the pedestal around the exact product in the reference image under crisp daylight studio lighting, leaving the original product design, logo, colors, and packaging spotless and unchanged.`,
  },

  // 131-140: Anime, Cyberpunk, Sci-Fi & Futuristic Characters
  {
    id: 'anime_heroine_sparkle',
    number: 131,
    name: 'Anime Heroine Sparkle',
    descMy: 'Anime မင်းသမီးလေးက တောက်ပသောအလင်းကြား Product ကို ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'ဂျပန်/ကိုရီးယား အလှကုန်၊ ဖက်ရှင်၊ Matcha/Drink နှင့် Gen-Z Viral Ad များ',
    bestForLabelEn: 'J-Beauty/K-Beauty, Cute Fashion, Drinks & Gen-Z Campaigns',
    buildPrompt: () =>
      `Create a vibrant cinematic anime-style commercial where a radiant anime heroine with wind-swept hair holds up the exact product from the reference image surrounded by soft shimmering starlight sparkles, preserving the exact realistic product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'cyberpunk_runner_hold',
    number: 132,
    name: 'Cyberpunk Runner Hold',
    descMy: 'Neon မြို့ပြထဲ Cyberpunk ဇာတ်ကောင်က Product ကို စတိုင်ကျကျ ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['gadget', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Gaming Gear၊ နားကြပ်၊ Streetwear၊ LED Gadget နှင့် Energy Drink များ',
    bestForLabelEn: 'Gaming Gear, Audio, Streetwear, LED Tech & Energy Drinks',
    buildPrompt: () =>
      `Film a sleek sci-fi commercial where a stylish cyberpunk character in a futuristic neon-lit rain street holds out the exact product in the reference image toward the camera, with crisp cinematic reflections preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'friendly_ai_robot_present',
    number: 133,
    name: 'Friendly AI Robot Present',
    descMy: 'ချစ်စရာ ခေတ်မီစက်ရုပ်လေးက Product ကို ညင်သာစွာ ကမ်းပေးနေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['gadget', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Smart Home စက်ပစ္စည်း၊ Tech Gadget၊ Beauty Device နှင့် ခေတ်မီအိမ်သုံးများ',
    bestForLabelEn: 'Smart Home Devices, Tech Gadgets & Modern Appliances',
    buildPrompt: () =>
      `Showcase a clean futuristic commercial where a sleek friendly white humanoid robot with glowing expressive eyes gently presents the exact product from the reference image in both hands inside a bright minimalist tech studio, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'astronaut_zero_g_float',
    number: 134,
    name: 'Astronaut Zero-G Float',
    descMy: 'အာကာသယာဉ်မှူးက လေထဲလွင့်မျောရင်း Product ကို ပြသနေသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'ဖိနပ်ပေါ့ပေါ့၊ Tech Gadget၊ Energy Drink နှင့် Futuristic Brand Campaign များ',
    bestForLabelEn: 'Lightweight Shoes, Tech, Energy Drinks & Space-Age Campaigns',
    buildPrompt: () =>
      `Create an epic cinematic commercial where a sleek astronaut floating weightlessly in soft cosmic starlight reaches gracefully toward the exact product in the reference image suspended clearly in foreground focus, preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'futuristic_cyborg_showcase',
    number: 135,
    name: 'Futuristic Cyborg Showcase',
    descMy: 'အနာဂတ် Cyborg မော်ဒယ်က Hologram အလင်းကြား Product ကို ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['gadget', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'High-Tech Beauty Device၊ Flagship ဖုန်း/နားကြပ်၊ မျက်မှန်နှင့် Sci-Fi Luxury များ',
    bestForLabelEn: 'Beauty Tech, Flagship Audio/Phones, Eyewear & Sci-Fi Luxury',
    buildPrompt: () =>
      `Present a high-fashion sci-fi commercial where a sleek porcelain-and-chrome futuristic android model holds the exact product from the reference image framed by soft holographic light rings, with a slow cinematic push-in preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'mecha_pilot_hangar',
    number: 136,
    name: 'Mecha Pilot Hangar',
    descMy: 'Sci-Fi ယာဉ်မှူးက ခေတ်မီအလင်းရောင်အောက် Product ကို မိတ်ဆက်ပြသခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Gaming Mouse/Keyboard၊ Power Bank၊ Sport Watch နှင့် Rugged Gadget များ',
    bestForLabelEn: 'Gaming Peripherals, Power Banks, Sport Watches & Rugged Gear',
    buildPrompt: () =>
      `Film a dramatic sci-fi spot where a confident futuristic pilot in sleek armor inside a backlit metallic hangar holds up the exact product in the reference image heroically toward the lens, with smooth cinematic camera motion keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'virtual_idol_stage',
    number: 137,
    name: 'Virtual Idol Stage',
    descMy: 'Virtual Idol ဇာတ်ကောင်က စင်မြင့်မီးရောင်အောက် Product ကို ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Trendy Makeup၊ ဖက်ရှင်အသုံးအဆောင်၊ Earbuds/Audio နှင့် K-Pop Style Brand များ',
    bestForLabelEn: 'Trendy Makeup, Youth Fashion, Audio & Pop-Idol Campaigns',
    buildPrompt: () =>
      `Create a dazzling pop-star commercial where a stylish stylized virtual idol under glittering pastel concert spotlights winks and holds up the exact product from the reference image clearly toward the camera, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'hologram_avatar_guide',
    number: 138,
    name: 'Hologram Avatar Guide',
    descMy: 'ခေတ်မီ Digital Avatar က Product ဘေးတွင် လက်ညှိုးထိုးမိတ်ဆက်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['gadget', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Smart Tech၊ Health Tracker၊ Electronic Appliance နှင့် Modern Explainer Ad များ',
    bestForLabelEn: 'Smart Tech, Trackers, Appliances & Futuristic Explainer Ads',
    buildPrompt: () =>
      `Showcase the exact product in the reference image on a sleek studio pedestal as a translucent glowing futuristic AI avatar figure appears gracefully beside it and gestures toward its design, with smooth camera orbit keeping the original product sharp and completely unchanged.`,
  },
  {
    id: 'gamer_streamer_desk',
    number: 139,
    name: 'Gamer Streamer Desk',
    descMy: 'RGB မီးရောင် Gaming စားပွဲတွင် Gamer က Product ကို ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['gadget', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Gaming Headphone/Keyboard၊ RGB Lamp၊ Energy Drink နှင့် Desk Setup Item များ',
    bestForLabelEn: 'Gaming Gear, Desk Accessories, LED Lights & Energy Drinks',
    buildPrompt: () =>
      `Capture a lively RGB-lit gaming studio scene where an enthusiastic young gamer wearing sleek headphones lifts and presents the exact product from the reference image clearly to the camera, keeping sharp focus and preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'retro_80s_synth_hero',
    number: 140,
    name: 'Retro 80s Synth Hero',
    descMy: 'Retro 80s စတိုင်ဇာတ်ကောင်က Neon အလင်းကြား Product ကို ပြသခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Retro မျက်မှန်/ဖက်ရှင်၊ Headphone၊ Sparkling Drink နှင့် Vintage Aesthetic များ',
    bestForLabelEn: 'Retro Eyewear, Headphones, Trendy Drinks & 80s Aesthetics',
    buildPrompt: () =>
      `Create a nostalgic 80s synthwave commercial where a cool retro character wearing reflective shades under glowing violet and cyan studio neon holds up the exact product in the reference image smoothly, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },

  // 141-150: Fantasy, Royal, Mythical & Dramatic Characters
  {
    id: 'fairy_wing_enchantment',
    number: 141,
    name: 'Fairy Wing Enchantment',
    descMy: 'နတ်သမီးငယ်လေးက မှော်အမှုန်အမွှားများကြား Product ကို ဝန်းရံပျံသန်းခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'ရေမွှေး၊ Glow Serum၊ လက်ဝတ်ရတနာနှင့် မှော်ဆန်သော Beauty Campaign များ',
    bestForLabelEn: 'Perfume, Glow Serums, Jewelry & Enchanted Beauty Ads',
    buildPrompt: () =>
      `Create a magical fairytale commercial where a graceful luminous miniature fairy with shimmering translucent wings flutters gently around the exact product from the reference image scattering soft golden pixie dust, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'royal_queen_velvet_hold',
    number: 142,
    name: 'Royal Queen Velvet Hold',
    descMy: 'တော်ဝင်မိဖုရားပုံစံ မော်ဒယ်က နန်းတွင်းအလင်းအောက် Product ကို ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Luxury ရေမွှေး၊ Anti-Aging Cream၊ လက်ဝတ်ရတနာနှင့် Royal Premium Brand များ',
    bestForLabelEn: 'Luxury Perfume, Anti-Aging Skincare, Jewelry & Royal Brands',
    buildPrompt: () =>
      `Present a regal luxury commercial where a poised queenly model in velvet royal attire holds the exact product in the reference image gracefully inside a warm candlelit palace hall, with a slow majestic camera push-in preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'wizard_magic_reveal',
    number: 143,
    name: 'Wizard Magic Reveal',
    descMy: 'မှော်ဆရာက လက်ဝှေ့ယမ်းပြီး Product ကို မှော်အလင်းဖြင့် ပေါ်လာစေခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'wellness_supplement', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'Wonder-Effect Product များ၊ Serum၊ Supplement၊ Aroma နှင့် Viral Hook Video များ',
    bestForLabelEn: 'Transformation Products, Serums, Supplements & Magic Hooks',
    buildPrompt: () =>
      `Film a cinematic fantasy reveal where a mysterious cloaked illusionist waves a hand through swirling glowing light rings to conjure the exact product from the reference image floating crisply at center frame, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'mermaid_ocean_offering',
    number: 144,
    name: 'Mermaid Ocean Offering',
    descMy: 'ရေသူမလေးက ကြည်လင်သောရေအောက်အလင်းကြား Product ကို မြှောက်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry'],
    bestForLabelMy: 'Hydrating/Marine Skincare၊ Pearl Jewelry၊ Collagen နှင့် Fresh Perfume များ',
    bestForLabelEn: 'Marine Skincare, Pearl Jewelry, Collagen & Aquatic Perfumes',
    buildPrompt: () =>
      `Create an ethereal underwater fantasy scene where an elegant mermaid bathed in shimmering turquoise sunbeams gracefully lifts the exact product in the reference image surrounded by tiny rising bubbles, keeping the original product crisp, intact, and completely unchanged in design, logo, and colors.`,
  },
  {
    id: 'golden_angel_halo',
    number: 145,
    name: 'Golden Angel Halo',
    descMy: 'ရွှေရောင်တောင်ပံ နတ်သမီးပုံစံက Product ကို နူးညံ့စွာ မြှောက်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Whitening/Radiant Skincare၊ ရေမွှေး၊ Bridal Jewelry နှင့် Pure Wellness များ',
    bestForLabelEn: 'Radiant Skincare, Perfume, Bridal Jewelry & Pure Wellness',
    buildPrompt: () =>
      `Capture a heavenly luminous commercial where a serene angelic figure with soft glowing white-gold wings gently cradles and elevates the exact product from the reference image in warm sunlit clouds, with a slow silky camera push-in preserving the original product design, logo, colors, and packaging perfectly.`,
  },
  {
    id: 'samurai_mist_silhouette',
    number: 146,
    name: 'Samurai Mist Silhouette',
    descMy: 'မြူခိုးကြား ဆာမူရိုင်းဇာတ်ကောင်က Product ကို ခမ်းနားစွာ ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Men Grooming/Perfume၊ နာရီ၊ ဂျပန်မီးဖိုချောင်ဓား/အိုးနှင့် Bold Tech Gear များ',
    bestForLabelEn: 'Men Grooming, Watches, Chef Knives, Japanese Goods & Bold Tech',
    buildPrompt: () =>
      `Create a cinematic atmospheric spot where a disciplined samurai figure standing amid soft backlit bamboo mist presents the exact product in the reference image steadily into warm spotlight, with crisp slow-motion focus preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'classic_gentleman_suit',
    number: 147,
    name: 'Classic Gentleman Suit',
    descMy: 'သပ်ရပ်သော Suit ဝတ် Gentleman က Product ကို ယုံကြည်မှုအပြည့် ပြသခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Men Perfume၊ နာရီ၊ သားရေပိုက်ဆံအိတ်/ခါးပတ်၊ Men Skincare နှင့် Gadget များ',
    bestForLabelEn: 'Men Perfume, Watches, Leather Goods, Grooming & Executive Tech',
    buildPrompt: () =>
      `Film a refined luxury commercial where a sharply tailored classic gentleman in a dark bespoke suit holds out the exact product from the reference image with poised confidence inside a warm architectural lounge, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'ballerina_graceful_spin',
    number: 148,
    name: 'Ballerina Graceful Spin',
    descMy: 'ဘဲလေးအကမယ်က နူးညံ့စွာလှည့်ကရင်း Product ကို ဖော်ပြသောပုံစံ',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'ရေမွှေး၊ Silky Skincare၊ ဖက်ရှင်အဝတ်အထည်နှင့် Elegant Lifestyle Brand များ',
    bestForLabelEn: 'Perfume, Silky Skincare, Fashion & Graceful Editorial Ads',
    buildPrompt: () =>
      `Capture a poetic slow-motion commercial where an elegant ballerina in flowing pastel tulle spins gracefully across a sunlit stage and holds out the exact product in the reference image in luminous focus, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'superhero_power_landing',
    number: 149,
    name: 'Superhero Power Landing',
    descMy: 'စူပါဟီးရိုးဇာတ်ကောင်က အားမာန်အပြည့်ဖြင့် Product ကို ကိုင်ပြခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['gadget', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Fast Charger/Power Gadget၊ Energy Drink၊ Sport Supplement နှင့် Action Product များ',
    bestForLabelEn: 'Power Tech, Energy Drinks, Sport Supplements & Action Gear',
    buildPrompt: () =>
      `Create a blockbuster action commercial where a heroic stylized superhero lands smoothly with dramatic backlit energy shockwaves and holds up the exact product from the reference image triumphantly toward the camera, keeping the original product intact, sharp, and completely unchanged.`,
  },
  {
    id: 'mythical_phoenix_guardian',
    number: 150,
    name: 'Mythical Phoenix Guardian',
    descMy: 'ရွှေမီးငှက် ဇာတ်ကောင်က တောက်ပသောအလင်းဖြင့် Product ကို ဝန်းရံပြသခြင်း',
    styleCategory: 'character_showcase',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'Signature Luxury Launch၊ ရေမွှေး၊ Energy/Premium Supplement နှင့် Epic Hero Video များ',
    bestForLabelEn: 'Signature Launches, Luxury Perfume, Energy & Epic Hero Spots',
    buildPrompt: () =>
      `Produce a breathtaking fantasy commercial where a radiant mythical golden phoenix swoops gracefully in slow motion behind the exact product in the reference image leaving trails of warm glowing embers, while the camera pushes in smoothly and the original product design, logo, colors, and packaging remain completely unchanged.`,
  },
];
