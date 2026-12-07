import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type TechTopupPromptStyleId =
  | 'tech_shibuya_neon_crossing'
  | 'tech_neon_tube_archway'
  | 'tech_arcade_cabinet_synth'
  | 'tech_wet_asphalt_neon_mirror'
  | 'tech_midnight_subway_light'
  | 'tech_rooftop_holo_skyline'
  | 'tech_neon_sign_alley_mist'
  | 'tech_led_matrix_wall_stage'
  | 'tech_club_laser_prism_beams'
  | 'tech_white_cleanroom_pod'
  | 'tech_exploded_wireframe_halo'
  | 'tech_magnetic_levitation_pad'
  | 'tech_carbon_fiber_wind_tunnel'
  | 'tech_titanium_microchip_stage'
  | 'tech_cryo_chamber_mist_open'
  | 'tech_optical_fiber_forest'
  | 'tech_server_rack_data_corridor'
  | 'tech_thermal_infrared_sweep'
  | 'tech_spatial_glass_ui_cards'
  | 'tech_voxel_pixel_assemble'
  | 'tech_digital_rain_code_veils'
  | 'tech_neural_network_synapse'
  | 'tech_holographic_foil_prism'
  | 'tech_cyber_grid_horizon_drive'
  | 'tech_plasma_orb_tesla_ring'
  | 'tech_lidar_point_cloud_scan'
  | 'tech_hyperloop_light_streaks'
  | 'tech_orbital_station_earthrise'
  | 'tech_esports_rgb_arena_stage'
  | 'tech_cyber_mecha_hangar_bay'
  | 'tech_ion_thruster_blue_glow'
  | 'tech_lunar_rover_crater_light'
  | 'tech_acoustic_anechoic_chamber'
  | 'tech_biotech_dna_light_helix'
  | 'tech_solar_panel_future_dome'
  | 'tech_singularity_horizon_ring';

export interface TechTopupReadyMadePromptStyle {
  id: TechTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'futuristic_tech';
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
  'electronics_gadget',
  'fashion_apparel',
  'skincare_beauty',
  'fragrance_jewelry',
  'beverage_food',
  'home_kitchen',
  'wellness_supplement',
  'pet_care',
  'general',
];

export const TECH_TOPUP_READY_MADE_PROMPT_STYLES: TechTopupReadyMadePromptStyle[] = [
  // 530-538: Cyberpunk Cities, Neon Architecture & Nightlife
  {
    id: 'tech_shibuya_neon_crossing',
    number: 530,
    name: 'Tokyo Neon Crossing Glow',
    descMy: 'တိုကျိုညမြို့ပြ Neon မီးရောင်စုံ bokeh နောက်ခံဖြင့် ခေတ်မီတောက်ပစွာ ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'နားကြပ်/ဖုန်း၊ Streetwear ဖိနပ်/မျက်မှန်၊ Energy Drink နှင့် Urban Brand',
    bestForLabelEn: 'Audio Tech, Streetwear, Energy Drinks & Urban Brands',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a sleek dark brushed-metal ledge overlooking blurred Tokyo-style neon billboards and vibrant electric magenta-cyan city light trails in smooth night bokeh, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_neon_tube_archway',
    number: 531,
    name: 'Luminous Neon Tube Arch',
    descMy: 'တောက်ပသော Neon မီးချောင်းခုံးတန်းများကြား ခေတ်မီစတူဒီယိုပုံစံ ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'LED Gadget၊ ဖိနပ်/Streetwear၊ Gaming Gear နှင့် Modern Launch များ',
    bestForLabelEn: 'LED Tech, Sneakers, Gaming Gear & Modern Social Launches',
    buildPrompt: () =>
      `Present the exact product in the reference image centered beneath a receding sequence of glowing cyan and electric-violet neon glass arches reflecting across a glossy black studio floor, with a sleek forward camera glide keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_arcade_cabinet_synth',
    number: 532,
    name: 'Retro Neon Arcade Pulse',
    descMy: 'Neon Arcade ဂိမ်းခန်းမီးရောင်စုံနှင့် Synthwave စွမ်းအင်ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Gaming Mouse/Keyboard၊ နားကြပ်၊ Energy Drink နှင့် Gen-Z Streetwear',
    bestForLabelEn: 'Gaming Peripherals, Headphones, Energy Drinks & Gen-Z Gear',
    buildPrompt: () =>
      `Display the exact product from the reference image on a dark mirrored arcade stage surrounded by softly out-of-focus neon pink and turquoise retro synth lights pulsing in crisp rhythm, with an energetic camera orbit preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_wet_asphalt_neon_mirror',
    number: 533,
    name: 'Wet Asphalt Neon Reflection',
    descMy: 'မိုးရေစိုလမ်းမပေါ် Neon မီးရောင်ပြန်ဟပ်နေသော ညမြို့ပြ Street-Tech ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'ဖိနပ်၊ Action Camera၊ ဖုန်း/နားကြပ်နှင့် Night Urban Lifestyle',
    bestForLabelEn: 'Sneakers, Action Tech, Phones & Night Urban Lifestyle',
    buildPrompt: () =>
      `Capture a dramatic low-angle night commercial of the exact product from the reference image resting cleanly above glossy rain-slicked dark asphalt rippling with vivid electric-blue and coral neon reflections, keeping the exact product dry, sharp, and completely unchanged in design, colors, and logos.`,
  },
  {
    id: 'tech_midnight_subway_light',
    number: 534,
    name: 'Futuristic Metro Speed Light',
    descMy: 'အနာဂတ်မြေအောက်ရထား အလင်းတန်းများ ဖြတ်ပြေးနေသော High-Speed Tech ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Fast Charger၊ Noise-Cancelling Earbuds၊ ဖိနပ်နှင့် Urban Commuter Gear',
    bestForLabelEn: 'Fast Chargers, Earbuds, Commuter Tech & Sport Footwear',
    buildPrompt: () =>
      `Showcase the exact product in the reference image standing rock-steady on a brushed steel platform inside a sleek futuristic transit station as luminous motion-blurred neon train light streaks race smoothly behind it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_rooftop_holo_skyline',
    number: 535,
    name: 'Neo-Tokyo Rooftop Holograms',
    descMy: 'အနာဂတ်မိုးမျှော်တိုက်ခေါင်မိုးထက် Hologram မြို့ပြနောက်ခံဖြင့် ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Flagship Smartphone၊ Smart Watch၊ Gaming Gear နှင့် Sci-Fi Launch',
    bestForLabelEn: 'Flagship Phones, Smartwatches, Gaming & Sci-Fi Launches',
    buildPrompt: () =>
      `Present the exact product from the reference image on a high-altitude glass helipad overlooking a misty futuristic cyberpunk megacity skyline illuminated by floating cyan holographic light spires in distant bokeh, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'tech_neon_sign_alley_mist',
    number: 536,
    name: 'Misty Neon Alley Glow',
    descMy: 'မြူခိုးနုနုကြား တောက်ပနေသော Neon မီးရောင်စုံ Cyber Alley ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Streetwear၊ Audio Gadget၊ Bold ရေမွှေးနှင့် Night Club/Party Item',
    bestForLabelEn: 'Streetwear, Audio Gear, Bold Perfume & Nightlife Goods',
    buildPrompt: () =>
      `Display the exact product from the reference image on a dark metallic pedestal inside an atmospheric neon-lit twilight alley where soft glowing volumetric mist drifts slowly past electric magenta and teal rim lights, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_led_matrix_wall_stage',
    number: 537,
    name: 'Giant LED Matrix Stage',
    descMy: 'ခမ်းနားသော LED Screen နံရံကြီးရှေ့ Tech Keynote Launch လို ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Product Launch အသစ်၊ Gadget၊ ဖိနပ်၊ Skincare နှင့် Keynote Hero Ad',
    bestForLabelEn: 'All Products — Flagship Keynote LED Wall Launch Stage',
    buildPrompt: () =>
      `Illuminate the exact product in the reference image on a sleek dark glass stage in front of a sweeping curved futuristic LED dot-matrix light wall pulsing with subtle geometric cyan-and-white energy waves, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'tech_club_laser_prism_beams',
    number: 538,
    name: 'Volumetric Club Laser Beams',
    descMy: 'လေထုထဲဖြတ်သန်းနေသော ရောင်စုံ Laser အလင်းတန်းများကြား Dynamic ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Bluetooth Speaker၊ DJ/Audio Gear၊ Energy Drink နှင့် Party/Glow Product',
    bestForLabelEn: 'Speakers, Audio Gear, Energy Drinks & Nightlife Drops',
    buildPrompt: () =>
      `Create an electrifying dark-studio commercial where crisp volumetric cyan, violet, and ice-white laser beams fan slowly through fine atmospheric haze behind the exact product from the reference image, with a steady push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 539-547: Flagship Apple/Sci-Fi Lab, Cleanroom & Hardware Precision
  {
    id: 'tech_white_cleanroom_pod',
    number: 539,
    name: 'Minimalist Sci-Fi Cleanroom',
    descMy: 'ဖြူစင်တောက်ပသော အနာဂတ်သိပ္ပံဓာတ်ခွဲခန်း Cleanroom အတွင်း ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'beauty', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Flagship Gadget၊ Clinical Skincare၊ Beauty Device နှင့် Smart Home',
    bestForLabelEn: 'Flagship Tech, Clinical Skincare, Beauty Devices & Appliances',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a seamless pure-white sculpted laboratory pod inside a luminous futuristic cleanroom with soft diffused overhead LED panel strips, preserving the exact product design, colors, and logos with pristine accuracy.`,
  },
  {
    id: 'tech_exploded_wireframe_halo',
    number: 540,
    name: 'Blueprint Wireframe Halo',
    descMy: '3D CAD အင်ဂျင်နီယာ Wireframe အလင်းလိုင်းများ Product ပတ်လည် ဝန်းရံနေသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'home', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Smart Tech၊ Power Tools၊ ဖိနပ်/နာရီနှင့် Engineering-Focused Product',
    bestForLabelEn: 'Smart Tech, Precision Appliances, Watches & Engineered Gear',
    buildPrompt: () =>
      `Present the exact product in the reference image inside a deep sapphire-black engineering studio surrounded by crisp glowing holographic CAD wireframe rings and precision measurement arcs orbiting smoothly around it, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_magnetic_levitation_pad',
    number: 541,
    name: 'Mag-Lev Floating Pad',
    descMy: 'သံလိုက်စက်ကွင်းပြားအထက် လေထဲငြိမ့်ညောင်းစွာ လွင့်မျောနေသော Future Tech ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Wireless Charger/MagSafe၊ နားကြပ်၊ ဖိနပ်၊ နာရီနှင့် Smart Gadget',
    bestForLabelEn: 'Wireless Chargers, Earbuds, Sneakers, Watches & Smart Tech',
    buildPrompt: () =>
      `Animate the exact product from the reference image levitating effortlessly a few inches above a sleek circular matte-black magnetic levitation pad ringed with a subtle pulsing ice-blue LED glow in a modern tech studio, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_carbon_fiber_wind_tunnel',
    number: 542,
    name: 'Aero Wind-Tunnel Airflow',
    descMy: 'Carbon Fiber နှင့် လေခွင်းအား Smoke Streamline များ စီးဆင်းဖြတ်သန်းနေသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'home_kitchen', 'general'],
    bestForLabelMy: 'Hair Dryer/Fan၊ Running ဖိနပ်၊ Car/Bike Accessory နှင့် Aero Gadget',
    bestForLabelEn: 'Hair Dryers, Fans, Running Shoes, Auto & Aero Tech',
    buildPrompt: () =>
      `Showcase the exact product from the reference image positioned on a woven dark carbon-fiber deck inside a sleek aerodynamic testing tunnel as luminous white laminar airflow smoke ribbons glide gracefully over and around it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_titanium_microchip_stage',
    number: 543,
    name: 'Silicon Wafer Prism Stage',
    descMy: 'တောက်ပပြိုးပြက်နေသော Microchip Silicon Wafer မျက်နှာပြင်ပေါ် ခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Smartphone/Laptop ပစ္စည်း၊ SSD/Charger၊ Smart Watch နှင့် High-Tech',
    bestForLabelEn: 'Phones, Chargers, Storage, Smartwatches & Computing Tech',
    buildPrompt: () =>
      `Display the exact product in the reference image standing atop a gleaming iridescent silicon microchip wafer surface reflecting subtle rainbow micro-circuit geometry under crisp cool studio spotlights, keeping the exact product design, colors, and logos razor-sharp and completely unchanged.`,
  },
  {
    id: 'tech_cryo_chamber_mist_open',
    number: 544,
    name: 'Cryo Vault Mist Opening',
    descMy: 'အနာဂတ် Cryo ဗီရိုတံခါးပွင့်လာပြီး အအေးငွေ့များကြားမှ Product ပေါ်ထွက်လာသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'beauty', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'Gaming Cooling Tech၊ Cooling Skincare၊ Iced Drink နှင့် Hero Launch',
    bestForLabelEn: 'Cooling Tech, Cryo Skincare, Cold Drinks & Sci-Fi Reveals',
    buildPrompt: () =>
      `Reveal the exact product from the reference image standing inside an illuminated brushed-titanium sci-fi vault as sleek metallic doors glide open and crisp chilled blue-white mist spills softly across the pedestal, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_optical_fiber_forest',
    number: 545,
    name: 'Glowing Fiber-Optic Strands',
    descMy: 'တလက်လက်တောက်ပနေသော Fiber-Optic အလင်းမျှင်လေးများ ဝန်းရံနေသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Wi-Fi/Tech Gadget၊ High-Speed Charger၊ Serum နှင့် Luminous Luxury',
    bestForLabelEn: 'Connectivity Tech, Fast Chargers, Serums & Luminous Goods',
    buildPrompt: () =>
      `Present the exact product from the reference image centered amid hundreds of slender translucent fiber-optic glass strands glowing with gentle pulsing cyan and silver light tips in a sleek dark studio, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_server_rack_data_corridor',
    number: 546,
    name: 'AI Data Center Corridor',
    descMy: 'ခေတ်မီ AI Data Center မီးတန်းစင်္ကြံအတွင်း High-Tech ဆန်စွာ ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'home'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'general'],
    bestForLabelMy: 'AI Gadget၊ Computer/Office Tech၊ Router နှင့် Smart Electronics',
    bestForLabelEn: 'AI Gadgets, Office Tech, Networking & Smart Electronics',
    buildPrompt: () =>
      `Showcase the exact product in the reference image on a sleek smoked-glass plinth down the center of a symmetrical futuristic data-center corridor lined with softly blinking cool-blue LED light columns in deep perspective bokeh, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_thermal_infrared_sweep',
    number: 547,
    name: 'Precision Sensor Sweep',
    descMy: 'အနီအောက်ရောင်ခြည် Sensor အလင်းတန်း ဖြတ်သန်းစစ်ဆေးပြသော High-Tech Demo ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Beauty Device၊ Smart Thermometer/Watch၊ Appliance နှင့် Clinical Tech',
    bestForLabelEn: 'Beauty Devices, Wearables, Smart Appliances & Clinical Tech',
    buildPrompt: () =>
      `Create a crisp high-tech demonstration where a slender luminous horizon-blue optical sensor light plane glides smoothly across the dark architectural space behind the exact product from the reference image, highlighting its sleek craftsmanship while keeping its exact design, colors, and logos completely unchanged.`,
  },

  // 548-556: Holographic, Spatial UI & Digital Dimension Effects
  {
    id: 'tech_spatial_glass_ui_cards',
    number: 548,
    name: 'Spatial Glass UI Panels',
    descMy: 'လေထဲလွင့်နေသော မှန်ကြည် Spatial UI Panel လေးများ Product ပတ်လည် ဝန်းရံနေသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Smart Gadget၊ App-Connected ပစ္စည်း၊ Skincare နှင့် Modern AR Look',
    bestForLabelEn: 'All Products — Vision-Style Floating Glass Spatial UI',
    buildPrompt: () =>
      `Present the exact product from the reference image in a bright airy modern studio flanked by sleek translucent frosted-glass spatial UI panels glowing softly with minimalist abstract light bars floating in mid-air without covering the product, keeping its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'tech_voxel_pixel_assemble',
    number: 549,
    name: 'Luminous Pixel Wave Reveal',
    descMy: 'တောက်ပသော 3D Digital Pixel တုံးငယ်လေးများ လှိုင်းထရွေ့လျားနေသော ခေတ်မီပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'home', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Gaming/Tech Gadget၊ Digital Accessory၊ ဖိနပ်နှင့် Youth Streetwear',
    bestForLabelEn: 'Gaming Tech, Accessories, Sneakers & Digital-Native Brands',
    buildPrompt: () =>
      `Showcase the exact product in the reference image standing crisp at center frame while a rippling floor of glowing translucent 3D glass pixel cubes rises and settles in smooth digital wave patterns around it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_digital_rain_code_veils',
    number: 550,
    name: 'Emerald Code Rain Backdrop',
    descMy: 'Matrix စတိုင် အစိမ်းရောင် Digital အလင်းစက်များ ညင်သာစွာ စီးကျနေသော Cyber ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Gaming/PC Gear၊ Cyber မျက်မှန်/ဖက်ရှင်၊ Tech Gadget နှင့် Energy Drink',
    bestForLabelEn: 'PC & Gaming Gear, Cyber Eyewear, Tech & Energy Drinks',
    buildPrompt: () =>
      `Display the exact product from the reference image illuminated by crisp emerald rim lighting on a matte obsidian pedestal with softly blurred vertical streams of luminous green cyber light particles cascading gently in the dark background, keeping the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'tech_neural_network_synapse',
    number: 551,
    name: 'AI Neural Synapse Web',
    descMy: 'AI ဦးနှောက်ကွန်ရက်လို တောက်ပသော အလင်းစက်နှင့် မျဉ်းကြောင်းများ ချိတ်ဆက်လင်းလက်နေသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'wellness', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'wellness_supplement', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'AI/Smart Gadget၊ Brain/Focus Supplement၊ Science Skincare နှင့် Innovation',
    bestForLabelEn: 'AI Tech, Nootropics/Wellness, Science Skincare & Smart Home',
    buildPrompt: () =>
      `Present the exact product from the reference image suspended gently before an expansive dark cosmos of glowing blue-and-gold neural network light nodes pulsing with delicate synaptic light trails in smooth slow motion, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_holographic_foil_prism',
    number: 552,
    name: 'Iridescent Cyber Foil Sheen',
    descMy: 'သက်တံ့ရောင်ပြေး Holographic သတ္တုပြားအလင်းပြန်မှုဖြင့် Y2K Futurism ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Y2K ဖက်ရှင်၊ Makeup/Highlighter၊ Phone Case နှင့် Trendy Gadget',
    bestForLabelEn: 'Y2K Fashion, Cosmetics, Phone Accessories & Trendy Tech',
    buildPrompt: () =>
      `Showcase the exact product in the reference image posed against liquid-smooth shimmering holographic chrome foil waves shifting seamlessly through pastel silver, aqua, and violet reflections in soft studio motion, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'tech_cyber_grid_horizon_drive',
    number: 553,
    name: 'Synthwave Laser Highway',
    descMy: 'အရှိန်ပြင်းပြင်းပြေးနေသော Neon Laser အဝေးပြေးလမ်းနောက်ခံ Retro-Future ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Car Gadget၊ Gaming/Audio၊ ဖိနပ်၊ Energy Drink နှင့် Speed Launch',
    bestForLabelEn: 'Auto Tech, Gaming Audio, Sneakers & High-Speed Launches',
    buildPrompt: () =>
      `Frame the exact product from the reference image hovering steadily over a sleek dark-glass speedway streaked with rushing electric-cyan and hot-pink neon laser lane lines racing toward a glowing futuristic horizon, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_plasma_orb_tesla_ring',
    number: 554,
    name: 'Violet Plasma Energy Ring',
    descMy: 'ခရမ်းရောင် Plasma စွမ်းအင်စက်ကွင်း တောက်ပလှည့်ပတ်နေသော High-Power ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Fast Power Bank၊ Gaming Gear၊ Sport Pre-Workout နှင့် High-Energy Item',
    bestForLabelEn: 'Power Banks, Gaming Gear, Sport Energy & Bold Launches',
    buildPrompt: () =>
      `Display the exact product from the reference image centered inside a glowing ring of silky violet-and-cyan plasma energy filaments shimmering dynamically in slow motion within a dark studio, with a tight heroic push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_lidar_point_cloud_scan',
    number: 555,
    name: '3D LiDAR Point-Cloud Scan',
    descMy: 'တလက်လက်တောက်ပသော 3D LiDAR အစက်အပြောက်များဖြင့် စကင်န်ဖတ်ပြသသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Smart Vacuum/Robot၊ Camera/Phone၊ Modern Sneaker နှင့် Tech Launch',
    bestForLabelEn: 'Smart Appliances, Cameras, Phones, Footwear & Tech Launches',
    buildPrompt: () =>
      `Create a sleek architectural tech commercial where a luminous grid of tiny cyan 3D LiDAR scanner light dots sweeps smoothly across the surrounding dark studio geometry while keeping the exact product from the reference image solid, razor-sharp, and completely unchanged in design, colors, and logos.`,
  },
  {
    id: 'tech_hyperloop_light_streaks',
    number: 556,
    name: 'Hyperloop Warp Light Streaks',
    descMy: 'အလင်းအမြန်နှုန်း Hyperloop လိုဏ်ခေါင်းအတွင်း အလင်းတန်းများ ဖြတ်ပြေးနေသောပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Fast-Charging Tech၊ Running ဖိနပ်၊ Energy Drink နှင့် Speed Campaign',
    bestForLabelEn: 'Fast-Charging Tech, Running Shoes & Ultra-Speed Campaigns',
    buildPrompt: () =>
      `Present the exact product in the reference image suspended rock-steady at the core of a futuristic hyperloop tube as crisp white and cobalt warp-speed light streaks race past into infinity, with a focused push-in preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 557-565: Spacecraft, Mech, Esport & Next-Gen Energy
  {
    id: 'tech_orbital_station_earthrise',
    number: 557,
    name: 'Orbital Station Earth View',
    descMy: 'အာကာသစခန်း ပြတင်းပေါက်ကြီးမှ ကမ္ဘာမြေအပြာရောင်မြင်ကွင်းနောက်ခံ Sci-Fi ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'wellness', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'Flagship Tech၊ Future-Grade Skincare၊ Watch နှင့် Visionary Launch',
    bestForLabelEn: 'Flagship Tech, Advanced Skincare, Watches & Visionary Drops',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a sleek brushed-aluminum console inside an orbital spacecraft observation bay with the glowing curved blue horizon of Earth shimmering outside the panoramic window, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_esports_rgb_arena_stage',
    number: 558,
    name: 'Esports RGB Arena Spotlight',
    descMy: 'Esports ပြိုင်ပွဲစင်မြင့်ကြီးထက် RGB မီးမောင်းတန်းများနှင့် ခမ်းနားစွာ ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Gaming Headset/Mouse၊ Gaming Chair၊ Energy Drink နှင့် Esports Merch',
    bestForLabelEn: 'Gaming Headsets, Mice, Energy Drinks & Esports Gear',
    buildPrompt: () =>
      `Present the exact product from the reference image elevated on a hexagonal matte-black esports champion plinth bathed in sweeping electric-blue and crimson RGB stadium spotlights and light atmospheric haze, keeping the exact product design, colors, and logos crisp and completely unchanged.`,
  },
  {
    id: 'tech_cyber_mecha_hangar_bay',
    number: 559,
    name: 'Futuristic Mecha Hangar Bay',
    descMy: 'Sci-Fi စက်ရုပ်စခန်းကြီး၏ သတ္တုတံခါးနှင့် မီးတန်းများကြား ခန့်ညားစွာ ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'home', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Rugged Tech၊ Power Tools၊ Gaming Gear နှင့် Heavy-Duty Gadget',
    bestForLabelEn: 'Rugged Tech, Power Tools, Gaming & Heavy-Duty Gear',
    buildPrompt: () =>
      `Display the exact product in the reference image resting on a heavy matte-titanium hydraulic platform inside an expansive futuristic sci-fi hangar bay lit by warm amber floor strip lights and cool steel overhead beams, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_ion_thruster_blue_glow',
    number: 560,
    name: 'Ion Thruster Blue Pulse',
    descMy: 'အပြာရောင် Ion စွမ်းအင်အလင်းလှိုင်းများ ညင်သာစွာ တောက်ပနေသော Aerospace ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Air Purifier/Fan၊ Hair Dryer၊ Fast Charger နှင့် High-Power Tech',
    bestForLabelEn: 'Purifiers, Hair Tools, Fast Chargers & Aerospace Tech',
    buildPrompt: () =>
      `Showcase the exact product from the reference image framed in front of a concentric circular cobalt-blue ion light ring radiating clean shimmering energy pulses across a sleek dark studio, with a refined camera glide preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_lunar_rover_crater_light',
    number: 561,
    name: 'Lunar Base Tech Showcase',
    descMy: 'လကမ္ဘာမျက်နှာပြင်နှင့် အာကာသနေရောင်ခြည်အောက် ခေတ်လွန် Sci-Fi ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'skincare_beauty'],
    bestForLabelMy: 'Sneakers၊ Smart Watch၊ Flagship Gadget နှင့် Out-of-This-World Launch',
    bestForLabelEn: 'Sneakers, Smartwatches, Flagship Tech & Space-Age Launches',
    buildPrompt: () =>
      `Present the exact product from the reference image perched on a crisp metallic titanium stand atop fine silvery lunar crater dust with crisp raking sunlight and a deep star-filled space sky behind it, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_acoustic_anechoic_chamber',
    number: 562,
    name: 'Acoustic Studio Sound Chamber',
    descMy: 'အသံလုံ Acoustic ခန်းမ၏ ဂျီဩမေတြီနံရံနှင့် LED အလင်းတန်းများကြား ပြသခြင်း',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['gadget', 'home'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'general'],
    bestForLabelMy: 'Earbuds/Headphone၊ Microphone၊ Bluetooth Speaker နှင့် Studio Gear',
    bestForLabelEn: 'Earbuds, Headphones, Microphones, Speakers & Studio Tech',
    buildPrompt: () =>
      `Display the exact product in the reference image inside a dramatic modern acoustic studio lined with sculpted matte-charcoal sound-absorbing foam wedges edged in crisp warm-white and cyan LED rim strips, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_biotech_dna_light_helix',
    number: 563,
    name: 'Biotech Light Helix Glow',
    descMy: 'Biotech သိပ္ပံအလင်းလှိုင်း Helix လေးများ လှည့်ပတ်တောက်ပနေသော Clinical Future ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['beauty', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Anti-Aging/Peptide Serum၊ Collagen/Vitamin၊ Beauty Tech နှင့် Science Brand',
    bestForLabelEn: 'Peptide Skincare, Supplements, Beauty Tech & Biotech Brands',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a crystal-clear laboratory glass stage while delicate luminous pearl-and-aqua light helix strands spiral gently in soft focus behind it in a bright clean biotech studio, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_solar_panel_future_dome',
    number: 564,
    name: 'Solarpunk Glass Tech Dome',
    descMy: 'သဘာဝအစိမ်းရောင်နှင့် ဖန်လုံအိမ်အနာဂတ်နည်းပညာ ပေါင်းစပ်ထားသော Solarpunk ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ['home', 'gadget', 'wellness', 'beauty'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'Eco-Tech၊ Smart Home၊ Sustainable Skincare နှင့် Clean Energy Brand',
    bestForLabelEn: 'Eco-Tech, Smart Home, Clean Beauty & Sustainable Brands',
    buildPrompt: () =>
      `Present the exact product from the reference image on a sleek sunlit white composite pedestal inside a bright futuristic glass geodesic solarpunk atrium blending clean architectural light strips with lush soft-focus indoor greenery, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'tech_singularity_horizon_ring',
    number: 565,
    name: 'Luminous Singularity Ring',
    descMy: 'အလင်းစက်ဝိုင်းကြီးတစ်ခု နောက်ခံတွင် ခမ်းနားစွာ တောက်ပနေသော Sci-Fi Icon ပုံစံ',
    styleCategory: 'futuristic_tech',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Flagship Launch၊ Hero Product၊ Gadget၊ ရေမွှေးနှင့် Iconic Sci-Fi Ad',
    bestForLabelEn: 'All Products — Iconic Sci-Fi Luminous Halo Ring Hero Shot',
    buildPrompt: () =>
      `Elevate the exact product in the reference image on a mirror-dark glass stage centered cleanly inside a giant radiant white-gold and electric-blue sci-fi light ring glowing serenely in a vast dark horizon chamber, preserving the exact product design, colors, and logos completely unchanged.`,
  },
];
