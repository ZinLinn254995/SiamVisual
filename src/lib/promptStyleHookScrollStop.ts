import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type HookScrollStopPromptStyleId =
  | 'hss_crash_zoom_macro_hook'
  | 'hss_hand_catch_drop_hook'
  | 'hss_lens_whip_snap_hook'
  | 'hss_finger_tap_wake_hook'
  | 'hss_water_droplet_splash_hook'
  | 'hss_prism_flash_glint_hook'
  | 'hss_dark_to_spotlight_snap_hook'
  | 'hss_table_slide_stop_hook'
  | 'hss_silk_pull_reveal_hook'
  | 'hss_freeze_frame_pop_hook'
  | 'hss_overhead_toss_land_hook'
  | 'hss_mirror_flip_entrance_hook'
  | 'hss_focus_rack_bloom_hook'
  | 'hss_palm_open_reveal_hook'
  | 'hss_sunbeam_slice_hook'
  | 'hss_rapid_three_angle_flash_hook'
  | 'hss_ice_drop_mist_hook'
  | 'hss_gravity_hover_snap_hook'
  | 'hss_door_peek_enter_hook'
  | 'hss_desk_swipe_clear_hook'
  | 'hss_shadow_to_glow_hook'
  | 'hss_spin_stop_lock_hook'
  | 'hss_close_eyeline_thrust_hook'
  | 'hss_paper_rip_pop_hook'
  | 'hss_curtain_part_light_hook'
  | 'hss_magnetic_snap_dock_hook'
  | 'hss_color_invert_bloom_hook'
  | 'hss_shutter_blink_cut_hook'
  | 'hss_ripple_surface_rise_hook'
  | 'hss_velvet_lift_glow_hook'
  | 'hss_box_lid_spring_hook'
  | 'hss_tilted_dutch_lock_hook'
  | 'hss_sparkle_burst_edge_hook'
  | 'hss_bokeh_pull_sharp_hook'
  | 'hss_dual_hand_clap_appear_hook'
  | 'hss_glass_wipe_clear_hook'
  | 'hss_neon_rim_ignition_hook'
  | 'hss_pendulum_swing_stop_hook'
  | 'hss_petal_scatter_hook'
  | 'hss_chrome_reflection_glide_hook'
  | 'hss_corner_slide_ambush_hook'
  | 'hss_smoke_puff_clear_hook'
  | 'hss_diagonal_wipe_zoom_hook'
  | 'hss_pedestal_pop_up_hook'
  | 'hss_camera_tilt_up_hero_hook'
  | 'hss_spotlight_beam_sweep_hook'
  | 'hss_liquid_wave_cut_hook'
  | 'hss_tactile_click_snap_hook'
  | 'hss_speed_ramp_impact_hook'
  | 'hss_master_scroll_stop_1650_hook';

export interface HookScrollStopReadyMadePromptStyle {
  id: HookScrollStopPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'hook_scroll_stop_visual';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

const ALL_CATS: ProductCategoryKey[] = ['beauty', 'gadget', 'home', 'fashion', 'wellness', 'pet'];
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

export const HOOK_SCROLL_STOP_READY_MADE_PROMPT_STYLES: HookScrollStopReadyMadePromptStyle[] = [
  // 1601-1610: Instant Motion & Kinetic Pattern-Interrupt Hooks (0-3s)
  {
    id: 'hss_crash_zoom_macro_hook',
    number: 1601,
    name: '0-2s Crash-Zoom Macro Hook',
    descMy: 'စစချင်း ၂ စက္ကန့်အတွင်း အရှိန်ပြင်း Zoom ထိုးဝင်ပြီး Scroll ချက်ချင်းရပ်စေမည့် Visual Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ပထမ ၂ စက္ကန့် Scroll ရပ်စေချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Instant 0-2s Crash-Zoom Opener',
    buildPrompt: () =>
      `Create a scroll-stopping 2-second opening hook that launches with a rapid kinetic crash-zoom from a wide bright tabletop straight into a razor-sharp macro close-up of the exact product from the reference image, halting smoothly on its hero texture while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_hand_catch_drop_hook',
    number: 1602,
    name: 'Mid-Air Drop & Catch Hook',
    descMy: 'အပေါ်ကနေ Product ကျလာပြီး လက်နဲ့ချက်ချင်းဖမ်းပြလိုက်သော အမိုက်စား 0-3s Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'လက်တစ်ကိုင်စာ Gadget၊ အလှကုန်၊ ဖက်ရှင်နှင့် နေ့စဉ်သုံး Product များ',
    bestForLabelEn: 'Handheld Beauty, Gadgets, Accessories & Everyday Products',
    buildPrompt: () =>
      `Open with a snappy scroll-stopping visual hook where the exact product from the reference image drops briskly from the top edge of frame into a waiting open hand at center screen, snapping instantly into crisp slow-motion focus while keeping the original product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_lens_whip_snap_hook',
    number: 1603,
    name: 'Whip-Pan Snap-Focus Hook',
    descMy: 'ကင်မရာအမြန်လှည့်လိုက်ပြီး Product ပေါ် တိခနဲ Focus ရပ်သွားသော Viral Visual Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Fast-Paced TikTok & Reels ကြော်ငြာ Product အားလုံး',
    bestForLabelEn: 'All Products — High-Energy Whip-Pan Opener',
    buildPrompt: () =>
      `Launch an attention-grabbing 2-second opening hook with a fast directional whip-pan motion blur that brakes abruptly onto the exact product from the reference image standing brightly backlit on a clean modern counter, keeping the exact product design, colors, and logos completely intact and unchanged.`,
  },
  {
    id: 'hss_finger_tap_wake_hook',
    number: 1604,
    name: 'Double-Tap Wake-Up Hook',
    descMy: 'လက်ချောင်းလေးနဲ့ Product ဘေးနှစ်ချက်ခေါက်လိုက်တာနဲ့ မီးလင်းပေါ်လာသော 0-3s Visual Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ASMR ခံစားမှုနှင့် Interactive Vibe ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Tactile Double-Tap Opener',
    buildPrompt: () =>
      `Create a crisp scroll-stopping opening hook where two fingertips briskly double-tap the tabletop beside the exact product from the reference image, triggering an immediate bright rim-light pulse and subtle camera push-in while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_water_droplet_splash_hook',
    number: 1605,
    name: 'Micro Splash Freeze Hook',
    descMy: 'စစချင်း ရေစက်လေးတွေ လွင့်စင်ကွဲထွက်ပြီး ရပ်တန့်သွားသော လတ်ဆတ်သည့် 0-3s Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Skincare၊ မျက်နှာသစ်၊ အအေး/သောက်စရာနှင့် ရေစိုခံ Gadget များ',
    bestForLabelEn: 'Skincare, Drinks, Cleansing & Waterproof Items',
    buildPrompt: () =>
      `Deliver a fresh scroll-stopping opening hook where a sudden burst of sparkling micro water droplets erupts crisply behind the exact product from the reference image and freezes instantaneously in gleaming slow motion while keeping the original product completely dry, sharp, and unchanged.`,
  },
  {
    id: 'hss_prism_flash_glint_hook',
    number: 1606,
    name: 'Rainbow Prism Glint Hook',
    descMy: 'သက်တံရောင် Prism အလင်းတန်း Product ပေါ် ဖြတ်ပြေးသွားသော မျက်စိဖမ်းစား 0-3s Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'ရေမွှေး၊ လက်ဝတ်ရတနာ၊ Serum၊ မျက်မှန်နှင့် Aesthetic Product များ',
    bestForLabelEn: 'Perfume, Jewelry, Glass Beauty, Eyewear & Aesthetic Picks',
    buildPrompt: () =>
      `Start with a hypnotic 2-second visual hook as a razor-sharp rainbow crystal prism beam sweeps swiftly across the exact product from the reference image, catching luminous highlights on its surface while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_dark_to_spotlight_snap_hook',
    number: 1607,
    name: 'Blackout Spotlight Snap Hook',
    descMy: 'အမှောင်ကနေ Spotlight မီးတန်း ဖြတ်ခနဲပွင့်ပြီး Product ပေါ်ထွက်လာသော Dramatic Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Premium Look နှင့် Hero Launch Product အားလုံး',
    bestForLabelEn: 'All Products — Dramatic Blackout-to-Spotlight Hook',
    buildPrompt: () =>
      `Open with a bold scroll-stopping hook beginning in near-darkness before a razor-sharp overhead studio spotlight snaps on in an instant, illuminating the exact product from the reference image with clean rim highlights while keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_table_slide_stop_hook',
    number: 1608,
    name: 'Precision Glide-Stop Hook',
    descMy: 'စားပွဲပေါ်ကနေ Product ချောမွေ့စွာလျှောဝင်လာပြီး အလယ်တည့်တည့်ရပ်သွားသော Satisfying Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Clean Commercial နှင့် Satisfying Motion ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Smooth Surface Slide-In Opener',
    buildPrompt: () =>
      `Create an oddly satisfying opening hook where the exact product from the reference image glides swiftly across a sleek sunlit stone tabletop from frame right and brakes into a crisp dead-center hero pause, preserving the exact product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_silk_pull_reveal_hook',
    number: 1609,
    name: '1-Second Silk Whip-Off Hook',
    descMy: 'ပိုးသားစလေးကို ၁ စက္ကန့်အတွင်း ဆွဲဖယ်လိုက်တာနဲ့ Product တောက်ပပေါ်လာသော Visual Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'ရေမွှေး၊ အလှကုန်၊ ဖက်ရှင်နှင့် Gift Product များ',
    bestForLabelEn: 'Beauty, Perfume, Fashion & Giftable Launches',
    buildPrompt: () =>
      `Stage an immediate 2-second visual hook where a lightweight champagne silk veil whips cleanly out of frame in one brisk upward motion, unveiling the exact product from the reference image gleaming in crisp studio light while keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_freeze_frame_pop_hook',
    number: 1610,
    name: 'Mid-Motion Freeze-Frame Hook',
    descMy: 'လှုပ်ရှားနေတုန်း ရုတ်တရက် အချိန်ရပ်သွားသလို Freeze ဖြစ်ပြီး ကင်မရာလှည့်ပြသော Viral Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Action နှင့် Modern Commercial Vibe ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Bullet-Time Freeze Opener',
    buildPrompt: () =>
      `Produce a scroll-stopping opening hook where the exact product from the reference image hovers suspended mid-motion while airborne micro particles freeze completely still and the camera whips smoothly around it, faithfully preserving the original product design, colors, and logos completely unchanged.`,
  },

  // 1611-1620: Camera Tricks, Optical Pop & Tactile Entrance Hooks
  {
    id: 'hss_overhead_toss_land_hook',
    number: 1611,
    name: 'Top-Down Soft-Land Bounce Hook',
    descMy: 'အပေါ်တည့်တည့်ကနေ နူးညံ့တဲ့မျက်နှာပြင်ပေါ် ကျလာပြီး တိကျစွာရပ်သွားသော Overhead Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Flatlay နှင့် Crisp Top-Down Visual ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Top-Down Landing Hook',
    buildPrompt: () =>
      `Shoot an energetic top-down opening hook where the exact product from the reference image drops gently into frame onto a crisp pastel linen surface with a subtle controlled micro-bounce into perfect alignment, preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_mirror_flip_entrance_hook',
    number: 1612,
    name: 'Pocket Mirror Flip-Open Hook',
    descMy: 'မှန်တစ်ချပ်လှန်ဖွင့်လိုက်တာနဲ့ အလင်းပြန်ပြီး Product ကို ဖော်ပြလိုက်သော Aesthetic Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Makeup၊ Skincare၊ လက်ဝတ်ရတနာနှင့် ဖက်ရှင်အသုံးအဆောင်များ',
    bestForLabelEn: 'Makeup, Skincare, Jewelry & Vanity Favorites',
    buildPrompt: () =>
      `Create a clever scroll-stopping opening hook filmed off a tilted vanity mirror as the camera sweeps smoothly upward from the crisp reflection directly onto the real exact product from the reference image bathed in daylight, preserving its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_focus_rack_bloom_hook',
    number: 1613,
    name: 'Blur-to-Razor Focus Pop Hook',
    descMy: 'အစမှာ ဝါးနေတဲ့ Bokeh ကနေ ၁ စက္ကန့်အတွင်း Product ပေါ် ပြတ်သားစွာ Focus ဝင်လာသော Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Cinema Aesthetic နှင့် Clean Focus ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Instant Rack-Focus Opener',
    buildPrompt: () =>
      `Open with a refined 2-second visual hook starting in dreamy luminous bokeh blur before snapping rapidly into tack-sharp macro focus directly on the exact product from the reference image in golden morning light, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_palm_open_reveal_hook',
    number: 1614,
    name: 'Closed-Hands Blooming Open Hook',
    descMy: 'လက်ဖဝါးနှစ်ဖက် အုပ်ထားရာကနေ ချက်ချင်းဖွင့်ချလိုက်ပြီး Product ပေါ်လာသော 0-3s Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'လက်တစ်ဆုပ်စာ အလှကုန်၊ Gadget၊ ရေမွှေးနှင့် Accessory များ',
    bestForLabelEn: 'Compact Beauty, Tech, Fragrance & Giftable Items',
    buildPrompt: () =>
      `Capture a scroll-stopping close-up opening hook where two clean hands cupped tightly in front of the lens bloom smoothly open toward the camera to unveil the exact product from the reference image brightly illuminated in center frame, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_sunbeam_slice_hook',
    number: 1615,
    name: 'Venetian Blind Sunbeam Hook',
    descMy: 'ပြတင်းပေါက်လိုက်ကာဖွင့်လိုက်ပြီး နေရောင်ခြည်တန်း Product ပေါ်ကျလာသော Aesthetic Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Morning Routine၊ Skincare၊ Home Decor နှင့် Lifestyle Product များ',
    bestForLabelEn: 'Morning Routine, Beauty, Home & Warm Lifestyle Goods',
    buildPrompt: () =>
      `Launch a warm scroll-stopping visual hook where slatted window blinds rotate briskly open, sending crisp golden morning sunbeams sweeping across the exact product from the reference image on a sunlit table while preserving the exact product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_rapid_three_angle_flash_hook',
    number: 1616,
    name: '3-Beat Rhythm Flash-Cut Hook',
    descMy: 'စည်းချက် ၃ ချက်အတိုင်း အနီးကပ်ရှုထောင့် ၃ မျိုး ဆက်တိုက်ဖြတ်ပြသော High-Retention Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Trending Music Beat နဲ့ တွဲတင်မည့် TikTok Product အားလုံး',
    bestForLabelEn: 'All Products — Beat-Sync 3-Cut Opening Hook',
    buildPrompt: () =>
      `Build a punchy 2-second beat-synced opening hook flashing rapidly across three crisp angles—edge detail, top silhouette, and clean front hero view—of the exact product from the reference image on a bright editorial set, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_ice_drop_mist_hook',
    number: 1617,
    name: 'Dry-Ice Frost Cloud Snap Hook',
    descMy: 'အေးမြတဲ့ ရေခဲငွေ့တိမ်တိုက်လေး ဖြာထွက်သွားပြီး Product ပေါ်လာသော Cooling Visual Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Cooling Gel၊ အအေးဘူး၊ Tumbler၊ Fan နှင့် Refreshing Product များ',
    bestForLabelEn: 'Cooling Skincare, Cold Drinks, Tumblers & Fans',
    buildPrompt: () =>
      `Create a crisp cooling opening hook where a swift wave of dense frosty mist glides across a dark slate counter and parts rapidly to reveal the exact product from the reference image sparkling in cool studio light, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_gravity_hover_snap_hook',
    number: 1618,
    name: 'Zero-G Levitation Lift Hook',
    descMy: 'စားပွဲပေါ်ကနေ Product အလိုလိုလေထဲမြောက်တက်လာသော မျက်လုံးပြူးစရာ 0-3s Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Wow-Factor နှင့် Magic Tech/Beauty Feeling လိုချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Weightless Levitation Opener',
    buildPrompt: () =>
      `Open with a surprising scroll-stopping hook where the exact product from the reference image lifts effortlessly off a minimalist pedestal into weightless mid-air levitation with a crisp gentle tilt toward the camera, preserving the original product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_door_peek_enter_hook',
    number: 1619,
    name: 'Sliding Door Reveal Glide Hook',
    descMy: 'တံခါးလေးဘေးဆွဲဖွင့်လိုက်တာနဲ့ အလင်းထဲမှာ Product တောက်ပစွာတွေ့ရသော Visual Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['home', 'beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Home Aesthetic၊ Skincare Cabinet၊ Wardrobe နှင့် Gadget များ',
    bestForLabelEn: 'Home Aesthetic, Cabinet Beauty, Closet & Tech Picks',
    buildPrompt: () =>
      `Film a sleek scroll-stopping opening hook as frosted architectural cabinet doors glide smoothly open in front of the camera to frame the exact product from the reference image bathed in warm interior LED light, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_desk_swipe_clear_hook',
    number: 1620,
    name: 'One-Swipe Instant Clear Hook',
    descMy: 'လက်တစ်ချက်ဝှေ့ယမ်းဖယ်လိုက်တာနဲ့ စားပွဲပေါ်မှာ Product တစ်ခုတည်း ထင်းခနဲကျန်ခဲ့သော Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Standout Hero Product ဖြစ်ကြောင်း ချက်ချင်းပြချင်သော ပစ္စည်းအားလုံး',
    bestForLabelEn: 'All Products — Hand-Swipe Clean Hero Hook',
    buildPrompt: () =>
      `Deliver a snappy viral opening hook where a swift hand swipe sweeps across the foreground frame, instantly wiping the scene clean to isolate the exact product from the reference image shining crisply on a spotless sunlit desk while preserving its original design, colors, and logos completely unchanged.`,
  },

  // 1621-1630: Light, Color & Optical Contrast Pattern-Interrupt Hooks
  {
    id: 'hss_shadow_to_glow_hook',
    number: 1621,
    name: 'Silhouette-to-Glow Ignition Hook',
    descMy: 'အမည်းရောင် Silhouette ပုံရိပ်ကနေ ချက်ချင်းအရောင်အသွေးတောက်ပလာသော Visual Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ဒီဇိုင်းထူးခြားပြီး ပုံသဏ္ဌာန်လှပသော Product အားလုံး',
    bestForLabelEn: 'All Products — Silhouette-to-Radiance Opener',
    buildPrompt: () =>
      `Create a sleek 2-second opening hook starting with a crisp backlit silhouette outline before soft front-fill lights bloom instantaneously to reveal the full rich colors and details of the exact product from the reference image, keeping its original design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_spin_stop_lock_hook',
    number: 1622,
    name: 'High-Speed Spin-Lock Hook',
    descMy: 'အရှိန်ပြင်းပြင်းလှည့်နေရာကနေ မျက်နှာစာတည့်တည့် တိခနဲရပ်သွားသော Kinetic Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ပုလင်း၊ ဘူး၊ Gadget နှင့် 360° ဒီဇိုင်းလှသော Product အားလုံး',
    bestForLabelEn: 'All Products — Kinetic Spin-and-Lock Opener',
    buildPrompt: () =>
      `Stage an electric scroll-stopping opening hook where the exact product from the reference image rotates swiftly on an invisible turntable and snaps cleanly to a sharp front-facing lock-in toward the lens, preserving the original product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_close_eyeline_thrust_hook',
    number: 1623,
    name: 'Lens-Push Present Hook',
    descMy: 'ကင်မရာရှေ့တည့်တည့်ကို လက်နဲ့ Product ချက်ချင်းထိုးပြလိုက်သော Direct TikTok Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Creator စတိုင် တိုက်ရိုက်မိတ်ဆက်မည့် TikTok Product အားလုံး',
    bestForLabelEn: 'All Products — Creator Direct-to-Lens Opener',
    buildPrompt: () =>
      `Open with a magnetic creator-style visual hook where a clean hand briskly brings the exact product from the reference image straight toward the camera lens into crisp tight focus against a bright sunlit room, keeping the original product design, colors, and logos completely intact and unchanged.`,
  },
  {
    id: 'hss_paper_rip_pop_hook',
    number: 1624,
    name: '1-Second Paper Burst-Through Hook',
    descMy: 'နောက်ခံစက္ကူကို ဖြဲဖောက်ထွက်လာပြီး Product ပေါ်လာသော Creative Scroll-Stop Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'fashion', 'home', 'pet', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'pet_care', 'general'],
    bestForLabelMy: 'Trendy Gen-Z Brand၊ Skincare၊ ဖက်ရှင်နှင့် Snack/Gift Product များ',
    bestForLabelEn: 'Trendy Beauty, Fashion, Snacks, Pets & Creative Brands',
    buildPrompt: () =>
      `Create a tactile pop-art 2-second opening hook where a crisp solid-color studio paper sheet splits rapidly open down the middle to pop forward the exact product from the reference image brightly illuminated at center frame, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_curtain_part_light_hook',
    number: 1625,
    name: 'Sheer Curtain Breeze Reveal Hook',
    descMy: 'လိုက်ကာပါးလေး လေတိုက်လွင့်ဖယ်သွားပြီး Product ကို ရုတ်တရက်မြင်လိုက်ရသော Soft Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Soft Aesthetic Skincare၊ ရေမွှေး၊ အိမ်ခန်းသုံးနှင့် ဖက်ရှင်',
    bestForLabelEn: 'Soft Aesthetic Beauty, Fragrance, Home & Apparel',
    buildPrompt: () =>
      `Launch an airy scroll-stopping visual hook where a translucent sunlit white linen curtain sweeps gracefully aside in a brisk breeze to unveil the exact product from the reference image glowing crisply on a travertine ledge, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_magnetic_snap_dock_hook',
    number: 1626,
    name: 'Magnetic Click-In Dock Hook',
    descMy: 'သံလိုက်ဆွဲကပ်လိုက်သလို Product နေရာတကျ တိခနဲဝင်ရပ်သွားသော Precision Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['gadget', 'home', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'Tech Gadget၊ MagSafe၊ Modern Organizer နှင့် Premium Packaging',
    bestForLabelEn: 'Tech Gadgets, Modern Home Gear & Precision Beauty',
    buildPrompt: () =>
      `Deliver an ultra-clean opening hook where the exact product from the reference image glides swiftly and clicks with satisfying magnetic precision onto a glowing minimalist studio plinth, triggering a subtle crisp halo pulse while preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_color_invert_bloom_hook',
    number: 1627,
    name: 'Monochrome-to-Color Bloom Hook',
    descMy: 'အဖြူအမည်းမြင်ကွင်းကနေ Product နေရာကစပြီး အရောင်အပြည့်လင်းထွက်လာသော Visual Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရောင်အသွေးလှပပြီး Eye-Catching ဖြစ်သော Product အားလုံး',
    bestForLabelEn: 'All Products — B&W to Full-Color Opener',
    buildPrompt: () =>
      `Create a dramatic 2-second visual hook opening in crisp monochrome greyscale before a rapid radial wave of vibrant true color blooms outward from the exact product in the reference image to bring the entire studio alive, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_shutter_blink_cut_hook',
    number: 1628,
    name: 'Camera Shutter Flash-Blink Hook',
    descMy: 'ကင်မရာ Shutter Flash တစ်ချက်လင်းပြီး Editorial Hero Shot ပေါ်လာသော 0-3s Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'electronics_gadget'],
    bestForLabelMy: 'ဖက်ရှင်၊ အလှကုန်၊ ရေမွှေးနှင့် Flagship Tech Product များ',
    bestForLabelEn: 'Fashion, Beauty, Fragrance & Flagship Commercials',
    buildPrompt: () =>
      `Open with a high-fashion editorial hook triggered by a crisp rapid camera-shutter flash blink that freezes onto a dazzlingly sharp hero close-up of the exact product from the reference image on a clean magazine set, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_ripple_surface_rise_hook',
    number: 1629,
    name: 'Glassy Ripple Emergence Hook',
    descMy: 'မှန်လိုကြည်လင်တဲ့ ရေပြင်လှိုင်းဝိုင်းလေးထဲကနေ Product မြင့်တက်ပေါ်လာသော 0-3s Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Hydrating Serum၊ ရေမွှေး၊ အအေးနှင့် Fresh Skincare များ',
    bestForLabelEn: 'Hydrating Skincare, Perfume, Drinks & Aqua Aesthetics',
    buildPrompt: () =>
      `Craft a serene yet scroll-stopping opening hook where concentric crystal-clear water ripples expand swiftly across a mirror-smooth basin as the exact product from the reference image rises cleanly into crisp sunlit hero focus, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_velvet_lift_glow_hook',
    number: 1630,
    name: 'Velvet Pedestal Rise Hook',
    descMy: 'ကတ္တီပါစင်လေး ချောမွေ့စွာမြင့်တက်လာပြီး ရွှေရောင်အလင်းနဲ့ဖမ်းစားသော Luxury Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Luxury ရေမွှေး၊ လက်ဝတ်ရတနာ၊ Premium Skincare နှင့် Gift များ',
    bestForLabelEn: 'Luxury Fragrance, Jewelry, Skincare & Premium Gifts',
    buildPrompt: () =>
      `Present an elevated 2-second luxury opening hook where a sculpted velvet riser lifts swiftly upward into a crisp warm champagne backlight, revealing the exact product from the reference image in sharp gleaming clarity while keeping its original design, colors, and logos completely unchanged.`,
  },

  // 1631-1640: Tactile Objects, Transitions & Scroll-Interrupt Effects
  {
    id: 'hss_box_lid_spring_hook',
    number: 1631,
    name: 'Pop-Open Lid Instant Hook',
    descMy: 'ဘူးအဖုံးလေး ဖြတ်ခနဲပွင့်တက်သွားပြီး Product ကို ချက်ချင်းမြင်လိုက်ရသော 0-3s Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Gift Box နှင့် Unboxing Reveal အားကောင်းသော Product အားလုံး',
    bestForLabelEn: 'All Products — Instant Pop-Open Box Opener',
    buildPrompt: () =>
      `Launch an immediate scroll-stopping opening hook where a clean minimalist box lid lifts briskly upward out of frame in crisp slow motion to reveal the exact product from the reference image glowing heroically inside, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_tilted_dutch_lock_hook',
    number: 1632,
    name: 'Dutch-Tilt Level-Snap Hook',
    descMy: 'ကင်မရာစောင်းနေရာကနေ ချက်ချင်းတည့်မတ်သွားပြီး Product ပေါ် Focus ကျသွားသော Dynamic Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Streetwear၊ Gadget၊ အားကစားနှင့် Modern Youth Brand များ',
    bestForLabelEn: 'Streetwear, Tech, Sport & High-Energy Brands',
    buildPrompt: () =>
      `Create an edgy kinetic 2-second opening hook starting at a bold diagonal Dutch tilt before snapping rapidly upright into crisp level alignment directly on the exact product from the reference image, preserving the original product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_sparkle_burst_edge_hook',
    number: 1633,
    name: 'Edge-Glint Star Sparkle Hook',
    descMy: 'Product အစွန်းလေးမှာ ကြယ်ပွင့်လိုအလင်းတစ်ချက် တောက်ခနဲလင်းသွားသော Eye-Catch Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'လက်ဝတ်ရတနာ၊ နာရီ၊ Glow Skincare၊ Lip Gloss နှင့် Metallic Gadget',
    bestForLabelEn: 'Jewelry, Watches, Glow Beauty & Metallic Tech',
    buildPrompt: () =>
      `Open with a captivating 2-second visual hook as a crisp star-filter light glint flares briefly along the upper edge of the exact product from the reference image while the camera glides briskly forward, keeping the original product design, colors, and logos completely intact and unchanged.`,
  },
  {
    id: 'hss_bokeh_pull_sharp_hook',
    number: 1634,
    name: 'Foreground Leaf-Part Hook',
    descMy: 'ရှေ့ကသစ်ရွက်/ပန်းပွင့်လေးတွေ ဘေးကွဲသွားပြီး Product ကို ရှင်းခနဲတွေ့လိုက်ရသော Nature Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Organic Skincare၊ Herbal ဖြည့်စွက်အာဟာရ၊ Tea/Coffee နှင့် Pet Care',
    bestForLabelEn: 'Botanical Beauty, Herbal Wellness, Tea & Natural Goods',
    buildPrompt: () =>
      `Film a lush scroll-stopping opening hook gliding directly through soft foreground green leaves that part smoothly left and right to unveil the exact product from the reference image bathed in warm dappled sunlight, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_dual_hand_clap_appear_hook',
    number: 1635,
    name: 'Clap-Snap Instant Materialize Hook',
    descMy: 'လက်ခုပ်တစ်ချက်တီးလိုက်တာနဲ့ Product ချက်ချင်းပေါ်ထွက်လာသော TikTok Magic Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok Viral Transition နှင့် Creator Ad Product အားလုံး',
    bestForLabelEn: 'All Products — Instant Hand-Clap Materialize Hook',
    buildPrompt: () =>
      `Deliver a punchy 2-second TikTok visual hook where two hands clap sharply at center frame and pull back instantaneously to reveal the exact product from the reference image standing crisp and vibrant on a bright studio surface, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_glass_wipe_clear_hook',
    number: 1636,
    name: 'Steamy Glass One-Wipe Hook',
    descMy: 'ရေငွေ့ရိုက်နေတဲ့ မှန်ပြင်ကို လက်တစ်ချက်သုတ်ဖယ်လိုက်တာနဲ့ Product ထင်းခနဲပေါ်လာသော Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'home', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'မျက်နှာသစ်၊ ရေချိုးခန်းသုံး၊ Skincare၊ သန့်ရှင်းရေးနှင့် အအေး',
    bestForLabelEn: 'Cleansers, Skincare, Bath & Home Freshness Products',
    buildPrompt: () =>
      `Create a deeply satisfying 2-second opening hook where a clean sweep wipes away soft misty condensation across a clear glass pane directly in front of the lens, instantly framing the exact product from the reference image crystal clear behind it while preserving its exact design, colors, and logos unchanged.`,
  },
  {
    id: 'hss_neon_rim_ignition_hook',
    number: 1637,
    name: 'Neon Edge Pulse Ignition Hook',
    descMy: 'နောက်ခံ Neon အလင်းတန်း ဖြတ်ခနဲပွင့်ပြီး Product အနားသတ်လင်းထွက်လာသော Tech Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'general'],
    bestForLabelMy: 'Gaming Gear၊ နားကြပ်၊ Smart Tech၊ Streetwear နှင့် Energy Drink',
    bestForLabelEn: 'Gaming Tech, Audio, Streetwear & High-Voltage Drops',
    buildPrompt: () =>
      `Ignite a high-voltage 2-second opening hook where sleek electric cyan and warm amber rim lights snap instantaneously on behind a dark matte stage, outlining the exact product from the reference image with razor-sharp contrast while keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_pendulum_swing_stop_hook',
    number: 1638,
    name: 'Swing-In Arc Lock Hook',
    descMy: 'ကင်မရာအကွေ့အဝိုက်နဲ့ လွှဲဝင်လာပြီး Product ရှေ့တည့်တည့်ရပ်သွားသော Smooth Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Smooth Cinematic Flow လိုချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Smooth Pendulum-Arc Opener',
    buildPrompt: () =>
      `Shoot a silky scroll-stopping visual hook where the camera swings downward in a crisp pendulum arc and settles smoothly dead-center on the exact product from the reference image in warm studio light, faithfully preserving the original product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_petal_scatter_hook',
    number: 1639,
    name: 'Blossom Gust Scatter Hook',
    descMy: 'ပန်းပွင့်ဖတ်လေးတွေ ဖြတ်ခနဲလွင့်ဖြာသွားပြီး Product ထင်းခနဲပေါ်လာသော Beauty Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Floral ရေမွှေး၊ Skincare၊ Lip Tint၊ ဖက်ရှင်နှင့် Gift Item များ',
    bestForLabelEn: 'Floral Perfumes, Beauty, Fashion & Romantic Gifts',
    buildPrompt: () =>
      `Open with a graceful 2-second visual hook as a soft breeze sweeps delicate pastel flower petals rapidly outward across a sunlit cream surface to uncover the exact product from the reference image sparkling untouched at the center, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_chrome_reflection_glide_hook',
    number: 1640,
    name: 'Liquid Mirror Glide-Up Hook',
    descMy: 'မှန်သားပြင်အရိပ်ပေါ်ကနေ ကင်မရာတက်လာပြီး Product အစစ်ကိုဖမ်းပြသော Sleek Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Smartphone၊ နာရီ၊ ရေမွှေးပုလင်း၊ မျက်မှန်နှင့် Sleek Product များ',
    bestForLabelEn: 'Tech, Watches, Glass Bottles & Sleek Luxury Goods',
    buildPrompt: () =>
      `Create a sleek scroll-stopping opening hook skimming low over a glossy dark mirror floor before tilting crisply upward from the reflection straight onto the exact product from the reference image under sculptural studio lighting, keeping its original design, colors, and logos completely unchanged.`,
  },

  // 1641-1650: High-Retention Scroll-Stoppers & Master Hook Finale
  {
    id: 'hss_corner_slide_ambush_hook',
    number: 1641,
    name: 'Frame-Edge Pop-In Hook',
    descMy: 'ဖန်သားပြင်အစွန်းကနေ Product ဖြတ်ခနဲခုန်ဝင်လာပြီး မျက်စိဖမ်းစားသော Playful Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Playful TikTok Shop နှင့် Gen-Z Product အားလုံး',
    bestForLabelEn: 'All Products — Playful Frame-Edge Pop-In Hook',
    buildPrompt: () =>
      `Launch a lively scroll-stopping opening hook where a hand briskly slides the exact product from the reference image into center view from the lower corner with crisp upbeat energy and instant sharp autofocus, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_smoke_puff_clear_hook',
    number: 1642,
    name: 'Instant Mist Puff Clear Hook',
    descMy: 'မြူငွေ့တစ်ချက်လွင့်ပျောက်သွားတာနဲ့ Product ပြတ်သားစွာပေါ်လာသော Dramatic Visual Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'ရေမွှေး၊ Aroma Diffuser၊ ကော်ဖီ/လက်ဖက်ရည်နှင့် Dark-Tone Tech',
    bestForLabelEn: 'Perfume, Aroma, Coffee & Sleek Dark-Tone Products',
    buildPrompt: () =>
      `Deliver a dramatic 2-second opening hook where a swift backlit wisp of silky white vapor parts rapidly across center frame to unveil the exact product from the reference image standing razor-sharp under moody studio key light, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_diagonal_wipe_zoom_hook',
    number: 1643,
    name: 'Diagonal Light-Sweep Zoom Hook',
    descMy: 'ထောင့်ဖြတ်အလင်းတန်း ဖြတ်ပြေးပြီး Product ဆီ Zoom ဆွဲဝင်သွားသော Commercial Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Brand Commercial နှင့် High-Impact Promo Product အားလုံး',
    bestForLabelEn: 'All Products — Diagonal Light-Sweep Opener',
    buildPrompt: () =>
      `Produce a crisp commercial opening hook where a bright diagonal bar of warm light sweeps rapidly across the exact product from the reference image while the camera performs a swift tight zoom-in, preserving the exact product design, shape, colors, and logos completely intact and unchanged.`,
  },
  {
    id: 'hss_pedestal_pop_up_hook',
    number: 1644,
    name: 'Stage Floor Pop-Up Hook',
    descMy: 'စင်ကြမ်းပြင်အောက်ကနေ Product ချက်ချင်းမြင့်တက်ပေါ်လာသော Hero Launch Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'New Arrival နှင့် Best-Seller Launch Product အားလုံး',
    bestForLabelEn: 'All Products — Rapid Stage Pop-Up Opener',
    buildPrompt: () =>
      `Create a punchy 2-second launch hook where a sleek recessed pedestal rises swiftly from a clean matte stage floor, popping the exact product from the reference image directly into crisp overhead spotlighting while keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_camera_tilt_up_hero_hook',
    number: 1645,
    name: 'Low-Angle Power Tilt-Up Hook',
    descMy: 'အောက်ခြေကနေ အပေါ်သို့ မြန်မြန်လှန်တင်ပြီး Product ကို ခမ်းနားစွာပြသော Power Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Premium Presence နှင့် Iconic Look လိုချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Heroic Low-Angle Tilt-Up Hook',
    buildPrompt: () =>
      `Open with a commanding scroll-stopping visual hook sweeping rapidly upward from a low tabletop angle to frame the exact product from the reference image towering heroically against glowing backlit studio haze, preserving its original design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_spotlight_beam_sweep_hook',
    number: 1646,
    name: 'Searchlight Lock-On Hook',
    descMy: 'မီးမောင်းတန်းလေး လိုက်ရှာပြီး Product ပေါ် တိခနဲလင်းရပ်သွားသော Suspense Visual Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hero Spotlight နှင့် Viral Discovery Product အားလုံး',
    bestForLabelEn: 'All Products — Searchlight Lock-On Opener',
    buildPrompt: () =>
      `Stage an engaging 2-second opening hook where a crisp studio spotlight cone sweeps swiftly across a dim stage and snaps dead-center onto the exact product from the reference image, igniting bright sparkling clarity while keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_liquid_wave_cut_hook',
    number: 1647,
    name: 'Crystal Splash Wipe-In Hook',
    descMy: 'ရေလှိုင်းကြည်ကြည်လေး ဖြတ်သွားပြီး Product ပေါ်ထွက်လာသော Refreshing Visual Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'Aqua Skincare၊ သောက်စရာ၊ Haircare နှင့် Summer Product များ',
    bestForLabelEn: 'Aqua Beauty, Refreshing Drinks, Haircare & Summer Drops',
    buildPrompt: () =>
      `Deliver a vibrant scroll-stopping visual hook where a ribbon of crystal-clear sunlit water arcs swiftly across foreground frame like a natural wipe transition to unveil the exact product from the reference image pristine and dry behind it, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_tactile_click_snap_hook',
    number: 1648,
    name: 'Crisp Snap-Set Tabletop Hook',
    descMy: 'စားပွဲပေါ် Product ကို တိခနဲချလိုက်တာနဲ့ ကင်မရာနည်းနည်းတုန်ပြီး Focus ဝင်သွားသော ASMR Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Real UGC နှင့် Satisfying ASMR Vibe ကြိုက်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Crisp Tabletop Set-Down Hook',
    buildPrompt: () =>
      `Capture a crisp tactile opening hook where a clean hand sets the exact product from the reference image firmly onto a sunlit marble surface with a subtle rhythmic micro-impact that snaps viewer attention straight onto its label while preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_speed_ramp_impact_hook',
    number: 1649,
    name: 'Ultra-Fast-to-Slow Ramp Hook',
    descMy: 'အမြန်ဆုံး Speed ကနေ ချက်ချင်း Ultra Slow-Motion ပြောင်းသွားသော Viral Speed-Ramp Hook',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'High-Retention TikTok & Reels Hero Product အားလုံး',
    bestForLabelEn: 'All Products — Viral Speed-Ramp Visual Hook',
    buildPrompt: () =>
      `Create an adrenaline-charged 2-second opening hook rushing rapidly toward the exact product from the reference image before braking dramatically into ultra-smooth slow motion as warm studio light sweeps across its silhouette, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hss_master_scroll_stop_1650_hook',
    number: 1650,
    name: 'Ultimate 0-2s Scroll-Stopper #1650 Hook',
    descMy: 'ပထမ ၂ စက္ကန့်အတွင်း မျက်စိမလွှဲနိုင်အောင် ဖမ်းစားမည့် Master Visual Hook #1650',
    styleCategory: 'hook_scroll_stop_visual',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Scroll-Stop Rate အမြင့်ဆုံးလိုချင်သော TikTok Shop Product အားလုံး',
    bestForLabelEn: 'All Products — Master 0-2s Scroll-Stopper Hook',
    buildPrompt: ({ atmosphereCue }) =>
      `Craft the ultimate scroll-stopping 2-second visual hook combining a snappy kinetic push-in, a crisp burst of sculpted rim light, and razor-sharp macro clarity on the exact product from the reference image inside a ${atmosphereCue}, preserving its original design, shape, colors, and logos completely unchanged.`,
  },
];
