import type { VoiceoverScriptStyle } from './voiceoverStyleLibrary';

export type HonestReviewExtraStyleId =
  | 'vo_hr_coffee_table_chat'
  | 'vo_hr_thirty_day_update'
  | 'vo_hr_worth_every_baht'
  | 'vo_hr_who_should_skip'
  | 'vo_hr_one_flaw_still_love'
  | 'vo_hr_sister_advice_warm'
  | 'vo_hr_brother_no_bs'
  | 'vo_hr_mom_real_check'
  | 'vo_hr_office_bestie_desk'
  | 'vo_hr_bought_with_own_money'
  | 'vo_hr_second_order_proof'
  | 'vo_hr_expectation_vs_reality'
  | 'vo_hr_packaging_to_use'
  | 'vo_hr_cheap_vs_this'
  | 'vo_hr_daily_carry_test'
  | 'vo_hr_husband_wife_approved'
  | 'vo_hr_zero_hype_calm'
  | 'vo_hr_score_out_of_ten'
  | 'vo_hr_what_surprised_me'
  | 'vo_hr_size_fit_truth'
  | 'vo_hr_durability_after_wash'
  | 'vo_hr_sensitive_picky_buyer'
  | 'vo_hr_late_to_the_trend'
  | 'vo_hr_viral_hype_audit'
  | 'vo_hr_texture_detail_honest'
  | 'vo_hr_beginner_friendly_review'
  | 'vo_hr_minimalist_keeper_test'
  | 'vo_hr_voice_note_to_bestie'
  | 'vo_hr_regret_not_buying_two'
  | 'vo_hr_gift_recipient_reaction'
  | 'vo_hr_budget_smart_review'
  | 'vo_hr_quality_control_check'
  | 'vo_hr_real_comment_answer'
  | 'vo_hr_replaced_my_old_fave'
  | 'vo_hr_no_sponsor_energy'
  | 'vo_hr_honest_comparison_two'
  | 'vo_hr_weekend_test_recap'
  | 'vo_hr_small_detail_big_win'
  | 'vo_hr_friend_borrowed_kept'
  | 'vo_hr_trusted_bestie_master_50';

export const HONEST_REVIEW_EXTRA_STYLES: VoiceoverScriptStyle[] = [
  // Category 2 Expansion: Honest Review & Friend Talk (11 - 50 -> global #141 - #180)
  {
    id: 'vo_hr_coffee_table_chat',
    number: 141,
    name: 'Coffee-Table Friend Catch-Up',
    descMy: 'ကော်ဖီဆိုင်မှာ သူငယ်ချင်းနဲ့အေးဆေးထိုင်စကားပြောရင်း ညွှန်းပေးသလို Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'clothing_apparel', 'bags_accessories'],
    aiDirectionHint:
      'Sound like chatting casually with a close friend over iced coffee in natural spoken Burmese, zero sales pitch tone, sharing why you genuinely enjoy using this product and where to find it.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ကော်ဖီသောက်ရင်း စကားပြောသလို အေးဆေးရင်းနှီးပြီး သဘာဝကျ',
      styleInstructionSeed:
        'Speak in relaxed, breezy, genuine friend-to-friend Myanmar as if casually chatting across a cafe table, warm smile in the voice with zero commercial hardness.',
    },
  },
  {
    id: 'vo_hr_thirty_day_update',
    number: 142,
    name: '30-Day Long-Term Check-In',
    descMy: 'တစ်လလောက် တကယ်သုံးပြီးမှ အခြေအနေအမှန်ကို ပြန် Update ပေးတဲ့ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'home_kitchen', 'tech_gadget', 'wellness_fitness'],
    aiDirectionHint:
      'Frame the review as a grounded 1-month real-world update ("တစ်လလောက်သုံးပြီးမှ ပြန်ပြောပြမယ်"), focusing on reliability, lasting quality, and whether it still holds up.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'တစ်လတကယ်သုံးထားတဲ့သူလို တည်ငြိမ်ပြီး ယုံကြည်စိတ်ချရ',
      styleInstructionSeed:
        'Speak in steady, trustworthy, reflective Myanmar with grounded honesty as if giving a real follow-up report after a full month of everyday use.',
    },
  },
  {
    id: 'vo_hr_worth_every_baht',
    number: 143,
    name: '"Worth Every Single Baht" Audit',
    descMy: 'ပေးရတဲ့ပိုက်ဆံနဲ့ တကယ်တန်ရဲ့လား ဘတ်တစ်ဘတ်ချင်းစီ ချိန်ထိုးပြော Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['general_product', 'home_kitchen', 'clothing_apparel', 'tech_gadget'],
    aiDirectionHint:
      'Evaluate the product strictly on price-to-value honesty: mention the practical usefulness vs cost in everyday Burmese, concluding sincerely why it earns every single baht.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'တန်ဖိုးကို မျှမျှတတ တွက်ချက်ပြသလို ရှင်းလင်းဖော်ရွေ',
      styleInstructionSeed:
        'Speak in practical, clear, approachable Myanmar like a smart shopper breaking down honest value for money with genuine approval.',
    },
  },
  {
    id: 'vo_hr_who_should_skip',
    number: 144,
    name: 'Honest "Who Should NOT Buy" Filter',
    descMy: 'ဘယ်လိုလူတွေ မဝယ်သင့်ဘူး၊ ဘယ်လိုလူတွေကျမှ တကယ်သင့်တော်တယ် ပွင့်ပွင့်လင်းလင်း Review',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'tech_gadget', 'clothing_apparel', 'wellness_fitness'],
    aiDirectionHint:
      'Build instant high credibility by candidly stating 1 type of buyer who can skip this product, then clearly naming the exact buyer who will love it and why.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Gacrux',
      temperature: 0.9,
      paceMy: 'မလိုရင်မဝယ်နဲ့လို့ ပွင့်ပွင့်လင်းလင်းပြောပေးတဲ့ ယုံကြည်ရဟန်',
      styleInstructionSeed:
        'Speak in candid, fair-minded, no-pressure spoken Myanmar with calm authority that immediately wins listener respect and trust.',
    },
  },
  {
    id: 'vo_hr_one_flaw_still_love',
    number: 145,
    name: '"One Tiny Flaw, Still Love It"',
    descMy: 'အားနည်းချက်သေးသေးလေး တစ်ခုပြောပြပြီး ဒါတောင်ဘာလို့ကြိုက်နေသေးလဲ ရှင်းပြ Review',
    category: 'honest_review',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'Use the flaw-trust technique: mention one minor harmless quirk honestly (e.g., compact size or snug fit) that actually proves authenticity, then explain why its core strength still makes it a keeper.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'အရှိအတိုင်း အကောင်းအဆိုးမျှပြောပြီး ရိုးသားရင်းနှီးဟန်',
      styleInstructionSeed:
        'Speak in natural, candid conversational Myanmar with a brief honest aside for the minor quirk, followed by warm genuine affection for the product.',
    },
  },
  {
    id: 'vo_hr_sister_advice_warm',
    number: 146,
    name: 'Big Sister Honest Advice',
    descMy: 'အစ်မကြီးတစ်ယောက်က ညီမလေးကို စေတနာနဲ့ သေချာရွေးပေးသလို နွေးထွေး Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'fragrance_jewelry', 'wellness_fitness'],
    aiDirectionHint:
      'Adopt a caring, protective Myanmar older-sister voice sharing tried-and-tested personal advice warmly and gently without sounding scripted.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'အစ်မကြီးက ညီမလေးကို အကြံပေးသလို နွေးထွေးစေတနာပါ',
      styleInstructionSeed:
        'Speak in warm, affectionate, reassuring Myanmar like a caring older sister gently sharing what genuinely works.',
    },
  },
  {
    id: 'vo_hr_brother_no_bs',
    number: 147,
    name: 'Straight-Talking Bro Verdict',
    descMy: 'အပိုစကားမပါဘဲ ကောင်းရင်ကောင်းတယ် တိုက်ရိုက်တိုတိုပြတ်ပြတ် ပြောတဲ့ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['tech_gadget', 'footwear_sneakers', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Deliver a crisp, zero-fluff straight-talking spoken Burmese verdict: state what it does, how solidly it performs, and wrap with a cool casual pointer to the basket.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'အပိုစကားမပါ တိကျပြတ်သားပြီး ယုံကြည်စရာကောင်း',
      styleInstructionSeed:
        'Speak in relaxed, direct, no-nonsense conversational Myanmar with steady pacing and cool matter-of-fact authenticity.',
    },
  },
  {
    id: 'vo_hr_mom_real_check',
    number: 148,
    name: 'Practical Mom Safety & Value Check',
    descMy: 'အိမ်ရှင်မ/မေမေတစ်ယောက်ရဲ့ အမြင်နဲ့ ဘေးကင်းမှု၊ တာရှည်ခံမှု၊ တန်ဖိုးစစ်ပြ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['home_kitchen', 'food_beverage', 'wellness_fitness', 'pet_care'],
    aiDirectionHint:
      'Evaluate the product through a sharp household/mom lens: cleanliness, safety, time saved, durability, and sensible family spending, in warm natural Myanmar.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Gacrux',
      temperature: 0.9,
      paceMy: 'အိမ်အတွက် သေချာစိစစ်ဝယ်သူလို နွေးထွေးယုံကြည်ရ',
      styleInstructionSeed:
        'Speak in warm, practical, caring Myanmar like an experienced homemaker sharing a genuinely helpful household find.',
    },
  },
  {
    id: 'vo_hr_office_bestie_desk',
    number: 149,
    name: 'Office Deskmate Quiet Rec',
    descMy: 'ရုံးမှာ ဘေးချင်းကပ်ထိုင်တဲ့ သူငယ်ချင်းကို တိုးတိုးလေး ညွှန်းပြသလို Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['tech_gadget', 'bags_accessories', 'skincare_makeup', 'clothing_apparel'],
    aiDirectionHint:
      'Speak like leaning over to a coworker at the office to show off a useful everyday item you just brought to work, friendly, understated, and relatable.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ရုံးသူငယ်ချင်းကို ပြောပြသလို ပေါ့ပါးရင်းနှီးပြီး သဘာဝကျ',
      styleInstructionSeed:
        'Speak in friendly, conversational everyday Myanmar with a light, relatable workday chat tone and easy natural cadence.',
    },
  },
  {
    id: 'vo_hr_bought_with_own_money',
    number: 150,
    name: '"Bought With My Own Money" Review',
    descMy: 'ကိုယ့်ပိုက်ဆံနဲ့ကိုယ် ဝယ်သုံးထားလို့ ပွင့်ပွင့်လင်းလင်းပြောမယ်ဆိုတဲ့ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'tech_gadget', 'clothing_apparel'],
    aiDirectionHint:
      'Open by grounding trust in real personal purchase ("ကိုယ့်ပိုက်ဆံနဲ့ကိုယ် ဝယ်သုံးကြည့်ထားတာ"), state clearly what impressed you, and give a genuine friend-level recommendation.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'ကိုယ်တိုင်ဝယ်သုံးထားသူလို ရိုးသားပြတ်သားပြီး ယုံကြည်ရ',
      styleInstructionSeed:
        'Speak in sincere, independent, grounded Myanmar conveying complete honesty and personal first-hand experience.',
    },
  },
  {
    id: 'vo_hr_second_order_proof',
    number: 151,
    name: '"Ordered My 2nd One Already"',
    descMy: 'ပထမတစ်ခုကြိုက်လွန်းလို့ ဒုတိယတစ်ခု ထပ်မှာထားရပြီလို့ သက်သေပြ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'food_beverage', 'home_kitchen'],
    aiDirectionHint:
      'Lead with the ultimate proof of satisfaction — reordering a second color, backup bottle, or extra pack — and explain the exact reason you didn\'t want to run out.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'တကယ်ကြိုက်လို့ ထပ်မှာထားရတဲ့ ပျော်ရွှင်ကျေနပ်လေသံ',
      styleInstructionSeed:
        'Speak in bright, genuinely delighted conversational Myanmar with authentic repeat-buyer satisfaction.',
    },
  },
  {
    id: 'vo_hr_expectation_vs_reality',
    number: 152,
    name: 'Expectation vs Reality Honest Check',
    descMy: 'ပုံထဲကအတိုင်း အပြင်မှာတကယ်တူရဲ့လား အမှန်အတိုင်းစစ်ပြ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers', 'home_kitchen'],
    aiDirectionHint:
      'Address every online shopper\'s biggest fear ("ပုံထဲကအတိုင်း အပြင်မှာတကယ်ကောင်းရဲ့လား") by comparing expectations vs the real product in hand candidly.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'အွန်လိုင်းကမှာတာနဲ့ အပြင်ပစ္စည်း နှိုင်းယှဉ်စစ်ပြသလို ရှင်းလင်း',
      styleInstructionSeed:
        'Speak in observant, honest conversational Myanmar, starting slightly curious on the expectation and shifting into pleased confirmation on reality.',
    },
  },
  {
    id: 'vo_hr_packaging_to_use',
    number: 153,
    name: 'Parcel Arrival to First Use Log',
    descMy: 'ပါဆယ်ရောက်လာချိန် ထုပ်ပိုးမှုကစပြီး တကယ်စမ်းသုံးတဲ့အထိ အဆင့်ဆင့် Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'tech_gadget', 'food_beverage'],
    aiDirectionHint:
      'Walk listeners cleanly from parcel protection and first tactile touch straight into first real use, keeping every sentence vivid, grounded, and easy to visualize.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ပါဆယ်ဖောက်သုံးပြနေသလို စီးဆင်းချောမွေ့တဲ့ စကားပြောဟန်',
      styleInstructionSeed:
        'Speak in natural, flowing narrative Myanmar with pleasant curiosity while opening and warm approval during first use.',
    },
  },
  {
    id: 'vo_hr_cheap_vs_this',
    number: 154,
    name: 'Cheap Knockoff vs This Quality Check',
    descMy: 'အရင်ဝယ်ဖူးတဲ့ ဈေးပေါအညံ့စားတွေနဲ့ ဒီပစ္စည်းရဲ့အရည်အသွေး ကွာခြားပုံ Review',
    category: 'honest_review',
    bestForSubtypes: ['clothing_apparel', 'tech_gadget', 'bags_accessories', 'home_kitchen'],
    aiDirectionHint:
      'Contrast past disappointment from flimsy cheap versions against how sturdy, neat, and reliable this item feels right out of the box without naming rival brands.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'အရည်အသွေးကွာခြားချက်ကို ပြတ်ပြတ်သားသား ထောက်ပြဟန်',
      styleInstructionSeed:
        'Speak in clear, discerning spoken Myanmar contrasting past mild frustration with solid appreciation for proper build quality.',
    },
  },
  {
    id: 'vo_hr_daily_carry_test',
    number: 155,
    name: 'Real Daily Carry / All-Day Test',
    descMy: 'တစ်နေကုန် အပြင်ယူသုံးကြည့်ပြီးမှ တကယ်အဆင်ပြေမပြေ ပြန်ပြော Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['bags_accessories', 'footwear_sneakers', 'skincare_makeup', 'tech_gadget'],
    aiDirectionHint:
      'Report back after carrying or wearing the item from morning commute to evening return, highlighting comfort, staying power, or convenience throughout a full day.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'တစ်နေကုန် လက်တွေ့သုံးပြီး ပြန်ဝေမျှသလို သွက်လက်ရိုးသား',
      styleInstructionSeed:
        'Speak in lively, practical everyday Myanmar with authentic end-of-day test satisfaction.',
    },
  },
  {
    id: 'vo_hr_husband_wife_approved',
    number: 156,
    name: 'Partner / Household Approved Review',
    descMy: 'အိမ်ကလူတွေပါ သဘောကျပြီး ဝိုင်းသုံးနေကြရတဲ့ Family Approved Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['home_kitchen', 'food_beverage', 'wellness_fitness', 'general_product'],
    aiDirectionHint:
      'Share a warm relatable story of how your partner or family member was skeptical at first, tried it once, and now uses it even more than you do.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'မိသားစုအကြောင်းပြောသလို နွေးထွေးပြုံးရယ်ဖွယ် လေသံ',
      styleInstructionSeed:
        'Speak in warm, amused, affectionate conversational Myanmar as if sharing a cute household win with friends.',
    },
  },
  {
    id: 'vo_hr_zero_hype_calm',
    number: 157,
    name: 'Zero-Hype Calm Verdict',
    descMy: 'အော်ဟစ်မရောင်းဘဲ အေးအေးဆေးဆေး အချက်အလက်အတိုင်း ပြောပြတဲ့ Calm Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry', 'home_kitchen', 'wellness_fitness'],
    aiDirectionHint:
      'Use zero exaggeration and zero loud hype words; calmly describe exactly what the product feels like, what it actually does, and who will genuinely appreciate it.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Gacrux',
      temperature: 0.8,
      paceMy: 'အေးချမ်းတည်ငြိမ်ပြီး နားထောင်ရတာ စိတ်ချမ်းသာစေတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in calm, unhurried, gentle Myanmar with quiet credibility and soothing clarity, zero salesy pressure.',
    },
  },
  {
    id: 'vo_hr_score_out_of_ten',
    number: 158,
    name: 'Honest Score Out of 10 Review',
    descMy: 'ဒီပစ္စည်းကို ၁၀ မှတ်မှာ ဘယ်နှမှတ်ပေးမလဲ အကြောင်းပြချက်နဲ့ အမှတ်ပေး Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['general_product', 'food_beverage', 'clothing_apparel', 'tech_gadget'],
    aiDirectionHint:
      'Structure the review around giving an honest rating out of 10 (e.g., 9/10 or 9.5/10 — never fake 100/10), explaining the quick reasons behind the score naturally in Burmese.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Puck',
      temperature: 1.0,
      paceMy: 'အမှတ်ပေးသုံးသပ်နေသလို ရှင်းလင်းစိတ်ဝင်စားဖွယ် လေသံ',
      styleInstructionSeed:
        'Speak in clear, engaging, fair conversational Myanmar with crisp pacing as you weigh the product and announce your honest score.',
    },
  },
  {
    id: 'vo_hr_what_surprised_me',
    number: 159,
    name: '"What Actually Surprised Me Most"',
    descMy: 'ဝယ်တုန်းကမမျှော်လင့်ထားဘဲ တကယ်သုံးမှ အံ့ဩသွားရတဲ့အချက် ပြောပြ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'clothing_apparel', 'skincare_makeup'],
    aiDirectionHint:
      'Focus specifically on the one pleasant surprise you did not expect from the listing photos, explaining why that bonus detail made you genuinely glad you ordered it.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'မမျှော်လင့်ဘဲ သဘောကျသွားတဲ့ အံ့ဩပျော်ရွှင်လေသံ',
      styleInstructionSeed:
        'Speak in expressive, genuinely surprised conversational Myanmar with warm authenticity when revealing the standout surprise.',
    },
  },
  {
    id: 'vo_hr_size_fit_truth',
    number: 160,
    name: 'True-to-Size & Scale Reality Check',
    descMy: 'အရွယ်အစား ကြီးလားသေးလား၊ ပစ္စည်းတကယ်ဘယ်လောက်ဆံ့လဲ အတိအကျပြောပြ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers', 'home_kitchen'],
    aiDirectionHint:
      'Give crystal-clear real-life sizing, fit, or capacity guidance so hesitant online buyers feel 100% confident choosing the right option in the basket.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'အရွယ်အစားနဲ့ Fit ကို တိတိကျကျ ရှင်းပြပေးဟန်',
      styleInstructionSeed:
        'Speak in helpful, clear, accurate conversational Myanmar like a thoughtful friend measuring and checking fit details for you.',
    },
  },
  {
    id: 'vo_hr_durability_after_wash',
    number: 161,
    name: 'After Wash & Rough Use Report',
    descMy: 'လျှော်ပြီး/အကြမ်းသုံးပြီးတာတောင် ပုံမပျက်သေးကြောင်း သက်သေပြ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'home_kitchen', 'bags_accessories'],
    aiDirectionHint:
      'Reassure buyers about longevity after washing, wiping, or repeated heavy daily use — addressing fading, peeling, stretching, or breakage worries candidly.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'တာရှည်ခံမှုကို စိတ်ချလက်ချ အာမခံပြောပြသလို တည်ငြိမ်',
      styleInstructionSeed:
        'Speak in steady, reassuring, experienced Myanmar conveying durable reliability after real repeated use.',
    },
  },
  {
    id: 'vo_hr_sensitive_picky_buyer',
    number: 162,
    name: 'Picky Buyer Stamp of Approval',
    descMy: 'ပစ္စည်းရွေးတာ အရမ်းဂျီးများတတ်တဲ့သူတောင် သဘောကျသွားတဲ့ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'fragrance_jewelry', 'food_beverage'],
    aiDirectionHint:
      'Start by admitting you are normally super picky and hard to please, then explain specifically why this item still passed your strict standards.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'အကြိုက်ရွေးတတ်သူက သေချာစစ်ပြီး အသိအမှတ်ပြုဟန်',
      styleInstructionSeed:
        'Speak in poised, discerning, lightly amused conversational Myanmar conveying high standards genuinely satisfied.',
    },
  },
  {
    id: 'vo_hr_late_to_the_trend',
    number: 163,
    name: '"Late to the Trend" Honest Take',
    descMy: 'သူများတွေသုံးနေတာကြာပြီ ကိုယ်ကအခုမှစမ်းကြည့်ပြီး ပြောပြတဲ့ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'food_beverage', 'tech_gadget'],
    aiDirectionHint:
      'Laugh warmly at finally trying a trending item after seeing it everywhere for months, and share honestly why you finally understand the hype.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ပေါ့ပါးရယ်မောဖွယ် ကိုယ်တိုင်စမ်းပြီး နားလည်သွားဟန်',
      styleInstructionSeed:
        'Speak in friendly, self-amused conversational Myanmar as if laughing at yourself for waiting so long to try a popular favorite.',
    },
  },
  {
    id: 'vo_hr_viral_hype_audit',
    number: 164,
    name: 'Viral Hype Realness Check',
    descMy: 'TikTok မှာနာမည်ကြီးနေသလောက် တကယ်ကောင်းရဲ့လား အမှန်အတိုင်းစစ် Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'home_kitchen', 'tech_gadget', 'food_beverage'],
    aiDirectionHint:
      'Act as an honest buyer auditing a viral product calmly: separate real strengths from internet exaggeration so viewers trust your balanced recommendation.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'နာမည်ကြီးတိုင်းမယုံဘဲ ကိုယ်တိုင်စစ်ဆေးပြောပြဟန်',
      styleInstructionSeed:
        'Speak in clear, objective, trustworthy Myanmar with balanced journalistic curiosity and a warm honest wrap-up.',
    },
  },
  {
    id: 'vo_hr_texture_detail_honest',
    number: 165,
    name: 'Close-Up Material & Texture Verdict',
    descMy: 'အသား၊ အထိအတွေ့၊ အနံ့နဲ့ လက်ရာအသေးစိတ်ကို တကယ့်ခံစားချက်အတိုင်း ပြော Review',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'bags_accessories', 'fragrance_jewelry'],
    aiDirectionHint:
      'Describe the physical feel, finish, texture, weight, or scent in vivid everyday Burmese so viewers can almost touch the product through their screen.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.9,
      paceMy: 'အထိအတွေ့နဲ့ လက်ရာအသေးစိတ်ကို နူးညံ့ရှင်းလင်းစွာ ဖော်ပြဟန်',
      styleInstructionSeed:
        'Speak in smooth, tactile, descriptive Myanmar with gentle attentive pacing that lets listeners picture the real material.',
    },
  },
  {
    id: 'vo_hr_beginner_friendly_review',
    number: 166,
    name: 'First-Time User Friendly Review',
    descMy: 'တစ်ခါမှမသုံးဖူးတဲ့ Beginner တွေတောင် လွယ်လွယ်သုံးတတ်မယ့် Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['tech_gadget', 'skincare_makeup', 'home_kitchen', 'wellness_fitness'],
    aiDirectionHint:
      'Reassure beginners who feel intimidated by complicated gadgets or routines, explaining warmly how simple and foolproof this item was on your very first try.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'မသုံးဖူးသူတွေ စိတ်အေးရအောင် နွေးထွေးရှင်းလင်းစွာ ပြောပြဟန်',
      styleInstructionSeed:
        'Speak in encouraging, warm, easy-to-follow Myanmar that puts nervous first-time buyers completely at ease.',
    },
  },
  {
    id: 'vo_hr_minimalist_keeper_test',
    number: 167,
    name: '"Did It Earn a Permanent Spot?"',
    descMy: 'ပစ္စည်းအများကြီးမစုတတ်တဲ့သူရဲ့ အခန်း/အိတ်ထဲမှာ နေရာရသွားတဲ့ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['home_kitchen', 'bags_accessories', 'skincare_makeup', 'tech_gadget'],
    aiDirectionHint:
      'Frame the review around decluttering and keeping only genuinely useful things — explain why this single item earned a permanent spot in your room or bag.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Despina',
      temperature: 0.9,
      paceMy: 'သေသပ်ရှင်းလင်းပြီး လိုအပ်တာပဲရွေးသုံးသူလို တည်ငြိမ်ဟန်',
      styleInstructionSeed:
        'Speak in clean, calm, thoughtful conversational Myanmar with understated appreciation for smart everyday essentials.',
    },
  },
  {
    id: 'vo_hr_voice_note_to_bestie',
    number: 168,
    name: 'Casual Voice-Note to Bestie Style',
    descMy: 'Messenger/Viber မှာ သူငယ်ချင်းကို Voice Note ပို့ပြောနေသလို သဘာဝအကျဆုံး ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'skincare_makeup', 'food_beverage'],
    aiDirectionHint:
      'Sound 100% like an unscripted spoken Burmese voice message sent to a best friend ("ဟဲ့ ငါဝယ်ထားတာလေး ရောက်လာပြီ သိလား"), spontaneous, warm, and super authentic.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'Voice Note ပို့ပြောသလို လုံးဝသဘာဝကျပြီး ချစ်စရာကောင်း',
      styleInstructionSeed:
        'Speak in completely unpolished, spontaneous, intimate best-friend Myanmar like recording a quick enthusiastic voice note.',
    },
  },
  {
    id: 'vo_hr_regret_not_buying_two',
    number: 169,
    name: '"Only Regret Is Not Buying Two"',
    descMy: 'တစ်ခုတည်းမှာမိတာပဲ နောင်တရတယ် နောက်တစ်ခုထပ်ယူထားသင့်တယ် Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['clothing_apparel', 'food_beverage', 'home_kitchen', 'skincare_makeup'],
    aiDirectionHint:
      'Open playfully with "ဒီပစ္စည်းဝယ်ပြီး နောင်တရတာတစ်ခုပဲရှိတယ်... တစ်ခုတည်းမှာမိတာ", highlight why one is not enough, and suggest checking colors/options in the basket.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'ပျော်ရွှင်ဟာသနှောပြီး တကယ်သဘောကျနေတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in bright, playful, genuinely thrilled Myanmar with a warm comedic beat on the opening "regret" twist.',
    },
  },
  {
    id: 'vo_hr_gift_recipient_reaction',
    number: 170,
    name: '"Bought as Gift, Kept One Myself"',
    descMy: 'သူများကိုလက်ဆောင်ပေးဖို့ဝယ်ရင်း ကောင်းလွန်းလို့ ကိုယ့်အတွက်ပါယူလိုက်ရတဲ့ Review',
    category: 'honest_review',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Tell the charming story of ordering this as a gift, seeing how nice it actually looks/works in person, and immediately grabbing a second one for yourself.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'ချစ်စရာဇာတ်လမ်းလေး ပြန်ပြောပြသလို နွေးထွေးပျော်ရွှင်',
      styleInstructionSeed:
        'Speak in warm, charming, lighthearted Myanmar as if sharing a funny real-life shopping confession.',
    },
  },
  {
    id: 'vo_hr_budget_smart_review',
    number: 171,
    name: 'Budget-Conscious Smart Verdict',
    descMy: 'ပိုက်ဆံချွေတာသုံးတတ်သူတွေအတွက် တကယ်ဝယ်သင့်မသင့် တွက်ချက် Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Speak directly to budget-smart Myanmar shoppers who think twice before clicking checkout; highlight lasting utility and fair everyday pricing with honest practicality.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'ပိုက်ဆံတန်ဖိုးသိသူချင်း စကားပြောသလို လက်တွေ့ကျပြီး ဖော်ရွေ',
      styleInstructionSeed:
        'Speak in sensible, friendly, grounded Myanmar focusing on smart everyday spending without pressure.',
    },
  },
  {
    id: 'vo_hr_quality_control_check',
    number: 172,
    name: 'Detail-Oriented Quality Inspection',
    descMy: 'ချုပ်ရိုး၊ ဇစ်၊ ပစ္စည်းသားနဲ့ Finishing အသေးစိတ်ကို တစ်ချက်ချင်းစစ်ပြ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['bags_accessories', 'clothing_apparel', 'footwear_sneakers', 'tech_gadget'],
    aiDirectionHint:
      'Walk cleanly through 2–3 physical quality checkpoints (finish, seams, stability, smooth operation) like inspecting the item up close in your hands.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'အသေးစိတ်စစ်ဆေးပြနေသလို ကြည်လင်တိကျပြီး စိတ်ချရ',
      styleInstructionSeed:
        'Speak in crisp, attentive, trustworthy Myanmar with clear articulation on every physical quality detail.',
    },
  },
  {
    id: 'vo_hr_real_comment_answer',
    number: 173,
    name: 'Real Buyer Comment Honest Answer',
    descMy: 'ဝယ်သူတွေအမေးများဆုံး Comment မေးခွန်းတစ်ခုကို တိုက်ရိုက်အမှန်အတိုင်းဖြေ Review',
    category: 'honest_review',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'clothing_apparel', 'home_kitchen'],
    aiDirectionHint:
      'Open by repeating the #1 real question buyers always ask in comments about this type of item, answer it directly with real experience, and point kindly to the basket.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'မေးခွန်းလာမေးတဲ့သူကို စိတ်ရှည်ဖော်ရွေစွာ ပြန်ဖြေပေးဟန်',
      styleInstructionSeed:
        'Speak in helpful, conversational, direct Myanmar as if kindly replying to a viewer\'s comment on your video.',
    },
  },
  {
    id: 'vo_hr_replaced_my_old_fave',
    number: 174,
    name: '"Replaced My Old Favorite Brand"',
    descMy: 'အရင်နှစ်ချီသုံးလာတဲ့ အကြိုက်ဆုံးပစ္စည်းနေရာမှာ ဒါလေးအစားဝင်သွားတဲ့ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry', 'tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Explain sincerely that you used to be loyal to another everyday staple, until this product quietly beat it in comfort, convenience, or results (without naming rival trademarks).',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'တကယ်စိတ်ပြောင်းသွားလောက်အောင် သဘောကျတဲ့ တည်ငြိမ်လေသံ',
      styleInstructionSeed:
        'Speak in authentic, persuasive yet calm Myanmar conveying genuine surprise that a new favorite won you over.',
    },
  },
  {
    id: 'vo_hr_no_sponsor_energy',
    number: 175,
    name: 'Unfiltered Non-Sponsored Energy',
    descMy: 'ကြော်ငြာဆန်တဲ့စကားလုံး လုံးဝမသုံးဘဲ သာမန်ဝယ်သုံးသူတစ်ယောက်လို Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'food_beverage', 'clothing_apparel'],
    aiDirectionHint:
      'Strictly avoid marketing buzzwords; use raw everyday spoken Myanmar like an ordinary shopper leaving a helpful video review for fellow buyers.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'ကြော်ငြာမဆန်ဘဲ သာမန်ဝယ်သူတစ်ယောက် စကားပြောသလို ရိုးရှင်း',
      styleInstructionSeed:
        'Speak in completely plain, down-to-earth, natural Myanmar with zero promotional inflection or announcer polish.',
    },
  },
  {
    id: 'vo_hr_honest_comparison_two',
    number: 176,
    name: 'Side-by-Side Honest Pick',
    descMy: 'ရွေးစရာ ၂ မျိုးကြား ချီတုံချတုံဖြစ်နေသူတွေအတွက် ဘာကြောင့်ဒါရွေးသင့်လဲ Review',
    category: 'honest_review',
    bestForSubtypes: ['tech_gadget', 'skincare_makeup', 'bags_accessories', 'home_kitchen'],
    aiDirectionHint:
      'Help undecided buyers comparing two common styles/options by clearly explaining what makes this particular choice easier and smarter for daily Myanmar use.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'ရွေးရခက်နေသူကို ရှင်းရှင်းလင်းလင်း လမ်းညွှန်ပေးဟန်',
      styleInstructionSeed:
        'Speak in clear, structured, helpful conversational Myanmar guiding an undecided friend toward the right pick.',
    },
  },
  {
    id: 'vo_hr_weekend_test_recap',
    number: 177,
    name: 'Weekend Outing Real-World Recap',
    descMy: 'ပိတ်ရက်အပြင်သွားတုန်း တကယ်ယူသုံး/ဝတ်သွားပြီး ပြန်ပြောပြတဲ့ Real-World Review',
    category: 'honest_review',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'bags_accessories', 'fragrance_jewelry'],
    aiDirectionHint:
      'Recap how the item performed during a real weekend cafe trip, shopping walk, or outing — highlighting comfort, photos, and practical convenience.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ပိတ်ရက်အပြင်သွားအတွေ့အကြုံ ပြန်ပြောသလို ပေါ့ပါးပျော်ရွှင်',
      styleInstructionSeed:
        'Speak in breezy, cheerful conversational Myanmar as if recapping a fun weekend outing and the item that stood out.',
    },
  },
  {
    id: 'vo_hr_small_detail_big_win',
    number: 178,
    name: '"Tiny Feature That Won Me Over"',
    descMy: 'အကြီးကြီးမဟုတ်ပေမယ့် သုံးရအရမ်းအဆင်ပြေသွားစေတဲ့ အသေးစိတ်လေး ချီးကျူး Review',
    category: 'honest_review',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'bags_accessories', 'clothing_apparel'],
    aiDirectionHint:
      'Spotlight one thoughtful small convenience (easy-clean part, pocket placement, smooth closure, lightweight feel) that turns an ordinary item into a daily favorite.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'အသေးစိတ်လေးကို သဘောကျနှစ်သက်တဲ့ နွေးထွေးကြည်လင်လေသံ',
      styleInstructionSeed:
        'Speak in warm, appreciative conversational Myanmar highlighting a thoughtful little design detail with genuine delight.',
    },
  },
  {
    id: 'vo_hr_friend_borrowed_kept',
    number: 179,
    name: '"My Friend Tried It & Ordered Too"',
    descMy: 'သူငယ်ချင်းက ခဏယူစမ်းကြည့်ရုံနဲ့ ချက်ချင်းလိုက်မှာသွားရတဲ့ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry', 'food_beverage', 'tech_gadget'],
    aiDirectionHint:
      'Tell the relatable mini-story of a friend borrowing or sampling your product once and immediately asking for the yellow basket link on the spot.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'သူငယ်ချင်းနဲ့အဖြစ်အပျက်ကို ပျော်ပျော်ပါးပါး ပြန်ပြောပြဟန်',
      styleInstructionSeed:
        'Speak in lively, amused, friendly Myanmar like laughing about how fast your friend got hooked after one try.',
    },
  },
  {
    id: 'vo_hr_trusted_bestie_master_50',
    number: 180,
    name: 'Ultimate Trusted Friend Review #50',
    descMy: 'ရိုးသားမှု + လက်တွေ့အတွေ့အကြုံ + စေတနာပါတဲ့ CTA အပြည့်အစုံ Bestie Review #50',
    category: 'honest_review',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'skincare_makeup', 'home_kitchen'],
    aiDirectionHint:
      'Deliver the gold-standard honest friend review in natural Myanmar: warm candid opening -> real hands-on proof & balanced honesty -> helpful no-pressure pointer to the yellow basket.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'ရင်းနှီးယုံကြည်စိတ်ချရဆုံး သူငယ်ချင်းကောင်း Review လေသံ',
      styleInstructionSeed:
        'Speak in ultra-natural, warm, trustworthy conversational Myanmar that feels 100% like an honest close friend recommending a genuinely great find.',
    },
  },
];
