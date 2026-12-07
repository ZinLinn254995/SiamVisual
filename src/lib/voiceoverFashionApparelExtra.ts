import type { VoiceoverScriptStyle } from './voiceoverStyleLibrary';

export type FashionApparelExtraStyleId =
  | 'vo_fa_petite_tall_fit_win'
  | 'vo_fa_plus_size_comfy_glow'
  | 'vo_fa_arm_belly_flattering_cut'
  | 'vo_fa_skin_brightening_shade'
  | 'vo_fa_not_see_through_lining'
  | 'vo_fa_wash_test_no_shrink'
  | 'vo_fa_stitching_closeup_quality'
  | 'vo_fa_five_min_rush_outfit'
  | 'vo_fa_airport_travel_comfy'
  | 'vo_fa_beach_resort_breeze'
  | 'vo_fa_campus_uni_daily_fit'
  | 'vo_fa_modest_graceful_style'
  | 'vo_fa_old_money_polished_look'
  | 'vo_fa_y2k_retro_trend_fit'
  | 'vo_fa_couple_matching_ootd'
  | 'vo_fa_smart_pocket_function'
  | 'vo_fa_stretchy_all_day_ease'
  | 'vo_fa_photogenic_camera_pop'
  | 'vo_fa_sun_protection_layer'
  | 'vo_fa_rainy_commute_quick_dry'
  | 'vo_fa_party_wedding_guest_ready'
  | 'vo_fa_lounge_to_errands_set'
  | 'vo_fa_bag_outfit_elevate_trick'
  | 'vo_fa_all_day_walk_shoe_test'
  | 'vo_fa_no_blister_soft_sole'
  | 'vo_fa_height_boost_leg_lengthen'
  | 'vo_fa_expensive_look_budget_price'
  | 'vo_fa_collect_every_color_pitch'
  | 'vo_fa_layering_season_transition'
  | 'vo_fa_mens_clean_effortless_fit'
  | 'vo_fa_unisex_oversized_chill'
  | 'vo_fa_activewear_sweat_breathable'
  | 'vo_fa_fabric_drape_slow_motion'
  | 'vo_fa_zipper_button_hardware_check'
  | 'vo_fa_maternity_nursing_friendly'
  | 'vo_fa_monochrome_minimal_chic'
  | 'vo_fa_statement_piece_spotlight'
  | 'vo_fa_pack_flat_suitcase_hero'
  | 'vo_fa_wardrobe_declutter_keeper'
  | 'vo_fa_fashion_stylist_master_50';

export const FASHION_APPAREL_EXTRA_STYLES: VoiceoverScriptStyle[] = [
  // Category 6 Expansion: Fashion & Outfit (11 - 50 -> global #301 - #340)
  {
    id: 'vo_fa_petite_tall_fit_win',
    number: 301,
    name: 'Petite & Tall Height-Friendly Fit',
    descMy: 'အရပ်ပုပုဖြစ်ဖြစ် မြင့်မြင့်ဖြစ်ဖြစ် အချိုးအစားကွက်တိကျပြီး ဝတ်လို့လှပုံ ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers'],
    aiDirectionHint:
      'Address height worries directly—explain how the hem length, rise, and proportion flatter both petite and taller frames so viewers feel confident ordering online.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'အရပ်အမောင်းအလိုက် Fit ကျပုံကို ဖော်ရွေရှင်းလင်း ပြောဟန်',
      styleInstructionSeed:
        'Speak in helpful, reassuring fashion-friend Myanmar with warm enthusiasm and clear guidance on flattering proportions.',
    },
  },
  {
    id: 'vo_fa_plus_size_comfy_glow',
    number: 302,
    name: 'Curvy & Chubby-Friendly Confidence',
    descMy: 'ခန္ဓာကိုယ်ပြည့်ပြည့်လေးတွေလည်း သက်သောင့်သက်သာနဲ့ ယုံကြည်မှုရှိရှိ ဝတ်လို့လှဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel'],
    aiDirectionHint:
      'Speak warmly and inclusively about comfortable stretch, forgiving room in the waist/arms, and how confidently gorgeous fuller body types look in this piece.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'နွေးထွေးအားပေးပြီး ယုံကြည်မှုအပြည့် ဖက်ရှင်လေသံ',
      styleInstructionSeed:
        'Speak in uplifting, warm, body-positive conversational Myanmar that makes every listener feel confident, comfortable, and celebrated.',
    },
  },
  {
    id: 'vo_fa_arm_belly_flattering_cut',
    number: 303,
    name: 'Subtle Waist & Arm Flattering Cut',
    descMy: 'လက်မောင်း/ဗိုက်လေးကို သဘာဝကျကျ ဖုံးပေးပြီး ပိုသွယ်မြင်စေတဲ့ Cutting ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel'],
    aiDirectionHint:
      'Point out clever tailoring details—neckline, sleeve drape, or high-waist structure—that gently slim the silhouette while still feeling airy and comfortable.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'Stylist လျှို့ဝှက်ချက် မျှဝေသလို သွက်လက်ရင်းနှီး',
      styleInstructionSeed:
        'Speak in savvy, upbeat bestie-stylist Myanmar excitedly pointing out clever flattering tailoring tricks.',
    },
  },
  {
    id: 'vo_fa_skin_brightening_shade',
    number: 304,
    name: 'Skin-Brightening Color Tone Pick',
    descMy: 'ဝတ်လိုက်တာနဲ့ အသားအရောင် ပိုကြည်လင်တောက်ပစေတဲ့ အရောင်ရွေးချယ်မှု ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'fragrance_jewelry'],
    aiDirectionHint:
      'Highlight how the color palette flatters Southeast Asian warm/neutral skin tones—making the wearer look instantly brighter and fresher in daylight and photos.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Leda',
      temperature: 0.9,
      paceMy: 'အရောင်လှပမှုကို ခံစားချက်အပြည့် ဖော်ပြဟန်',
      styleInstructionSeed:
        'Speak in radiant, charming fashion-creator Myanmar with gentle excitement about flattering color tones and fresh complexion glow.',
    },
  },
  {
    id: 'vo_fa_not_see_through_lining',
    number: 305,
    name: 'Zero See-Through Lining Check',
    descMy: 'အထည်ပါးပြီး ဖောက်မြင်မှာ စိတ်ပူစရာမလိုဘဲ အတွင်းခံသေသပ်ပုံ စစ်ပြဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel'],
    aiDirectionHint:
      'Directly kill one of the biggest online apparel fears: reassure buyers about fabric opacity, tidy inner lining, and zero awkward transparency in bright sunlight.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Achird',
      temperature: 0.8,
      paceMy: 'အထည်အရည်အသွေး တကယ်စစ်ပြသလို တည်ငြိမ်ယုံကြည်ရ',
      styleInstructionSeed:
        'Speak in clear, honest, reassuring Myanmar like a careful reviewer checking lining thickness and opacity up close.',
    },
  },
  {
    id: 'vo_fa_wash_test_no_shrink',
    number: 306,
    name: 'After-Wash Durability & Shape Test',
    descMy: 'လျှော်ပြီးလည်း အရောင်မကျွတ်၊ ပုံမပျက်၊ အမွေးမထဘူးဆိုတဲ့ လက်တွေ့စစ်ဆေးဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel'],
    aiDirectionHint:
      'Share practical real-wear durability—mentioning how cleanly the fabric holds its shape, color, and softness even after multiple washes.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Gacrux',
      temperature: 0.9,
      paceMy: 'လက်တွေ့လျှော်ဝတ်ကြည့်ပြီး ပြန်ပြောပြသလို စိတ်ချယုံကြည်ရ',
      styleInstructionSeed:
        'Speak in grounded, trustworthy everyday-buyer Myanmar giving practical laundry and durability proof with calm sincerity.',
    },
  },
  {
    id: 'vo_fa_stitching_closeup_quality',
    number: 307,
    name: 'Close-Up Stitching & Seam Proof',
    descMy: 'ချုပ်ရိုးချုပ်သား သေသပ်မှုနဲ့ Boutique အဆင့် အရည်အသွေးကို အနီးကပ်ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Zoom in verbally on crisp stitching, neat hems, clean collars, and zero loose threads—proving the piece feels far pricier than its tag.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Kore',
      temperature: 0.8,
      paceMy: 'အသေးစိတ် လက်ရာသေသပ်မှုကို ဂုဏ်ယူစွာ ရှင်းပြဟန်',
      styleInstructionSeed:
        'Speak in refined, observant fashion-editor Myanmar admiring crisp seams, fine finish, and impressive tailoring details.',
    },
  },
  {
    id: 'vo_fa_five_min_rush_outfit',
    number: 308,
    name: '5-Minute Rush Morning Outfit',
    descMy: 'မနက်အိပ်ရာထနောက်ကျရင်တောင် ၅ မိနစ်အတွင်း ကောက်စွပ်ပြီး စတိုင်ကျတဲ့ ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'bags_accessories'],
    aiDirectionHint:
      'Speak to busy mornings when you have zero time to plan an outfit—throw this piece on in seconds and still walk out looking totally put-together.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.0,
      paceMy: 'မနက်ခင်းအလျင်လိုနေသလို သွက်လက်ပေါ့ပါး ရင်းနှီး',
      styleInstructionSeed:
        'Speak in brisk, relatable, upbeat conversational Myanmar with lighthearted morning-rush energy and relieved satisfaction.',
    },
  },
  {
    id: 'vo_fa_airport_travel_comfy',
    number: 309,
    name: 'Airport & Long-Ride Comfy Chic',
    descMy: 'လေဆိပ်သွား/ခရီးဝေးစီးရင် သက်သောင့်သက်သာဖြစ်ပြီး ဓာတ်ပုံလည်းလှတဲ့ Travel Fit',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'bags_accessories'],
    aiDirectionHint:
      'Highlight cozy stretch, breathable comfort for hours of sitting/walking, and effortless airport-chic style for trips and road journeys.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'ခရီးသွား Vlog လို ပေါ့ပါးသက်သောင့်သက်သာ စတိုင်ကျ',
      styleInstructionSeed:
        'Speak in breezy, relaxed travel-style Myanmar balancing cozy all-day comfort with chic effortless aesthetic.',
    },
  },
  {
    id: 'vo_fa_beach_resort_breeze',
    number: 310,
    name: 'Beach & Vacation Breeze Look',
    descMy: 'ကမ်းခြေ/အပန်းဖြေခရီးသွားရင် လေတိုက်တာနဲ့ လှပနေမယ့် Resort ဖက်ရှင်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Evoke sunny holiday breezes, airy flowing movement, and effortless resort-ready photos—making viewers dream of packing this for their next getaway.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'ကမ်းခြေလေညင်းလို လန်းဆန်းပေါ့ပါး ပျော်ရွှင်',
      styleInstructionSeed:
        'Speak in sunny, carefree vacation-vibe Myanmar with bright breezy rhythm and joyful holiday warmth.',
    },
  },
  {
    id: 'vo_fa_campus_uni_daily_fit',
    number: 311,
    name: 'Campus & Student Daily Look',
    descMy: 'ကျောင်းသွား/သင်တန်းသွား နေ့တိုင်းဝတ်လို့မရိုးဘဲ ဘတ်ဂျက်သက်သာတဲ့ Student Fit',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Tailor to university students and young creatives looking for cute, comfortable, easy-to-mix daily outfits that fit a friendly student budget.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'ကျောင်းသား/လူငယ်ဆန်ဆန် သွက်လက်ချစ်စရာ ရင်းနှီး',
      styleInstructionSeed:
        'Speak in youthful, lively campus-creator Myanmar with warm relatable energy and cheerful everyday charm.',
    },
  },
  {
    id: 'vo_fa_modest_graceful_style',
    number: 312,
    name: 'Modest & Graceful Everyday Style',
    descMy: 'ယဉ်ကျေးသိမ်မွေ့ပြီး ဘုရားသွား/မိသားစုပွဲသွားလည်း အဆင်ပြေလှပတဲ့ ဖက်ရှင်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Highlight tasteful coverage, graceful drape, respectful neat neckline/length, and poised feminine or smart elegance suitable for family gatherings and formal visits.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'ယဉ်ကျေးသိမ်မွေ့ပြီး နွေးထွေးကျက်သရေရှိတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in graceful, warm, respectful Myanmar with gentle poise and appreciative clarity on tasteful modest styling.',
    },
  },
  {
    id: 'vo_fa_old_money_polished_look',
    number: 313,
    name: 'Old-Money Polished Elegance',
    descMy: 'အရောင်ငြိမ်ငြိမ် ဒီဇိုင်းသပ်ရပ်ပြီး အထက်တန်းကျတဲ့ Old-Money ဖက်ရှင်လေသံ',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'fragrance_jewelry', 'footwear_sneakers'],
    aiDirectionHint:
      'Emphasize neutral timeless tones, crisp tailored lines, subtle classy charm, and how this single piece achieves that polished "old-money" look effortlessly.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'တည်ငြိမ်ခန့်ညားပြီး အဆင့်အတန်းမြင့် Old-Money ဟန်',
      styleInstructionSeed:
        'Speak in smooth, aristocratic-yet-approachable fashion-editorial Myanmar with calm refined poise.',
    },
  },
  {
    id: 'vo_fa_y2k_retro_trend_fit',
    number: 314,
    name: 'Y2K & Retro Street Trend Look',
    descMy: 'Y2K နဲ့ Retro Trend စတိုင်လန်းလန်း လူငယ်ဖက်ရှင် Vibe အပြည့်ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Tap into bold Y2K/retro styling energy—fun silhouette, playful nostalgia, and standout street-snap confidence that pops on TikTok.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'ခေတ်ရေစီးကြောင်းအမီ Y2K ဖက်ရှင်လို သွက်လက်လန်းဆန်း',
      styleInstructionSeed:
        'Speak in trendy, expressive, playful Gen-Z fashion Myanmar with cool upbeat confidence and punchy style flair.',
    },
  },
  {
    id: 'vo_fa_couple_matching_ootd',
    number: 315,
    name: 'Couple & Bestie Matching OOTD',
    descMy: 'ချစ်သူနဲ့/သူငယ်ချင်းနဲ့ ဆင်တူဝတ်ပြီး ဓာတ်ပုံရိုက်ရင် အရမ်းချစ်စရာကောင်းဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'bags_accessories'],
    aiDirectionHint:
      'Pitch how adorable this piece looks as a matching couple or bestie outfit—naturally encouraging buyers to grab two sizes/colors together.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.1,
      paceMy: 'ချစ်စရာကောင်းပြီး ပျော်ရွှင်နွေးထွေး ဆင်တူ OOTD ဟန်',
      styleInstructionSeed:
        'Speak in sweet, cheerful, playful conversational Myanmar evoking cute matching photos with a partner or best friend.',
    },
  },
  {
    id: 'vo_fa_smart_pocket_function',
    number: 316,
    name: 'Hidden Pockets & Practical Win',
    descMy: 'အိတ်ကပ်ပါလို့/လက်တွေ့သုံးရအဆင်ပြေလို့ အလှရောလက်တွေ့ပါပြည့်စုံတဲ့ ဖက်ရှင်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories'],
    aiDirectionHint:
      'Celebrate functional fashion details—deep pockets, adjustable straps, smart compartments, or secure closures—that make an already-cute piece twice as lovable.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'လက်တွေ့အသုံးဝင်မှုကို သဘောကျပျော်ရွှင်စွာ ပြောပြဟန်',
      styleInstructionSeed:
        'Speak in delighted, practical shopper Myanmar celebrating thoughtful functional features with bright genuine enthusiasm.',
    },
  },
  {
    id: 'vo_fa_stretchy_all_day_ease',
    number: 317,
    name: 'Stretchy Move-Freely Comfort',
    descMy: 'တစ်နေကုန်ထိုင်ထလှုပ်ရှားရတာ မတင်းကျပ်ဘဲ ပေါ့ပေါ့ပါးပါးရှိတဲ့ Comfort ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'wellness_fitness'],
    aiDirectionHint:
      'Emphasize flexible ease of movement—sitting at a desk, eating a big meal, walking all day without pinching, digging, or feeling restricted.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'သက်သောင့်သက်သာ ပေါ့ပါးလွတ်လပ်မှုကို ခံစားရစေတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in relaxed, comfortable, friendly Myanmar conveying total physical ease and zero tightness all day long.',
    },
  },
  {
    id: 'vo_fa_photogenic_camera_pop',
    number: 318,
    name: 'Camera-Pop Photogenic Silhouette',
    descMy: 'ဖုန်းကင်မရာနဲ့ ဘယ်ထောင့်ကရိုက်ရိုက် ပုံထွက်လှစေမယ့် Photogenic ဖက်ရှင်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'fragrance_jewelry', 'footwear_sneakers'],
    aiDirectionHint:
      'Highlight how the lines, texture, or color pop beautifully on camera so every candid shot, mirror selfie, and reel looks effortlessly aesthetic.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ဓာတ်ပုံရိုက်ချင်စိတ်ဖြစ်အောင် သွက်လက်တက်ကြွ လှပ',
      styleInstructionSeed:
        'Speak in bright, enthusiastic content-creator Myanmar celebrating how camera-ready and flattering the look appears in photos.',
    },
  },
  {
    id: 'vo_fa_sun_protection_layer',
    number: 319,
    name: 'Hot Sun Lightweight Outer Layer',
    descMy: 'နေပူပြင်းတဲ့အချိန် အသားမမည်းအောင် ကာကွယ်ပေးပြီး မပူအိုက်တဲ့ အပေါ်ဝတ်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel'],
    aiDirectionHint:
      'Speak directly to scorching midday sun in Myanmar/Thailand—an ultra-light outer layer or breathable top that protects skin while staying cool and stylish.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'နေပူထဲအဆင်ပြေကြောင်း လန်းဆန်းပြတ်သား ပြောဟန်',
      styleInstructionSeed:
        'Speak in breezy, practical, sun-smart conversational Myanmar emphasizing featherlight breathable shade and cool comfort.',
    },
  },
  {
    id: 'vo_fa_rainy_commute_quick_dry',
    number: 320,
    name: 'Rainy-Day Quick-Dry Smart Wear',
    descMy: 'မိုးရွာရင်တောင် ရေစိုလွယ်/ခြောက်မြန်ပြီး ချော်မလဲ စိတ်ချရတဲ့ မိုးရာသီဖက်ရှင်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['footwear_sneakers', 'clothing_apparel', 'bags_accessories'],
    aiDirectionHint:
      'Highlight rainy-commute practicality—quick-drying fabric, water-resistant surface, or grippy non-slip sole—so viewers stay neat and confident even in sudden showers.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'မိုးရာသီအတွက် လက်တွေ့အသုံးဝင်ကြောင်း ရှင်းလင်းသွက်လက်',
      styleInstructionSeed:
        'Speak in clear, practical, reassuring Myanmar highlighting clever rainy-day resilience without sacrificing style.',
    },
  },
  {
    id: 'vo_fa_party_wedding_guest_ready',
    number: 321,
    name: 'Wedding Guest & Party Elegance',
    descMy: 'မင်္ဂလာဆောင်/ညစာစားပွဲ ဖိတ်စာရောက်လာရင် ချက်ချင်းထုတ်ဝတ်လို့ရတဲ့ ပွဲတက်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'fragrance_jewelry', 'footwear_sneakers'],
    aiDirectionHint:
      'Solve the "what do I wear to this wedding/dinner?" panic by presenting this piece as an instant, classy, photo-stealing event outfit.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'ပွဲတက်ဖက်ရှင်လို ခန့်ညားကျက်သရေရှိပြီး နွေးထွေး',
      styleInstructionSeed:
        'Speak in graceful, luminous, sophisticated Myanmar evoking festive elegance and effortless head-turning poise.',
    },
  },
  {
    id: 'vo_fa_lounge_to_errands_set',
    number: 322,
    name: 'Home Lounge-to-Errands Chic',
    descMy: 'အိမ်မှာပေါ့ပေါ့ပါးပါးဝတ်နေရင်း အပြင်ခဏထွက်လည်း သပ်ရပ်နေတဲ့ Everyday Set',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers'],
    aiDirectionHint:
      'Pitch the dream of pajama-level softness that still looks clean and stylish enough to grab coffee, run errands, or meet a delivery rider.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'အိမ်နေရင်းလို သက်သောင့်သက်သာ နွေးထွေးပေါ့ပါး',
      styleInstructionSeed:
        'Speak in cozy, relaxed, friendly everyday Myanmar celebrating effortless comfort that still looks neatly put-together.',
    },
  },
  {
    id: 'vo_fa_bag_outfit_elevate_trick',
    number: 323,
    name: 'Bag & Accessory Instant Upgrade',
    descMy: 'ရိုးရိုးအဝတ်အစားကိုတောင် ဒီအိတ်/Accessory တစ်ခုတွဲလိုက်တာနဲ့ ချက်ချင်းလှသွားဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['bags_accessories', 'fragrance_jewelry', 'clothing_apparel'],
    aiDirectionHint:
      'Show the styling secret of elevating a basic tee-and-jeans look instantly just by adding this structured bag or sleek accessory.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Despina',
      temperature: 1.0,
      paceMy: 'Styling Trick ပြောပြသလို ယုံကြည်မှုရှိပြီး သွက်လက်',
      styleInstructionSeed:
        'Speak in chic, clever stylist Myanmar sharing a quick outfit-elevating secret with crisp cheerful polish.',
    },
  },
  {
    id: 'vo_fa_all_day_walk_shoe_test',
    number: 324,
    name: '10,000-Step Comfy Footwear Test',
    descMy: 'တစ်နေကုန်လမ်းလျှောက်/ခရီးသွားလည်း ခြေထောက်မညောင်းဘူးဆိုတဲ့ ဖိနပ်လက်တွေ့ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['footwear_sneakers'],
    aiDirectionHint:
      'Focus specifically on lightweight cushioning, arch comfort, and surviving a full day of mall walking or sightseeing without aching feet.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'တကယ်စီးလျှောက်ကြည့်ပြီး ယုံကြည်စိတ်ချရကြောင်း ပြောဟန်',
      styleInstructionSeed:
        'Speak in energetic, trustworthy reviewer Myanmar highlighting featherlight step comfort and real all-day walking relief.',
    },
  },
  {
    id: 'vo_fa_no_blister_soft_sole',
    number: 325,
    name: 'Soft Sole Zero-Blister Proof',
    descMy: 'ဖိနပ်အသစ်စစီးချင်း ခြေထောက်မပေါက်၊ အသားနူးညံ့သက်သာပုံ အသားပေးပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['footwear_sneakers'],
    aiDirectionHint:
      'Reassure buyers who dread painful break-in periods: highlight soft cushioned insole, gentle heel collar, and instant comfort from the very first wear.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'နူးညံ့သက်သာမှုကို စိတ်အေးချမ်းစွာ အာမခံပြောဟန်',
      styleInstructionSeed:
        'Speak in gentle, relieved, reassuring Myanmar emphasizing pillow-soft wearability right out of the box.',
    },
  },
  {
    id: 'vo_fa_height_boost_leg_lengthen',
    number: 326,
    name: 'Leg-Lengthening Proportion Trick',
    descMy: 'ခြေတံပိုရှည်၊ အရပ်ပိုမြင့်မြင်စေတဲ့ ဖက်ရှင်အချိုးအစားလျှို့ဝှက်ချက် ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['footwear_sneakers', 'clothing_apparel'],
    aiDirectionHint:
      'Point out the subtle platform boost, high-waist line, or sleek cut that visually lengthens the legs and elevates posture naturally.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'လျှို့ဝှက် Styling Trick မျှဝေသလို သွက်လက်ပျော်ရွှင်',
      styleInstructionSeed:
        'Speak in bright, savvy fashion-bestie Myanmar excitedly revealing a flattering leg-lengthening style hack.',
    },
  },
  {
    id: 'vo_fa_expensive_look_budget_price',
    number: 327,
    name: 'Boutique Look at Budget Price',
    descMy: 'Mall ထဲက ဈေးကြီးဆိုင်ဝယ်လာတယ်ထင်ရလောက်အောင် လှပြီး ဈေးအရမ်းတန်ပုံ ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers', 'fragrance_jewelry'],
    aiDirectionHint:
      'Contrast how high-end and boutique-worthy the item looks on you versus how delightfully budget-friendly the TikTok Shop price actually is.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'ဈေးတန်ပြီး Luxury ဆန်လွန်းလို့ အံ့ဩတက်ကြွတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in lively, delighted savvy-shopper Myanmar expressing genuine amazement at boutique style for an everyday price.',
    },
  },
  {
    id: 'vo_fa_collect_every_color_pitch',
    number: 328,
    name: '"Need Every Color!" Wardrobe Pitch',
    descMy: 'တစ်ရောင်ဝယ်ဝတ်ကြည့်ပြီး ကြိုက်လွန်းလို့ ကျန်တဲ့အရောင်တွေပါ ထပ်စုချင်တဲ့ ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Share the honest obsession of buying one shade first, falling in love with the fit, and immediately coming back to collect the other colors before they sell out.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'အရမ်းကြိုက်လို့ အရောင်စုံစုချင်နေတဲ့ ဖော်ရွေတက်ကြွဟန်',
      styleInstructionSeed:
        'Speak in genuinely enthusiastic, relatable wardrobe-lover Myanmar like confessing you are already eyeing a second color.',
    },
  },
  {
    id: 'vo_fa_layering_season_transition',
    number: 329,
    name: 'Effortless Layering Styling Tip',
    descMy: 'အတွင်းဝတ်/အပေါ်ဝတ် အလွှာလိုက်တွဲဝတ်ပြီး စတိုင်ပိုမိုက်အောင် ပြောပြတဲ့ ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories'],
    aiDirectionHint:
      'Explain how easily this piece layers over tees, under blazers, or inside chilly air-conditioned offices and malls for year-round versatility.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Despina',
      temperature: 0.9,
      paceMy: 'ဖက်ရှင်တွဲစပ်ပုံကို ရှင်းရှင်းလင်းလင်း စတိုင်ကျပြောဟန်',
      styleInstructionSeed:
        'Speak in poised, approachable lookbook-stylist Myanmar guiding listeners smoothly through versatile layering ideas.',
    },
  },
  {
    id: 'vo_fa_mens_clean_effortless_fit',
    number: 330,
    name: 'Clean Modern Menswear Fit',
    descMy: 'အမျိုးသားများအတွက် သပ်ရပ်ခန့်ညားပြီး ပေါ့ပေါ့ပါးပါး စတိုင်ကျတဲ့ Menswear ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'bags_accessories'],
    aiDirectionHint:
      'Keep it crisp, direct, and stylish for men or shoppers buying for boyfriends/husbands—highlighting sharp shoulder fit, breathable comfort, and zero-fuss neatness.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'ပြတ်သားသပ်ရပ်ပြီး ခန့်ညားတဲ့ Menswear စကားပြောဟန်',
      styleInstructionSeed:
        'Speak in cool, grounded, clean-cut Myanmar with crisp confidence, zero fluff, and effortless modern menswear appeal.',
    },
  },
  {
    id: 'vo_fa_unisex_oversized_chill',
    number: 331,
    name: 'Unisex Oversized Chill Vibe',
    descMy: 'ကျား/မ မရွေး ပွပွချောင်ချောင် လန်းလန်းလေး ဝတ်လို့ရတဲ့ Oversized ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Celebrate relaxed unisex oversized proportions—cool dropped shoulders, airy comfort, and effortless street-casual style for anyone.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'ပေါ့ပါးလွတ်လပ်ပြီး လူငယ်ဆန်တဲ့ Chill Oversized လေသံ',
      styleInstructionSeed:
        'Speak in laid-back, cool, breezy street-casual Myanmar with effortless youthful charm and relaxed flow.',
    },
  },
  {
    id: 'vo_fa_activewear_sweat_breathable',
    number: 332,
    name: 'Activewear & Gym-to-Cafe Fit',
    descMy: 'အားကစားလုပ်လည်း ချွေးခြောက်မြန်ပြီး ပြီးရင်ကော်ဖီဆိုင်တန်းသွားလို့ရတဲ့ Athleisure ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'wellness_fitness', 'footwear_sneakers'],
    aiDirectionHint:
      'Spotlight sweat-wicking breathability, supportive stretch, and sleek athleisure styling that looks just as good at a cafe as at Pilates or the gym.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'တက်ကြွလန်းဆန်းပြီး ကျန်းမာစတိုင်ကျတဲ့ Athleisure ဟန်',
      styleInstructionSeed:
        'Speak in fresh, athletic, confident conversational Myanmar with crisp upbeat energy and healthy lifestyle glow.',
    },
  },
  {
    id: 'vo_fa_fabric_drape_slow_motion',
    number: 333,
    name: 'Flowy Fabric Drape Showcase',
    descMy: 'လမ်းလျှောက်လိုက်တိုင်း အထည်သား ဝဲပျံလှပနေပုံကို Slow-Mo Vibe နဲ့ ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel'],
    aiDirectionHint:
      'Pair smoothly with twirl or slow-motion walking shots—describing the silky weight, fluid drape, and graceful movement of the fabric.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'အထည်သားလှုပ်ရှားမှုလို ညင်သာချောမွေ့ စီးဆင်းလှပ',
      styleInstructionSeed:
        'Speak in fluid, silky, graceful Myanmar matching slow-motion fabric movement with soft appreciative elegance.',
    },
  },
  {
    id: 'vo_fa_zipper_button_hardware_check',
    number: 334,
    name: 'Hardware, Zipper & Detail Check',
    descMy: 'ဇစ်ဆွဲရချောမွေ့မှု၊ ကြယ်သီး/သတ္တုချိတ် အရည်အသွေး သေသပ်ပုံ အနီးကပ်ပြောဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['bags_accessories', 'clothing_apparel', 'footwear_sneakers'],
    aiDirectionHint:
      'Call out tactile quality proof—smooth snag-free zippers, sturdy buckles/buttons, neat clasps—showing buyers this item will not fall apart after a week.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Charon',
      temperature: 0.8,
      paceMy: 'အသေးစိတ်အရည်အသွေး စစ်ဆေးပြသသလို ပြတ်သားယုံကြည်ရ',
      styleInstructionSeed:
        'Speak in crisp, detail-oriented reviewer Myanmar pointing out sturdy hardware and smooth construction with assured clarity.',
    },
  },
  {
    id: 'vo_fa_maternity_nursing_friendly',
    number: 335,
    name: 'Relaxed Bump-Friendly Comfort',
    descMy: 'ကိုယ်ဝန်ဆောင်မေမေ/ကလေးအမေတွေပါ သက်သောင့်သက်သာ လှလှပပဝတ်လို့ရတဲ့ ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers'],
    aiDirectionHint:
      'Speak warmly to expecting or busy moms—highlighting roomy breathable drape, easy-wear buttons/stretch, and looking effortlessly pretty while prioritizing comfort.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'နွေးထွေးကြင်နာပြီး သက်သောင့်သက်သာရှိစေတဲ့ မေမေဖက်ရှင်ဟန်',
      styleInstructionSeed:
        'Speak in gentle, caring, reassuring conversational Myanmar celebrating soft comfort and effortless mom-friendly style.',
    },
  },
  {
    id: 'vo_fa_monochrome_minimal_chic',
    number: 336,
    name: 'Monochrome Minimalist Lookbook',
    descMy: 'အဖြူ/အမည်း/Beige တစ်ရောင်တည်း တွဲဝတ်ပြီး ရှင်းရှင်းလင်းလင်း စတိုင်ကျဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Highlight clean monochrome lookbook styling—how effortless neutral tones pair with everything already in your closet for instant modern chic.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Kore',
      temperature: 0.8,
      paceMy: 'Lookbook ဗီဒီယိုလို ရှင်းလင်းသပ်ရပ် ခေတ်မီ',
      styleInstructionSeed:
        'Speak in sleek, calm, minimalist lookbook Myanmar with clean rhythmic flow and understated modern taste.',
    },
  },
  {
    id: 'vo_fa_statement_piece_spotlight',
    number: 337,
    name: 'One Statement Piece, Full Look',
    descMy: 'ဒီတစ်ခုတည်း ထင်ပေါ်နေရုံနဲ့ တစ်ကိုယ်လုံး ဖက်ရှင်ပြည့်စုံသွားစေတဲ့ Spotlight ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'fragrance_jewelry', 'footwear_sneakers'],
    aiDirectionHint:
      'Put the spotlight squarely on the piece\'s standout design detail—ruffle, silhouette, texture, or shine—so minimal styling is needed to turn heads.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Despina',
      temperature: 1.0,
      paceMy: 'ထင်ပေါ်ဆွဲဆောင်မှုရှိပြီး ယုံကြည်မှုအပြည့် Spotlight ဟန်',
      styleInstructionSeed:
        'Speak in poised, expressive fashion-spotlight Myanmar highlighting bold effortless charm with crisp confidence.',
    },
  },
  {
    id: 'vo_fa_pack_flat_suitcase_hero',
    number: 338,
    name: 'Suitcase-Friendly Vacation Hero',
    descMy: 'ခရီးဆောင်အိတ်ထဲ ခေါက်ထည့်ရလွယ်၊ အလေးချိန်ပေါ့ပြီး ခရီးတိုင်းပါသင့်တဲ့ ဖက်ရှင်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Focus on lightweight packability, minimal creasing, and multi-outfit mileage inside a carry-on bag so travelers instantly see its value.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ခရီးသွားအကြံပေးသလို ပေါ့ပါးလန်းဆန်း လက်တွေ့ကျ',
      styleInstructionSeed:
        'Speak in breezy, helpful travel-stylist Myanmar highlighting featherlight packability and effortless holiday outfits.',
    },
  },
  {
    id: 'vo_fa_wardrobe_declutter_keeper',
    number: 339,
    name: 'Only Wardrobe Keeper You Need',
    descMy: 'ဗီရိုထဲ အဝတ်တွေပြည့်နေပေမယ့် နောက်ဆုံးအမြဲပြန်ရွေးဝတ်ဖြစ်တဲ့ တစ်ခုတည်းသောအထည်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Relate to having a full closet yet reaching for the same favorite piece every week—proving this item earns the lowest cost-per-wear in your wardrobe.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'တကယ်အမြဲဝတ်ဖြစ်တဲ့အကြောင်း ရိုးသားရင်းနှီး ပြောပြဟန်',
      styleInstructionSeed:
        'Speak in warm, candid, relatable conversational Myanmar sharing the one reliable wardrobe piece you reach for again and again.',
    },
  },
  {
    id: 'vo_fa_fashion_stylist_master_50',
    number: 340,
    name: 'Ultimate Fashion & OOTD Master #50',
    descMy: 'အထည်သား + Cutting Fit + Styling တွဲစပ်ပုံ + Size လမ်းညွှန် အစုံပါတဲ့ ထိပ်တန်း ဖက်ရှင်ဟန်',
    category: 'fashion_apparel_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers', 'fragrance_jewelry'],
    aiDirectionHint:
      'Combine an immediate outfit-stopping hook, tactile fabric & flattering fit proof, effortless styling versatility, and a reassuring basket CTA—the flagship fashion closer.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Despina',
      temperature: 1.0,
      paceMy: 'ဖက်ရှင် Stylist အပြည့်အစုံ ယုံကြည်မှုရှိပြီး ဆွဲဆောင်မှုအမြင့်ဆုံး Master ဟန်',
      styleInstructionSeed:
        'Speak in polished, vibrant flagship fashion-creator Myanmar: crisp attention-grabbing opener, tactile excitement for fit and fabric, and a confident warm basket invite.',
    },
  },
];
