import type { VoiceoverScriptStyle } from './voiceoverStyleLibrary';

export type StoryAestheticExtraStyleId =
  | 'vo_sa_sunday_reset_vlog'
  | 'vo_sa_rainy_day_cozy_mood'
  | 'vo_sa_cafe_hopping_aesthetic'
  | 'vo_sa_main_character_energy'
  | 'vo_sa_quiet_luxury_whisper'
  | 'vo_sa_sunset_golden_hour_reel'
  | 'vo_sa_korean_drama_soft_ost'
  | 'vo_sa_desk_setup_zen_vibe'
  | 'vo_sa_after_work_unwind_story'
  | 'vo_sa_small_joy_gratitude'
  | 'vo_sa_compliment_story_memory'
  | 'vo_sa_solo_date_treat_yourself'
  | 'vo_sa_minimal_capsule_aesthetic'
  | 'vo_sa_fresh_start_new_chapter'
  | 'vo_sa_weekend_staycation_vibe'
  | 'vo_sa_first_date_butterfly_story'
  | 'vo_sa_midnight_wind_down_calm'
  | 'vo_sa_morning_sunlight_coffee'
  | 'vo_sa_photo_dump_memory_reel'
  | 'vo_sa_dreamy_poetic_mini_film'
  | 'vo_sa_romanticize_your_life'
  | 'vo_sa_soft_girl_pastel_vibe'
  | 'vo_sa_clean_girl_effortless'
  | 'vo_sa_city_girl_commute_diary'
  | 'vo_sa_office_chic_day_in_life'
  | 'vo_sa_nostalgic_warm_memory'
  | 'vo_sa_sensory_texture_story'
  | 'vo_sa_slow_living_mindful_pick'
  | 'vo_sa_packing_for_trip_story'
  | 'vo_sa_home_sanctuary_glow'
  | 'vo_sa_self_love_letter_tone'
  | 'vo_sa_best_day_mini_recap'
  | 'vo_sa_autumn_breeze_cinematic'
  | 'vo_sa_artisan_craft_story'
  | 'vo_sa_secret_happy_place_item'
  | 'vo_sa_pinterest_board_real_life'
  | 'vo_sa_healing_soft_evening'
  | 'vo_sa_unhurried_weekend_market'
  | 'vo_sa_glow_up_quiet_journey'
  | 'vo_sa_cinematic_story_master_50';

export const STORY_AESTHETIC_EXTRA_STYLES: VoiceoverScriptStyle[] = [
  // Category 4 Expansion: Storytelling, Vibe & Aesthetic (11 - 50 -> global #221 - #260)
  {
    id: 'vo_sa_sunday_reset_vlog',
    number: 221,
    name: 'Sunday Reset Slow Vlog',
    descMy: 'တနင်္ဂနွေ အိမ်သန့်ရှင်း/ကိုယ့်ကိုယ်ကိုပြင်ဆင်တဲ့ Reset Vlog အေးချမ်းလေသံ',
    category: 'story_aesthetic',
    bestForSubtypes: ['home_kitchen', 'skincare_makeup', 'wellness_fitness', 'clothing_apparel'],
    aiDirectionHint:
      'Narrate a peaceful Sunday reset ritual—tidying up, refreshing your space or routine, and letting this product feel like the calming highlight of preparing for a fresh week.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'တနင်္ဂနွေ အေးအေးဆေးဆေး Reset လုပ်နေသလို ညင်သာပေါ့ပါး',
      styleInstructionSeed:
        'Speak in calm, soothing Sunday-reset vlog Myanmar with unhurried pacing, gentle warmth, and a peaceful fresh-start tone.',
    },
  },
  {
    id: 'vo_sa_rainy_day_cozy_mood',
    number: 222,
    name: 'Rainy Day Cozy Window Mood',
    descMy: 'မိုးအေးအေးလေးမှာ ပြတင်းပေါက်ဘေး နွေးနွေးထွေးထွေးနေရတဲ့ Mood ဖော်ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['food_beverage', 'home_kitchen', 'clothing_apparel', 'fragrance_jewelry'],
    aiDirectionHint:
      'Set a cozy rainy-day atmosphere with gentle sensory phrasing—soft comfort, warm mood, and how this product makes slow overcast days feel extra comforting.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Sulafat',
      temperature: 0.7,
      paceMy: 'မိုးအေးအေးလေးထဲ နွေးထွေးတိုးညင်းပြီး စိတ်ငြိမ်းချမ်း',
      styleInstructionSeed:
        'Speak in soft, cozy, rainy-day conversational Myanmar with velvety gentle pacing, warm intimacy, and calm emotional comfort.',
    },
  },
  {
    id: 'vo_sa_cafe_hopping_aesthetic',
    number: 223,
    name: 'Cafe Hopping Aesthetic Vibe',
    descMy: 'ကော်ဖီဆိုင်လှလှလေးသွားပြီး ဓာတ်ပုံရိုက်ရတဲ့ Aesthetic Vlog ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers', 'fragrance_jewelry'],
    aiDirectionHint:
      'Capture a sunlit cafe-hopping mood—effortless outfit charm, photogenic details, and casually sharing the piece that completed your cafe look.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'ကော်ဖီဆိုင် Vlog လို ပေါ့ပါးလှပပြီး ခေတ်မီ Aesthetic ဟန်',
      styleInstructionSeed:
        'Speak in breezy, stylish cafe-vlog Myanmar with light cheerful charm, effortless aesthetic poise, and natural smiling warmth.',
    },
  },
  {
    id: 'vo_sa_main_character_energy',
    number: 224,
    name: 'Main Character Energy Walk',
    descMy: 'ရုပ်ရှင်ထဲက အဓိကဇာတ်ကောင်လို ယုံကြည်မှုအပြည့် လျှောက်လှမ်းနေတဲ့ Vibe ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'fragrance_jewelry', 'footwear_sneakers', 'bags_accessories'],
    aiDirectionHint:
      'Channel confident, magnetic main-character energy—walking into a room feeling effortlessly put-together because this product elevates your whole presence.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Leda',
      temperature: 0.9,
      paceMy: 'ယုံကြည်မှုအပြည့် ဆွဲဆောင်မှုရှိပြီး စတိုင်ကျတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in poised, magnetic, confident Myanmar with smooth cinematic energy, subtle playful swagger, and warm self-assurance.',
    },
  },
  {
    id: 'vo_sa_quiet_luxury_whisper',
    number: 225,
    name: 'Quiet Luxury Soft Elegance',
    descMy: 'မကြွားဝါဘဲ အဆင့်အတန်းမြင့် သပ်ရပ်လှပတဲ့ Quiet Luxury လေသံ',
    category: 'story_aesthetic',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'clothing_apparel', 'home_kitchen'],
    aiDirectionHint:
      'Use understated, tasteful spoken Burmese that celebrates timeless silhouette, fine texture, and subtle sophistication—zero loud hype, pure refined allure.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.7,
      paceMy: 'တည်ငြိမ်သိမ်မွေ့ပြီး အဆင့်အတန်းမြင့် Quiet Luxury ဟန်',
      styleInstructionSeed:
        'Speak in refined, understated quiet-luxury Myanmar with silky smooth pacing, poised restraint, and effortless boutique sophistication.',
    },
  },
  {
    id: 'vo_sa_sunset_golden_hour_reel',
    number: 226,
    name: 'Golden Hour Sunset Film Mood',
    descMy: 'ညနေခင်း နေဝင်ချိန် ရွှေရောင်အလင်းတန်းလို နွေးထွေးရိုမန်တစ် Film ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'fragrance_jewelry', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Evoke warm late-afternoon golden-hour light and breezy evening beauty, weaving the product naturally into a dreamy visual reel moment.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'ညနေခင်းနေဝင်ချိန်လို နွေးထွေးနူးညံ့ စီးဆင်းမှုလှ',
      styleInstructionSeed:
        'Speak in warm, golden-hour cinematic Myanmar with soft melodic cadence, dreamy calm warmth, and gentle lyrical rhythm.',
    },
  },
  {
    id: 'vo_sa_korean_drama_soft_ost',
    number: 227,
    name: 'K-Drama Soft Scene Narrative',
    descMy: 'ကိုရီးယားဇာတ်လမ်းတွဲထဲက အေးချမ်းချိုသာတဲ့ ဇာတ်ဝင်ခန်းလို ပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'fragrance_jewelry', 'food_beverage'],
    aiDirectionHint:
      'Tell a sweet, soft-focus mini scene like a gentle K-drama monologue—warm emotional beats, relatable charm, and a soft natural mention of the product.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.9,
      paceMy: 'ကိုရီးယားဒရာမာ ဇာတ်ဝင်ခန်းလို ချိုသာနူးညံ့ ခံစားချက်ပါ',
      styleInstructionSeed:
        'Speak in tender, heartfelt, K-drama-inspired narrative Myanmar with soft expressive pauses, sweet sincerity, and gentle romantic charm.',
    },
  },
  {
    id: 'vo_sa_desk_setup_zen_vibe',
    number: 228,
    name: 'Calm Desk & Workspace Reset',
    descMy: 'စားပွဲသပ်သပ်ရပ်ရပ် ပြင်ဆင်ပြီး အလုပ်/စာလုပ်ချင်စိတ်တက်စေတဲ့ Zen ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'general_product', 'food_beverage'],
    aiDirectionHint:
      'Highlight the quiet satisfaction of a clean, aesthetic desk or study corner and how this single item makes working or studying feel calmer and more inspiring.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'စားပွဲသပ်ရပ်အေးချမ်းသလို ကြည်လင်တည်ငြိမ် စနစ်ကျ',
      styleInstructionSeed:
        'Speak in clean, peaceful workspace-aesthetic Myanmar with tidy calm rhythm, subtle focus energy, and soothing clarity.',
    },
  },
  {
    id: 'vo_sa_after_work_unwind_story',
    number: 229,
    name: 'After-Work Unwind Ritual',
    descMy: 'တစ်နေကုန်အလုပ်ပင်ပန်းပြီး အိမ်ပြန်အနားယူချိန် သက်သာရာရတဲ့ ဇာတ်လမ်းဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Open with the relatable sigh of relief after a long tiring workday, then describe how using this product instantly helps you decompress and feel cared for.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'အလုပ်ပင်ပန်းပြီး အနားယူချိန်လို နွေးထွေးသက်သာ ညင်သာ',
      styleInstructionSeed:
        'Speak in comforting, exhaling-relief conversational Myanmar like unwinding after a long day. Warm soothing pace and gentle cozy intimacy.',
    },
  },
  {
    id: 'vo_sa_small_joy_gratitude',
    number: 230,
    name: 'Little Everyday Joy Moment',
    descMy: 'နေ့စဉ်ဘဝထဲက ပျော်စရာသေးသေးလေးတွေကို တန်ဖိုးထားပြောပြတဲ့ ခံစားချက်ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['home_kitchen', 'food_beverage', 'pet_care', 'general_product'],
    aiDirectionHint:
      'Celebrate how happiness often comes from tiny everyday details—and frame this product as one of those small simple things that quietly brightens your whole day.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'ရိုးရှင်းနွေးထွေးပြီး ကြည်နူးပျော်ရွှင်မှုပေးတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in gentle, grateful, heartwarming conversational Myanmar with a sincere smile in the voice and peaceful everyday joy.',
    },
  },
  {
    id: 'vo_sa_compliment_story_memory',
    number: 231,
    name: 'Unexpected Compliment Story',
    descMy: '"ဒီနေ့အပြင်ထွက်တာ လူတိုင်းလှတယ်/မွှေးတယ်မေးကြလို့" ဖြစ်ရပ်လေး ပြန်ပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['fragrance_jewelry', 'clothing_apparel', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Tell a charming real-life mini story about getting an unexpected compliment from a friend or coworker, then happily reveal this exact product was the secret behind it.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ချီးကျူးခံရတဲ့အကြောင်း ပျော်ပျော်ရွှင်ရွှင် ပြန်ပြောပြဟန်',
      styleInstructionSeed:
        'Speak in delighted, genuine storytelling Myanmar with a warm happy sparkle, like excitedly telling a friend about a sweet compliment you got today.',
    },
  },
  {
    id: 'vo_sa_solo_date_treat_yourself',
    number: 232,
    name: 'Solo Date Treat-Yourself Vlog',
    descMy: 'ကိုယ့်ကိုယ်ကို အချိန်ပေးပြီး Solo Date ထွက်သလို ပျော်ရွှင်လွတ်လပ်တဲ့ ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'food_beverage', 'bags_accessories', 'skincare_makeup'],
    aiDirectionHint:
      'Narrate an uplifting solo-date outing or treat-yourself moment—celebrating independence, good taste, and picking up something lovely just for yourself.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'လွတ်လပ်ပေါ့ပါးပြီး ကိုယ့်ကိုယ်ကိုချစ်တဲ့ Solo Vlog ဟန်',
      styleInstructionSeed:
        'Speak in breezy, warm, self-assured solo-vlog Myanmar with cozy upbeat calm and genuine joy in treating yourself well.',
    },
  },
  {
    id: 'vo_sa_minimal_capsule_aesthetic',
    number: 233,
    name: 'Minimalist Capsule Lifestyle',
    descMy: 'ပစ္စည်းနည်းနည်းနဲ့ အရည်အသွေးကောင်းကောင်းပဲ ရွေးသုံးတဲ့ Minimalist ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'Speak from a "less is more" aesthetic philosophy—why owning fewer, cleaner, better-designed essentials brings peace and why this item earned its capsule spot.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Kore',
      temperature: 0.7,
      paceMy: 'ရိုးရှင်းသပ်ရပ်ပြီး အတွေးအမြင်ရှင်းလင်းတဲ့ Minimalist လေသံ',
      styleInstructionSeed:
        'Speak in serene, clean, curated minimalist Myanmar with crisp calm enunciation and unhurried thoughtful poise.',
    },
  },
  {
    id: 'vo_sa_fresh_start_new_chapter',
    number: 234,
    name: 'New Chapter Fresh Start Mood',
    descMy: 'ဘဝအသစ်၊ ရက်သတ္တပတ်အသစ်ကို စိတ်သစ်လူသစ်နဲ့ စတင်တဲ့ ခံစားချက်ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['wellness_fitness', 'skincare_makeup', 'clothing_apparel', 'home_kitchen'],
    aiDirectionHint:
      'Frame the product around turning a fresh page—starting new healthy habits, refreshing your room or wardrobe, and feeling inspired for what comes next.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'စိတ်သစ်လူသစ် မျှော်လင့်ချက်အပြည့် နွေးထွေးလန်းဆန်း',
      styleInstructionSeed:
        'Speak in hopeful, uplifting, fresh-morning Myanmar with warm inspiring cadence and gentle forward-looking energy.',
    },
  },
  {
    id: 'vo_sa_weekend_staycation_vibe',
    number: 235,
    name: 'Weekend Staycation Relaxation',
    descMy: 'ပိတ်ရက် အပြင်မထွက်ဘဲ အိမ်မှာ/ဟိုတယ်မှာ အေးအေးဆေးဆေး အပန်းဖြေဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['home_kitchen', 'skincare_makeup', 'food_beverage', 'clothing_apparel'],
    aiDirectionHint:
      'Evoke slow weekend luxury—sleeping in, slow playlists, soft lighting, and enjoying this product as part of an unhurried staycation recharge.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'ပိတ်ရက် အပန်းဖြေသလို နှေးညင်သာ သက်သောင့်သက်သာ',
      styleInstructionSeed:
        'Speak in relaxed, dreamy weekend-staycation Myanmar with unhurried soft breathing and comforting serene warmth.',
    },
  },
  {
    id: 'vo_sa_first_date_butterfly_story',
    number: 236,
    name: 'Date-Night Getting Ready Story',
    descMy: 'အထူးညနေခင်း/Date ညအတွက် ရင်ခုန်စွာ ပြင်ဆင်နေတဲ့ ဇာတ်လမ်းဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['fragrance_jewelry', 'clothing_apparel', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Share the sweet excitement of getting ready for a special dinner or evening out, highlighting how this product gives you that glowing confident finishing touch.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ရင်ခုန်ပျော်ရွှင်ပြီး ချိုသာနွေးထွေးတဲ့ ညနေခင်းဟန်',
      styleInstructionSeed:
        'Speak in sweet, warmly excited conversational Myanmar like getting ready for a special evening out, with soft playful sparkle.',
    },
  },
  {
    id: 'vo_sa_midnight_wind_down_calm',
    number: 237,
    name: 'Late-Night Quiet Wind-Down',
    descMy: 'ညဘက်တိတ်ဆိတ်ချိန် အိပ်ရာမဝင်ခင် စိတ်အေးချမ်းအောင် ပြောပြတဲ့ ညလေသံ',
    category: 'story_aesthetic',
    bestForSubtypes: ['skincare_makeup', 'home_kitchen', 'wellness_fitness', 'fragrance_jewelry'],
    aiDirectionHint:
      'Create a hushed late-night vibe—lights dimmed, phone almost away, gently narrating the calming last step of your night with this product.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Sulafat',
      temperature: 0.7,
      paceMy: 'ညဘက်အိပ်ခါနီး တိုးညင်းအေးချမ်းပြီး စိတ်ငြိမ်စေတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in hushed, tranquil late-night Myanmar with slow soothing rhythm, gentle warmth, and peaceful bedtime calm.',
    },
  },
  {
    id: 'vo_sa_morning_sunlight_coffee',
    number: 238,
    name: 'Morning Sunlight & Coffee Calm',
    descMy: 'မနက်ခင်း နေရောင်နုနုလေးနဲ့ ကော်ဖီတစ်ခွက်လို ကြည်လင်လန်းဆန်းတဲ့ Vibe',
    category: 'story_aesthetic',
    bestForSubtypes: ['food_beverage', 'home_kitchen', 'skincare_makeup', 'clothing_apparel'],
    aiDirectionHint:
      'Paint a bright gentle morning scene—curtains opening, fresh air, first sip of coffee—and weave this product seamlessly into that peaceful morning rhythm.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 0.8,
      paceMy: 'မနက်ခင်းနေရောင်နုနုလို ကြည်လင်လန်းဆန်း ပေါ့ပါး',
      styleInstructionSeed:
        'Speak in crisp, gentle, sunlit-morning Myanmar with breezy freshness, soft smiling energy, and relaxed morning calm.',
    },
  },
  {
    id: 'vo_sa_photo_dump_memory_reel',
    number: 239,
    name: 'Photo Dump Memory Voiceover',
    descMy: 'တစ်ပတ်တာ အမှတ်တရ Photo Dump လေးတွေ ပြန်ပြရင်း Product ချိတ်ပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers', 'general_product'],
    aiDirectionHint:
      'Narrate like a breezy weekly photo-dump montage—glimpses of good moments, outings, and the one favorite product that kept showing up in every photo.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'အမှတ်တရ Photo Dump ပြန်ပြသလို ပေါ့ပါးနွေးထွေး စီးဆင်း',
      styleInstructionSeed:
        'Speak in airy, lighthearted diary-montage Myanmar with natural conversational warmth and nostalgic happy rhythm.',
    },
  },
  {
    id: 'vo_sa_dreamy_poetic_mini_film',
    number: 240,
    name: 'Dreamy Poetic Mini-Film',
    descMy: 'ကဗျာဆန်ဆန် လှပတဲ့ ဝါကျလေးတွေနဲ့ Short Film လို Mood ဖော်ပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['fragrance_jewelry', 'clothing_apparel', 'skincare_makeup', 'home_kitchen'],
    aiDirectionHint:
      'Use tasteful, lyrical spoken Burmese imagery (never stiff textbook language—still soft and spoken) that turns a simple product clip into a memorable mini film.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'ကဗျာဆန်ဆန် နူးညံ့သိမ်မွေ့ပြီး ရုပ်ရှင်တိုလေးလို လှပ',
      styleInstructionSeed:
        'Speak in lyrical, dreamy, softly expressive short-film Myanmar with delicate pauses, musical warmth, and effortless grace.',
    },
  },
  {
    id: 'vo_sa_romanticize_your_life',
    number: 241,
    name: 'Romanticize Your Routine',
    descMy: 'သာမန်နေ့ရက်တွေကိုတောင် လှပအောင် ဖန်တီးနေထိုင်တဲ့ Lifestyle Vibe ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['home_kitchen', 'food_beverage', 'skincare_makeup', 'clothing_apparel'],
    aiDirectionHint:
      'Inspire viewers to romanticize ordinary weekdays—turning mundane daily moments into aesthetic rituals using this thoughtful little item.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Despina',
      temperature: 0.9,
      paceMy: 'သာမန်နေ့ရက်တွေကို လှပအောင် ခံစားတတ်တဲ့ နွေးထွေးလေသံ',
      styleInstructionSeed:
        'Speak in enchanting, warm, optimistic lifestyle Myanmar that gently encourages viewers to savor ordinary daily rituals.',
    },
  },
  {
    id: 'vo_sa_soft_girl_pastel_vibe',
    number: 242,
    name: 'Soft Pastel Gentle Aesthetic',
    descMy: 'ပန်းနုရောင်/Pastel လို နူးညံ့ချစ်စရာကောင်းတဲ့ Soft Aesthetic လေသံ',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'bags_accessories', 'fragrance_jewelry'],
    aiDirectionHint:
      'Deliver sweet, airy, pastel-soft charm—highlighting delicate details, gentle colors, and dainty everyday prettiness with a light warm smile.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'နူးညံ့ချစ်စရာကောင်းပြီး ပေါ့ပါးချိုသာတဲ့ Soft Aesthetic ဟန်',
      styleInstructionSeed:
        'Speak in sweet, gentle, airy pastel-aesthetic Myanmar with delicate youthful warmth and soft smiling inflection.',
    },
  },
  {
    id: 'vo_sa_clean_girl_effortless',
    number: 243,
    name: 'Clean Effortless Polished Vibe',
    descMy: 'မိတ်ကပ်ပါးပါး၊ ဝတ်စုံရှင်းရှင်းနဲ့ သပ်ရပ်လှပတဲ့ Clean Aesthetic ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'fragrance_jewelry', 'bags_accessories'],
    aiDirectionHint:
      'Embody the polished, fresh, effortless "clean aesthetic"—fresh glow, neat silhouette, fresh scent, and zero clutter—with crisp modern delivery.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Zephyr',
      temperature: 0.8,
      paceMy: 'သပ်ရပ်ကြည်လင်ပြီး အားမစိုက်ရဘဲ လှပတဲ့ Clean Vibe ဟန်',
      styleInstructionSeed:
        'Speak in polished, fresh, effortlessly chic Myanmar with crisp airy clarity and modern understated confidence.',
    },
  },
  {
    id: 'vo_sa_city_girl_commute_diary',
    number: 244,
    name: 'City Commute Diary Vlog',
    descMy: 'မြို့ထဲသွားလာရင်း/ရုံးသွားရင်း နေ့စဉ်မှတ်တမ်းလို ပြောပြတဲ့ City Vlog ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['bags_accessories', 'tech_gadget', 'footwear_sneakers', 'clothing_apparel'],
    aiDirectionHint:
      'Narrate a stylish modern city commute—heading out into the busy city while staying cool, comfortable, and organized thanks to this go-to companion.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'မြို့ပြ Vlog လို ခေတ်မီသွက်လက်ပြီး ရင်းနှီးပေါ့ပါး',
      styleInstructionSeed:
        'Speak in lively, modern city-diary Myanmar with smooth rhythmic pace, approachable cool energy, and natural vlog authenticity.',
    },
  },
  {
    id: 'vo_sa_office_chic_day_in_life',
    number: 245,
    name: 'Day-in-My-Life Office Chic',
    descMy: 'ရုံးသွား/အလုပ်လုပ်တဲ့ တစ်နေ့တာ Day-in-My-Life မှာ Product ကို သဘာဝကျကျ ထည့်ပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'tech_gadget', 'food_beverage'],
    aiDirectionHint:
      'Frame as a sleek, relatable workday vlog—morning prep, meetings, afternoon pick-me-up—naturally spotlighting how this product fits seamlessly into work life.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Despina',
      temperature: 0.9,
      paceMy: 'ရုံးဝန်ထမ်း/လုပ်ငန်းရှင် Day-in-Life Vlog လို သပ်ရပ်သွက်လက်',
      styleInstructionSeed:
        'Speak in poised, friendly, modern workday-vlog Myanmar with clean rhythmic flow and approachable professional charm.',
    },
  },
  {
    id: 'vo_sa_nostalgic_warm_memory',
    number: 246,
    name: 'Warm Nostalgic Memory Note',
    descMy: 'အမှတ်တရဟောင်းလေးတွေကို သတိရစေတဲ့ နွေးထွေးကြည်နူးစရာ ခံစားချက်ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['fragrance_jewelry', 'food_beverage', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Tap into gentle nostalgia—a familiar scent, cozy flavor, or classic style that brings back fond warm feelings—creating deep emotional connection before the soft CTA.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'အမှတ်တရနွေးနွေးလေး ပြန်သတိရသလို ကြည်နူးညင်သာ',
      styleInstructionSeed:
        'Speak in tender, nostalgic, heartfelt conversational Myanmar with warm gentle resonance and unhurried emotional sincerity.',
    },
  },
  {
    id: 'vo_sa_sensory_texture_story',
    number: 247,
    name: 'Sensory Touch & Scent Story',
    descMy: 'ထိတွေ့မှုအသား၊ အနံ့အသက်နဲ့ ခံစားမှုကို မျက်စိထဲမြင်ယောင်အောင် ပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry', 'clothing_apparel', 'food_beverage'],
    aiDirectionHint:
      'Lean purely into rich tactile and sensory storytelling—how softly it glides, drapes, smells, or melts—so viewers practically feel the product through your voice.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'ထိတွေ့ခံစားမှု ပေါ်လွင်အောင် နူးညံ့သိမ်မွေ့ နှေးညင်သာ',
      styleInstructionSeed:
        'Speak in velvety, sensory-rich Myanmar with tactile slow articulation, gentle warmth, and vivid appreciative inflection on feel and scent.',
    },
  },
  {
    id: 'vo_sa_slow_living_mindful_pick',
    number: 248,
    name: 'Slow Living Mindful Choice',
    descMy: 'အလျင်မလိုဘဲ စိတ်အေးချမ်းစွာ ရွေးချယ်သုံးစွဲတဲ့ Slow Living ခံစားမှုဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['home_kitchen', 'wellness_fitness', 'food_beverage', 'clothing_apparel'],
    aiDirectionHint:
      'Emphasize calm, intentional living—slowing down from the rush, choosing items that genuinely bring peace and usefulness, and sharing this mindful favorite softly.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.7,
      paceMy: 'အလျင်မလို အေးချမ်းတည်ငြိမ်တဲ့ Slow Living ညင်သာဟန်',
      styleInstructionSeed:
        'Speak in grounded, unhurried slow-living Myanmar with calm breathy warmth, peaceful pauses, and mindful serenity.',
    },
  },
  {
    id: 'vo_sa_packing_for_trip_story',
    number: 249,
    name: 'Packing My Bag Trip Story',
    descMy: 'ခရီးထွက်ဖို့ အိတ်ထည့်ရင်း "ဒါကတော့ မပါမဖြစ်" ဆိုပြီး ပြောပြတဲ့ Vlog ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['bags_accessories', 'skincare_makeup', 'tech_gadget', 'clothing_apparel'],
    aiDirectionHint:
      'Narrate the fun anticipation of packing a suitcase or weekend tote, naturally zooming in on this product as the first essential you never leave behind.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ခရီးထွက်ဖို့ အိတ်ထည့်နေသလို ပျော်ရွှင်တက်ကြွ ပေါ့ပါး',
      styleInstructionSeed:
        'Speak in cheerful, breezy pack-with-me vlog Myanmar with light holiday anticipation and warm friendly conversation.',
    },
  },
  {
    id: 'vo_sa_home_sanctuary_glow',
    number: 250,
    name: 'Cozy Home Sanctuary Vibe',
    descMy: 'ကိုယ့်အခန်း/အိမ်လေးကို ဟိုတယ်လို သက်သောင့်သက်သာ ဖန်တီးတဲ့ Mood ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['home_kitchen', 'pet_care', 'fragrance_jewelry', 'general_product'],
    aiDirectionHint:
      'Describe transforming an ordinary room into a warm personal sanctuary where you actually love spending time, spotlighting how this item elevates the whole ambiance.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'အိမ်ခန်းလေးလို နွေးထွေးအေးချမ်းပြီး သက်သောင့်သက်သာ',
      styleInstructionSeed:
        'Speak in cozy, ambient home-sanctuary Myanmar with soothing warmth, gentle pride in a pretty space, and soft relaxed tempo.',
    },
  },
  {
    id: 'vo_sa_self_love_letter_tone',
    number: 251,
    name: 'Gentle Self-Love Note',
    descMy: 'ကိုယ့်ကိုယ်ကို ဂရုစိုက်ဖို့ စာလေးတစ်စောင်လို နွေးထွေးစွာ ပြောပြဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'fragrance_jewelry', 'clothing_apparel'],
    aiDirectionHint:
      'Sound like a kind reminder to the listener that they deserve small comforts too—connecting self-care directly and warmly to this product without sounding cheesy.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'နှစ်သိမ့်အားပေးသလို နွေးထွေးကြင်နာပြီး ရင်ထဲထိ',
      styleInstructionSeed:
        'Speak in compassionate, warm, reassuring Myanmar like a gentle reminder from a caring friend. Soft steady tone and sincere emotional warmth.',
    },
  },
  {
    id: 'vo_sa_best_day_mini_recap',
    number: 252,
    name: 'A Good Day Mini Recap',
    descMy: 'ဒီနေ့တစ်နေ့တာ အဆင်ပြေပျော်ရွှင်ခဲ့ပုံကို Vlog တိုလေးလို ပြန်ပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'food_beverage', 'footwear_sneakers', 'pet_care'],
    aiDirectionHint:
      'Recap a genuinely lovely day in 3–5 flowing spoken sentences—sunshine, good mood, and how this product quietly played a starring role in making the day effortless.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'ပျော်စရာတစ်နေ့တာကို ပြန်ပြောပြသလို လန်းဆန်းကြည်နူး',
      styleInstructionSeed:
        'Speak in sunny, contented mini-vlog Myanmar with effortless joyful warmth, relaxed rhythm, and genuine smiling inflection.',
    },
  },
  {
    id: 'vo_sa_autumn_breeze_cinematic',
    number: 253,
    name: 'Cool Breeze Cinematic Mood',
    descMy: 'လေအေးအေးလေး တိုက်နေတဲ့ ရုပ်ရှင်ဆန်ဆန် အေးမြလှပတဲ့ Vibe ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'fragrance_jewelry', 'footwear_sneakers', 'bags_accessories'],
    aiDirectionHint:
      'Create a crisp, breezy cinematic mood—cool air, smooth movement, timeless style—matching slow-motion B-roll with effortless spoken Burmese poise.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'လေအေးအေးလေးလို ကြည်လင်သပ်ရပ်ပြီး ရုပ်ရှင်ဆန်',
      styleInstructionSeed:
        'Speak in cool, crisp, cinematic Myanmar with airy elegance, unhurried smooth pacing, and refined atmospheric tone.',
    },
  },
  {
    id: 'vo_sa_artisan_craft_story',
    number: 254,
    name: 'Craftsmanship & Detail Story',
    descMy: 'ဒီဇိုင်းအသေးစိတ်၊ ချုပ်ရိုး/အသားနဲ့ လက်ရာသေသပ်မှုကို ဂုဏ်ယူစွာ ပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['bags_accessories', 'fragrance_jewelry', 'clothing_apparel', 'home_kitchen'],
    aiDirectionHint:
      'Tell the story of the thoughtful details—stitching, finish, weight, silhouette, or thoughtful ergonomics—so viewers appreciate the craft like a curated boutique piece.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Gacrux',
      temperature: 0.8,
      paceMy: 'လက်ရာသေသပ်မှုကို တန်ဖိုးထားပြသသလို တည်ငြိမ်ခန့်ညား',
      styleInstructionSeed:
        'Speak in appreciative, refined, detail-focused Myanmar like a boutique curator admiring fine craftsmanship. Smooth clarity and poised warmth.',
    },
  },
  {
    id: 'vo_sa_secret_happy_place_item',
    number: 255,
    name: 'My Little Happy-Place Find',
    descMy: '"စိတ်ညစ်နေရင်တောင် ဒါလေးမြင်/သုံးလိုက်ရင် စိတ်ကြည်သွားတယ်" ခံစားချက်ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['pet_care', 'home_kitchen', 'food_beverage', 'fragrance_jewelry'],
    aiDirectionHint:
      'Share an endearing personal confession about how this small item became your little mood-booster on stressful days, keeping the tone warm, relatable, and sweet.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Leda',
      temperature: 0.9,
      paceMy: 'စိတ်ကြည်နူးစရာ လျှို့ဝှက်ပစ္စည်းလေး မျှဝေသလို ချစ်စရာနွေးထွေး',
      styleInstructionSeed:
        'Speak in affectionate, cozy, smiling conversational Myanmar as if sharing your favorite little mood-lifter with a close friend.',
    },
  },
  {
    id: 'vo_sa_pinterest_board_real_life',
    number: 256,
    name: 'Pinterest Board Come-to-Life',
    descMy: 'Pinterest ထဲက လှပတဲ့ပုံလေးတွေ တကယ့်လက်တွေ့ဘဝထဲ ရောက်လာသလို Vibe ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['home_kitchen', 'clothing_apparel', 'bags_accessories', 'fragrance_jewelry'],
    aiDirectionHint:
      'Open with the delight of finding something that looks straight off a dream Pinterest moodboard—yet is actually affordable, practical, and easy to own in real life.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'Pinterest Moodboard လို လှပပြီး ပျော်ရွှင်တက်ကြွတဲ့ Aesthetic ဟန်',
      styleInstructionSeed:
        'Speak in dreamy yet upbeat aesthetic-creator Myanmar with sparkling delight, airy modern rhythm, and warm relatable charm.',
    },
  },
  {
    id: 'vo_sa_healing_soft_evening',
    number: 257,
    name: 'Healing Soft Evening Vlog',
    descMy: 'စိတ်ပင်ပန်းမှုတွေ ပြေပျောက်စေတဲ့ Healing Vlog နူးညံ့အေးချမ်း လေသံ',
    category: 'story_aesthetic',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'home_kitchen', 'pet_care'],
    aiDirectionHint:
      'Create a gentle "healing vlog" sanctuary—soft lamp light, slow exhale, nurturing yourself gently—with the product playing a calming, restorative supporting role.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Sulafat',
      temperature: 0.7,
      paceMy: 'စိတ်အပန်းပြေ Healing ဖြစ်စေမယ့် နူးညံ့တိုးညင်းလေသံ',
      styleInstructionSeed:
        'Speak in deeply calming, healing-vlog Myanmar with whisper-soft warmth, gentle restorative pacing, and serene emotional tenderness.',
    },
  },
  {
    id: 'vo_sa_unhurried_weekend_market',
    number: 258,
    name: 'Unhurried Weekend Outing Mood',
    descMy: 'စနေ/တနင်္ဂနွေ အေးအေးဆေးဆေး လျှောက်လည်ရင်း ဝတ်/သုံးဖြစ်တဲ့ Lifestyle ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'bags_accessories', 'food_beverage'],
    aiDirectionHint:
      'Capture the relaxed joy of strolling around on a breezy weekend morning—effortless comfort, cute photos, and casual joy in carrying or wearing this item.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'ပိတ်ရက် အေးအေးလူလူ လျှောက်လည်နေသလို ပေါ့ပါးလန်းဆန်း',
      styleInstructionSeed:
        'Speak in easygoing, breezy weekend-outing Myanmar with warm relaxed flow, playful lightness, and natural lifestyle charm.',
    },
  },
  {
    id: 'vo_sa_glow_up_quiet_journey',
    number: 259,
    name: 'Quiet Personal Glow-Up Story',
    descMy: 'တိတ်တဆိတ်လေး ကိုယ့်ကိုယ်ကို ပိုကောင်းအောင် ပြောင်းလဲလာတဲ့ Glow-Up ဇာတ်လမ်းဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'clothing_apparel', 'fragrance_jewelry'],
    aiDirectionHint:
      'Tell an inspiring, grounded story about small consistent self-upgrades adding up to a noticeable personal glow-up—positioning this product as one quiet game-changer.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'တိတ်တဆိတ် ယုံကြည်မှုတိုးလာတဲ့ နွေးထွေးခန့်ညား Glow-Up ဟန်',
      styleInstructionSeed:
        'Speak in inspiring, poised, quietly confident Myanmar with gentle emotional growth and warm radiant encouragement.',
    },
  },
  {
    id: 'vo_sa_cinematic_story_master_50',
    number: 260,
    name: 'Ultimate Aesthetic Story Master #50',
    descMy: 'ခံစားချက် Mood + လက်တွေ့ဇာတ်လမ်း + ညင်သာတဲ့ CTA ပေါင်းစပ်ထားတဲ့ ထိပ်တန်း Storytelling ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'skincare_makeup', 'fragrance_jewelry'],
    aiDirectionHint:
      'Combine atmospheric sensory opening, a heartfelt relatable mini-story centered on the product\'s real charm, and a warm effortless invitation to check the basket—the signature storytelling closer.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Despina',
      temperature: 0.9,
      paceMy: 'Mood လှပမှု၊ ဇာတ်လမ်းစီးဆင်းမှုနဲ့ နွေးထွေးမှု အပြည့်စုံဆုံး Master ဟန်',
      styleInstructionSeed:
        'Speak in captivating, polished cinematic-storytelling Myanmar: begin with atmospheric warmth, flow smoothly through a heartfelt relatable moment, and finish with a soft magnetic invitation.',
    },
  },
];
