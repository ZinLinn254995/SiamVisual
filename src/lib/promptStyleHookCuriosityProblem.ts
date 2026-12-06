import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type HookCuriosityProblemPromptStyleId =
  | 'hcp_partial_detail_tease_hook'
  | 'hcp_mystery_silhouette_peek_hook'
  | 'hcp_hidden_pocket_pull_hook'
  | 'hcp_ordinary_vs_upgrade_hook'
  | 'hcp_clutter_to_calm_opener_hook'
  | 'hcp_wait_look_closer_hook'
  | 'hcp_bag_secret_find_hook'
  | 'hcp_unboxing_corner_peek_hook'
  | 'hcp_daily_struggle_pause_hook'
  | 'hcp_texture_mystery_macro_hook'
  | 'hcp_morning_rush_lifesaver_hook'
  | 'hcp_desk_chaos_rescue_hook'
  | 'hcp_travel_pack_squeeze_hook'
  | 'hcp_fridge_surprise_grab_hook'
  | 'hcp_mirror_double_take_hook'
  | 'hcp_friend_pass_curiosity_hook'
  | 'hcp_tiny_box_big_wow_hook'
  | 'hcp_unexpected_place_hook'
  | 'hcp_before_mess_cut_hook'
  | 'hcp_secret_drawer_slide_hook'
  | 'hcp_one_hand_struggle_fix_hook'
  | 'hcp_phone_scroll_stop_pov_hook'
  | 'hcp_close_cap_twist_tease_hook'
  | 'hcp_dim_corner_bright_fix_hook'
  | 'hcp_comparison_push_aside_hook'
  | 'hcp_last_piece_shelf_grab_hook'
  | 'hcp_zipper_unzip_tease_hook'
  | 'hcp_bedside_night_problem_hook'
  | 'hcp_kitchen_counter_save_hook'
  | 'hcp_rainy_day_rescue_hook'
  | 'hcp_gift_wrap_peel_tease_hook'
  | 'hcp_car_seat_quick_reach_hook'
  | 'hcp_blurred_background_clue_hook'
  | 'hcp_why_everyone_buying_hook'
  | 'hcp_skeptic_hand_inspect_hook'
  | 'hcp_minimal_table_single_clue_hook'
  | 'hcp_two_item_dilemma_hook'
  | 'hcp_macro_material_guess_hook'
  | 'hcp_slow_turn_around_tease_hook'
  | 'hcp_sunlight_shadow_clue_hook'
  | 'hcp_doorstep_mystery_box_hook'
  | 'hcp_closet_hang_standout_hook'
  | 'hcp_gym_bag_essential_pull_hook'
  | 'hcp_cafe_table_eye_catch_hook'
  | 'hcp_office_desk_envy_hook'
  | 'hcp_evening_routine_missing_hook'
  | 'hcp_tiny_detail_big_payoff_hook'
  | 'hcp_instant_relief_sigh_hook'
  | 'hcp_secret_viral_gem_hook'
  | 'hcp_master_curiosity_problem_1700_hook';

export interface HookCuriosityProblemReadyMadePromptStyle {
  id: HookCuriosityProblemPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'hook_curiosity_problem_openers';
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

export const HOOK_CURIOSITY_PROBLEM_READY_MADE_PROMPT_STYLES: HookCuriosityProblemReadyMadePromptStyle[] = [
  // 1651-1660: Pure Curiosity-Gap & Mystery Tease Hooks (0-3s)
  {
    id: 'hcp_partial_detail_tease_hook',
    number: 1651,
    name: 'Partial Detail Mystery Hook',
    descMy: 'အစမှာ Product တစ်ခုလုံးမပြဘဲ ထူးခြားတဲ့အစိတ်အပိုင်းလေးကိုပဲ အနီးကပ်ပြပြီး သိချင်စိတ်နှိုးဆွသော Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Curiosity → Reveal Pattern နဲ့ တွဲသုံးမည့် Product အားလုံး',
    bestForLabelEn: 'All Products — Curiosity-Gap Partial Tease Opener',
    buildPrompt: () =>
      `Create an intriguing 2-second curiosity opening hook showing only a tight close-up corner and tactile surface edge of the exact product from the reference image before slowly beginning to pull back, making viewers wonder what it is while preserving its exact design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_mystery_silhouette_peek_hook',
    number: 1652,
    name: 'Frosted Glass Mystery Peek Hook',
    descMy: 'မှန်ဝါးလေးနောက်ကနေ Product ပုံရိပ်လေး မြင်နေရပြီး ဘာလဲသိချင်လာစေသော Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'သိချင်စိတ်နှိုးဆွပြီး Reveal လုပ်ချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Frosted-Glass Curiosity Teaser Hook',
    buildPrompt: () =>
      `Open with a mysterious 2-second curiosity hook looking through softly ribbed frosted glass at the recognizable silhouette of the exact product from the reference image just as the glass begins sliding aside to clear the view, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_hidden_pocket_pull_hook',
    number: 1653,
    name: 'Jacket Pocket Surprise Pull Hook',
    descMy: 'အင်္ကျီအိတ်ကပ်ထဲကနေ ဘာထုတ်ပြမလဲသိချင်အောင် ဆွဲထုတ်ပြသော 0-3s Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fragrance_jewelry', 'fashion_apparel'],
    bestForLabelMy: 'အိတ်ဆောင် အလှကုန်၊ နားကြပ်၊ ရေမွှေး၊ Gadget နှင့် ဖက်ရှင်အသုံးအဆောင်',
    bestForLabelEn: 'Pocket-Sized Beauty, Tech, Fragrance & Everyday Carry',
    buildPrompt: () =>
      `Film a relatable curiosity opening hook where a hand reaches casually into a jacket pocket in natural daylight and begins pulling out the exact product from the reference image into crisp foreground focus, keeping the original product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_ordinary_vs_upgrade_hook',
    number: 1654,
    name: 'Swap-Out Upgrade Contrast Hook',
    descMy: 'သာမန်ဟောင်းနွမ်းပစ္စည်းကို ဘေးတွန်းဖယ်ပြီး ဒီ Product အစားထိုးချပြသော Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'ပိုကောင်းတဲ့ Upgrade Option ဖြစ်ကြောင်းပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Instant Upgrade Contrast Opener',
    buildPrompt: () =>
      `Launch a punchy problem-contrast opening hook where a hand briskly pushes a plain dull everyday clutter item out of frame and places the exact product from the reference image squarely into bright sunlit center focus, preserving the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_clutter_to_calm_opener_hook',
    number: 1655,
    name: 'Messy Table Problem Opener Hook',
    descMy: 'ရှုပ်ပွနေတဲ့စားပွဲပေါ်မှာ လိုအပ်နေတဲ့ဖြေရှင်းချက်အဖြစ် Product ကို ထင်းခနဲချပြသော Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['home', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'skincare_beauty', 'general'],
    bestForLabelMy: 'Organizer၊ အိမ်သုံး၊ Desk Gadget နှင့် Vanity Product များ',
    bestForLabelEn: 'Organizers, Home Solutions, Desk Tech & Vanity Essentials',
    buildPrompt: () =>
      `Create a relatable problem-led opening hook panning briefly across a busy cluttered everyday tabletop before landing decisively on a hand setting down the exact product from the reference image as the clear hero turning point, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_wait_look_closer_hook',
    number: 1656,
    name: 'Wait—Look Closer Tilt Hook',
    descMy: 'တစ်ချက်ကြည့်ရင်သာမန်ထင်ရပေမယ့် အနီးကပ်စောင်းကြည့်မှ ထူးခြားချက်မြင်ရသော Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အသေးစိတ် Detail နှင့် Smart Feature ပါသော Product အားလုံး',
    bestForLabelEn: 'All Products — Hidden-Detail Look-Closer Hook',
    buildPrompt: () =>
      `Deliver a clever curiosity opening hook where fingers gently tilt the exact product from the reference image toward a warm sunlit window as the camera leans quickly closer to spotlight a subtle standout detail, keeping the original product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_bag_secret_find_hook',
    number: 1657,
    name: 'Tote Bag Secret Reach-In Hook',
    descMy: 'အိတ်ထဲကို လက်နှိုက်ရှာပြီး လျှို့ဝှက်ပစ္စည်းတစ်ခုလို ဆွဲထုတ်ပြသော Curiosity Opener Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'အိတ်ထဲအမြဲဆောင်ထားရမည့် Beauty၊ ဖက်ရှင်နှင့် Gadget များ',
    bestForLabelEn: 'Daily-Carry Beauty, Accessories, Gadgets & Must-Haves',
    buildPrompt: () =>
      `Shoot an engaging first-person curiosity opening hook unzipping a stylish canvas tote on a café table and pulling out the exact product from the reference image into soft natural window light, preserving the exact product design, colors, and logos completely intact and unchanged.`,
  },
  {
    id: 'hcp_unboxing_corner_peek_hook',
    number: 1658,
    name: 'Parcel Corner Peek Tease Hook',
    descMy: 'ပါဆယ်ဘူးအစွန်းလေးကို ဟကြည့်လိုက်ပြီး အထဲက Product ကို တစ်စွန်းတစ်စမြင်ရသော Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok Shop Delivery & Mystery Reveal Product အားလုံး',
    bestForLabelEn: 'All Products — Parcel Corner Curiosity Tease',
    buildPrompt: () =>
      `Open with a suspenseful curiosity hook where two hands crack open just one corner of a freshly delivered parcel in bright morning daylight, letting the viewer catch an intriguing first glimpse of the exact product from the reference image inside while keeping its design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_daily_struggle_pause_hook',
    number: 1659,
    name: 'Everyday Frustration Pause Hook',
    descMy: 'နေ့စဉ်ကြုံနေကျအခက်အခဲလေးကို ချက်ချင်းရပ်တန့်ပြီး Product ကို ဖြေရှင်းချက်အဖြစ်ပြသော Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['home', 'gadget', 'wellness', 'beauty', 'pet'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'wellness_supplement', 'skincare_beauty', 'pet_care'],
    bestForLabelMy: 'ပြဿနာတကယ်ဖြေရှင်းပေးနိုင်သော Practical Product များ',
    bestForLabelEn: 'Problem-Solving Home, Tech, Beauty, Wellness & Pet Goods',
    buildPrompt: () =>
      `Create an authentic problem-solution opening hook capturing a brief relatable moment of everyday home-routine hesitation before a hand decisively reaches for the exact product from the reference image in crisp daylight focus, preserving its original design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_texture_mystery_macro_hook',
    number: 1660,
    name: 'Guess-What-This-Is Texture Hook',
    descMy: 'အသား/မျက်နှာပြင်အနီးကပ်ကိုပဲ စစချင်းပြပြီး ဘာပစ္စည်းလဲခန့်မှန်းချင်စေသော Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'အထည်သား၊ Texture နှင့် Build Quality ထူးခြားသော Product အားလုံး',
    bestForLabelEn: 'All Products — Extreme Texture Curiosity Opener',
    buildPrompt: () =>
      `Launch an ultra-close curiosity opening hook gliding slowly across the rich micro-texture and craftsmanship of the exact product from the reference image so viewers stay hooked to see the full object, faithfully preserving its original design, colors, and logos completely unchanged.`,
  },

  // 1661-1670: Relatable Real-Life Problem & Everyday Routine Openers
  {
    id: 'hcp_morning_rush_lifesaver_hook',
    number: 1661,
    name: '5-Minute Morning Rush Hook',
    descMy: 'မနက်ခင်းအလုပ်သွားခါနီး အချိန်မလောက်တဲ့အခါ အသက်ကယ်ပေးမယ့် Product အဖြစ်ဖွင့်ပြသော Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'အချိန်ကုန်သက်သာစေသော Skincare၊ ဖက်ရှင်၊ Gadget နှင့် မနက်ခင်းသုံး',
    bestForLabelEn: 'Time-Saving Beauty, Fashion, Tech & Morning Essentials',
    buildPrompt: () =>
      `Film a relatable morning-rush opening hook in natural bedroom daylight as a hurried hand bypasses cluttered routine items and grabs only the exact product from the reference image right on the vanity edge, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_desk_chaos_rescue_hook',
    number: 1662,
    name: 'Work-Desk Stress Rescue Hook',
    descMy: 'အလုပ်စားပွဲရှုပ်ထွေးပင်ပန်းနေချိန်မှာ Product ကို ဖြေရှင်းချက်အဖြစ် ချပြသော Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['gadget', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'wellness_supplement', 'beverage_food'],
    bestForLabelMy: 'Office/Study Gadget၊ Desk Organizer၊ Lamp နှင့် Wellness Item များ',
    bestForLabelEn: 'Work-From-Home Tech, Organizers & Desk Wellness',
    buildPrompt: () =>
      `Open with a relatable desk-problem visual hook showing a crowded laptop workspace before a hand clears a crisp central spot and sets down the exact product from the reference image in sharp daylight focus, preserving the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_travel_pack_squeeze_hook',
    number: 1663,
    name: 'Suitcase Space-Saver Hook',
    descMy: 'ခရီးဆောင်အိတ်ထဲ နေရာမဆံ့ဖြစ်နေချိန် သပ်သပ်ရပ်ရပ်ထည့်ပြသော Travel Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['fashion', 'home', 'gadget', 'beauty'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen', 'electronics_gadget', 'skincare_beauty'],
    bestForLabelMy: 'ခရီးဆောင်အိတ်၊ Portable Gadget၊ Travel-Size Skincare နှင့် Organizer',
    bestForLabelEn: 'Travel Gear, Portable Tech, Mini Beauty & Organizers',
    buildPrompt: () =>
      `Create a practical travel-problem opening hook looking down at an open packed suitcase on a sunlit bed as a hand tucks the exact product from the reference image effortlessly into a neat compact slot, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_fridge_surprise_grab_hook',
    number: 1664,
    name: 'Late-Night Craving Open Hook',
    descMy: 'ရေခဲသေတ္တာဖွင့်ရှာရင်း တန်းပြီးလှမ်းယူလိုက်ရတဲ့ Product အဖြစ်ဖွင့်ပြသော Relatable Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['wellness', 'beauty', 'home', 'pet'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'အအေး/သောက်စရာ၊ Healthy Snack၊ Cooling Skincare နှင့် မီးဖိုချောင်သုံး',
    bestForLabelEn: 'Drinks, Healthy Snacks, Cooling Skincare & Kitchen Finds',
    buildPrompt: () =>
      `Shoot an immediate relatable opening hook as a fridge door swings open into cool soft interior light and a hand ignores everything else to reach directly for the exact product from the reference image on the front shelf, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_mirror_double_take_hook',
    number: 1665,
    name: 'Mirror Double-Take Curiosity Hook',
    descMy: 'မှန်ရှေ့ဖြတ်သွားပြီးမှ ရုတ်တရက်ပြန်လှည့်ကြည့်မိစေသော 0-3s Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'general'],
    bestForLabelMy: 'ဖက်ရှင်၊ Beauty၊ ရေမွှေးနှင့် Look-Upgrade Product များ',
    bestForLabelEn: 'Beauty, Fashion, Fragrance & Aesthetic Upgrades',
    buildPrompt: () =>
      `Stage a playful curiosity opening hook gliding briskly past a sunlit dressing-table mirror before pausing abruptly and backing up into sharp close-up on the exact product from the reference image sitting proudly beside the mirror, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_friend_pass_curiosity_hook',
    number: 1666,
    name: 'Bestie Secret-Pass Hook',
    descMy: 'သူငယ်ချင်းက လျှို့ဝှက်ပစ္စည်းတစ်ခုလို စားပွဲပေါ်တိုးပေးလိုက်သော Curiosity Opener Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'သူငယ်ချင်းအချင်းချင်း Recommend ပေးချင်စရာ Viral Product အားလုံး',
    bestForLabelEn: 'All Products — Word-of-Mouth Secret Pass Hook',
    buildPrompt: () =>
      `Capture a natural conversational opening hook across a sunlit café table where a friend’s hand slides the exact product from the reference image knowingly across the wood directly toward the camera into sharp focus, preserving the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_tiny_box_big_wow_hook',
    number: 1667,
    name: 'Unexpected Scale Contrast Hook',
    descMy: 'လက်ဖဝါးနဲ့ယှဉ်ပြီး အရွယ်အစား/ပေါ့ပါးမှုကို စစချင်းအံ့ဩစေသော Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Compact Gadget၊ Mini Beauty၊ Portable Tool နှင့် Size ထူးခြားသောပစ္စည်း',
    bestForLabelEn: 'Compact Gadgets, Mini Beauty & Surprising-Scale Items',
    buildPrompt: () =>
      `Create a curiosity-sparking scale opening hook holding the exact product from the reference image lightly between fingertips beside an everyday object in crisp natural daylight so viewers immediately notice its clever proportions while keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_unexpected_place_hook',
    number: 1668,
    name: 'Why-Is-This-Here Pattern Hook',
    descMy: 'မထင်မှတ်တဲ့နေရာလေးမှာ Product ကို ထူးထူးခြားခြားတွေ့လိုက်ရသော Pattern-Interrupt Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Pattern-Interrupt ဖြစ်ပြီး Comment များစေချင်သော Viral Product အားလုံး',
    bestForLabelEn: 'All Products — Unexpected-Placement Curiosity Hook',
    buildPrompt: () =>
      `Launch a playful pattern-interrupt curiosity hook opening on an unexpectedly minimal sunlit architectural surface where only the exact product from the reference image sits sharply centered in crisp contrast, drawing immediate viewer intrigue while preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_before_mess_cut_hook',
    number: 1669,
    name: '1-Second Stress-to-Order Hook',
    descMy: 'စစချင်း စိတ်ရှုပ်စရာအခြေအနေကနေ Product နဲ့ သပ်ရပ်သွားပုံ ချက်ချင်းဖြတ်ပြသော Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['home', 'gadget', 'beauty', 'fashion', 'pet'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'skincare_beauty', 'pet_care', 'general'],
    bestForLabelMy: 'သန့်ရှင်းရေး၊ Storage၊ Cable/Desk Fix နှင့် Problem-Solver Product များ',
    bestForLabelEn: 'Cleaning, Storage, Organizers & Practical Problem-Solvers',
    buildPrompt: () =>
      `Produce a crisp problem-solution opening hook flashing briefly on a messy everyday corner before snapping cleanly onto the exact product from the reference image centered on a tidy, gleaming sunlit surface, preserving its original design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_secret_drawer_slide_hook',
    number: 1670,
    name: 'Hidden Drawer Pull-Open Hook',
    descMy: 'အံဆွဲလေး ဆွဲဖွင့်လိုက်တာနဲ့ အထဲကထူးခြားတဲ့ Product ကို တန်းတွေ့ရသော Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['beauty', 'home', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'Vanity Skincare၊ လက်ဝတ်ရတနာ၊ Desk Gadget နှင့် Home Organizer',
    bestForLabelEn: 'Vanity Beauty, Jewelry, Desk Tech & Drawer Finds',
    buildPrompt: () =>
      `Film a smooth top-down curiosity opening hook as a sleek minimalist drawer slides cleanly open toward the camera, spotlighting the exact product from the reference image nestled neatly inside as the undeniable standout piece while preserving its original design, colors, and logos completely unchanged.`,
  },

  // 1671-1680: Hands-On Relatable Tension & Discovery Openers
  {
    id: 'hcp_one_hand_struggle_fix_hook',
    number: 1671,
    name: 'Effortless One-Hand Fix Hook',
    descMy: 'လက်တစ်ဖက်တည်းနဲ့တောင် အလွယ်တကူကိုင်သုံးနိုင်ကြောင်း ချက်ချင်းပြသော Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['home', 'gadget', 'beauty', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'skincare_beauty', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'လွယ်ကူသက်သာစွာသုံးနိုင်သော Gadget၊ မီးဖိုချောင်သုံးနှင့် Skincare များ',
    bestForLabelEn: 'Easy-Use Gadgets, Kitchen Tools, Skincare & Daily Helpers',
    buildPrompt: () =>
      `Create a practical problem-solving opening hook where a single hand picks up and angles the exact product from the reference image effortlessly in bright natural kitchen or desk light, instantly signaling ease of use while preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_phone_scroll_stop_pov_hook',
    number: 1672,
    name: 'Put-Down-Phone Discovery Hook',
    descMy: 'ဖုန်းကြည့်နေရာကနေ ရပ်ပြီး Product ကို ကောက်ကိုင်ကြည့်လိုက်သော Relatable POV Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'TikTok Scroll နေသူတွေကို ချက်ချင်းရပ်ကြည့်စေမည့် Product အားလုံး',
    bestForLabelEn: 'All Products — Relatable Scroll-Breaker POV Opener',
    buildPrompt: () =>
      `Open with a relatable first-person curiosity hook as a hand sets a smartphone face-down on a sunlit table and immediately reaches forward to lift the exact product from the reference image into tight hero focus, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_close_cap_twist_tease_hook',
    number: 1673,
    name: 'First-Touch Uncap Tease Hook',
    descMy: 'အဖုံး/အစိတ်အပိုင်းလေးကို ဖြည်းဖြည်းဖွင့်တော့မယ့်အခိုက်အတန့်နဲ့ သိချင်စိတ်နှိုးဆွသော Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'beverage_food', 'wellness_supplement'],
    bestForLabelMy: 'Skincare ပုလင်း၊ ရေမွှေး၊ နှုတ်ခမ်းနီ၊ သောက်စရာနှင့် ဘူးပါ Product များ',
    bestForLabelEn: 'Skincare, Perfume, Lip Products, Drinks & Bottled Goods',
    buildPrompt: () =>
      `Capture a sensory curiosity opening hook in tight macro focus where fingertips rest lightly on the top edge of the exact product from the reference image in warm morning light, building crisp anticipation before revealing the full product while keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_dim_corner_bright_fix_hook',
    number: 1674,
    name: 'Dull-Room Bright-Upgrade Hook',
    descMy: 'မှိန်ဖျော့နေတဲ့အခန်းထောင့်လေးကို Product ချလိုက်တာနဲ့ လင်းထွက်သွားစေသော Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['home', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['home_kitchen', 'electronics_gadget', 'skincare_beauty', 'general'],
    bestForLabelMy: 'မီးအိမ်၊ Home Decor၊ Smart Gadget နှင့် Glow Skincare များ',
    bestForLabelEn: 'Lighting, Home Decor, Smart Tech & Brightening Products',
    buildPrompt: () =>
      `Deliver a visual problem-solution opening hook starting in a flat shadowy room corner until the exact product from the reference image enters center frame and warm inviting light blooms across the surrounding space, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_comparison_push_aside_hook',
    number: 1675,
    name: 'Stop-Using-That Push-Aside Hook',
    descMy: 'အရင်သုံးနေကျဟောင်းတွေကို ဘေးဖယ်ပြီး ဒါလေးကိုပဲရွေးပြလိုက်သော Strong Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'သမားရိုးကျထက် ပိုကောင်းကြောင်းပြမည့် Better-Alternative Product အားလုံး',
    bestForLabelEn: 'All Products — Better-Alternative Replacement Hook',
    buildPrompt: () =>
      `Stage an assertive problem-opener hook where a hand sweeps outdated generic clutter gently out of frame left and slides the exact product from the reference image firmly into bright center focus, preserving the exact product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_last_piece_shelf_grab_hook',
    number: 1676,
    name: 'Last-One-On-Shelf Grab Hook',
    descMy: 'စင်ပေါ်မှာ နောက်ဆုံးတစ်ခုပဲကျန်တော့သလို အမြန်လှမ်းယူပြသော Scarcity Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'လူကြိုက်များ Viral Best-Seller နှင့် Restock Product အားလုံး',
    bestForLabelEn: 'All Products — Viral Scarcity Shelf-Grab Hook',
    buildPrompt: () =>
      `Create a buzzworthy curiosity opening hook showing a sleek boutique shelf where only one gleaming hero item remains—the exact product from the reference image—as an eager hand reaches briskly in to claim it, preserving the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_zipper_unzip_tease_hook',
    number: 1677,
    name: 'Pouch Unzip Reveal-Tease Hook',
    descMy: 'အိတ်ဇစ်လေး ဖြည်းဖြည်းဆွဲဖွင့်လိုက်ပြီး အထဲက Product ကို ချောင်းပြသော Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'Makeup Pouch၊ Tech Accessory၊ ဖက်ရှင်နှင့် ခရီးသွားပစ္စည်းများ',
    bestForLabelEn: 'Beauty Pouches, Tech Cases, Fashion & Travel Finds',
    buildPrompt: () =>
      `Shoot an intimate curiosity opening hook as fingers smoothly unzip a clean travel pouch on a sunlit table, parting the opening just enough to spotlight the exact product from the reference image waiting crisply inside while keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_bedside_night_problem_hook',
    number: 1678,
    name: 'Nightstand Bedtime Need Hook',
    descMy: 'ညအိပ်ရာဝင်ခါနီး မရှိမဖြစ်လိုအပ်တဲ့အခိုက်အတန့်နဲ့ ချိတ်ဆက်ဖွင့်ပြသော Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['beauty', 'wellness', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'Night Skincare၊ Sleep/Aroma Wellness၊ Charger နှင့် အိပ်ခန်းသုံး',
    bestForLabelEn: 'Night Skincare, Sleep Wellness, Chargers & Bedroom Gear',
    buildPrompt: () =>
      `Open with a cozy relatable bedtime opening hook in warm bedside lamp glow as a hand reaches calmly across a wooden nightstand straight for the exact product from the reference image in soft crisp focus, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_kitchen_counter_save_hook',
    number: 1679,
    name: 'Busy Kitchen Helper Hook',
    descMy: 'မီးဖိုချောင်အလုပ်ရှုပ်ချိန် အကူအညီဖြစ်စေမယ့် Product ကို တန်းထုတ်ပြသော Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['home', 'wellness', 'gadget'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'electronics_gadget'],
    bestForLabelMy: 'မီးဖိုချောင်သုံး၊ သန့်ရှင်းရေး၊ အစားအသောက်နှင့် Smart Kitchen Gadget',
    bestForLabelEn: 'Kitchen Tools, Food & Drink, Cleaning & Smart Home',
    buildPrompt: () =>
      `Film a natural everyday kitchen opening hook over a sunlit cooking counter where a hand sets aside busy meal-prep clutter and reaches straight for the exact product from the reference image in clear crisp focus, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_rainy_day_rescue_hook',
    number: 1680,
    name: 'Weather-Ready Problem Hook',
    descMy: 'နေပူ/မိုးရွာ ရာသီဥတုအခက်အခဲကို ဖြေရှင်းပေးမယ့် Product အဖြစ်ဖွင့်ပြသော Real-Life Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['fashion', 'beauty', 'home', 'gadget', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'home_kitchen', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'Sunscreen၊ ရေစိုခံပစ္စည်း၊ ထီး/အိတ်၊ ဖိနပ်နှင့် Outdoor Product များ',
    bestForLabelEn: 'Sunscreen, Waterproof Gear, Footwear & All-Weather Finds',
    buildPrompt: () =>
      `Create a relatable weather-problem opening hook by a bright rain-speckled or sun-drenched window as a hand lifts the exact product from the reference image confidently into sharp foreground focus ready for the outdoors, keeping its original design, colors, and logos completely unchanged.`,
  },

  // 1681-1690: Social Proof, Skeptic-to-Hooked & Intrigue Openers
  {
    id: 'hcp_gift_wrap_peel_tease_hook',
    number: 1681,
    name: 'Ribbon Untie Mystery Hook',
    descMy: 'လက်ဆောင်ကြိုးလေး ဖြေလိုက်တဲ့အခိုက်အတန့်နဲ့ ဘာပါလဲသိချင်စေသော Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'လက်ဆောင်ပေးချင်စရာ Gift-Ready Product အားလုံး',
    bestForLabelEn: 'All Products — Gift-Ribbon Curiosity Opener',
    buildPrompt: () =>
      `Launch an inviting curiosity opening hook where fingers gently pull a satin ribbon tail loose in warm daylight, teasing open a clean gift presentation to reveal the exact product from the reference image gleaming inside while preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_car_seat_quick_reach_hook',
    number: 1682,
    name: 'Commute Car-Console Reach Hook',
    descMy: 'ကားမောင်း/ခရီးသွားနေတုန်း လိုအပ်လို့ချက်ချင်းလှမ်းယူလိုက်သော Relatable Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['gadget', 'beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'home_kitchen', 'beverage_food', 'general'],
    bestForLabelMy: 'ကားသုံးပစ္စည်း၊ ခရီးသွား Gadget၊ Lip Balm/Sunscreen နှင့် Tumbler',
    bestForLabelEn: 'Car Accessories, Commute Tech, On-the-Go Beauty & Drinkware',
    buildPrompt: () =>
      `Shoot an authentic parked-car opening hook in natural window daylight as a hand reaches smoothly to the center console to pick up the exact product from the reference image into crisp tight focus, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_blurred_background_clue_hook',
    number: 1683,
    name: 'Out-of-Focus Clue Tease Hook',
    descMy: 'နောက်ခံဝါးဝါးမှာ Product ကိုအရင်ပြပြီး လက်နဲ့ဆွဲယူလိုက်မှ ပြတ်သားလာသော Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Curiosity Build-Up လုပ်ချင်သော Aesthetic Product အားလုံး',
    bestForLabelEn: 'All Products — Soft-Focus Clue-to-Clarity Hook',
    buildPrompt: () =>
      `Open with a subtle curiosity visual hook showing the exact product from the reference image softly out of focus in the background before a hand reaches in and draws it smoothly forward into razor-sharp lens focus, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_why_everyone_buying_hook',
    number: 1684,
    name: 'Viral Shelf-Spot Discovery Hook',
    descMy: 'လူတိုင်းဘာလို့ဒါကိုဝယ်နေကြတာလဲ သိချင်စိတ်ဖြစ်စေမယ့် Real-Life Discovery Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Trending TikTok Viral ဖြစ်နေသော Product အားလုံး',
    bestForLabelEn: 'All Products — Viral Discovery Curiosity Opener',
    buildPrompt: () =>
      `Create an authentic curiosity opening hook mimicking a casual shopper POV spotting the exact product from the reference image on a bright display table and leaning briskly in for a closer look, faithfully preserving its original design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_skeptic_hand_inspect_hook',
    number: 1685,
    name: 'Honest First-Inspection Hook',
    descMy: 'တကယ်ကောင်းရဲ့လား စစ်ကြည့်သလို လက်နှစ်ဖက်နဲ့အနီးကပ်လှည့်စစ်ပြသော Trust-Building Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Honest Review နဲ့ Quality ယုံကြည်မှုတည်ဆောက်မည့် Product အားလုံး',
    bestForLabelEn: 'All Products — Skeptic Quality-Check Opener',
    buildPrompt: () =>
      `Film a trustworthy review-style opening hook in honest daylight where two hands turn and inspect the exact product from the reference image closely from edge to front as if testing whether it lives up to the hype, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_minimal_table_single_clue_hook',
    number: 1686,
    name: 'Empty Room Single-Hero Clue Hook',
    descMy: 'ဘာမှမရှိတဲ့စားပွဲအလွတ်ပေါ်မှာ Product တစ်ခုတည်းချထားပြီး ဘာလဲသိချင်စေသော Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Minimalist Design လှပြီး မျက်စိရှင်းရှင်းပြချင်သော Product အားလုံး',
    bestForLabelEn: 'All Products — Ultra-Minimal Curiosity Opener',
    buildPrompt: () =>
      `Stage a striking minimalist curiosity opening hook showing a vast clean sunlit wood table holding nothing except the exact product from the reference image centered in crisp focus as the camera glides steadily closer, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_two_item_dilemma_hook',
    number: 1687,
    name: 'This-or-That Decision Hook',
    descMy: 'ဘယ်ဟာရွေးရမလဲ ချီတုံချတုံဖြစ်ရာကနေ ဒီ Product ကို ချက်ချင်းကောက်ယူလိုက်သော Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Decision-Trigger နှင့် Winner Product ဖြစ်ကြောင်းပြမည့် ပစ္စည်းအားလုံး',
    bestForLabelEn: 'All Products — Instant Winner-Choice Opener',
    buildPrompt: () =>
      `Open with a relatable choice-dilemma hook where a hand hovers briefly over plain everyday tabletop items before snapping decisively straight onto the exact product from the reference image and lifting it into clear hero focus, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_macro_material_guess_hook',
    number: 1688,
    name: 'Surface-Glide Craft Clue Hook',
    descMy: 'လက်ချောင်းလေးနဲ့ Product အသားပေါ် ပွတ်ဆွဲပြပြီး အရည်အသွေးသိချင်စေသော Tactile Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['fashion', 'beauty', 'home', 'gadget'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'home_kitchen', 'electronics_gadget'],
    bestForLabelMy: 'အထည်သား၊ သားရေအိတ်၊ Ceramic၊ Metallic Gadget နှင့် Skincare',
    bestForLabelEn: 'Fabrics, Leather, Ceramics, Premium Tech & Skincare',
    buildPrompt: () =>
      `Deliver a tactile curiosity opening hook in tight daylight macro as a fingertip glides gently along the refined finish of the exact product from the reference image before pulling back to reveal its sleek shape, keeping the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_slow_turn_around_tease_hook',
    number: 1689,
    name: 'Back-to-Front Suspense Turn Hook',
    descMy: 'နောက်ဘက်အခြမ်းကနေ ရှေ့မျက်နှာစာသို့ ဖြည်းဖြည်းလှည့်ပြလာသော Curiosity Reveal Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Packaging/Logo နှင့် ရှေ့ဒီဇိုင်းလှပသော Product အားလုံး',
    bestForLabelEn: 'All Products — Back-to-Front Suspense Opener',
    buildPrompt: () =>
      `Create a suspenseful 2-second curiosity opening hook starting on the clean rear angle of the exact product from the reference image as fingers smoothly pivot it around toward the lens to unveil its front face, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_sunlight_shadow_clue_hook',
    number: 1690,
    name: 'Shadow-First Mystery Clue Hook',
    descMy: 'အစမှာ စားပွဲပေါ်ကျနေတဲ့ Product အရိပ်လေးကိုအရင်ပြပြီးမှ အစစ်ကိုလှန်ပြသော Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness', 'gadget'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Aesthetic ရေမွှေး၊ အလှကုန်၊ Home Decor နှင့် ဖက်ရှင်',
    bestForLabelEn: 'Aesthetic Perfume, Beauty, Home Decor & Design Pieces',
    buildPrompt: () =>
      `Open with an artful curiosity hook focusing first on the crisp sunlit shadow cast across a cream tabletop before gliding swiftly up to reveal the exact product from the reference image casting that silhouette, keeping the original product design, colors, and logos completely unchanged.`,
  },

  // 1691-1700: Real-Life Context Curiosity & Master Problem Opener Finale
  {
    id: 'hcp_doorstep_mystery_box_hook',
    number: 1691,
    name: 'Front-Door Arrival Curiosity Hook',
    descMy: 'အိမ်ရှေ့တံခါးဝမှာ ပါဆယ်ရောက်နေတာကိုတွေ့ပြီး ချက်ချင်းကောက်ယူဖွင့်ပြသော Opener Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Online Shopping Delivery နှင့် Viral Haul Product အားလုံး',
    bestForLabelEn: 'All Products — Front-Door Delivery Curiosity Hook',
    buildPrompt: () =>
      `Film a relatable doorstep opening hook in bright morning light where a hand opens the front door to spot a neat package and reveals the exact product from the reference image right away in crisp natural focus, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_closet_hang_standout_hook',
    number: 1692,
    name: 'Wardrobe Standout Pick Hook',
    descMy: 'အဝတ်ဗီရို/စင်ထဲက ပစ္စည်းတွေကြားမှာ ထင်းခနဲထွက်နေတဲ့ Product ကို ဆွဲယူပြသော Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['fashion', 'beauty', 'home'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'home_kitchen', 'skincare_beauty'],
    bestForLabelMy: 'ဖက်ရှင်အဝတ်အစား၊ အိတ်၊ ဖိနပ်၊ ရေမွှေးနှင့် ဗီရိုသုံးပစ္စည်းများ',
    bestForLabelEn: 'Fashion, Bags, Footwear, Scents & Closet Essentials',
    buildPrompt: () =>
      `Create a relatable wardrobe-choice opening hook scanning quickly across neutral everyday closet staples before stopping sharply on a hand pulling forward the exact product from the reference image into bright natural light, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_gym_bag_essential_pull_hook',
    number: 1693,
    name: 'Workout Bag Problem-Fix Hook',
    descMy: 'Gym/အားကစားလုပ်ပြီးချိန် အိတ်ထဲကနေတန်းထုတ်သုံးရတဲ့ Product အဖြစ်ဖွင့်ပြသော Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['wellness', 'fashion', 'beauty', 'gadget'],
    bestForProfiles: ['wellness_supplement', 'fashion_apparel', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Fitness/Wellness၊ အားကစားဝတ်စုံ၊ Sweat-Care Beauty နှင့် Tumbler',
    bestForLabelEn: 'Fitness Gear, Activewear, Post-Workout Care & Drinkware',
    buildPrompt: () =>
      `Shoot an energetic active-lifestyle opening hook on a sunlit gym bench as a hand unzips a sports duffel and immediately pulls out the exact product from the reference image into crisp foreground clarity, preserving the original product design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_cafe_table_eye_catch_hook',
    number: 1694,
    name: 'Cafe Neighbor Curiosity Hook',
    descMy: 'ကော်ဖီဆိုင်စားပွဲပေါ်ချထားတာမြင်ပြီး လူတိုင်းမေးချင်လာမယ့် Aesthetic Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'fragrance_jewelry'],
    bestForLabelMy: 'ကော်ဖီဆိုင်ယူသွားလို့လှသော အလှကုန်၊ Gadget၊ အိတ်နှင့် ဖက်ရှင်',
    bestForLabelEn: 'Cafe-Aesthetic Beauty, Tech, Bags & Everyday Luxury',
    buildPrompt: () =>
      `Open with a candid lifestyle curiosity hook gliding toward an iced coffee on a sunlit wooden café table before shifting smoothly onto the exact product from the reference image placed right beside it in crisp natural focus, preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_office_desk_envy_hook',
    number: 1695,
    name: 'Coworker Desk-Ask Hook',
    descMy: 'ရုံးစားပွဲပေါ်မှာတွေ့ပြီး ဘေးလူက ဘာလေးလဲလှမ်းမေးချင်စရာ Curiosity Opener Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['gadget', 'home', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'ရုံးသုံး Gadget၊ Desk Cup/Tumbler၊ Hand Cream နှင့် Organizer',
    bestForLabelEn: 'Office Tech, Desk Drinkware, Beauty & Workspace Upgrades',
    buildPrompt: () =>
      `Create a relatable office curiosity opening hook approaching a tidy sunlit work desk from a coworker’s point of view, locking straight onto the exact product from the reference image standing out beside a notebook while preserving its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_evening_routine_missing_hook',
    number: 1696,
    name: 'Missing Routine Piece Hook',
    descMy: 'နေ့စဉ် Routine ထဲမှာ လိုနေတဲ့နောက်ဆုံးတစ်ခုအဖြစ် Product ကို နေရာချပြသော Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['beauty', 'wellness', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'Skincare Step၊ Supplement၊ Home Routine နှင့် Pet Routine Product များ',
    bestForLabelEn: 'Skincare, Wellness, Home & Pet Daily Routines',
    buildPrompt: () =>
      `Stage a calm, satisfying opening hook showing a neat row of daily essentials with one intentional open space at center until a hand slides the exact product from the reference image cleanly into the hero slot, keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_tiny_detail_big_payoff_hook',
    number: 1697,
    name: 'Hidden Smart-Feature Zoom Hook',
    descMy: 'သေးငယ်ပေမယ့် အရမ်းအသုံးဝင်တဲ့ Feature လေးကို အနီးကပ်ညွှန်ပြပြီး စိတ်ဝင်စားစေသော Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Smart Feature ပါသော Gadget၊ အိတ်၊ မီးဖိုချောင်သုံးနှင့် Beauty Tool',
    bestForLabelEn: 'Smart Gadgets, Functional Bags, Kitchen & Beauty Tools',
    buildPrompt: () =>
      `Deliver a sharp curiosity opening hook zooming directly onto a fingertip pointing subtly toward a clever design feature on the exact product from the reference image in bright natural daylight, keeping the original product design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_instant_relief_sigh_hook',
    number: 1698,
    name: 'Calm Everyday Relief Opener Hook',
    descMy: 'နေ့စဉ်စိတ်ညစ်စရာကနေ ချက်ချင်းသက်သာအေးချမ်းသွားစေမယ့် ခံစားမှုနဲ့ ဖွင့်ပြသော Problem Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ['wellness', 'home', 'beauty', 'pet'],
    bestForProfiles: ['wellness_supplement', 'home_kitchen', 'skincare_beauty', 'pet_care'],
    bestForLabelMy: 'Wellness၊ Aroma/Spa၊ Comfort Home နှင့် Soothing Skincare များ',
    bestForLabelEn: 'Wellness, Soothing Beauty, Comfort Home & Pet Care',
    buildPrompt: () =>
      `Open with a soothing problem-relief visual hook in soft warm natural light where two relaxed hands cradle and set down the exact product from the reference image on a clean linen surface, signaling instant everyday comfort while keeping its original design, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_secret_viral_gem_hook',
    number: 1699,
    name: 'Underrated Gem Reveal Hook',
    descMy: 'လူသိနည်းသေးတဲ့ ရတနာလေးတစ်ခုကို တိုးတိုးတိတ်တိတ်ထုတ်ပြသလို ဖွင့်ပြသော Curiosity Hook',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Hidden Gem နှင့် Must-Try Discovery Product အားလုံး',
    bestForLabelEn: 'All Products — Hidden-Gem Discovery Opener',
    buildPrompt: () =>
      `Capture an intimate curiosity opening hook where a hand gently parts soft sunlit tissue paper on a wooden desk to spotlight the exact product from the reference image like a hidden viral gem, preserving its original design, shape, colors, and logos completely unchanged.`,
  },
  {
    id: 'hcp_master_curiosity_problem_1700_hook',
    number: 1700,
    name: 'Master Curiosity & Problem #1700 Hook',
    descMy: 'သိချင်စိတ်ရော ပြဿနာဖြေရှင်းချက်ပါ တစ်ပြိုင်နက် ဖမ်းစားမည့် Master Hook #1700',
    styleCategory: 'hook_curiosity_problem_openers',
    bestForCategories: ALL_CATS,
    bestForProfiles: ALL_PROFILES,
    bestForLabelMy: 'Curiosity နှင့် Problem-Solution Video အားလုံးအတွက် Master Hook',
    bestForLabelEn: 'All Products — Master Curiosity & Problem Opener #1700',
    buildPrompt: ({ atmosphereCue }) =>
      `Create the signature 2-second curiosity and problem-opener hook starting with an intriguing tight detail peek that glides smoothly back into a crisp relatable hands-on reveal of the exact product from the reference image in a ${atmosphereCue}, preserving its original design, shape, colors, and logos completely unchanged.`,
  },
];
