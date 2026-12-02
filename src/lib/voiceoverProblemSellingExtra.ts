import type { VoiceoverScriptStyle } from './voiceoverStyleLibrary';

export type ProblemSellingExtraStyleId =
  | 'vo_ps_cost_per_day_math'
  | 'vo_ps_three_problems_one_fix'
  | 'vo_ps_tired_of_wasting_time'
  | 'vo_ps_objection_crusher_direct'
  | 'vo_ps_coffee_price_anchor'
  | 'vo_ps_small_fix_big_relief'
  | 'vo_ps_lazy_day_lifesaver'
  | 'vo_ps_buy_once_use_long'
  | 'vo_ps_stop_buying_cheap_junk'
  | 'vo_ps_instant_proof_demo_sell'
  | 'vo_ps_busy_morning_rescue'
  | 'vo_ps_travel_emergency_kit'
  | 'vo_ps_zero_skill_easy_use'
  | 'vo_ps_space_clutter_buster'
  | 'vo_ps_embarrassing_moment_fix'
  | 'vo_ps_heat_sweat_problem_fix'
  | 'vo_ps_two_in_one_value_stack'
  | 'vo_ps_first_use_difference'
  | 'vo_ps_gift_for_stressed_loved_one'
  | 'vo_ps_no_more_messy_cleanup'
  | 'vo_ps_hesitant_buyer_nudge'
  | 'vo_ps_smart_shopper_upgrade'
  | 'vo_ps_pain_to_peace_bab'
  | 'vo_ps_aida_smooth_closer'
  | 'vo_ps_three_reasons_to_buy'
  | 'vo_ps_family_household_hero'
  | 'vo_ps_compact_dorm_problem_fix'
  | 'vo_ps_night_shift_tired_rescue'
  | 'vo_ps_broken_old_habit_upgrade'
  | 'vo_ps_zero_regret_guarantee_vibe'
  | 'vo_ps_color_option_urgency'
  | 'vo_ps_bundle_logic_saver'
  | 'vo_ps_self_reward_practical'
  | 'vo_ps_silent_problem_awakener'
  | 'vo_ps_direct_checkout_closer'
  | 'vo_ps_stress_test_credibility'
  | 'vo_ps_compare_salon_service_cost'
  | 'vo_ps_effortless_maintenance'
  | 'vo_ps_why_everyone_switches'
  | 'vo_ps_conversion_closer_master_50';

export const PROBLEM_SELLING_EXTRA_STYLES: VoiceoverScriptStyle[] = [
  // Category 3 Expansion: Problem–Solution & Selling (11 - 50 -> global #181 - #220)
  {
    id: 'vo_ps_cost_per_day_math',
    number: 181,
    name: 'Cost-Per-Day Value Breakdown',
    descMy: 'တစ်နေ့ကို ဘယ်နှဘတ်ပဲကျလဲ တွက်ပြပြီး ဝယ်ချင်စိတ်ဖြစ်အောင် ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Reframe the product\'s real price into everyday long-term value (how little it costs per use over weeks/months) so logical buyers feel smart clicking checkout.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'တန်ဖိုးတွက်ပြသလို ရှင်းလင်းယုံကြည်စရာကောင်းတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in clear, persuasive, sensible conversational Myanmar as if breaking down a genuinely smart everyday bargain for a friend.',
    },
  },
  {
    id: 'vo_ps_three_problems_one_fix',
    number: 182,
    name: '3 Daily Hassles, 1 Simple Fix',
    descMy: 'နေ့တိုင်းကြုံနေရတဲ့ အခက်အခဲ ၃ ခုကို ဒီပစ္စည်းတစ်ခုတည်းနဲ့ ရှင်းပြရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Rapidly list 3 concrete everyday frustrations viewers nod along to, then reveal this single product as the clean all-in-one fix with a crisp basket CTA.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ပြဿနာ ၃ ခုကို သွက်သွက်ထောက်ပြပြီး ဖြေရှင်းချက် တန်းပေးဟန်',
      styleInstructionSeed:
        'Speak in crisp, rhythmic, solution-driven Myanmar with clear cadence across the three pain points and relieved clarity on the solution.',
    },
  },
  {
    id: 'vo_ps_tired_of_wasting_time',
    number: 183,
    name: '"Tired of Wasting Time?" Rescue',
    descMy: 'အချိန်ကုန်လူပန်းဖြစ်နေရတာကို ချက်ချင်းသက်သာစေမယ့် Time-Saver ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'clothing_apparel', 'skincare_makeup'],
    aiDirectionHint:
      'Open with strong empathy for exhausted busy people wasting minutes every single day on a tedious chore, show how effortlessly this product speeds it up, and invite them to tap the basket.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'ပင်ပန်းနေသူကို ကူညီပေးသလို ဖော်ရွေသွက်လက်ပြီး စိတ်သက်သာစေ',
      styleInstructionSeed:
        'Speak in empathetic, upbeat conversational Myanmar shifting from relatable tiredness into bright effortless relief.',
    },
  },
  {
    id: 'vo_ps_objection_crusher_direct',
    number: 184,
    name: '#1 Buyer Doubt Crusher Pitch',
    descMy: 'ဝယ်သူတွေအစိုးရိမ်ဆုံး သံသယတစ်ခုကို တိုက်ရိုက်ဖြေရှင်းပြီး ရောင်းချဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Name the single biggest buyer hesitation right up front ("ဝယ်ရင် ပျက်လွယ်မလား / စေးကပ်မလား စိုးရိမ်နေလား"), crush it with real product proof, and close confidently.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Gacrux',
      temperature: 0.9,
      paceMy: 'သံသယကို ယုံကြည်မှုအပြည့် ရှင်းလင်းဖြေကြားပေးဟန်',
      styleInstructionSeed:
        'Speak in reassuring, firm, transparent Myanmar that directly eases buyer worry and builds immediate confidence.',
    },
  },
  {
    id: 'vo_ps_coffee_price_anchor',
    number: 185,
    name: 'Less Than a Cup of Coffee Pitch',
    descMy: 'ကော်ဖီ/မုန့်ဖိုးလောက်နဲ့ နေ့တိုင်းသုံးလို့ရမယ့် တန်ဖိုးနှိုင်းယှဉ် ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['general_product', 'home_kitchen', 'bags_accessories', 'clothing_apparel'],
    aiDirectionHint:
      'Remove price hesitation gently by comparing the item\'s cost to an everyday snack or iced coffee that vanishes in 10 minutes, whereas this keeps helping every day.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'ပေါ့ပေါ့ပါးပါး နှိုင်းယှဉ်ပြပြီး ဝယ်ချင်စိတ်နှိုးဆွဟန်',
      styleInstructionSeed:
        'Speak in bright, relatable, cheerful conversational Myanmar making the price feel effortless and totally worthwhile.',
    },
  },
  {
    id: 'vo_ps_small_fix_big_relief',
    number: 186,
    name: 'Tiny Upgrade, Huge Daily Relief',
    descMy: 'ပစ္စည်းသေးသေးလေးပေမယ့် နေ့စဉ်ဘဝမှာ စိတ်အနှောင့်အယှက်အများကြီး လျော့သွားစေဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'bags_accessories', 'pet_care'],
    aiDirectionHint:
      'Focus on a small annoying friction people tolerate every day without realizing how easy it is to fix with this compact smart upgrade.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'စိတ်အနှောင့်အယှက်ပြေပျောက်သွားတဲ့ သက်သောင့်သက်သာ လေသံ',
      styleInstructionSeed:
        'Speak in smooth, comforting, conversational Myanmar highlighting how one tiny smart purchase removes everyday annoyance.',
    },
  },
  {
    id: 'vo_ps_lazy_day_lifesaver',
    number: 187,
    name: 'Tired-After-Work Lifesaver',
    descMy: 'အလုပ်ပြန်ပင်ပန်းနေချိန် အားမစိုက်ရဘဲ အလွယ်တကူသုံးနိုင်ကြောင်း ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'food_beverage', 'skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Connect emotionally with Myanmar workers returning home exhausted after a long shift, showing how this product takes the effort out of evening routines.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'အလုပ်ပင်ပန်းလာသူကို နားလည်ပေးသလို နွေးထွေးသက်သာဟန်',
      styleInstructionSeed:
        'Speak in warm, soothing, understanding Myanmar like comforting a tired friend and handing them an effortless helper.',
    },
  },
  {
    id: 'vo_ps_buy_once_use_long',
    number: 188,
    name: '"Buy Once, Use Long" Durability Sell',
    descMy: 'တစ်ခါဝယ်ထားရင် အကြာကြီးခံလို့ ပြန်ပြန်ဝယ်စရာမလိုကြောင်း ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Sell reliability and durability: emphasize sturdy build, long-lasting materials, and saving money in the long run by buying one solid piece once.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'တာရှည်ခံမှုကို အလေးထားပြောတဲ့ တည်ငြိမ်ယုံကြည်ရဟန်',
      styleInstructionSeed:
        'Speak in steady, trustworthy, mature Myanmar highlighting durable quality and smart long-term investment.',
    },
  },
  {
    id: 'vo_ps_stop_buying_cheap_junk',
    number: 189,
    name: 'Cost of Buying Cheap Warning',
    descMy: 'ဈေးပေါတာတွေ ခဏခဏဝယ်ပျက်နေတာထက် ကောင်းတာတစ်ခုတည်းယူသင့်ကြောင်း ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['tech_gadget', 'footwear_sneakers', 'bags_accessories', 'home_kitchen'],
    aiDirectionHint:
      'Remind buyers how buying flimsy cheap replacements 3 times actually costs more than picking one dependable item right now, ending with a practical CTA.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'အမှန်အတိုင်း ထောက်ပြအကြံပေးတဲ့ ပြတ်သားလေသံ',
      styleInstructionSeed:
        'Speak in clear, candid, practical spoken Myanmar helping viewers avoid repeated wasted purchases.',
    },
  },
  {
    id: 'vo_ps_instant_proof_demo_sell',
    number: 190,
    name: 'Show-First Instant Proof Sell',
    descMy: 'စကားရှည်မပြောဘဲ လက်တွေ့အလုပ်လုပ်ပြရင်း တစ်ခါတည်းရောင်းချဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'skincare_makeup', 'tech_gadget', 'clothing_apparel'],
    aiDirectionHint:
      'Narrate tightly alongside a real visual demonstration ("ကြည့်လိုက် တစ်ချက်တည်းနဲ့ ရှင်းသွားတာ"), letting unmistakable proof do 80% of the selling.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'လက်တွေ့ပြကွက်နဲ့အတူ တိကျသွက်လက်စွာ လိုက်ပြောဟန်',
      styleInstructionSeed:
        'Speak in crisp, visual, action-synced Myanmar narrating live proof with bright confidence and a clean direct CTA.',
    },
  },
  {
    id: 'vo_ps_busy_morning_rescue',
    number: 191,
    name: 'Rushed Morning 10-Min Saver',
    descMy: 'မနက်အလုပ်/ကျောင်းသွားခါနီး အလျင်လိုနေချိန် အချိန် ၁၀ မိနစ်သက်သာစေမယ့် ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Paint the frantic 7 AM morning rush vividly, introduce the product as a fast smooth shortcut that gets you out the door looking great on time.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'မနက်ခင်း အလျင်လိုနေပုံမှ သွက်လက်သက်သာသွားတဲ့ စည်းချက်',
      styleInstructionSeed:
        'Speak in energetic, relatable morning-rush Myanmar with brisk pacing that lands smoothly on calm morning confidence.',
    },
  },
  {
    id: 'vo_ps_travel_emergency_kit',
    number: 192,
    name: 'Always-Keep-In-Bag Lifesaver',
    descMy: 'အိတ်ထဲ/ကားထဲ အမြဲဆောင်ထားရင် အရေးကြုံတိုင်းကယ်ပေးမယ့် Emergency Helper ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['tech_gadget', 'bags_accessories', 'skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Highlight compact portability and peace of mind — show why tossing this in your everyday tote, backpack, or travel pouch saves the day when you least expect it.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'အိတ်ထဲအမြဲဆောင်ထားသင့်ကြောင်း ဖော်ရွေစိတ်ချစွာ ပြောဟန်',
      styleInstructionSeed:
        'Speak in practical, friendly, reassuring Myanmar emphasizing lightweight portability and anytime readiness.',
    },
  },
  {
    id: 'vo_ps_zero_skill_easy_use',
    number: 193,
    name: 'Zero-Skill Plug-and-Play Sell',
    descMy: 'ဘာမှခက်ခက်ခဲခဲ မလိုဘဲ ဘယ်သူမဆို ချက်ချင်းတန်းသုံးတတ်ကြောင်း ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'skincare_makeup', 'general_product'],
    aiDirectionHint:
      'Crush complexity fear immediately: walk through 2–3 dead-simple steps proving anyone can use it effortlessly on the very first minute.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'အလွယ်တကူသုံးတတ်ကြောင်း ရှင်းလင်းနွေးထွေးစွာ ပြောဟန်',
      styleInstructionSeed:
        'Speak in clear, gentle, easygoing Myanmar removing all intimidation and making usage sound wonderfully simple.',
    },
  },
  {
    id: 'vo_ps_space_clutter_buster',
    number: 194,
    name: 'Clutter & Mess Instant Solution',
    descMy: 'ရှုပ်ပွနေတဲ့စားပွဲ/အခန်းကို ချက်ချင်းသပ်ရပ်သွားစေမယ့် Organization ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'bags_accessories', 'tech_gadget', 'pet_care'],
    aiDirectionHint:
      'Contrast visual mess and stress against calm tidy order achieved in seconds with this item, appealing to viewers who love a clean room or bag.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'ရှုပ်ပွမှုကနေ သပ်ရပ်အေးချမ်းသွားတဲ့ ကျေနပ်လေသံ',
      styleInstructionSeed:
        'Speak in crisp, refreshing, satisfied conversational Myanmar conveying the calm joy of an organized tidy space.',
    },
  },
  {
    id: 'vo_ps_embarrassing_moment_fix',
    number: 195,
    name: 'Awkward Moment Rescue Pitch',
    descMy: 'လူကြားထဲမှာ အရှက်ရစရာ/မသက်မသာဖြစ်ရတဲ့ အခိုက်အတန့်တွေကို ကာကွယ်ပေးမယ့် ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'fragrance_jewelry', 'footwear_sneakers'],
    aiDirectionHint:
      'Reference a super relatable minor social embarrassment (sweat marks, wrinkles, smudging, shoe blisters, loose straps) with warm humor, then show how this item keeps you confident all day.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ရယ်စရာလေးနှောပြီး ကိုယ့်ကိုယ်ကိုယ်ယုံကြည်မှုတက်စေတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in relatable, friendly, lightly amused Myanmar shifting smoothly into confident, reassuring recommendation.',
    },
  },
  {
    id: 'vo_ps_heat_sweat_problem_fix',
    number: 196,
    name: 'Hot Humid Weather Problem Solver',
    descMy: 'ပူအိုက်စိုစွတ်တဲ့ ရာသီဥတုပြဿနာကို တိုက်ရိုက်ဖြေရှင်းပေးမယ့် ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'tech_gadget', 'wellness_fitness'],
    aiDirectionHint:
      'Call out intense Myanmar/Thailand tropical heat and humidity directly, explaining how this product keeps you cool, fresh, non-sticky, or protected outdoors.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ပူအိုက်မှုကနေ အေးမြလန်းဆန်းသွားတဲ့ သွက်လက်လေသံ',
      styleInstructionSeed:
        'Speak in expressive, breezy Myanmar contrasting oppressive tropical heat with refreshing comfort and relief.',
    },
  },
  {
    id: 'vo_ps_two_in_one_value_stack',
    number: 197,
    name: '2-in-1 Smart Value Stack Pitch',
    descMy: 'တစ်ခုဝယ်ရုံနဲ့ အသုံးဝင်မှု ၂-၃ မျိုး ပေါင်းရမယ့် Value-Stack ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'bags_accessories', 'clothing_apparel'],
    aiDirectionHint:
      'Stack each real function clearly one by one ("ဒီလိုလည်းသုံးလို့ရတယ်၊ ဟိုလိုလည်းသုံးလို့ရသေးတယ်") so perceived value doubles before you drop the CTA.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'အားသာချက်တွေ တစ်ခုပြီးတစ်ခု ဆင့်တင်ပြောတဲ့ တက်ကြွဟန်',
      styleInstructionSeed:
        'Speak in upbeat, enthusiastic conversational Myanmar with lively upward momentum as each practical use is added.',
    },
  },
  {
    id: 'vo_ps_first_use_difference',
    number: 198,
    name: 'Feel the Difference Day 1 Pitch',
    descMy: 'ပထမဆုံးအကြိမ် စသုံးလိုက်တာနဲ့ ကွာခြားမှုကိုချက်ချင်းခံစားရမယ့် ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['skincare_makeup', 'footwear_sneakers', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Highlight immediate tactile comfort or visible ease right from the very first use (without making unrealistic medical claims), closing with a confident invite.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'စသုံးတာနဲ့ သိသာတဲ့ခံစားချက်ကို ကြည်လင်စွာဖော်ပြဟန်',
      styleInstructionSeed:
        'Speak in clear, appreciative, convincing conversational Myanmar emphasizing immediate noticeable comfort and ease.',
    },
  },
  {
    id: 'vo_ps_gift_for_stressed_loved_one',
    number: 199,
    name: 'Solve Someone Else\'s Hassle Gift',
    descMy: 'မိဘ/ချစ်သူ/သူငယ်ချင်းရဲ့ နေ့စဉ်အခက်အခဲကို ကူဖြေရှင်းပေးမယ့် လက်ဆောင်ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'wellness_fitness', 'bags_accessories', 'tech_gadget'],
    aiDirectionHint:
      'Angle the sale around caring for a loved one — buying this practical helper for mom, partner, or a hardworking friend so their daily routine becomes easier.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'မိသားစုနဲ့ချစ်သူအတွက် စဉ်းစားပေးသလို နွေးထွေးကြင်နာဟန်',
      styleInstructionSeed:
        'Speak in warm, tender, heartfelt Myanmar highlighting thoughtful care and practical usefulness as a gift.',
    },
  },
  {
    id: 'vo_ps_no_more_messy_cleanup',
    number: 200,
    name: 'Zero-Mess Easy-Clean Pitch',
    descMy: 'သုံးပြီးနောက် ဆေးကြောသိမ်းဆည်းရ အရမ်းလွယ်ကူကြောင်း စိတ်အေးစေမယ့် ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'food_beverage', 'pet_care', 'skincare_makeup'],
    aiDirectionHint:
      'Address after-use cleanup laziness head-on: highlight how quick rinsing, wiping, or compact storage makes this item something you will actually love using daily.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'သုံးပြီးသိမ်းရလွယ်လို့ စိတ်သက်သာရစေတဲ့ ဖော်ရွေလေသံ',
      styleInstructionSeed:
        'Speak in breezy, practical, relieved Myanmar highlighting effortless cleanup and zero messy hassle.',
    },
  },
  {
    id: 'vo_ps_hesitant_buyer_nudge',
    number: 201,
    name: 'Gentle Nudge for Cart Hesitators',
    descMy: 'ခြင်းထဲထည့်ထားပြီး ဝယ်မလား မဝယ်ဘူးလား တွေဝေနေသူတွေကို စိတ်ချစေမယ့် ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Speak directly to warm viewers who already saw this item before and hesitated ("ခြင်းထဲထည့်ထားပြီး တွေဝေနေသေးရင်"), answer their last doubt kindly, and nudge them to check out.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ဖိအားမပေးဘဲ ညင်ညင်သာသာ စိတ်ချသွားအောင် အားပေးဟန်',
      styleInstructionSeed:
        'Speak in warm, reassuring, friendly conversational Myanmar like a kind friend saying "you really will not regret grabbing this."',
    },
  },
  {
    id: 'vo_ps_smart_shopper_upgrade',
    number: 202,
    name: 'Smart Shopper Logic Sell',
    descMy: 'ခံစားချက်ထက် အကျိုးအကြောင်းဆီလျော်မှုနဲ့ တန်ဖိုးတွက်ချက်ပြ ရောင်းချဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'wellness_fitness', 'footwear_sneakers'],
    aiDirectionHint:
      'Appeal cleanly to the logical brain: concise specs translated into real daily benefits, solid construction, and clear value for money with zero fluff.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'အချက်အလက်ကျကျ ယုတ္တိရှိရှိ ရှင်းပြရောင်းချဟန်',
      styleInstructionSeed:
        'Speak in calm, articulate, well-reasoned Myanmar that convinces smart analytical buyers effortlessly.',
    },
  },
  {
    id: 'vo_ps_pain_to_peace_bab',
    number: 203,
    name: 'Before-After-Bridge Relief Pitch',
    descMy: 'အရင်အခက်အခဲ (Before) -> ဖြစ်ချင်တဲ့ရလဒ် (After) -> ဒီပစ္စည်း (Bridge) စနစ်တကျရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['skincare_makeup', 'home_kitchen', 'clothing_apparel', 'wellness_fitness'],
    aiDirectionHint:
      'Follow the classic Before-After-Bridge flow seamlessly in natural Burmese without naming the framework: current frustration -> desired smooth outcome -> product as the effortless bridge.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'အခက်အခဲမှ မျှော်လင့်ထားတဲ့ရလဒ်ဆီ ချောမွေ့စွာ ပို့ဆောင်ဟန်',
      styleInstructionSeed:
        'Speak in expressive, smooth narrative Myanmar moving naturally from mild frustration into bright hopeful relief.',
    },
  },
  {
    id: 'vo_ps_aida_smooth_closer',
    number: 204,
    name: 'Smooth AIDA Selling Flow',
    descMy: 'အာရုံဖမ်း -> စိတ်ဝင်စား -> လိုချင်စိတ်နှိုး -> ချက်ချင်းမှာယူစေတဲ့ AIDA ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'food_beverage', 'bags_accessories'],
    aiDirectionHint:
      'Deliver an effortless conversational AIDA arc: scroll-stopping opener -> standout USP interest -> vivid lifestyle desire -> clear immediate yellow basket CTA.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'အစအဆုံး စီးဆင်းမှုကောင်းပြီး ဝယ်ချင်စိတ်အထွတ်အထိပ်ပို့ဟန်',
      styleInstructionSeed:
        'Speak in smooth, engaging, persuasive conversational Myanmar with natural rhythm building smoothly toward the final CTA.',
    },
  },
  {
    id: 'vo_ps_three_reasons_to_buy',
    number: 205,
    name: '3 Solid Reasons to Grab It Now',
    descMy: 'ဒီပစ္စည်းကို ဝယ်သင့်တဲ့ အခိုင်မာဆုံးအကြောင်းပြချက် ၃ ချက် တန်းစီပြောရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['general_product', 'tech_gadget', 'clothing_apparel', 'skincare_makeup'],
    aiDirectionHint:
      'Give 3 crisp punchy reasons in spoken Burmese: (1) top USP benefit, (2) main buyer objection solved, (3) surprising bonus or value edge, ending with a clear CTA.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'အချက် ၁-၂-၃ ပြတ်ပြတ်သားသား တန်းစီပြောပြီး ရောင်းဟန်',
      styleInstructionSeed:
        'Speak in crisp, structured, confident Myanmar with clean rhythmic beats for each of the three selling points.',
    },
  },
  {
    id: 'vo_ps_family_household_hero',
    number: 206,
    name: 'Whole-House Problem Solver',
    descMy: 'တစ်အိမ်လုံး အသုံးတည့်ပြီး အိမ်တိုင်းဆောင်ထားသင့်ကြောင်း ရောင်းချဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'food_beverage', 'wellness_fitness', 'pet_care'],
    aiDirectionHint:
      'Frame the product as a versatile household essential everyone in the home or shared apartment benefits from every single day.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'အိမ်တိုင်းရှိထားသင့်ကြောင်း နွေးထွေးယုံကြည်စွာ ပြောဟန်',
      styleInstructionSeed:
        'Speak in warm, practical, community-friendly Myanmar emphasizing shared everyday household convenience.',
    },
  },
  {
    id: 'vo_ps_compact_dorm_problem_fix',
    number: 207,
    name: 'Small Room / Dorm Hassle Fix',
    descMy: 'အခန်းကျဉ်း/အဆောင်နေသူတွေအတွက် နေရာမစားဘဲ အလုပ်ဖြစ်စေမယ့် ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'clothing_apparel', 'food_beverage'],
    aiDirectionHint:
      'Speak directly to Myanmar condo/dorm renters living in compact rooms — highlight space-saving storage, quiet convenience, and effortless daily use.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'အဆောင်/ကွန်ဒိုနေသူတွေနဲ့ တိုက်ရိုက်ထိမိတဲ့ ရင်းနှီးလေသံ',
      styleInstructionSeed:
        'Speak in relatable, friendly everyday Myanmar tailored to small-space apartment living with warm practical energy.',
    },
  },
  {
    id: 'vo_ps_night_shift_tired_rescue',
    number: 208,
    name: 'Long-Shift Comfort & Rescue',
    descMy: 'အချိန်ပိုဆင်း/မတ်တပ်ရပ်အလုပ်များသူတွေအတွက် သက်သောင့်သက်သာဖြစ်စေမယ့် ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['footwear_sneakers', 'wellness_fitness', 'clothing_apparel', 'food_beverage'],
    aiDirectionHint:
      'Show genuine empathy for hardworking Myanmar workers on long standing or factory/office shifts, explaining how this product gives tangible daily comfort.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Gacrux',
      temperature: 0.9,
      paceMy: 'အလုပ်ပင်ပန်းသူတွေကို ဂရုစိုက်အကြံပေးသလို နွေးထွေးဟန်',
      styleInstructionSeed:
        'Speak in empathetic, caring, grounded Myanmar offering sincere comfort and practical relief for long workdays.',
    },
  },
  {
    id: 'vo_ps_broken_old_habit_upgrade',
    number: 209,
    name: 'Ditch the Broken Old Method',
    descMy: 'အဆင်မပြေတော့တဲ့ အရင်နည်းဟောင်းကိုစွန့်ပြီး ဒီပစ္စည်းနဲ့အဆင့်မြှင့်ဖို့ ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Call out how outdated or frustrating the old manual way is, and show how smoothly this modern design upgrades the entire experience.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Puck',
      temperature: 1.0,
      paceMy: 'အဟောင်းနဲ့အသစ် ကွာခြားပုံကို ပြတ်ပြတ်သားသား ဖော်ပြဟန်',
      styleInstructionSeed:
        'Speak in crisp, energetic, convincing Myanmar contrasting old hassle against clean modern efficiency.',
    },
  },
  {
    id: 'vo_ps_zero_regret_guarantee_vibe',
    number: 210,
    name: 'Confidence & Low-Risk Reassurance',
    descMy: 'ဝယ်ပြီးနောင်တမရစေရဘူးလို့ စိတ်ချယုံကြည်မှုပေးပြီး အေးဆေးရောင်းချဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'tech_gadget', 'general_product'],
    aiDirectionHint:
      'Lower perceived buying risk naturally by highlighting proven quality, positive real buyer feedback, and honest expectations (never inventing fake warranties).',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'စိတ်အေးလက်အေး ယုံကြည်စိတ်ချသွားစေတဲ့ တည်ငြိမ်လေသံ',
      styleInstructionSeed:
        'Speak in steady, warm, reassuring Myanmar that gently dissolves purchase anxiety and invites calm action.',
    },
  },
  {
    id: 'vo_ps_color_option_urgency',
    number: 211,
    name: 'Popular Variant Going Fast Pitch',
    descMy: 'အရောင်လှ/ဆိုက်ကောင်းတွေ အကုန်မြန်တတ်လို့ စောစောဝင်ရွေးဖို့ သတိပေးရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers', 'skincare_makeup'],
    aiDirectionHint:
      'Use believable natural urgency — mention that favorite colors, popular shades, or common sizes tend to sell out first, encouraging viewers to check options in the yellow basket.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'လှတဲ့အရောင်တွေ မကုန်ခင် ဝင်ရွေးဖို့ သွက်လက်သတိပေးဟန်',
      styleInstructionSeed:
        'Speak in bright, lively, friendly-urgent Myanmar encouraging viewers to grab their favorite color or size before it sells out.',
    },
  },
  {
    id: 'vo_ps_bundle_logic_saver',
    number: 212,
    name: 'Grab Two & Save Hassle Pitch',
    descMy: 'တစ်ခုတည်းမလောက်ဘဲ ၂ ခုတွဲယူထားရင် ပိုတန်ပိုအဆင်ပြေကြောင်း ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['clothing_apparel', 'home_kitchen', 'food_beverage', 'skincare_makeup'],
    aiDirectionHint:
      'Suggest smartly keeping one at home and one in your bag/office — or grabbing two colors/packs together so you save shipping and never run short.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'တွဲယူရင်ပိုတန်ကြောင်း သူငယ်ချင်းလို လက်တွေ့အကြံပေးဟန်',
      styleInstructionSeed:
        'Speak in friendly, practical, upbeat Myanmar offering a clever stock-up tip that feels genuinely helpful.',
    },
  },
  {
    id: 'vo_ps_self_reward_practical',
    number: 213,
    name: 'Practical Self-Reward Justification',
    descMy: 'ကိုယ့်အတွက်ကိုယ် တန်ဖိုးရှိတဲ့ ပစ္စည်းကောင်းလေးတစ်ခု ဝယ်ပေးသင့်ကြောင်း ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['fragrance_jewelry', 'clothing_apparel', 'bags_accessories', 'skincare_makeup'],
    aiDirectionHint:
      'Blend emotional self-care permission ("အလုပ်ပင်ပန်းထားတာ ကိုယ့်အတွက်ဒီလောက်တော့ ဝယ်ပေးသင့်တယ်") with one solid everyday practical excuse so buyer\'s guilt disappears.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'ကိုယ့်ကိုယ်ကိုယ် ဂရုစိုက်ချစ်ခင်စိတ်နှိုးဆွတဲ့ နွေးထွေးလေသံ',
      styleInstructionSeed:
        'Speak in warm, encouraging, gentle Myanmar giving listeners joyful guilt-free permission to treat themselves smartly.',
    },
  },
  {
    id: 'vo_ps_silent_problem_awakener',
    number: 214,
    name: 'Hidden Problem You Didn\'t Notice',
    descMy: 'ကိုယ်တိုင်သတိမထားမိတဲ့ နေ့စဉ်ပြဿနာလေးကို ထောက်ပြပြီး ဖြေရှင်းရောင်းချဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'Awaken unaware viewers by pointing out a subtle daily issue they got used to ignoring, then smoothly show how much better life feels once this product fixes it.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'သတိမထားမိတဲ့အချက်ကို ညင်သာစွာ ထောက်ပြနားလည်စေဟန်',
      styleInstructionSeed:
        'Speak in observant, insightful, calm conversational Myanmar sparking an "oh wait, that is true!" realization.',
    },
  },
  {
    id: 'vo_ps_direct_checkout_closer',
    number: 215,
    name: 'Crisp Direct Checkout Closer',
    descMy: 'အချိန်မဆွဲဘဲ အားသာချက်အတိုချုပ် + ခြင်းဝါချက်ချင်းနှိပ်စေမယ့် Direct Closer ဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'tech_gadget', 'food_beverage'],
    aiDirectionHint:
      'Built for warm/most-aware viewers: skip long setup, deliver the sharpest 2 selling points + strong direct Burmese call-to-action to tap the yellow basket immediately.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Kore',
      temperature: 1.1,
      paceMy: 'တိုတိုပြတ်ပြတ် ထိထိမိမိ ချက်ချင်းမှာချင်စိတ်ဖြစ်စေဟန်',
      styleInstructionSeed:
        'Speak in punchy, decisive, high-clarity Myanmar with energetic momentum straight into a crisp closing call-to-action.',
    },
  },
  {
    id: 'vo_ps_stress_test_credibility',
    number: 216,
    name: 'Extreme Stress-Test Selling Proof',
    descMy: 'အကြမ်းခံ/ရေစိုခံ/ခိုင်ခံ့မှုကို အစွမ်းကုန်စမ်းပြပြီး ယုံကြည်မှုအပြည့် ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'footwear_sneakers', 'bags_accessories'],
    aiDirectionHint:
      'Narrate an unmistakable durability or performance stress test that proves everyday use will be effortless, converting skeptical viewers on the spot.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Fenrir',
      temperature: 1.0,
      paceMy: 'လက်တွေ့အကြမ်းခံစမ်းပြနေသလို ယုံကြည်မှုအပြည့် ပြတ်သားဟန်',
      styleInstructionSeed:
        'Speak in bold, convincing, proof-driven Myanmar conveying unmistakable impressed confidence during the test.',
    },
  },
  {
    id: 'vo_ps_compare_salon_service_cost',
    number: 217,
    name: 'Save Salon / Shop Visits Pitch',
    descMy: 'အပြင်ဆိုင်သွားလုပ်ရတဲ့စရိတ်နဲ့ယှဉ်ပြပြီး အိမ်မှာတင်သက်သက်သာသာလုပ်နိုင်ကြောင်း ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'food_beverage', 'home_kitchen'],
    aiDirectionHint:
      'Anchor the price against paying repeatedly at a salon, cafe, or outside service — prove how doing it at home with this product pays for itself right away.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'အပြင်ဆိုင်စရိတ်နဲ့ယှဉ်ပြီး ချွေတာနိုင်ပုံကို သွက်လက်စွာပြောဟန်',
      styleInstructionSeed:
        'Speak in smart, upbeat conversational Myanmar celebrating DIY savings and salon-level convenience at home.',
    },
  },
  {
    id: 'vo_ps_effortless_maintenance',
    number: 218,
    name: 'Zero-Maintenance Convenience Sell',
    descMy: 'ဂရုစိုက်ထိန်းသိမ်းရမခက်ဘဲ နေ့တိုင်းစိတ်အေးအေးသုံးနိုင်ကြောင်း ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['clothing_apparel', 'home_kitchen', 'tech_gadget', 'pet_care'],
    aiDirectionHint:
      'Emphasize low-maintenance everyday ease (wrinkle-free, quick-charge, wipe-clean, tangle-free) that saves mental energy every single week.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'အလုပ်မရှုပ်ဘဲ စိတ်အေးလက်အေးသုံးနိုင်ကြောင်း ရှင်းလင်းဟန်',
      styleInstructionSeed:
        'Speak in relaxed, clear, reassuring conversational Myanmar highlighting effortless everyday upkeep.',
    },
  },
  {
    id: 'vo_ps_why_everyone_switches',
    number: 219,
    name: 'Why Everyone Is Switching Over',
    descMy: 'အခုနောက်ပိုင်း လူတွေဘာလို့အဟောင်းမသုံးတော့ဘဲ ဒါကိုပြောင်းသုံးနေကြလဲ ရောင်းဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'skincare_makeup', 'clothing_apparel'],
    aiDirectionHint:
      'Combine social momentum with clear practical superiority — explain cleanly why shoppers are switching from old versions to this smarter upgrade.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'ခေတ်ရေစီးနဲ့အတူ ပိုကောင်းတာရွေးဖို့ သွက်လက်ရှင်းလင်းဟန်',
      styleInstructionSeed:
        'Speak in modern, confident, engaging conversational Myanmar highlighting smart crowd momentum and clear product benefits.',
    },
  },
  {
    id: 'vo_ps_conversion_closer_master_50',
    number: 220,
    name: 'Ultimate Problem-to-Sale Master #50',
    descMy: 'ပြဿနာထိမိ + လက်တွေ့သက်သေ + သံသယရှင်း + ချက်ချင်းဝယ်စေမယ့် Master Selling #50',
    category: 'problem_selling',
    bestForSubtypes: ['general_product', 'home_kitchen', 'skincare_makeup', 'clothing_apparel'],
    aiDirectionHint:
      'Execute the complete high-converting Myanmar TikTok Shop selling sequence: hit relatable pain point -> prove concrete product transformation -> neutralize #1 doubt -> deliver irresistible friction-free yellow basket CTA.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ပြဿနာ-သက်သေ-သံသယရှင်း-CTA အပြည့်အစုံ အရောင်းထွက်ဆုံး ဟန်',
      styleInstructionSeed:
        'Speak in persuasive, warm, crystal-clear Myanmar balancing genuine empathy, undeniable proof energy, and a confident friendly closing CTA.',
    },
  },
];
