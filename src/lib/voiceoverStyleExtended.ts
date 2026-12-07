import type { VoiceoverScriptStyle } from './voiceoverStyleLibrary';

export type ExtendedVoiceoverStyleId =
  | 'vo_fabric_breathable_test'
  | 'vo_body_flattering_fit'
  | 'vo_one_piece_three_ways'
  | 'vo_office_to_dinner'
  | 'vo_ootd_mirror_tryon'
  | 'vo_no_iron_wrinkle_free'
  | 'vo_colorway_size_guide'
  | 'vo_korean_cafe_look'
  | 'vo_streetwear_sneaker_drip'
  | 'vo_capsule_closet_staple'
  | 'vo_humid_non_sticky'
  | 'vo_sensitive_skin_gentle'
  | 'vo_lazy_skincare_hack'
  | 'vo_makeup_wear_test'
  | 'vo_glass_skin_dewy'
  | 'vo_scent_compliment_story'
  | 'vo_hair_salon_at_home'
  | 'vo_workday_wellness_boost'
  | 'vo_bedtime_wind_down'
  | 'vo_clean_ingredient_spotlight'
  | 'vo_small_room_space_saver'
  | 'vo_kitchen_lazy_chef'
  | 'vo_satisfying_clean_organize'
  | 'vo_desk_wfh_setup'
  | 'vo_battery_travel_tech'
  | 'vo_audio_sound_immersion'
  | 'vo_smart_home_wow'
  | 'vo_pet_parent_cute'
  | 'vo_pet_mess_rescue'
  | 'vo_cafe_at_home_drink'
  | 'vo_payday_treat_yourself'
  | 'vo_hot_summer_survival'
  | 'vo_rainy_season_must_have'
  | 'vo_festival_holiday_glow'
  | 'vo_double_day_sale'
  | 'vo_couple_partner_gift'
  | 'vo_parents_family_gift'
  | 'vo_student_dorm_budget'
  | 'vo_office_worker_survival'
  | 'vo_weekend_packing_list'
  | 'vo_live_seller_energy'
  | 'vo_five_star_crowd_proof'
  | 'vo_bestseller_restock_alert'
  | 'vo_comment_reply_script'
  | 'vo_bundle_save_combo'
  | 'vo_under_budget_steal'
  | 'vo_risk_free_reassurance'
  | 'vo_fast_visual_sync'
  | 'vo_silent_caption_companion'
  | 'vo_signature_flagship_100';

export const EXTENDED_VOICEOVER_SCRIPT_STYLES: VoiceoverScriptStyle[] = [
  // 6. Fashion & Outfit Voiceovers (51 - 60)
  {
    id: 'vo_fabric_breathable_test',
    number: 51,
    name: 'Fabric Feel & Breathable Test',
    descMy: 'အထည်သား အေးမြမှု၊ ချွေးစုပ်မှုနဲ့ ပူတဲ့ရာသီဥတုမှာ ဝတ်ရသက်သာပုံ ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel'],
    aiDirectionHint:
      'Focus specifically on fabric hand-feel, airy breathability, non-see-through comfort, and how cool it feels in Myanmar/Thailand heat.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'အထည်သား ပေါ့ပါးအေးမြမှုကို နူးညံ့သဘာဝကျကျ ဖော်ပြဟန်',
      styleInstructionSeed:
        'Speak in breezy, tactile, reassuring conversational Myanmar, conveying relief and comfort when describing cool breathable fabric feel.',
    },
  },
  {
    id: 'vo_body_flattering_fit',
    number: 52,
    name: 'Body-Flattering Cut & Fit',
    descMy: 'ခန္ဓာကိုယ်ပုံစံ ပိုလှပိုသွယ်မြင်စေတဲ့ Cutting နဲ့ Fit အကြောင်း ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel'],
    aiDirectionHint:
      'Highlight how the waist/shoulder/drape cutting naturally flatters body proportions and boosts confidence without feeling tight or stiff.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'ယုံကြည်မှုရှိပြီး သူငယ်ချင်းကို အကြံပေးသလို ဖော်ရွေသွက်လက်',
      styleInstructionSeed:
        'Speak in warm, flattering, confident spoken Myanmar like a friendly stylist excitedly pointing out how clean the tailoring and fit look.',
    },
  },
  {
    id: 'vo_one_piece_three_ways',
    number: 53,
    name: '1 Piece, 3 Outfit Ways',
    descMy: 'တစ်ထည်တည်းနဲ့ စတိုင် ၃ မျိုး တွဲဝတ်လို့ရကြောင်း Styling ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Walk smoothly through 3 quick outfit pairings (casual day, cafe outing, neat office/evening) showing maximum wardrobe versatility from this single item.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'Styling စတိုင်တစ်မျိုးချင်း သွက်သွက်လက်လက် ရှင်းပြဟန်',
      styleInstructionSeed:
        'Speak in upbeat, stylish, rhythmic conversational Myanmar with lively transitions as you describe each effortless outfit pairing.',
    },
  },
  {
    id: 'vo_office_to_dinner',
    number: 54,
    name: 'Office-to-Dinner Wardrobe',
    descMy: 'ရုံးသွားလည်းရ ညနေအပြင်ထွက်လည်းလှတဲ့ နေရာစုံဝတ်စုံ ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories'],
    aiDirectionHint:
      'Pitch how polished and smart-casual this piece looks at work all day and still feels effortlessly chic for evening dinner or hangout.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Kore',
      temperature: 0.8,
      paceMy: 'သပ်ရပ်ခန့်ညားပြီး Smart Casual ခံစားမှုပေးသော လေသံ',
      styleInstructionSeed:
        'Speak in polished, poised, modern-professional Myanmar with smooth assured warmth and tidy phrasing.',
    },
  },
  {
    id: 'vo_ootd_mirror_tryon',
    number: 55,
    name: 'OOTD Mirror Try-On Chat',
    descMy: 'မှန်ရှေ့မှာ ဝတ်ကြည့်ရင်း တိုက်ရိုက် Review ပြောပြတဲ့ Try-On ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'bags_accessories'],
    aiDirectionHint:
      'Sound like you just stepped in front of the mirror wearing it—commenting naturally on length, movement, sleeve/hem feel, and overall vibe.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Aoede',
      temperature: 1.1,
      paceMy: 'မှန်ရှေ့ဝတ်ကြည့်ရင်း တိုက်ရိုက်စကားပြောနေသလို လတ်ဆတ်',
      styleInstructionSeed:
        'Speak in spontaneous, friendly, expressive Myanmar like chatting directly to the camera during a mirror try-on haul.',
    },
  },
  {
    id: 'vo_no_iron_wrinkle_free',
    number: 56,
    name: 'No-Iron Wrinkle-Free Win',
    descMy: 'မီးပူတိုက်စရာမလိုဘဲ အမြဲသပ်ရပ်နေတဲ့ အလုပ်ရှုပ်သက်သာ ဖက်ရှင်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel'],
    aiDirectionHint:
      'Appeal directly to people who hate ironing or rush out in the morning—emphasizing easy-care neatness straight from hanger or suitcase.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'လက်တွေ့ကျပြီး အလုပ်ရှုပ်သက်သာကြောင်း ဖော်ရွေစွာပြောဟန်',
      styleInstructionSeed:
        'Speak in practical, relieved, friendly conversational Myanmar with light relatable humor about skipping ironing on busy mornings.',
    },
  },
  {
    id: 'vo_colorway_size_guide',
    number: 57,
    name: 'Colorway & Size Honest Guide',
    descMy: 'ဘယ်အရောင်က အသားပိုဖြူစေပြီး Size ဘယ်လိုရွေးသင့်လဲ လမ်းညွှန်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers'],
    aiDirectionHint:
      'Remove online-shopping hesitation by sharing helpful color-tone flattering tips and simple sizing reassurance before directing viewers to check options in the basket.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'အရောင်နဲ့ Size ရွေးရလွယ်အောင် ရှင်းရှင်းလင်းလင်း လမ်းညွှန်ဟန်',
      styleInstructionSeed:
        'Speak in clear, helpful, reassuring Myanmar like a thoughtful shop advisor guiding a buyer to pick the right shade and fit.',
    },
  },
  {
    id: 'vo_korean_cafe_look',
    number: 58,
    name: 'Korean / Cafe Aesthetic Look',
    descMy: 'ကော်ဖီဆိုင်သွား ဓာတ်ပုံရိုက်ရင် ကိုရီးယားဆန်ဆန် လှထွက်စေမယ့် Vibe ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories'],
    aiDirectionHint:
      'Paint the charming cafe-date and photo-ready Korean minimalist aesthetic—soft silhouette, clean colors, effortless photogenic charm.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.9,
      paceMy: 'နူးညံ့ချစ်စရာကောင်းပြီး Cafe Aesthetic Vibe ပေါ်လွင်',
      styleInstructionSeed:
        'Speak in soft, charming, breezy aesthetic Myanmar evoking a sunny weekend cafe date and effortless Korean-style photos.',
    },
  },
  {
    id: 'vo_streetwear_sneaker_drip',
    number: 59,
    name: 'Streetwear & Sneaker Drip',
    descMy: 'Streetwear/ဖိနပ် စတိုင်မိုက်မိုက် လူငယ် Drip Energy နဲ့ ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['footwear_sneakers', 'clothing_apparel', 'bags_accessories'],
    aiDirectionHint:
      'Deliver cool, confident street-style energy highlighting bold silhouette, attitude, and effortless street-cred pairing.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Fenrir',
      temperature: 1.2,
      paceMy: 'Street Style ဆန်ဆန် ခပ်မိုက်မိုက် သွက်လက်',
      styleInstructionSeed:
        'Speak in cool, rhythmic, upbeat urban Myanmar with effortless streetwear confidence and crisp energetic phrasing.',
    },
  },
  {
    id: 'vo_capsule_closet_staple',
    number: 60,
    name: 'Capsule Closet Staple',
    descMy: 'ဘယ်အချိန်ထုတ်ဝတ်ဝတ် ခေတ်မတိမ်တဲ့ ဗီရိုထဲမရှိမဖြစ် အထည်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Emphasize timeless minimal design that never goes out of trend and earns endless re-wears season after season.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'တည်ငြိမ်နွေးထွေးပြီး Minimalist ဖက်ရှင်ခံစားမှု',
      styleInstructionSeed:
        'Speak in calm, tasteful, warm conversational Myanmar highlighting timeless wardrobe simplicity and long-term value.',
    },
  },

  // 7. Beauty, Skincare & Wellness (61 - 70)
  {
    id: 'vo_humid_non_sticky',
    number: 61,
    name: 'Humid Weather Non-Sticky Proof',
    descMy: 'ပူအိုက်စိုစွတ်ရာသီဥတုမှာ စေးကပ်မနေဘဲ ပေါ့ပါးပုံ ပြောဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Speak directly to humid Southeast Asian weather struggles—zero heavy greasy feel, fast-absorbing comfort, fresh breathable finish all day.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'လန်းဆန်းပေါ့ပါးပြီး လက်တွေ့အဆင်ပြေကြောင်း ကြည်လင်စွာပြောဟန်',
      styleInstructionSeed:
        'Speak in fresh, light, relieved conversational Myanmar emphasizing weightless non-sticky comfort in warm humid weather.',
    },
  },
  {
    id: 'vo_sensitive_skin_gentle',
    number: 62,
    name: 'Sensitive Skin Gentle Care',
    descMy: 'အသားအရေ Sensitive ဖြစ်သူတွေအတွက် ညင်သာစိတ်ချရပုံ အေးဆေးပြောဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Use calm, empathetic, gentle phrasing focusing on mild soothing daily comfort without making medical/dermatological cure claims.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'နူးညံ့စိတ်ချရပြီး စာနာနားလည်သော အေးဆေးလေသံ',
      styleInstructionSeed:
        'Speak in gentle, soothing, reassuring Myanmar with soft empathy and calm trustworthy warmth.',
    },
  },
  {
    id: 'vo_lazy_skincare_hack',
    number: 63,
    name: '3-Step Lazy Skincare Hack',
    descMy: 'အဆင့်များများမလိမ်းချင်သူတွေအတွက် တစ်ခုတည်းနဲ့ မြန်မြန်လှနည်း',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Relate playfully to busy or lazy mornings/nights where you just want one effortless step that keeps skin looking neat and hydrated.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'ပေါ့ပါးရင်းနှီးပြီး လွယ်ကူမြန်ဆန်ကြောင်း သွက်လက်စွာပြောဟန်',
      styleInstructionSeed:
        'Speak in relatable, cheerful, easygoing conversational Myanmar with light playful warmth about simplifying skincare.',
    },
  },
  {
    id: 'vo_makeup_wear_test',
    number: 64,
    name: 'Makeup Wear-Test & Shade Check',
    descMy: 'အရောင်ထွက်ပုံ၊ ကြာရှည်ခံပုံနဲ့ တစ်နေကုန် မျက်နှာမကွက်ပုံ Review ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Review pigment payoff, blendability, natural skin-tone flattering shade, and all-day staying power in authentic Burmese creator speech.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'Beauty Creator လို တိကျသွက်လက်ပြီး အရောင်ခံစားချက်ပေါ်လွင်',
      styleInstructionSeed:
        'Speak in bright, articulate beauty-reviewer Myanmar with lively excitement about color payoff and smooth wear.',
    },
  },
  {
    id: 'vo_glass_skin_dewy',
    number: 65,
    name: 'Glass Skin Dewy Finish',
    descMy: 'မှန်လိုကြည်လင်စိုပြေတဲ့ Glass Skin ခံစားမှုကို နူးညံ့စွာဖော်ပြဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Highlight luminous, bouncy, hydrated dewy glow visually and sensorially with clean, uplifting Burmese wording.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Despina',
      temperature: 0.9,
      paceMy: 'ကြည်လင်တောက်ပပြီး နူးညံ့သိမ်မွေ့သော Beauty Mood',
      styleInstructionSeed:
        'Speak in radiant, silky, calm conversational Myanmar highlighting fresh hydrated glow and delicate elegance.',
    },
  },
  {
    id: 'vo_scent_compliment_story',
    number: 66,
    name: 'Scent Trail & Compliment Story',
    descMy: 'ရေမွှေး/Mist ဆွတ်သွားတိုင်း ဘေးကလူတွေ ဘာရေမွှေးလဲမေးခံရတဲ့ ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['fragrance_jewelry', 'skincare_makeup'],
    aiDirectionHint:
      'Describe the unforgettable mood of the fragrance—clean, soft, romantic, or chic—and the real-life feeling of people asking what scent you are wearing.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'ဆွဲဆောင်မှုရှိပြီး ချိုမြိန်နူးညံ့သော ရနံ့ခံစားချက်လေသံ',
      styleInstructionSeed:
        'Speak in alluring, smooth, warm conversational Myanmar with gentle delight when sharing how people compliment the scent.',
    },
  },
  {
    id: 'vo_hair_salon_at_home',
    number: 67,
    name: 'Hair Salon Glow at Home',
    descMy: 'ဆိုင်သွားစရာမလိုဘဲ အိမ်မှာတင် ဆံပင်ပျော့ပျောင်းတောက်ပစေတဲ့ ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Focus on silky smoothness, easy detangling, fresh scent, and salon-like bounce achieved right at home on a friendly budget.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'လန်းဆန်းချောမွေ့ပြီး ကျေနပ်ပျော်ရွှင်သော လေသံ',
      styleInstructionSeed:
        'Speak in breezy, delighted conversational Myanmar highlighting silky soft hair and effortless at-home care.',
    },
  },
  {
    id: 'vo_workday_wellness_boost',
    number: 68,
    name: 'Busy Workday Wellness Boost',
    descMy: 'အလုပ်များပင်ပန်းနေသူတွေ နေ့တိုင်း လန်းဆန်းသက်သာစေမယ့် ကျန်းမာရေးဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['wellness_fitness', 'food_beverage'],
    aiDirectionHint:
      'Speak empathetically to tired office/shift workers needing an easy daily wellness habit—staying realistic and avoiding medical cure claims.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'ဂရုစိုက်နွေးထွေးပြီး ယုံကြည်စိတ်ချရသော ကျန်းမာရေးလမ်းညွှန်ဟန်',
      styleInstructionSeed:
        'Speak in warm, grounded, caring conversational Myanmar like a supportive friend encouraging simple daily self-care.',
    },
  },
  {
    id: 'vo_bedtime_wind_down',
    number: 69,
    name: 'Bedtime Wind-Down Ritual',
    descMy: 'ညအိပ်ရာမဝင်ခင် စိတ်ရောကိုယ်ပါ အနားယူဖြေလျှော့တဲ့ ညင်သာဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['wellness_fitness', 'skincare_makeup', 'home_kitchen'],
    aiDirectionHint:
      'Create a tranquil late-evening atmosphere—slow, cozy, comforting spoken Burmese that helps viewers picture unwinding before sleep.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Sulafat',
      temperature: 0.7,
      paceMy: 'ညဘက် အနားယူသလို နှေးညင်သာ စိတ်အေးချမ်း',
      styleInstructionSeed:
        'Speak in hushed, tranquil, comforting evening Myanmar with slow soothing pacing and peaceful pauses.',
    },
  },
  {
    id: 'vo_clean_ingredient_spotlight',
    number: 70,
    name: 'Clean Ingredient Spotlight',
    descMy: 'ပါဝင်ပစ္စည်းကောင်းမွန်ပုံကို နားလည်လွယ်အောင် ရှင်းပြယုံကြည်စေဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'food_beverage'],
    aiDirectionHint:
      'Translate key ingredients or formulation highlights into simple everyday Burmese so shoppers immediately understand why it feels good.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.8,
      paceMy: 'အချက်အလက်ရှင်းလင်းပြီး ယုံကြည်ရသော ကျွမ်းကျင်သူလေသံ',
      styleInstructionSeed:
        'Speak in clear, informative, trustworthy spoken Myanmar explaining product highlights calmly and simply.',
    },
  },

  // 8. Home, Kitchen, Tech & Pets (71 - 80)
  {
    id: 'vo_small_room_space_saver',
    number: 71,
    name: 'Small Room Space-Saver',
    descMy: 'အခန်းကျဉ်း/Condo လေးကို ချက်ချင်း သပ်ရပ်ကျယ်ဝန်းသွားစေတဲ့ ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen'],
    aiDirectionHint:
      'Speak directly to apartment, condo, or dorm residents wanting clutter-free neat space in seconds with clever storage/organization.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'သပ်ရပ်အဆင်ပြေသွားကြောင်း သွက်လက်ဖော်ရွေစွာ ပြောဟန်',
      styleInstructionSeed:
        'Speak in bright, practical, satisfied conversational Myanmar celebrating clever small-space organization.',
    },
  },
  {
    id: 'vo_kitchen_lazy_chef',
    number: 72,
    name: 'Kitchen Lazy Chef Shortcut',
    descMy: 'ဟင်းချက်ရတာ ပိုမြန်ပိုလွယ်ပြီး ဆေးကြောရသက်သာစေတဲ့ မီးဖိုချောင်ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Show how effortless cooking, prepping, or cleaning becomes with this kitchen helper—friendly, relatable, zero fuss.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Puck',
      temperature: 1.0,
      paceMy: 'မီးဖိုချောင်အလုပ် လွယ်ကူမြန်ဆန်ကြောင်း ပေါ့ပါးဖော်ရွေ',
      styleInstructionSeed:
        'Speak in warm, lively, practical conversational Myanmar with light humor about making everyday cooking and cleanup effortless.',
    },
  },
  {
    id: 'vo_satisfying_clean_organize',
    number: 73,
    name: 'Satisfying Clean & Organize',
    descMy: 'ရှုပ်ပွနေရာကနေ မျက်စိအေးအောင် သပ်ရပ်သွားတဲ့ စိတ်ချမ်းသာဖွယ် ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen'],
    aiDirectionHint:
      'Tap into the deeply satisfying visual relief of turning a messy corner or stain into spotless clean perfection.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'စိတ်အေးချမ်းသပ်ရပ်မှုကို ကျေနပ်ပီတိဖြင့် ပြောပြဟန်',
      styleInstructionSeed:
        'Speak in calm, deeply satisfied, soothing conversational Myanmar capturing the peaceful joy of a neat spotless home.',
    },
  },
  {
    id: 'vo_desk_wfh_setup',
    number: 74,
    name: 'Desk & Work-From-Home Setup',
    descMy: 'စားပွဲ/အလုပ်ခွင် ပိုမိုက်ပိုအာရုံစိုက်လို့ကောင်းအောင် ပြင်ဆင်ပြောဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Highlight aesthetic desk upgrade, ergonomics, tidy cables, or smoother daily focus for laptops, phones, and WFH setups.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'ခေတ်မီသေသပ်ပြီး Desk Setup ခံစားမှုပေးသော လေသံ',
      styleInstructionSeed:
        'Speak in clean, modern, focused conversational Myanmar like a sleek desk-setup creator showcasing a favorite workspace upgrade.',
    },
  },
  {
    id: 'vo_battery_travel_tech',
    number: 75,
    name: 'Battery & Travel Tech Proof',
    descMy: 'ဘက်ထရီခံမှု၊ ပေါ့ပါးမှုနဲ့ အပြင်သွားတိုင်း မရှိမဖြစ် Tech Demo ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget'],
    aiDirectionHint:
      'Emphasize pocket portability, reliable power/performance on the move, and zero battery/cable anxiety when heading out.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'တိကျသွက်လက်ပြီး လက်တွေ့အသုံးဝင်ကြောင်း ယုံကြည်စိတ်ချရ',
      styleInstructionSeed:
        'Speak in crisp, confident, practical tech-creator Myanmar focusing on everyday convenience and portability.',
    },
  },
  {
    id: 'vo_audio_sound_immersion',
    number: 76,
    name: 'Audio & Sound Immersion',
    descMy: 'အသံကြည်လင်မှု၊ Bass နဲ့ Noise Isolation ခံစားချက် ပေါ်လွင်စေဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget'],
    aiDirectionHint:
      'Describe rich crisp audio clarity, comfortable fit, and blocking out noisy commutes or cafés for pure music and call enjoyment.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'အသံအရည်အသွေး ကောင်းမွန်မှုကို ချောမွေ့ခန့်ညားစွာ ဖော်ပြဟန်',
      styleInstructionSeed:
        'Speak in smooth, rich, immersive spoken Myanmar with crisp studio clarity conveying deep audio satisfaction.',
    },
  },
  {
    id: 'vo_smart_home_wow',
    number: 77,
    name: 'Smart Home Gadget Wow',
    descMy: 'ခလုတ်တစ်ချက်နှိပ်ရုံနဲ့ အိမ်အလုပ်သက်သာသွားတဲ့ Smart Gadget ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Open with amazement at how clever and effortless this smart helper works, turning a chore into a one-tap breeze.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'အံ့ဩတက်ကြွပြီး Smart ဖြစ်ကြောင်း သွက်လက်စွာ ပြောဟန်',
      styleInstructionSeed:
        'Speak in lively, impressed, upbeat conversational Myanmar like discovering a genius smart-home hack.',
    },
  },
  {
    id: 'vo_pet_parent_cute',
    number: 78,
    name: 'Pet Parent Cute Reaction',
    descMy: 'ခွေးလေး/ကြောင်လေး ဘယ်လောက်သဘောကျလဲ ချစ်စဖွယ်ပြောပြဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['pet_care'],
    aiDirectionHint:
      'Speak like an adoring Burmese pet parent sharing how happy, cozy, or obsessed your cat/dog is with this product.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Sulafat',
      temperature: 1.1,
      paceMy: 'ချစ်စဖွယ် နွေးထွေးပျော်ရွှင်သော Pet Parent လေသံ',
      styleInstructionSeed:
        'Speak in affectionate, joyful, playful Myanmar like a proud pet parent melting over how much their furry friend loves this item.',
    },
  },
  {
    id: 'vo_pet_mess_rescue',
    number: 79,
    name: 'Pet Hair & Mess Rescue',
    descMy: 'အိမ်မွေးတိရစ္ဆာန်အမွေး/အနံ့/အညစ်အကြေး ဖြေရှင်းပေးတဲ့ လက်တွေ့ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['pet_care', 'home_kitchen'],
    aiDirectionHint:
      'Address real pet-home headaches (fur on sofas, odors, messy feeding/grooming) and show how cleanly this product saves the day.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'Pet ပိုင်ရှင်အချင်းချင်း အခက်အခဲဖြေရှင်းနည်း မျှဝေဟန်',
      styleInstructionSeed:
        'Speak in relatable, practical, relieved conversational Myanmar tailored to pet owners keeping their home clean and fresh.',
    },
  },
  {
    id: 'vo_cafe_at_home_drink',
    number: 80,
    name: 'Cafe-at-Home Drink Ritual',
    descMy: 'ဆိုင်သွားဝယ်စရာမလိုဘဲ အိမ်မှာတင် ကော်ဖီ/မုန့် အရသာရှိရှိလုပ်သောက်ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['food_beverage', 'home_kitchen'],
    aiDirectionHint:
      'Paint a cozy, delicious cafe-at-home moment saving daily coffee-shop money while enjoying rich aroma and taste right in your kitchen.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'ကော်ဖီဆိုင်လို နွေးထွေးမွှေးပျံ့ ခံစားမှုပေးသော လေသံ',
      styleInstructionSeed:
        'Speak in warm, cozy, inviting conversational Myanmar evoking freshly brewed drinks and relaxing cafe vibes at home.',
    },
  },

  // 9. Seasonal, Payday & Gifting (81 - 90)
  {
    id: 'vo_payday_treat_yourself',
    number: 81,
    name: 'Payday Treat Yourself',
    descMy: 'လစာထုတ်ရက်မှာ တစ်လလုံးပင်ပန်းခဲ့သမျှ ကိုယ့်ကိုယ်ကို ဆုချဖို့ပြောဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['clothing_apparel', 'fragrance_jewelry', 'bags_accessories', 'general_product'],
    aiDirectionHint:
      'Celebrate payday energy warmly—you worked hard all month, so treating yourself to this affordable little upgrade feels completely deserved.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.1,
      paceMy: 'လစာထုတ်ရက် ပျော်ရွှင်တက်ကြွပြီး ကိုယ့်ကိုယ်ကို ဆုချချင်စိတ်ဖြစ်စေ',
      styleInstructionSeed:
        'Speak in cheerful, celebratory, encouraging conversational Myanmar with warm playful payday excitement.',
    },
  },
  {
    id: 'vo_hot_summer_survival',
    number: 82,
    name: 'Hot Summer Survival Pick',
    descMy: 'နွေရာသီအပူဒဏ်ကို အေးအေးဆေးဆေး ကျော်ဖြတ်ဖို့ မရှိမဖြစ် ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'tech_gadget', 'food_beverage'],
    aiDirectionHint:
      'Tap straight into intense Myanmar/Thailand hot-season weather and show how refreshing, cooling, or heat-proof this item is.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'အပူဒဏ်ကနေ သက်သာစေမယ့် လန်းဆန်းသွက်လက် လေသံ',
      styleInstructionSeed:
        'Speak in relatable, bright, refreshing spoken Myanmar—start with light heat frustration then shift into cool breezy relief.',
    },
  },
  {
    id: 'vo_rainy_season_must_have',
    number: 83,
    name: 'Rainy Season Must-Have',
    descMy: 'မိုးရာသီ စိုစွတ်မှုနဲ့ အပြင်သွားရခက်ချိန် အသုံးဝင်ဆုံး ပစ္စည်းပြောဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['footwear_sneakers', 'bags_accessories', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Connect to monsoon rain, dampness, or sudden downpours and position this item as the practical rainy-day lifesaver.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'မိုးရာသီအတွက် လက်တွေ့အသုံးဝင်ကြောင်း ဖော်ရွေစွာအကြံပြုဟန်',
      styleInstructionSeed:
        'Speak in cozy, helpful, practical conversational Myanmar like giving a smart rainy-season tip to a friend.',
    },
  },
  {
    id: 'vo_festival_holiday_glow',
    number: 84,
    name: 'Festival & Holiday Glow-Up',
    descMy: 'သီတင်းကျွတ်/သင်္ကြန်/ပွဲတော်ရက်တွေအတွက် ကြိုတင်ပြင်ဆင်ဖို့ ပြောဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'fragrance_jewelry', 'bags_accessories'],
    aiDirectionHint:
      'Evoke festive Myanmar/Thailand holiday excitement—getting outfits, glow, or gifts ready ahead of celebrations and family photos.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.1,
      paceMy: 'ပွဲတော်ရက် ပျော်ရွှင်တက်ကြွပြီး ကြိုတင်ပြင်ဆင်ချင်စရာ လေသံ',
      styleInstructionSeed:
        'Speak in festive, joyful, bright conversational Myanmar full of warm holiday anticipation.',
    },
  },
  {
    id: 'vo_double_day_sale',
    number: 85,
    name: 'Double-Day Sale (11.11 / 12.12)',
    descMy: 'Campaign ဈေးလျှော့ရက်မှာ ခြင်းထဲကြိုထည့်ထားဖို့ အမြန်သတိပေးဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'tech_gadget', 'skincare_makeup'],
    aiDirectionHint:
      'Encourage viewers to add to basket now while campaign deals/vouchers are active, keeping the delivery crisp, helpful, and energetic.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'Sale ရက်အတွက် မြန်မြန်သွက်သွက် အချိန်မီယူဖို့ တက်ကြွ',
      styleInstructionSeed:
        'Speak in brisk, exciting, deal-hunter conversational Myanmar alerting listeners to lock in campaign savings right away.',
    },
  },
  {
    id: 'vo_couple_partner_gift',
    number: 86,
    name: 'Couple & Partner Gift Hint',
    descMy: 'ချစ်သူကို လက်ဆောင်ပေးဖို့ (သို့) ချစ်သူမြင်အောင် Tag ဖို့ ချစ်စရာဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'clothing_apparel', 'tech_gadget'],
    aiDirectionHint:
      'Playfully suggest this as a sweet anniversary/birthday surprise or hint to send the video to a partner—cute, charming, and shareable.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Sulafat',
      temperature: 1.1,
      paceMy: 'ချစ်စရာကောင်းပြီး ချစ်သူကို Share ချင်အောင် ပြုံးရွှင်ပြောဟန်',
      styleInstructionSeed:
        'Speak in sweet, playful, smiling conversational Myanmar with lighthearted romantic charm.',
    },
  },
  {
    id: 'vo_parents_family_gift',
    number: 87,
    name: 'Parents & Family Care Gift',
    descMy: 'မိဘ/အိမ်သားတွေအတွက် အသုံးဝင်ပြီး နွေးထွေးတဲ့ လက်ဆောင်အကြံပြုဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['wellness_fitness', 'home_kitchen', 'food_beverage', 'clothing_apparel'],
    aiDirectionHint:
      'Speak respectfully and warmly about gifting something genuinely useful and comforting for parents, elders, or family at home.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Gacrux',
      temperature: 0.8,
      paceMy: 'မေတ္တာပါပြီး နွေးထွေးယဉ်ကျေးသော မိသားစုလက်ဆောင်လေသံ',
      styleInstructionSeed:
        'Speak in heartfelt, respectful, warm-hearted conversational Myanmar expressing genuine care for family and parents.',
    },
  },
  {
    id: 'vo_student_dorm_budget',
    number: 88,
    name: 'Student & Dorm Budget Pick',
    descMy: 'ကျောင်းသား/အဆောင်နေသူတွေ ဘတ်ဂျက်ချွေတာပြီး တန်အောင်ဝယ်ဖို့ ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'clothing_apparel', 'food_beverage'],
    aiDirectionHint:
      'Connect with students and dorm dwellers—super budget-friendly, space-saving, durable, and practical for everyday campus life.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Leda',
      temperature: 1.1,
      paceMy: 'လူငယ်ကျောင်းသားလို ပေါ့ပါးသွက်လက်ပြီး ဈေးတန်ကြောင်းပြောဟန်',
      styleInstructionSeed:
        'Speak in friendly, youthful, relatable spoken Myanmar like a college student sharing a budget-saving dorm find.',
    },
  },
  {
    id: 'vo_office_worker_survival',
    number: 89,
    name: 'Office Worker Desk Survival',
    descMy: 'ရုံးဝန်ထမ်းတွေ တစ်နေကုန် သက်သောင့်သက်သာရှိစေမယ့် ရုံးသုံးပစ္စည်းဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'wellness_fitness', 'clothing_apparel'],
    aiDirectionHint:
      'Speak directly to 9-to-5 office workers dealing with long hours, aircon chill, desk clutter, or commute fatigue.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'ရုံးဝန်ထမ်းအချင်းချင်း နားလည်စာနာပြီး လက်တွေ့အကြံပေးဟန်',
      styleInstructionSeed:
        'Speak in relatable, friendly, smart conversational Myanmar like a coworker recommending an everyday office lifesaver.',
    },
  },
  {
    id: 'vo_weekend_packing_list',
    number: 90,
    name: 'Weekend Getaway Packing List',
    descMy: 'ပိတ်ရက်ခရီးတိုထွက်ခါနီး အိတ်ထဲမဖြစ်မနေ ထည့်သွားသင့်တဲ့ ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['bags_accessories', 'clothing_apparel', 'skincare_makeup', 'tech_gadget'],
    aiDirectionHint:
      'Frame as an essential travel/staycation packing item—compact, light, photo-ready, and super handy on the road.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ခရီးထွက်ခါနီး ပျော်ရွှင်လန်းဆန်းသော Travel Vibe',
      styleInstructionSeed:
        'Speak in upbeat, breezy, joyful conversational Myanmar capturing the excitement of packing for a weekend trip.',
    },
  },

  // 10. Live-Style, Social Proof & Conversion (91 - 100)
  {
    id: 'vo_live_seller_energy',
    number: 91,
    name: 'Live-Seller High Conversion',
    descMy: 'TikTok Live ရောင်းသူလို သွက်လက်ဖော်ရွေပြီး ဝယ်ချင်စိတ်တက်စေဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'general_product', 'skincare_makeup', 'home_kitchen'],
    aiDirectionHint:
      'Channel the charismatic, welcoming energy of Myanmar\'s best TikTok Live hosts—clear benefit highlights, warm audience connection, and crisp basket CTA.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Zephyr',
      temperature: 1.2,
      paceMy: 'TikTok Live Host လို သွက်လက်ဖော်ရွေ အရောင်းသွက်',
      styleInstructionSeed:
        'Speak in charismatic, energetic, welcoming live-commerce Myanmar with clear lively pacing and warm crowd-engaging enthusiasm.',
    },
  },
  {
    id: 'vo_five_star_crowd_proof',
    number: 92,
    name: '5-Star Review Crowd Proof',
    descMy: 'ဝယ်သူတွေ Review ကောင်းတွေ အများကြီးပေးထားကြောင်း သက်သေပြပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Highlight strong buyer satisfaction and why so many shoppers rave about this exact item without fabricating fake exact statistics.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Gacrux',
      temperature: 0.9,
      paceMy: 'ယုံကြည်စိတ်ချရပြီး သက်သေခိုင်လုံသော Review လေသံ',
      styleInstructionSeed:
        'Speak in confident, trustworthy, reassuring conversational Myanmar highlighting widespread customer satisfaction.',
    },
  },
  {
    id: 'vo_bestseller_restock_alert',
    number: 93,
    name: 'Bestseller Restock Alert',
    descMy: '"ကုန်သွားလို့ စောင့်နေရတဲ့ဟာ ပြန်ဝင်လာပြီနော်!" Restock အသိပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'footwear_sneakers', 'general_product'],
    aiDirectionHint:
      'Open with excited restock energy alerting viewers who missed it earlier that popular options are back in the yellow basket right now.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Fenrir',
      temperature: 1.2,
      paceMy: 'သတင်းကောင်းအမြန်ပြောပြသလို တက်ကြွသွက်လက်',
      styleInstructionSeed:
        'Speak in excited, bright, urgent-friendly spoken Myanmar like immediately texting a friend that a sold-out favorite is back.',
    },
  },
  {
    id: 'vo_comment_reply_script',
    number: 94,
    name: 'Comment Reply Video Script',
    descMy: '"မေးထားကြတဲ့သူတွေအတွက် ပြန်ဖြေပေးလိုက်ပြီနော်" Comment ဖြေဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'tech_gadget', 'general_product'],
    aiDirectionHint:
      'Begin as if replying directly to a viewer comment asking where to get it or how it performs, delivering a super organic authentic answer.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'Comment မေးခွန်းကို ဖော်ရွေရင်းနှီးစွာ ပြန်ဖြေပေးဟန်',
      styleInstructionSeed:
        'Speak in friendly, direct, conversational Myanmar like casually answering a follower\'s comment on TikTok.',
    },
  },
  {
    id: 'vo_bundle_save_combo',
    number: 95,
    name: 'Bundle & Save Combo Pitch',
    descMy: 'နှစ်ခု/အစုံလိုက်ယူရင် ပိုတန်ကြောင်း စမတ်ကျကျ တွဲရောင်းပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'food_beverage', 'home_kitchen'],
    aiDirectionHint:
      'Encourage grabbing two colors/packs or sharing with a friend/family member so shipping and value feel doubly smart.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'တန်အောင်ဝယ်နည်း အကြံကောင်းပေးသလို ဖော်ရွေသွက်လက်',
      styleInstructionSeed:
        'Speak in savvy, helpful, upbeat conversational Myanmar sharing a smart value tip for picking up multiples or colors.',
    },
  },
  {
    id: 'vo_under_budget_steal',
    number: 96,
    name: 'Under-Budget Steal Find',
    descMy: 'ဘတ်ဂျက်အသက်သာဆုံးထဲက အတန်ဆုံးရွေးချယ်မှု ပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'home_kitchen', 'bags_accessories'],
    aiDirectionHint:
      'Frame as an unbeatable budget gem that delivers way more utility or style than its modest price tag suggests.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'တန်လွန်းလို့ အံ့ဩပျော်ရွှင်နေတဲ့ လေသံသွက်သွက်',
      styleInstructionSeed:
        'Speak in bright, enthusiastic, budget-savvy Myanmar highlighting unbelievable value with authentic excitement.',
    },
  },
  {
    id: 'vo_risk_free_reassurance',
    number: 97,
    name: 'Risk-Free First Try Reassurance',
    descMy: 'စမ်းဝယ်ကြည့်လို့ လုံးဝနောင်တမရစေမယ့် ယုံကြည်စိတ်ချမှုပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'tech_gadget', 'wellness_fitness'],
    aiDirectionHint:
      'Calm hesitant first-time online buyers with warm sincerity, clear product expectations, and confident honest reassurance.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'တည်ငြိမ်အေးဆေးပြီး ဝယ်သူစိတ်ချသွားစေမယ့် ယုံကြည်ရလေသံ',
      styleInstructionSeed:
        'Speak in steady, trustworthy, comforting conversational Myanmar that gently dissolves buyer hesitation.',
    },
  },
  {
    id: 'vo_fast_visual_sync',
    number: 98,
    name: 'Fast Visual Sync Voiceover',
    descMy: 'ဗီဒီယိုထဲက ပြကွက်တစ်ခုချင်းစီနဲ့ အတိအကျကိုက်အောင် ညွှန်ပြပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'clothing_apparel', 'skincare_makeup'],
    aiDirectionHint:
      'Use visual pointer phrases in spoken Burmese ("ဒီမှာကြည့်...", "ဒီအသေးစိတ်လေး...", "အခုမြင်တဲ့အတိုင်း...") so every sentence locks cleanly onto B-roll demo shots.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ဗီဒီယိုပြကွက်နဲ့ တိုက်ရိုက်ချိတ်ဆက်ပြသသော ပြတ်သားဟန်',
      styleInstructionSeed:
        'Speak in crisp, visual, engaging demonstrator Myanmar with rhythmic emphasis timed cleanly for on-screen product close-ups.',
    },
  },
  {
    id: 'vo_silent_caption_companion',
    number: 99,
    name: 'Silent-Scroll Caption Companion',
    descMy: 'စာတန်းဖတ်ကြည့်သူရော အသံဖွင့်နားထောင်သူပါ ချက်ချင်းနားလည်စေတဲ့ တိုရှင်းဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'home_kitchen', 'tech_gadget', 'clothing_apparel'],
    aiDirectionHint:
      'Craft ultra-clean, short, crystal-clear Burmese phrases that double effortlessly as high-retention on-screen captions and smooth voiceover narration.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'တိုတိုရှင်းရှင်း စာတန်းထိုးရလွယ်ပြီး နားထောင်ရရှင်းလင်း',
      styleInstructionSeed:
        'Speak in crystal-clear, tidy, well-paced conversational Myanmar with clean phrase breaks ideal for synchronized captions.',
    },
  },
  {
    id: 'vo_signature_flagship_100',
    number: 100,
    name: 'Signature Flagship #100 Pitch',
    descMy: 'ယုံကြည်မှု၊ ခံစားချက်နဲ့ ဝယ်လိုအား ၃ မျိုးလုံး မျှတပြည့်စုံတဲ့ #100 Grand Style',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'skincare_makeup', 'tech_gadget'],
    aiDirectionHint:
      'Combine an irresistible opening hook, authentic human proof, vivid sensory benefit, and a warm confident closing CTA into one master-class Burmese TikTok voiceover.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Despina',
      temperature: 1.0,
      paceMy: 'Hook + Proof + Emotion အားလုံး မျှတပြီး ပြည့်စုံဆွဲဆောင်မှုရှိ',
      styleInstructionSeed:
        'Speak in polished, magnetic, deeply natural conversational Myanmar: an intriguing bright hook, warm sincere storytelling in the middle, and a poised confident closing invitation.',
    },
  },
];
