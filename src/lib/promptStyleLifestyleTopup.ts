import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type LifestyleTopupPromptStyleId =
  | 'life_scandi_linen_bedroom'
  | 'life_minimal_home_office'
  | 'life_rainy_window_reading_nook'
  | 'life_japanese_tatami_tea_room'
  | 'life_walk_in_wardrobe_island'
  | 'life_marble_bathtub_caddy'
  | 'life_sunroom_indoor_jungle'
  | 'life_fireplace_hearth_evening'
  | 'life_bright_laundry_fresh_shelf'
  | 'life_nursery_pastel_morning'
  | 'life_pet_friendly_sunny_rug'
  | 'life_pilates_sunlit_studio'
  | 'life_morning_yoga_terrace'
  | 'life_modern_gym_locker_bench'
  | 'life_matcha_bar_marble_counter'
  | 'life_paris_bakery_pastry_table'
  | 'life_farmers_market_picnic'
  | 'life_rooftop_cocktail_sunset'
  | 'life_creative_art_studio_desk'
  | 'life_makeup_backstage_mirror'
  | 'life_barbershop_grooming_shelf'
  | 'life_home_barista_espresso_bar'
  | 'life_bali_infinity_pool_edge'
  | 'life_santorini_white_balcony'
  | 'life_swiss_chalet_snow_deck'
  | 'life_kyoto_garden_veranda'
  | 'life_first_class_flight_tray'
  | 'life_car_console_golden_drive'
  | 'life_luxury_glamping_tent'
  | 'life_european_cobblestone_cafe'
  | 'life_desert_resort_pool_cabana'
  | 'life_maldives_overwater_villa'
  | 'life_city_rooftop_garden_dusk'
  | 'life_soho_boutique_shelf'
  | 'life_korean_seongsu_cafe_loft'
  | 'life_bangkok_skytrain_sunset_bar'
  | 'life_london_bookshop_window'
  | 'life_flower_shop_marble_bench'
  | 'life_tennis_club_court_bench'
  | 'life_golf_club_morning_green'
  | 'life_night_market_lantern_stall'
  | 'life_university_campus_study'
  | 'life_weekend_suitcase_packing';

export interface LifestyleTopupReadyMadePromptStyle {
  id: LifestyleTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'lifestyle_scene';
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
  'home_kitchen',
  'skincare_beauty',
  'fashion_apparel',
  'beverage_food',
  'electronics_gadget',
  'wellness_supplement',
  'fragrance_jewelry',
  'pet_care',
  'general',
];

export const LIFESTYLE_TOPUP_READY_MADE_PROMPT_STYLES: LifestyleTopupReadyMadePromptStyle[] = [
  // 681-691: Cozy Home, Bedroom, Bath & Interior Living
  {
    id: 'life_scandi_linen_bedroom',
    number: 681,
    name: 'Scandi Sunlit Linen Bedroom',
    descMy: 'မနက်ခင်းနေရောင်ကျနေသော Scandinavian အိပ်ခန်းနှင့် လီနင်အိပ်ရာဘေးစားပွဲပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'beauty', 'wellness', 'fashion'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Night Skincare၊ အိပ်ရာခင်း/ခေါင်းအုံး၊ ဖယောင်းတိုင်၊ Sleep Care နှင့် Pajama',
    bestForLabelEn: 'Skincare, Bedding, Candles, Sleep Wellness & Loungewear',
    buildPrompt: () =>
      `Present the exact product from the reference image on a pale oak bedside table inside a sunlit Scandinavian bedroom with soft rumpled ivory linen bedding and gentle morning curtain light in creamy background bokeh, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_minimal_home_office',
    number: 682,
    name: 'Aesthetic Minimalist Desk Setup',
    descMy: 'သပ်ရပ်ခေတ်မီသော WFH အလုပ်စားပွဲနှင့် နွေးထွေးသော Desk Lamp အလင်းပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['gadget', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'beverage_food', 'general'],
    bestForLabelMy: 'Laptop/Phone Gadget၊ Keyboard/Mouse၊ Tumbler၊ Desk Organizer နှင့် ကော်ဖီ',
    bestForLabelEn: 'Desk Tech, Chargers, Audio, Tumblers & Office Accessories',
    buildPrompt: () =>
      `Showcase the exact product in the reference image neatly placed on a clean walnut minimalist home-office desk bathed in soft afternoon window light with sleek blurred tech accents and indoor greenery behind it, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_rainy_window_reading_nook',
    number: 683,
    name: 'Cozy Window Reading Nook',
    descMy: 'ပြတင်းပေါက်ဘေး စာဖတ်ထောင့်လေးနှင့် နွေးထွေးအေးချမ်းသော Cozy Home ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'wellness', 'beauty', 'fashion', 'pet'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'လက်ဖက်ရည်/ကော်ဖီ၊ ဖယောင်းတိုင်၊ Cozy Blanket၊ Hand Cream နှင့် Lifestyle',
    bestForLabelEn: 'Tea/Coffee, Candles, Blankets, Hand Care & Cozy Living',
    buildPrompt: () =>
      `Display the exact product from the reference image resting on a warm knit-draped window seat table beside softly blurred stacked books and gentle diffused rainy-afternoon daylight, with a calm slow camera push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_japanese_tatami_tea_room',
    number: 684,
    name: 'Peaceful Tatami Tea Room',
    descMy: 'ဂျပန် Tatami ဖျာခင်း လက်ဖက်ရည်ခန်းလေး၏ ငြိမ်းချမ်းသော မနက်ခင်းအလင်းပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'wellness', 'beauty'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Matcha/လက်ဖက်ရည်၊ J-Beauty Skincare၊ Aroma Incense နှင့် Zen Home',
    bestForLabelEn: 'Matcha/Tea, J-Beauty, Incense & Zen Homeware',
    buildPrompt: () =>
      `Present the exact product from the reference image on a low natural-wood tea table inside a serene Japanese tatami room illuminated by soft shoji-screen morning sunlight overlooking a tranquil green courtyard, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_walk_in_wardrobe_island',
    number: 685,
    name: 'Boutique Walk-In Closet Island',
    descMy: 'ဇိမ်ခံအဝတ်အစားခန်း Walk-In Closet မှန်စားပွဲပေါ် သပ်ရပ်စွာ ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['fashion', 'beauty', 'home'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'အိတ်/ဖိနပ်၊ မျက်မှန်၊ နာရီ၊ ရေမွှေး၊ လက်ဝတ်ရတနာနှင့် ဖက်ရှင်',
    bestForLabelEn: 'Bags, Shoes, Eyewear, Watches, Perfume & Wardrobe Pieces',
    buildPrompt: () =>
      `Showcase the exact product in the reference image displayed cleanly atop a glass-and-marble dressing island inside a warmly lit designer walk-in closet lined with softly blurred neutral couture garments, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_marble_bathtub_caddy',
    number: 686,
    name: 'Luxury Soaking Tub Caddy',
    descMy: 'ရေချိုးကန်ဘေး သစ်သားဗန်းလေးပေါ် ဖယောင်းတိုင်အလင်းနှင့် Self-Care Spa ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Body Wash/Scrub၊ Haircare၊ Bath Salt၊ Face Mask နှင့် Self-Care Item',
    bestForLabelEn: 'Body Care, Haircare, Bath Salts, Masks & Self-Care Rituals',
    buildPrompt: () =>
      `Present the exact product from the reference image sitting dry on a sleek bamboo bath tray bridging a modern freestanding marble soaking tub with soft warm spa candlelight and gentle steam bokeh in the background, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_sunroom_indoor_jungle',
    number: 687,
    name: 'Plant-Filled Sunroom Corner',
    descMy: 'အိမ်တွင်းအပင်စိမ်းလေးများနှင့် နေရောင်ခြည်နွေးနွေးဖြာကျနေသော Sunroom ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'beauty', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'Organic Skincare၊ Eco Homeware၊ Air Purifier နှင့် Botanical Lifestyle',
    bestForLabelEn: 'Organic Skincare, Eco Home, Purifiers & Plant-Lover Vibes',
    buildPrompt: () =>
      `Display the exact product from the reference image on a light rattan accent table inside a bright sunlit conservatory filled with lush potted monstera and ficus houseplants casting gentle dappled shadows, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_fireplace_hearth_evening',
    number: 688,
    name: 'Fireside Evening Living Room',
    descMy: 'ညဘက် မီးဖိုနွေးနွေးလေးရှေ့ ဧည့်ခန်းစားပွဲပေါ် သက်သောင့်သက်သာ ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'fashion', 'wellness', 'beauty', 'pet'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Winter Homeware၊ ဖယောင်းတိုင်၊ ကော်ဖီ/လက်ဖက်ရည်၊ အနွေးထည်နှင့် Gift Box',
    bestForLabelEn: 'Cozy Homeware, Candles, Hot Drinks, Knitwear & Winter Gifts',
    buildPrompt: () =>
      `Showcase the exact product in the reference image on a warm travertine living-room coffee table bathed in the soft golden evening flicker of a softly out-of-focus crackling stone fireplace behind it, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'life_bright_laundry_fresh_shelf',
    number: 689,
    name: 'Crisp Fresh Linen Shelf',
    descMy: 'သန့်ရှင်းမွှေးပျံ့သော အဝတ်ခေါက်ဖြူဖြူလေးများဘေး Bright Clean Home ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'beauty', 'fashion', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'အဝတ်လျှော်/အမွှေးဆီ၊ သန့်ရှင်းရေးပစ္စည်း၊ Towel/Linen နှင့် Clean Cotton Scent',
    bestForLabelEn: 'Fabric Care, Home Cleaners, Linens & Fresh Cotton Scents',
    buildPrompt: () =>
      `Present the exact product from the reference image on a spotless white marble utility counter beside neatly folded sunlit white cotton towels and airy morning window light, conveying crisp everyday freshness while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_nursery_pastel_morning',
    number: 690,
    name: 'Soft Pastel Family Room',
    descMy: 'နူးညံ့သော Pastel အရောင်နှင့် မနက်ခင်းနေရောင်ခြည် နွေးထွေးသော မိသားစုအခန်းပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'beauty', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'Mom & Baby Care၊ Gentle Skincare၊ Soft Homeware နှင့် Family Essential',
    bestForLabelEn: 'Family Care, Sensitive Skincare, Soft Decor & Baby Essentials',
    buildPrompt: () =>
      `Display the exact product from the reference image on a smooth pale-birch dresser inside a gentle sunlit pastel family nursery bathed in soft comforting morning light and airy cream bokeh, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_pet_friendly_sunny_rug',
    number: 691,
    name: 'Sunny Living Room Pet Corner',
    descMy: 'နေရောင်ကျနေသော ဧည့်ခန်းကော်ဇောနုနုလေးပေါ် နွေးထွေးသော Pet Lifestyle ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['pet', 'home', 'wellness'],
    bestForProfiles: ['pet_care', 'home_kitchen', 'general'],
    bestForLabelMy: 'အိမ်မွေးတိရစ္ဆာန်အစာ၊ Pet Shampoo/Toy၊ Pet Bed နှင့် Home Cleaning',
    bestForLabelEn: 'Pet Food, Pet Grooming, Toys, Beds & Pet-Friendly Home Care',
    buildPrompt: () =>
      `Showcase the exact product in the reference image standing neatly on a sunlit cream woven rug inside a bright modern pet-friendly living room with warm hardwood floors and cozy window sunlight streaming across the frame, keeping the exact product design, colors, and logos completely unchanged.`,
  },

  // 692-702: Cafes, Dining, Fitness & Active Daily Routines
  {
    id: 'life_pilates_sunlit_studio',
    number: 692,
    name: 'Sunlit Reformer Pilates Studio',
    descMy: 'နေရောင်ခြည်လင်းလက်နေသော ခေတ်မီ Pilates Studio ကြမ်းပြင်ပေါ် Clean-Girl Wellness ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['wellness', 'fashion', 'beauty', 'home'],
    bestForProfiles: ['wellness_supplement', 'fashion_apparel', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Activewear၊ Tumbler/ရေဘူး၊ Protein/Collagen၊ Pilates Gear နှင့် Clean Beauty',
    bestForLabelEn: 'Activewear, Water Bottles, Wellness, Pilates & Clean Beauty',
    buildPrompt: () =>
      `Present the exact product from the reference image on a pale oak bench inside an airy sunlit boutique Pilates studio with soft white walls, warm wood floors, and blurred reformer apparatus in serene morning light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_morning_yoga_terrace',
    number: 693,
    name: 'Sunrise Yoga Terrace Mat',
    descMy: 'မနက်ခင်းနေထွက်ချိန် ဝရန်တာ Yoga ဖျာဘေး လန်းဆန်းသော Wellness Routine ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['wellness', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['wellness_supplement', 'beverage_food', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Yoga Mat/Gear၊ Herbal/Detox Drink၊ Vitamin၊ Sunscreen နှင့် Activewear',
    bestForLabelEn: 'Yoga Gear, Detox Drinks, Vitamins, Sunscreen & Wellness',
    buildPrompt: () =>
      `Display the exact product from the reference image resting cleanly beside a neatly rolled sage-green yoga mat on a sunlit wooden garden terrace glowing with golden sunrise light and soft green foliage behind it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_modern_gym_locker_bench',
    number: 694,
    name: 'Sleek Boutique Gym Bench',
    descMy: 'ခေတ်မီ Boutique Fitness Gym ခုံတန်းပေါ် တက်ကြွခန့်ညားသော Sport Lifestyle ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['wellness', 'gadget', 'fashion', 'beauty'],
    bestForProfiles: ['wellness_supplement', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Whey Protein/Pre-Workout၊ Sport Earbuds၊ Smartwatch၊ Gym Bag နှင့် Sneaker',
    bestForLabelEn: 'Supplements, Sport Audio, Smartwatches, Sneakers & Gym Gear',
    buildPrompt: () =>
      `Showcase the exact product in the reference image placed crisply on a dark matte oak bench inside a sleek architectural luxury fitness club with moody warm accent lighting and blurred gym equipment in background bokeh, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_matcha_bar_marble_counter',
    number: 695,
    name: 'Artisan Matcha Bar Counter',
    descMy: 'ခေတ်မီ Matcha Cafe စကျင်ကျောက်ကောင်တာပေါ် သပ်ရပ်လတ်ဆတ်သော Lifestyle ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['wellness', 'home', 'beauty', 'fashion'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Matcha/Tea၊ Tumbler/Mug၊ Green Skincare နှင့် Minimalist Cafe Brand',
    bestForLabelEn: 'Matcha/Tea, Tumblers, Green Skincare & Cafe Aesthetics',
    buildPrompt: () =>
      `Present the exact product from the reference image on a bright travertine counter inside a minimalist specialty matcha bar illuminated by crisp daylight with softly blurred ceramic whisks and green tea glassware behind it, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_paris_bakery_pastry_table',
    number: 696,
    name: 'Sunlit Patisserie Brunch Table',
    descMy: 'မနက်စာ Brunch နှင့် ပါရီမုန့်ဆိုင်စားပွဲလေးပေါ် နွေးထွေးကြည်နူးဖွယ် ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'wellness', 'fashion', 'beauty'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'ကော်ဖီ/အဖျော်၊ Snack/Dessert၊ Tableware၊ မျက်မှန်/အိတ်နှင့် Weekend Lifestyle',
    bestForLabelEn: 'Coffee, Treats, Tableware, Handbags & Brunch Lifestyle',
    buildPrompt: () =>
      `Display the exact product from the reference image on a sunlit round marble brunch table inside a charming European patisserie with golden morning rays and soft cafe bokeh in the background, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'life_farmers_market_picnic',
    number: 697,
    name: 'Sunny Park Picnic Blanket',
    descMy: 'နေသာသော ပန်းခြံမြက်ခင်းပြင် Picnic ခင်းပေါ် ပျော်ရွှင်လတ်ဆတ်စွာ ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['wellness', 'fashion', 'beauty', 'home', 'pet'],
    bestForProfiles: ['beverage_food', 'fashion_apparel', 'skincare_beauty', 'pet_care'],
    bestForLabelMy: 'အအေး/Snack၊ Sunscreen၊ Summer ဖက်ရှင်၊ Pet ပစ္စည်းနှင့် Outdoor Picnic',
    bestForLabelEn: 'Drinks, Snacks, Sunscreen, Summer Style & Park Picnic Goods',
    buildPrompt: () =>
      `Showcase the exact product in the reference image nestled cleanly on a woven cream-and-gingham picnic blanket spread over sunlit park grass dappled with warm afternoon tree shadows and golden bokeh, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_rooftop_cocktail_sunset',
    number: 698,
    name: 'Rooftop Lounge Sunset Table',
    descMy: 'မြို့ပြ Rooftop Bar ညနေခင်းနေဝင်ချိန် ရွှေရောင်အလင်းဖြင့် ခေတ်မီစွာ ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['fashion', 'beauty', 'wellness', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Evening ရေမွှေး၊ Party ဖက်ရှင်/အိတ်၊ Sparkling Drink နှင့် Night-Out Gear',
    bestForLabelEn: 'Evening Perfume, Party Fashion, Drinks & Rooftop Lifestyle',
    buildPrompt: () =>
      `Present the exact product from the reference image on a gleaming dark-stone rooftop lounge table glowing in warm amber sunset twilight with sparkling out-of-focus city skyline bokeh behind it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_creative_art_studio_desk',
    number: 699,
    name: 'Sunlit Creator Studio Desk',
    descMy: 'ဖန်တီးသူ Creator ၏ နေရောင်လင်းလက်သော အလုပ်စားပွဲထက် စတိုင်ကျကျ ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Camera/Mic/Ring Light၊ Tablet/Desk Tech၊ Stationery နှင့် Creator Gear',
    bestForLabelEn: 'Creator Tech, Mics, Desk Gear, Stationery & Studio Goods',
    buildPrompt: () =>
      `Display the exact product from the reference image on a bright warm-plywood creator studio workbench bathed in north-facing skylight with subtly blurred art prints and modern studio shelving in soft depth of field, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_makeup_backstage_mirror',
    number: 700,
    name: 'Backstage Glam Vanity Mirror',
    descMy: 'ဖက်ရှင်ရှိုး Backstage အလှပြင်မှန်မီးလုံးလေးများရှေ့ တောက်ပစွာ ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Makeup/Lipstick၊ Hair Styler၊ Setting Spray နှင့် Pro Beauty Tool',
    bestForLabelEn: 'Makeup, Hair Tools, Setting Sprays & Pro Glam Beauty',
    buildPrompt: () =>
      `Showcase the exact product in the reference image on a spotless glossy backstage makeup counter illuminated by warm softly blurred Hollywood vanity mirror bulbs reflecting radiant glam highlights, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'life_barbershop_grooming_shelf',
    number: 701,
    name: 'Modern Grooming Counter',
    descMy: 'ခေတ်မီအမျိုးသား Grooming ကျောက်သားကောင်တာနှင့် နွေးထွေးသော မီးအလင်းပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'gadget', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Men Skincare/Pomade၊ Shaver/Trimmer၊ Cologne နှင့် Grooming Kit',
    bestForLabelEn: 'Men Skincare, Hair Styling, Trimmers, Cologne & Grooming',
    buildPrompt: () =>
      `Present the exact product from the reference image on a dark matte slate and warm walnut grooming counter lit by crisp architectural vanity sconce lighting with clean masculine sophistication, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_home_barista_espresso_bar',
    number: 702,
    name: 'Home Barista Coffee Station',
    descMy: 'အိမ်တွင်းကော်ဖီဖျော်စက် Barista ထောင့်လေးထက် မနက်ခင်းနေရောင်ဖြင့် ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'wellness', 'gadget'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'ကော်ဖီစေ့/မှုန့်၊ ကော်ဖီဖျော်စက်၊ Milk Frother၊ Mug နှင့် Kitchen Gadget',
    bestForLabelEn: 'Coffee, Espresso Gear, Frothers, Mugs & Kitchen Tech',
    buildPrompt: () =>
      `Display the exact product from the reference image on a sleek butcher-block home espresso bar beside softly blurred brushed-steel coffee gear bathed in warm golden sunrise kitchen light, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },

  // 703-713: Travel, Resorts, Beaches & Iconic World Destinations
  {
    id: 'life_bali_infinity_pool_edge',
    number: 703,
    name: 'Tropical Infinity Pool Edge',
    descMy: 'ဘာလီ Resort ရေကူးကန်ဘောင်ထက် စိမ်းစိုတောတောင်နောက်ခံ ဇိမ်ခံအပန်းဖြေပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'Sunscreen SPF၊ Swim/Resortwear၊ မျက်မှန်၊ Waterproof Audio နှင့် Drink',
    bestForLabelEn: 'SPF Skincare, Resortwear, Eyewear, Waterproof Tech & Drinks',
    buildPrompt: () =>
      `Showcase the exact product in the reference image standing dry on a smooth sunlit stone ledge along the edge of a shimmering turquoise tropical infinity pool overlooking lush Bali palm valley mist in golden daylight, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_santorini_white_balcony',
    number: 704,
    name: 'Santorini Sea-View Balcony',
    descMy: 'ဂရိ Santorini အဖြူရောင်ဝရန်တာနှင့် ပြာလဲ့သောပင်လယ်နောက်ခံ နွေရာသီအပန်းဖြေပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Summer Skincare/Sunblock၊ မျက်မှန်၊ ရေမွှေး၊ Resort ဖက်ရှင်နှင့် Fresh Drink',
    bestForLabelEn: 'Summer Skincare, Sunglasses, Perfume & Mediterranean Style',
    buildPrompt: () =>
      `Present the exact product from the reference image perched on a crisp whitewashed Greek stone terrace parapet overlooking deep cobalt Aegean Sea waters and sunlit white cliffside domes in soft bokeh, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_swiss_chalet_snow_deck',
    number: 705,
    name: 'Swiss Alpine Chalet Balcony',
    descMy: 'ဆွစ်ဇာလန်နှင်းတောင်တန်းနောက်ခံ သစ်သားအိမ်ဝရန်တာထက် ဆောင်းရာသီဇိမ်ခံပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Winter Moisturizer/Lip Balm၊ ဓာတ်ဘူး၊ အနွေးထည်/လက်အိတ်နှင့် Winter Travel',
    bestForLabelEn: 'Winter Skincare, Thermoses, Knitwear & Alpine Getaways',
    buildPrompt: () =>
      `Display the exact product from the reference image on a warm cedar chalet balcony table overlooking sunlit snow-capped Swiss Alps sparkling under a crisp blue winter morning sky, keeping the exact product design, colors, and logos sharp and completely unchanged.`,
  },
  {
    id: 'life_kyoto_garden_veranda',
    number: 706,
    name: 'Kyoto Zen Veranda Morning',
    descMy: 'ကျိုတိုသစ်သားဝရန်တာနှင့် ဥယျာဉ်စိမ်းလေးနောက်ခံ ငြိမ်းချမ်းသော မနက်ခင်းပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'J-Beauty Skincare၊ လက်ဖက်ရည်/Matcha၊ Aroma Oil နှင့် Calm Lifestyle',
    bestForLabelEn: 'J-Beauty, Matcha/Tea, Aroma Oils & Tranquil Living',
    buildPrompt: () =>
      `Showcase the exact product in the reference image on a polished dark-wood Kyoto engawa veranda overlooking a raked stone zen garden and sunlit Japanese maple branches swaying gently in morning breeze, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_first_class_flight_tray',
    number: 707,
    name: 'Business-Class Flight Window',
    descMy: 'လေယာဉ်ပြတင်းပေါက်တိမ်တိုက်နောက်ခံ ခရီးသွားစားပွဲပေါ် Travel Essential ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Noise-Cancelling နားကြပ်၊ Travel Size Skincare၊ Power Bank နှင့် Travel Gear',
    bestForLabelEn: 'Headphones, Travel Skincare, Chargers & Flight Essentials',
    buildPrompt: () =>
      `Present the exact product from the reference image neatly positioned on a sleek cream leather-trimmed aircraft window console overlooking luminous sunlit clouds high above the sky in serene golden light, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_car_console_golden_drive',
    number: 708,
    name: 'Scenic Sunset Car Console',
    descMy: 'နေဝင်ဆည်းဆာ ကားမောင်းခရီးစဉ် ခေတ်မီကားအတွင်းခန်း Lifestyle ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Car Mount/Charger၊ Car Perfume/Diffuser၊ Tumbler၊ မျက်မှန်နှင့် Auto Tech',
    bestForLabelEn: 'Car Tech, Auto Diffusers, Tumblers, Eyewear & Road Gear',
    buildPrompt: () =>
      `Display the exact product from the reference image resting cleanly on a sleek leather-and-matte-wood modern car interior console bathed in warm golden-hour sunset rays streaming past blurred coastal scenery outside the window, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'life_luxury_glamping_tent',
    number: 709,
    name: 'Boho Glamping Forest Deck',
    descMy: 'တောတောင်ထဲ ဇိမ်ခံ Glamping တဲနှင့် မီးကြိုးနွေးနွေးလေးများကြား Outdoor Lifestyle ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'gadget', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Camping Lamp/Gear၊ Portable Speaker၊ ဓာတ်ဘူး၊ Outdoor Wear နှင့် Pet Travel',
    bestForLabelEn: 'Glamping Gear, Portable Audio, Thermoses & Outdoor Living',
    buildPrompt: () =>
      `Showcase the exact product in the reference image on a natural timber deck table outside a sunlit canvas luxury glamping tent draped with warm twinkling twilight string lights amid tall pine trees, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_european_cobblestone_cafe',
    number: 710,
    name: 'European Cobblestone Terrace',
    descMy: 'ဥရောပကျောက်ခင်းလမ်းဘေး နေရောင်နွေးနွေး Terrace စားပွဲပေါ် စတိုင်ကျကျ ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'ဖက်ရှင်အိတ်/မျက်မှန်၊ ရေမွှေး၊ ကော်ဖီ/ဖျော်ရည်နှင့် European Chic Brand',
    bestForLabelEn: 'Handbags, Eyewear, Perfume, Coffee & European Lifestyle',
    buildPrompt: () =>
      `Present the exact product from the reference image on a sunlit bistro table lining a picturesque European cobblestone plaza with warm terracotta historic facades and soft late-afternoon golden bokeh behind it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_desert_resort_pool_cabana',
    number: 711,
    name: 'Desert Oasis Resort Cabana',
    descMy: 'Palm Springs စတိုင် သဲကန္တာရ Resort ရေကူးကန်ဘေး နေရောင်ခြည်နွေးနွေးပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Sunscreen/Bronzer၊ မျက်မှန်/ဦးထုပ်၊ Summer Drink နှင့် Desert Resort Vibe',
    bestForLabelEn: 'Sunscreen, Eyewear, Summer Drinks & Desert Resort Style',
    buildPrompt: () =>
      `Display the exact product from the reference image resting on a sun-warmed sandstone table beneath a breezy cream linen desert-resort cabana overlooking sparkling turquoise pool water and silhouetted palms, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_maldives_overwater_villa',
    number: 712,
    name: 'Overwater Lagoon Villa Deck',
    descMy: 'မော်လ်ဒိုက် ရေပေါ်ဗီလာ ကျွန်းသစ်ကုန်းပတ်နှင့် စိမ်းပြာပင်လယ်နောက်ခံ ဇိမ်ခံပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'SPF Sunscreen၊ Vacation ဖက်ရှင်၊ ရေမွှေး၊ Action Camera နှင့် Resort Item',
    bestForLabelEn: 'Sunscreen, Resort Fashion, Perfume & Island Escape Gear',
    buildPrompt: () =>
      `Showcase the exact product in the reference image on a sunlit teak lounger table on a Maldives-style overwater bungalow deck surrounded by crystal-clear shimmering turquoise lagoon waters under bright tropical skies, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_city_rooftop_garden_dusk',
    number: 713,
    name: 'Urban Rooftop Garden Dusk',
    descMy: 'မြို့ပြခေါင်မိုးဥယျာဉ်လေးထက် ညနေခင်းမီးသီးနွေးနွေးများကြား ခေတ်မီစွာ ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Urban Lifestyle၊ ဖက်ရှင်၊ Gadget၊ အဖျော်ယမကာနှင့် Modern Brand များ',
    bestForLabelEn: 'All Products — Cozy Urban Rooftop Garden Twilight Vibe',
    buildPrompt: () =>
      `Present the exact product from the reference image on a sleek concrete garden table on a lush city rooftop terrace glowing with warm overhanging cafe string lights and soft twilight skyline bokeh, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },

  // 714-723: Urban Streets, Shopping, Retail & Everyday Worlds
  {
    id: 'life_soho_boutique_shelf',
    number: 714,
    name: 'SoHo Concept Store Display',
    descMy: 'နယူးယောက် SoHo Concept ဆိုင်ကြီး၏ ခေတ်မီကျောက်သားစင်ပေါ် ခင်းကျင်းပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Skincare၊ ဖက်ရှင်၊ Gadget၊ Homeware နှင့် Concept-Store Retail Brand',
    bestForLabelEn: 'All Products — Curated SoHo Concept-Store Retail Display',
    buildPrompt: () =>
      `Display the exact product from the reference image as the hero showcase item on a sculptural travertine display table inside an airy sunlit New York SoHo concept boutique with minimal gallery shelving in soft bokeh, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_korean_seongsu_cafe_loft',
    number: 715,
    name: 'Seongsu Industrial Cafe Loft',
    descMy: 'ဆိုးလ် Seongsu-dong ခေတ်မီ Concrete Loft ကော်ဖီဆိုင်စတိုင် Trendy Lifestyle ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'K-Beauty၊ Street Fashion၊ Trendy Gadget နှင့် Specialty Coffee Brand',
    bestForLabelEn: 'K-Beauty, Seoul Streetwear, Trendy Tech & Loft Cafes',
    buildPrompt: () =>
      `Showcase the exact product in the reference image resting on a brushed stainless-steel table inside a trendy Seoul Seongsu-dong sunlit concrete loft cafe with warm industrial skylight rays and minimalist interior bokeh, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_bangkok_skytrain_sunset_bar',
    number: 716,
    name: 'Bangkok Skyline Sunset Terrace',
    descMy: 'ဘန်ကောက်မြို့ပြညနေခင်းနေဝင်ချိန် အထပ်မြင့်ဝရန်တာ ခေတ်မီအာရှမြို့ပြပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Thai/Asian Beauty၊ Urban Fashion၊ Flagship Gadget နှင့် City Lifestyle',
    bestForLabelEn: 'Asian Beauty, Urban Fashion, Tech & City Sunset Campaigns',
    buildPrompt: () =>
      `Present the exact product from the reference image on a modern sleek glass-and-stone balcony table overlooking a glowing Southeast Asian metropolitan skyline bathed in golden-violet tropical sunset light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_london_bookshop_window',
    number: 717,
    name: 'Cozy Bookshop Display Table',
    descMy: 'နွေးထွေးသော စာအုပ်ဆိုင်လေး၏ သစ်သားစားပွဲနှင့် မီးအိမ်အလင်း Dark-Academia ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['home', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['home_kitchen', 'fragrance_jewelry', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'ဖယောင်းတိုင်၊ ရေမွှေး၊ လက်ဖက်ရည်/ကော်ဖီ၊ Stationery နှင့် Cozy Gift',
    bestForLabelEn: 'Candles, Perfume, Tea/Coffee, Stationery & Cozy Gifts',
    buildPrompt: () =>
      `Display the exact product from the reference image on a warm aged oak display table inside a charming sunlit independent bookshop surrounded by softly blurred timber bookshelves and golden afternoon window light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_flower_shop_marble_bench',
    number: 718,
    name: 'Sunlit Florist Shop Counter',
    descMy: 'ပန်းဆိုင်လေး၏ စကျင်ကျောက်ကောင်တာနှင့် လတ်ဆတ်သောပန်းစည်းများကြား ပြသခြင်း',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Floral ရေမွှေး၊ Botanical Skincare၊ Gift Box နှင့် Romantic Lifestyle',
    bestForLabelEn: 'Floral Perfumes, Botanical Beauty, Gift Sets & Home Scents',
    buildPrompt: () =>
      `Showcase the exact product in the reference image arranged gracefully on a sunlit Parisian florist's marble workbench surrounded by softly out-of-focus fresh peony and eucalyptus bouquets in bright airy daylight, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_tennis_club_court_bench',
    number: 719,
    name: 'Preppy Tennis Club Bench',
    descMy: 'နေသာသော တင်းနစ်ကွင်းဘေး သစ်သားခုံတန်းထက် Old-Money Sporty Lifestyle ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['fashion', 'wellness', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'beverage_food', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Sunscreen/SPF၊ Sportwear/ဦးထုပ်၊ Electrolyte Drink နှင့် Preppy Lifestyle',
    bestForLabelEn: 'SPF Sunscreen, Activewear, Hydration Drinks & Tennis Core',
    buildPrompt: () =>
      `Present the exact product from the reference image sitting cleanly on a crisp white-slatted courtside bench overlooking a sunlit green-and-terracotta country-club tennis court in warm golden afternoon light, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_golf_club_morning_green',
    number: 720,
    name: 'Morning Golf Resort Terrace',
    descMy: 'မနက်ခင်းနေခြည်နှင့် စိမ်းလန်းသော ဂေါက်ကွင်းဝရန်တာထက် Executive Lifestyle ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'Sunscreen၊ မျက်မှန်/နာရီ၊ Tumbler၊ Smart Watch နှင့် Executive Gear',
    bestForLabelEn: 'Sunscreen, Eyewear, Watches, Tumblers & Executive Leisure',
    buildPrompt: () =>
      `Display the exact product from the reference image on a polished teak clubhouse terrace table overlooking rolling sunlit emerald golf fairways glowing in soft golden morning dew mist, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_night_market_lantern_stall',
    number: 721,
    name: 'Vibrant Night Market Bokeh',
    descMy: 'ညဈေးတန်း မီးရောင်စုံ Bokeh နောက်ခံနှင့် စည်ကားနွေးထွေးသော Asian Street Vibe ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['wellness', 'fashion', 'gadget', 'beauty'],
    bestForProfiles: ['beverage_food', 'fashion_apparel', 'electronics_gadget', 'general'],
    bestForLabelMy: 'Street Food/Snack၊ အအေးဖျော်ရည်၊ Casual ဖက်ရှင်နှင့် Portable Gadget',
    bestForLabelEn: 'Snacks, Drinks, Street Fashion & Lively Asian Night Vibes',
    buildPrompt: () =>
      `Showcase the exact product in the reference image brightly lit at center frame on a clean dark wood counter against a lively out-of-focus Asian night-market backdrop twinkling with warm golden paper lanterns and festive street bokeh, keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_university_campus_study',
    number: 722,
    name: 'Sunlit Campus Study Table',
    descMy: 'တက္ကသိုလ်စာကြည့်တိုက်/ကျောင်းဝင်း နေရောင်နွေးနွေး စားပွဲပေါ် Student Lifestyle ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Earbuds/Power Bank၊ Backpack/အိတ်၊ Everyday Lip/Sunscreen နှင့် Study Snack',
    bestForLabelEn: 'Student Tech, Bags, Daily Beauty, Drinks & Campus Essentials',
    buildPrompt: () =>
      `Present the exact product from the reference image resting neatly on a sunlit warm-oak campus library study table beside softly blurred notebooks and golden afternoon window sunlight streaming across the desk, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'life_weekend_suitcase_packing',
    number: 723,
    name: 'Aesthetic Travel Packing Lay',
    descMy: 'ခရီးထွက်ဖို့ပြင်ဆင်ထားသော ခရီးဆောင်အိတ်ဘေး နေရောင်နွေးနွေး Travel Flat-Lay ပုံစံ',
    styleCategory: 'lifestyle_scene',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Travel Essential၊ Skincare၊ Gadget၊ ဖက်ရှင်နှင့် Weekend Getaway Item အားလုံး',
    bestForLabelEn: 'All Products — Aesthetic Weekend Getaway Packing Scene',
    buildPrompt: () =>
      `Frame the exact product from the reference image cleanly positioned atop crisp sunlit cream bedding beside a softly blurred aesthetic hardshell carry-on suitcase and neutral travel accessories in warm morning light, preserving the exact product design, colors, and logos completely unchanged.`,
  },
];
