import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type ImpactTopupPromptStyleId =
  | 'imp_meteor_crater_landing'
  | 'imp_sonic_boom_shockwave'
  | 'imp_lightning_strike_arrival'
  | 'imp_glass_wall_smash_through'
  | 'imp_volcanic_rock_crack_open'
  | 'imp_gold_bullion_burst_vault'
  | 'imp_water_crown_splash_rise'
  | 'imp_ice_block_shatter_freeze'
  | 'imp_concrete_floor_uplift'
  | 'imp_supernova_light_flash'
  | 'imp_bank_vault_door_swing'
  | 'imp_iris_aperture_blade_open'
  | 'imp_hydraulic_stage_elevator'
  | 'imp_monolith_pillar_split'
  | 'imp_laser_cage_deactivation'
  | 'imp_clockwork_gear_unfold'
  | 'imp_steel_shutter_slam_open'
  | 'imp_magnetic_cube_explode'
  | 'imp_glass_capsule_depressurize'
  | 'imp_carbon_fiber_wings_open'
  | 'imp_silk_cloth_whip_pull'
  | 'imp_liquid_chrome_peel_away'
  | 'imp_rose_petal_vortex_bloom'
  | 'imp_desert_dune_wind_sweep'
  | 'imp_water_curtain_parting'
  | 'imp_fire_ring_ignition_rise'
  | 'imp_cloud_bank_parting_sun'
  | 'imp_butterfly_swarm_scatter'
  | 'imp_ink_mist_clearing_reveal'
  | 'imp_crystal_geode_crack_glow'
  | 'imp_stadium_spotlight_snap'
  | 'imp_laser_beam_scan_materialize'
  | 'imp_spotlight_eclipse_corona'
  | 'imp_mirror_corridor_shatter'
  | 'imp_pyrotechnic_spark_curtain'
  | 'imp_paper_backdrop_rip_open'
  | 'imp_magnetic_levitation_lock'
  | 'imp_holo_glitch_solidify'
  | 'imp_grand_finale_crown_reveal';

export interface ImpactTopupReadyMadePromptStyle {
  id: ImpactTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'impact_reveal';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const IMPACT_TOPUP_READY_MADE_PROMPT_STYLES: ImpactTopupReadyMadePromptStyle[] = [
  // 762–771: Explosive & Shockwave Drops
  {
    id: 'imp_meteor_crater_landing',
    number: 762,
    name: 'Meteor Impact Crater Reveal',
    descMy: 'ဥက္ကာခဲကဲ့သို့ ပြင်းထန်စွာကျရောက်ပြီး ဖုန်လှိုင်းနှင့်အတူ ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'Flagship Tech၊ Sport Sneaker၊ Energy Drink၊ Men Perfume နှင့် Hero Launch များ',
    bestForLabelEn: 'Flagship Tech, Sport Sneakers, Energy Drinks & Bold Launches',
    buildPrompt: () =>
      `Create a blockbuster superhero-landing reveal where the exact product from the reference image touches down powerfully onto dark obsidian stone, sending a crisp circular shockwave of fine dust and glowing amber sparks radiating outward in ultra slow motion while keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'imp_sonic_boom_shockwave',
    number: 763,
    name: 'Sonic Boom Airwave Burst',
    descMy: 'အသံထက်မြန်သော လေလှိုင်းကွင်း ဖြာထွက်ပေါ်ပေါက်လာသော Reveal',
    styleCategory: 'impact_reveal',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Headphone/Speaker၊ Gaming Gear၊ Running Shoe နှင့် High-Speed Launch များ',
    bestForLabelEn: 'Audio Gear, Gaming Tech, Performance Footwear & Speed Drops',
    buildPrompt: () =>
      `Deliver a dramatic high-speed reveal where a luminous translucent sonic-boom vapor cone bursts outward from behind the exact product in the reference image suspended against a sleek dark studio void, snapping from high-speed whip into ultra-crisp slow motion while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_lightning_strike_arrival',
    number: 764,
    name: 'Thunderbolt Lightning Arrival',
    descMy: 'မိုးကြိုးလျှပ်စီး တစ်ချက်ပစ်ချပြီး စွမ်းအားအပြည့် ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['gadget', 'wellness', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Fast Charger/Powerbank၊ Gaming Gadget၊ Pre-Workout/Energy Drink နှင့် Bold Tech များ',
    bestForLabelEn: 'Fast Chargers, Gaming Gear, Energy Drinks & Power Appliances',
    buildPrompt: () =>
      `Create an electrifying commercial reveal where a blinding bolt of crisp blue-white lightning strikes a sleek wet basalt podium and dissipates instantly to unveil the exact product from the reference image pulsing with cool rim-lit energy, with a punchy camera push-in keeping the original product design, logo, colors, and packaging completely untouched and unchanged.`,
  },
  {
    id: 'imp_glass_wall_smash_through',
    number: 765,
    name: 'Shattered Glass Wall Breakthrough',
    descMy: 'မှန်နံရံကြီးကို ဖောက်ထွင်းကွဲကြေပြီး အနှေးပြကွက်ဖြင့် ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Luxury Perfume၊ Smartphone/Watch၊ Statement Makeup နှင့် Disruptor Brand များ',
    bestForLabelEn: 'Luxury Perfume, Smartphones, Bold Cosmetics & Statement Drops',
    buildPrompt: () =>
      `Capture a breathtaking 1000fps phantom-camera breakthrough reveal where a pristine sheet of tempered studio glass shatters into thousands of sparkling crystal shards flying smoothly outward around the exact product from the reference image as it emerges unscathed into crisp studio spotlights, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_volcanic_rock_crack_open',
    number: 766,
    name: 'Molten Basalt Shell Crack',
    descMy: 'မီးတောင်ကျောက်ခွံကွဲအက်ပြီး အတွင်းမှ ရွှေရောင်အလင်းနှင့် ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Men Perfume/Grooming၊ Charcoal Skincare၊ Rugged Watch နှင့် Premium Coffee များ',
    bestForLabelEn: "Men's Perfume, Mineral Skincare, Rugged Watches & Bold Roasts",
    buildPrompt: () =>
      `Reveal the exact product from the reference image as a sculpted dark volcanic-basalt shell cracks apart with glowing golden-amber fissures and drifts smoothly open in slow motion to expose the hero item glowing cleanly at the center, preserving the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'imp_gold_bullion_burst_vault',
    number: 767,
    name: 'Gold Leaf Blast Unveiling',
    descMy: 'ရွှေပြားမှုန်များ ပေါက်ကွဲဖြာထွက်ပြီး Product တောက်ပပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: '24K Gold Skincare၊ Luxury Perfume၊ လက်ဝတ်ရတနာနှင့် VIP Gift Edition များ',
    bestForLabelEn: '24K Gold Beauty, Luxury Scents, Jewelry & VIP Collector Editions',
    buildPrompt: () =>
      `Create an opulent high-speed reveal where a radiant burst of shimmering 24K gold leaf flakes and fine metallic champagne mist explodes outward behind the exact product from the reference image against a rich jet-black backdrop, transitioning into silky slow motion while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_water_crown_splash_rise',
    number: 768,
    name: 'Liquid Crown Splash Emergence',
    descMy: 'ရေမျက်နှာပြင်မှ ရေသရဖူလှိုင်းကွင်းကြီး ပေါက်တက်ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'Hydrating Serum/Toner၊ Refreshing Drink၊ Waterproof Gadget နှင့် Cleanser များ',
    bestForLabelEn: 'Hydrating Skincare, Fresh Drinks, Waterproof Tech & Cleansers',
    buildPrompt: () =>
      `Showcase a crisp high-speed liquid reveal where the exact product from the reference image rises cleanly through a glassy turquoise water surface, erupting into a symmetrical crystal-clear liquid crown splash frozen in shimmering slow motion while keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'imp_ice_block_shatter_freeze',
    number: 769,
    name: 'Glacier Ice Block Shatter',
    descMy: 'ရေခဲတုံးကြီး ကွဲအက်ပွင့်ထွက်ပြီး အေးမြလတ်ဆတ်စွာ ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'fashion'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fragrance_jewelry', 'electronics_gadget'],
    bestForLabelMy: 'Cooling Skincare/Mint Gel၊ Iced Beverage၊ Fresh Cologne နှင့် Cooling Fan များ',
    bestForLabelEn: 'Cooling Skincare, Iced Drinks, Fresh Colognes & Cooling Gadgets',
    buildPrompt: () =>
      `Create a chilling ultra-crisp reveal where a solid translucent block of sculpted glacier ice fractures dramatically and explodes outward in gleaming slow-motion ice crystals and crisp arctic mist to unveil the exact product from the reference image standing razor-sharp inside, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_concrete_floor_uplift',
    number: 770,
    name: 'Seismic Concrete Uplift',
    descMy: 'ကွန်ကရစ်ကြမ်းပြင် ကွဲအက်ကြွတက်လာပြီး Hero Reveal ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['fashion', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Streetwear/Sneaker၊ Power Tool/Gadget၊ Sport Supplement နှင့် Urban Drop များ',
    bestForLabelEn: 'Streetwear, Sneakers, Durable Tech, Tools & Urban Drops',
    buildPrompt: () =>
      `Stage a gritty cinematic reveal where slabs of raw architectural concrete fracture and levitate upward in slow motion around a dramatic beam of light as the exact product from the reference image rises powerfully from the center pedestal, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'imp_supernova_light_flash',
    number: 771,
    name: 'Supernova Starburst Flash',
    descMy: 'ကြယ်ပေါက်ကွဲသလို အလင်းတန်းကြီး ဖြာထွက်ပေါ်ပေါက်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Brightening Vitamin C Serum၊ Flagship Tech၊ Diamond Jewelry နှင့် Mega Launch များ',
    bestForLabelEn: 'Brightening Skincare, Flagship Tech, Fine Jewelry & Mega Launches',
    buildPrompt: () =>
      `Produce a dazzling cosmic reveal where a blinding pinpoint of starlight expands into a breathtaking golden-white supernova shockwave of volumetric light rays and shimmering stardust, unveiling the exact product from the reference image floating majestically at the core with its original design, logo, colors, and packaging completely unchanged.`,
  },

  // 772–781: Precision Mechanical, Vault & Architectural Unveilings
  {
    id: 'imp_bank_vault_door_swing',
    number: 772,
    name: 'Titanium Bank Vault Opening',
    descMy: 'တိုက်တေနီယမ် ဘဏ်မီးခံသေတ္တာတံခါးကြီး ပွင့်ထွက်ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Limited Edition Watch/Jewelry၊ Luxury Perfume၊ Premium Gadget နှင့် VIP Drop များ',
    bestForLabelEn: 'Limited Watches, Luxury Perfume, Flagship Tech & Exclusive Drops',
    buildPrompt: () =>
      `Create a high-security luxury reveal where a massive brushed-titanium circular bank vault door unlocks with precision bolts and swings open smoothly to reveal a spotlighted inner sanctum holding the exact product from the reference image on a velvet plinth, pushing in smoothly while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_iris_aperture_blade_open',
    number: 773,
    name: 'Mechanical Camera Iris Unveil',
    descMy: 'စက်ရုပ်ကင်မရာ Iris တံခါးချပ်များ လှည့်ပွင့်ပြီး ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'Camera/Lens၊ Smartphone၊ Precision Skincare Tool နှင့် Modern Appliance များ',
    bestForLabelEn: 'Cameras, Smartphones, Beauty Tech & Precision Appliances',
    buildPrompt: () =>
      `Present a sleek mechanical reveal where interlocking matte-black metallic aperture blades rotate open smoothly like a giant precision camera iris, flooding warm dramatic studio light onto the exact product from the reference image centered inside while keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'imp_hydraulic_stage_elevator',
    number: 774,
    name: 'Hydraulic Stage Floor Rise',
    descMy: 'စင်မြင့်ကြမ်းပြင်မှ ဟိုက်ဒရောလစ်စက်ဖြင့် မီးခိုးများကြား မြင့်တက်ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Keynote Product Launch၊ Sneaker/Bag၊ Smart Home Device နှင့် Hero Product များ',
    bestForLabelEn: 'Keynote Launches, Sneakers, Smart Home Tech & Hero Products',
    buildPrompt: () =>
      `Stage a keynote-worthy reveal where recessed chrome floor panels slide apart and a backlit hydraulic pedestal rises smoothly through low-lying cool stage mist to elevate the exact product from the reference image into sweeping overhead arena beams, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'imp_monolith_pillar_split',
    number: 775,
    name: 'Black Monolith Split Reveal',
    descMy: 'ကျောက်နက်တိုင်ကြီး နှစ်ခြမ်းကွဲထွက်ပြီး အလယ်မှ ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Minimalist Luxury Perfume၊ High-End Tech၊ Designer Watch နှင့် Serum များ',
    bestForLabelEn: 'Minimalist Perfume, High-End Tech, Designer Watches & Serums',
    buildPrompt: () =>
      `Create an architectural minimalist reveal where a towering matte-black stone monolith splits silently down the center with a razor-thin vertical seam of brilliant white light, gliding apart to unveil the exact product from the reference image bathed in museum-grade illumination while preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_laser_cage_deactivation',
    number: 776,
    name: 'Laser Security Grid Drop',
    descMy: 'လေဆာလုံခြုံရေးကွန်ရက် ပြေလျော့သွားပြီး VIP Product ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Heist-Style Launch၊ Jewelry/Watch၊ Limited Sneaker နှင့် Flagship Tech များ',
    bestForLabelEn: 'Heist-Style Campaigns, Jewelry, Limited Sneakers & Flagship Tech',
    buildPrompt: () =>
      `Produce a thrilling heist-movie reveal where crisscrossing crimson museum security laser beams flicker off one by one inside a darkened glass gallery, activating a crisp overhead white hero spotlight onto the exact product from the reference image as the camera glides smoothly forward, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_clockwork_gear_unfold',
    number: 777,
    name: 'Swiss Clockwork Gear Unfold',
    descMy: 'နာရီစက်သွားဂီယာများ ပွင့်ထွက်လည်ပတ်ပြီး တိကျစွာ ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'home_kitchen', 'skincare_beauty'],
    bestForLabelMy: 'Luxury Watch၊ Precision Grooming/Shaver၊ Espresso Machine နှင့် Engineering Tech များ',
    bestForLabelEn: 'Luxury Watches, Precision Shavers, Coffee Machines & Fine Tech',
    buildPrompt: () =>
      `Showcase a master-craftsman reveal where intricate golden-brass and brushed-steel Swiss clockwork gears rotate and fold outward in synchronized precision around a velvet core, unveiling the exact product from the reference image under warm directional horology lighting while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_steel_shutter_slam_open',
    number: 778,
    name: 'Industrial Steel Shutter Rise',
    descMy: 'သံတံခါးလိပ်ကြီး ဆွဲတင်ပွင့်သွားပြီး မီးမောင်းအောက် ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['fashion', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Streetwear Drop၊ Auto/Bike Accessory၊ Tool/Gadget နှင့် Underground Brand များ',
    bestForLabelEn: 'Streetwear Drops, Auto Accessories, Durable Gear & Urban Brands',
    buildPrompt: () =>
      `Capture a bold urban garage reveal where a heavy corrugated brushed-steel roller shutter slides briskly upward to reveal the exact product from the reference image backlit by crisp industrial neon tubes and cool haze on a concrete worktable, pushing smoothly forward while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_magnetic_cube_explode',
    number: 779,
    name: 'Magnetic Cube Deconstruction',
    descMy: 'သံလိုက်ကုဗတုံးကြီး အပိုင်းပိုင်းခွဲထွက်ပြီး အလယ်မှ ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['gadget', 'beauty', 'home', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Modular Tech၊ Smart Gadget၊ Modern Skincare နှင့် Geometric Luxury များ',
    bestForLabelEn: 'Modular Tech, Smart Devices, Modern Beauty & Design Objects',
    buildPrompt: () =>
      `Create a hyper-clean 3D kinetic reveal where a sleek floating matte-titanium geometric cube splits into hovering magnetic sub-blocks that drift outward in symmetrical slow motion to uncover the exact product from the reference image suspended cleanly at the center, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_glass_capsule_depressurize',
    number: 780,
    name: 'Cryo Glass Capsule Open',
    descMy: 'ဖန်ပြွန်ကက်ဆူးလ် အငွေ့များဖြင့် ပွင့်တက်လာသော Sci-Fi Reveal',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Clinical Serum/Ampoule၊ Supplement/Collagen၊ Next-Gen Gadget နှင့် Lab Beauty များ',
    bestForLabelEn: 'Clinical Serums, Biotech Supplements, Next-Gen Tech & Lab Beauty',
    buildPrompt: () =>
      `Showcase a futuristic laboratory reveal where a sealed cylindrical glass containment capsule depressurizes with crisp white cooling mist and lifts upward smoothly, revealing the exact product from the reference image on an illuminated brushed-silver lab pedestal with its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'imp_carbon_fiber_wings_open',
    number: 781,
    name: 'Supercar Carbon Wing Unveil',
    descMy: 'ကာဗွန်ဖိုက်ဘာ တောင်ပံတံခါးများ ဖွင့်တက်ပေါ်လာသော Speed Reveal',
    styleCategory: 'impact_reveal',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Gaming Mouse/Headset၊ Sport Watch၊ Men Fragrance နှင့် Automotive Accessory များ',
    bestForLabelEn: 'Gaming Peripherals, Sport Watches, Men Scents & Auto Accessories',
    buildPrompt: () =>
      `Produce a supercar-inspired reveal where twin sculpted matte carbon-fiber gullwing panels accented with sharp LED light strips glide smoothly upward to unveil the exact product from the reference image gleaming on a glossy asphalt-black stage, with a low dramatic camera sweep preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 782–791: Fabric, Liquid, Sand & Nature Dramatic Unveils
  {
    id: 'imp_silk_cloth_whip_pull',
    number: 782,
    name: 'Crimson Silk Whip Pull-Off',
    descMy: 'အနီရောင်ပိုးစကြီးကို အရှိန်ဖြင့် ဆွဲဖယ်လိုက်ပြီး ချက်ချင်းပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Luxury Launch၊ ရေမွှေး၊ ဖက်ရှင်အိတ်/ဖိနပ်၊ Flagship ဖုန်းနှင့် VIP Reveal များ',
    bestForLabelEn: 'Luxury Launches, Perfume, Designer Bags, Flagships & VIP Reveals',
    buildPrompt: () =>
      `Create a classic grand unveiling where a billowing sheet of glossy crimson silk is whipped smoothly off in dramatic slow motion, rippling gracefully through the air to reveal the exact product from the reference image gleaming pristine on a marble pedestal beneath warm editorial spotlights, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_liquid_chrome_peel_away',
    number: 783,
    name: 'Molten Chrome Peel Reveal',
    descMy: 'ငွေရောင်သတ္တုရည်လွှာ ခွာထွက်သွားပြီး Product တောက်ပပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'gadget', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Metallic Makeup/Lip၊ Smartphone/Earbuds၊ Watch/Eyewear နှင့် Avant-Garde Drop များ',
    bestForLabelEn: 'Metallic Cosmetics, Sleek Tech, Eyewear & Avant-Garde Drops',
    buildPrompt: () =>
      `Showcase a mesmerizing sculptural reveal where a mirror-like curtain of fluid liquid chrome flows gracefully downward and parts cleanly away in slow motion to expose the exact product from the reference image standing completely clean, sharp, and untouched on a reflective studio stage, preserving its original design, logo, colors, and packaging unchanged.`,
  },
  {
    id: 'imp_rose_petal_vortex_bloom',
    number: 784,
    name: 'Giant Rose Petal Unfurl',
    descMy: 'နှင်းဆီပွင့်ဖတ်ကြီးများ ဖူးပွင့်လာပြီး အလယ်မှ ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Rose Skincare/Serum၊ Floral Perfume၊ Bridal Jewelry နှင့် Romantic Beauty များ',
    bestForLabelEn: 'Floral Skincare, Luxury Perfumes, Fine Jewelry & Romantic Drops',
    buildPrompt: () =>
      `Create an enchanting botanical reveal where oversized velvety blush-pink rose petals curl slowly open like a blooming flower in time-lapse studio light, unveiling the exact product from the reference image nestled cleanly at the luminous golden heart with its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'imp_desert_dune_wind_sweep',
    number: 785,
    name: 'Golden Sand Wave Uncover',
    descMy: 'ရွှေရောင်သဲမှုန်လှိုင်းကြီး လေဖြင့်လွင့်ဖယ်ပြီး ပေါ်ထွက်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Oud/Amber Perfume၊ Bronzer/Sunscreen၊ Sunglasses နှင့် Desert Luxury များ',
    bestForLabelEn: 'Amber Perfumes, Bronzers, Sunglasses & Warm Luxury Collections',
    buildPrompt: () =>
      `Present a dramatic sunlit desert reveal where a sweeping crest of silky golden Sahara sand blows effortlessly across the frame in cinematic slow motion, uncovering the exact product from the reference image standing completely clean and radiant atop a warm sculpted sandstone ridge while keeping its original design, logo, colors, and packaging unchanged.`,
  },
  {
    id: 'imp_water_curtain_parting',
    number: 786,
    name: 'Waterfall Curtain Parting',
    descMy: 'ရေတံခွန်ကန့်လန့်ကာကြီး နှစ်ဖက်ကွဲသွားပြီး ခြောက်သွေ့စွာ ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Aqua Skincare၊ Water Purifier၊ Waterproof Tech နှင့် Refreshing Beverage များ',
    bestForLabelEn: 'Aqua Skincare, Water Filters, Waterproof Tech & Fresh Drinks',
    buildPrompt: () =>
      `Create a miraculous clean reveal where a shimmering vertical sheet of falling crystal-clear studio water parts smoothly like theatrical curtains to left and right in slow motion, framing the exact product from the reference image standing pristine and dry in bright backlit mist while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_fire_ring_ignition_rise',
    number: 787,
    name: 'Blazing Ring of Fire Rise',
    descMy: 'မီးကွင်းကြီး တောက်လောင်ပွင့်ထွက်လာပြီး အလယ်မှ ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['wellness', 'gadget', 'fashion', 'beauty'],
    bestForProfiles: ['beverage_food', 'electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'Spicy Snack/Hot Sauce၊ Gaming Tech၊ Bold Men Perfume နှင့် High-Energy Launch များ',
    bestForLabelEn: 'Spicy Foods, Gaming Gear, Bold Scents & High-Energy Launches',
    buildPrompt: () =>
      `Ignite an adrenaline-charged reveal where a crisp ring of glowing golden flames sweeps rapidly in a circle around a dark volcanic stage, lighting up the exact product from the reference image standing unscathed and hero-lit at the center while slow-motion embers drift upward and the original product design, logo, colors, and packaging remain completely unchanged.`,
  },
  {
    id: 'imp_cloud_bank_parting_sun',
    number: 788,
    name: 'Heavenly Cloud Parting Reveal',
    descMy: 'တိမ်တိုက်ကြီးများ နှစ်ဖက်ကွဲထွက်ပြီး နေရောင်ခြည်အောက် ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Cloud Cream/Cushion၊ Sleep/Wellness Product၊ Pillow/Bedding နှင့် Soft Perfume များ',
    bestForLabelEn: 'Cloud Creams, Wellness Goods, Luxury Bedding & Ethereal Scents',
    buildPrompt: () =>
      `Produce a dreamy celestial reveal where billowy pearlescent white clouds drift gracefully apart in radiant golden-hour sunbeams, revealing the exact product from the reference image floating serenely in luminous heavenly light while keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'imp_butterfly_swarm_scatter',
    number: 789,
    name: 'Golden Butterfly Swarm Scatter',
    descMy: 'ရွှေရောင်လိပ်ပြာအုပ်ကြီး ဖြာထွက်ပျံသန်းပြီး Product ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Transformation Skincare၊ Perfume၊ Spring/Summer Dress နှင့် Jewelry များ',
    bestForLabelEn: 'Transformative Beauty, Floral Scents, Fashion & Fine Jewelry',
    buildPrompt: () =>
      `Create a magical commercial reveal where a shimmering cluster of iridescent golden-winged butterflies lifts off together and flutters gracefully outward in slow motion, unveiling the exact product from the reference image resting pristine on a sunlit ivory stone pedestal while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_ink_mist_clearing_reveal',
    number: 790,
    name: 'Obsidian Ink Cloud Clearing',
    descMy: 'မင်နက်မြူခိုးကြီး ပျောက်ကွယ်ရှင်းလင်းသွားပြီး ပြတ်သားစွာ ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Noir Perfume၊ Matte Black Gadget၊ Charcoal Detox နှင့် Luxury Editorial များ',
    bestForLabelEn: 'Noir Perfumes, Matte Black Tech, Detox Beauty & High Fashion',
    buildPrompt: () =>
      `Showcase a moody luxury reveal where swirling ribbons of silky jet-black velvet mist and silver light wisps sweep effortlessly aside in slow motion, parting cleanly to unveil the exact product from the reference image sharply sculpted by crisp studio rim light while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_crystal_geode_crack_glow',
    number: 791,
    name: 'Amethyst Geode Crack Reveal',
    descMy: 'ကျောက်မျက်ရတနာ Geode ကြီး ကွဲပွင့်ပြီး တောက်ပစွာ ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Crystal-Infused Skincare၊ Jewelry၊ Aroma Candle နှင့် Collectible Edition များ',
    bestForLabelEn: 'Crystal Skincare, Fine Jewelry, Luxury Candles & Collector Drops',
    buildPrompt: () =>
      `Reveal the exact product from the reference image as two halves of a giant sparkling amethyst-and-quartz crystal geode glide apart smoothly in slow motion, casting soft violet-gold prismatic reflections across the hero item gleaming cleanly at the center while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 792–800: Stage, Optical & Blockbuster Grand Finale Reveals
  {
    id: 'imp_stadium_spotlight_snap',
    number: 792,
    name: 'Stadium Floodlight Snap-On',
    descMy: 'အားကစားကွင်း မီးမောင်းကြီးများ တစ်ပြိုင်နက် လင်းထိန်ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['fashion', 'gadget', 'wellness', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Sportswear/Sneaker၊ Energy Drink၊ Fitness Watch နှင့် Athlete Collab များ',
    bestForLabelEn: 'Sportswear, Sneakers, Sports Drinks, Fitness Tech & Pro Collabs',
    buildPrompt: () =>
      `Deliver a goosebump-inducing arena reveal starting in dramatic silhouette before towering stadium floodlights snap on sequentially in bright volumetric beams through crisp night mist, illuminating the exact product from the reference image on a center-field pedestal while keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'imp_laser_beam_scan_materialize',
    number: 793,
    name: '3D Laser Blueprint Materialize',
    descMy: 'လေဆာစကန်တန်း ဖြတ်သန်းပြီး တကယ့် Product အဖြစ် ရုပ်လုံးပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: '3D-Engineered Tech၊ Smart Appliance၊ Precision Gadget နှင့် Innovation Launch များ',
    bestForLabelEn: 'Engineered Tech, Smart Appliances, Precision Gear & Innovations',
    buildPrompt: () =>
      `Create a sleek sci-fi engineering reveal where a razor-thin luminous cyan horizontal laser scanner sweeps smoothly from bottom to top, transforming glowing holographic wireframe grid lines instantaneously into the solid photorealistic exact product from the reference image while keeping its original design, logo, colors, and packaging completely accurate and unchanged.`,
  },
  {
    id: 'imp_spotlight_eclipse_corona',
    number: 794,
    name: 'Solar Eclipse Halo Reveal',
    descMy: 'နေကြတ်အလင်းကွင်း နောက်ခံမှ ခမ်းနားစွာ တောက်ပပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Flagship Launch၊ Luxury Perfume/Watch၊ Premium Serum နှင့် Iconic Hero Ad များ',
    bestForLabelEn: 'Flagship Launches, Luxury Watches, Perfumes & Iconic Campaigns',
    buildPrompt: () =>
      `Stage an iconic astronomical reveal where a glowing golden solar-eclipse ring expands behind a dark celestial disc, bathing the exact product from the reference image in dramatic silhouette-to-front-lit studio brilliance with a slow commanding camera push-in that preserves the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_mirror_corridor_shatter',
    number: 795,
    name: 'Prism Mirror Hall Breakthrough',
    descMy: 'မှန်အလင်းတန်းခန်းမကြီး ပွင့်ထွက်ပြီး ရောင်စဉ်များဖြင့် ပေါ်လာမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Luxury Perfume၊ Highlighter/Makeup၊ Designer Eyewear နှင့် High-Fashion Launch များ',
    bestForLabelEn: 'Luxury Perfume, Glow Makeup, Designer Eyewear & High Fashion',
    buildPrompt: () =>
      `Create an unforgettable optical reveal where angled architectural studio mirrors swing open in synchronized rhythm, refracting crisp rainbow prism beams onto the exact product from the reference image standing pristine at the focal point while keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'imp_pyrotechnic_spark_curtain',
    number: 796,
    name: 'Concert Pyro Spark Curtain',
    descMy: 'ရှိုးပွဲမီးပန်းကန့်လန့်ကာကြီး ဖြာကျပြီး Superstar Reveal ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Mega Sale Finale၊ Celebrity Collab၊ Party Makeup နှင့် Concert-Style Launch များ',
    bestForLabelEn: 'Mega Sale Finales, Celebrity Collabs, Glam Beauty & Big Drops',
    buildPrompt: () =>
      `Stage a headliner concert reveal where a shimmering waterfall of safe cold-spark golden pyrotechnic fountains erupts smoothly behind a glossy black runway podium, spotlighting the exact product from the reference image in crisp hero lighting while keeping the original product design, logo, colors, and packaging completely untouched and unchanged.`,
  },
  {
    id: 'imp_paper_backdrop_rip_open',
    number: 797,
    name: 'Studio Paper Tear Breakthrough',
    descMy: 'စတူဒီယိုနောက်ခံစက္ကူကြီး ဆုတ်ဖြဲပွင့်ထွက်ပြီး ပေါ်လာသော Creative Reveal',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Trendy TikTok Ad၊ Gen-Z Skincare/Makeup၊ Snack/Drink နှင့် Pop-Art Brand များ',
    bestForLabelEn: 'Trendy TikTok Ads, Gen-Z Beauty, Bold Snacks & Creative Brands',
    buildPrompt: () =>
      `Create a punchy editorial pop-art reveal where a crisp pastel studio seamless paper backdrop tears cleanly open from the center in brisk stop-motion energy, curling back smoothly to frame the exact product from the reference image standing brightly lit in the foreground with its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_magnetic_levitation_lock',
    number: 798,
    name: 'Zero-Gravity Snap Lock Reveal',
    descMy: 'လေထဲမှ အရှိန်ဖြင့် ဝဲဆင်းပြီး သံလိုက်စင်ပေါ် တိကျစွာ ရပ်တန့်ပေါ်ထွက်မှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'Wireless Charger/Audio၊ Smartwatch၊ Modern Perfume နှင့် Futuristic Home Tech များ',
    bestForLabelEn: 'Wireless Tech, Smartwatches, Modern Perfume & Smart Home Gear',
    buildPrompt: () =>
      `Deliver a sleek anti-gravity reveal where the exact product from the reference image descends effortlessly in weightless slow motion and locks cleanly into hovering magnetic equilibrium above a glowing circular induction ring, sending a crisp soft light pulse outward while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_holo_glitch_solidify',
    number: 799,
    name: 'Digital Glitch Solidification',
    descMy: 'ဒစ်ဂျစ်တယ် Glitch လှိုင်းမှ ပြတ်သားသော တကယ့် Product အဖြစ် ချက်ချင်းပြောင်းလဲမှု',
    styleCategory: 'impact_reveal',
    bestForCategories: ['gadget', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Cyber Streetwear၊ Gaming Peripheral၊ Futuristic Beauty နှင့် Digital Drop များ',
    bestForLabelEn: 'Cyber Streetwear, Gaming Gear, Futuristic Beauty & Tech Drops',
    buildPrompt: () =>
      `Produce a razor-sharp cybernetic reveal where shimmering chromatic light slices and sleek digital scanlines converge rapidly at center frame and snap cleanly into ultra-sharp photorealistic focus on the exact product from the reference image resting on a dark studio plinth, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'imp_grand_finale_crown_reveal',
    number: 800,
    name: 'Ultimate Grand Finale Crown Reveal',
    descMy: 'Style ၈၀၀ ပြည့် အထူး Grand Finale ရွှေရောင်အလင်းမိုးနှင့် ခမ်းနားဆုံး Reveal',
    styleCategory: 'impact_reveal',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home', 'wellness', 'pet'],
    bestForProfiles: [
      'fragrance_jewelry',
      'skincare_beauty',
      'electronics_gadget',
      'fashion_apparel',
      'home_kitchen',
      'wellness_supplement',
    ],
    bestForLabelMy: 'Flagship Best Seller၊ Grand Launch၊ VIP Campaign နှင့် Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'Flagship Best Sellers, Grand Launches, VIP Ads & All Categories',
    buildPrompt: () =>
      `Create the ultimate cinema-grade grand finale reveal where sweeping golden spotlight columns, shimmering floating champagne sparks, and a radiant halo of warm volumetric light converge atop a sculpted white-marble and brushed-gold crown pedestal to unveil the exact product from the reference image in breathtaking slow-motion glory, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
];
