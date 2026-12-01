import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type ComedyPromptStyleId =
  | 'jaw_drop_cartoon_shock'
  | 'dramatic_soap_opera_zoom'
  | 'overdramatic_faint_catch'
  | 'jealous_neighbor_peek'
  | 'dramatic_wind_hair_fail'
  | 'instant_glow_sunglasses'
  | 'wallet_flying_away'
  | 'spit_take_coffee_surprise'
  | 'slow_mo_epic_trip_save'
  | 'crying_happy_tears_flood'
  | 'cat_knocking_off_table_nope'
  | 'dog_wearing_boss_shades'
  | 'judgy_cat_stare_approval'
  | 'squirrel_heist_sneak'
  | 'pigeon_gang_admiration'
  | 'hamster_tiny_gym_lift'
  | 'penguin_waddle_delivery'
  | 'monkey_selfie_photobomb'
  | 'owl_head_spin_curiosity'
  | 'duck_parade_march'
  | 'sleepy_monday_instant_awake'
  | 'boring_meeting_secret_flex'
  | 'mom_slipper_dodge_save'
  | 'couple_tug_of_war_fight'
  | 'roommate_stealth_borrow'
  | 'messy_room_instant_tidy'
  | 'late_for_work_rush_grab'
  | 'gym_bro_tiny_struggle'
  | 'grandma_tiktok_dancer'
  | 'dad_joke_proud_thumbsup'
  | 'museum_laser_heist_parody'
  | 'red_carpet_paparazzi_product'
  | 'alien_ufo_beam_review'
  | 'time_traveler_future_warning'
  | 'medieval_knight_holy_grail'
  | 'detective_magnifying_glass_clue'
  | 'cooking_show_disaster_rescue'
  | 'action_hero_explosion_walk'
  | 'courtroom_judge_gavel_win'
  | 'weather_reporter_storm_demo'
  | 'expectation_vs_reality_win'
  | 'angel_devil_shoulder_debate'
  | 'robot_malfunction_love'
  | 'ghost_roommate_fan'
  | 'magic_trick_gone_funny'
  | 'office_chair_spin_reveal'
  | 'tiny_hands_funny_demo'
  | 'crowd_faint_domino_effect'
  | 'trophy_podium_overcelebration'
  | 'mic_drop_comedy_finale';

export interface ComedyReadyMadePromptStyle {
  id: ComedyPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'comedy_funny';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const COMEDY_READY_MADE_PROMPT_STYLES: ComedyReadyMadePromptStyle[] = [
  // 251-260: Exaggerated Reactions & Shocked Comedy
  {
    id: 'jaw_drop_cartoon_shock',
    number: 251,
    name: 'Jaw-Drop Cartoon Shock',
    descMy: 'Product ကိုမြင်ပြီး မေးရိုးပြုတ်မတတ် အံ့ဩသွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'gadget', 'home', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'home_kitchen', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Viral TikTok ပစ္စည်းအားလုံးနှင့် Wow-Factor Product များ',
    bestForLabelEn: 'All Viral TikTok & Wow-Factor Products',
    buildPrompt: () =>
      `A hilarious expressive character sees the exact product from the reference image on a bright tabletop and reacts with an exaggerated cartoon-like jaw-drop, wide eyes, and playful double-take while holding it up proudly, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'dramatic_soap_opera_zoom',
    number: 252,
    name: 'Soap Opera Triple Zoom',
    descMy: 'ဒရာမာဇာတ်လမ်းတွဲလို ကင်မရာ ၃ ခါဆက်တိုက် Zoom ဆွဲပြီး အံ့ဩပြသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'အလှကုန်၊ ဖက်ရှင်နှင့် ဒရာမာဟာသ Viral ကြော်ငြာများ',
    bestForLabelEn: 'Beauty, Fashion & Melodrama Parody Ads',
    buildPrompt: () =>
      `A comedic melodramatic soap-opera parody scene with rapid triple dramatic zoom-ins on a gasping character dramatically unveiling the exact product from the reference image in warm living-room light, faithfully preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'overdramatic_faint_catch',
    number: 253,
    name: 'Overdramatic Faint Catch',
    descMy: 'Product ကိုသဘောကျလွန်းလို့ မူးမေ့လဲကျချင်ယောင်ဆောင်သော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'ရေမွှေး၊ အလှကုန်၊ ဖက်ရှင်နှင့် လက်ဆောင်ပစ္စည်းများ',
    bestForLabelEn: 'Perfume, Cosmetics, Fashion & Gift Items',
    buildPrompt: () =>
      `A funny theatrical character smells or admires the exact product from the reference image, puts the back of their hand to their forehead, and comically swoons backward onto a plush sofa while still lovingly protecting the product in the air, keeping its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'jealous_neighbor_peek',
    number: 254,
    name: 'Jealous Neighbor Binoculars',
    descMy: 'အိမ်နီးချင်းက မှန်ပြောင်းနဲ့ချောင်းကြည့်ပြီး မနာလိုဖြစ်နေသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['home', 'gadget', 'fashion', 'beauty', 'pet'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'fashion_apparel', 'general'],
    bestForLabelMy: 'အိမ်သုံးပစ္စည်း၊ ဖက်ရှင်၊ Gadget နှင့် ခေတ်မီပစ္စည်းများ',
    bestForLabelEn: 'Home Gear, Fashion, Gadgets & Flex Items',
    buildPrompt: () =>
      `A cheerful character casually enjoys the exact product from the reference image by a sunny window while a comically jealous neighbor peeks over the hedge with oversized binoculars in exaggerated envy, keeping the exact product design, packaging, colors, and logos completely unchanged.`,
  },
  {
    id: 'dramatic_wind_hair_fail',
    number: 255,
    name: 'Dramatic Wind Hair Fail',
    descMy: 'ကြော်ငြာမင်းသား/မင်းသမီးလို လေတိုက်ဟန်လုပ်ရင်း ဆံပင်တွေရှုပ်ပွသွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Haircare၊ အလှကုန်၊ ဖက်ရှင်နှင့် ကြော်ငြာ Parody များ',
    bestForLabelEn: 'Haircare, Beauty, Fashion & Ad Parodies',
    buildPrompt: () =>
      `A funny commercial parody where a confident character strikes a glamorous pose holding the exact product from the reference image as an overly strong studio fan hilariously blows their hair across their face while they keep smiling proudly, preserving the exact product design, colors, and logos intact and unchanged.`,
  },
  {
    id: 'instant_glow_sunglasses',
    number: 256,
    name: 'Blinding Glow Sunglasses',
    descMy: 'Product တောက်ပလွန်းလို့ နေကာမျက်မှန်အမြန်တပ်ရသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Brightening Skincare၊ သန့်ရှင်းရေးပစ္စည်း၊ လက်ဝတ်ရတနာနှင့် Tech',
    bestForLabelEn: 'Brightening Skincare, Cleaning, Jewelry & Tech',
    buildPrompt: () =>
      `A comedic character opens a box revealing the exact product from the reference image emitting a humorous golden comic shimmer so bright that everyone nearby frantically puts on dark sunglasses and grins, keeping the exact product appearance, colors, and logos faithfully unchanged.`,
  },
  {
    id: 'wallet_flying_away',
    number: 257,
    name: 'Flying Wallet Impulse Buy',
    descMy: 'Product ကိုမြင်တာနဲ့ ပိုက်ဆံအိတ်က အလိုလိုပျံထွက်သွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home', 'wellness', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Impulse-Buy ဖြစ်စေသော TikTok Shop ပစ္စည်းအားလုံး',
    bestForLabelEn: 'All Impulse-Buy TikTok Shop Products',
    buildPrompt: () =>
      `A playful shopper looks at the exact product from the reference image on a display table as their cartoon-like fluttering wallet comically grows tiny paper wings and leaps right out of their pocket toward the product, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'spit_take_coffee_surprise',
    number: 258,
    name: 'Coffee Spit-Take Surprise',
    descMy: 'ကော်ဖီသောက်နေရင်း Product ကိုမြင်ပြီး အံ့ဩတကြီး ဖြစ်သွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'home_kitchen', 'general'],
    bestForLabelMy: 'ဈေးတန်ပစ္စည်း၊ Gadget၊ အိမ်သုံးနှင့် Viral Deal များ',
    bestForLabelEn: 'Value Deals, Gadgets, Home & Viral Finds',
    buildPrompt: () =>
      `A hilarious breakfast-table comedy shot where a character taking a sip of morning coffee suddenly spots the exact product from the reference image, freezes with wide shocked eyes and puffed cheeks, and enthusiastically points at it, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'slow_mo_epic_trip_save',
    number: 259,
    name: 'Epic Slow-Mo Catch Save',
    descMy: 'ချော်လဲမလိုဖြစ်နေပေမဲ့ Product ကို အသည်းအသန် Slow-Mo ဖမ်းကယ်လိုက်သော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['gadget', 'beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'တန်ဖိုးရှိပစ္စည်း၊ Gadget၊ အလှကုန်နှင့် ဖန်ပုလင်းပစ္စည်းများ',
    bestForLabelEn: 'Gadgets, Glass Bottles, Skincare & Prized Items',
    buildPrompt: () =>
      `An absurdly epic slow-motion comedy dive where a clumsy character trips over a rug yet heroically catches the exact product from the reference image millimeters above the floor with a triumphant cheeky grin, keeping the exact product shape, colors, and logos intact and unchanged.`,
  },
  {
    id: 'crying_happy_tears_flood',
    number: 260,
    name: 'Overjoyed Happy Tears',
    descMy: 'Product ကိုပိုင်ဆိုင်ရလို့ ဝမ်းသာလွန်းပြီး တစ်ရှူးဘူးလိုက် ငိုပြသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'general'],
    bestForLabelMy: 'အရမ်းကြိုက်ကြသော Beauty၊ Fashion၊ Snack နှင့် Gift များ',
    bestForLabelEn: 'Beloved Beauty, Fashion, Snacks & Gifts',
    buildPrompt: () =>
      `A comically emotional character hugs the exact product from the reference image while playfully dabbing exaggerated happy tears with a giant stack of tissues like an award-show winner, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 261-270: Funny Animals & Pet Comedy
  {
    id: 'cat_knocking_off_table_nope',
    number: 261,
    name: 'Cat Table Push Twist',
    descMy: 'ကြောင်လေးက စားပွဲပေါ်က Product ကိုတွန်းချမလိုလုပ်ပြီးမှ ပြန်ဖက်ထားလိုက်သော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['pet', 'home', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['pet_care', 'home_kitchen', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Pet ပစ္စည်း၊ အိမ်သုံး၊ အလှကုန်နှင့် ချစ်စရာ Viral Video များ',
    bestForLabelEn: 'Pet Care, Home, Beauty & Cute Viral Clips',
    buildPrompt: () =>
      `A mischievous fluffy cat slowly reaches a paw to push the exact product from the reference image toward a table edge while staring straight at the camera, then hilariously pauses, sniffs it, and gently hugs it instead, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'dog_wearing_boss_shades',
    number: 262,
    name: 'Cool Dog Boss Approval',
    descMy: 'နေကာမျက်မှန်တပ်ထားတဲ့ ခွေးလေးက Product ကို ခေါင်းညိတ်အတည်ပြုသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['pet', 'fashion', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['pet_care', 'fashion_apparel', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Pet ပစ္စည်း၊ ဖက်ရှင်၊ Gadget နှင့် ဟာသ Brand Mascot',
    bestForLabelEn: 'Pet Products, Fashion, Tech & Cool Mascot Clips',
    buildPrompt: () =>
      `A hilarious cool dog wearing tiny dark sunglasses sits like a boss at a sunlit desk beside the exact product from the reference image, lowering its shades to give a confident approving nod toward the camera, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'judgy_cat_stare_approval',
    number: 263,
    name: 'Judgy Cat Side-Eye',
    descMy: 'မျက်စောင်းထိုးတတ်တဲ့ ကြောင်က Product ကိုကြည့်ပြီးမှ သဘောကျသွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['pet', 'beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['pet_care', 'skincare_beauty', 'home_kitchen', 'general'],
    bestForLabelMy: 'ကြောင်ချစ်သူ Audience၊ Beauty၊ Home နှင့် Pet Product များ',
    bestForLabelEn: 'Cat-Lover Viral Clips, Beauty, Home & Pet Items',
    buildPrompt: () =>
      `A grumpy-looking chubby cat gives an intense suspicious side-eye to the exact product from the reference image placed in front of it, then hilariously melts into a happy purring face leaning affectionately against it, keeping the exact product design, colors, and logos intact and unchanged.`,
  },
  {
    id: 'squirrel_heist_sneak',
    number: 264,
    name: 'Sneaky Squirrel Heist',
    descMy: 'ရှဉ့်လေးက သူခိုးလိုခြေဖျားထောက်ပြီး Product ကိုခိုးယူဖို့ ချောင်းနေသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['wellness', 'home', 'beauty', 'pet', 'fashion'],
    bestForProfiles: ['beverage_food', 'wellness_supplement', 'pet_care', 'general'],
    bestForLabelMy: 'မုန့်၊ သောက်စရာ၊ သဘာဝပစ္စည်းနှင့် Outdoor Product များ',
    bestForLabelEn: 'Snacks, Drinks, Natural Products & Outdoor Goods',
    buildPrompt: () =>
      `A comedic backyard scene where a cheeky squirrel tiptoes dramatically like a tiny spy behind a flowerpot toward the exact product from the reference image on a picnic table, peeking out with wide excited eyes, while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'pigeon_gang_admiration',
    number: 265,
    name: 'Pigeon Squad Admiration',
    descMy: 'ခိုအုပ်စုကြီးက လမ်းပေါ်က Product ကို ဝိုင်းအုံပြီး အံ့ဩတကြီး ကြည့်နေသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['fashion', 'gadget', 'wellness', 'home', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'general'],
    bestForLabelMy: 'Streetwear၊ ဖိနပ်၊ မုန့်နှင့် မြို့ပြဟာသ ကြော်ငြာများ',
    bestForLabelEn: 'Streetwear, Sneakers, Snacks & Urban Comedy Ads',
    buildPrompt: () =>
      `A hilarious city park bench scene where a tiny squad of curious pigeons gathers in a neat semicircle around the exact product from the reference image, tilting their heads in unison with comic admiration, keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hamster_tiny_gym_lift',
    number: 266,
    name: 'Tiny Hamster Power Lift',
    descMy: 'ဟမ်းစတားလေးက Product ကို အလေးမသလို အားစိုက်ပြီး ဂုဏ်ယူပြနေသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['wellness', 'beauty', 'gadget', 'pet'],
    bestForProfiles: ['wellness_supplement', 'skincare_beauty', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'အားဆေး၊ Fitness ပစ္စည်း၊ Mini Gadget နှင့် Skincare',
    bestForLabelEn: 'Supplements, Fitness, Mini Gadgets & Skincare',
    buildPrompt: () =>
      `An adorable fluffy hamster wearing a tiny comical sweatband playfully stands beside the exact product from the reference image on a mini gym mat, flexing its tiny paws in proud celebration, while keeping the exact product design, colors, and logos faithfully unchanged.`,
  },
  {
    id: 'penguin_waddle_delivery',
    number: 267,
    name: 'Penguin Waddle Express',
    descMy: 'ပင်ဂွင်းလေးက Product ကို ယိုင်တိယိုင်တိုင် အပြေးအလွှား လာပို့ပေးသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget', 'fashion'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'home_kitchen', 'general'],
    bestForLabelMy: 'အေးမြသောသောက်စရာ၊ Cooling Skincare၊ Delivery Promo များ',
    bestForLabelEn: 'Cold Drinks, Cooling Skincare & Delivery Promos',
    buildPrompt: () =>
      `A charming comical penguin wearing a tiny delivery cap waddles enthusiastically along a bright clean floor pushing a miniature shiny cart carrying the exact product from the reference image right up to the camera, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'monkey_selfie_photobomb',
    number: 268,
    name: 'Cheeky Monkey Photobomb',
    descMy: 'မျောက်လေးက Product ဘေးမှာ ရယ်စရာမျက်နှာပေးနဲ့ Selfie ဝင်ရိုက်သော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'general'],
    bestForLabelMy: 'ခရီးသွားပစ္စည်း၊ နေကာမျက်မှန်၊ ဖုန်းပစ္စည်းနှင့် Viral Reel',
    bestForLabelEn: 'Travel Gear, Sunglasses, Phone Tech & Viral Reels',
    buildPrompt: () =>
      `A funny tropical outdoor scene where a cheerful cheeky monkey pops into frame right beside the exact product from the reference image, flashing a huge goofy grin and peace-sign attitude like a playful photobomb, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'owl_head_spin_curiosity',
    number: 269,
    name: 'Owl Head-Tilt Curiosity',
    descMy: 'ဇီးကွက်လေးက Product ကိုကြည့်ပြီး ခေါင်းကိုတစ်ပတ်လည်မတတ် စောင်းကြည့်နေသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Smart Gadget၊ ညသုံး Skincare၊ အိပ်စက်ခြင်းနှင့် Home Decor',
    bestForLabelEn: 'Smart Tech, Night Skincare, Sleep & Home Decor',
    buildPrompt: () =>
      `A wide-eyed fluffy owl perched on a cozy wooden desk hilariously tilts its head almost completely upside down in comical fascination while inspecting the exact product from the reference image, faithfully preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'duck_parade_march',
    number: 270,
    name: 'Duckling March Parade',
    descMy: 'ဘဲကလေးတွေတန်းစီပြီး Product ကို ဘုရင်တစ်ပါးလို ချီတက်အလေးပြုသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'home', 'pet', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'pet_care', 'general'],
    bestForLabelMy: 'Bath & Body၊ အိမ်သုံး၊ ကလေး/Pet နှင့် ချစ်စရာပစ္စည်းများ',
    bestForLabelEn: 'Bath & Body, Home Goods, Cute & Pet Products',
    buildPrompt: () =>
      `A delightful comedy parade of fluffy yellow ducklings marching in a neat funny line around the exact product from the reference image displayed on a bright bathroom or tabletop pedestal like royalty, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 271-280: Everyday Relatable Life & Office/Home Comedy
  {
    id: 'sleepy_monday_instant_awake',
    number: 271,
    name: 'Sleepy Monday Wake-Up',
    descMy: 'တနင်္လာနေ့ အိပ်ချင်မူးတူး ဇွန်ဘီပုံစံကနေ Product သုံးလိုက်တာနဲ့ ချက်ချင်းလန်းဆန်းသွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['wellness', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['beverage_food', 'wellness_supplement', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'ကော်ဖီ၊ Energy Drink၊ မနက်ခင်း Skincare နှင့် အားဆေး',
    bestForLabelEn: 'Coffee, Energy Drinks, Morning Skincare & Supplements',
    buildPrompt: () =>
      `A relatable comedy transformation where a hilariously groggy messy-haired Monday morning character shuffles like a sleepy zombie until picking up the exact product from the reference image, instantly snapping into sparkling bright-eyed joyful energy, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'boring_meeting_secret_flex',
    number: 272,
    name: 'Boring Meeting Secret Flex',
    descMy: 'ပျင်းစရာအစည်းအဝေးထဲမှာ Product ထုတ်သုံးရင်း တစ်ခန်းလုံး ဝိုင်းကြည့်ခံရသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['gadget', 'home', 'wellness', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'fashion_apparel', 'general'],
    bestForLabelMy: 'ရုံးသုံး Gadget၊ Tumbler၊ Snack၊ Lip Balm နှင့် Accessory',
    bestForLabelEn: 'Office Tech, Tumblers, Snacks, Lip Care & Accessories',
    buildPrompt: () =>
      `In a hilariously dull office meeting where coworkers are half-asleep, one cheeky employee casually pulls out the exact product from the reference image and everyone at the conference table suddenly leans in with amazed wide eyes, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mom_slipper_dodge_save',
    number: 273,
    name: 'Strict Mom Approval Twist',
    descMy: 'အမေက မျက်မှောင်ကြုတ်ပြီး လာစစ်ဆေးပေမဲ့ Product ကိုမြင်တော့ ပြုံးပြီးချီးကျူးသွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['home', 'beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fashion_apparel', 'general'],
    bestForLabelMy: 'အိမ်သုံး၊ မီးဖိုချောင်၊ အဝတ်အစားနှင့် တန်ဖိုးသင့်ပစ္စည်းများ',
    bestForLabelEn: 'Home, Kitchen, Apparel & Practical Value Picks',
    buildPrompt: () =>
      `A funny relatable family skit where a skeptical mom walks in with hands on hips ready to scold an online shopping delivery, inspects the exact product from the reference image, and immediately breaks into an impressed approving smile and claims it for herself, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'couple_tug_of_war_fight',
    number: 274,
    name: 'Couple Product Tug-of-War',
    descMy: 'စုံတွဲနှစ်ယောက် Product ကို ငါသုံးမယ် နင်သုံးမယ် ဟာသဆန်ဆန် လုနေကြသောပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['home', 'gadget', 'beauty', 'wellness', 'fashion'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'skincare_beauty', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Unisex Skincare၊ မုန့်၊ Gadget၊ Hoodie နှင့် အိမ်သုံးပစ္စည်း',
    bestForLabelEn: 'Unisex Skincare, Snacks, Tech, Hoodies & Home Goods',
    buildPrompt: () =>
      `A playful laughing couple has a hilarious dramatic tug-of-war over the exact product from the reference image in a bright living room, making goofy determined faces over who gets to use it first while keeping the exact product design, colors, and logos completely intact and unchanged.`,
  },
  {
    id: 'roommate_stealth_borrow',
    number: 275,
    name: 'Roommate Ninja Borrow',
    descMy: 'အခန်းဖော်က နင်ဂျာလိုတိတ်တဆိတ်လာပြီး Product ကိုခိုးသုံးနေတုန်း မိသွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'fragrance_jewelry', 'electronics_gadget'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ မုန့်၊ နားကြပ်နှင့် လူကြိုက်များပစ္စည်းများ',
    bestForLabelEn: 'Skincare, Perfume, Snacks, Earbuds & Must-Haves',
    buildPrompt: () =>
      `A hilarious dorm comedy scene where a sneaky roommate tiptoes in slow motion trying to secretly borrow the exact product from the reference image off a desk, freezes in guilty panic when the lights flick on, and gives an awkward grin, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'messy_room_instant_tidy',
    number: 276,
    name: 'Chaos-to-Calm Comedy Snap',
    descMy: 'ရှုပ်ပွနေတဲ့အခန်းထဲမှာ Product ကိုကိုင်ပြီး လက်ဖျောက်တီးလိုက်တာနဲ့ အကုန်သပ်ရပ်သွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['home', 'beauty', 'fashion', 'gadget'],
    bestForProfiles: ['home_kitchen', 'fashion_apparel', 'skincare_beauty', 'general'],
    bestForLabelMy: 'သန့်ရှင်းရေးပစ္စည်း၊ Organizer၊ အိမ်သုံးနှင့် Ready-to-Go ပစ္စည်း',
    bestForLabelEn: 'Cleaning Tools, Organizers, Home & Quick-Fix Gear',
    buildPrompt: () =>
      `A funny exhausted character standing amid a comically chaotic cluttered room holds up the exact product from the reference image, snaps their fingers with a smug wink, and watches the whole room magically turn spotless while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'late_for_work_rush_grab',
    number: 277,
    name: 'Late For Work Door Dash',
    descMy: 'အလုပ်နောက်ကျလို့ ပြေးထွက်သွားပြီးမှ Product ကိုမေ့ကျန်လို့ ပြန်ပြေးယူသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'နေ့စဉ်မပါမဖြစ် အိတ်၊ နားကြပ်၊ ရေမွှေး၊ နှုတ်ခမ်းနီနှင့် Tumbler',
    bestForLabelEn: 'Daily Essentials, Bags, Earbuds, Perfume & Tumblers',
    buildPrompt: () =>
      `A frantic comedic commuter rushes out the front door late for work with toast in hand, screeches to a cartoon halt, sprints back inside just to grab the exact product from the reference image, and kisses it happily before dashing out, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'gym_bro_tiny_struggle',
    number: 278,
    name: 'Gym Bro Comedic Flex',
    descMy: 'ကြွက်သားကြီးနဲ့ Gym သမားက Product ကို အလေးမသလို ဟန်ရေးပြနေသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['wellness', 'gadget', 'beauty', 'fashion'],
    bestForProfiles: ['wellness_supplement', 'beverage_food', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Protein/Supplement၊ အားကစားပစ္စည်း၊ Skincare နှင့် Mini Product',
    bestForLabelEn: 'Supplements, Gym Gear, Skincare & Lightweight Items',
    buildPrompt: () =>
      `A hilarious over-the-top muscular gym character dramatizes lifting the lightweight exact product from the reference image with intense exaggerated effort before bursting into a cheerful playful flex and thumbs-up, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'grandma_tiktok_dancer',
    number: 279,
    name: 'Cool Grandma Trend Dance',
    descMy: 'ခေတ်မီအဘွားက Product ကိုကိုင်ပြီး TikTok အက ကပြနေသော ရယ်စရာပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'home_kitchen', 'general'],
    bestForLabelMy: 'လူတိုင်းကြိုက်မည့် Viral ဖက်ရှင်၊ အိမ်သုံး၊ အလှကုန်နှင့် မုန့်',
    bestForLabelEn: 'Mass-Appeal Fashion, Home, Beauty & Viral Snacks',
    buildPrompt: () =>
      `A super cool stylish grandma wearing trendy sunglasses happily dances an energetic playful TikTok groove in a sunlit living room while proudly showing off the exact product from the reference image to the camera, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'dad_joke_proud_thumbsup',
    number: 280,
    name: 'Proud Dad Infomercial Pose',
    descMy: 'အဖေကြီးက ၉၀ ခုနှစ် TV ကြော်ငြာစတိုင်နဲ့ ရယ်စရာကောင်းအောင် လက်မထောင်ပြသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['home', 'gadget', 'wellness', 'fashion', 'pet'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'general', 'pet_care'],
    bestForLabelMy: 'အိမ်သုံးကိရိယာ၊ Gadget၊ မီးဖိုချောင်နှင့် နေ့စဉ်သုံးပစ္စည်း',
    bestForLabelEn: 'Home Tools, Gadgets, Kitchen & Practical Finds',
    buildPrompt: () =>
      `A hilarious retro 90s infomercial parody where a cheesy smiling dad in a polo shirt holds up the exact product from the reference image, flashes an overly enthusiastic double thumbs-up with a twinkling comic tooth-sparkle wink, faithfully preserving the exact product design, colors, and logos unchanged.`,
  },

  // 281-290: Absurd Parody, Movie Spoof & Surreal Comedy
  {
    id: 'museum_laser_heist_parody',
    number: 281,
    name: 'Laser Heist Spy Parody',
    descMy: 'သူလျှိုက လေဆာတန်းတွေကြား ဟာသဆန်ဆန် တွားသွားပြီး Product ကိုလှမ်းယူသောပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Limited Edition ပစ္စည်း၊ ရေမွှေး၊ Gadget နှင့် ဖက်ရှင်',
    bestForLabelEn: 'Limited Editions, Perfume, Tech & Fashion',
    buildPrompt: () =>
      `A hilarious spy-movie heist parody where a clumsy secret agent in comical black gear awkwardly contorts around glowing red museum laser beams just to excitedly snag the exact product from the reference image off a spotlighted pedestal, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'red_carpet_paparazzi_product',
    number: 282,
    name: 'Paparazzi Product Celebrity',
    descMy: 'လူကိုမရိုက်ဘဲ Product ကိုပဲ ကင်မရာမီးတဖျပ်ဖျပ်နဲ့ Paparazzi တွေဝိုင်းရိုက်နေသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'ဖက်ရှင်၊ ဖိနပ်၊ အိတ်၊ အလှကုန်နှင့် Hero Launch Product',
    bestForLabelEn: 'Fashion, Shoes, Bags, Beauty & Hero Launches',
    buildPrompt: () =>
      `A funny red-carpet comedy where a celebrity poses dramatically, yet the entire crowd of excited paparazzi comically ignores the celebrity and swarms with flashing cameras around the exact product from the reference image sitting on a velvet cushion, keeping its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'alien_ufo_beam_review',
    number: 283,
    name: 'UFO Alien Curious Beam',
    descMy: 'ဂြိုဟ်သား UFO က Product ကို အလင်းတန်းနဲ့စုပ်ယူကြည့်ပြီး လက်မထောင်ပြန်ချပေးသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['gadget', 'beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'beverage_food', 'general'],
    bestForLabelMy: 'ထူးခြားဆန်းသစ်သော Gadget၊ Beauty နှင့် Sci-Fi ဟာသကြော်ငြာ',
    bestForLabelEn: 'Innovative Gadgets, Beauty & Sci-Fi Comedy Ads',
    buildPrompt: () =>
      `A playful nighttime backyard comedy where a cute cartoonish glowing UFO beams up the exact product from the reference image in a sparkling tractor light, pauses as a tiny friendly alien peeks out giving an enthusiastic thumbs-up, and gently sets it back down with its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'time_traveler_future_warning',
    number: 284,
    name: 'Time Traveler Approval',
    descMy: 'အနာဂတ်ကလာတဲ့ ခရီးသွားက ဒီ Product ကိုသာရွေးပါဆိုပြီး အလောတကြီး ညွှန်ပြသွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['gadget', 'beauty', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'wellness_supplement', 'general'],
    bestForLabelMy: 'Tech Gadget၊ Anti-Aging Skincare နှင့် Smart Home ပစ္စည်း',
    bestForLabelEn: 'Tech Gadgets, Skincare & Smart Home Products',
    buildPrompt: () =>
      `A comedic sci-fi skit where a quirky goggles-wearing time traveler bursts out of a sparkling blue portal into a normal kitchen, urgently points both hands at the exact product from the reference image with an ecstatic nod, and hops back into the portal, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'medieval_knight_holy_grail',
    number: 285,
    name: 'Knight Sacred Discovery',
    descMy: 'သံချပ်ကာဝတ် သူရဲကောင်းက Product ကို ရတနာကြီးလို ဒူးထောက်မြှောက်ပြသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['home', 'wellness', 'beauty', 'gadget', 'fashion'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Tumbler၊ သောက်စရာ၊ အလှကုန်နှင့် Hero Product အားလုံး',
    bestForLabelEn: 'Tumblers, Drinks, Skincare & Legendary Hero Items',
    buildPrompt: () =>
      `A hilarious fantasy spoof where a shiny medieval knight in full armor kneels dramatically inside an ordinary sunlit bedroom, lifting the exact product from the reference image skyward like a legendary treasure under a comedic beam of light, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'detective_magnifying_glass_clue',
    number: 286,
    name: 'Clueless Detective Clue',
    descMy: 'စုံထောက်ကြီးက မှန်ဘီလူးကြီးနဲ့ Product ကို အနီးကပ်စစ်ဆေးပြီး မျက်လုံးပြူးသွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'အသေးစိတ်အရည်အသွေးပြချင်သော Beauty၊ Tech နှင့် Home ပစ္စည်း',
    bestForLabelEn: 'Detail-Focused Beauty, Tech & Home Products',
    buildPrompt: () =>
      `A goofy vintage detective in a trench coat holds an oversized magnifying glass right up to the exact product from the reference image, making one eye look hilariously huge in amazed eureka excitement, while keeping the exact product design, text, colors, and logos completely unchanged.`,
  },
  {
    id: 'cooking_show_disaster_rescue',
    number: 287,
    name: 'Chaotic Chef Magic Rescue',
    descMy: 'မီးဖိုချောင်မှာ ဟာသဆန်ဆန် ရှုပ်ပွနေတုန်း Product ထုတ်သုံးလိုက်မှ စားဖိုမှူးကြီး ပြုံးနိုင်သွားသောပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['home', 'wellness'],
    bestForProfiles: ['home_kitchen', 'beverage_food'],
    bestForLabelMy: 'မီးဖိုချောင်သုံးပစ္စည်း၊ ဟင်းချက်ကိရိယာနှင့် အစားအသောက်',
    bestForLabelEn: 'Kitchen Tools, Cookware & Food Products',
    buildPrompt: () =>
      `A comedic flour-dusted chef in a comically messy kitchen panics hilariously until grabbing the exact product from the reference image, instantly striking a proud Michelin-star chef kiss pose with sparkling confidence, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'action_hero_explosion_walk',
    number: 288,
    name: 'Tiny Pop Action Walk',
    descMy: 'အက်ရှင်မင်းသားလို စတိုင်အပြည့်နဲ့လျှောက်လာပြီး နောက်မှာ ပူဖောင်းသေးသေးလေးပေါက်သွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'ဖက်ရှင်၊ နေကာမျက်မှန်၊ Tech နှင့် Cool Action ဟာသကြော်ငြာ',
    bestForLabelEn: 'Fashion, Sunglasses, Tech & Action Parody Ads',
    buildPrompt: () =>
      `A hilarious action-movie parody where a stone-faced hero walks in dramatic slow motion carrying the exact product from the reference image while a tiny anti-climactic party confetti balloon comically pops behind them, preserving the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'courtroom_judge_gavel_win',
    number: 289,
    name: 'Courtroom Gavel Verdict',
    descMy: 'တရားသူကြီးက တူထုပြီး ဒီ Product ကို အနိုင်ပေးလိုက်ကြောင်း ဟာသဆန်ဆန် ဆုံးဖြတ်သောပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Best-Seller နှိုင်းယှဉ်ပြသလိုသော ပစ္စည်းအားလုံး',
    bestForLabelEn: 'Best-Seller Comparisons & Winning Products',
    buildPrompt: () =>
      `A funny courtroom comedy where a wig-wearing judge inspects the exact product from the reference image presented as key evidence, bangs the wooden gavel enthusiastically with a joyful grin as the whole courtroom cheers, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'weather_reporter_storm_demo',
    number: 290,
    name: 'Storm Reporter Wind Demo',
    descMy: 'မုန်တိုင်းသတင်းထောက်က လေပြင်းတွေကြားထဲမှာတောင် Product ကိုမလွှတ်တမ်း ကိုင်ပြနေသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['fashion', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Waterproof ပစ္စည်း၊ ထီး/မိုးကာ၊ Long-Lasting Makeup နှင့် Tech',
    bestForLabelEn: 'Waterproof Gear, Umbrellas, Long-Wear Beauty & Tech',
    buildPrompt: () =>
      `A hilarious news-broadcast parody where a windswept weather reporter in a bright raincoat leans against dramatic comedic gusts while proudly holding the exact product from the reference image steady and pristine in front of the camera, preserving its exact design, colors, and logos completely unchanged.`,
  },

  // 291-300: Meme-Style, Slapstick & Playful Gag Comedy
  {
    id: 'expectation_vs_reality_win',
    number: 291,
    name: 'Expectation vs Reality Twist',
    descMy: 'အရင်ဆုံး ဟာသဆန်ဆန် လွဲချော်ပြပြီးမှ Product နဲ့ကျတော့ အမိုက်စားဖြစ်သွားသောပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['home', 'beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Problem-Solving ပစ္စည်း၊ အလှကုန်၊ ဖက်ရှင်နှင့် အိမ်သုံး',
    bestForLabelEn: 'Problem-Solvers, Beauty, Fashion & Home Hacks',
    buildPrompt: () =>
      `A snappy comedic split-beat visual gag where a character hilariously fumbles an awkward old method, then triumphantly brings out the exact product from the reference image with sparkling effortless success and a smug victory wink, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'angel_devil_shoulder_debate',
    number: 292,
    name: 'Shoulder Angel & Devil',
    descMy: 'ပခုံးပေါ်က နတ်သမီးနဲ့ နတ်ဆိုးလေးနှစ်ယောက်စလုံး Product ကိုဝယ်ဖို့ သဘောတူလိုက်ကြသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['fashion', 'beauty', 'wellness', 'gadget', 'home'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'beverage_food', 'general'],
    bestForLabelMy: 'Shopping Addiction ဖြစ်စေသော ဖက်ရှင်၊ Beauty၊ မုန့်နှင့် Gadget',
    bestForLabelEn: 'Tempting Fashion, Beauty, Treats & Gadgets',
    buildPrompt: () =>
      `A funny character gazing thoughtfully at the exact product from the reference image has a tiny cartoonish shoulder angel and shoulder devil appear, and both hilariously nod together giving enthusiastic high-fives to buy it immediately, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'robot_malfunction_love',
    number: 293,
    name: 'Robot Heart-Eyes Glitch',
    descMy: 'စက်ရုပ်က Product ကိုမြင်ပြီး အသည်းပုံမျက်လုံးတွေတက်ကာ ရယ်စရာကခုန်သော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['gadget', 'home', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'general'],
    bestForLabelMy: 'Tech Gadget၊ Smart Device နှင့် ခေတ်မီပစ္စည်းများ',
    bestForLabelEn: 'Tech Gadgets, Smart Devices & Modern Gear',
    buildPrompt: () =>
      `A cute quirky retro robot scans the exact product from the reference image on a clean desk, suddenly flashes glowing pink cartoon heart-eyes on its screen, and breaks into a hilarious celebratory robot dance with tiny harmless sparks, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'ghost_roommate_fan',
    number: 294,
    name: 'Friendly Ghost Product Fan',
    descMy: 'အိပ်ရာခင်းခြုံထားတဲ့ ချစ်စရာသရဲလေးက Product ကို လေပေါ်မြှောက်ပြီး သဘောကျနေသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['home', 'beauty', 'wellness', 'fashion', 'gadget'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'beverage_food', 'general'],
    bestForLabelMy: 'Cozy Home၊ အမွှေးတိုင်/ဖယောင်းတိုင်၊ Beauty နှင့် ချစ်စရာ Viral Video',
    bestForLabelEn: 'Cozy Home, Candles, Beauty & Cute Viral Clips',
    buildPrompt: () =>
      `A cute goofy bedsheet ghost wearing cool sunglasses floats happily inside a cozy sunlit room, playfully lifting the exact product from the reference image into midair and clapping excitedly with friendly spooky charm, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'magic_trick_gone_funny',
    number: 295,
    name: 'Magician Hat Twist',
    descMy: 'မျက်လှည့်ဆရာက ဦးထုပ်ထဲက ယုန်ထုတ်မလို့လုပ်ရင်း Product ထွက်လာလို့ ပိုပျော်သွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Surprise Box၊ လက်ဆောင်ပစ္စည်း၊ အလှကုန်နှင့် Gadget',
    bestForLabelEn: 'Surprise Gifts, Cosmetics, Gadgets & Reveals',
    buildPrompt: () =>
      `A flamboyant comedic stage magician dramatically pulls the exact product from the reference image out of a classic black top hat instead of a rabbit, looks hilariously surprised for a beat, then beams with proud jazz-hands, faithfully preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'office_chair_spin_reveal',
    number: 296,
    name: 'Dramatic Swivel Chair Spin',
    descMy: 'ရုံးထိုင်ခုံကို ဗီလိန်လိုလှည့်လိုက်ပေမဲ့ ရယ်စရာမျက်နှာပေးနဲ့ Product ကိုထုတ်ပြသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['gadget', 'home', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'general'],
    bestForLabelMy: 'ရုံးသုံး၊ Tech၊ ဖက်ရှင်နှင့် Viral Hook Reveal များ',
    bestForLabelEn: 'Office, Tech, Fashion & Viral Hook Reveals',
    buildPrompt: () =>
      `A hilarious movie-villain parody where a character slowly spins around in a high-back office swivel chair, overshoots the spin comically, quickly corrects themselves, and proudly presents the exact product from the reference image with a cheeky grin, keeping its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'tiny_hands_funny_demo',
    number: 297,
    name: 'Tiny Comedy Hands Demo',
    descMy: 'ရယ်စရာကောင်းတဲ့ လက်သေးသေးလေးတွေနဲ့ Product ကို တယုတယ ကိုင်တွယ်ပြသသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'home', 'wellness', 'gadget', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Skincare၊ Makeup၊ မုန့်၊ Mini Gadget နှင့် TikTok ဟာသ Demo',
    bestForLabelEn: 'Skincare, Makeup, Snacks, Mini Tech & Comedy Demos',
    buildPrompt: () =>
      `A deadpan serious presenter in a bright clean studio hilariously demonstrates the exact product from the reference image using ridiculously tiny novelty prop hands peeking from their sleeves, creating an absurdly funny contrast while keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'crowd_faint_domino_effect',
    number: 298,
    name: 'Domino Crowd Awed Fall',
    descMy: 'Product ကိုထုတ်ပြလိုက်တာနဲ့ နောက်ကလူတန်းကြီး ဒိုမီနိုလို ဟာသဆန်ဆန် အံ့ဩလဲကျသွားသောပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'ရေမွှေး၊ ဖက်ရှင်၊ အလှကုန်နှင့် Statement Product များ',
    bestForLabelEn: 'Perfume, Fashion, Beauty & Statement Launches',
    buildPrompt: () =>
      `A playful slapstick comedy shot where a confident character unveils the exact product from the reference image in a bright plaza and a line of amazed bystanders behind them comically swoon onto soft cushions like falling dominoes, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'trophy_podium_overcelebration',
    number: 299,
    name: 'Over-the-Top Podium Win',
    descMy: 'အိုလံပစ်ရွှေတံဆိပ်ရသလို Product ကိုမြှောက်ကိုင်ပြီး စက္ကူပန်းတွေကြား အလွန်အကျွံ အောင်ပွဲခံသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'electronics_gadget', 'fashion_apparel', 'general'],
    bestForLabelMy: 'No.1 Best-Seller ပစ္စည်းများနှင့် Promotion Campaign များ',
    bestForLabelEn: 'No.1 Best-Sellers & Promo Campaigns',
    buildPrompt: () =>
      `A hilariously over-the-top victory celebration where a joyful character climbs onto a mini living-room podium, hoists the exact product from the reference image overhead like a championship trophy amid bursting colorful confetti, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'mic_drop_comedy_finale',
    number: 300,
    name: 'Comedy Mic-Drop Finale',
    descMy: 'Product ကို ဂုဏ်ယူစွာချပြပြီး မိုက်ခရိုဖုန်းပစ်ချကာ စတိုင်အပြည့်နဲ့ လမ်းလျှောက်ထွက်သွားသော ဟာသပုံစံ',
    styleCategory: 'comedy_funny',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home', 'wellness', 'pet'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Bold Hook နှင့် စတိုင်အပြည့် Viral TikTok ပစ္စည်းအားလုံး',
    bestForLabelEn: 'Bold Viral TikTok Products Across All Categories',
    buildPrompt: () =>
      `A cheeky ultra-confident character places the exact product from the reference image dead-center on a sleek sunlit table, flashes a playful smirk, dramatically drops a microphone out of frame, and struts away like a comedy legend while preserving the exact product design, colors, and logos completely unchanged.`,
  },
];
