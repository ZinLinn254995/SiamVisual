import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type PsychologyEffectCategoryId =
  | 'psych_zeigarnik_loop'
  | 'psych_pattern_interrupt'
  | 'psych_dopamine_reward'
  | 'psych_motion_parallax'
  | 'psych_sensory_resonance'
  | 'psych_micro_story';

export type PsychologyEffectStyleId =
  // 1. Zeigarnik Effect — Open Loop (10)
  | 'zeig_shadow_to_window_emerge'
  | 'zeig_half_open_parcel_pause'
  | 'zeig_slow_pouch_unzip_peek'
  | 'zeig_protective_film_half_peel'
  | 'zeig_back_to_front_slow_turn'
  | 'zeig_drawer_slow_slide_reveal'
  | 'zeig_tissue_wrap_unfold_tease'
  | 'zeig_tote_bag_slow_pullout'
  | 'zeig_lid_gradual_lift_desk'
  | 'zeig_curtain_light_slow_reveal'
  // 2. Pattern Interrupt Effect (10)
  | 'pint_blur_to_tap_focus_snap'
  | 'pint_hand_cover_lens_pullaway'
  | 'pint_quiet_room_nail_tap_start'
  | 'pint_sudden_handheld_lean_in'
  | 'pint_shadow_step_into_sunlight'
  | 'pint_clutter_arm_sweep_clear'
  | 'pint_abrupt_parcel_tape_rip'
  | 'pint_phone_setdown_tilt_up'
  | 'pint_mirror_peek_quick_turn'
  | 'pint_silent_cap_pop_opener'
  // 3. Dopamine Hit / Reward Anticipation (10)
  | 'dopa_hand_back_smooth_payoff'
  | 'dopa_messy_to_tidy_desk_finish'
  | 'dopa_final_click_lock_closeup'
  | 'dopa_clean_wipe_result_reveal'
  | 'dopa_sunlit_texture_after_check'
  | 'dopa_neat_bag_fit_zip_close'
  | 'dopa_fabric_smooth_drape_payoff'
  | 'dopa_unbox_hero_hold_payoff'
  | 'dopa_routine_last_step_setdown'
  | 'dopa_before_after_side_hold'
  // 4. Motion Parallax / Depth Effect (10)
  | 'para_slow_pullback_past_mug'
  | 'para_sideways_glide_curtain_edge'
  | 'para_shelf_edge_peek_to_desk'
  | 'para_tabletop_slide_book_stack'
  | 'para_step_back_cozy_room_depth'
  | 'para_plant_leaf_foreground_pass'
  | 'para_bedside_lamp_arc_depth'
  | 'para_doorway_frame_vanity_walk'
  | 'para_kitchen_counter_forward_step'
  | 'para_cafe_glass_foreground_drift'
  // 5. Aesthetic / Sensory Resonance (10)
  | 'sens_morning_curtain_linen_calm'
  | 'sens_quiet_wood_setdown_asmr'
  | 'sens_golden_window_slow_rotate'
  | 'sens_rainy_window_cozy_closeup'
  | 'sens_slow_finger_texture_glide'
  | 'sens_clean_counter_still_hold'
  | 'sens_warm_lamp_evening_unwind'
  | 'sens_soft_breeze_neutral_corner'
  | 'sens_crisp_paper_unfold_quiet'
  | 'sens_minimal_vanity_daylight_rest'
  // 6. Micro-Story / Cause-and-Effect (10)
  | 'msto_sunlight_tilt_texture_show'
  | 'msto_window_breeze_fabric_flutter'
  | 'msto_switch_click_instant_action'
  | 'msto_water_bead_surface_wipe'
  | 'msto_compact_fold_pocket_fit'
  | 'msto_drop_dispense_skin_glide'
  | 'msto_messy_cable_instant_tidy'
  | 'msto_place_down_room_upgrade'
  | 'msto_lid_open_scent_steam_moment'
  | 'msto_zip_slide_smooth_capacity';

export interface PsychologyEffectPromptStyle {
  id: PsychologyEffectStyleId;
  name: string;
  descMy: string;
  styleCategory: PsychologyEffectCategoryId;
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

export const PSYCHOLOGY_EFFECT_PROMPT_STYLES: PsychologyEffectPromptStyle[] = [
  // ============================================================================
  // 1. ZEIGARNIK EFFECT — OPEN LOOP (10 Styles)
  // ============================================================================
  {
    id: 'zeig_shadow_to_window_emerge',
    name: 'Shadow-to-Daylight Slow Emerge',
    descMy: 'အရိပ်ထဲကနေ ပြတင်းပေါက်နေရောင်ခြည်ထဲကို ဖြည်းဖြည်းချင်း ဆွဲထုတ်ပြတဲ့ Open Loop',
    styleCategory: 'psych_zeigarnik_loop',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ပထမ ၃ စက္ကန့်မှာ သိချင်စိတ်ဆွဲထားချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products Needing a Suspenseful Natural Open-Loop Reveal',
    buildPrompt: ({ atmosphereCue }) =>
      `A handheld smartphone video filmed by a real person starting with the exact product in the reference image partly hidden in soft indoor shadow, then slowly moving it by hand into bright natural window daylight in a ${atmosphereCue} so viewers stay to see the full reveal, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'zeig_half_open_parcel_pause',
    name: 'Half-Open Parcel Box Suspense',
    descMy: 'ပါဆယ်ဘူးကို တစ်ဝက်ဖွင့်ပြီး အထဲကပစ္စည်းကို ဖြည်းဖြည်းချင်း ဆွဲထုတ်ပြတဲ့ Open Loop',
    styleCategory: 'psych_zeigarnik_loop',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Unboxing စိတ်ဝင်စားမှု ဖန်တီးလိုသော TikTok Shop Product အားလုံး',
    bestForLabelEn: 'All TikTok Shop Products for Suspenseful Real Home Unboxing',
    buildPrompt: () =>
      `Filmed casually on a propped smartphone at a home table in natural room daylight, real human hands lift a cardboard delivery box lid halfway, pause briefly as only a corner shows, then slowly pull out the exact product from the reference image into full view while preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'zeig_slow_pouch_unzip_peek',
    name: 'Slow Pouch Unzip Peek Loop',
    descMy: 'အိတ်ဇစ်ကို ဖြည်းဖြည်းချင်း ဆွဲဖွင့်ရင်း အထဲကပစ္စည်း တဖြည်းဖြည်းပေါ်လာတဲ့ Open Loop',
    styleCategory: 'psych_zeigarnik_loop',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'general'],
    bestForLabelMy: 'အလှကုန်၊ Gadget၊ ရေမွှေးနဲ့ နေ့စဉ်အိတ်ထဲထည့်သယ်ပစ္စည်းများ',
    bestForLabelEn: 'Skincare, Gadgets, Perfume & Everyday Carry Pouch Items',
    buildPrompt: () =>
      `A natural handheld phone clip in soft bedroom window light where a real person slowly unzips an everyday canvas pouch with one hand while holding the phone, keeping an open loop until the exact product from the reference image gradually slides out onto a wooden desk, preserving its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'zeig_protective_film_half_peel',
    name: 'Halfway Protective Peel Tension',
    descMy: 'အကာအကွယ်ပလတ်စတစ်ကို တစ်ဝက်ခွာပြီး အဆုံးထိ ဖြည်းဖြည်းခွာပြတဲ့ Open Loop',
    styleCategory: 'psych_zeigarnik_loop',
    bestForCategories: ['gadget', 'beauty', 'home', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Gadget၊ မှန်သား/ဘူးသစ် Skincare၊ နာရီနဲ့ အိမ်သုံးပစ္စည်းသစ်များ',
    bestForLabelEn: 'New Gadgets, Boxed Skincare, Watches & Glossy Home Items',
    buildPrompt: () =>
      `Recorded up close on a real person's smartphone near a sunlit study desk, real fingers slowly peel a clear protective wrap halfway off the exact product in the reference image, pausing briefly before smoothly finishing the peel in natural daylight while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'zeig_back_to_front_slow_turn',
    name: 'Back-to-Front Slow Reveal Turn',
    descMy: 'ပစ္စည်းနောက်ကျောဘက်ကနေ အရှေ့ဘက်ကို ဖြည်းဖြည်းချင်း လှည့်ပြတဲ့ Open Loop',
    styleCategory: 'psych_zeigarnik_loop',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရှေ့ဒီဇိုင်း/တံဆိပ်ကို အဆုံးမှပေါ်စေချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products With Recognizable Front Packaging or Details',
    buildPrompt: ({ atmosphereCue }) =>
      `Filmed casually on a handheld smartphone in natural window light, a real person holds the exact product from the reference image facing away for a moment before slowly rotating it around between their fingers to reveal the full front in a ${atmosphereCue}, preserving every original detail, logo, color, and packaging completely unchanged.`,
  },
  {
    id: 'zeig_drawer_slow_slide_reveal',
    name: 'Slow Home Drawer Slide Open',
    descMy: 'အံဆွဲကို ဖြည်းဖြည်းချင်း ဆွဲဖွင့်ရင်း အထဲကပစ္စည်း ပေါ်လာတဲ့ Open Loop',
    styleCategory: 'psych_zeigarnik_loop',
    bestForCategories: ['home', 'beauty', 'gadget', 'wellness', 'fashion'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'electronics_gadget', 'wellness_supplement', 'general'],
    bestForLabelMy: 'အိမ်သုံး၊ Skincare၊ Desk Gadget နဲ့ အံဆွဲထဲသိမ်းပစ္စည်းများ',
    bestForLabelEn: 'Home Organizers, Skincare, Desk Gadgets & Daily Essentials',
    buildPrompt: () =>
      `A first-person handheld smartphone clip in everyday indoor daylight where a real hand slowly pulls open a tidy wooden bedroom or desk drawer, gradually unveiling the exact product in the reference image resting neatly inside before picking it up naturally, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'zeig_tissue_wrap_unfold_tease',
    name: 'Tissue Paper Layer Unfold Tease',
    descMy: 'တစ်ရှူးစက္ကူအလွှာတွေကို တစ်လွှာချင်း ဖြည်းဖြည်းဖွင့်ပြတဲ့ Open Loop',
    styleCategory: 'psych_zeigarnik_loop',
    bestForCategories: ['fashion', 'beauty', 'home'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'home_kitchen'],
    bestForLabelMy: 'အဝတ်အထည်၊ အိတ်၊ ရေမွှေး၊ လက်ဝတ်ရတနာနဲ့ လက်ဆောင်ပစ္စည်းများ',
    bestForLabelEn: 'Apparel, Bags, Perfume, Jewelry & Wrapped Gift Purchases',
    buildPrompt: () =>
      `Shot on a propped smartphone overlooking a cozy sunlit bed or wooden table, real human hands unhurriedly fold back layers of soft tissue paper one flap at a time, building anticipation until the exact product from the reference image is fully revealed in natural room daylight with its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'zeig_tote_bag_slow_pullout',
    name: 'Everyday Tote Bag Slow Pull-Out',
    descMy: 'လွယ်အိတ်ထဲ လက်နှိုက်ပြီး ပစ္စည်းကို ဖြည်းဖြည်းချင်း ဆွဲထုတ်ပြတဲ့ Open Loop',
    styleCategory: 'psych_zeigarnik_loop',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'beverage_food', 'general'],
    bestForLabelMy: 'အိတ်ထဲအမြဲဆောင်ထားတဲ့ Skincare၊ Lip၊ Gadget နဲ့ အသုံးအဆောင်များ',
    bestForLabelEn: 'Everyday Bag Essentials, Lip Care, Mini Gadgets & Accessories',
    buildPrompt: () =>
      `A casual handheld smartphone video filmed by a real person at a sunlit cafe table or bedroom corner, reaching slowly into an everyday tote bag and gradually lifting out the exact product from the reference image while keeping viewers curious until the full item appears, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'zeig_lid_gradual_lift_desk',
    name: 'Gradual Box Lid Lift on Desk',
    descMy: 'ဘူးအဖုံးကို ဖြည်းဖြည်းချင်း မြှောက်ဖွင့်ပြီး အထဲကပစ္စည်းပြတဲ့ Open Loop',
    styleCategory: 'psych_zeigarnik_loop',
    bestForCategories: ['gadget', 'beauty', 'fashion', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'skincare_beauty', 'general'],
    bestForLabelMy: 'ဘူးအဖုံးပါတဲ့ Gadget၊ ရေမွှေး၊ Skincare နဲ့ ဖိနပ်/အသုံးအဆောင်များ',
    bestForLabelEn: 'Boxed Tech Gadgets, Fragrance, Skincare & Footwear',
    buildPrompt: () =>
      `A real person records on a handheld phone over an everyday wooden study desk in natural morning daylight, gripping a box lid with both hands and lifting it very slowly millimeter by millimeter until the exact product in the reference image sits cleanly revealed inside, preserving its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'zeig_curtain_light_slow_reveal',
    name: 'Morning Curtain Pull Daylight Reveal',
    descMy: 'ပြတင်းပေါက်လိုက်ကာကို ဖြည်းဖြည်းဖွင့်လိုက်မှ ပစ္စည်းတစ်ခုလုံး လင်းထွက်လာတဲ့ Open Loop',
    styleCategory: 'psych_zeigarnik_loop',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'မနက်ခင်း Routine နဲ့ သဘာဝနေရောင်ခြည်အောက် ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Morning Routine, Skincare, Home & Lifestyle Products',
    buildPrompt: () =>
      `Filmed casually on a smartphone propped on a bedroom table, a real person reaches to draw back a sheer white window curtain so natural morning daylight gradually washes across the exact product in the reference image sitting on the wooden surface, holding viewer suspense until the full details appear with the original design, logo, colors, and packaging completely unchanged.`,
  },

  // ============================================================================
  // 2. PATTERN INTERRUPT EFFECT (10 Styles)
  // ============================================================================
  {
    id: 'pint_blur_to_tap_focus_snap',
    name: 'Out-of-Focus Tap-to-Sharp Snap',
    descMy: 'အစမှာ ဝါးနေရာကနေ ဖုန်း Focus ချက်ချင်းပြတ်သားသွားတဲ့ Pattern Interrupt',
    styleCategory: 'psych_pattern_interrupt',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ပထမ ၁ စက္ကန့်အတွင်း Scroll ချက်ချင်းရပ်စေလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products Needing an Instant Natural Focus-Snap Scroll Stop',
    buildPrompt: ({ atmosphereCue }) =>
      `A raw handheld smartphone clip starting briefly out of focus in a ${atmosphereCue} before the phone camera naturally snaps razor-sharp onto the exact product in the reference image held in a real person's hand under everyday window daylight, breaking viewer scroll rhythm while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'pint_hand_cover_lens_pullaway',
    name: 'Hand Over Phone Lens Pull-Away',
    descMy: 'လက်ဝါးနဲ့ ဖုန်းကင်မရာအုပ်ထားရာကနေ ရုတ်တရက်ဖယ်ပြလိုက်တဲ့ Pattern Interrupt',
    styleCategory: 'psych_pattern_interrupt',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ရိုးရှင်းပြီး ထိရောက်တဲ့ ဖုန်းရိုက် Transition Hook လိုသော Product အားလုံး',
    bestForLabelEn: 'All Products for Instant Real-Person Smartphone Hook Transitions',
    buildPrompt: () =>
      `Filmed on a handheld smartphone in everyday indoor daylight, a real person's palm briefly covers the phone lens then pulls back swiftly to reveal the exact product from the reference image resting on a lived-in home table or held in the other hand, creating a natural pattern interrupt while keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'pint_quiet_room_nail_tap_start',
    name: 'Quiet Room Crisp Nail Tap Interrupt',
    descMy: 'အသံတိတ်နေရာကနေ ဖုန်းမိုက်ခ်နား လက်သည်းနဲ့ နှစ်ချက်ခေါက်ပြတဲ့ Pattern Interrupt',
    styleCategory: 'psych_pattern_interrupt',
    bestForCategories: ['beauty', 'gadget', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'home_kitchen', 'general'],
    bestForLabelMy: 'Skincare ဘူး၊ Gadget၊ ရေမွှေးနဲ့ ASMR အသံကောင်းသော Product များ',
    bestForLabelEn: 'Skincare Bottles, Tech Cases, Fragrance & Tactile Packaging',
    buildPrompt: () =>
      `Recorded close to a smartphone microphone in a quiet naturally lit room, a real person unexpectedly taps their fingertips twice with crisp ASMR clarity onto the exact product in the reference image held near a sunlit window before turning it naturally toward the phone lens, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'pint_sudden_handheld_lean_in',
    name: 'Still Frame to Quick Phone Lean-In',
    descMy: 'ငြိမ်နေတဲ့မြင်ကွင်းကနေ ဖုန်းကို ချက်ချင်းအနီးကပ်တိုးရိုက်တဲ့ Pattern Interrupt',
    styleCategory: 'psych_pattern_interrupt',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အသေးစိတ် Texture သို့မဟုတ် Feature ကို ချက်ချင်းပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products Highlighting Immediate Close-Up Proof',
    buildPrompt: ({ atmosphereCue }) =>
      `A real-person handheld smartphone clip that opens on a brief calm tabletop view in a ${atmosphereCue}, then briskly leans the phone camera forward into an intimate natural close-up of the exact product in the reference image under window daylight, breaking feed monotony while preserving its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'pint_shadow_step_into_sunlight',
    name: 'Dim Corner to Bright Window Flip',
    descMy: 'အလင်းဖျော့တဲ့နေရာကနေ ပြတင်းပေါက်နေရောင်ထဲ ရုတ်တရက်လှည့်ပြတဲ့ Pattern Interrupt',
    styleCategory: 'psych_pattern_interrupt',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'general'],
    bestForLabelMy: 'အရောင်အမှန်နဲ့ တောက်ပမှုကို သဘာဝနေရောင်အောက်ပြချင်သော Product များ',
    bestForLabelEn: 'Beauty, Fashion, Jewelry & True-Color Daylight Showcases',
    buildPrompt: () =>
      `Shot casually on a handheld phone by a real person starting in a dim hallway shadow holding the exact product from the reference image, then briskly stepping beside a bright sunlit bedroom window so natural daylight suddenly illuminates every true color and surface texture while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'pint_clutter_arm_sweep_clear',
    name: 'Cluttered Desk Quick Sweep Reveal',
    descMy: 'ရှုပ်ပွနေတဲ့စားပွဲပေါ်ကပစ္စည်းတွေကို လက်နဲ့ဖယ်ရှင်းပြီး Product ပြတဲ့ Pattern Interrupt',
    styleCategory: 'psych_pattern_interrupt',
    bestForCategories: ['home', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'ပြဿနာဖြေရှင်းပေးတဲ့ Home၊ Desk Gadget နဲ့ Daily Routine Product များ',
    bestForLabelEn: 'Home Organizers, Desk Tech, Skincare & Problem-Solving Essentials',
    buildPrompt: () =>
      `Filmed on a propped smartphone over a cluttered everyday study desk in natural room light, a real person's arm swiftly clears aside loose notebooks and small clutter to place the exact product from the reference image squarely in the clean center space, creating an eye-catching pattern interrupt while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'pint_abrupt_parcel_tape_rip',
    name: 'Crisp Parcel Tape Rip Opener',
    descMy: 'တိတ်ဆိတ်နေချိန် ပါဆယ်တိပ်ကို ဗြစ်ခနဲဆွဲခွာပြီး စဖွင့်တဲ့ Pattern Interrupt',
    styleCategory: 'psych_pattern_interrupt',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok Shop ပါဆယ်အသစ် Unboxing Hook ဖွင့်ချင်သော Product အားလုံး',
    bestForLabelEn: 'All New-Arrival TikTok Shop Parcel Unboxing Hooks',
    buildPrompt: () =>
      `A natural propped-smartphone clip at a sunlit home table opening abruptly with the crisp real phone-mic sound of human hands ripping packing tape off a cardboard box and lifting out the exact product from the reference image into daylight, keeping authentic unpolished movement while preserving the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'pint_phone_setdown_tilt_up',
    name: 'Phone Pick-Up & Tilt-Up Catch',
    descMy: 'ဖုန်းကို စားပွဲကနေ ချက်ချင်းကောက်ကိုင်ပြီး Product ဘက်လှည့်ပြတဲ့ Pattern Interrupt',
    styleCategory: 'psych_pattern_interrupt',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'သဘာဝအကျဆုံး ကိုယ်တိုင်ဖုန်းကောက်ရိုက် Vlog စတိုင် Product အားလုံး',
    bestForLabelEn: 'All Products Suited for Candid Unscripted Phone-Vlog Hooks',
    buildPrompt: ({ atmosphereCue }) =>
      `A candid first-person smartphone clip starting as a real person picks up their phone from a wooden surface and briskly tilts it up toward the exact product in the reference image resting naturally in a ${atmosphereCue} under everyday daylight, stopping the scroll with real unscripted motion while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'pint_mirror_peek_quick_turn',
    name: 'Bedroom Mirror Quick Turn Check',
    descMy: 'အခန်းမှန်ရှေ့ ဘေးတိုက်ရပ်နေရာကနေ ရုတ်တရက်လှည့်ပြတဲ့ Pattern Interrupt',
    styleCategory: 'psych_pattern_interrupt',
    bestForCategories: ['fashion', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry'],
    bestForLabelMy: 'အဝတ်အထည်၊ အိတ်၊ ဖက်ရှင်နဲ့ မှန်ရှေ့ပြလို့ကောင်းသော Beauty Product များ',
    bestForLabelEn: 'Fashion Accessories, Bags, Beauty & Bedroom Mirror UGC',
    buildPrompt: () =>
      `Filmed casually on a handheld smartphone facing an everyday bedroom mirror in soft natural window light, a real person framed strictly below the chin briskly turns toward the mirror to hold up the exact product from the reference image into clear view, breaking scroll inertia naturally while keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'pint_silent_cap_pop_opener',
    name: 'Crisp Cap Pop / Zip Snap Opener',
    descMy: 'အသံတိတ်နေရာကနေ အဖုံးဖွင့်သံ/ဇစ်ဆွဲသံ ဂျောက်ခနဲနဲ့ စဖွင့်တဲ့ Pattern Interrupt',
    styleCategory: 'psych_pattern_interrupt',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'အဖုံးဖွင့်/ဇစ်ဆွဲ/ခလုတ်နှိပ် အသံကြည်လင်သော Skincare၊ Gadget နဲ့ အိတ်များ',
    bestForLabelEn: 'Snap-Cap Skincare, Earbud Cases, Bags & Click-Open Products',
    buildPrompt: () =>
      `Recorded closely on a smartphone in bright everyday window daylight, real human hands bring the exact product from the reference image right near the phone microphone and open its cap, latch, or zipper with one crisp natural click from silence, grabbing instant attention while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // ============================================================================
  // 3. DOPAMINE HIT / REWARD ANTICIPATION (10 Styles)
  // ============================================================================
  {
    id: 'dopa_hand_back_smooth_payoff',
    name: 'Back-of-Hand Smooth Texture Payoff',
    descMy: 'လက်ခုံပေါ် စမ်းသပ်ပြပြီး ချောမွေ့ညက်ညောတဲ့ ရလဒ်ကို နေရောင်အောက်ပြတဲ့ Dopamine Payoff',
    styleCategory: 'psych_dopamine_reward',
    bestForCategories: ['beauty', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry'],
    bestForLabelMy: 'Cushion၊ Serum၊ Lotion၊ Sunscreen နဲ့ Body Skincare များ',
    bestForLabelEn: 'Cushions, Serums, Lotions, Sunscreens & Body Skincare',
    buildPrompt: () =>
      `A natural handheld smartphone close-up near a sunlit bedroom window where a real person holds the exact product from the reference image in one hand and gently smooths a small realistic test on the back of their other hand, building anticipation toward the soft natural daylight skin finish while keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'dopa_messy_to_tidy_desk_finish',
    name: 'Clutter-to-Tidy Desk Reward Shot',
    descMy: 'ရှုပ်ပွနေတဲ့စားပွဲကို စနစ်တကျရှင်းပြီး Product နဲ့ သပ်ရပ်သွားတဲ့ ရလဒ်ပြ Dopamine Payoff',
    styleCategory: 'psych_dopamine_reward',
    bestForCategories: ['home', 'gadget', 'wellness'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'wellness_supplement', 'general'],
    bestForLabelMy: 'Desk Organizer၊ Gadget၊ အိမ်သုံးစင်နဲ့ စားပွဲသပ်ရပ်စေသော Product များ',
    bestForLabelEn: 'Desk Organizers, Gadgets, Storage Racks & Tidy Home Essentials',
    buildPrompt: () =>
      `Filmed casually on a smartphone at a lived-in home desk in natural morning daylight, real human hands neatly arrange the last everyday item around the exact product from the reference image and step back slightly to show the deeply satisfying tidy corner payoff, preserving the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'dopa_final_click_lock_closeup',
    name: 'Satisfying Final Click-Fit Close-Up',
    descMy: 'အံဝင်ခွင်ကျ ဂျောက်ခနဲ တပ်ဆင်/ပိတ်လိုက်တဲ့ ကျေနပ်ဖွယ် ရလဒ်ပြ Dopamine Payoff',
    styleCategory: 'psych_dopamine_reward',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Magnetic Case၊ Earbuds၊ ဘူးခွက်၊ အိတ်ဇစ်နဲ့ အိမ်သုံး Gadget များ',
    bestForLabelEn: 'Magnetic Gadgets, Earbuds, Containers, Bags & Snap-Fit Items',
    buildPrompt: () =>
      `Shot closely on a handheld phone in natural room light, real fingers align and close or snap the exact product in the reference image neatly into place with a crisp tactile click, pausing briefly on the clean finished alignment for a gratifying reward payoff while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'dopa_clean_wipe_result_reveal',
    name: 'One-Swipe Clean Surface Payoff',
    descMy: 'တစ်ချက်တည်းသုတ်ရှင်းပြီး သန့်ရှင်းပြောင်လက်သွားတဲ့ ရလဒ်ကို ဖုန်းနဲ့ရိုက်ပြတဲ့ Dopamine Payoff',
    styleCategory: 'psych_dopamine_reward',
    bestForCategories: ['home', 'beauty', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'pet_care'],
    bestForLabelMy: 'အိမ်သန့်ရှင်းရေး၊ မီးဖိုချောင်သုံး၊ Makeup Remover နဲ့ Pet Care ပစ္စည်းများ',
    bestForLabelEn: 'Home Cleaners, Kitchen Tools, Cleansers & Pet Grooming',
    buildPrompt: () =>
      `A real-person propped smartphone clip at a sunlit kitchen or bathroom counter showing real hands finishing a quick tidy wipe beside the exact product from the reference image, lifting the cloth to reveal a spotless clean everyday surface as the rewarding final beat while keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'dopa_sunlit_texture_after_check',
    name: 'True-Daylight Finish Turn Check',
    descMy: 'ပြတင်းပေါက်နေရောင်အောက်မှာ Product ရဲ့ ကျစ်လျစ်သပ်ရပ်တဲ့ ရလဒ်ကို နှစ်ဖက်လှည့်ပြခြင်း',
    styleCategory: 'psych_dopamine_reward',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အသေးစိတ်အရည်အသွေးနဲ့ Finish ရလဒ်ကို သက်သေပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products Delivering a Clean Daylight Quality Payoff',
    buildPrompt: ({ atmosphereCue }) =>
      `Filmed handheld on a smartphone right beside a bright home window in a ${atmosphereCue}, real hands slowly angle the exact product in the reference image toward natural sunlight so viewers receive the awaited crisp close-up of its real finish and craftsmanship, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'dopa_neat_bag_fit_zip_close',
    name: 'Everything-Fits-Inside Zip Payoff',
    descMy: 'ပစ္စည်းအစုံ ထည့်ပြီး ဇစ်ချောချောမွေ့မွေ့ ပိတ်ပြလိုက်တဲ့ ကျေနပ်ဖွယ် Dopamine Payoff',
    styleCategory: 'psych_dopamine_reward',
    bestForCategories: ['fashion', 'home', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen', 'electronics_gadget', 'general'],
    bestForLabelMy: 'အိတ်များ၊ Travel Organizer၊ Pouch နဲ့ သယ်ဆောင်ရလွယ် Gadget များ',
    bestForLabelEn: 'Bags, Travel Pouches, Organizers & Portable Daily Carry Items',
    buildPrompt: () =>
      `Recorded on a propped smartphone over a bedroom table in soft everyday daylight, real human hands tuck daily essentials neatly alongside or inside the exact product from the reference image and zip it smoothly shut with effortless satisfaction, preserving the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'dopa_fabric_smooth_drape_payoff',
    name: 'Smooth Fabric & Stitch Finish Check',
    descMy: 'အထည်သား ကျစ်လျစ်ချောမွေ့မှုနဲ့ ချုပ်ရိုးရလဒ်ကို လက်နဲ့သပ်ပြတဲ့ Dopamine Payoff',
    styleCategory: 'psych_dopamine_reward',
    bestForCategories: ['fashion', 'home'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'အဝတ်အထည်၊ အိပ်ရာခင်း၊ ခေါင်းအုံးစွပ်နဲ့ အထည်အသုံးအဆောင်များ',
    bestForLabelEn: 'Clothing, Bedsheets, Towels & Everyday Textile Goods',
    buildPrompt: () =>
      `A handheld smartphone close-up in bright bedroom window daylight where a real person smoothly runs their palm down the surface of the exact product in the reference image resting on a bed or wooden chair, delivering a gratifying tactile payoff showing crisp weave and neat fall while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'dopa_unbox_hero_hold_payoff',
    name: 'Parcel-to-Palm Reward Lift',
    descMy: 'ပါဆယ်ထုပ်ဖောက်ပြီး ပစ္စည်းအပြည့်အစုံကို လက်ဖဝါးပေါ် တင်ပြလိုက်တဲ့ Dopamine Payoff',
    styleCategory: 'psych_dopamine_reward',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Unboxing အဆုံးသတ်မှာ ကျေနပ်မှုအပြည့်ပေးချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products Ending an Unboxing With a Real-Life Reveal Payoff',
    buildPrompt: () =>
      `Filmed casually on a smartphone in warm natural room daylight with opened cardboard flaps visible below, real human hands lift the exact product from the reference image cleanly into center frame and hold it steady for a clear satisfying reveal, keeping real skin texture and preserving the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'dopa_routine_last_step_setdown',
    name: 'Daily Routine Complete Set-Down',
    descMy: 'နေ့စဉ် Routine ပြီးဆုံးသွားတဲ့ ကျေနပ်မှုနဲ့ ပစ္စည်းကို နေရာတကျပြန်တင်ပြတဲ့ Dopamine Payoff',
    styleCategory: 'psych_dopamine_reward',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'beverage_food', 'general'],
    bestForLabelMy: 'မနက်/ည Routine သုံး Skincare၊ ဖြည့်စွက်အာဟာရ၊ ကော်ဖီနဲ့ အိမ်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Skincare, Supplements, Beverages & Everyday Morning/Night Routines',
    buildPrompt: () =>
      `A first-person smartphone clip in gentle morning window light where a real person finishes using and neatly sets the exact product from the reference image back onto a clean bathroom vanity or kitchen counter, leaving a calm rewarding feeling of a completed routine while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'dopa_before_after_side_hold',
    name: 'Real-Life Upgrade Result Hold',
    descMy: 'အဟောင်း/ရှုပ်ပွနေတာဘေးချပြီး ဒီ Product သုံးလိုက်တဲ့ရလဒ်ကို ဖုန်းနဲ့ယှဉ်ပြခြင်း',
    styleCategory: 'psych_dopamine_reward',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အရင်ကထက် ဘယ်လောက်အဆင်ပြေသွားလဲ ရလဒ်ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Everyday Upgrade & Problem-Solution Payoff Products',
    buildPrompt: ({ atmosphereCue }) =>
      `Recorded handheld on a smartphone by a real person in a ${atmosphereCue}, pushing aside an old worn everyday item with one hand and holding up the exact product from the reference image into clear natural window light as the crisp satisfying upgrade payoff, preserving the original product design, logo, colors, and packaging completely intact.`,
  },

  // ============================================================================
  // 4. MOTION PARALLAX / DEPTH EFFECT (10 Styles)
  // ============================================================================
  {
    id: 'para_slow_pullback_past_mug',
    name: 'Slow Pull-Back Past Morning Mug',
    descMy: 'ရှေ့က ကော်ဖီခွက်လေးကိုဖြတ်ပြီး ဖုန်းကို ဖြည်းဖြည်းနောက်ဆုတ်ရိုက်တဲ့ Motion Parallax',
    styleCategory: 'psych_motion_parallax',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'စားပွဲပေါ်တင်ပြီး သဘာဝ 3D Depth မြင်ကွင်းဖန်တီးလိုသော Product အားလုံး',
    bestForLabelEn: 'All Tabletop, Desk, Beauty, Beverage & Lifestyle Products',
    buildPrompt: () =>
      `A smooth handheld smartphone video filmed by a real person slowly pulling the phone backward past a softly blurred ceramic coffee mug in the foreground, creating natural motion parallax depth as the exact product in the reference image stays sharp on a sunlit wooden home table, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'para_sideways_glide_curtain_edge',
    name: 'Sideways Phone Glide Past Curtain',
    descMy: 'ပြတင်းပေါက်လိုက်ကာအစွန်းကိုဖြတ်ပြီး ဖုန်းကို ဘေးတိုက်ခပ်ဖွဖွရွှေ့ရိုက်တဲ့ Motion Parallax',
    styleCategory: 'psych_motion_parallax',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Skincare၊ ရေမွှေး၊ အိမ်အလှဆင်နဲ့ နေရောင်ခြည်လှတဲ့ Product များ',
    bestForLabelEn: 'Skincare, Perfume, Home Decor & Sunlit Bedroom Essentials',
    buildPrompt: () =>
      `Filmed handheld on a smartphone in bright natural morning light, a real person gently moves the phone sideways past the softly blurred edge of a sheer linen window curtain, creating authentic layered foreground-to-background parallax revealing the exact product in the reference image on a wooden dresser, keeping its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'para_shelf_edge_peek_to_desk',
    name: 'Wooden Shelf Edge Depth Peek',
    descMy: 'စင်အစွန်းလေးကို ရှေ့ကနေဖြတ်ပြီး စားပွဲပေါ်က Product ကို ရွေ့ရိုက်တဲ့ Motion Parallax',
    styleCategory: 'psych_motion_parallax',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Desk Gadget၊ အိမ်သုံးစင်၊ စာအုပ်စားပွဲနဲ့ Skincare ပစ္စည်းများ',
    bestForLabelEn: 'Desk Tech, Home Organizers, Shelf Items & Skincare',
    buildPrompt: () =>
      `A real-person handheld phone shot gliding slowly sideways past a warm wooden shelf edge in the close foreground, creating natural depth separation while the exact product in the reference image sits sharply focused on an everyday home desk in soft room daylight, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'para_tabletop_slide_book_stack',
    name: 'Low Tabletop Glide Past Books',
    descMy: 'စားပွဲပေါ်က စာအုပ်ပုံလေးကို ရှေ့ကဖြတ်ပြီး ဘေးတိုက်ရွှေ့ရိုက်တဲ့ Motion Parallax',
    styleCategory: 'psych_motion_parallax',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'စားပွဲတင် Skincare၊ Gadget၊ ဖန်ခွက်နဲ့ နေ့စဉ်သုံး Product အားလုံး',
    bestForLabelEn: 'All Desk, Study, Beauty & Compact Lifestyle Products',
    buildPrompt: () =>
      `Shot low on a handheld smartphone moving gently laterally across a sunlit wooden study table, passing a softly blurred stack of everyday notebooks in the foreground so natural motion parallax draws the eye directly onto the exact product in the reference image, preserving its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'para_step_back_cozy_room_depth',
    name: 'Slow Step-Back Cozy Room Reveal',
    descMy: 'Product အနီးကပ်ကနေ အခန်းမြင်ကွင်းပေါ်လာအောင် ဖြည်းဖြည်းနောက်ဆုတ်ရိုက်တဲ့ Motion Parallax',
    styleCategory: 'psych_motion_parallax',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Product ရဲ့ တကယ့်အရွယ်အစားနဲ့ အိမ်တွင်းမြင်ကွင်းတွဲပြလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products Showing True Real-Room Scale & Natural Depth',
    buildPrompt: ({ atmosphereCue }) =>
      `A handheld smartphone video where a real person starts close on the exact product in the reference image and takes two slow steady steps backward in a ${atmosphereCue}, creating authentic spatial depth as everyday home surroundings naturally separate behind it while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'para_plant_leaf_foreground_pass',
    name: 'Houseplant Leaf Foreground Glide',
    descMy: 'အိမ်တွင်းအပင်အရွက်လေးကို ရှေ့ကဖြတ်ပြီး Product ကို ဖုန်းနဲ့ဘေးတိုက်ရွှေ့ရိုက်ခြင်း',
    styleCategory: 'psych_motion_parallax',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Natural Skincare၊ ဖြည့်စွက်အာဟာရ၊ အိမ်သုံးနဲ့ သဘာဝဆန်သော Product များ',
    bestForLabelEn: 'Natural Skincare, Wellness, Beverages & Cozy Home Goods',
    buildPrompt: () =>
      `Recorded casually on a handheld phone near a sunny living room window, the camera drifts slowly sideways past a soft out-of-focus green houseplant leaf in the near foreground, building natural depth parallax onto the exact product in the reference image resting on a wooden side table, preserving its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'para_bedside_lamp_arc_depth',
    name: 'Bedside Lamp Warm Depth Arc',
    descMy: 'အိပ်ရာဘေးမီးအိမ်လေးကို ရှေ့ကဖြတ်ပြီး Product ဘေးတိုက်ရွှေ့ရိုက်တဲ့ Motion Parallax',
    styleCategory: 'psych_motion_parallax',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'ညအိပ်ရာဝင် Skincare၊ အိမ်သုံးမီးအိမ်/Diffuser နဲ့ Bedside Gadget များ',
    bestForLabelEn: 'Night Skincare, Wellness, Diffusers & Bedside Gadgets',
    buildPrompt: () =>
      `A real person gently arcs their handheld smartphone past the soft blurred edge of a warm bedside table lamp in the foreground, creating cozy natural room depth around the exact product in the reference image resting on a lived-in nightstand, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'para_doorway_frame_vanity_walk',
    name: 'Doorway Frame Walk-In Depth Shot',
    descMy: 'အခန်းတံခါးဘောင်ကိုဖြတ်ဝင်ရင်း မှန်တင်ခုံပေါ်က Product ဆီ ဖြည်းဖြည်းလျှောက်ရိုက်ခြင်း',
    styleCategory: 'psych_motion_parallax',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'မှန်တင်ခုံ Skincare၊ ရေမွှေး၊ အဝတ်အထည်နဲ့ အခန်းသုံးပစ္စည်းများ',
    bestForLabelEn: 'Vanity Skincare, Perfume, Bedroom Apparel & Room Decor',
    buildPrompt: () =>
      `A first-person handheld smartphone clip moving slowly past a softly blurred bedroom doorway edge into a naturally sunlit room, creating real-life parallax depth as the lens approaches the exact product in the reference image neatly placed on a vanity mirror table, keeping its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'para_kitchen_counter_forward_step',
    name: 'Kitchen Counter Slow Push-In Depth',
    descMy: 'မီးဖိုချောင်စားပွဲပေါ်က ပစ္စည်းတွေကြားဖြတ်ပြီး Product ဆီ ဖြည်းဖြည်းတိုးရိုက်ခြင်း',
    styleCategory: 'psych_motion_parallax',
    bestForCategories: ['home', 'wellness', 'pet'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'မီးဖိုချောင်သုံး၊ ကော်ဖီ/အဖျော်၊ ဖြည့်စွက်အာဟာရနဲ့ အိမ်မွေးတိရစ္ဆာန်ပစ္စည်းများ',
    bestForLabelEn: 'Kitchen Tools, Food & Drinks, Supplements & Home Supplies',
    buildPrompt: () =>
      `Filmed handheld on a smartphone in bright everyday kitchen window light, a real person slowly glides the phone forward past a softly blurred wooden cutting board edge in the foreground toward the exact product in the reference image standing clearly on the counter, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'para_cafe_glass_foreground_drift',
    name: 'Cafe Table Iced-Glass Parallax Drift',
    descMy: 'ကော်ဖီဆိုင်စားပွဲပေါ်က ရေခဲခွက်လေးကို ရှေ့ကဖြတ်ပြီး ဘေးတိုက်ရွှေ့ရိုက်တဲ့ Motion Parallax',
    styleCategory: 'psych_motion_parallax',
    bestForCategories: ['fashion', 'beauty', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'အိတ်၊ မျက်မှန်၊ Lip/Skincare၊ Earbuds နဲ့ အပြင်ထွက်သယ်ပစ္စည်းများ',
    bestForLabelEn: 'Bags, Eyewear, Everyday Beauty, Earbuds & Cafe Carry Items',
    buildPrompt: () =>
      `A casual handheld smartphone clip at an outdoor or window-side cafe table in soft afternoon daylight, gliding slowly sideways past a blurred iced coffee glass in the foreground so natural depth parallax frames the exact product in the reference image clearly on the wooden table, preserving its original design, logo, colors, and packaging completely intact.`,
  },

  // ============================================================================
  // 5. AESTHETIC / SENSORY RESONANCE (10 Styles)
  // ============================================================================
  {
    id: 'sens_morning_curtain_linen_calm',
    name: 'Morning Sunlight on Clean Linen',
    descMy: 'မနက်ခင်းနေရောင်ခြည်နဲ့ သန့်ရှင်းတဲ့အိပ်ရာခင်းပေါ် စိတ်ငြိမ်စွာ ဖုန်းနဲ့ရိုက်ပြခြင်း',
    styleCategory: 'psych_sensory_resonance',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'စိတ်ငြိမ်ပြီး သဘာဝအလင်းရောင်လှလှနဲ့ ပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products Suited for Calm Sunlit Aesthetic Smartphone Clips',
    buildPrompt: () =>
      `A calm, uncluttered handheld smartphone video in soft morning window daylight showing the exact product in the reference image resting on clean natural beige linen sheets with gentle natural leaf shadows swaying slowly nearby, creating peaceful sensory resonance while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sens_quiet_wood_setdown_asmr',
    name: 'Quiet Wooden Table Set-Down ASMR',
    descMy: 'တိတ်ဆိတ်တဲ့အခန်းထဲ သစ်သားစားပွဲပေါ် ပစ္စည်းကို ညင်ညင်သာသာတင်ချတဲ့ ASMR Resonance',
    styleCategory: 'psych_sensory_resonance',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အသံကြည်လင်ပြီး စိတ်အေးချမ်းတဲ့ ASMR ခံစားမှုပေးလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products With Satisfying Natural Phone-Mic Set-Down Sound',
    buildPrompt: () =>
      `Recorded closely on a propped smartphone in a quiet sunlit room, a real human hand unhurriedly sets the exact product from the reference image onto a clean warm wooden table with one crisp natural phone-mic sound and holds still in balanced daylight framing, preserving the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'sens_golden_window_slow_rotate',
    name: 'Late-Afternoon Window Slow Turn',
    descMy: 'ညနေခင်းပြတင်းပေါက်နေရောင်နွေးနွေးအောက် လက်နဲ့ဖြည်းဖြည်းလှည့်ပြတဲ့ Sensory Resonance',
    styleCategory: 'psych_sensory_resonance',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'ရေမွှေး၊ Skincare၊ လက်ဝတ်ရတနာ၊ အိတ်နဲ့ ဒီဇိုင်းလှသော Product များ',
    bestForLabelEn: 'Perfume, Skincare, Accessories, Bags & Clean-Design Products',
    buildPrompt: () =>
      `Filmed casually on a smartphone in warm late-afternoon window sunlight, a real person gently rotates the exact product from the reference image between calm steady hands against a tidy neutral home wall, letting warm natural light harmonize across its true surfaces while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sens_rainy_window_cozy_closeup',
    name: 'Rainy Window Cozy Indoor Close-Up',
    descMy: 'မိုးရွာနေတဲ့ပြတင်းပေါက်နား နွေးထွေးအေးချမ်းစွာ ဖုန်းနဲ့ရိုက်ပြတဲ့ Sensory Resonance',
    styleCategory: 'psych_sensory_resonance',
    bestForCategories: ['home', 'beauty', 'wellness', 'fashion'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'skincare_beauty', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ ဖယောင်းတိုင်၊ Skincare၊ အိမ်နေရင်းအဝတ်နဲ့ Cozy ပစ္စည်းများ',
    bestForLabelEn: 'Tea & Coffee, Candles, Cozy Apparel, Skincare & Home Comfort',
    buildPrompt: () =>
      `A peaceful handheld smartphone close-up filmed beside a softly rain-streaked apartment window in cool natural daylight, showing the exact product in the reference image sitting neatly on a warm wooden sill with calm cozy indoor mood while preserving its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'sens_slow_finger_texture_glide',
    name: 'Slow Fingertip Texture Feel ASMR',
    descMy: 'ပစ္စည်းမျက်နှာပြင် Texture ကို လက်ချောင်းနဲ့ ဖြည်းဖြည်းပွတ်သပ်ပြတဲ့ Sensory Resonance',
    styleCategory: 'psych_sensory_resonance',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'သားရေအိတ်၊ အဝတ်အထည်၊ Matte Gadget နဲ့ Texture ကောင်းသော Product များ',
    bestForLabelEn: 'Leather Bags, Apparel Fabric, Matte Tech & Tactile Packaging',
    buildPrompt: () =>
      `Recorded up close on a real person's smartphone in soft natural window light, real fingertips slowly glide across the surface of the exact product in the reference image resting on a clean desk so viewers feel the calm authentic texture and subtle phone-mic sound, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sens_clean_counter_still_hold',
    name: 'Clutter-Free Countertop Calm Frame',
    descMy: 'စာတန်း/အရှုပ်အထွေးမပါဘဲ သန့်ရှင်းတဲ့စားပွဲပေါ် သဘာဝအလင်းနဲ့ ငြိမ်ငြိမ်ရိုက်ပြခြင်း',
    styleCategory: 'psych_sensory_resonance',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Minimal နဲ့ Clean Aesthetic ခံစားမှုပေးချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products Needing a Clean Clutter-Free Real-Home Frame',
    buildPrompt: ({ atmosphereCue }) =>
      `A serene, minimal smartphone clip propped steady in a ${atmosphereCue} with soft balanced natural window daylight and a clean uncluttered surface, showing the exact product in the reference image centered peacefully with gentle realistic hand placement while preserving its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'sens_warm_lamp_evening_unwind',
    name: 'Warm Bedside Lamp Evening Calm',
    descMy: 'ညဘက်မီးအိမ်အလင်းနွေးနွေးအောက် စိတ်အေးချမ်းစွာ ဖုန်းနဲ့ရိုက်ပြတဲ့ Sensory Resonance',
    styleCategory: 'psych_sensory_resonance',
    bestForCategories: ['beauty', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'fragrance_jewelry'],
    bestForLabelMy: 'ညသုံး Skincare၊ ဖြည့်စွက်အာဟာရ၊ Diffuser နဲ့ ညအိပ်ရာဝင်ပစ္စည်းများ',
    bestForLabelEn: 'Night Skincare, Wellness Rituals, Candles & Bedroom Comfort',
    buildPrompt: () =>
      `Filmed handheld on a smartphone in a quiet bedroom lit only by a soft warm bedside table lamp, real hands unhurriedly pick up and turn the exact product from the reference image above a tidy nightstand, creating soothing evening sensory calm while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sens_soft_breeze_neutral_corner',
    name: 'Breezy Window Corner Quiet Clip',
    descMy: 'လေညင်းလေးနဲ့ ပြတင်းပေါက်ထောင့်မှာ အေးဆေးသက်သာစွာ ဖုန်းနဲ့ရိုက်ပြခြင်း',
    styleCategory: 'psych_sensory_resonance',
    bestForCategories: ['home', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'အိမ်သုံး၊ အဝတ်အထည်၊ ရေမွှေးနဲ့ သဘာဝ Lifestyle Product များ',
    bestForLabelEn: 'Home Goods, Breezy Apparel, Fragrance & Slow-Living Clips',
    buildPrompt: () =>
      `A quiet real-person smartphone clip beside an open sunlit apartment window where a sheer curtain moves gently in the natural breeze behind the exact product in the reference image sitting on a tidy wooden table, giving effortless visual calm while keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'sens_crisp_paper_unfold_quiet',
    name: 'Quiet Paper Unfold ASMR Calm',
    descMy: 'တိတ်ဆိတ်တဲ့အခန်းထဲ စက္ကူထုပ်ကို ညင်ညင်သာသာဖြည်ပြတဲ့ ASMR Sensory Resonance',
    styleCategory: 'psych_sensory_resonance',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အသံကြည်လင်ပြီး အေးဆေးတဲ့ Unboxing ဖန်တီးလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products for Gentle Quiet-Room ASMR Paper Unwrapping',
    buildPrompt: () =>
      `Recorded closely on a propped smartphone in natural daylight over a clean wooden table, real human hands slowly unfold crisp wrapping paper with soothing authentic phone-mic sound to reveal the exact product from the reference image resting neatly centered, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'sens_minimal_vanity_daylight_rest',
    name: 'Minimal Vanity Mirror Calm Hold',
    descMy: 'သန့်ရှင်းတဲ့မှန်တင်ခုံရှေ့ မနက်ခင်းနေရောင်နဲ့ အေးဆေးကိုင်ပြတဲ့ Sensory Resonance',
    styleCategory: 'psych_sensory_resonance',
    bestForCategories: ['beauty', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Skincare၊ Makeup၊ ရေမွှေးနဲ့ လက်ဝတ်ရတနာများ',
    bestForLabelEn: 'Skincare, Makeup, Fragrance & Minimal Vanity Accessories',
    buildPrompt: () =>
      `A gentle handheld smartphone clip filmed at a clean, uncluttered home vanity mirror bathed in soft natural morning window light, where a real hand calmly lifts and holds the exact product in the reference image steady with zero visual noise, preserving its original design, logo, colors, and packaging completely intact.`,
  },

  // ============================================================================
  // 6. MICRO-STORY / CAUSE-AND-EFFECT (10 Styles)
  // ============================================================================
  {
    id: 'msto_sunlight_tilt_texture_show',
    name: 'Sunlight Tilt Reveals True Surface',
    descMy: 'ပြတင်းပေါက်နေရောင်ထဲ ပစ္စည်းကိုစောင်းပြလိုက်မှ Matte/Gloss Texture ပေါ်လာတဲ့ Cause & Effect',
    styleCategory: 'psych_micro_story',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Matte Finish၊ သားရေ၊ ဖန်ပုလင်းနဲ့ မျက်နှာပြင်အသေးစိတ်ပြလိုသော Product အားလုံး',
    bestForLabelEn: 'All Products Where Natural Light Instantly Shows Surface Quality',
    buildPrompt: () =>
      `A handheld smartphone close-up by a sunlit bedroom window where a real person tilts the exact product from the reference image into a natural sunbeam so the light immediately reveals its authentic matte or glossy surface texture in a clear cause-and-effect beat, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'msto_window_breeze_fabric_flutter',
    name: 'Window Breeze Shows Light Fabric',
    descMy: 'ပြတင်းပေါက်လေတိုက်လိုက်လို့ အထည်သား ပေါ့ပါးလွင့်ခါသွားပုံပြတဲ့ Cause & Effect',
    styleCategory: 'psych_micro_story',
    bestForCategories: ['fashion', 'home'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'ပေါ့ပါးတဲ့ အင်္ကျီ/ဂါဝန်၊ ပုဝါ၊ လိုက်ကာနဲ့ အထည်ပစ္စည်းများ',
    bestForLabelEn: 'Breathable Apparel, Dresses, Scarves & Lightweight Fabrics',
    buildPrompt: () =>
      `Filmed naturally on a handheld smartphone beside an open sunlit apartment window, a real person holds up the exact product from the reference image as a gentle outdoor breeze makes the lightweight fabric softly sway and drape, instantly proving its airy breathability while keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'msto_switch_click_instant_action',
    name: 'One-Press Button / Latch Response',
    descMy: 'ခလုတ်တစ်ချက်နှိပ်/ဖွင့်လိုက်တာနဲ့ ချက်ချင်းအလုပ်လုပ်ပုံပြတဲ့ Cause & Effect',
    styleCategory: 'psych_micro_story',
    bestForCategories: ['gadget', 'home', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'general'],
    bestForLabelMy: 'Gadget၊ မီးအိမ်၊ ပန်ကာ၊ ထီး၊ အိတ်သော့ချိတ်နဲ့ ခလုတ်ပါ Product များ',
    bestForLabelEn: 'Tech Gadgets, Mini Fans, Lamps, Latches & One-Touch Tools',
    buildPrompt: () =>
      `A first-person handheld smartphone clip at an everyday home desk in natural daylight where a real thumb presses the button, switch, or clasp on the exact product in the reference image and the camera holds steady to capture its immediate real-world physical response, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'msto_water_bead_surface_wipe',
    name: 'Water Drop Shake-Off Proof',
    descMy: 'ရေစက်ကျပြီး လက်နဲ့ခါချ/သုတ်လိုက်တာနဲ့ ခြောက်သွေ့သွားပုံပြတဲ့ Cause & Effect',
    styleCategory: 'psych_micro_story',
    bestForCategories: ['fashion', 'home', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'ရေစိုခံအိတ်၊ အဝတ်အထည်၊ စားပွဲခင်းနဲ့ ရေစိုခံအသုံးအဆောင်များ',
    bestForLabelEn: 'Water-Resistant Bags, Fabrics, Mats & Everyday Protective Gear',
    buildPrompt: () =>
      `Shot casually on a propped smartphone beside a bright home sink or window table, a real person lets two small natural water drops fall onto the surface near or on the exact product in the reference image and gently tips or wipes them cleanly away in daylight, demonstrating a clear cause-and-effect test while preserving the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'msto_compact_fold_pocket_fit',
    name: 'Quick Fold-Down Pocket Fit Story',
    descMy: 'ပစ္စည်းကို ခေါက်သိမ်းပြီး အိတ်ကပ်/လွယ်အိတ်ထဲ အလွယ်တကူထည့်ပြတဲ့ Cause & Effect',
    styleCategory: 'psych_micro_story',
    bestForCategories: ['fashion', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'home_kitchen', 'general'],
    bestForLabelMy: 'ခေါက်သိမ်းရလွယ် ပစ္စည်းများ၊ Travel Gear၊ Mini Gadget နဲ့ အိတ်များ',
    bestForLabelEn: 'Foldable Tools, Compact Travel Gear, Mini Tech & Pocket Essentials',
    buildPrompt: () =>
      `Filmed handheld on a smartphone in natural bedroom daylight, real human hands neatly fold or pack the exact product from the reference image down to its compact everyday size and smoothly slip it into a small tote or jacket pocket, telling a crisp cause-and-effect portability story while preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'msto_drop_dispense_skin_glide',
    name: 'Pump/Drop to Smooth Skin Glide',
    descMy: 'တစ်စက်ညှစ်ချပြီး လက်ပေါ်ဖြန့်လိမ်းလိုက်တဲ့ စိမ့်ဝင်မှုရလဒ်ပြ Cause & Effect',
    styleCategory: 'psych_micro_story',
    bestForCategories: ['beauty', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'Serum၊ Sunscreen၊ Lotion၊ Body Oil နဲ့ Liquid Skincare များ',
    bestForLabelEn: 'Serums, Sunscreens, Lotions & Liquid Beauty Formulas',
    buildPrompt: () =>
      `A real-person smartphone close-up near a bright bathroom window showing one hand holding the exact product in the reference image to dispense a tiny realistic dab onto the back of the other hand, then smoothly blending it with fingertips so natural light shows the lightweight absorption clearly while keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'msto_messy_cable_instant_tidy',
    name: 'Messy Corner to Instant Organized Fix',
    descMy: 'ရှုပ်ပွနေတဲ့နေရာမှာ Product ချထည့်လိုက်တာနဲ့ ချက်ချင်းသပ်ရပ်သွားတဲ့ Cause & Effect',
    styleCategory: 'psych_micro_story',
    bestForCategories: ['home', 'gadget', 'pet'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'Cable/Desk Organizer၊ မီးဖိုချောင်စင်၊ သိမ်းဆည်းဘူးနဲ့ အိမ်သုံးပစ္စည်းများ',
    bestForLabelEn: 'Organizers, Storage Bins, Cable Holders & Everyday Space Savers',
    buildPrompt: () =>
      `Recorded on a propped smartphone over an everyday home table in natural daylight, real hands gather scattered small desk or counter items and place them neatly with the exact product from the reference image, creating an immediate visual cause-and-effect tidy transformation while preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'msto_place_down_room_upgrade',
    name: 'Simple Set-Down Instant Space Upgrade',
    descMy: 'ဗလာဖြစ်နေတဲ့ စားပွဲ/ထောင့်ပေါ် Product တင်လိုက်တာနဲ့ မြင်ကွင်းပြောင်းသွားတဲ့ Cause & Effect',
    styleCategory: 'psych_micro_story',
    bestForCategories: ['home', 'beauty', 'gadget', 'fashion'],
    bestForProfiles: ['home_kitchen', 'fragrance_jewelry', 'skincare_beauty', 'electronics_gadget', 'general'],
    bestForLabelMy: 'အိမ်အလှဆင်၊ Diffuser၊ ဖန်ခွက်၊ စားပွဲတင်မီးအိမ်နဲ့ Aesthetic ပစ္စည်းများ',
    bestForLabelEn: 'Home Decor, Diffusers, Tumblers, Desk Lamps & Everyday Upgrades',
    buildPrompt: () =>
      `A casual handheld smartphone clip starting on a plain everyday wooden desk or shelf corner in natural window light before a real person gently places the exact product from the reference image into the spot, instantly completing the cozy lived-in look while preserving its original design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'msto_lid_open_scent_steam_moment',
    name: 'Open Lid Natural Everyday Moment',
    descMy: 'အဖုံးဖွင့်လိုက်တဲ့အခိုက်အတန့် အတွင်းပိုင်းလတ်ဆတ်မှုကို ချက်ချင်းပြတဲ့ Cause & Effect',
    styleCategory: 'psych_micro_story',
    bestForCategories: ['beauty', 'home', 'wellness'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'ကော်ဖီ/လက်ဖက်ရည်၊ ဘူးဖွင့် Skincare၊ ဖယောင်းတိုင်နဲ့ အစားအသောက်ဘူးများ',
    bestForLabelEn: 'Coffee & Tea, Jar Skincare, Candles, Snacks & Sealed Goods',
    buildPrompt: () =>
      `Filmed up close on a handheld smartphone at a sunlit kitchen counter or vanity table, real fingers twist or lift open the lid of the exact product in the reference image and tilt it naturally toward window daylight so viewers immediately see the fresh interior detail, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'msto_zip_slide_smooth_capacity',
    name: 'One-Pull Smooth Zip & Open Capacity',
    descMy: 'ဇစ်တစ်ချက်ဆွဲဖွင့်လိုက်တာနဲ့ အတွင်းခန်းကျယ်ကျယ် ပွင့်ထွက်လာပုံပြတဲ့ Cause & Effect',
    styleCategory: 'psych_micro_story',
    bestForCategories: ['fashion', 'home', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen', 'electronics_gadget', 'general'],
    bestForLabelMy: 'ကျောပိုးအိတ်၊ လက်ကိုင်အိတ်၊ ပိုက်ဆံအိတ်၊ Makeup Bag နဲ့ Travel Pouch များ',
    bestForLabelEn: 'Backpacks, Handbags, Wallets, Makeup Pouches & Storage Cases',
    buildPrompt: () =>
      `A natural propped-smartphone shot on a sunlit bedroom table where a real hand glides the zipper smoothly open on the exact product in the reference image and spreads the opening gently with both hands to reveal its neat roomy interior compartments right away, preserving the original product design, logo, colors, and packaging completely intact.`,
  },
];
