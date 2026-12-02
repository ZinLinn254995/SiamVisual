import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type SportsActionPromptStyleId =
  | 'sport_f1_pitlane_night_rain'
  | 'sport_supercar_wind_tunnel'
  | 'sport_drift_tire_smoke_arena'
  | 'sport_motogp_apex_curb'
  | 'sport_rally_desert_dust_roost'
  | 'sport_checkered_flag_podium'
  | 'sport_carbon_garage_telemetry'
  | 'sport_night_highway_light_trails'
  | 'sport_classic_cafe_racer_chrome'
  | 'sport_speedway_floodlight_grid'
  | 'sport_basketball_hardwood_glow'
  | 'sport_football_turf_stadium'
  | 'sport_olympic_track_blocks'
  | 'sport_boxing_ring_spotlight'
  | 'sport_tennis_clay_baseline'
  | 'sport_swimming_pool_lane_lines'
  | 'sport_volleyball_golden_sand'
  | 'sport_gymnastics_chalk_burst'
  | 'sport_locker_tunnel_walkout'
  | 'sport_ice_hockey_rink_spray'
  | 'sport_ocean_barrel_wave_surf'
  | 'sport_alpine_powder_ski_spray'
  | 'sport_rock_climbing_summit_edge'
  | 'sport_mountain_bike_forest_trail'
  | 'sport_skateboard_concrete_bowl'
  | 'sport_skydiving_cloud_horizon'
  | 'sport_kayak_emerald_rapids'
  | 'sport_sandboarding_red_dune'
  | 'sport_deep_freedive_sunshafts'
  | 'sport_glacier_ice_climb_ridge'
  | 'sport_iron_gym_matte_plates'
  | 'sport_kettlebell_chalk_floor'
  | 'sport_cryo_ice_bath_recovery'
  | 'sport_sauna_cedar_recovery'
  | 'sport_dojo_wooden_martial_arts'
  | 'sport_muay_thai_ring_gold_haze'
  | 'sport_sprint_treadmill_neon_lab'
  | 'sport_marathon_city_dawn_road'
  | 'sport_climbing_boulder_holds'
  | 'sport_cycling_peloton_sunrise'
  | 'sport_streetball_chain_net'
  | 'sport_parkour_rooftop_skyline'
  | 'sport_night_run_bridge_neon'
  | 'sport_archery_bullseye_focus'
  | 'sport_fencing_piste_beam'
  | 'sport_sailing_regatta_deck'
  | 'sport_esports_arena_trophy_stage'
  | 'sport_gold_medal_podium_confetti'
  | 'sport_stadium_torch_flame_rise'
  | 'sport_legend_1000_champion_crown';

export interface SportsActionReadyMadePromptStyle {
  id: SportsActionPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'sports_extreme_action';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const SPORTS_ACTION_READY_MADE_PROMPT_STYLES: SportsActionReadyMadePromptStyle[] = [
  // 951–960: Motorsport, Racing & Pit-Lane Speed
  {
    id: 'sport_f1_pitlane_night_rain',
    number: 951,
    name: 'Night Race Pit-Lane Asphalt',
    descMy: 'ညပိုင်း F1 ပြိုင်ကားလမ်း မိုးစိုကတ္တရာနှင့် မီးတန်းအလှ',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Sport Watch၊ Flagship Tech၊ Men Cologne၊ Energy Drink နှင့် Performance Gear များ',
    bestForLabelEn: 'Sport Watches, Flagship Tech, Colognes & Performance Drinks',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on gleaming rain-slicked night racetrack pit-lane asphalt illuminated by crisp overhead floodlights and streaks of crimson-and-white racing tail-light bokeh speeding past in the background, with a low assertive camera push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_supercar_wind_tunnel',
    number: 952,
    name: 'Aero Wind Tunnel Smoke Flow',
    descMy: 'ပြိုင်ကား လေခွင်းအား Wind Tunnel မီးခိုးစီးကြောင်း စမ်းသပ်ခန်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'fashion', 'home', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Hair Dryer/Fan၊ Running Shoe၊ Aerodynamic Gadget နှင့် Precision Watch များ',
    bestForLabelEn: 'Hair Dryers, Fans, Running Shoes & Precision Engineering Tech',
    buildPrompt: () =>
      `Present the exact product from the reference image on a brushed-aluminum aerodynamic test pedestal inside a sleek matte-dark engineering wind tunnel as crisp white laminar airflow smoke ribbons stream smoothly around its silhouette under cool clinical overhead light strips, preserving the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'sport_drift_tire_smoke_arena',
    number: 953,
    name: 'Drift Track Tire Smoke Burnout',
    descMy: 'Drift ပြိုင်ကားတာယာမီးခိုးများနှင့် အရှိန်ပြင်း Arena မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Streetwear/Sneaker၊ Energy Drink၊ Auto Accessory နှင့် Bold Youth Tech များ',
    bestForLabelEn: 'Streetwear, Sneakers, Energy Drinks & Automotive Accessories',
    buildPrompt: () =>
      `Create an adrenaline-charged motorsport commercial presenting the exact product from the reference image on raw tarmac while billowing backlit clouds of white drift-tire smoke and glowing amber stadium sparks swirl dramatically behind it in slow motion, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'sport_motogp_apex_curb',
    number: 954,
    name: 'Track Apex Curb Red-White',
    descMy: 'ပြိုင်ကားလမ်း အနီအဖြူကွေ့အစွန်းနှင့် Speed Blur မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'Sport Sunglasses၊ Action Camera၊ Racing Watch နှင့် Hydration Drink များ',
    bestForLabelEn: 'Sport Eyewear, Action Cameras, Racing Watches & Hydration',
    buildPrompt: () =>
      `Position the exact product from the reference image cleanly atop a bold red-and-white painted racetrack apex curb under sunlit grandstands with crisp directional speed-blur energy sweeping across the asphalt background, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'sport_rally_desert_dust_roost',
    number: 955,
    name: 'Dakar Desert Rally Dust Trail',
    descMy: 'သဲကန္တာရ Rally ပြိုင်ပွဲ ဖုန်တလုံးလုံးနှင့် နေဝင်ရွှေရောင်အလင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'wellness_supplement', 'skincare_beauty'],
    bestForLabelMy: 'Rugged Watch/Phone Case၊ Sport Sunscreen၊ Outdoor Boot နှင့် Electrolyte များ',
    bestForLabelEn: 'Rugged Tech, Sport Sunscreens, Outdoor Boots & Electrolytes',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a sun-baked desert canyon rock overlooking an epic golden-hour rally dust plume billowing across rugged off-road dunes in dramatic backlit slow motion, keeping the original product design, logo, colors, and packaging completely clean, sharp, and unchanged.`,
  },
  {
    id: 'sport_checkered_flag_podium',
    number: 956,
    name: 'Champion Checkered Flag Podium',
    descMy: 'ချန်ပီယံ စစ်တုရင်ကွက်အလံနှင့် ဆုပေးစင်မြင့် ရှန်ပိန်အလင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Victory Edition Watch၊ Men Perfume၊ Best-Seller Launch နှင့် Celebration Drink များ',
    bestForLabelEn: 'Championship Watches, Perfume, Winner Launches & Drinks',
    buildPrompt: () =>
      `Present the exact product from the reference image elevated on a sleek #1 carbon-and-chrome victory podium while a glossy black-and-white checkered racing flag waves in triumphant slow motion beside sparkling champagne mist behind it, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'sport_carbon_garage_telemetry',
    number: 957,
    name: 'Racing Garage Telemetry Bay',
    descMy: 'ပြိုင်ကားဂိုဒေါင် LED မီးတန်းနှင့် ကာဗွန်စားပွဲ ခန့်ညားမြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'home', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Car Care/Gadget၊ Gaming Gear၊ Smart Tool နှင့် Precision Tech များ',
    bestForLabelEn: 'Auto Care, Gaming Gear, Precision Tools & High-Tech Gadgets',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a woven carbon-fiber pit workbench inside a spotless motorsport factory garage glowing with geometric white hexagonal ceiling LEDs and subtle blurred telemetry displays in the background, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_night_highway_light_trails',
    number: 958,
    name: 'Midnight Autobahn Light Streaks',
    descMy: 'ညသန်းခေါင် အမြန်လမ်း မီးတန်းရှည်များနှင့် အရှိန်ပြင်းမြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Car Accessory/Dashcam၊ Night Fragrance၊ Earbuds နှင့် Energy Drink များ',
    bestForLabelEn: 'Auto Tech, Night Fragrances, Wireless Audio & Energy Drinks',
    buildPrompt: () =>
      `Capture a thrilling midnight highway motion commercial with the exact product from the reference image stabilized razor-sharp in the foreground on a dark sleek carbon ledge as vibrant ruby and amber highway headlight trails streak swiftly past behind it, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_classic_cafe_racer_chrome',
    number: 959,
    name: 'Vintage Cafe Racer Chrome',
    descMy: 'ရှေးဟောင်းဆိုင်ကယ် Chrome သတ္တုရောင်ပြန်နှင့် သားရေအလှ',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Leather Jacket/Boots၊ Men Grooming/Perfume၊ Aviator Sunglasses နှင့် Classic Watch များ',
    bestForLabelEn: 'Leather Goods, Men Grooming, Sunglasses & Vintage Watches',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a stitched cognac-leather saddle bench beside gleaming polished chrome motorcycle gauges and warm golden-hour garage sunlight streaming through open doors, preserving the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'sport_speedway_floodlight_grid',
    number: 960,
    name: 'Starting Grid Floodlight Rain',
    descMy: 'ပြိုင်ပွဲစတင်ချိန် မီးမောင်းကြီးများအောက် မိုးစက်ရောင်ပြန်',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'Launch Countdown Ad၊ Sport Watch၊ Waterproof Tech နှင့် Performance Apparel များ',
    bestForLabelEn: 'Launch Countdowns, Sport Watches, Waterproof Tech & Apparel',
    buildPrompt: () =>
      `Stage a tense pre-race starting-grid reveal showing the exact product from the reference image on glossy wet asphalt illuminated by dramatic rows of glowing red start-gantry lights and shimmering rain mist reflecting overhead stadium beams, keeping its original design, logo, colors, and packaging completely dry, crisp, and unchanged.`,
  },

  // 961–970: Stadium Courts, Athletics & Champion Arenas
  {
    id: 'sport_basketball_hardwood_glow',
    number: 961,
    name: 'Pro Basketball Hardwood Court',
    descMy: 'Pro ဘတ်စကက်ဘော သစ်သားကွင်းနှင့် Arena မီးမောင်းအလှ',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'wellness', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'beverage_food', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'Basketball Sneaker/Jersey၊ Sports Drink၊ Earbuds နှင့် Athletic Grooming များ',
    bestForLabelEn: 'Sneakers, Athletic Apparel, Sports Drinks & Workout Earbuds',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a gleaming varnished maple pro-basketball arena court marked with crisp painted court lines while dramatic arena rafters and warm hero spotlights gleam overhead, gliding low across the hardwood while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_football_turf_stadium',
    number: 962,
    name: 'Championship Pitch Turf Rain',
    descMy: 'ဘောလုံးကွင်း စိမ်းလန်းမြက်ခင်းနှင့် ညပွဲမီးမောင်းမိုးစက်အလှ',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'wellness', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'beverage_food', 'electronics_gadget', 'wellness_supplement'],
    bestForLabelMy: 'Sportswear/Cleats၊ Electrolyte Drink၊ Fitness Watch နှင့် Men Deodorant/Shower Gel များ',
    bestForLabelEn: 'Sportswear, Hydration, Fitness Trackers & Men Body Care',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on lush emerald championship stadium grass blades glistening with fine evening mist beneath soaring arena floodlight towers piercing the twilight sky, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'sport_olympic_track_blocks',
    number: 963,
    name: 'Olympic Red Track Starting Line',
    descMy: 'အိုလံပစ် အပြေးလမ်းကြောင်း အနီရောင်မျဉ်းနှင့် မနက်ခင်းနေရောင်',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'wellness', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'wellness_supplement', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Running Shoe/Activewear၊ Energy Gel/Supplement၊ Smart Watch နှင့် Sport Sunscreen များ',
    bestForLabelEn: 'Running Gear, Supplements, Smartwatches & Sport Sunscreens',
    buildPrompt: () =>
      `Film a crisp low-angle golden-dawn commercial placing the exact product from the reference image directly on the white start line of a textured terracotta-red Olympic athletics running track stretching toward sunlit stadium grandstands, pushing steadily forward while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_boxing_ring_spotlight',
    number: 964,
    name: 'Championship Boxing Ring Rope',
    descMy: 'လက်ဝှေ့ကြိုးဝိုင်း အလယ်မီးမောင်းနှင့် မီးခိုးငွေ့ Hero မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['wellness', 'fashion', 'gadget', 'beauty'],
    bestForProfiles: ['wellness_supplement', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Pre-Workout/Protein၊ Bold Men Perfume၊ Sport Headphones နှင့် Training Gear များ',
    bestForLabelEn: 'Protein & Pre-Workout, Bold Scents, Headphones & Training Gear',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on taut canvas inside a championship boxing ring bathed in a single piercing overhead fight-night cone of light cutting through subtle arena haze with taut ring ropes framing the background, keeping its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'sport_tennis_clay_baseline',
    number: 965,
    name: 'Red Clay Grand Slam Baseline',
    descMy: 'Grand Slam အနီရောင်မြေစေး တင်းနစ်ကွင်းနှင့် နေရောင်ခြည်အလှ',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'beauty', 'wellness', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Old-Money Sport Fashion၊ SPF Sunscreen၊ Luxury Sport Watch နှင့် Hydration Drink များ',
    bestForLabelEn: 'Tennis-Core Fashion, Sunscreens, Sport Watches & Hydration',
    buildPrompt: () =>
      `Present the exact product from the reference image on a crisp white baseline tape across sun-warmed Parisian red clay tennis court dust with classic deep-green court barriers and golden afternoon sunlight softly glowing behind it, keeping the original product design, logo, colors, and packaging completely clean and unchanged.`,
  },
  {
    id: 'sport_swimming_pool_lane_lines',
    number: 966,
    name: 'Olympic Pool Lane Ripple',
    descMy: 'အိုလံပစ် ရေကူးကန် ပြာလဲ့လှိုင်းကြက်ခွပ်နှင့် လတ်ဆတ်မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['beauty', 'gadget', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Waterproof Watch/Earbuds၊ Swimwear/Goggles၊ Hydrating Skincare နှင့် Sports Drink များ',
    bestForLabelEn: 'Waterproof Tech, Swimwear, Hydrating Skincare & Fresh Drinks',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a crisp white poolside starting block beside crystal-clear cobalt Olympic swimming lanes shimmering with sunlit caustic water ripples and bright buoyant lane markers, keeping its original design, logo, colors, and packaging completely dry, sharp, and unchanged.`,
  },
  {
    id: 'sport_volleyball_golden_sand',
    number: 967,
    name: 'Pro Beach Volleyball Sand Splash',
    descMy: 'ကမ်းခြေဘော်လီဘော ရွှေသဲလွင့်စင်မှုနှင့် နေရောင်တောက်ပမှု',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Waterproof SPF Sunscreen၊ Sport Sunglasses၊ Electrolyte Drink နှင့် Beachwear များ',
    bestForLabelEn: 'Sport Sunscreens, Eyewear, Cold Hydration & Beach Activewear',
    buildPrompt: () =>
      `Capture a vibrant sun-soaked beach-sports commercial where fine golden coastal sand arcs gracefully in crisp slow motion behind the exact product from the reference image standing steady on sculpted sun-lit court sand with ocean horizon and net lines softly blurred, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_gymnastics_chalk_burst',
    number: 968,
    name: 'Gymnast Chalk Cloud Impact',
    descMy: 'အားကစား မြေဖြူမှုန့်တိမ်တိုက် ပေါက်ကွဲလွင့်စင်သော Slow-Mo',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['wellness', 'fashion', 'beauty', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'fashion_apparel', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Protein/Creatine၊ Athletic Apparel၊ Matte Powder Beauty နှင့် Grip Gear များ',
    bestForLabelEn: 'Performance Supplements, Activewear, Matte Beauty & Grip Gear',
    buildPrompt: () =>
      `Create a dramatic high-speed athletic studio shot where a crisp cloud of pure white gymnast magnesium chalk erupts gracefully in backlit slow motion behind the exact product from the reference image resting on a dark matte training plinth, keeping its original design, logo, colors, and packaging completely spotless and unchanged.`,
  },
  {
    id: 'sport_locker_tunnel_walkout',
    number: 969,
    name: 'Stadium Player Tunnel Walkout',
    descMy: 'ကစားသမား ဥမင်လိုဏ်ခေါင်းမှ မီးမောင်းကွင်းသို့ ထွက်လာသောအလင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'gadget', 'wellness', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'Pre-Game Headphones၊ Sportswear၊ Men Fragrance နှင့် Hero Launch Video များ',
    bestForLabelEn: 'Headphones, Sportswear, Bold Fragrances & Pre-Game Launches',
    buildPrompt: () =>
      `Stage an iconic championship tunnel reveal placing the exact product from the reference image on a sleek brushed-metal plinth centered in a concrete stadium player tunnel opening onto blazing golden arena lights and roaring stadium bokeh ahead, pushing smoothly forward while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_ice_hockey_rink_spray',
    number: 970,
    name: 'Ice Rink Skate Spray Freeze',
    descMy: 'ရေခဲပြင်စကိတ် နှင်းမှုန်ဖြာထွက်ပြီး အေးမြပြတ်သားသောမြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'fashion'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Icy Fresh Body Wash/Deodorant၊ Cold Energy Drink၊ Cooling Tech နှင့် Winter Sport များ',
    bestForLabelEn: 'Icy Body Care, Cold Drinks, Cooling Tech & Winter Sports',
    buildPrompt: () =>
      `Capture a razor-sharp frozen-action commercial where a crisp fan of shaved white arena ice crystals sprays dynamically in 1000fps slow motion across scarred glassy rink ice behind the exact product from the reference image under cool stadium beams, keeping its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },

  // 971–980: Extreme Outdoor, Snow, Surf & Sky Adventures
  {
    id: 'sport_ocean_barrel_wave_surf',
    number: 971,
    name: 'Pipeline Ocean Surf Barrel',
    descMy: 'ပင်လယ်လှိုင်းလုံးကြီးအတွင်း နေရောင်ဖောက်ဝင်သော Surf မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Waterproof Action Cam/Watch၊ Reef-Safe Sunscreen၊ Surfwear နှင့် Electrolyte များ',
    bestForLabelEn: 'Action Cameras, Waterproof Tech, Sunscreens & Surf Lifestyle',
    buildPrompt: () =>
      `Showcase the exact product from the reference image poised dry and crystal-clear atop a sleek surfboard nose framed inside the glowing translucent turquoise tunnel of a curling ocean barrel wave lit by golden sunbeams in slow motion, keeping its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'sport_alpine_powder_ski_spray',
    number: 972,
    name: 'Alpine Fresh Powder Ski Spray',
    descMy: 'နှင်းတောင်ထိပ် နှင်းမှုန်လွင့်စင်သော Ski Extreme မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Winter Jacket/Goggles၊ Barrier Lip/Face Balm၊ Action Cam နှင့် Thermal Flask များ',
    bestForLabelEn: 'Ski Apparel, Winter Balms, Action Cams & Thermal Flasks',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on sparkling sunlit alpine snow at a high mountain ridge as a dramatic plume of fresh white ski powder bursts into the crisp blue sky in backlit slow motion behind it, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'sport_rock_climbing_summit_edge',
    number: 973,
    name: 'Granite Cliff Summit Edge',
    descMy: 'မတ်စောက်ကျောက်တောင်ထိပ် တိမ်ပင်လယ်အပေါ် Hero မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'wellness_supplement', 'beverage_food'],
    bestForLabelMy: 'Outdoor Watch/Powerbank၊ Hiking Gear/Backpack၊ Protein Bar နှင့် Adventure Bottle များ',
    bestForLabelEn: 'Adventure Tech, Hiking Gear, Trail Nutrition & Insulated Bottles',
    buildPrompt: () =>
      `Showcase the exact product from the reference image perched victoriously atop a rugged sun-drenched granite summit ledge high above a sweeping sea of golden sunrise clouds and distant alpine peaks, with an epic sweeping drone-like parallax preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_mountain_bike_forest_trail',
    number: 974,
    name: 'Pine Forest Downhill MTB Trail',
    descMy: 'ထင်းရှူးတောအုပ် တောင်ဆင်းစက်ဘီးလမ်း နေရောင်ခြည်အလင်းတန်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Outdoor Tech/Camera၊ Trail Shoe/Jacket၊ Hydration Pack နှင့် Active Lifestyle များ',
    bestForLabelEn: 'Outdoor Tech, Trail Shoes, Hydration Packs & Adventure Gear',
    buildPrompt: () =>
      `Present the exact product from the reference image on a mossy cedar log beside a winding sunlit Pacific Northwest mountain-bike forest trail where dramatic shafts of morning sunlight slice through towering evergreens and drifting trail mist, keeping the original product design, logo, colors, and packaging completely clean and unchanged.`,
  },
  {
    id: 'sport_skateboard_concrete_bowl',
    number: 975,
    name: 'Sunset Concrete Skatepark Bowl',
    descMy: 'နေဝင်ချိန် ကွန်ကရစ်စကိတ်ကွင်း Urban Street Action စတိုင်',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'gadget', 'wellness', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Skate Sneaker/Streetwear၊ Earbuds/Speaker၊ Energy Soda နှင့် Gen-Z Brand များ',
    bestForLabelEn: 'Streetwear, Sneakers, Portable Speakers & Youth Lifestyle Brands',
    buildPrompt: () =>
      `Film a dynamic low-angle California golden-hour commercial placing the exact product from the reference image along the smooth coping lip of a curved concrete skatepark bowl with palm silhouettes and glowing amber sunset skies stretching behind it, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_skydiving_cloud_horizon',
    number: 976,
    name: 'High-Altitude Skydiving Clouds',
    descMy: 'မိုးကောင်းကင် တိမ်လွှာအပေါ် လေဟုန်စီး Freefall မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'wellness', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Ultra-Light Tech၊ Energy Drink၊ Fresh Airy Cologne နှင့် Bold Action Launch များ',
    bestForLabelEn: 'Ultra-Light Tech, Energy Drinks, Fresh Scents & Action Launches',
    buildPrompt: () =>
      `Create a breathtaking high-altitude aerial commercial where the exact product from the reference image glides weightlessly above sunlit cumulus cloud canyons and curved blue earth horizons with crisp rushing air clarity, keeping the original product design, logo, colors, and packaging completely razor-sharp and unchanged.`,
  },
  {
    id: 'sport_kayak_emerald_rapids',
    number: 977,
    name: 'Emerald Whitewater Rapids',
    descMy: 'စိမ်းမြမြ တောင်ကျချောင်းရေလှိုင်းနှင့် Adventure မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Waterproof Bag/Speaker၊ Outdoor Sandal/Gear၊ Fresh Drink နှင့် Mineral Mist များ',
    bestForLabelEn: 'Waterproof Gear, Outdoor Footwear, Fresh Drinks & Adventure Tech',
    buildPrompt: () =>
      `Showcase the exact product from the reference image perched securely on a smooth wet river boulder while sparkling emerald mountain rapids and frothy whitewater splashes rush past dynamically in crisp sunlit slow motion, preserving its original design, logo, colors, and packaging completely dry and unchanged.`,
  },
  {
    id: 'sport_sandboarding_red_dune',
    number: 978,
    name: 'Red Desert Dune Boarding Crest',
    descMy: 'သဲကန္တာရ တောင်ကုန်းထိပ် သဲလှိုင်းစီး Golden Sunset မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Sunglasses/Activewear၊ High-SPF Sunscreen၊ Rugged Watch နှင့် Warm Fragrance များ',
    bestForLabelEn: 'Sport Eyewear, High-SPF Care, Rugged Watches & Desert Adventures',
    buildPrompt: () =>
      `Present the exact product from the reference image poised along the razor-sharp wind-carved crest of a towering crimson desert sand dune as fine sunlit sand grains sweep off the ridge in dramatic golden-hour slow motion, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_deep_freedive_sunshafts',
    number: 979,
    name: 'Deep Blue Freedive Sunbeams',
    descMy: 'ပင်လယ်နက်ပြာ ရေအောက်နေရောင်တန်းများနှင့် Freedive အလှ',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'beauty', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'wellness_supplement', 'fragrance_jewelry'],
    bestForLabelMy: 'Dive Watch/Waterproof Tech၊ Marine Collagen/Serum၊ Fresh Aquatic Perfume များ',
    bestForLabelEn: 'Dive Watches, Waterproof Tech, Marine Skincare & Aquatic Scents',
    buildPrompt: () =>
      `Showcase the exact product from the reference image suspended cleanly in crystal-clear deep pelagic sapphire ocean water pierced by majestic cathedral sunbeams descending from the rippling surface above with shimmering silver air bubbles drifting upward, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_glacier_ice_climb_ridge',
    number: 980,
    name: 'Arctic Glacier Ridge Expedition',
    descMy: 'အာတိတ်ရေခဲတောင်တန်း ခရီးကြမ်း Expedition ခန့်ညားမြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'Thermal Jacket/Gear၊ Vacuum Tumbler၊ Ultra-Rich Moisturizer နှင့် Rugged Tech များ',
    bestForLabelEn: 'Expedition Outerwear, Vacuum Flasks, Rich Balms & Rugged Tech',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on sculpted translucent blue glacial ice overlooking jagged snow-crowned arctic ridges bathed in crisp golden polar twilight and light drifting snow crystals, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },

  // 981–990: Fitness, Strength, Martial Arts & Recovery Labs
  {
    id: 'sport_iron_gym_matte_plates',
    number: 981,
    name: 'Dark Iron Gym Spotlight Bench',
    descMy: 'အနက်ရောင်သံမဏိ Gym မီးမောင်းနှင့် ခွန်အားပြည့်မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['wellness', 'gadget', 'fashion', 'beauty'],
    bestForProfiles: ['wellness_supplement', 'electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Whey Protein/Pre-Workout၊ Gym Bottle၊ Workout Earbuds နှင့် Men Grooming များ',
    bestForLabelEn: 'Protein Powders, Shaker Bottles, Workout Audio & Strength Gear',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a dark matte-iron gym bench flanked by softly blurred knurled barbell plates under dramatic overhead industrial gym spotlighting and crisp subtle sweat-air haze, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'sport_kettlebell_chalk_floor',
    number: 982,
    name: 'Cross-Training Rubber Turf Floor',
    descMy: 'Cross-Training Gym ကြမ်းပြင်နှင့် မြေဖြူမှုန့် Action အလှ',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['wellness', 'fashion', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Training Shoes၊ Electrolyte/BCAA၊ Massage Gun နှင့် Fitness Accessories များ',
    bestForLabelEn: 'Training Shoes, BCAAs, Recovery Tools & Functional Fitness Gear',
    buildPrompt: () =>
      `Present the exact product from the reference image positioned cleanly on speckled matte black cross-training gym turf accented with subtle white chalk dust markings and sleek modern linear LED gym lighting behind it, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'sport_cryo_ice_bath_recovery',
    number: 983,
    name: 'Athlete Ice Bath Cryo Steam',
    descMy: 'အားကစားသမား ရေခဲရေချိုး Recovery အငွေ့နှင့် လတ်ဆတ်မှု',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['wellness', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'skincare_beauty', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Muscle Recovery Gel/Supplement၊ Cooling Skincare၊ Massage Device နှင့် Cold Brew များ',
    bestForLabelEn: 'Recovery Gels, Cooling Skincare, Massage Guns & Wellness Drinks',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on the smooth cedar rim of an athlete cold-plunge ice bath filled with shimmering floating ice blocks and cool wisps of morning cryo vapor under clean wellness-club lighting, keeping its original design, logo, colors, and packaging completely dry and unchanged.`,
  },
  {
    id: 'sport_sauna_cedar_recovery',
    number: 984,
    name: 'Nordic Cedar Sauna Recovery',
    descMy: 'အားကစားအပြီး သစ်သား Sauna ရေနွေးငွေ့ နွေးထွေးအပန်းဖြေမှု',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'Detox Skincare/Body Scrub၊ Eucalyptus Oil၊ Recovery Tea နှင့် Towel/Home Spa များ',
    bestForLabelEn: 'Detox Skincare, Body Scrubs, Sauna Oils & Wellness Recovery',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a warm slatted red-cedar Nordic sauna bench bathed in soft amber backlight as gentle wisps of aromatic steam rise off heated dark sauna stones in the softly blurred background, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_dojo_wooden_martial_arts',
    number: 985,
    name: 'Minimalist Timber Martial Dojo',
    descMy: 'ဂျပန်ကိုယ်ခံပညာ Dojo သစ်သားခန်းမနှင့် မနက်ခင်းအလင်းတန်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['wellness', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['wellness_supplement', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Focus/Matcha Supplement၊ Clean Grooming၊ Minimalist Sportswear နှင့် Recovery Balm များ',
    bestForLabelEn: 'Focus Supplements, Clean Grooming, Minimal Activewear & Balms',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a polished honey-toned hinoki timber dojo floor where crisp diagonal shafts of serene morning sunlight stream through translucent shoji windows, radiating calm discipline while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_muay_thai_ring_gold_haze',
    number: 986,
    name: 'Muay Thai Arena Golden Haze',
    descMy: 'မွေထိုင်းလက်ဝှေ့စင် ရွှေရောင်မီးမောင်းနှင့် ခွန်အားပြည့်အငွေ့အသက်',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['wellness', 'beauty', 'fashion', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'beverage_food', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Herbal Muscle Balm/Liniment၊ Energy Drink၊ Activewear နှင့် Southeast Asian Sport Ad များ',
    bestForLabelEn: 'Herbal Recovery Balms, Energy Drinks, Fightwear & SEA Sport Ads',
    buildPrompt: () =>
      `Present the exact product from the reference image spotlighted on a woven red-and-blue corner turnbuckle ledge of an atmospheric Bangkok Muay Thai stadium bathed in warm golden spotlights and electric fight-night haze, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'sport_sprint_treadmill_neon_lab',
    number: 987,
    name: 'High-Tech Sports Performance Lab',
    descMy: 'ခေတ်မီ Sports Science ဓာတ်ခွဲခန်း နီယွန်အလင်းတန်းများ',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'wellness_supplement', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Smart Fitness Watch/Ring၊ Performance Shoe၊ Clinical Supplement နှင့် Recovery Tech များ',
    bestForLabelEn: 'Fitness Wearables, Performance Shoes & Sports-Science Supplements',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a sleek dark brushed-metal sports-science lab platform illuminated by crisp electric-blue biometric light lines and high-tech studio reflections, gliding forward smoothly while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_marathon_city_dawn_road',
    number: 988,
    name: 'City Marathon Dawn Finish Line',
    descMy: 'မနက်ခင်း မြို့တွင်းမာရသွန် အပြေးလမ်းနှင့် ရွှေရောင်နေထွက်ချိန်',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'wellness', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'beverage_food', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'Running Sneaker/Socks၊ Electrolyte/Energy Gel၊ GPS Watch နှင့် Sweatproof SPF များ',
    bestForLabelEn: 'Running Gear, Hydration, GPS Watches & Sweatproof Sunscreens',
    buildPrompt: () =>
      `Film an inspiring sunrise commercial placing the exact product from the reference image cleanly along a wide sunlit city marathon avenue lined with softly blurred cheer barriers as warm golden dawn sunbeams stretch across the finish line, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_climbing_boulder_holds',
    number: 989,
    name: 'Colorful Indoor Bouldering Wall',
    descMy: 'ရောင်စုံ Indoor တောင်တက်နံရံနှင့် တက်ကြွသော Youth Sport စတိုင်',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'wellness', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'beverage_food', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'Youth Activewear/Backpack၊ Healthy Snack/Drink၊ Wireless Earbuds နှင့် Hand Care များ',
    bestForLabelEn: 'Youth Activewear, Healthy Snacks, Earbuds & Hand Care',
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a clean birch-plywood climbing-gym volume framed by vibrant textured coral, teal, and ochre indoor bouldering holds softly blurred behind in energetic daylight, preserving its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'sport_cycling_peloton_sunrise',
    number: 990,
    name: 'Alpine Road Cycling Dawn',
    descMy: 'တောင်ပေါ်ကတ္တရာလမ်း စက်ဘီးပြိုင်ပွဲ မနက်ခင်းမြူနုနေရောင်',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'gadget', 'wellness', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Cycling Eyewear/Jersey၊ Sport Watch၊ Hydration Bottle နှင့် Lightweight SPF များ',
    bestForLabelEn: 'Cycling Eyewear, GPS Watches, Hydration Bottles & Sun Care',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a crisp stone roadside parapet beside a sweeping alpine mountain-pass hairpin road bathed in golden-pink dawn sunbeams and misty emerald valleys below, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 991–1000: Urban Street Sports, Night Energy & Legend Milestones
  {
    id: 'sport_streetball_chain_net',
    number: 991,
    name: 'Urban Chain-Net Streetball Dusk',
    descMy: 'ညနေခင်း မြို့ပြသံကြိုးဘတ်စကက်ဘောကွင်း Street Energy စတိုင်',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Streetwear/Sneaker၊ Portable Speaker၊ Energy Drink နှင့် Urban Drop များ',
    bestForLabelEn: 'Streetwear, Sneakers, Portable Speakers & Urban Drops',
    buildPrompt: () =>
      `Capture a gritty cinematic golden-dusk commercial placing the exact product from the reference image on painted outdoor playground court asphalt beneath a metallic chain-link basketball hoop silhouetted against glowing amber city towers, keeping its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'sport_parkour_rooftop_skyline',
    number: 992,
    name: 'Rooftop Parkour Skyline Leap',
    descMy: 'တိုက်ခေါင်မိုး Parkour နှင့် မြို့ပြမိုးကုပ်စက်ဝိုင်း ခွန်အားပြည့်မြင်ကွင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Techwear/Sneaker၊ Rugged Earbuds/Phone Case၊ Energy Drink နှင့် Urban Action Ad များ',
    bestForLabelEn: 'Techwear, Sneakers, Durable Audio & High-Energy Urban Ads',
    buildPrompt: () =>
      `Present the exact product from the reference image perched boldly on a weathered concrete rooftop parapet overlooking sweeping sunlit skyscraper rooftops and dramatic fast-moving clouds with dynamic wide-angle urban action presence, preserving its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'sport_night_run_bridge_neon',
    number: 993,
    name: 'Night Runner Bridge Reflections',
    descMy: 'ညပိုင်း အပြေးလေ့ကျင့်တံတား မီးရောင်ပြန်နှင့် Kinetic ခံစားမှု',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'gadget', 'wellness', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Reflective Running Gear၊ Night Earbuds/Watch၊ Hydration နှင့် Post-Run Skincare များ',
    bestForLabelEn: 'Night Running Gear, Earbuds, Smartwatches & Hydration',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a sleek wet steel pedestrian-bridge rail illuminated by electric cyan and warm amber city reflections rippling over a dark river at night, gliding forward smoothly while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_archery_bullseye_focus',
    number: 994,
    name: 'Precision Archery Target Focus',
    descMy: 'မြားပစ်အားကစား တိကျစူးစိုက်မှုနှင့် Shallow Depth-of-Field',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'wellness', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'wellness_supplement', 'skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'Targeted Skincare Serum၊ Focus Supplement၊ Precision Tech နှင့် Watch များ',
    bestForLabelEn: 'Targeted Serums, Focus Supplements, Precision Tech & Watches',
    buildPrompt: () =>
      `Create a razor-sharp commercial metaphor placing the exact product from the reference image in crisp foreground focus on a natural timber rail with a sunlit archery bullseye target field softly blurred in golden bokeh behind it, communicating laser precision while keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_fencing_piste_beam',
    number: 995,
    name: 'Olympic Fencing Foil Light Beam',
    descMy: 'ဓားရေးပြိုင်ပွဲ ခန်းမကြီးနှင့် ပြတ်သားသော အလင်းတန်းဗိသုကာ',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'Luxury Sport Watch၊ Crisp Perfume၊ Sleek Metal Tech နှင့် Elegant Sportswear များ',
    bestForLabelEn: 'Luxury Sport Watches, Crisp Perfumes, Sleek Tech & Tailored Gear',
    buildPrompt: () =>
      `Present the exact product from the reference image standing on a sleek metallic fencing piste strip inside a grand dark-walled arena pierced by razor-sharp architectural diagonal light beams and gleaming metallic reflections, keeping its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'sport_sailing_regatta_deck',
    number: 996,
    name: 'Ocean Sailing Regatta Carbon',
    descMy: 'ရွက်လှေပြိုင်ပွဲ ပင်လယ်ရေမှုန်နှင့် နေရောင်ခြည်လှိုင်းစီးမှု',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'fashion_apparel', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'Nautical Watch/Eyewear၊ Marine Perfume၊ Water-Resistant SPF နှင့် Resort Tech များ',
    bestForLabelEn: 'Nautical Watches, Eyewear, Marine Scents & Sport Sunscreens',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a gleaming matte carbon-fiber racing yacht deck with crisp white billowing regatta sails and sparkling sunlit ocean spray flying dynamically across deep sapphire waves behind it, preserving its original design, logo, colors, and packaging completely dry and unchanged.`,
  },
  {
    id: 'sport_esports_arena_trophy_stage',
    number: 997,
    name: 'Esports Championship Arena Stage',
    descMy: 'Esports ချန်ပီယံစင်မြင့် LED မီးတန်းကြီးများနှင့် Arena စွမ်းအား',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['gadget', 'wellness', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Gaming Mouse/Headset/Keyboard၊ Gaming Energy Drink၊ Streetwear နှင့် Tech Drop များ',
    bestForLabelEn: 'Gaming Peripherals, Energy Drinks, Esports Merch & Tech Drops',
    buildPrompt: () =>
      `Stage a sold-out global esports grand-finals showcase placing the exact product from the reference image on an illuminated obsidian-and-glass mainstage trophy pedestal surrounded by sweeping neon-violet and cyan arena light pillars and blurred stadium cheers, keeping its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'sport_gold_medal_podium_confetti',
    number: 998,
    name: 'Victory Gold Medal Confetti',
    descMy: 'ရွှေတံဆိပ်ချန်ပီယံ စင်မြင့်နှင့် ရွှေရောင်စက္ကူမှုန် အောင်ပွဲခံမှု',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: '#1 Best-Seller Award၊ Top-Rated Product၊ Champion Launch နှင့် Mega Campaign များ',
    bestForLabelEn: '#1 Award Winners, Top-Rated Best Sellers & Victory Campaigns',
    buildPrompt: () =>
      `Present the exact product from the reference image crowned on a pristine white-and-gold #1 winner podium inside a brightly lit championship stadium as shimmering metallic gold confetti ribbons drift triumphantly downward in slow motion, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_stadium_torch_flame_rise',
    number: 999,
    name: 'Olympic Stadium Cauldron Flame',
    descMy: 'အိုလံပစ်မီးရှူးတိုင် တောက်လောင်မှုနှင့် ခမ်းနားသော Arena အလင်း',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['wellness', 'fashion', 'gadget', 'beauty'],
    bestForProfiles: ['wellness_supplement', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Flagship Campaign၊ Sports Nutrition၊ Iconic Footwear နှင့် Global Brand Hero Ad များ',
    bestForLabelEn: 'Flagship Campaigns, Sports Nutrition, Footwear & Iconic Heroes',
    buildPrompt: () =>
      `Create an awe-inspiring ceremonial showcase presenting the exact product from the reference image on a brushed-bronze stadium ledge overlooking a blazing golden Olympic cauldron flame glowing vibrantly against a twilight arena sky, with a majestic slow upward tilt keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sport_legend_1000_champion_crown',
    number: 1000,
    name: 'Hall of Legends #1000 Grand Edition',
    descMy: 'Style ၁,၀၀၀ ပြည့် အထူး Hall of Legends ချန်ပီယံ ရွှေရောင်စင်မြင့်',
    styleCategory: 'sports_extreme_action',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home', 'wellness', 'pet'],
    bestForProfiles: [
      'fragrance_jewelry',
      'skincare_beauty',
      'electronics_gadget',
      'fashion_apparel',
      'home_kitchen',
      'wellness_supplement',
    ],
    bestForLabelMy: 'Hall-of-Fame Best Seller၊ Flagship Icon နှင့် Product အမျိုးအစားအားလုံးအတွက် အထူး #1000 Style',
    bestForLabelEn: 'Hall-of-Fame Best Sellers, Iconic Flagships & Universal #1000 Edition',
    buildPrompt: () =>
      `Celebrate the ultimate Hall of Legends commercial spotlighting the exact product from the reference image atop a monumental black-marble and radiant 24K brushed-gold championship pedestal encircled by sweeping stadium god-rays, floating golden spark embers, and breathtaking cinematic camera grandeur while keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
];
