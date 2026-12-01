import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type CharacterInUsePromptStyleId =
  | 'outfit_mirror_tryon'
  | 'street_runway_outfit_walk'
  | 'casual_coffee_outfit_wear'
  | 'office_commute_outfit_wear'
  | 'beach_breeze_outfit_flow'
  | 'gym_activewear_workout'
  | 'cozy_loungewear_home_relax'
  | 'evening_dress_twirl'
  | 'jacket_zip_and_pose'
  | 'rainy_day_outerwear_walk'
  | 'couple_matching_outfit_stroll'
  | 'outfit_fabric_fit_closeup'
  | 'sneaker_step_street_walk'
  | 'shoe_lace_tie_closeup'
  | 'running_shoe_sprint_stride'
  | 'heels_and_sandals_step'
  | 'handbag_shoulder_carry'
  | 'backpack_commute_wear'
  | 'sunglasses_put_on_sunlight'
  | 'wristwatch_wrist_glance'
  | 'jewelry_neck_and_ear_wear'
  | 'hat_and_cap_adjust'
  | 'serum_dropper_cheek_apply'
  | 'lipstick_mirror_glide'
  | 'perfume_neck_mist_spray'
  | 'sunscreen_outdoor_apply'
  | 'facial_cleanser_foam_wash'
  | 'haircare_brush_and_shine'
  | 'sheet_mask_spa_relax'
  | 'makeup_cushion_pat_finish'
  | 'headphones_music_immerse'
  | 'earbuds_commute_tap'
  | 'smartwatch_fitness_check'
  | 'smartphone_case_selfie_use'
  | 'powerbank_cafe_charging'
  | 'desk_gadget_typing_flow'
  | 'portable_fan_summer_breeze'
  | 'camera_vlogger_filming'
  | 'kitchen_cooking_hands_on'
  | 'tumbler_refreshing_sip'
  | 'coffee_tea_morning_pour'
  | 'home_cleaning_effortless_use'
  | 'home_organizer_tidy_arrange'
  | 'bedding_pillow_cozy_rest'
  | 'snack_happy_taste_bite'
  | 'supplement_morning_wellness'
  | 'massage_device_relax_use'
  | 'travel_luggage_airport_roll'
  | 'camping_outdoor_gear_use'
  | 'pet_product_happy_use';

export interface CharacterInUseReadyMadePromptStyle {
  id: CharacterInUsePromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'character_in_use';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const CHARACTER_IN_USE_READY_MADE_PROMPT_STYLES: CharacterInUseReadyMadePromptStyle[] = [
  // 201-212: Clothing & Outfit Try-On
  {
    id: 'outfit_mirror_tryon',
    number: 201,
    name: 'Outfit Mirror Try-On',
    descMy: 'မော်ဒယ်က မှန်ရှေ့တွင် အင်္ကျီ/ဝတ်စုံကို ဝတ်ဆင်လှည့်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'အင်္ကျီ၊ ဂါဝန်၊ ဘောင်းဘီနှင့် ဖက်ရှင်ဝတ်စုံများ',
    bestForLabelEn: 'Tops, Dresses, Pants & Outfits',
    buildPrompt: ({ atmosphereCue }) =>
      `A stylish model naturally wears the exact product from the reference image in front of a bright full-length studio mirror, turning gently to show its fit and drape with soft daylight and ${atmosphereCue}, preserving the exact product design, fabric texture, colors, patterns, and logos unchanged.`,
  },
  {
    id: 'street_runway_outfit_walk',
    number: 202,
    name: 'Street Runway Outfit Walk',
    descMy: 'မော်ဒယ်က အင်္ကျီ/ဝတ်စုံကို ဝတ်ဆင်ပြီး လမ်းမပေါ်တွင် ယုံကြည်မှုရှိရှိ လမ်းလျှောက်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Streetwear၊ ဂျာကင်၊ ရှပ်အင်္ကျီနှင့် ဖက်ရှင်',
    bestForLabelEn: 'Streetwear, Jackets & Apparel',
    buildPrompt: () =>
      `A confident fashion character wears the exact product from the reference image while walking smoothly down a sunlit city boulevard as the camera tracks in slow motion, keeping the original garment cut, colors, stitching, and logos completely unchanged.`,
  },
  {
    id: 'casual_coffee_outfit_wear',
    number: 203,
    name: 'Casual Cafe Outfit Wear',
    descMy: 'လူငယ် Character က ဝတ်စုံကို ဝတ်ဆင်ပြီး ကော်ဖီဆိုင်တွင် သဘာဝကျကျ ထိုင်နေသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'နေ့စဉ်ဝတ် အင်္ကျီ၊ ကာဒီဂန်နှင့် Casual ဝတ်စုံ',
    bestForLabelEn: 'Everyday Tops, Cardigans & Casual Wear',
    buildPrompt: () =>
      `A friendly young character wears the exact product from the reference image while relaxing by a sunlit minimalist cafe window with warm natural lighting and authentic lifestyle motion, faithfully preserving the exact product design, colors, and details unchanged.`,
  },
  {
    id: 'office_commute_outfit_wear',
    number: 204,
    name: 'Office Commute Outfit Wear',
    descMy: 'ရုံးဝန်ထမ်း Character က ဝတ်စုံကို ဝတ်ဆင်ပြီး ရုံးခန်း/မြို့တွင်း လှုပ်ရှားပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ရုံးဝတ်စုံ၊ Blazer၊ ရှပ်အင်္ကျီနှင့် စကတ်',
    bestForLabelEn: 'Office Wear, Blazers & Smart Shirts',
    buildPrompt: () =>
      `A poised professional character wears the exact product from the reference image while walking through a modern glass office lobby in crisp morning light, showcasing a tailored silhouette while keeping every detail, color, and logo from the reference image completely intact.`,
  },
  {
    id: 'beach_breeze_outfit_flow',
    number: 205,
    name: 'Beach Breeze Outfit Flow',
    descMy: 'မော်ဒယ်က ဝတ်စုံကို ဝတ်ဆင်ပြီး ကမ်းခြေလေညင်းထဲတွင် အဝတ်စလွင့်မျောစွာ လျှောက်လှမ်းပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'နွေရာသီဂါဝန်၊ ခရီးသွားဝတ်စုံနှင့် ပေါ့ပါးဖက်ရှင်',
    bestForLabelEn: 'Summer Dresses & Resort Wear',
    buildPrompt: () =>
      `A joyful model wears the exact product from the reference image while strolling along a golden sunset beach as gentle ocean breeze moves the fabric naturally, preserving the original garment design, print, and colors completely unchanged.`,
  },
  {
    id: 'gym_activewear_workout',
    number: 206,
    name: 'Gym Activewear Workout',
    descMy: 'အားကစားသမား Character က အားကစားဝတ်စုံကို ဝတ်ဆင်ပြီး လေ့ကျင့်ခန်းလုပ်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'အားကစားဝတ်စုံ၊ Yoga ဝတ်စုံနှင့် Fitness Gear',
    bestForLabelEn: 'Activewear, Yoga Sets & Gym Apparel',
    buildPrompt: () =>
      `An energetic athletic character wears the exact product from the reference image while stretching and moving dynamically in a bright sunlit fitness studio, showing flexible comfort while preserving the exact product shape, colors, and logos unchanged.`,
  },
  {
    id: 'cozy_loungewear_home_relax',
    number: 207,
    name: 'Cozy Loungewear Relax',
    descMy: 'Character က အိမ်နေရင်းဝတ်စုံ/ညအိပ်ဝတ်စုံကို ဝတ်ဆင်ပြီး သက်တောင့်သက်သာ အနားယူပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion', 'home'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'ညအိပ်ဝတ်စုံ၊ အိမ်နေရင်းအင်္ကျီနှင့် ပေါ့ပါးဝတ်စုံ',
    bestForLabelEn: 'Pajamas, Loungewear & Cozy Sets',
    buildPrompt: () =>
      `A relaxed character wears the exact product from the reference image while lounging comfortably on a sunlit neutral sofa in a cozy modern bedroom, highlighting soft comfort while keeping the exact product design, colors, and details untouched.`,
  },
  {
    id: 'evening_dress_twirl',
    number: 208,
    name: 'Evening Dress Twirl',
    descMy: 'မော်ဒယ်က ညနေခင်းဝတ်စုံကို ဝတ်ဆင်ပြီး ကျက်သရေရှိရှိ လှည့်ပတ်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'ပွဲတက်ဂါဝန်၊ ညနေခင်းဝတ်စုံနှင့် Luxury Fashion',
    bestForLabelEn: 'Evening Gowns & Party Dresses',
    buildPrompt: () =>
      `An elegant model wears the exact product from the reference image and performs a graceful slow-motion twirl under warm chandelier bokeh lights, showcasing natural flow and shimmer while keeping the exact design, colors, and details completely unchanged.`,
  },
  {
    id: 'jacket_zip_and_pose',
    number: 209,
    name: 'Jacket Layering Pose',
    descMy: 'Character က အပေါ်ထပ်အင်္ကျီ/ဂျာကင်ကို ဝတ်ဆင်ပြီး အိတ်ကပ်နှိုက်ကာ စတိုင်ကျကျ ရပ်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဂျာကင်၊ Hoodie၊ ကုတ်အင်္ကျီနှင့် အပေါ်ထပ်',
    bestForLabelEn: 'Jackets, Hoodies & Coats',
    buildPrompt: () =>
      `A charismatic character slips on and adjusts the exact product from the reference image, resting one hand casually in the pocket under clean editorial lighting, preserving the exact garment structure, zippers, colors, and logos without any distortion.`,
  },
  {
    id: 'rainy_day_outerwear_walk',
    number: 210,
    name: 'Rainy Day Outerwear Walk',
    descMy: 'Character က အပေါ်ထပ်အင်္ကျီ/မိုးကာကို ဝတ်ဆင်ပြီး မိုးဖွဲထဲတွင် လျှောက်လှမ်းပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion', 'home'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'မိုးကာ၊ လေကာအင်္ကျီနှင့် Outdoor ဝတ်စုံ',
    bestForLabelEn: 'Raincoats, Windbreakers & Outerwear',
    buildPrompt: () =>
      `A stylish character wears the exact product from the reference image while walking calmly along a glistening rain-kissed city street with soft cinematic reflections, preserving the exact product color, silhouette, and logos unchanged.`,
  },
  {
    id: 'couple_matching_outfit_stroll',
    number: 211,
    name: 'Couple Matching Outfit Stroll',
    descMy: 'စုံတွဲ Character က ဝတ်စုံကို ဝတ်ဆင်ပြီး ကြည်နူးစွာ လမ်းလျှောက်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'စုံတွဲဝတ်စုံ၊ T-Shirt နှင့် Unisex ဖက်ရှင်',
    bestForLabelEn: 'Couple Sets, T-Shirts & Unisex Apparel',
    buildPrompt: () =>
      `A cheerful couple wears the exact product from the reference image while walking hand in hand through a golden-hour park path with natural candid smiles, faithfully preserving the exact garment design, colors, and logos unchanged.`,
  },
  {
    id: 'outfit_fabric_fit_closeup',
    number: 212,
    name: 'Outfit Fit & Collar Adjust',
    descMy: 'Character က ဝတ်ထားသော အင်္ကျီကော်လာနှင့် အသားအရည်အသွေးကို လက်ဖြင့်သပ်ရပ်စွာ ချိန်ညှိပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ရှပ်အင်္ကျီ၊ Polo၊ Knitwear နှင့် အထည်အသားကောင်းများ',
    bestForLabelEn: 'Shirts, Polos & Fine Knitwear',
    buildPrompt: () =>
      `A close-up lifestyle shot of a character wearing the exact product from the reference image while gently smoothing the fabric and adjusting the collar in soft studio light, showcasing realistic texture while preserving the exact product design and details unchanged.`,
  },

  // 213-222: Shoes, Bags, Eyewear, Watches & Accessories Try-On
  {
    id: 'sneaker_step_street_walk',
    number: 213,
    name: 'Shoe Step Street Walk',
    descMy: 'Character က ဖိနပ်ကို စီးပြီး လမ်းပေါ်တွင် လှမ်းလျှောက်ပြသသော Low-Angle ပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Sneaker၊ ရှူးဖိနပ်နှင့် နေ့စဉ်စီးဖိနပ်များ',
    bestForLabelEn: 'Sneakers & Everyday Footwear',
    buildPrompt: () =>
      `A dynamic low-angle tracking shot of a stylish character wearing the exact product from the reference image on their feet while stepping smoothly across a sunlit urban sidewalk, keeping the exact shoe shape, sole, colors, and logos completely unchanged.`,
  },
  {
    id: 'shoe_lace_tie_closeup',
    number: 214,
    name: 'Shoe Lace-Up Try-On',
    descMy: 'Character က ဖိနပ်ကို ဝတ်ဆင်ပြီး ဖိနပ်ကြိုးချည်နေသော အနီးကပ်ပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ကြိုးချည်ဖိနပ်၊ Sneaker နှင့် Boot ဖိနပ်များ',
    bestForLabelEn: 'Lace-Up Sneakers & Boots',
    buildPrompt: () =>
      `A crisp close-up lifestyle scene of a character putting on and neatly tying the exact product from the reference image on clean wooden steps in natural morning light, preserving the exact footwear silhouette, materials, colors, and logos unchanged.`,
  },
  {
    id: 'running_shoe_sprint_stride',
    number: 215,
    name: 'Running Shoe Sprint Stride',
    descMy: 'အပြေးသမား Character က အားကစားဖိနပ်စီးပြီး ပြေးလမ်းပေါ်တွင် တက်ကြွစွာ ပြေးပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'အပြေးဖိနပ်၊ အားကစားဖိနပ်နှင့် Training Shoes',
    bestForLabelEn: 'Running & Athletic Shoes',
    buildPrompt: () =>
      `An energetic runner wears the exact product from the reference image while striding swiftly across a sunlit outdoor running track in crisp slow motion, highlighting bounce and grip while keeping the exact shoe design, colors, and logos untouched.`,
  },
  {
    id: 'heels_and_sandals_step',
    number: 216,
    name: 'Heels & Sandals Walk',
    descMy: 'မော်ဒယ်က ဒေါက်ဖိနပ်/ဖိနပ်ကို စီးပြီး ကျော့ရှင်းစွာ လှမ်းလျှောက်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဒေါက်ဖိနပ်၊ စလစ်ပါနှင့် အမျိုးသမီးဖိနပ်များ',
    bestForLabelEn: 'Heels, Sandals & Women Footwear',
    buildPrompt: () =>
      `A graceful model wears the exact product from the reference image while stepping elegantly across a sunlit marble terrace in smooth slow motion, preserving the exact footwear shape, straps, colors, and details completely unchanged.`,
  },
  {
    id: 'handbag_shoulder_carry',
    number: 217,
    name: 'Handbag Shoulder Carry',
    descMy: 'မော်ဒယ်က လက်ကိုင်အိတ်/ပခုံးလွယ်အိတ်ကို လွယ်ပြီး မြို့လမ်းပေါ်တွင် စတိုင်ကျကျ လျှောက်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'လက်ကိုင်အိတ်၊ ပခုံးလွယ်အိတ်နှင့် Tote Bag',
    bestForLabelEn: 'Handbags, Shoulder Bags & Totes',
    buildPrompt: () =>
      `A chic fashion model carries the exact product from the reference image naturally on their shoulder while strolling past sunlit boutique storefronts, showing realistic strap drape and proportions while keeping the exact bag design, hardware, colors, and logos unchanged.`,
  },
  {
    id: 'backpack_commute_wear',
    number: 218,
    name: 'Backpack Commute Wear',
    descMy: 'လူငယ် Character က ကျောပိုးအိတ်ကို လွယ်ပြီး သက်တောင့်သက်သာ သွားလာပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'ကျောပိုးအိတ်၊ Laptop Bag နှင့် ခရီးသွားအိတ်',
    bestForLabelEn: 'Backpacks & Commuter Bags',
    buildPrompt: () =>
      `A stylish commuter character wears the exact product from the reference image comfortably on their back while walking through a bright modern campus plaza, turning slightly to reveal the front pocket while keeping the exact bag design, colors, and logos intact.`,
  },
  {
    id: 'sunglasses_put_on_sunlight',
    number: 219,
    name: 'Eyewear Put-On Glow',
    descMy: 'Character က နေကာမျက်မှန်/မျက်မှန်ကို ဝတ်ဆင်ပြီး နေရောင်ခြည်အောက်တွင် ပြုံးပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'နေကာမျက်မှန်၊ ဖက်ရှင်မျက်မှန်နှင့် မျက်မှန်ဘောင်',
    bestForLabelEn: 'Sunglasses & Optical Eyewear',
    buildPrompt: () =>
      `A charismatic model smoothly puts on the exact product from the reference image under warm golden-hour sunlight and turns toward the camera with an effortless smile, preserving the exact frame shape, lens tint, and details completely unchanged.`,
  },
  {
    id: 'wristwatch_wrist_glance',
    number: 220,
    name: 'Wristwatch Wrist Glance',
    descMy: 'Character က လက်ပတ်နာရီကို ဝတ်ဆင်ပြီး လက်ကောက်ဝတ်ကို လှည့်ကာ အချိန်ကြည့်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'လက်ပတ်နာရီ၊ လက်ကောက်နှင့် ဇိမ်ခံအသုံးအဆောင်',
    bestForLabelEn: 'Watches, Bracelets & Wristwear',
    buildPrompt: () =>
      `A refined character wears the exact product from the reference image on their wrist and gently raises their arm to glance at it in soft sunlit café ambiance, keeping the exact dial, strap, colors, and logos faithfully preserved without any distortion.`,
  },
  {
    id: 'jewelry_neck_and_ear_wear',
    number: 221,
    name: 'Jewelry Wear Radiance',
    descMy: 'မော်ဒယ်က ဆွဲကြိုး/နားကပ်/လက်စွပ်ကို ဝတ်ဆင်ပြီး အလင်းရောင်အောက်တွင် တောက်ပစွာ ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion', 'beauty'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'ဆွဲကြိုး၊ နားကပ်၊ လက်စွပ်နှင့် လက်ဝတ်ရတနာ',
    bestForLabelEn: 'Necklaces, Earrings & Rings',
    buildPrompt: () =>
      `A luminous beauty portrait of a model wearing the exact product from the reference image, gently turning toward warm studio rim light so subtle metallic sparkle highlights the piece while keeping its exact design, shape, and color unchanged.`,
  },
  {
    id: 'hat_and_cap_adjust',
    number: 222,
    name: 'Hat & Cap Wear Style',
    descMy: 'Character က ဦးထုပ်ကို ဆောင်းပြီး ဦးထုပ်အနားကို လက်ဖြင့်ချိန်ညှိကာ စတိုင်ကျကျ ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဦးထုပ်၊ Cap၊ Bucket Hat နှင့် ခေါင်းစည်း',
    bestForLabelEn: 'Caps, Hats & Headwear',
    buildPrompt: () =>
      `A stylish young character wears the exact product from the reference image on their head and adjusts the brim casually under crisp outdoor daylight, preserving the exact headwear shape, embroidery, colors, and logos completely unchanged.`,
  },

  // 223-230: Beauty, Skincare, Makeup, Perfume & Haircare In-Use
  {
    id: 'serum_dropper_cheek_apply',
    number: 223,
    name: 'Skincare Face Apply',
    descMy: 'မော်ဒယ်က Serum/Cream ကို မျက်နှာပေါ်သို့ ညင်သာစွာ လိမ်းပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['beauty'],
    bestForProfiles: ['skincare_beauty'],
    bestForLabelMy: 'Serum၊ Moisturizer နှင့် မျက်နှာလိမ်းအလှကုန်',
    bestForLabelEn: 'Serums, Creams & Skincare',
    buildPrompt: () =>
      `A glowing skincare model holds and applies the exact product from the reference image gently onto their cheek in a bright airy bathroom mirror scene with dewy natural lighting, preserving the exact bottle design, colors, and label completely unchanged.`,
  },
  {
    id: 'lipstick_mirror_glide',
    number: 224,
    name: 'Lipstick Mirror Apply',
    descMy: 'မော်ဒယ်က မှန်ကြည့်ပြီး နှုတ်ခမ်းနီ/Lip Gloss ကို လှပစွာ ဆိုးပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['beauty'],
    bestForProfiles: ['skincare_beauty'],
    bestForLabelMy: 'နှုတ်ခမ်းနီ၊ Lip Gloss၊ Lip Tint နှင့် Makeup',
    bestForLabelEn: 'Lipsticks, Lip Gloss & Lip Care',
    buildPrompt: () =>
      `A radiant beauty model looks into a soft-lit vanity mirror and smoothly applies the exact product from the reference image onto their lips with an effortless smile, keeping the exact packaging, shade, and logos completely unchanged.`,
  },
  {
    id: 'perfume_neck_mist_spray',
    number: 225,
    name: 'Perfume Mist Spray',
    descMy: 'Character က ရေမွှေးကို လည်ပင်းနှင့် လက်ကောက်ဝတ်သို့ ဖြန်းပြသသော ကျက်သရေရှိပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['beauty'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'ရေမွှေး၊ Body Mist နှင့် Spray အလှကုန်',
    bestForLabelEn: 'Perfumes, Mists & Fragrances',
    buildPrompt: () =>
      `An elegant character sprays a fine shimmering mist from the exact product in the reference image onto their neck and wrist in warm golden sunlight, keeping the exact bottle silhouette, cap, colors, and label completely unchanged.`,
  },
  {
    id: 'sunscreen_outdoor_apply',
    number: 226,
    name: 'Sunscreen Glow Apply',
    descMy: 'Character က နေရောင်ကာခရင်မ်ကို မျက်နှာ/လက်ပေါ်တွင် ညီညာစွာ လိမ်းပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['beauty'],
    bestForProfiles: ['skincare_beauty'],
    bestForLabelMy: 'နေရောင်ကာခရင်မ်၊ Body Lotion နှင့် ခရင်မ်များ',
    bestForLabelEn: 'Sunscreens, Lotions & Body Care',
    buildPrompt: () =>
      `A fresh-faced character squeezes and blends the exact product from the reference image smoothly onto their skin by a sunny balcony with clean morning light, keeping the exact tube or bottle design, colors, and label completely unchanged.`,
  },
  {
    id: 'facial_cleanser_foam_wash',
    number: 227,
    name: 'Cleanser Foam Wash',
    descMy: 'Character က မျက်နှာသစ်ဆေးဖြင့် ရေချိုးခန်းဘေစင်ရှေ့တွင် မျက်နှာသစ်ပြသသော လန်းဆန်းပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['beauty'],
    bestForProfiles: ['skincare_beauty'],
    bestForLabelMy: 'မျက်နှာသစ်ဆေး၊ Foam Cleanser နှင့် ရေချိုးဆပ်ပြာ',
    bestForLabelEn: 'Facial Cleansers & Body Wash',
    buildPrompt: () =>
      `A cheerful character dispenses the exact product from the reference image into their hands and massages gentle refreshing foam onto their face at a bright clean sink, keeping the exact product bottle, colors, and label untouched.`,
  },
  {
    id: 'haircare_brush_and_shine',
    number: 228,
    name: 'Haircare Styling Use',
    descMy: 'မော်ဒယ်က ဆံပင်လိမ်းဆီ/ဆံပင်စက်ကို အသုံးပြုပြီး တောက်ပြောင်နူးညံ့သောဆံပင်ကို ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['beauty', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'ဆံပင်လိမ်းဆီ၊ Shampoo၊ Hair Dryer နှင့် ဆံပင်စက်',
    bestForLabelEn: 'Hair Oils, Dryers & Hair Styling Tools',
    buildPrompt: () =>
      `A beauty model smoothly uses the exact product from the reference image through silky flowing hair in warm vanity lighting, showing luminous shine while keeping the exact product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'sheet_mask_spa_relax',
    number: 229,
    name: 'Spa Mask Self-Care',
    descMy: 'Character က Face Mask/Beauty Tool ကို မျက်နှာပေါ်တွင် အသုံးပြုပြီး Spa ခံစားမှုဖြင့် အနားယူပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['beauty', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Face Mask၊ Eye Patch နှင့် Beauty Device',
    bestForLabelEn: 'Face Masks & Beauty Tools',
    buildPrompt: () =>
      `A serene character relaxes in a plush robe while using the exact product from the reference image during a peaceful home spa ritual with soft warm lighting, keeping the exact product appearance, packaging, and details completely intact.`,
  },
  {
    id: 'makeup_cushion_pat_finish',
    number: 230,
    name: 'Cushion Makeup Pat',
    descMy: 'မော်ဒယ်က Cushion/Foundation ကို မျက်နှာပေါ်တွင် ညင်သာစွာ ပုတ်လိမ်းပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['beauty'],
    bestForProfiles: ['skincare_beauty'],
    bestForLabelMy: 'Cushion၊ Powder၊ Blush နှင့် Makeup Compact',
    bestForLabelEn: 'Cushions, Compacts & Face Makeup',
    buildPrompt: () =>
      `A beauty creator holds open and gently pats makeup from the exact product in the reference image onto their cheek under bright studio ring-light clarity, preserving the exact compact design, colors, and logos completely unchanged.`,
  },

  // 231-238: Tech, Audio, Wearables & Electronics In-Use
  {
    id: 'headphones_music_immerse',
    number: 231,
    name: 'Headphones Music Listen',
    descMy: 'Character က နားကြပ်ကို တပ်ဆင်ပြီး သီချင်းနားထောင်ရင်း စီးမျောနေသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['gadget'],
    bestForProfiles: ['electronics_gadget'],
    bestForLabelMy: 'နားကြပ်ကြီး၊ Over-Ear Headphones နှင့် Audio',
    bestForLabelEn: 'Headphones & Audio Gear',
    buildPrompt: () =>
      `A stylish young character wears the exact product from the reference image over their ears while swaying gently to music by a sunlit window with soft cinematic bokeh, preserving the exact headphone shape, texture, colors, and logos unchanged.`,
  },
  {
    id: 'earbuds_commute_tap',
    number: 232,
    name: 'Earbuds Commute Tap',
    descMy: 'Character က ကြိုးမဲ့နားကြပ်ကို နားတွင်တပ်ပြီး လမ်းလျှောက်ရင်း ထိန်းချုပ်အသုံးပြုပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['gadget'],
    bestForProfiles: ['electronics_gadget'],
    bestForLabelMy: 'Bluetooth Earbuds နှင့် ကြိုးမဲ့နားကြပ်',
    bestForLabelEn: 'Wireless Earbuds & In-Ear Audio',
    buildPrompt: () =>
      `A modern commuter character places and taps the exact product from the reference image in their ear while walking through a vibrant sunlit city street, keeping the exact earbud and case design, colors, and logos completely unchanged.`,
  },
  {
    id: 'smartwatch_fitness_check',
    number: 233,
    name: 'Smartwatch Workout Check',
    descMy: 'Character က စမတ်နာရီကို လက်တွင်ပတ်ပြီး လေ့ကျင့်ခန်းလုပ်ရင်း စခရင်ကြည့်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['gadget', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'Smartwatch၊ Fitness Band နှင့် Wearable Tech',
    bestForLabelEn: 'Smartwatches & Fitness Trackers',
    buildPrompt: () =>
      `An active character wears the exact product from the reference image on their wrist and taps the screen to check stats during a sunlit morning jog, faithfully preserving the exact wearable shape, band, colors, and details unchanged.`,
  },
  {
    id: 'smartphone_case_selfie_use',
    number: 234,
    name: 'Phone Accessory Daily Use',
    descMy: 'Character က ဖုန်းကာဗာ/ဖုန်းအသုံးအဆောင်ကို လက်တွင်ကိုင်သုံးပြီး ဓာတ်ပုံရိုက်/စာရိုက်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['gadget', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'ဖုန်းကာဗာ၊ MagSafe Stand နှင့် ဖုန်းအသုံးအဆောင်',
    bestForLabelEn: 'Phone Cases, Grips & Mobile Accessories',
    buildPrompt: () =>
      `A trendy character naturally holds and uses the exact product from the reference image while snapping a mirror selfie in a bright aesthetic cafe, preserving the exact product shape, color, print, and details completely unchanged.`,
  },
  {
    id: 'powerbank_cafe_charging',
    number: 235,
    name: 'Power Bank On-The-Go Charge',
    descMy: 'Character က Power Bank/အားသွင်းကြိုးဖြင့် ကော်ဖီဆိုင်တွင် ဖုန်းအားသွင်းအသုံးပြုပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['gadget'],
    bestForProfiles: ['electronics_gadget'],
    bestForLabelMy: 'Power Bank၊ Charger နှင့် အားသွင်းပစ္စည်းများ',
    bestForLabelEn: 'Power Banks, Cables & Chargers',
    buildPrompt: () =>
      `A traveler character effortlessly connects and uses the exact product from the reference image to charge their device on a sunlit cafe table with clean natural lighting, keeping the exact product design, ports, colors, and logos intact.`,
  },
  {
    id: 'desk_gadget_typing_flow',
    number: 236,
    name: 'Desk Gadget Work Flow',
    descMy: 'Character က Keyboard/Mouse/Desk Gadget ကို အလုပ်စားပွဲတွင် သက်တောင့်သက်သာ အသုံးပြုပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['gadget', 'home'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Keyboard၊ Mouse၊ Laptop Stand နှင့် Desk Tech',
    bestForLabelEn: 'Keyboards, Mice & Desk Setup Gear',
    buildPrompt: () =>
      `A focused creative character works smoothly at a clean modern desk while hands actively operate the exact product from the reference image under warm ambient desk lighting, keeping the exact device design, buttons, colors, and logos unchanged.`,
  },
  {
    id: 'portable_fan_summer_breeze',
    number: 237,
    name: 'Handheld Gadget Breeze Use',
    descMy: 'Character က လက်ကိုင်ပန်ကာ/Portable Gadget ကို နေပူထဲတွင် ဖွင့်သုံးပြီး လန်းဆန်းနေသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['gadget', 'home'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'လက်ကိုင်ပန်ကာ၊ Mini Gadget နှင့် Portable စက်များ',
    bestForLabelEn: 'Mini Fans & Portable Handheld Gadgets',
    buildPrompt: () =>
      `A smiling character holds and turns on the exact product from the reference image outdoors on a bright sunny afternoon as refreshing airflow gently moves their hair, keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'camera_vlogger_filming',
    number: 238,
    name: 'Camera & Mic Creator Shoot',
    descMy: 'Vlogger Character က ကင်မရာ/မိုက်ခရိုဖုန်း/Gimbal ကို ကိုင်သုံးပြီး ဗီဒီယိုရိုက်ကူးပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['gadget'],
    bestForProfiles: ['electronics_gadget'],
    bestForLabelMy: 'ကင်မရာ၊ Tripod၊ Mic နှင့် Vlogging Gear',
    bestForLabelEn: 'Cameras, Tripods, Mics & Creator Gear',
    buildPrompt: () =>
      `An enthusiastic vlogger character actively films using the exact product from the reference image on a scenic sunlit city rooftop, showing effortless handling while preserving the exact product build, colors, and logos completely unchanged.`,
  },

  // 239-245: Home, Kitchen, Food & Beverage In-Use
  {
    id: 'kitchen_cooking_hands_on',
    number: 239,
    name: 'Kitchen Tool Cooking Demo',
    descMy: 'Character က မီးဖိုချောင်သုံးပစ္စည်းကို အသုံးပြုပြီး ဟင်းချက်/ပြင်ဆင်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['home'],
    bestForProfiles: ['home_kitchen'],
    bestForLabelMy: 'ဒယ်အိုး၊ ဟင်းချက်ကိရိယာနှင့် မီးဖိုချောင်သုံးစက်',
    bestForLabelEn: 'Cookware, Blenders & Kitchen Tools',
    buildPrompt: () =>
      `A cheerful home cook uses the exact product from the reference image effortlessly on a sunlit modern kitchen counter while preparing fresh ingredients, keeping the exact product shape, finish, colors, and logos completely unchanged.`,
  },
  {
    id: 'tumbler_refreshing_sip',
    number: 240,
    name: 'Drinkware Refreshing Sip',
    descMy: 'Character က ရေဘူး/Tumbler/အချိုရည်ကို သောက်သုံးပြီး လန်းဆန်းကျေနပ်ပြုံးပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['home', 'wellness'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'ရေဘူး၊ Tumbler၊ ကော်ဖီခွက်နှင့် အချိုရည်',
    bestForLabelEn: 'Tumblers, Bottles & Cold Drinks',
    buildPrompt: () =>
      `A vibrant character takes a refreshing sip directly from the exact product in the reference image under bright natural daylight and smiles with satisfaction, keeping the exact container design, colors, and logos completely unchanged.`,
  },
  {
    id: 'coffee_tea_morning_pour',
    number: 241,
    name: 'Morning Beverage Brew',
    descMy: 'Character က ကော်ဖီ/လက်ဖက်ရည်/အဖျော်ယမကာကို ဖျော်စပ်ငှဲ့ထည့် အသုံးပြုပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['home', 'wellness'],
    bestForProfiles: ['beverage_food', 'home_kitchen'],
    bestForLabelMy: 'ကော်ဖီ၊ လက်ဖက်ရည်၊ Matcha နှင့် ဖျော်စပ်စက်',
    bestForLabelEn: 'Coffee, Tea, Matcha & Brew Gear',
    buildPrompt: () =>
      `A calm morning scene where a character uses the exact product from the reference image to brew and pour a rich aromatic drink in warm golden kitchen sunlight, preserving the exact packaging or vessel design, colors, and logos unchanged.`,
  },
  {
    id: 'home_cleaning_effortless_use',
    number: 242,
    name: 'Effortless Home Cleaning',
    descMy: 'Character က သန့်ရှင်းရေးပစ္စည်းကို လက်တွေ့သုံးပြီး အိမ်ခန်းသန့်စင်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['home'],
    bestForProfiles: ['home_kitchen'],
    bestForLabelMy: 'ကြမ်းတိုက်တံ၊ ဖုန်စုပ်စက်နှင့် အိမ်သန့်ရှင်းရေးပစ္စည်း',
    bestForLabelEn: 'Mops, Vacuums & Cleaning Supplies',
    buildPrompt: () =>
      `A smiling character effortlessly cleans a bright spotless living room using the exact product from the reference image with smooth one-handed motion in crisp daylight, keeping the exact product shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'home_organizer_tidy_arrange',
    number: 243,
    name: 'Home Organizer Setup',
    descMy: 'Character က သိမ်းဆည်းရေးဘူး/စင်ကို အသုံးပြုပြီး ပစ္စည်းများကို သပ်ရပ်စွာ စီစဉ်ပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['home'],
    bestForProfiles: ['home_kitchen'],
    bestForLabelMy: 'သိမ်းဆည်းရေးဘူး၊ စင်နှင့် အိမ်အလှဆင်ပစ္စည်း',
    bestForLabelEn: 'Storage Boxes, Racks & Organizers',
    buildPrompt: () =>
      `A tidy lifestyle character neatly arranges everyday items into the exact product from the reference image inside a sunlit minimalist room, highlighting clean functionality while keeping the exact product dimensions, colors, and details unchanged.`,
  },
  {
    id: 'bedding_pillow_cozy_rest',
    number: 244,
    name: 'Cozy Pillow & Bedding Rest',
    descMy: 'Character က ခေါင်းအုံး/စောင်/အိပ်ရာခင်းကို အသုံးပြုပြီး နူးညံ့သက်တောင့်သက်သာ အနားယူပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['home'],
    bestForProfiles: ['home_kitchen'],
    bestForLabelMy: 'ခေါင်းအုံး၊ စောင်၊ အိပ်ရာခင်းနှင့် အိပ်ခန်းသုံး',
    bestForLabelEn: 'Pillows, Blankets & Bedding',
    buildPrompt: () =>
      `A peaceful character fluffs and rests comfortably with the exact product from the reference image in a warm sunlit cozy bedroom, highlighting plush softness while preserving the exact product fabric texture, colors, and details unchanged.`,
  },
  {
    id: 'snack_happy_taste_bite',
    number: 245,
    name: 'Snack & Food Taste Enjoy',
    descMy: 'Character က မုန့်/အစားအသောက်ကို မြည်းစမ်းစားသုံးပြီး အရသာရှိကြောင်း ကျေနပ်ပြုံးပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['home', 'wellness'],
    bestForProfiles: ['beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'မုန့်ပဲသရေစာ၊ ချောကလက်နှင့် အစားအသောက်',
    bestForLabelEn: 'Snacks, Treats & Packaged Food',
    buildPrompt: () =>
      `A delighted character opens the exact product from the reference image, takes a joyful bite, and smiles warmly in bright cozy natural light, keeping the exact packaging design, colors, and logos completely unchanged.`,
  },

  // 246-250: Wellness, Travel, Outdoor & Pet In-Use
  {
    id: 'supplement_morning_wellness',
    number: 246,
    name: 'Daily Supplement Routine',
    descMy: 'Character က ဖြည့်စွက်စာ/ဗီတာမင်ကို မနက်ခင်းရေတစ်ခွက်နှင့်အတူ သောက်သုံးပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['wellness'],
    bestForProfiles: ['wellness_supplement', 'beverage_food'],
    bestForLabelMy: 'ဗီတာမင်၊ Collagen နှင့် ကျန်းမာရေးဖြည့်စွက်စာ',
    bestForLabelEn: 'Vitamins, Collagen & Supplements',
    buildPrompt: () =>
      `A healthy glowing character prepares and enjoys a daily serving from the exact product in the reference image beside a clear glass of water in bright morning sunlight, keeping the exact bottle or pouch design, colors, and label completely unchanged.`,
  },
  {
    id: 'massage_device_relax_use',
    number: 247,
    name: 'Massager Neck Relief Use',
    descMy: 'Character က အနှိပ်စက်/ကျန်းမာရေးပစ္စည်းကို ပခုံး/လည်ပင်းတွင် အသုံးပြုပြီး အပန်းဖြေပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['wellness', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'အနှိပ်စက်၊ ကျန်းမာရေးစက်နှင့် အပန်းဖြေပစ္စည်း',
    bestForLabelEn: 'Massagers & Recovery Devices',
    buildPrompt: () =>
      `A relaxed character comfortably applies and uses the exact product from the reference image on their neck and shoulders while seated in a warm sunlit lounge chair, keeping the exact device shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'travel_luggage_airport_roll',
    number: 248,
    name: 'Travel Gear Airport Roll',
    descMy: 'ခရီးသွား Character က ခရီးဆောင်အိတ်/ခရီးသွားပစ္စည်းကို ဆွဲသုံးပြီး သွားလာပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['fashion', 'home'],
    bestForProfiles: ['fashion_apparel', 'general'],
    bestForLabelMy: 'ခရီးဆောင်အိတ်၊ Travel Bag နှင့် ခရီးသွားပစ္စည်း',
    bestForLabelEn: 'Luggage, Suitcases & Travel Gear',
    buildPrompt: () =>
      `A stylish traveler character smoothly rolls and uses the exact product from the reference image across a bright sunlit airport concourse, keeping the exact luggage design, texture, colors, and logos completely unchanged.`,
  },
  {
    id: 'camping_outdoor_gear_use',
    number: 249,
    name: 'Outdoor Camping Gear Use',
    descMy: 'Character က Camping/Outdoor ပစ္စည်းကို သဘာဝတောတောင်ထဲတွင် လက်တွေ့အသုံးပြုပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['home', 'gadget', 'fashion'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Camping ပစ္စည်း၊ Outdoor Gear နှင့် ခရီးသွားသုံး',
    bestForLabelEn: 'Camping & Outdoor Adventure Gear',
    buildPrompt: () =>
      `An adventurous character sets up and actively uses the exact product from the reference image at a golden-hour mountain campsite surrounded by crisp nature light, faithfully preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'pet_product_happy_use',
    number: 250,
    name: 'Pet Owner & Pet In-Use',
    descMy: 'ပိုင်ရှင် Character က အိမ်မွေးတိရစ္ဆာန်ပစ္စည်းကို ခွေး/ကြောင်လေးနှင့်အတူ ချစ်စဖွယ် အသုံးပြုပြသသောပုံစံ',
    styleCategory: 'character_in_use',
    bestForCategories: ['pet'],
    bestForProfiles: ['pet_care'],
    bestForLabelMy: 'အိမ်မွေးတိရစ္ဆာန်အစာ၊ အရုပ်၊ ဘီးနှင့် Pet Gear',
    bestForLabelEn: 'Pet Care, Toys, Grooming & Pet Gear',
    buildPrompt: () =>
      `A warm smiling pet owner happily uses the exact product from the reference image together with their adorable playful pet in a sunlit cozy living room, keeping the exact product design, colors, and packaging completely unchanged.`,
  },
];
