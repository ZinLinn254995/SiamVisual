import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type CameraTopupPromptStyleId =
  | 'cam_bolt_robot_snap_zoom'
  | 'cam_probe_lens_tunnel_glide'
  | 'cam_fpv_drone_swoop_orbit'
  | 'cam_dutch_angle_barrel_roll'
  | 'cam_vertical_elevator_crane'
  | 'cam_slider_foreground_wipe'
  | 'cam_infinity_loop_pan'
  | 'cam_spiral_helix_climb'
  | 'cam_tabletop_tracking_chase'
  | 'cam_tilt_shift_miniature_focus'
  | 'cam_telephoto_compression_drift'
  | 'cam_fisheye_bold_close_in'
  | 'cam_split_diopter_dual_sharp'
  | 'cam_macro_texture_crawl'
  | 'cam_soft_diffusion_bloom_glide'
  | 'cam_kaleidoscope_prism_sweep'
  | 'cam_bokeh_pull_out_reveal'
  | 'cam_mirror_floor_low_skim'
  | 'cam_phantom_1000fps_drop'
  | 'cam_hyperlapse_light_orbit'
  | 'cam_beat_sync_match_cuts'
  | 'cam_reverse_gravity_rewind'
  | 'cam_stop_motion_pop_dance'
  | 'cam_crash_zoom_hero_lock'
  | 'cam_whip_tilt_sky_to_table'
  | 'cam_freeze_frame_orbit_burst'
  | 'cam_elastic_bounce_settle'
  | 'cam_overhead_gods_eye_spin'
  | 'cam_worm_eye_monolith_tilt'
  | 'cam_dolly_in_pull_back_breathe'
  | 'cam_corner_peek_suspense_glide'
  | 'cam_one_take_oner_showcase'
  | 'cam_handheld_documentary_float'
  | 'cam_dual_axis_counter_rotate'
  | 'cam_epic_pullback_grand_finale';

export interface CameraTopupReadyMadePromptStyle {
  id: CameraTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'cinematic_camera';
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
  'skincare_beauty',
  'fragrance_jewelry',
  'fashion_apparel',
  'home_kitchen',
  'beverage_food',
  'wellness_supplement',
  'pet_care',
  'general',
];

export const CAMERA_TOPUP_READY_MADE_PROMPT_STYLES: CameraTopupReadyMadePromptStyle[] = [
  // 461-469: Robotic Motion-Control, Bolt Arm & Precision Commercial Rigs
  {
    id: 'cam_bolt_robot_snap_zoom',
    number: 461,
    name: 'Bolt Robot Snap Zoom',
    descMy: 'စက်ရုပ်ကင်မရာလက်တံလို အရှိန်ပြင်းပြင်း ဆွဲကပ်ပြီး ချက်ချင်းငြိမ်သွားသော TV Commercial ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Gadget၊ အဖျော်ယမကာ၊ ဖိနပ်၊ Skincare နှင့် High-Speed TV Ad များ',
    bestForLabelEn: 'Gadgets, Drinks, Sneakers, Skincare & High-Speed Ads',
    buildPrompt: ({ atmosphereCue }) =>
      `Film a high-speed robotic motion-control commercial shot that snaps smoothly from a crisp wide frame directly into a razor-sharp hero close-up of the exact product from the reference image in a ${atmosphereCue}, decelerating cleanly into stillness while preserving its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'cam_probe_lens_tunnel_glide',
    number: 462,
    name: 'Probe Lens Micro Glide',
    descMy: 'Probe Lens နဲ့ မျက်နှာပြင်အနီးကပ် ရှေ့တိုးရွေ့လျားရိုက်ကူးသော Macro Commercial ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Skincare၊ အစားအသောက်၊ Gadget နှင့် မျက်နှာပြင်အသေးစိတ်ပြလိုသော ပစ္စည်း',
    bestForLabelEn: 'Skincare, Food & Drink, Tech & Precision Craft Details',
    buildPrompt: ({ atmosphereCue }) =>
      `Glide forward with a sleek cinema macro probe lens skimming just millimeters above a reflective studio table straight toward the exact product from the reference image inside a ${atmosphereCue}, showcasing crisp sculptural depth while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'cam_fpv_drone_swoop_orbit',
    number: 463,
    name: 'FPV Micro-Drone Swoop',
    descMy: 'FPV Drone လို ဝဲပျံထိုးဆင်းပြီး Product ပတ်လည် အရှိန်ဖြင့် ဝေ့ဝိုက်ရိုက်ကူးသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'general'],
    bestForLabelMy: 'ဖိနပ်၊ Sport/Tech Gadget၊ Energy Drink နှင့် Dynamic Launch များ',
    bestForLabelEn: 'Sneakers, Sport Tech, Energy Drinks & High-Energy Launches',
    buildPrompt: ({ atmosphereCue }) =>
      `Perform an exhilarating micro-FPV cinematic swoop banking gracefully through a sleek architectural ${atmosphereCue} before diving smoothly into a tight banking arc around the exact product from the reference image, keeping the product razor-sharp with its design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_dutch_angle_barrel_roll',
    number: 464,
    name: 'Cinematic Barrel Roll Twist',
    descMy: 'ကင်မရာတစ်ပတ်လိမ်လှည့်ပြီး Product ကို ထူးခြားစွာ ဖော်ပြသော Barrel Roll ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'နားကြပ်/ဖုန်း၊ ဖိနပ်/Streetwear၊ ရေမွှေးနှင့် Bold Viral Ad များ',
    bestForLabelEn: 'Audio Tech, Streetwear, Perfume & Bold Viral Commercials',
    buildPrompt: ({ atmosphereCue }) =>
      `Execute a silky slow-motion 360-degree camera barrel roll while pushing steadily toward the exact product from the reference image hovering upright at dead center inside a ${atmosphereCue}, settling level at the hero finale while preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'cam_vertical_elevator_crane',
    number: 465,
    name: 'Crane Jib Sky Descent',
    descMy: 'အပေါ်မှအောက်သို့ Crane ကင်မရာဖြင့် ငြိမ့်ညောင်းစွာ ဆင်းသက်ရိုက်ကူးသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Product အမျိုးအစားအားလုံး (Grand Cinema Opening Shot)',
    bestForLabelEn: 'All Products — Smooth Grand Crane Descent Opening',
    buildPrompt: ({ atmosphereCue }) =>
      `Sweep gracefully downward on a smooth studio jib crane from a lofty glowing ceiling perspective down to eye-level with the exact product from the reference image standing on a clean pedestal in a ${atmosphereCue}, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_slider_foreground_wipe',
    number: 466,
    name: 'Foreground Pillar Wipe Reveal',
    descMy: 'ရှေ့ခံတိုင်လေးတစ်ခု ဖြတ်သွားပြီး Product လှလှပပ ပေါ်ထွက်လာသော Slider Reveal ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ Gadget၊ အိမ်သုံးနှင့် Elegant Reveal များ',
    bestForLabelEn: 'All Products — Sleek Foreground Wipe Commercial Reveal',
    buildPrompt: ({ atmosphereCue }) =>
      `Track smoothly sideways on a precision camera slider past a softly blurred sleek architectural stone pillar in the foreground to cleanly unveil the exact product from the reference image hero-lit in a ${atmosphereCue}, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_infinity_loop_pan',
    number: 467,
    name: 'Seamless Infinite Pan Loop',
    descMy: 'အဆုံးမရှိ ပြန်လည်ဆက်သွားသလို ချောမွေ့စွာ ပတ်လည်ရွေ့လျားနေသော Loop Camera ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok/Reels Watch-Time တက်စေသော Seamless Loop Product များ',
    bestForLabelEn: 'All Products — Seamless Retention-Boosting TikTok Loop',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a hypnotic seamless continuous orbital camera glide circling effortlessly at steady pace around the exact product from the reference image centered inside a minimal ${atmosphereCue}, designed for smooth looping while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_spiral_helix_climb',
    number: 468,
    name: 'Ascending Helix Spiral Orbit',
    descMy: 'Product ပတ်လည် ခရုပတ်လမ်းကြောင်းအတိုင်း အောက်မှအပေါ်သို့ ရစ်ပတ်တက်ရိုက်ကူးသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'ပုလင်းရှည် Skincare/ရေမွှေး၊ Tumbler၊ Gadget နှင့် Hero Tower Product',
    bestForLabelEn: 'Tall Bottles, Perfume, Tumblers, Tech & Sculptural Products',
    buildPrompt: ({ atmosphereCue }) =>
      `Spiral gracefully upward around the exact product from the reference image in a rising helical crane orbit from its sculpted base up to its crown inside a ${atmosphereCue}, showcasing every angle cleanly while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_tabletop_tracking_chase',
    number: 469,
    name: 'Tabletop Slider Tracking Shot',
    descMy: 'စားပွဲမျက်နှာပြင်တစ်လျှောက် ဘေးတိုက်ချောမွေ့စွာ လိုက်ပါရိုက်ကူးသော Tracking ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['home', 'beauty', 'wellness', 'fashion', 'gadget'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'မီးဖိုချောင်/အိမ်သုံး၊ Skincare Set၊ ကော်ဖီ/အစားအသောက်နှင့် Gadget',
    bestForLabelEn: 'Homeware, Skincare, Coffee/Food & Desk Tech Setups',
    buildPrompt: ({ atmosphereCue }) =>
      `Execute a buttery lateral tabletop tracking glide moving steadily left-to-right across a clean architectural surface with subtle foreground depth elements framing the exact product from the reference image in a ${atmosphereCue}, preserving its exact design, colors, and logos completely unchanged.`,
  },

  // 470-478: Lens Optics, Focus Pulls & Optical Perspective Craft
  {
    id: 'cam_tilt_shift_miniature_focus',
    number: 470,
    name: 'Tilt-Shift Precision Focus',
    descMy: 'Tilt-Shift မှန်ဘီလူးလို အလယ်တည့်တည့်သာ ပြတ်သားပြီး အပေါ်အောက်နူးညံ့စွာ ဝါးနေသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'fashion', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'အလှကုန်၊ လက်ဝတ်ရတနာ၊ အိမ်သုံးအသေးစားနှင့် Creative Boutique Item',
    bestForLabelEn: 'Cosmetics, Jewelry, Home Decor & Boutique Miniatures',
    buildPrompt: ({ atmosphereCue }) =>
      `Shoot through a refined tilt-shift cinema lens creating a razor-sharp horizontal plane of focus locked strictly onto the exact product from the reference image while the foreground and background melt into dreamy creamy blur inside a ${atmosphereCue}, keeping its design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_telephoto_compression_drift',
    number: 471,
    name: 'Telephoto Bokeh Compression',
    descMy: 'Telephoto မှန်ဘီလူးဖြင့် နောက်ခံအလင်းလုံးလေးများ ကြီးမားလှပစွာ ဝါးပေးသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'ရေမွှေး၊ Skincare၊ ဖက်ရှင်၊ အဖျော်ယမကာနှင့် Premium Bokeh Shot',
    bestForLabelEn: 'Perfume, Skincare, Fashion & Creamy Bokeh Commercials',
    buildPrompt: ({ atmosphereCue }) =>
      `Capture a luscious telephoto compressed perspective drifting gently sideways past the exact product from the reference image so distant warm studio light orbs bloom into giant velvety bokeh circles behind it inside a ${atmosphereCue}, keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_fisheye_bold_close_in',
    number: 472,
    name: 'Ultra-Wide Hero Close-In',
    descMy: 'Wide-Angle မှန်ဘီလူးနဲ့ အနီးကပ်ထင်ရှားခမ်းနားစွာ ရိုက်ကူးသော Street/Gen-Z ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'ဖိနပ်/Streetwear၊ Gaming/Audio Gadget၊ Energy Drink နှင့် Gen-Z Brand',
    bestForLabelEn: 'Sneakers, Streetwear, Audio Tech & Bold Gen-Z Ads',
    buildPrompt: ({ atmosphereCue }) =>
      `Create an energetic ultra-wide low-angle commercial glide sweeping boldly close to the exact product from the reference image against sweeping architectural perspective lines in a ${atmosphereCue}, giving it heroic presence while faithfully preserving its exact original design, colors, and logos without any distortion.`,
  },
  {
    id: 'cam_split_diopter_dual_sharp',
    number: 473,
    name: 'Split-Diopter Dual Focus',
    descMy: 'ရုပ်ရှင်ဆန်ဆန် ရှေ့နောက်နှစ်ဖက်လုံး ပြတ်သားနေသော Split-Diopter Cinema ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'ရေမွှေး၊ နာရီ၊ Gadget၊ Skincare နှင့် Cinema-Craft Storytelling များ',
    bestForLabelEn: 'Perfume, Watches, Tech & Cinema-Grade Storytelling',
    buildPrompt: ({ atmosphereCue }) =>
      `Compose a classic cinema split-diopter frame keeping both an artful close foreground accent and the exact product from the reference image in crisp simultaneous focus as the camera performs a subtle deliberate push-in inside a ${atmosphereCue}, preserving the exact product design, colors, and logos unchanged.`,
  },
  {
    id: 'cam_macro_texture_crawl',
    number: 474,
    name: 'Extreme Surface Macro Crawl',
    descMy: 'Product ၏ မျက်နှာပြင်အသေးစိတ်တစ်လျှောက် ဖြည်းဖြည်းချင်း တရွေ့ရွေ့ရိုက်ကူးသော Macro ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'သားရေအိတ်၊ နာရီ၊ လက်ဝတ်ရတနာ၊ Gadget နှင့် အသေးစိတ်လက်ရာမြင့် Product',
    bestForLabelEn: 'Leather Goods, Watches, Jewelry, Precision Tech & Craft',
    buildPrompt: ({ atmosphereCue }) =>
      `Perform a whisper-slow extreme macro camera crawl skimming smoothly across the fine edges, contours, and surface craftsmanship of the exact product from the reference image before pulling gently back to reveal it whole inside a ${atmosphereCue}, preserving every original detail, color, and logo faithfully.`,
  },
  {
    id: 'cam_soft_diffusion_bloom_glide',
    number: 475,
    name: 'Black-Mist Soft Bloom Glide',
    descMy: 'Black-Mist Filter လို အလင်းစက်လေးတွေ နူးညံ့စွာ ဖူးပွင့်တောက်ပနေသော ရုပ်ရှင်ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Glow Skincare၊ ရေမွှေး၊ ဖယောင်းတိုင်၊ ဖက်ရှင်နှင့် Romantic Cinema Look',
    bestForLabelEn: 'Glow Skincare, Perfume, Candles & Soft Cinema Campaigns',
    buildPrompt: ({ atmosphereCue }) =>
      `Film with a subtle cinematic soft-diffusion halation filter so warm specular highlights bloom into delicate glowing halos as the camera drifts dreamily toward the exact product from the reference image inside a ${atmosphereCue}, keeping the exact product design, colors, and logos sharp and unchanged.`,
  },
  {
    id: 'cam_kaleidoscope_prism_sweep',
    number: 476,
    name: 'Handheld Prism Edge Flare',
    descMy: 'မှန်ဘီလူးအစွန်းနား ဖန်တုံးလေးဖြတ်သွားသလို အလင်းပြန် Flare များဖြင့် ရိုက်ကူးသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'ရေမွှေး၊ Makeup၊ လက်ဝတ်ရတနာ၊ ဖက်ရှင်နှင့် Artistic Commercial များ',
    bestForLabelEn: 'Perfume, Makeup, Jewelry, Fashion & Artistic Shoots',
    buildPrompt: ({ atmosphereCue }) =>
      `Capture an artistic cinema commercial where a crystal glass prism sweeps gently across the extreme outer edge of the lens casting dreamy shimmering foreground light flares while the exact product from the reference image stays crystal-clear at center frame inside a ${atmosphereCue}, unchanged in design, colors, and logos.`,
  },
  {
    id: 'cam_bokeh_pull_out_reveal',
    number: 477,
    name: 'Dreamy Bokeh De-Focus Reveal',
    descMy: 'တောက်ပဝါးနေသော Bokeh အလင်းလုံးများမှ တဖြည်းဖြည်း ပြတ်သားပေါ်လာသော Focus Reveal ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ရေမွှေး၊ Skincare၊ Gadget နှင့် ညင်သာခမ်းနားသော Reveal များ',
    bestForLabelEn: 'All Products — Smooth Soft-Focus-to-Sharp Cinema Reveal',
    buildPrompt: ({ atmosphereCue }) =>
      `Open in a sea of luminous soft-focus bokeh circles before pulling focus smoothly and deliberately into tack-sharp clarity on the exact product from the reference image while gliding gently forward inside a ${atmosphereCue}, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_mirror_floor_low_skim',
    number: 478,
    name: 'Mirror-Floor Skim Glide',
    descMy: 'မှန်ကြမ်းပြင်နဲ့ ကပ်လျက် အနိမ့်ဆုံးထောင့်မှ ချောမွေ့စွာ လျှောတိုက်ရိုက်ကူးသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'ဖုန်း/နားကြပ်၊ ဖိနပ်၊ ရေမွှေးပုလင်းနှင့် Sleek Reflection Commercial',
    bestForLabelEn: 'Smartphones, Audio, Sneakers, Perfume & Sleek Gloss Shots',
    buildPrompt: ({ atmosphereCue }) =>
      `Skim the camera lens right along a seamless mirror-black studio floor capturing crisp symmetrical floor reflections as it glides smoothly forward toward the exact product from the reference image in a ${atmosphereCue}, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 479-487: Dynamic Timing, Kinetic Pacing & Viral Transitions
  {
    id: 'cam_phantom_1000fps_drop',
    number: 479,
    name: 'Ultra 1000fps Slow-Mo Drop',
    descMy: 'Phantom ကင်မရာလို 1000fps အနှေးဆုံး Slow-Motion ဖြင့် ညင်သာစွာ ကျဆင်းလာသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အဖျော်ယမကာ၊ Skincare၊ ဖိနပ်၊ Gadget နှင့် Ultra Slow-Mo Impact များ',
    bestForLabelEn: 'Drinks, Skincare, Sneakers, Tech & High-Speed Slow-Mo',
    buildPrompt: ({ atmosphereCue }) =>
      `Film in ultra-smooth high-frame-rate slow motion as the exact product from the reference image descends gently onto a pristine matte studio stage, sending tiny crisp micro-dust motes shimmering outward in a ${atmosphereCue} while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_hyperlapse_light_orbit',
    number: 480,
    name: 'Sun-Arc Time-Lapse Orbit',
    descMy: 'မနက်မှညနေ နေရောင်ခြည်အရိပ်များ တစ်ပတ်လည်ပြေးနေသလို Time-Lapse Camera ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Sunscreen/24h Skincare၊ နာရီ၊ အိမ်သုံးနှင့် All-Day Performance Product',
    bestForLabelEn: '24h Skincare, Watches, Home Decor & Sun-Arc Showcases',
    buildPrompt: () =>
      `Capture a smooth time-lapse studio light arc where warm golden sunlight and sculpted architectural shadows sweep gracefully from dawn to golden hour across a clean travertine table while the camera slowly orbits the exact product from the reference image, keeping its design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_beat_sync_match_cuts',
    number: 481,
    name: 'Rhythmic Beat-Sync Multi-Angle',
    descMy: 'တေးဂီတစည်းချက်အတိုင်း ကင်မရာထောင့် ၃ မျိုးကို ပြတ်သားစွာ Match-Cut ချိတ်ဆက်ပြသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok/Reels တေးဂီတ Beat နှင့်တွဲသုံးမည့် Product အမျိုးအစားအားလုံး',
    bestForLabelEn: 'All Products — Rhythmic Beat-Sync Multi-Angle Commercial',
    buildPrompt: ({ atmosphereCue }) =>
      `Create a punchy commercial sequence with three crisp rhythmic match-cut camera angles—a sleek side profile glide, an elevated hero three-quarter sweep, and a tight front push-in—centered seamlessly on the exact product from the reference image inside a ${atmosphereCue}, keeping its design, colors, and logos unchanged.`,
  },
  {
    id: 'cam_reverse_gravity_rewind',
    number: 482,
    name: 'Smooth Rewind Motion Reveal',
    descMy: 'အချိန်နောက်ပြန်ရစ်သလို အမှုန်အမွှားများပြန်စုပြီး Product ငြိမ်သက်စွာ ရပ်တန့်သွားသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'Anti-Aging Skincare၊ Tech Gadget၊ ဖိနပ်နှင့် Clever Scroll-Stopper Ad',
    bestForLabelEn: 'Anti-Aging Skincare, Tech, Sneakers & Scroll-Stopper Ads',
    buildPrompt: ({ atmosphereCue }) =>
      `Present a mesmerizing reverse-time commercial motion where floating droplets and subtle shimmering studio accents glide smoothly backward in reverse gravity while the camera pulls gently back to frame the exact product from the reference image in a ${atmosphereCue}, keeping its design, colors, and logos unchanged.`,
  },
  {
    id: 'cam_stop_motion_pop_dance',
    number: 483,
    name: 'Crisp Stop-Motion Pop Glide',
    descMy: 'ချစ်စရာ Stop-Motion Frame လေးတွေနဲ့ Product ခုန်ပေါက်လှည့်ပြနေသော Creative ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'pet_care', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Makeup/Lip Gloss၊ Snack/Drink၊ Pet ပစ္စည်းနှင့် Playful TikTok Brand',
    bestForLabelEn: 'Makeup, Snacks, Pet Supplies & Playful Social Campaigns',
    buildPrompt: () =>
      `Animate a playful studio stop-motion sequence on a bright pastel architectural set where the exact product from the reference image steps crisply frame-by-frame to center stage and strikes a proud hero pose under clean studio light, preserving its exact original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_crash_zoom_hero_lock',
    number: 484,
    name: 'Dramatic Crash-Zoom Hero Lock',
    descMy: 'ရုတ်တရက် အရှိန်ပြင်းပြင်း Crash Zoom ဆွဲကပ်ပြီး Product ကို ထင်ရှားစွာ Lock ချပြသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Flash Sale၊ Hero Launch၊ Gadget၊ ဖက်ရှင်နှင့် Attention-Grabbing Hook',
    bestForLabelEn: 'All Products — Punchy Crash-Zoom Attention Hook',
    buildPrompt: ({ atmosphereCue }) =>
      `Execute a bold cinema crash-zoom racing smoothly from a sleek dramatic wide shot straight into a commanding hero close-up locked onto the exact product from the reference image inside a ${atmosphereCue}, holding crisp rock-steady clarity while keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_whip_tilt_sky_to_table',
    number: 485,
    name: 'Whip-Tilt Sky-to-Hero Drop',
    descMy: 'အပေါ်မှအောက်သို့ ဖျတ်ခနဲ Whip Tilt ဆွဲချပြီး Product ကို ဖော်ပြသော Energy Shot ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Viral TikTok Transition၊ Gadget၊ အအေးသောက်စရာနှင့် Active Lifestyle',
    bestForLabelEn: 'TikTok Transitions, Tech, Cold Drinks & Energetic Launches',
    buildPrompt: ({ atmosphereCue }) =>
      `Begin tilted upward toward bright sculpted architectural skylights before snapping smoothly into a crisp whip-tilt downward that lands seamlessly on the exact product from the reference image standing heroically on a pedestal in a ${atmosphereCue}, preserving its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'cam_freeze_frame_orbit_burst',
    number: 486,
    name: 'Suspended Motion Orbit Sweep',
    descMy: 'အနီးပတ်ဝန်းကျင် လှုပ်ရှားမှုအားလုံး ရပ်တန့်ထားပြီး ကင်မရာက ၁၈၀ ဒီဂရီ လှည့်ပတ်ရိုက်ကူးသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'wellness', 'gadget', 'fashion'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'အဖျော်ယမကာ၊ Skincare Splash၊ Sport ဖိနပ်နှင့် Action Commercial',
    bestForLabelEn: 'Beverages, Skincare, Sport Gear & High-Impact Frozen Motion',
    buildPrompt: ({ atmosphereCue }) =>
      `Sweep the camera smoothly across a wide 180-degree arc around a dramatic frozen moment in mid-air where tiny sparkling droplets and ambient ribbons hang completely motionless around the exact product from the reference image in a ${atmosphereCue}, keeping its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'cam_elastic_bounce_settle',
    number: 487,
    name: 'Spring-Bounce Kinetic Settle',
    descMy: 'ညင်သာတဲ့ Spring Bounce လှုပ်ရှားမှုလေးနဲ့ Product နေရာတကျ ရပ်တန့်သွားသော Modern Motion ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'pet_care', 'general'],
    bestForLabelMy: 'Skincare၊ ဖိနပ်၊ Tech Accessory နှင့် Clean Modern Social Ad',
    bestForLabelEn: 'Skincare, Sneakers, Accessories & Crisp Modern Motion Ads',
    buildPrompt: ({ atmosphereCue }) =>
      `Present a sleek modern kinetic commercial where the camera swoops in with a crisp energetic ease-out and subtle weighted settle onto the exact product from the reference image resting on a clean plinth in a ${atmosphereCue}, preserving the exact product design, colors, and logos completely unchanged.`,
  },

  // 488-495: Signature Hollywood & Commercial Master Shots
  {
    id: 'cam_overhead_gods_eye_spin',
    number: 488,
    name: "God's-Eye Overhead Rotation",
    descMy: 'တည့်တည့်အပေါ်စီးမှ ကင်မရာ ဖြည်းညင်းစွာ လှည့်ပတ်ဆင်းသက်ရိုက်ကူးသော Top-Down ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Makeup Palette၊ နာရီ၊ Gadget၊ အစားအသောက်နှင့် Symmetrical Packaging',
    bestForLabelEn: 'Palettes, Watches, Tech, Food & Symmetrical Flat-Lays',
    buildPrompt: ({ atmosphereCue }) =>
      `Look straight down from a crisp overhead bird's-eye angle as the camera rotates slowly clockwise while gently descending toward the exact product from the reference image arranged cleanly on a minimalist surface in a ${atmosphereCue}, keeping its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_worm_eye_monolith_tilt',
    number: 489,
    name: "Worm's-Eye Monumental Tilt",
    descMy: 'အောက်ခြေကနေ အပေါ်သို့ ခမ်းနားကြီးကျယ်စွာ မော့ကြည့်ရိုက်ကူးသော Hero Monolith ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Flagship Launch၊ ရေမွှေးပုလင်း၊ ဖိနပ်နှင့် Icon Hero Product များ',
    bestForLabelEn: 'Flagship Launches, Perfume Bottles, Footwear & Hero Icons',
    buildPrompt: ({ atmosphereCue }) =>
      `Start from a dramatic worm's-eye low angle right at base level and tilt majestically upward along the towering silhouette of the exact product from the reference image backlit by sculpted studio beams in a ${atmosphereCue}, keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_dolly_in_pull_back_breathe',
    number: 490,
    name: 'Breathing Push-Pull Dolly',
    descMy: 'အသက်ရှူသလို ညင်သာစွာ ရှေ့တိုးနောက်ဆုတ် Dolly ရိုက်ကူးသော Hypnotic Cinema ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ Wellness၊ Home Decor နှင့် Calm Premium Ad',
    bestForLabelEn: 'All Products — Calm Hypnotic Commercial Dolly Motion',
    buildPrompt: ({ atmosphereCue }) =>
      `Execute a serene ultra-smooth cinema dolly glide pushing gently inward to appreciate the crisp hero details of the exact product from the reference image before breathing smoothly back out to a balanced full portrait inside a ${atmosphereCue}, preserving its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'cam_corner_peek_suspense_glide',
    number: 491,
    name: 'Architectural Corner Peek',
    descMy: 'နံရံထောင့်ကွယ်မှ ဖြည်းညင်းစွာ ထွက်ပေါ်မြင်တွေ့ရသော Cinematic Reveal ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'home_kitchen', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'ရေမွှေး၊ အိမ်သုံးအလှဆင်၊ Flagship Gadget နှင့် Architectural Ad',
    bestForLabelEn: 'Perfume, Home Decor, Flagship Tech & Architectural Reveals',
    buildPrompt: ({ atmosphereCue }) =>
      `Arc smoothly around the crisp sunlit corner of a minimalist architectural wall to discover the exact product from the reference image illuminated like a prized gallery centerpiece on a stone plinth in a ${atmosphereCue}, preserving its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_one_take_oner_showcase',
    number: 492,
    name: 'Unbroken One-Take Master Glide',
    descMy: 'ဖြတ်တောက်မှုမရှိဘဲ တစ်ဆက်တည်း ချောမွေ့စွာ လှည့်ပတ်ရိုက်ကူးသော One-Take Master Shot',
    styleCategory: 'cinematic_camera',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Product အမျိုးအစားအားလုံး (Seamless Cinema One-Take Commercial)',
    bestForLabelEn: 'All Products — Seamless Continuous Cinema One-Take',
    buildPrompt: ({ atmosphereCue }) =>
      `Capture a single unbroken cinema one-take sweeping gracefully from a low side silhouette up into a three-quarter arc and settling cleanly on a poised front hero shot of the exact product from the reference image in a ${atmosphereCue}, preserving its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_handheld_documentary_float',
    number: 493,
    name: 'Organic Handheld Studio Float',
    descMy: 'သဘာဝကျကျ လက်ကိုင်ကင်မရာ ငြိမ့်ငြိမ့်လေး လှုပ်ရှားနေသော Authentic Film Look ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'Authentic Brand Story၊ Lifestyle Skincare၊ ဖက်ရှင်နှင့် Indie Brand များ',
    bestForLabelEn: 'Authentic Lifestyle Brands, Indie Skincare, Fashion & Cafe',
    buildPrompt: ({ atmosphereCue }) =>
      `Shoot with an intimate gently breathing handheld cinema camera gliding closer to the exact product from the reference image bathed in natural window daylight inside a ${atmosphereCue}, giving warm authentic filmmaker texture while keeping the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_dual_axis_counter_rotate',
    number: 494,
    name: 'Counter-Rotating Orbit Spin',
    descMy: 'နောက်ခံအလင်းတန်းနှင့် ကင်မရာ ဆန့်ကျင်ဘက်လှည့်ပတ်ပြီး Dynamic ဖြစ်စေသောပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Flagship Tech၊ ရေမွှေး၊ နာရီ၊ ဖိနပ်နှင့် Dynamic 3D Hero Ad များ',
    bestForLabelEn: 'Flagship Tech, Perfume, Watches & Dynamic 3D Hero Shots',
    buildPrompt: ({ atmosphereCue }) =>
      `Orbit smoothly counter-clockwise around the exact product from the reference image while sculptural studio rim light sweeps clockwise behind it inside a ${atmosphereCue}, creating hypnotic depth and metallic sheen while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'cam_epic_pullback_grand_finale',
    number: 495,
    name: 'Grand Cinema Pullback Finale',
    descMy: 'အနီးကပ် Detail မှ ခမ်းနားကျယ်ပြန့်သော မြင်ကွင်းကြီးသို့ ဖြည်းညင်းစွာ ဆွဲထုတ်ပြသော Finale ပုံစံ',
    styleCategory: 'cinematic_camera',
    bestForCategories: ALL_CATEGORIES,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Brand Campaign၊ Hero Launch နှင့် ခမ်းနားသော Ending Shot များ',
    bestForLabelEn: 'All Products — Epic Macro-to-Wide Grand Finale Pullback',
    buildPrompt: ({ atmosphereCue }) =>
      `Open tight on an ultra-crisp hero detail of the exact product from the reference image and execute a majestic slow cinematic pullback revealing its full sculptural form centered inside a vast luminous ${atmosphereCue}, keeping the exact product design, colors, and logos completely unchanged.`,
  },
];
