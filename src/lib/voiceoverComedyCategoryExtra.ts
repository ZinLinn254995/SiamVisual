import type { VoiceoverScriptStyle } from './voiceoverStyleLibrary';

export type ComedyCategoryExtraStyleId =
  | 'vo_cc_broke_but_bought_anyway'
  | 'vo_cc_mom_caught_parcel_skit'
  | 'vo_cc_plot_twist_surprise_gag'
  | 'vo_cc_breaking_news_parody'
  | 'vo_cc_sports_commentator_hype'
  | 'vo_cc_movie_trailer_epic_voice'
  | 'vo_cc_whisper_to_shout_contrast'
  | 'vo_cc_lazy_person_comedy_win'
  | 'vo_cc_two_character_mini_skit'
  | 'vo_cc_delulu_funny_daydream'
  | 'vo_cc_roasting_old_self_humor'
  | 'vo_cc_impulse_buy_courtroom'
  | 'vo_cc_speedrun_10s_challenge'
  | 'vo_cc_dramatic_soap_opera_betrayal'
  | 'vo_cc_tea_spill_bestie_gossip'
  | 'vo_cc_pet_translator_funny_pov'
  | 'vo_cc_midnight_online_shopping_fail'
  | 'vo_cc_overly_serious_tiny_item'
  | 'vo_cc_hype_squad_cheerleader'
  | 'vo_cc_chaotic_good_unboxing'
  | 'vo_cc_meme_reaction_rapid_fire'
  | 'vo_cc_countdown_bomb_ticking_rush'
  | 'vo_cc_reverse_psychology_joke'
  | 'vo_cc_friend_stole_my_item_skit'
  | 'vo_cc_payday_vs_month_end_humor'
  | 'vo_cc_delivery_rider_bestie_joke'
  | 'vo_cc_teacher_pop_quiz_style'
  | 'vo_cc_game_show_prize_announcer'
  | 'vo_cc_astrology_destiny_comedy'
  | 'vo_cc_boss_level_upgrade_gamer'
  | 'vo_cc_sneakerhead_streetwear_hype'
  | 'vo_cc_fragrance_head_turner_flex'
  | 'vo_cc_fitness_coach_pump_up'
  | 'vo_cc_home_gadget_magic_wow'
  | 'vo_cc_pet_parent_spoiling_comedy'
  | 'vo_cc_snack_attack_midnight_craving'
  | 'vo_cc_bag_mary_poppins_demo'
  | 'vo_cc_viral_sound_beat_sync'
  | 'vo_cc_absurd_exaggeration_charm'
  | 'vo_cc_comedy_energy_master_50';

export const COMEDY_CATEGORY_EXTRA_STYLES: VoiceoverScriptStyle[] = [
  // Category 5 Expansion: Comedy, Energy & Specialty (11 - 50 -> global #261 - #300)
  {
    id: 'vo_cc_broke_but_bought_anyway',
    number: 261,
    name: 'Wallet Crying Comedy Confession',
    descMy: '"ပိုက်ဆံချွေတာမယ်ဆိုပြီး ဒါမြင်တာနဲ့ ချက်ချင်းဝယ်မိပြန်ပြီ" ရယ်စရာဝန်ခံဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'bags_accessories', 'skincare_makeup'],
    aiDirectionHint:
      'Open with a hilarious relatable confession about promising your wallet not to shop this week—until this exact product ruined your self-control because it is simply too good and affordable.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Leda',
      temperature: 1.3,
      paceMy: 'ကိုယ့်ကိုယ်ကို ရယ်မောဝန်ခံသလို ပေါ့ပါးသွက်လက် ဟာသပါ',
      styleInstructionSeed:
        'Speak in cheeky, self-deprecating comedic Myanmar with playful guilt, lively conversational timing, and amused laughter in the voice.',
    },
  },
  {
    id: 'vo_cc_mom_caught_parcel_skit',
    number: 262,
    name: 'Hiding Parcels From Family Skit',
    descMy: 'ပါဆယ်တွေရောက်လာလို့ အိမ်ကလူမမြင်အောင် ဖွက်ရတဲ့ ဟာသဇာတ်လမ်းတိုဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['clothing_apparel', 'home_kitchen', 'bags_accessories', 'general_product'],
    aiDirectionHint:
      'Playfully joke about sneaking another delivery box into the house—then twist it by revealing that once family saw this item, they wanted one too.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.3,
      paceMy: 'မိသားစုမမြင်အောင် တီးတိုးဟာသပြောပြီး အဆုံးမှာ ရယ်မောတက်ကြွ',
      styleInstructionSeed:
        'Speak in mischievous, animated storytelling Myanmar: start with a cheeky hushed comedic whisper, then burst into bright playful vindication.',
    },
  },
  {
    id: 'vo_cc_plot_twist_surprise_gag',
    number: 263,
    name: 'Unexpected Plot Twist Punchline',
    descMy: 'တစ်မျိုးထင်အောင် ပြောလာပြီး အဆုံးမှာ မထင်မှတ်တဲ့ ဟာသ Plot Twist ဖောက်ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'home_kitchen', 'tech_gadget', 'food_beverage'],
    aiDirectionHint:
      'Set up an expectation in the first sentence that sounds slightly dramatic or serious, then flip it with a clever, funny plot twist praising how awesome this product actually is.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Puck',
      temperature: 1.3,
      paceMy: 'အစပိုင်း တည်တည်ကြီးပြောပြီး အလယ်မှာ ဟာသ Plot Twist ဖောက်ဟန်',
      styleInstructionSeed:
        'Speak in witty, clever Myanmar with sharp comedic timing—a brief mock-serious setup, a beat pause, then an upbeat hilarious reveal.',
    },
  },
  {
    id: 'vo_cc_breaking_news_parody',
    number: 264,
    name: 'Breaking News Reporter Parody',
    descMy: 'သတင်းကြေညာသူလို "အရေးပေါ်သတင်း!" ဆိုပြီး ဟာသဆန်ဆန် တင်ဆက်ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'tech_gadget', 'clothing_apparel', 'food_beverage'],
    aiDirectionHint:
      'Parody a lively breaking-news bulletin announcing the discovery of this ridiculously good product, keeping it playful, punchy, and unmistakably fun.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Kore',
      temperature: 1.2,
      paceMy: 'Breaking News သတင်းကြေညာသလို ပြတ်သားမြန်ဆန် ဟာသဆန်',
      styleInstructionSeed:
        'Speak in energetic, mock-urgent news-anchor Myanmar with crisp punchy rhythm and a cheeky playful wink underneath the broadcast energy.',
    },
  },
  {
    id: 'vo_cc_sports_commentator_hype',
    number: 265,
    name: 'Sports Commentator Play-by-Play',
    descMy: 'ဘောလုံးပွဲ Commentator လို စိတ်လှုပ်ရှားအားမာန်အပြည့် တိုက်ရိုက်ပွဲကြေညာဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['footwear_sneakers', 'tech_gadget', 'wellness_fitness', 'home_kitchen'],
    aiDirectionHint:
      'Narrate testing or using the product like a thrilling championship sports play-by-play—fast rising excitement building to a winning goal moment at the CTA.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.3,
      paceMy: 'အားကစားပွဲ Commentator လို အရှိန်မြင့်မြင့် စိတ်လှုပ်ရှားအပြည့်',
      styleInstructionSeed:
        'Speak in exhilarating sports-commentator Myanmar with rapid-fire momentum, dramatic rising excitement, and a victorious energetic finale.',
    },
  },
  {
    id: 'vo_cc_movie_trailer_epic_voice',
    number: 266,
    name: 'Epic Movie Trailer Parody',
    descMy: 'ဟောလိဝုဒ် ရုပ်ရှင် Trailer လို ခန့်ညားကြီးကျယ်စွာ ပြောပြီး ဟာသဖောက်ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'food_beverage', 'general_product'],
    aiDirectionHint:
      'Start with mock-epic movie-trailer gravitas describing an everyday annoyance as a grand crisis, then introduce this product as the legendary hero with hilarious contrast.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Fenrir',
      temperature: 1.2,
      paceMy: 'ရုပ်ရှင် Trailer လို လေးနက်ခန့်ညားစွာ ဖွင့်ပြီး ရယ်စရာကောင်း',
      styleInstructionSeed:
        'Speak in mock-epic cinematic-trailer Myanmar with deep theatrical gravitas on the opening lines, then break playfully into bright friendly enthusiasm.',
    },
  },
  {
    id: 'vo_cc_whisper_to_shout_contrast',
    number: 267,
    name: 'Whisper-to-Hype Energy Switch',
    descMy: 'တိုးတိုးလေး စပြောပြီး ရုတ်တရက် စွမ်းအင်အပြည့် တက်ကြွသွားတဲ့ Contrast ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'clothing_apparel', 'food_beverage'],
    aiDirectionHint:
      'Begin with a tiny calm whisper pulling the viewer closer, then suddenly switch into bright enthusiastic hype when revealing how impressive this product really is.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Fenrir',
      temperature: 1.3,
      paceMy: 'အစ ၂ စက္ကန့် တိုးတိုးလေးဖွင့်ပြီး ချက်ချင်း တက်ကြွမြင့်တက်သွား',
      styleInstructionSeed:
        'Speak in dynamic contrasting Myanmar: start hushed and quiet for the first phrase, then playfully jump into high-energy enthusiastic excitement.',
    },
  },
  {
    id: 'vo_cc_lazy_person_comedy_win',
    number: 268,
    name: 'Proud Lazy-Person Hack Comedy',
    descMy: '"ပျင်းတဲ့သူတွေအတွက် နတ်ဖန်ဆင်းပေးလိုက်တဲ့ ပစ္စည်း" ဟာသနှော အကြံပြုဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'skincare_makeup', 'clothing_apparel'],
    aiDirectionHint:
      'Lovingly celebrate being wonderfully lazy—joking that this product was practically invented for people who want maximum results with minimum effort.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.2,
      paceMy: 'ပျင်းတတ်သူချင်း နားလည်သလို ပေါ့ပါးရယ်မော ရင်းနှီး',
      styleInstructionSeed:
        'Speak in amused, cheeky, super-relatable Myanmar like bonding with fellow lazy-hack lovers—relaxed humor and joyful approval.',
    },
  },
  {
    id: 'vo_cc_two_character_mini_skit',
    number: 269,
    name: 'Two-Voice Mini Skit Banter',
    descMy: 'သူငယ်ချင်းနှစ်ယောက် အပြန်အလှန် စနောက်ပြောနေသလို ဟာသ Banter ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'food_beverage', 'general_product'],
    aiDirectionHint:
      'Write a snappy single-voice spoken mini-dialogue flow (without speaker tags or colons!) where you playfully act out a doubting friend asking a question and your excited self answering right back.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Puck',
      temperature: 1.3,
      paceMy: 'အမေးအဖြေ စနောက်ပြောသလို အသံအတက်အကျ စုံလင်သွက်လက်',
      styleInstructionSeed:
        'Speak in lively, expressive theatrical Myanmar with playful pitch shifts between teasing skepticism and upbeat enthusiastic answers.',
    },
  },
  {
    id: 'vo_cc_delulu_funny_daydream',
    number: 270,
    name: 'Playful Delulu Daydream Skit',
    descMy: '"ဒါဝတ်/သုံးလိုက်တာနဲ့ စူပါစတားဖြစ်သွားသလိုပဲ" ပေါ့ပေါ့ပါးပါး စိတ်ကူးယဉ်ဟာသဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['clothing_apparel', 'fragrance_jewelry', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Lean into funny lighthearted "delulu" confidence—joking that using or wearing this makes you feel like a celebrity walking a red carpet, then grounding it with real praise.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.3,
      paceMy: 'ပျော်ရွှင်စိတ်ကူးယဉ်ပြီး ဟာသဆန်ဆန် ယုံကြည်မှုအပြည့်',
      styleInstructionSeed:
        'Speak in sparkling, playfully dramatic Gen-Z Myanmar with cheeky self-aware humor and breezy confident charm.',
    },
  },
  {
    id: 'vo_cc_roasting_old_self_humor',
    number: 271,
    name: 'Roasting My Past Self Comedy',
    descMy: '"အရင်က ဘာလို့ ခက်ခက်ခဲခဲ လုပ်နေခဲ့တာလဲ" ကိုယ့်ကိုယ်ကို ပြန်စနောက်ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Gently roast your past self for putting up with the old annoying way for so long when this affordable, clever product existed all along.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'ကိုယ့်အရင်ပုံစံကို ပြန်ရယ်ပြီး ပေါ့ပါးသွက်လက် ပြောဟန်',
      styleInstructionSeed:
        'Speak in witty, lighthearted conversational Myanmar with amused disbelief at your past self and warm upbeat enthusiasm now.',
    },
  },
  {
    id: 'vo_cc_impulse_buy_courtroom',
    number: 272,
    name: 'Impulse-Buy Defense Attorney',
    descMy: '"ဒါက အပိုဝယ်တာမဟုတ်ဘူး၊ လိုအပ်ချက်ပါ" ရှေ့နေလို ကာကွယ်ပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'tech_gadget', 'general_product'],
    aiDirectionHint:
      'Argue playfully like a courtroom lawyer defending why buying this product is 100% a "necessary investment" and definitely not an impulse buy—funny and persuasive.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'ရှေ့နေလို အချက်ကျကျ ဟာသနှော ကာကွယ်ပြောဆိုဟန်',
      styleInstructionSeed:
        'Speak in witty, mock-persuasive courtroom-lawyer Myanmar with crisp confident cadence and playful comedic conviction.',
    },
  },
  {
    id: 'vo_cc_speedrun_10s_challenge',
    number: 273,
    name: '10-Second Speedrun Challenge',
    descMy: '၁၀ စက္ကန့်အတွင်း အချက်အလက်အကုန် မြန်မြန်သွက်သွက် ပြောပြတဲ့ Speedrun ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['tech_gadget', 'general_product', 'clothing_apparel', 'home_kitchen'],
    aiDirectionHint:
      'Deliver a high-tempo speedrun challenge pitch packing hook, top 2 features, and basket CTA cleanly into ultra-snappy spoken Burmese with electric momentum.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'Speedrun စိန်ခေါ်မှုလို အမြန်ဆုံးနဲ့ အပြတ်သားဆုံး စီးဆင်း',
      styleInstructionSeed:
        'Speak in rapid, razor-sharp, breathless-fun speedrun Myanmar—super crisp articulation at brisk tempo with exhilarating energy.',
    },
  },
  {
    id: 'vo_cc_dramatic_soap_opera_betrayal',
    number: 274,
    name: 'Soap-Opera Plot Twist Comedy',
    descMy: '"ဘယ်သူမှ ငါ့ကို ဒါရှိမှန်း မပြောပြကြဘူး!" ဇာတ်လမ်းတွဲဆန်ဆန် ဟာသစိတ်ဆိုးဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['skincare_makeup', 'food_beverage', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Playfully act betrayed that nobody told you about this gem earlier—funny theatrical shock that instantly flips into sharing it generously with viewers.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Fenrir',
      temperature: 1.4,
      paceMy: 'ဒရာမာဇာတ်ကားလို အမူအရာပြင်းပြင်း စနောက်ဟာသဟန်',
      styleInstructionSeed:
        'Speak in hilariously mock-offended soap-opera Myanmar with expressive comedic drama, then warm cheerful generosity at the close.',
    },
  },
  {
    id: 'vo_cc_tea_spill_bestie_gossip',
    number: 275,
    name: 'Playful Tea-Spill Gossip Vibe',
    descMy: '"ဟဲ့ လာနားထောင်ဦး၊ မိုက်တဲ့သတင်းပြောမယ်!" အတင်းပြောသလို သွက်လက်ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'fragrance_jewelry', 'bags_accessories'],
    aiDirectionHint:
      'Open with playful "come here, I have juicy tea to spill" bestie energy, then spill the tea about how ridiculously good this product is for the price.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.2,
      paceMy: 'သူငယ်ချင်းကို သတင်းထူးတီးတိုးပြောသလို သွက်လက်စိတ်ဝင်စားဖွယ်',
      styleInstructionSeed:
        'Speak in animated, playful bestie tea-spilling Myanmar with bright expressive gossip cadence and contagious fun excitement.',
    },
  },
  {
    id: 'vo_cc_pet_translator_funny_pov',
    number: 276,
    name: 'Pet Inner-Monologue Comedy',
    descMy: 'အိမ်မွေးခွေးလေး/ကြောင်လေး စိတ်ထဲကပြောနေသလို ချစ်စရာဟာသ POV ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['pet_care', 'home_kitchen', 'general_product'],
    aiDirectionHint:
      'Speak hilariously from the perspective of a sassy or spoiled pet rating what their human just bought for them—adorable, funny, and high-retention.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Leda',
      temperature: 1.3,
      paceMy: 'ကြောင်လေး/ခွေးလေး စကားပြောနေသလို ချစ်စရာ ဆတ်ဆတ်ထိဟာသ',
      styleInstructionSeed:
        'Speak in adorable, slightly sassy cartoon-pet Myanmar with playful expressive attitude and endearing comedic charm.',
    },
  },
  {
    id: 'vo_cc_midnight_online_shopping_fail',
    number: 277,
    name: '2 AM Online Shopping Confession',
    descMy: 'ည ၂ နာရီ အိပ်မပျော်လို့ ဝင်ဝယ်လိုက်တာ တကယ်ကောင်းနေလို့ အံ့ဩတဲ့ဟာသဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'home_kitchen', 'tech_gadget', 'food_beverage'],
    aiDirectionHint:
      'Joke about your 2 AM insomnia checkout habit usually being questionable—except this time midnight-you turned out to be a total genius.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'ညဉ့်နက်ဈေးဝယ်မိတဲ့အကြောင်း ရယ်မောပေါ့ပါး ပြန်ပြောဟန်',
      styleInstructionSeed:
        'Speak in funny, candid late-night confession Myanmar with warm amusement and genuinely impressed excitement at the happy surprise.',
    },
  },
  {
    id: 'vo_cc_overly_serious_tiny_item',
    number: 278,
    name: 'Deadpan Serious About Tiny Item',
    descMy: 'ပစ္စည်းသေးသေးလေးကို မျက်နှာတည်ကြီးနဲ့ အလေးအနက်ပြောပြတဲ့ Deadpan ဟာသဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'bags_accessories', 'general_product'],
    aiDirectionHint:
      'Deliver dry, ultra-serious, deadpan comedy treating a small everyday product like a Nobel-prize-worthy breakthrough—hilarious contrast that stops scrolls.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Gacrux',
      temperature: 0.8,
      paceMy: 'မျက်နှာတည်ကြီးနဲ့ အလေးအနက်ပြောသလို Deadpan ဟာသလေသံ',
      styleInstructionSeed:
        'Speak in completely deadpan, overly serious documentary Myanmar—dry understated comic timing with zero winking so the absurdity lands naturally.',
    },
  },
  {
    id: 'vo_cc_hype_squad_cheerleader',
    number: 279,
    name: 'Hype Squad Cheerleader Energy',
    descMy: 'ဝယ်သူကို အားပေးမြှောက်ပေးနေတဲ့ Hype Squad စွမ်းအင်အပြည့် တက်ကြွဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Be the viewer\'s loudest, warmest personal hype squad—cheering them on to grab this item and look/feel unstoppable right now.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Leda',
      temperature: 1.2,
      paceMy: 'အားပေးတက်ကြွပြီး စွမ်းအင်အပြည့် Hype Squad လေသံ',
      styleInstructionSeed:
        'Speak in super encouraging, celebratory, high-energy Myanmar like an enthusiastic bestie hyping you up before a big day.',
    },
  },
  {
    id: 'vo_cc_chaotic_good_unboxing',
    number: 280,
    name: 'Chaotic Excited Unboxing Burst',
    descMy: 'ပါဆယ်ရောက်တာနဲ့ စိတ်မထိန်းနိုင်ဘဲ တက်ကြွပျော်ရွှင်စွာ ဖောက်ပြတဲ့ ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'tech_gadget', 'food_beverage'],
    aiDirectionHint:
      'Capture unfiltered, joyous, slightly chaotic excitement ripping open a parcel and instantly falling in love with what is inside.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Fenrir',
      temperature: 1.3,
      paceMy: 'စိတ်လှုပ်ရှားတက်ကြွပြီး ပါဆယ်အမြန်ဖောက်ပြနေသလို သွက်လက်',
      styleInstructionSeed:
        'Speak in spontaneous, hyper-excited, joyfully chaotic Myanmar with bright bursts of delight and lively authentic energy.',
    },
  },
  {
    id: 'vo_cc_meme_reaction_rapid_fire',
    number: 281,
    name: 'Meme-Style Rapid-Fire Commentary',
    descMy: 'TikTok Meme Reaction လို တိုတိုထိထိ ရယ်စရာစကားလုံးတွေနဲ့ တန်းပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'food_beverage', 'clothing_apparel', 'tech_gadget'],
    aiDirectionHint:
      'Use snappy, punchy internet-culture reactions in natural spoken Myanmar that feel like watching a hilarious TikTok reaction clip while highlighting the product.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Leda',
      temperature: 1.3,
      paceMy: 'Meme Reaction လို တိုတိုပြတ်ပြတ် ဟာသသွက်သွက်',
      styleInstructionSeed:
        'Speak in snappy, comedic internet-savvy Myanmar with punchy meme timing, expressive vocal flips, and playful rhythm.',
    },
  },
  {
    id: 'vo_cc_countdown_bomb_ticking_rush',
    number: 282,
    name: 'High-Adrenaline Countdown Rush',
    descMy: 'အချိန်မီအောင် မြန်မြန်သွက်သွက် ၃-၂-၁ စွမ်းအင်အပြည့် တွန်းအားပေးဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['footwear_sneakers', 'tech_gadget', 'clothing_apparel', 'general_product'],
    aiDirectionHint:
      'Build exhilarating fast-cut countdown momentum from start to finish so viewers feel an immediate rush of energy to tap the yellow basket.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Zephyr',
      temperature: 1.2,
      paceMy: 'အရှိန်မြင့်မြင့် နှလုံးခုန်မြန်စေတဲ့ High-Energy Countdown ဟန်',
      styleInstructionSeed:
        'Speak in thrilling, fast-momentum Myanmar with crisp rhythmic urgency and electric upward energy into the closing CTA.',
    },
  },
  {
    id: 'vo_cc_reverse_psychology_joke',
    number: 283,
    name: 'Playful Reverse-Psychology Joke',
    descMy: '"ဒါလုံးဝမဝယ်နဲ့နော်... ဝယ်မိရင် အရမ်းကြိုက်သွားလိမ့်မယ်!" စနောက်ပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['food_beverage', 'skincare_makeup', 'clothing_apparel', 'fragrance_jewelry'],
    aiDirectionHint:
      'Open with cheeky reverse psychology ("don\'t buy this unless you want everyone asking where you got it / getting addicted to it"), turning warning into fun desire.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'စနောက်ဟန့်တားသလို ဟာသအထာနဲ့ ဆွဲဆောင်ပြောဟန်',
      styleInstructionSeed:
        'Speak in teasing, playful reverse-psychology Myanmar with a mischievous smirk in the voice and upbeat friendly charm.',
    },
  },
  {
    id: 'vo_cc_friend_stole_my_item_skit',
    number: 284,
    name: '"Who Took My Stuff?" Comedy Skit',
    descMy: 'သူငယ်ချင်း/မောင်နှမက ကြိုက်လွန်းလို့ ယူသွားလို့ ထပ်ဝယ်ရတဲ့ ဟာသဇာတ်လမ်းဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['fragrance_jewelry', 'skincare_makeup', 'food_beverage', 'clothing_apparel'],
    aiDirectionHint:
      'Tell a funny quick story about your sibling, roommate, or friend "borrowing" this item permanently because they loved it so much—so now you warn viewers to buy two.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'မကျေမနပ် စနောက်ပြောသလို ရယ်စရာကောင်းပြီး သွက်လက်',
      styleInstructionSeed:
        'Speak in animated, playfully exasperated comedic Myanmar like complaining laughingly about a friend stealing your favorite find.',
    },
  },
  {
    id: 'vo_cc_payday_vs_month_end_humor',
    number: 285,
    name: 'Payday vs Month-End Comedy',
    descMy: 'လစာထုတ်ရက်နဲ့ လကုန်ခါနီး ဘတ်ဂျက်ချိန်ညှိရတဲ့ ရယ်စရာလက်တွေ့ဟာသဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'food_beverage', 'home_kitchen'],
    aiDirectionHint:
      'Joke about how month-end budgets are tight, yet this item is priced so kindly that even month-end-you can afford it without eating instant noodles.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Achird',
      temperature: 1.2,
      paceMy: 'ဝန်ထမ်း/ကျောင်းသား ဘတ်ဂျက်ဟာသလေးနဲ့ ပေါ့ပါးရင်းနှီး',
      styleInstructionSeed:
        'Speak in relatable, humorous everyday Myanmar with warm lighthearted laughter about budgets and delight at an affordable gem.',
    },
  },
  {
    id: 'vo_cc_delivery_rider_bestie_joke',
    number: 286,
    name: 'Delivery Rider Knows My Name Skit',
    descMy: 'Delivery ကိုကြီးနဲ့တောင် သူငယ်ချင်းဖြစ်နေပြီဆိုတဲ့ အွန်လိုင်းဈေးဝယ် ဟာသဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'bags_accessories', 'home_kitchen'],
    aiDirectionHint:
      'Joke that the delivery rider practically knows your house by heart because of your online orders—and declare this exact parcel the #1 best delivery of the month.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.2,
      paceMy: 'အွန်လိုင်းရှော့ပင်းသမားချင်း ရယ်စရာပြောသလို သွက်လက်ရင်းနှီး',
      styleInstructionSeed:
        'Speak in bright, cheeky, relatable online-shopper Myanmar with fun conversational energy and an amused smile throughout.',
    },
  },
  {
    id: 'vo_cc_teacher_pop_quiz_style',
    number: 287,
    name: 'Playful Pop-Quiz Fun Host',
    descMy: 'ပျော်စရာ Quiz မေးခွန်းလေး မေးပြီး အဖြေအဖြစ် Product ကို ဖော်ပြဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['tech_gadget', 'skincare_makeup', 'home_kitchen', 'general_product'],
    aiDirectionHint:
      'Start with a fun quick trivia or pop-quiz question viewers mentally answer in 2 seconds, then cheerfully award the right answer by showing off this product.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'Quiz Host လို သွက်လက်ပျော်ရွှင်ပြီး ပရိသတ်နဲ့ အပြန်အလှန်ပြောဟန်',
      styleInstructionSeed:
        'Speak in lively, engaging quiz-host Myanmar with bright inquisitive lift on the question and joyful energetic reveal on the answer.',
    },
  },
  {
    id: 'vo_cc_game_show_prize_announcer',
    number: 288,
    name: 'Game-Show Prize Announcer Hype',
    descMy: 'Game Show မှာ ဆုကြီးကြေညာသလို တက်ကြွမြူးကြွစွာ မိတ်ဆက်ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Present the product with sparkling, playful game-show announcer flair—spotlight its standout features like unveiling a grand prize anyone can actually grab today.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.3,
      paceMy: 'Game Show အစီအစဉ်တင်ဆက်သူလို တက်ကြွမြူးကြွ ဟာသပါ',
      styleInstructionSeed:
        'Speak in exuberant, charismatic game-show announcer Myanmar with booming fun enthusiasm and crisp celebratory punch.',
    },
  },
  {
    id: 'vo_cc_astrology_destiny_comedy',
    number: 289,
    name: 'Destiny & Zodiac Sign Comedy',
    descMy: '"ဒီဗီဒီယိုပေါ်လာတာ ကံကြမ္မာက ဝယ်ခိုင်းနေတဲ့ Sign ပဲ!" ဟာသနှောပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['fragrance_jewelry', 'clothing_apparel', 'bags_accessories', 'general_product'],
    aiDirectionHint:
      'Playfully tell viewers that seeing this video on their FYP is literally a cosmic sign from the universe that they deserve this upgrade today.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Aoede',
      temperature: 1.2,
      paceMy: 'ကံကြမ္မာ Sign ပေးသလို ချစ်စရာစနောက်ပြီး ပေါ့ပါးတက်ကြွ',
      styleInstructionSeed:
        'Speak in playful, mystical-joking Myanmar with lighthearted cheeky sparkle and breezy friendly charm.',
    },
  },
  {
    id: 'vo_cc_boss_level_upgrade_gamer',
    number: 290,
    name: 'Gamer Level-Up Loot Commentary',
    descMy: 'ဂိမ်းထဲမှာ Legendary Item ကောက်ရသလို Level-Up ဖြစ်သွားတဲ့ Gamer ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['tech_gadget', 'footwear_sneakers', 'wellness_fitness', 'general_product'],
    aiDirectionHint:
      'Compare finding this product to unlocking rare S-tier loot or leveling up your daily stats—fun, energetic, and super relatable for young viewers.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Fenrir',
      temperature: 1.2,
      paceMy: 'Gamer စကားလုံးလေးတွေနဲ့ သွက်လက်တက်ကြွ ခေတ်မီ',
      styleInstructionSeed:
        'Speak in upbeat, energetic gamer-creator Myanmar with lively excitement, crisp rhythm, and playful celebratory vibes.',
    },
  },
  {
    id: 'vo_cc_sneakerhead_streetwear_hype',
    number: 291,
    name: 'Streetwear & Sneakerhead Hype',
    descMy: 'ဖိနပ်/Streetwear ဒီဇိုင်း၊ Sole နဲ့ ဝတ်လိုက်ရင် မိုက်ပုံကို Hype အပြည့်ပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['footwear_sneakers', 'clothing_apparel', 'bags_accessories'],
    aiDirectionHint:
      'Deliver cool, confident streetwear-drop energy—calling out silhouette, colorway, cushioning/comfort, and effortless street-style flex without overcomplicating.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'Streetwear Drop Review လို မိုက်မိုက်လန်းလန်း သွက်လက်',
      styleInstructionSeed:
        'Speak in cool, hyped, confident streetwear-creator Myanmar with punchy cadence and effortless stylish swagger.',
    },
  },
  {
    id: 'vo_cc_fragrance_head_turner_flex',
    number: 292,
    name: 'Scent & Jewelry Head-Turner Flex',
    descMy: 'ဖြတ်လျှောက်သွားတာနဲ့ လှည့်ကြည့်ရလောက်အောင် ဆွဲဆောင်မှုရှိပုံကို Confidence အပြည့်ပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['fragrance_jewelry', 'clothing_apparel', 'bags_accessories'],
    aiDirectionHint:
      'Playfully flex the head-turning allure of a memorable scent or gleaming accessory—confident, magnetic, slightly cheeky, and totally irresistible.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Despina',
      temperature: 1.1,
      paceMy: 'ဆွဲဆောင်မှုအပြည့် ယုံကြည်မှုရှိရှိ စတိုင်ကျပြောဟန်',
      styleInstructionSeed:
        'Speak in charismatic, playfully confident Myanmar with smooth alluring energy and a bright cheeky grin.',
    },
  },
  {
    id: 'vo_cc_fitness_coach_pump_up',
    number: 293,
    name: 'High-Energy Fitness Coach Pump',
    descMy: 'Gym Coach လို တက်ကြွလန်းဆန်းပြီး စိတ်ဓာတ်တက်စေမယ့် Wellness & Active ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['wellness_fitness', 'footwear_sneakers', 'food_beverage', 'clothing_apparel'],
    aiDirectionHint:
      'Bring motivating, upbeat active-lifestyle coach energy—pumping viewers up to move better, feel stronger, and upgrade their routine with this product.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Kore',
      temperature: 1.1,
      paceMy: 'Fitness Coach လို အားမာန်အပြည့် တက်ကြွလန်းဆန်း',
      styleInstructionSeed:
        'Speak in motivating, energetic fitness-coach Myanmar with strong lively rhythm, bright positivity, and punchy encouragement.',
    },
  },
  {
    id: 'vo_cc_home_gadget_magic_wow',
    number: 294,
    name: 'Home Gadget "Pure Magic" Demo',
    descMy: 'အိမ်သုံး/မီးဖိုချောင် Gadget လေး သုံးပြလိုက်တာ မှော်အတတ်လို အံ့ဩစရာကောင်းဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'React with pure childlike amazement as you demo a clever home or kitchen gadget doing its job effortlessly—making viewers say "wait, I need that!"',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.2,
      paceMy: 'မှော်ပြသလို အံ့ဩပျော်ရွှင်ပြီး သွက်လက်စိတ်ဝင်စားဖွယ်',
      styleInstructionSeed:
        'Speak in delighted, amazed gadget-demo Myanmar with bright bursts of surprise and crisp enthusiastic clarity.',
    },
  },
  {
    id: 'vo_cc_pet_parent_spoiling_comedy',
    number: 295,
    name: 'Spoiling My Pet Comedy Pitch',
    descMy: '"ကိုယ့်အတွက်တောင် မဝယ်ဘူး၊ ခွေးလေး/ကြောင်လေးအတွက်ဆို တန်းဝယ်!" Pet Parent ဟာသဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['pet_care', 'home_kitchen'],
    aiDirectionHint:
      'Joke lovingly about how pet parents hesitate to buy things for themselves yet instantly checkout for their furry boss—then show why pets adore this item.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Sulafat',
      temperature: 1.2,
      paceMy: 'Pet Parent ချင်း ချစ်စရာဟာသပြောသလို နွေးထွေးရွှင်လန်း',
      styleInstructionSeed:
        'Speak in affectionate, amused pet-lover Myanmar with warm lighthearted laughter and joyful enthusiastic energy.',
    },
  },
  {
    id: 'vo_cc_snack_attack_midnight_craving',
    number: 296,
    name: 'Midnight Snack-Attack Energy',
    descMy: 'ညဘက်ဗိုက်ဆာချိန် မြင်လိုက်တာနဲ့ စားချင်စိတ်မထိန်းနိုင်ဖြစ်စေတဲ့ Food Energy ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['food_beverage'],
    aiDirectionHint:
      'Apologize hilariously to anyone watching late at night because this snack or drink is about to trigger an unstoppable craving—vivid, energetic, and fun.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Fenrir',
      temperature: 1.3,
      paceMy: 'ညဘက်ဗိုက်ဆာအောင် စနောက်ပြောသလို စားချင်စဖွယ် တက်ကြွ',
      styleInstructionSeed:
        'Speak in cheeky, mouthwatering, high-energy foodie Myanmar with playful teasing warmth and delighted sensory enthusiasm.',
    },
  },
  {
    id: 'vo_cc_bag_mary_poppins_demo',
    number: 297,
    name: '"Fits Everything!" Magic Bag Demo',
    descMy: 'အိတ်သေးသေးလေးထဲ ပစ္စည်းအကုန်ဆံ့ပုံကို အံ့ဩစရာ Demo ပြောပြဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['bags_accessories', 'clothing_apparel', 'tech_gadget'],
    aiDirectionHint:
      'Express playful disbelief as you list everything that effortlessly fits inside or pairs with this bag/organizer—turning capacity into an entertaining visual hook.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.1,
      paceMy: 'တစ်ခုပြီးတစ်ခု ထည့်ပြနေသလို သွက်လက်အံ့ဩစရာကောင်း',
      styleInstructionSeed:
        'Speak in bright, playful, amazed demo Myanmar with brisk rhythmic counting energy and cheerful satisfaction.',
    },
  },
  {
    id: 'vo_cc_viral_sound_beat_sync',
    number: 298,
    name: 'Beat-Sync Rhythmic Punchlines',
    descMy: 'တေးဂီတ Beat နဲ့ ကိုက်အောင် တိုတိုပြတ်ပြတ် ရစ်သမ်ကျကျ ဖြတ်ပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'footwear_sneakers', 'tech_gadget'],
    aiDirectionHint:
      'Write ultra-rhythmic, punchy short Burmese phrases with crisp cadence designed to sit cleanly over upbeat trending TikTok music cuts.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'Beat နဲ့ ကိုက်ညီအောင် ရစ်သမ်ကျကျ ပြတ်သားသွက်လက်',
      styleInstructionSeed:
        'Speak in bouncy, rhythmic, beat-synced Myanmar with tight crisp phrasing, lively vocal punch, and infectious tempo.',
    },
  },
  {
    id: 'vo_cc_absurd_exaggeration_charm',
    number: 299,
    name: 'Playful Tall-Tale Comedy Charm',
    descMy: 'ရယ်စရာပုံကြီးချဲ့ စနောက်ပြောရင်း တကယ့်အရည်အသွေးကို မှတ်မိသွားစေဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'food_beverage', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Use obviously playful, lovable exaggeration for comedic sparkle (clearly humorous, never deceptive medical/income claims), then land on the real genuine reason people love it.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Fenrir',
      temperature: 1.3,
      paceMy: 'ချစ်စရာပုံကြီးချဲ့ ဟာသပြောပြီး သွက်လက်ရွှင်လန်း',
      styleInstructionSeed:
        'Speak in joyfully animated, playful tall-tale comedic Myanmar with expressive pitch swings and bright endearing humor.',
    },
  },
  {
    id: 'vo_cc_comedy_energy_master_50',
    number: 300,
    name: 'Ultimate Comedy & Energy Master #50',
    descMy: 'ဟာသ Hook + စွမ်းအင်အပြည့် Demo + မှတ်မိလွယ် CTA ပေါင်းစပ်ထားတဲ့ ထိပ်တန်း Viral ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'food_beverage', 'tech_gadget', 'clothing_apparel'],
    aiDirectionHint:
      'Combine an instant laugh-out-loud relatable opener, high-energy product spotlight tailored to the item\'s specialty, and a memorable witty basket CTA—the ultimate entertainment-to-sale closer.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Fenrir',
      temperature: 1.3,
      paceMy: 'ဟာသ၊ စွမ်းအင်နဲ့ အရောင်းဆွဲဆောင်မှု အပြည့်စုံဆုံး Master ဟန်',
      styleInstructionSeed:
        'Speak in charismatic, high-energy comedic creator Myanmar: punchy funny opening hook, exhilarating crisp middle delivery, and an irresistible upbeat sign-off.',
    },
  },
];
