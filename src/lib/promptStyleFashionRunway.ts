import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type FashionRunwayPromptStyleId =
  | 'look_paris_fashion_week_catwalk'
  | 'look_milan_minimal_runway'
  | 'look_cyclorama_360_model_turn'
  | 'look_vogue_editorial_flash'
  | 'look_golden_studio_arch_pose'
  | 'look_monochrome_couture_stride'
  | 'look_backlit_runway_reveal'
  | 'look_brutalist_concrete_lookbook'
  | 'look_flowing_curtain_editorial'
  | 'look_backstage_runway_prep'
  | 'look_seoul_hongdae_street_ootd'
  | 'look_tokyo_harajuku_crosswalk'
  | 'look_bangkok_cafe_street_stroll'
  | 'look_paris_montmartre_stride'
  | 'look_soho_sidewalk_paparazzi'
  | 'look_notting_hill_pastel_walk'
  | 'look_rainy_neon_street_fit'
  | 'look_subway_platform_fashion'
  | 'look_rooftop_sunset_breeze_ootd'
  | 'look_european_piazza_spin'
  | 'look_arch_mirror_full_ootd'
  | 'look_walkin_closet_outfit_check'
  | 'look_fitting_room_curtain_reveal'
  | 'look_balcony_coffee_morning_fit'
  | 'look_campus_walkway_casual_ootd'
  | 'look_coastal_boardwalk_stroll'
  | 'look_art_gallery_quiet_luxury'
  | 'look_flower_market_weekend_look'
  | 'look_hotel_elevator_mirror_check'
  | 'look_luxury_car_stepout_ootd'
  | 'look_slowmo_full_hem_twirl'
  | 'look_wind_fan_studio_drape'
  | 'look_breezy_meadow_walk_flow'
  | 'look_marble_staircase_descent'
  | 'look_playful_jump_fit_bounce'
  | 'look_seated_to_stand_fit_proof'
  | 'look_pocket_and_cuff_detail_pose'
  | 'look_coat_over_shoulder_stride'
  | 'look_sunset_wind_fabric_sway'
  | 'look_multi_angle_lookbook_cuts'
  | 'look_rooftop_cocktail_evening'
  | 'look_garden_wedding_guest_look'
  | 'look_executive_glass_atrium_suit'
  | 'look_autumn_trench_leaf_walk'
  | 'look_winter_snow_knitwear_stroll'
  | 'look_tropical_resort_linen_walk'
  | 'look_pilates_matcha_athleisure'
  | 'look_sunset_music_festival_look'
  | 'look_holiday_velvet_sparkle_night'
  | 'look_global_billboard_cover_walk';

export interface FashionRunwayReadyMadePromptStyle {
  id: FashionRunwayPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'fashion_runway_lookbook';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const FASHION_RUNWAY_READY_MADE_PROMPT_STYLES: FashionRunwayReadyMadePromptStyle[] = [
  // 1001–1010: High-Fashion Runway & Studio Editorial Lookbooks
  {
    id: 'look_paris_fashion_week_catwalk',
    number: 1001,
    name: 'Paris Fashion Week Catwalk',
    descMy: 'ပါရီဖက်ရှင်ရှိုး Runway ပေါ်တွင် Model ဝတ်ဆင်လျှောက်ပြသော High-Fashion စတိုင်',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ဂါဝန်၊ Blazer/Suit၊ Designer ဖက်ရှင်အဝတ်အစားနှင့် Flagship Collection များ',
    bestForLabelEn: 'Dresses, Blazers, Suits, Designer Apparel & Hero Fashion Drops',
    buildPrompt: () =>
      `Film a prestigious Paris Fashion Week runway video where a poised fashion model walks confidently down a glossy mirror-polished catwalk wearing the exact clothing item from the reference image while blurred front-row guests and rhythmic camera flashes sparkle along the sides, preserving the exact garment cut, fabric texture, pattern, logo, and colors completely unchanged.`,
  },
  {
    id: 'look_milan_minimal_runway',
    number: 1002,
    name: 'Milan Minimalist Gallery Runway',
    descMy: 'မီလန်စတိုင် အဖြူရောင် Minimalist ပြခန်း Runway ဝတ်ဆင်လျှောက်လှမ်းမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Minimalist ဖက်ရှင်၊ Shirt/Trousers၊ Quiet-Luxury ဝတ်စုံနှင့် Office Wear များ',
    bestForLabelEn: 'Minimalist Apparel, Tailored Shirts, Trousers & Quiet-Luxury Wear',
    buildPrompt: () =>
      `Capture a sleek Milanese minimalist runway showcase where a stylish model strides smoothly across a matte cream limestone hall wearing the exact garment from the reference image bathed in soft diffused architectural skylight, tracking gently backward to display full silhouette drape while keeping the original garment design, stitching, pattern, and colors completely unchanged.`,
  },
  {
    id: 'look_cyclorama_360_model_turn',
    number: 1003,
    name: 'Studio 360° Full-Fit Model Turn',
    descMy: 'စတူဒီယိုနောက်ခံသန့်သန့်ပေါ်တွင် Model က ၃၆၀° လှည့်ပြပြီး အဝတ်အစား Fit ပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'E-Commerce အဝတ်အစားအားလုံး၊ တီရှပ်/ဂါဝန်/ဘောင်းဘီနှင့် TikTok Shop Apparel များ',
    bestForLabelEn: 'All E-Commerce Clothing, Dresses, Tops, Jeans & Fit Showcases',
    buildPrompt: () =>
      `Shoot a super-clean fashion e-commerce studio video on a seamless soft-gray infinity cyclorama where a natural model wearing the exact clothing item from the reference image slowly turns a full graceful 360 degrees under balanced softbox studio light to show front, side, and back tailoring while keeping the original garment design, logo, colors, and fabric completely unchanged.`,
  },
  {
    id: 'look_vogue_editorial_flash',
    number: 1004,
    name: 'Editorial Magazine Flash Shoot',
    descMy: 'ဖက်ရှင်မဂ္ဂဇင်း Cover ရိုက်ကွင်းလို Flash မီးတဖျပ်ဖျပ်နှင့် Pose ပြောင်းပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Statement Jacket၊ Party Dress၊ Trendy Streetwear နှင့် New Arrival Campaign များ',
    bestForLabelEn: 'Statement Jackets, Party Dresses, Streetwear & Editorial Drops',
    buildPrompt: () =>
      `Create a high-energy magazine cover-shoot video inside a crisp white photography studio where a charismatic fashion model wearing the exact outfit from the reference image shifts effortlessly through three confident editorial poses punctuated by crisp strobe flash pops, keeping the exact garment silhouette, print, logo, and colors faithfully preserved and unchanged.`,
  },
  {
    id: 'look_golden_studio_arch_pose',
    number: 1005,
    name: 'Warm Golden Arch Lookbook',
    descMy: 'ရွှေရောင်နေရောင်ခြည်ကျနေသော စတူဒီယိုမုခ်ခုံးနောက်ခံ နွေးထွေး Lookbook',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Linen ဝတ်စုံ၊ နွေရာသီဂါဝန်၊ Earth-Tone ဖက်ရှင်နှင့် Boutique Brand များ',
    bestForLabelEn: 'Linen Sets, Summer Dresses, Earth-Tone Apparel & Boutique Labels',
    buildPrompt: () =>
      `Present a warm editorial lookbook clip where a graceful model wearing the exact garment from the reference image poses naturally beside a sculpted sandstone studio arch bathed in honeyed late-afternoon window sunlight casting soft botanical shadows, keeping the original garment cut, fabric drape, logo, and colors completely intact and unchanged.`,
  },
  {
    id: 'look_monochrome_couture_stride',
    number: 1006,
    name: 'Sculpted Noir Spotlight Walk',
    descMy: 'အမှောင်နောက်ခံ မီးမောင်းတန်းအောက် ခန့်ညားစွာ လျှောက်လှမ်းသော Couture Walk',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Evening Gown၊ Black/Tailored Coat၊ Luxury Suit နှင့် Men Formal Wear များ',
    bestForLabelEn: 'Evening Gowns, Tailored Coats, Luxury Suits & Formal Apparel',
    buildPrompt: () =>
      `Film a dramatic dark-studio couture showcase where a tall model wearing the exact garment from the reference image steps forward along a razor-sharp beam of sculpted overhead spotlighting against a deep charcoal velvet backdrop, revealing rich texture and fit while keeping the original garment design, details, and colors completely unchanged.`,
  },
  {
    id: 'look_backlit_runway_reveal',
    number: 1007,
    name: 'Silhouette-to-Light Catwalk Reveal',
    descMy: 'နောက်ခံအလင်း Silhouette မှ ရှေ့သို့လျှောက်ထွက်ပြီး ဝတ်စုံအတိအကျ ပေါ်လာမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Collection Launch၊ Hero Outerwear၊ Designer Dress နှင့် VIP Teaser Video များ',
    bestForLabelEn: 'Collection Launches, Hero Outerwear, Designer Dresses & Teasers',
    buildPrompt: () =>
      `Capture a breathtaking fashion reveal starting from a backlit haze-filled runway entrance as a model wearing the exact clothing piece from the reference image walks smoothly forward into bright crisp key lights that illuminate every fold, color, and logo with crystal clarity while keeping the original garment completely unchanged.`,
  },
  {
    id: 'look_brutalist_concrete_lookbook',
    number: 1008,
    name: 'Brutalist Concrete Loft Lookbook',
    descMy: 'ခေတ်မီကွန်ကရစ် Loft နောက်ခံနှင့် ခပ်မိုက်မိုက် Street/Minimal Lookbook',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Oversized Hoodie/Tee၊ Cargo Pants၊ Denim Jacket နှင့် Korean Streetwear များ',
    bestForLabelEn: 'Oversized Hoodies, Streetwear, Denim & Architectural Minimalism',
    buildPrompt: () =>
      `Shoot a sharp contemporary lookbook inside a sunlit raw-concrete architectural loft where an effortlessly cool model wearing the exact garment from the reference image leans briefly and then walks smoothly toward the camera, highlighting natural boxy drape and texture while preserving the original clothing design, graphics, and colors completely unchanged.`,
  },
  {
    id: 'look_flowing_curtain_editorial',
    number: 1009,
    name: 'Sheer Linen Curtain Wind Pose',
    descMy: 'လေတိုက်နေသော အဖြူရောင်လိုက်ကာပါးလေးများကြား နူးညံ့သိမ်မွေ့သော ဖက်ရှင် Lookbook',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Chiffon/Silk ဂါဝန်၊ Pastel Blouse၊ Romantic Wear နှင့် Lounge/Resort Wear များ',
    bestForLabelEn: 'Silk Dresses, Pastel Blouses, Romantic Apparel & Resort Wear',
    buildPrompt: () =>
      `Film a dreamy sunlit studio editorial where a graceful model wearing the exact outfit from the reference image glides softly past billowing floor-to-ceiling sheer ivory linen curtains fluttering in a gentle breeze, keeping the exact garment pattern, silhouette, details, and colors completely clear and unchanged.`,
  },
  {
    id: 'look_backstage_runway_prep',
    number: 1010,
    name: 'Fashion Week Backstage Candid',
    descMy: 'ဖက်ရှင်ရှိုး Backstage အလင်းရောင်နှင့် သဘာဝကျကျ ဝတ်ဆင်ပြင်ဆင်မှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Designer Drop၊ Glam Party Wear၊ Trendy Jacket နှင့် Behind-the-Scenes Ad များ',
    bestForLabelEn: 'Designer Drops, Glam Party Wear, Jackets & Editorial BTS Clips',
    buildPrompt: () =>
      `Capture a lively candid backstage fashion-week clip where a smiling model wearing the exact clothing item from the reference image adjusts a cuff beside warmly lit vanity mirror bulbs and turns gracefully toward the camera with authentic editorial energy, keeping the original garment design, logo, and colors completely intact and unchanged.`,
  },

  // 1011–1020: Viral TikTok OOTD, Streetwear & Global City Walks
  {
    id: 'look_seoul_hongdae_street_ootd',
    number: 1011,
    name: 'Seoul Seongsu Street OOTD Walk',
    descMy: 'ဆိုးလ်မြို့ Seongsu ဖက်ရှင်လမ်းမပေါ်တွင် ကိုရီးယားစတိုင် OOTD လမ်းလျှောက်ပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Korean Style အဝတ်အစား၊ Cardigan/Skirt၊ Oversized Shirt နှင့် Everyday OOTD များ',
    bestForLabelEn: 'K-Fashion, Cardigans, Pleated Skirts, Casual Shirts & Daily OOTD',
    buildPrompt: () =>
      `Film a trendy Korean street-style OOTD tracking shot along a sunlit Seoul Seongsu brick cafe street where a stylish young model wearing the exact clothing piece from the reference image walks casually toward the camera with a gentle shoulder glance, preserving the exact garment fit, fabric, logo, and colors completely unchanged.`,
  },
  {
    id: 'look_tokyo_harajuku_crosswalk',
    number: 1012,
    name: 'Tokyo Street Crosswalk Stride',
    descMy: 'တိုကျိုမြို့လယ် လူကူးမျဉ်းကျားပေါ်တွင် ခပ်မိုက်မိုက် ဖက်ရှင်လျှောက်လှမ်းမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Japanese Streetwear၊ Graphic Tee/Hoodie၊ Wide-Leg Pants နှင့် Bomber Jacket များ',
    bestForLabelEn: 'Japanese Streetwear, Graphic Tees, Wide-Leg Pants & Jackets',
    buildPrompt: () =>
      `Capture a crisp cinematic street-fashion tracking clip across a sunlit Tokyo neighborhood crosswalk where an effortlessly stylish model wearing the exact outfit from the reference image strides smoothly through softly blurred city motion, keeping the original clothing cut, graphics, stitching, and colors completely accurate and unchanged.`,
  },
  {
    id: 'look_bangkok_cafe_street_stroll',
    number: 1013,
    name: 'Bangkok Sunlit Cafe Lane OOTD',
    descMy: 'ဘန်ကောက် ခေတ်မီ Cafe လမ်းကြားတွင် နေရောင်ခြည်နှင့်အတူ လတ်ဆတ်သော OOTD',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'ထိုင်း/မြန်မာ ဖက်ရှင်ဝတ်စုံ၊ Crop Top/Blouse၊ Summer Dress နှင့် Casual Set များ',
    bestForLabelEn: 'SEA Trendy Fashion, Summer Dresses, Cute Tops & Cafe-Hopping Sets',
    buildPrompt: () =>
      `Shoot an inviting sunlit Southeast Asian cafe-hopping OOTD clip along a leafy Bangkok minimalist boutique street where a radiant young model wearing the exact garment from the reference image strolls cheerfully past warm cream walls and tropical foliage, keeping the original garment pattern, fit, logo, and colors completely unchanged.`,
  },
  {
    id: 'look_paris_montmartre_stride',
    number: 1014,
    name: 'Parisian Cobblestone Chic Walk',
    descMy: 'ပါရီကျောက်ခင်းလမ်းပေါ်တွင် Chic ကျကျ လမ်းလျှောက်ပြသသော European Look',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Trench Coat၊ Knit Top၊ Midi Dress၊ Blazer နှင့် Classic Chic ဖက်ရှင်များ',
    bestForLabelEn: 'Trench Coats, Knitwear, Midi Dresses, Blazers & Parisian Chic',
    buildPrompt: () =>
      `Film an effortlessly chic Parisian street lookbook clip along a sunlit limestone boulevard with classic bistro awnings blurred behind as a poised model wearing the exact clothing item from the reference image walks smoothly toward the lens, keeping the original garment tailoring, texture, and colors completely unchanged.`,
  },
  {
    id: 'look_soho_sidewalk_paparazzi',
    number: 1015,
    name: 'New York SoHo Off-Duty Stride',
    descMy: 'နယူးယောက် SoHo လမ်းမပေါ် Celebrity Off-Duty စတိုင် ခပ်မိုက်မိုက် လမ်းလျှောက်မှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Street-Chic Jacket၊ Denim/Trousers၊ Athleisure Set နှင့် Luxury Casual များ',
    bestForLabelEn: 'Off-Duty Street Chic, Denim, Oversized Blazers & Athleisure',
    buildPrompt: () =>
      `Capture a candid celebrity off-duty street-style tracking shot along a sunny New York SoHo cast-iron sidewalk where a confident model wearing the exact outfit from the reference image strides purposefully past architectural facades with effortless cool, keeping the original garment silhouette, print, logo, and colors completely unchanged.`,
  },
  {
    id: 'look_notting_hill_pastel_walk',
    number: 1016,
    name: 'Pastel Townhouse Morning Stroll',
    descMy: 'လန်ဒန် Pastel ရောင်စုံအိမ်တန်းလမ်းမပေါ် နူးညံ့ချစ်စရာ ဖက်ရှင်လမ်းလျှောက်မှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Floral Dress၊ Pastel Cardigan၊ Spring Blouse နှင့် Cute Boutique Wear များ',
    bestForLabelEn: 'Floral Dresses, Pastel Knitwear, Spring Blouses & Boutique Wear',
    buildPrompt: () =>
      `Present a bright romantic street lookbook clip along a charming pastel-painted London townhouse lane lined with blooming greenery where a smiling model wearing the exact garment from the reference image strolls gracefully and turns softly toward the camera, preserving the original garment design, details, and colors completely unchanged.`,
  },
  {
    id: 'look_rainy_neon_street_fit',
    number: 1017,
    name: 'Midnight Neon Streetwear Walk',
    descMy: 'ညပိုင်း မိုးစိုလမ်းမ နီယွန်မီးရောင်ပြန်များကြား ခပ်မိုက်မိုက် Streetwear OOTD',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Hoodie/Windbreaker၊ Techwear၊ Leather Jacket နှင့် Dark Streetwear များ',
    bestForLabelEn: 'Hoodies, Windbreakers, Leather Jackets & Night Streetwear',
    buildPrompt: () =>
      `Shoot a moody cinematic night street-fashion video on a rain-glistened downtown avenue reflecting cool cyan and warm amber city neon bokeh as a model wearing the exact clothing item from the reference image walks powerfully toward a smooth tracking camera, keeping the original garment colors, graphics, and fit clearly lit and unchanged.`,
  },
  {
    id: 'look_subway_platform_fashion',
    number: 1018,
    name: 'Metro Platform Cinematic Stride',
    descMy: 'မြေအောက်ရထားဘူတာစင်္ကြံပေါ်တွင် ရုပ်ရှင်ဆန်ဆန် ဖက်ရှင်လျှောက်လှမ်းမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Urban Coat/Blazer၊ Denim/Cargo၊ Commuter Chic နှင့် Menswear/Unisex များ',
    bestForLabelEn: 'Urban Outerwear, Commuter Chic, Denim & Editorial Menswear',
    buildPrompt: () =>
      `Capture a cool editorial urban lookbook video inside a sleek tiled metro station platform where a poised model wearing the exact outfit from the reference image walks calmly forward as a softly blurred commuter train glides past in the background, keeping the original garment cut, details, and colors completely crisp and unchanged.`,
  },
  {
    id: 'look_rooftop_sunset_breeze_ootd',
    number: 1019,
    name: 'Golden Rooftop Skyline OOTD',
    descMy: 'တိုက်ခေါင်မိုး နေဝင်ရွှေရောင်နှင့် လေပြေကြား ဝတ်စုံအလှပြသသော OOTD',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Flowy Dress၊ Summer Shirt/Co-ord၊ Streetwear နှင့် Golden-Hour Campaign များ',
    bestForLabelEn: 'Flowy Dresses, Matching Sets, Streetwear & Golden-Hour Ads',
    buildPrompt: () =>
      `Film a glowing golden-hour rooftop fashion clip overlooking a warm sunset city skyline where a model wearing the exact clothing piece from the reference image walks along the sunlit concrete terrace as gentle evening breeze moves the fabric naturally, preserving the original garment design, logo, and colors completely unchanged.`,
  },
  {
    id: 'look_european_piazza_spin',
    number: 1020,
    name: 'Sunlit Stone Piazza Joyful Spin',
    descMy: 'ဥရောပရှေးဟောင်းရင်ပြင် နေရောင်ခြည်အောက် ဝတ်စုံလှည့်ပြသော ခရီးသွား OOTD',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Vacation Dress၊ Pleated Skirt၊ Resort Set နှင့် Holiday Outfit များ',
    bestForLabelEn: 'Vacation Dresses, Skirts, Resort Sets & Travel OOTD Reels',
    buildPrompt: () =>
      `Capture a joyful vacation lookbook clip in a warm sunlit European sandstone square where a radiant model wearing the exact garment from the reference image takes a few graceful steps and performs a light carefree spin in slow motion, keeping the original garment pattern, silhouette, and colors completely intact and unchanged.`,
  },

  // 1021–1030: Everyday Try-On, Mirror GRWM & Lifestyle Fit Clips
  {
    id: 'look_arch_mirror_full_ootd',
    number: 1021,
    name: 'Sunlit Arch Mirror GRWM Fit',
    descMy: 'အခန်းတွင်း နေရောင်ကျသော မှန်ရှည်ရှေ့တွင် TikTok GRWM ဝတ်ပြသည့် စတိုင်',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'TikTok Shop Apparel အားလုံး၊ GRWM Outfit၊ Casual Top/Pants နှင့် Dress များ',
    bestForLabelEn: 'TikTok GRWM Outfits, Everyday Tops, Jeans, Dresses & Try-Ons',
    buildPrompt: () =>
      `Film an authentic bright-bedroom TikTok GRWM try-on clip beside a tall arched gold-framed floor mirror bathed in soft morning window light where a relatable young woman wearing the exact clothing item from the reference image steps back, checks her fit from front and side angles, and smiles warmly while keeping the original garment design, logo, and colors completely unchanged.`,
  },
  {
    id: 'look_walkin_closet_outfit_check',
    number: 1022,
    name: 'Walk-In Wardrobe Outfit Check',
    descMy: 'ခေတ်မီ Walk-In အဝတ်အစားခန်းထဲတွင် ဝတ်စုံ Fit စစ်ဆေးပြသသော Try-On',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Capsule Wardrobe၊ Office Blazer/Pants၊ Knitwear နှင့် Boutique Collection များ',
    bestForLabelEn: 'Capsule Wardrobes, Blazers, Knitwear & Boutique Try-On Hauls',
    buildPrompt: () =>
      `Shoot a polished wardrobe-styling UGC video inside a warmly backlit minimalist walk-in dressing room lined with neatly curated neutral clothing rails as a poised model wearing the exact garment from the reference image smooths the hem and turns naturally to highlight the flattering fit, keeping the original garment completely unchanged.`,
  },
  {
    id: 'look_fitting_room_curtain_reveal',
    number: 1023,
    name: 'Boutique Fitting Room Reveal',
    descMy: 'ဖက်ရှင်ဆိုင် Fitting Room လိုက်ကာဖွင့်ထွက်ပြီး ဝတ်စုံအသစ်ပြသသော Hook',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'New Arrival Try-On၊ Party/Date Dress၊ Jeans/Skirt နှင့် Viral Shopping Haul များ',
    bestForLabelEn: 'Fitting-Room Hauls, Date-Night Dresses, Denim & Viral Try-Ons',
    buildPrompt: () =>
      `Create a high-retention TikTok fitting-room reveal where a cream velvet boutique dressing-room curtain pulls smoothly open and a delighted model steps out wearing the exact outfit from the reference image, turning gently to show the flattering drape under warm flattering boutique mirror lighting while keeping the original garment completely intact and unchanged.`,
  },
  {
    id: 'look_balcony_coffee_morning_fit',
    number: 1024,
    name: 'Morning Balcony Coffee Lounge',
    descMy: 'မနက်ခင်း လသာဆောင် ကော်ဖီသောက်ရင်း သက်သောင့်သက်သာ ဝတ်ဆင်ပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Loungewear/Pajama Set၊ Cozy Cardigan၊ Linen Shirt နှင့် Everyday Casual များ',
    bestForLabelEn: 'Loungewear, Soft Knit Sets, Linen Shirts & Morning Casuals',
    buildPrompt: () =>
      `Capture a serene morning lifestyle apparel clip on a sunlit city apartment balcony where a relaxed model wearing the exact clothing item from the reference image holds a warm ceramic coffee mug and leans gently into the morning breeze, showcasing soft everyday comfort while keeping the original garment design, texture, and colors completely unchanged.`,
  },
  {
    id: 'look_campus_walkway_casual_ootd',
    number: 1025,
    name: 'Sunlit Campus Tree-Lined OOTD',
    descMy: 'တက္ကသိုလ် သစ်ပင်ရိပ်လမ်းမပေါ် လူငယ်စတိုင် ပေါ့ပါးလတ်ဆတ်သော OOTD',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Varsity Jacket၊ Polo/Tee၊ Denim/Cargo နှင့် Youth/Student Fashion များ',
    bestForLabelEn: 'Varsity Jackets, Tees, Polos, Denim & Student Street Style',
    buildPrompt: () =>
      `Film a breezy youthful OOTD clip along a dappled sunlight tree-lined university campus walkway where a cheerful young model wearing the exact outfit from the reference image strolls naturally toward the camera with relaxed everyday poise, preserving the exact garment cut, print, logo, and colors completely unchanged.`,
  },
  {
    id: 'look_coastal_boardwalk_stroll',
    number: 1026,
    name: 'Ocean Boardwalk Breeze Stroll',
    descMy: 'ပင်လယ်ကမ်းခြေ သစ်သားလျှောက်လမ်းပေါ် လေညင်းခံဝတ်ဆင်ပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Maxi Dress၊ Resort Shirt/Shorts၊ Linen Co-ord နှင့် Beach Cover-Up များ',
    bestForLabelEn: 'Maxi Dresses, Resort Linen, Beach Cover-Ups & Summer Sets',
    buildPrompt: () =>
      `Shoot a sun-kissed vacation fashion video along a pale weathered-wood coastal boardwalk overlooking sparkling turquoise ocean waves as a relaxed model wearing the exact clothing item from the reference image walks effortlessly forward with the sea breeze gently rippling the fabric, keeping the original garment completely unchanged.`,
  },
  {
    id: 'look_art_gallery_quiet_luxury',
    number: 1027,
    name: 'Art Gallery Quiet-Luxury Stroll',
    descMy: 'ပန်းချီပြခန်းအတွင်း အဆင့်အတန်းမြင့် Quiet-Luxury ဝတ်ဆင်လျှောက်လှမ်းမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Old-Money/Quiet Luxury ဝတ်စုံ၊ Silk Blouse၊ Tailored Trousers နှင့် Midi Dress များ',
    bestForLabelEn: 'Quiet-Luxury Apparel, Silk Blouses, Tailored Pants & Midi Dresses',
    buildPrompt: () =>
      `Present an elevated quiet-luxury lookbook clip inside a serene sunlit white-walled contemporary art gallery where an elegant model wearing the exact garment from the reference image walks slowly past minimalist framed canvases and pauses gracefully in three-quarter profile, keeping the original clothing tailoring, texture, and colors completely unchanged.`,
  },
  {
    id: 'look_flower_market_weekend_look',
    number: 1028,
    name: 'Weekend Flower Market Stroll',
    descMy: 'စနေ/တနင်္ဂနွေ ပန်းဈေးလေးထဲ ပန်းစည်းကိုင်ပြီး ဝတ်ဆင်ပြသသော Lifestyle Look',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Sundress၊ Cottagecore/Floral Top၊ Linen Skirt နှင့် Soft Everyday Fashion များ',
    bestForLabelEn: 'Sundresses, Floral Tops, Linen Skirts & Weekend Casual Wear',
    buildPrompt: () =>
      `Capture a charming sunlit weekend fashion clip at an outdoor European flower market where a joyful model wearing the exact clothing piece from the reference image strolls gently holding a small kraft-wrapped fresh flower bouquet while softly blurred colorful blooms frame the background, keeping the original garment design and colors completely unchanged.`,
  },
  {
    id: 'look_hotel_elevator_mirror_check',
    number: 1029,
    name: 'Luxury Hotel Brass Elevator OOTD',
    descMy: 'ဇိမ်ခံဟိုတယ် ကြေးရောင်ဓာတ်လှေကားမှန်ရှေ့ Night-Out ဝတ်စုံပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Date-Night Dress၊ Evening Suit/Blazer၊ Satin Top နှင့် Going-Out Fashion များ',
    bestForLabelEn: 'Date-Night Dresses, Evening Blazers, Satin Tops & Night-Out Fits',
    buildPrompt: () =>
      `Film a chic high-status evening OOTD clip inside a warm-lit brushed-brass and smoked-mirror luxury hotel elevator as the doors glide open and a stylish model wearing the exact outfit from the reference image steps smoothly out into a marble lobby, keeping the original garment cut, sheen, and colors completely unchanged.`,
  },
  {
    id: 'look_luxury_car_stepout_ootd',
    number: 1030,
    name: 'Valet Arrival Car Step-Out Fit',
    descMy: 'ဇိမ်ခံကားတံခါးဖွင့်ပြီး ဆင်းလာသည့် Boss/Celebrity ဖက်ရှင်ဝင်ရောက်မှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Power Blazer/Suit၊ Evening Gown၊ Luxury Coat နှင့် Statement Outfit များ',
    bestForLabelEn: 'Power Suits, Luxury Coats, Evening Dresses & Statement Outfits',
    buildPrompt: () =>
      `Shoot a glamorous cinematic arrival outside a grand limestone hotel entrance where a sleek black luxury sedan door opens and a poised model wearing the exact garment from the reference image steps gracefully onto the stone walkway and walks toward the camera, preserving the exact garment design, logo, and colors completely unchanged.`,
  },

  // 1031–1040: Movement, Twirl, Fabric-Flow & Fit-Proof Motion
  {
    id: 'look_slowmo_full_hem_twirl',
    number: 1031,
    name: 'Slow-Motion 120fps Dress Twirl',
    descMy: '၁၂၀fps အနှေးပြကွက်ဖြင့် ဂါဝန်/စကတ်အနားစ ဝဲပျံသွားအောင် လှည့်ပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'A-Line/Maxi ဂါဝန်၊ Pleated စကတ်၊ Chiffon ဝတ်စုံနှင့် Flowy ဖက်ရှင်များ',
    bestForLabelEn: 'Flowy Dresses, Pleated Skirts, Chiffon Gowns & Movement Pieces',
    buildPrompt: () =>
      `Capture a mesmerizing 120fps slow-motion studio showcase bathed in warm golden rim light where a joyful model wearing the exact clothing item from the reference image spins gracefully so the fabric flares and billows smoothly in mid-air before settling cleanly, preserving the exact pattern, stitching, and colors completely unchanged.`,
  },
  {
    id: 'look_wind_fan_studio_drape',
    number: 1032,
    name: 'Studio Wind-Fan Fabric Flow Test',
    descMy: 'စတူဒီယိုလေပန်ကာဖြင့် အထည်သားပေါ့ပါးပျော့ပျောင်းမှုကို ပြသသော Drape Test',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Silk/Satin/Linen အင်္ကျီ၊ Chiffon ဂါဝန်၊ Lightweight Coat နှင့် Airy Summer Wear များ',
    bestForLabelEn: 'Silk & Satin Apparel, Linen Shirts, Chiffon & Airy Summer Wear',
    buildPrompt: () =>
      `Film a sleek high-fashion studio wind-machine commercial against a clean warm-stone backdrop where a steady gentle studio breeze ripples smoothly across the exact garment from the reference image worn by a poised model, showcasing effortless breathable drape and lightweight movement while keeping the original garment completely unchanged.`,
  },
  {
    id: 'look_breezy_meadow_walk_flow',
    number: 1033,
    name: 'Sunlit Wildflower Field Walk',
    descMy: 'နေရောင်ခြည်လွှမ်းသော ပန်းခင်းလယ်တွင် ဝတ်စုံလေတလွင့်လွင့် လျှောက်လှမ်းမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Boho/Floral ဂါဝန်၊ Cotton/Linen ဝတ်စုံ၊ Spring Collection နှင့် Romantic Brand များ',
    bestForLabelEn: 'Floral Dresses, Cotton & Linen Sets, Boho & Spring Collections',
    buildPrompt: () =>
      `Create a poetic golden-hour fashion film following a serene model wearing the exact clothing item from the reference image as she walks gently through a sunlit wildflower meadow in smooth slow motion with warm backlit sunbeams catching the moving fabric edges, keeping the original garment design and colors completely unchanged.`,
  },
  {
    id: 'look_marble_staircase_descent',
    number: 1034,
    name: 'Grand Marble Staircase Descent',
    descMy: 'ခမ်းနားသော စကျင်ကျောက်လှေကားကြီးပေါ်မှ ကျက်သရေရှိရှိ ဆင်းသက်လာမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Evening Gown၊ Formal Dress၊ Tailored Suit နှင့် Luxury Occasion Wear များ',
    bestForLabelEn: 'Evening Gowns, Formal Dresses, Luxury Suits & Occasion Wear',
    buildPrompt: () =>
      `Capture a regal slow-motion cinema tracking shot ascending smoothly as a poised model wearing the exact outfit from the reference image glides gracefully down a sweeping sunlit white-marble grand staircase, highlighting elegant posture and full-length fabric movement while keeping the original garment completely unchanged.`,
  },
  {
    id: 'look_playful_jump_fit_bounce',
    number: 1035,
    name: 'Playful Studio Leap & Bounce',
    descMy: 'စတူဒီယိုထဲ ပေါ့ပါးသွက်လက်စွာ ခုန်ပြပြီး သက်သောင့်သက်သာဖြစ်မှု ပြသစတိုင်',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Activewear/Leggings၊ Youth Streetwear၊ Casual Hoodie/Tee နှင့် Stretch Denim များ',
    bestForLabelEn: 'Activewear, Stretch Denim, Hoodies, Tees & Energetic Youth Wear',
    buildPrompt: () =>
      `Produce a joyful high-frame-rate lookbook clip on a bright pastel studio cyclorama where an energetic model wearing the exact clothing item from the reference image performs a light playful mid-air hop and lands cleanly with natural smiling energy, proving flexible fit while preserving the exact garment design, logo, and colors completely unchanged.`,
  },
  {
    id: 'look_seated_to_stand_fit_proof',
    number: 1036,
    name: 'Seated-to-Stand Crease-Free Proof',
    descMy: 'ထိုင်ရာမှထပြီး အတွန့်အကြေမရှိ သပ်ရပ်သော Fit ကို သက်သေပြ Demo',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Office Trousers/Slacks၊ Wrinkle-Free Shirt၊ Tailored Dress နှင့် Travel Wear များ',
    bestForLabelEn: 'Tailored Pants, Wrinkle-Free Shirts, Workwear & Travel Apparel',
    buildPrompt: () =>
      `Shoot a trustworthy modern fit-proof fashion clip in a sunlit minimalist studio where a stylish model wearing the exact garment from the reference image rises smoothly from a sculptural travertine stool and steps forward, demonstrating crisp flattering drape and crease-free tailoring while keeping the original garment completely unchanged.`,
  },
  {
    id: 'look_pocket_and_cuff_detail_pose',
    number: 1037,
    name: 'Hands-in-Pockets Tailoring Close-Up',
    descMy: 'အိတ်ကပ်၊ လက်ကောက်ဝတ်နှင့် ခါးပိုင်းချုပ်ရိုး Fit ကို အနီးကပ်ပြသသော Pose',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Denim/Cargo/Trousers၊ Jacket/Coat၊ Tailored Shirt နှင့် Functional Apparel များ',
    bestForLabelEn: 'Jeans, Cargo Pants, Tailored Trousers, Coats & Utility Jackets',
    buildPrompt: () =>
      `Film a crisp mid-shot apparel detail video in soft editorial daylight where a model wearing the exact clothing item from the reference image slides hands smoothly into pockets, pivots gently to show waist and shoulder fit, and lets the camera glide smoothly over clean tailoring while keeping the original garment design and colors completely unchanged.`,
  },
  {
    id: 'look_coat_over_shoulder_stride',
    number: 1038,
    name: 'Editorial Power-Walk Over-Shoulder',
    descMy: 'ဖက်ရှင်မော်ဒယ်လို အရှိန်အဝါအပြည့်ဖြင့် ရှေ့သို့လျှောက်ပြီး လှည့်ကြည့်သော Pose',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Blazer/Trench Coat၊ Leather Jacket၊ Power Dress နှင့် Menswear Outerwear များ',
    bestForLabelEn: 'Blazers, Trench Coats, Leather Jackets & Power Outerwear',
    buildPrompt: () =>
      `Capture a magnetic slow-motion fashion commercial along a sunlit travertine arcade where a confident model wearing the exact garment from the reference image strides past the camera and casts a poised over-the-shoulder look back, highlighting crisp back-and-shoulder tailoring while keeping the original garment completely unchanged.`,
  },
  {
    id: 'look_sunset_wind_fabric_sway',
    number: 1039,
    name: 'Golden Cliffside Sunset Sway',
    descMy: 'နေဝင်ချိန် ပင်လယ်ကမ်းပါး လေပြေကြား ရွှေရောင်အလင်းနှင့် ဝတ်စုံအလှပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Resort Gown၊ Silk/Linen Dress၊ Summer Collection နှင့် Luxury Campaign များ',
    bestForLabelEn: 'Resort Gowns, Summer Dresses, Linen Sets & Luxury Campaigns',
    buildPrompt: () =>
      `Film a breathtaking golden-hour cliffside fashion film overlooking shimmering ocean horizons where a graceful model wearing the exact clothing item from the reference image stands serenely as warm sunset rays illuminate flowing fabric motion in slow motion, keeping the original garment pattern, silhouette, and colors completely unchanged.`,
  },
  {
    id: 'look_multi_angle_lookbook_cuts',
    number: 1040,
    name: 'Dynamic Full-to-Detail Camera Push',
    descMy: 'တစ်ကိုယ်လုံး Fit မှ အထည်သားအနီးကပ်အထိ ချောမွေ့စွာ Zoom-In ပြသသော Lookbook',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Online Fashion Store အားလုံး၊ Embroidery/Print ဝတ်စုံနှင့် High-Conversion Ad များ',
    bestForLabelEn: 'All Fashion Stores, Embroidered Pieces & High-Conversion Ads',
    buildPrompt: () =>
      `Execute a silky continuous camera push-in inside a bright Scandinavian loft studio starting from a full head-to-toe shot of a poised model wearing the exact garment from the reference image and gliding smoothly into a crisp medium close-up of its neckline, drape, and texture while preserving the original garment completely unchanged.`,
  },

  // 1041–1050: Occasion, Night-Out, Active & Seasonal Apparel Looks
  {
    id: 'look_rooftop_cocktail_evening',
    number: 1041,
    name: 'Rooftop Cocktail Evening Glamour',
    descMy: 'ညပိုင်း Rooftop Bar မီးရောင်စုံအောက် Party/Cocktail ဝတ်စုံ ဝတ်ဆင်ပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Cocktail/Party Dress၊ Satin/Sequin Top၊ Evening Blazer နှင့် Date-Night Wear များ',
    bestForLabelEn: 'Cocktail Dresses, Satin Tops, Evening Blazers & Date-Night Fits',
    buildPrompt: () =>
      `Capture a sparkling night-out lookbook video on a glamorous candlelit rooftop terrace overlooking twinkling city skyline bokeh where an alluring model wearing the exact outfit from the reference image turns smoothly under warm golden rim lighting, preserving the original garment design, shimmer, and colors completely unchanged.`,
  },
  {
    id: 'look_garden_wedding_guest_look',
    number: 1042,
    name: 'Sunlit Garden Party Elegance',
    descMy: 'နေရောင်ခြည်လွှမ်းသော ဥယျာဉ်ပါတီနှင့် မင်္ဂလာပွဲတက် ဝတ်စုံအလှပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Wedding Guest Dress၊ မြန်မာ/အာရှပွဲတက်ဝတ်စုံ၊ Silk/Lace Dress နှင့် Pastel Suit များ',
    bestForLabelEn: 'Wedding Guest Dresses, Silk & Lace Outfits & Garden Party Wear',
    buildPrompt: () =>
      `Film a luminous afternoon garden-party lookbook along a rose-lined estate pathway bathed in soft dappled sunlight where an elegant model wearing the exact garment from the reference image strolls gracefully toward the camera with refined poise, keeping the original garment embroidery, silhouette, and colors completely unchanged.`,
  },
  {
    id: 'look_executive_glass_atrium_suit',
    number: 1043,
    name: 'Executive Glass Tower Power Look',
    descMy: 'ခေတ်မီမှန်တိုက်ရုံးခန်း Atrium တွင် Smart-Casual/Office ဝတ်စုံ ဝတ်ဆင်ပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Office Blazer/Suit၊ Smart-Casual Shirt/Pants၊ Work Dress နှင့် Corporate Wear များ',
    bestForLabelEn: 'Office Suits, Blazers, Work Dresses & Smart-Casual Apparel',
    buildPrompt: () =>
      `Shoot a sharp corporate-chic fashion clip inside a soaring sunlit glass-and-marble office tower atrium where a confident professional model wearing the exact clothing item from the reference image walks smoothly across polished stone floors with effortless executive polish, preserving the original garment tailoring and colors completely unchanged.`,
  },
  {
    id: 'look_autumn_trench_leaf_walk',
    number: 1044,
    name: 'Golden Autumn Avenue Stroll',
    descMy: 'ဆောင်းဦးသစ်ရွက်ဝါကြွေလမ်းမပေါ် Coat/Sweater ဝတ်ဆင်လျှောက်လှမ်းမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Trench Coat၊ Knit Sweater၊ Cardigan၊ Scarf/Boots Outfit နှင့် Fall Collection များ',
    bestForLabelEn: 'Trench Coats, Sweaters, Cardigans & Fall Fashion Collections',
    buildPrompt: () =>
      `Capture a cozy cinematic autumn fashion stroll along a tree-lined park avenue carpeted in golden maple leaves as crisp amber foliage drifts gently through warm afternoon sunlight around a stylish model wearing the exact garment from the reference image, keeping the original clothing design, weave, and colors completely unchanged.`,
  },
  {
    id: 'look_winter_snow_knitwear_stroll',
    number: 1045,
    name: 'Snowy Alpine Village Winter Fit',
    descMy: 'နှင်းကျနေသော ဆောင်းတွင်းမြို့လေးတွင် အနွေးထည်/Coat ဝတ်ဆင်ပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Puffer Jacket၊ Wool Coat၊ Cashmere Sweater နှင့် Winter Travel Outfit များ',
    bestForLabelEn: 'Puffer Jackets, Wool Coats, Cashmere Knitwear & Winter Travel Wear',
    buildPrompt: () =>
      `Film a magical winter-fashion lookbook along a charming snow-dusted European shopping lane glowing with warm café window lights as gentle snowflakes drift in slow motion around a smiling model wearing the exact clothing piece from the reference image, keeping the original garment structure, logo, and colors completely unchanged.`,
  },
  {
    id: 'look_tropical_resort_linen_walk',
    number: 1046,
    name: 'Luxury Palm Villa Poolside Look',
    descMy: 'အပူပိုင်း Resort ရေကူးကန်ဘေး နွေရာသီ/Linen ဝတ်စုံ လတ်ဆတ်စွာ ဝတ်ဆင်ပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Linen Set၊ Resort Dress၊ Swimwear Cover-Up နှင့် Vacation Shirt များ',
    bestForLabelEn: 'Resort Linen Sets, Vacation Dresses, Cover-Ups & Summer Wear',
    buildPrompt: () =>
      `Present a sun-drenched resort fashion film beside a turquoise tropical villa infinity pool framed by white stone arches and swaying palm shadows where a relaxed model wearing the exact garment from the reference image strolls gracefully in golden resort light, keeping the original garment pattern and colors completely unchanged.`,
  },
  {
    id: 'look_pilates_matcha_athleisure',
    number: 1047,
    name: 'Pilates-to-Cafe Athleisure Walk',
    descMy: 'Pilates/Yoga စတူဒီယိုမှ ထွက်လာသည့် Clean-Girl Athleisure ဝတ်ဆင်ပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion', 'wellness'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Yoga Set/Leggings၊ Sports Bra/Zip Top၊ Hoodie Set နှင့် Athleisure Brand များ',
    bestForLabelEn: 'Yoga Sets, Leggings, Zip Tops, Sweatsets & Clean-Girl Athleisure',
    buildPrompt: () =>
      `Shoot a fresh sunlit clean-girl athleisure clip outside a bright white Pilates studio where a healthy glowing model wearing the exact activewear outfit from the reference image walks cheerfully down the sunny sidewalk holding an iced matcha cup, highlighting sculpted comfortable fit while keeping the original garment completely unchanged.`,
  },
  {
    id: 'look_sunset_music_festival_look',
    number: 1048,
    name: 'Desert Sunset Festival Style',
    descMy: 'နေဝင်ချိန် ဂီတပွဲတော် ရွှေရောင်အလင်းနှင့် ခပ်လန်းလန်း Boho/Trendy Outfit',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Festival Outfit၊ Crochet/Boho Top၊ Denim Shorts နှင့် Statement Youth Wear များ',
    bestForLabelEn: 'Festival Outfits, Crochet & Boho Wear, Denim & Statement Youth Fashion',
    buildPrompt: () =>
      `Film a vibrant golden-hour desert festival fashion clip with softly glowing sunset palm silhouettes and warm lens flare behind an upbeat model wearing the exact clothing item from the reference image moving naturally with carefree rhythm, preserving the original garment details, print, and colors completely unchanged.`,
  },
  {
    id: 'look_holiday_velvet_sparkle_night',
    number: 1049,
    name: 'Festive Gala Champagne Sparkle',
    descMy: 'ပွဲတော်ည ရွှေရောင်မီးလုံး bokeh များကြား ခမ်းနားသော Party ဝတ်စုံပြသမှု',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'New Year/Holiday Dress၊ Velvet Suit၊ Sequin Gown နှင့် Festive Party Wear များ',
    bestForLabelEn: 'Holiday Party Dresses, Velvet Suits, Festive Gowns & Gala Wear',
    buildPrompt: () =>
      `Capture a celebratory holiday fashion clip inside a warmly twinkling ballroom filled with soft golden bokeh fairy lights where a radiant model wearing the exact garment from the reference image glides gracefully forward and turns in slow motion, preserving the original garment texture, shimmer, and colors completely unchanged.`,
  },
  {
    id: 'look_global_billboard_cover_walk',
    number: 1050,
    name: 'Global Flagship Campaign Finale',
    descMy: 'နိုင်ငံတကာ Luxury ဖက်ရှင် Brand ကြော်ငြာကြီးလို ခမ်းနားဆုံး Hero Runway Walk',
    styleCategory: 'fashion_runway_lookbook',
    bestForCategories: ['fashion'],
    bestForProfiles: ['fashion_apparel'],
    bestForLabelMy: 'Signature Collection၊ Brand Hero Video၊ Luxury Apparel နှင့် Flagship Launch များ',
    bestForLabelEn: 'Signature Collections, Flagship Fashion Films & Hero Campaigns',
    buildPrompt: () =>
      `Produce a monumental luxury-house campaign film where a commanding fashion model wearing the exact clothing piece from the reference image strides gracefully across a grand sunlit travertine architectural colonnade with sweeping cinematic camera motion and sculptural light rays, keeping the original garment cut, texture, logo, and colors completely intact and unchanged.`,
  },
];
