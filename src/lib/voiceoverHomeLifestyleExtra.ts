import type { VoiceoverScriptStyle } from './voiceoverStyleLibrary';

export type HomeLifestyleExtraStyleId =
  | 'vo_hl_renter_friendly_no_drill'
  | 'vo_hl_fridge_pantry_restock_asmr'
  | 'vo_hl_one_pot_quick_meal_hack'
  | 'vo_hl_bathroom_hotel_upgrade'
  | 'vo_hl_bedroom_cozy_lighting'
  | 'vo_hl_laundry_day_effort_cut'
  | 'vo_hl_closet_hang_fold_neat'
  | 'vo_hl_stain_grease_wipe_proof'
  | 'vo_hl_food_fresh_seal_storage'
  | 'vo_hl_breakfast_busy_morning'
  | 'vo_hl_air_fryer_kitchen_buddy'
  | 'vo_hl_cooling_fan_hot_room_fix'
  | 'vo_hl_mosquito_bug_peace_home'
  | 'vo_hl_cable_tangle_zero_mess'
  | 'vo_hl_fast_charge_no_wait_tech'
  | 'vo_hl_phone_stand_hands_free'
  | 'vo_hl_creator_lighting_mic_pro'
  | 'vo_hl_laptop_ergonomic_posture'
  | 'vo_hl_magnetic_snap_tech_ease'
  | 'vo_hl_waterproof_drop_proof_gear'
  | 'vo_hl_mini_portable_power_hero'
  | 'vo_hl_gamer_rgb_desk_vibe'
  | 'vo_hl_car_interior_tidy_upgrade'
  | 'vo_hl_balcony_plant_corner_zen'
  | 'vo_hl_home_scent_welcome_guest'
  | 'vo_hl_minimal_kitchen_counter'
  | 'vo_hl_family_mom_approved_home'
  | 'vo_hl_student_dorm_mini_cook'
  | 'vo_hl_power_outage_backup_ready'
  | 'vo_hl_cat_owner_approved_pick'
  | 'vo_hl_dog_walk_outing_gear'
  | 'vo_hl_pet_bath_groom_no_drama'
  | 'vo_hl_pet_feeding_bowl_clean'
  | 'vo_hl_pet_boredom_buster_toy'
  | 'vo_hl_pet_cozy_nap_bed_love'
  | 'vo_hl_eco_reusable_smart_home'
  | 'vo_hl_ice_cold_tumbler_all_day'
  | 'vo_hl_zero_assembly_open_use'
  | 'vo_hl_worth_every_baht_home_find'
  | 'vo_hl_home_tech_pets_master_50';

export const HOME_LIFESTYLE_EXTRA_STYLES: VoiceoverScriptStyle[] = [
  // Category 8 Expansion: Home, Kitchen, Tech & Pets (11 - 50 -> global #381 - #420)
  {
    id: 'vo_hl_renter_friendly_no_drill',
    number: 381,
    name: 'Renter-Friendly No-Drill Install',
    descMy: 'နံရံဖောက်စရာမလိုဘဲ Condo/အငှားခန်းမှာ ချက်ချင်းကပ်သုံးလို့ရတဲ့ Renter Hack ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen'],
    aiDirectionHint:
      'Appeal directly to condo and room renters who cannot drill walls—highlight strong peel-and-stick or tool-free setup that keeps the deposit safe and the room neat.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'အငှားခန်းနေသူအချင်းချင်း လက်တွေ့အကြံပေးသလို ဖော်ရွေရှင်းလင်း',
      styleInstructionSeed:
        'Speak in practical, relieved conversational Myanmar like sharing a clever renter-friendly apartment hack with a friend.',
    },
  },
  {
    id: 'vo_hl_fridge_pantry_restock_asmr',
    number: 382,
    name: 'Fridge & Pantry Restock Satisfaction',
    descMy: 'ရေခဲသေတ္တာနဲ့ မီးဖိုချောင်စင်လေး သပ်သပ်ရပ်ရပ် Restock စီထည့်တဲ့ စိတ်ချမ်းသာဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Match satisfying restock-video visuals—calmly narrating how neatly everything lines up, stays visible, and turns opening the fridge or cabinet into pure joy.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'Restock ဗီဒီယိုလို ညင်သာသပ်ရပ်ပြီး စိတ်အေးချမ်း',
      styleInstructionSeed:
        'Speak in soothing, tidy restock-vlog Myanmar with gentle satisfaction and calm unhurried cadence.',
    },
  },
  {
    id: 'vo_hl_one_pot_quick_meal_hack',
    number: 383,
    name: '10-Minute Meal Prep Kitchen Hero',
    descMy: 'အလုပ်ပြန်နောက်ကျချိန် ၁၀ မိနစ်တည်းနဲ့ ဟင်း/ထမင်းမြန်မြန်ကျက်စေတဲ့ မီးဖိုချောင်ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Focus on busy weeknight cooking—faster prep, less mess, and getting a warm homemade meal on the table in minutes instead of waiting on pricey delivery.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'ဟင်းချက်မြန်ပြီး အဆင်ပြေကြောင်း သွက်လက်ပျော်ရွှင်စွာ ပြောဟန်',
      styleInstructionSeed:
        'Speak in upbeat, practical kitchen-creator Myanmar with lively warmth about saving cooking time and effort.',
    },
  },
  {
    id: 'vo_hl_bathroom_hotel_upgrade',
    number: 384,
    name: 'Hotel-Style Bathroom Makeover',
    descMy: 'ရေချိုးခန်းလေးကို ဟိုတယ်ရေချိုးခန်းလို သန့်ရှင်းသပ်ရပ်သွားစေတဲ့ Upgrade ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen'],
    aiDirectionHint:
      'Show how one sleek waterproof holder, dispenser, or mat makes a cluttered bathroom look instantly clean, dry, and hotel-worthy.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'ဟိုတယ်လို သန့်ပြန့်အေးချမ်းမှုကို နွေးထွေးစွာ ဖော်ပြဟန်',
      styleInstructionSeed:
        'Speak in calm, pleased home-makeover Myanmar conveying spotless cleanliness and cozy hotel comfort.',
    },
  },
  {
    id: 'vo_hl_bedroom_cozy_lighting',
    number: 385,
    name: 'Bedroom Ambient Glow & Comfort',
    descMy: 'အိပ်ခန်းလေးကို နွေးနွေးထွေးထွေး အနားယူချင်စရာ ဖြစ်သွားစေတဲ့ Cozy Room ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'Highlight cozy bedroom ambiance—soft lighting, plush texture, or quiet comfort—that makes coming home to your room the best part of the day.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'အိပ်ခန်းမီးရောင်နွေးနွေးလို တိုးညင်းအေးချမ်း ကြည်နူးစရာ',
      styleInstructionSeed:
        'Speak in soft, comforting, dreamy home-decor Myanmar evoking warm lamps, plush pillows, and evening peace.',
    },
  },
  {
    id: 'vo_hl_laundry_day_effort_cut',
    number: 386,
    name: 'Laundry Day Time-Saver Win',
    descMy: 'အဝတ်လျှော်/လှန်း/ခေါက်ရတာ အရင်ကထက် နှစ်ဆသက်သာသွားစေတဲ့ အိမ်ရှင်မဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen'],
    aiDirectionHint:
      'Turn dreaded laundry chores into a fast, organized breeze—highlighting smart folding, drying, fragrance, or lint-free care.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'အိမ်အလုပ်သက်သာသွားလို့ စိတ်ချမ်းသာနေတဲ့ ဖော်ရွေလေသံ',
      styleInstructionSeed:
        'Speak in cheerful, practical everyday-helper Myanmar with warm relief about making laundry day effortless.',
    },
  },
  {
    id: 'vo_hl_closet_hang_fold_neat',
    number: 387,
    name: 'Closet & Wardrobe Neat Makeover',
    descMy: 'အဝတ်ဗီရိုရှုပ်ပွနေတာကို နေရာနှစ်ဆပိုထွက်အောင် စီပေးတဲ့ Closet Organizer ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen'],
    aiDirectionHint:
      'Show the dramatic before-and-after relief of transforming an overflowing closet into neat, easy-to-find rows with extra breathing room.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'ဗီရိုသပ်ရပ်သွားပုံကို ကြည်လင်သွက်လက် ကျေနပ်စွာ ပြောဟန်',
      styleInstructionSeed:
        'Speak in crisp, satisfied home-organizer Myanmar celebrating neat rows and effortless morning outfit picking.',
    },
  },
  {
    id: 'vo_hl_stain_grease_wipe_proof',
    number: 388,
    name: 'Tough Grease & Stain Wipe Demo',
    descMy: 'မီးဖိုဆီချေးနဲ့ အစွန်းအထင်းတွေကို တစ်ချက်တည်း ပြောင်စင်သွားစေတဲ့ Clean Proof ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen'],
    aiDirectionHint:
      'Pair with a live wipe-away visual test—deliver punchy amazement at how quickly stubborn grime, oil, or dust disappears without heavy scrubbing.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Puck',
      temperature: 1.0,
      paceMy: 'တစ်ချက်တည်းပြောင်သွားပုံကို ပြတ်သားအံ့ဩတက်ကြွ ပြောဟန်',
      styleInstructionSeed:
        'Speak in crisp, impressed demo Myanmar with brisk clarity and genuine wow-factor on the clean swipe result.',
    },
  },
  {
    id: 'vo_hl_food_fresh_seal_storage',
    number: 389,
    name: 'Keep Food Fresh Longer Storage',
    descMy: 'ဟင်းသီးဟင်းရွက်နဲ့ မုန့်တွေ လေလုံပြီး ရက်ကြာကြာလတ်ဆတ်နေစေတဲ့ Kitchen ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Highlight airtight sealing, zero fridge odors, and saving grocery money by keeping produce, snacks, and leftovers crisp and fresh much longer.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'အစားအသောက်လတ်ဆတ်ပြီး ငွေချွေတာနိုင်ကြောင်း ရှင်းလင်းပြောဟန်',
      styleInstructionSeed:
        'Speak in sensible, trustworthy household-saver Myanmar emphasizing smart food preservation and everyday economy.',
    },
  },
  {
    id: 'vo_hl_breakfast_busy_morning',
    number: 390,
    name: '2-Minute Busy Morning Breakfast',
    descMy: 'မနက်အလုပ်မသွားခင် ၂ မိနစ်တည်းနဲ့ နွေးနွေးအရသာရှိရှိ စားသောက်နိုင်တဲ့ ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Speak to people who usually skip breakfast because mornings are rushed—show how this clever kitchen tool or ready-drink makes a warm tasty start effortless.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'မနက်ခင်းလန်းဆန်းပြီး မြန်ဆန်အဆင်ပြေကြောင်း သွက်လက်',
      styleInstructionSeed:
        'Speak in cheerful, sunny morning-routine Myanmar with brisk warmth and appetizing everyday charm.',
    },
  },
  {
    id: 'vo_hl_air_fryer_kitchen_buddy',
    number: 391,
    name: 'Modern Kitchen Buddy Shortcut',
    descMy: 'ဆီနည်းနည်းနဲ့ အရသာရှိရှိ/အမြန်ချက်နိုင်တဲ့ ခေတ်မီမီးဖိုချောင်အကူပစ္စည်း ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Spotlight modern appliance or kitchen-tool convenience—cleaner cooking, less oil splatter, easy cleanup, and consistently delicious results.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ခေတ်မီမီးဖိုချောင် Demo လို သွက်လက်ရှင်းလင်း ယုံကြည်စရာ',
      styleInstructionSeed:
        'Speak in clear, modern culinary-creator Myanmar highlighting cleaner faster home cooking with upbeat confidence.',
    },
  },
  {
    id: 'vo_hl_cooling_fan_hot_room_fix',
    number: 392,
    name: 'Hot Room Instant Cooling Relief',
    descMy: 'ရာသီဥတုပူလွန်းချိန် လေအေးအေးလေးနဲ့ ချက်ချင်းသက်သာသွားစေတဲ့ Cooling ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Tap into tropical midday heat frustration—highlight strong quiet airflow, instant cooling relief, and energy-saving or portable comfort anywhere.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.0,
      paceMy: 'ပူအိုက်နေရာကနေ အေးမြသွားသလို လန်းဆန်းသက်သာ တက်ကြွ',
      styleInstructionSeed:
        'Speak in relieved, breezy, energetic Myanmar contrasting hot stuffy air with instant refreshing coolness.',
    },
  },
  {
    id: 'vo_hl_mosquito_bug_peace_home',
    number: 393,
    name: 'Bug-Free Peaceful Home Fix',
    descMy: 'ခြင်/ပိုးမွှားအနှောင့်အယှက်ကင်းပြီး တစ်အိမ်လုံး အေးအေးချမ်းချမ်းနေရစေတဲ့ ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'Solve everyday mosquito and kitchen-bug annoyance cleanly and practically—focusing on family comfort, peaceful sleep, and tidy fuss-free protection.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'အိမ်တွင်းစိတ်အေးချမ်းမှုအတွက် လက်တွေ့အသုံးဝင်ကြောင်း နွေးထွေးပြောဟန်',
      styleInstructionSeed:
        'Speak in reassuring, practical family-care Myanmar emphasizing peaceful bug-free evenings at home.',
    },
  },
  {
    id: 'vo_hl_cable_tangle_zero_mess',
    number: 394,
    name: 'Zero Tangled Cables Desk Tidy',
    descMy: 'အားသွင်းကြိုးတွေ ရှုပ်ပွမနေဘဲ စားပွဲ/အိတ်ထဲ သပ်သပ်ရပ်ရပ်ဖြစ်စေတဲ့ Tech Tidy ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Directly target cable-clutter annoyance—show how cleanly this organizer, hub, or retractable cable keeps your nightstand, desk, or bag spotless.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'ရှုပ်ပွမှုရှင်းသွားပုံကို တိကျသပ်ရပ် ရှင်းလင်းပြောဟန်',
      styleInstructionSeed:
        'Speak in clean, crisp tech-organizer Myanmar with brisk satisfaction over tidy clutter-free setups.',
    },
  },
  {
    id: 'vo_hl_fast_charge_no_wait_tech',
    number: 395,
    name: 'Fast-Charge Zero-Wait Relief',
    descMy: 'ဖုန်းဘက်ထရီအနီပြနေချိန် ခဏလေးအတွင်း အားအမြန်ပြည့်စေတဲ့ Fast-Tech ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget'],
    aiDirectionHint:
      'Open with low-battery panic before heading out—then spotlight fast charging speed, safe steady power, and peace of mind all day.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'အမြန်အားပြည့်သလို သွက်လက်ပြတ်သား ယုံကြည်စိတ်ချရ',
      styleInstructionSeed:
        'Speak in brisk, informative, reassuring tech-reviewer Myanmar emphasizing speed, convenience, and dependability.',
    },
  },
  {
    id: 'vo_hl_phone_stand_hands_free',
    number: 396,
    name: 'Hands-Free Phone & Content Stand',
    descMy: 'ဇာတ်ကားကြည့်၊ ဟင်းချက်၊ ဗီဒီယိုရိုက် လက်မညောင်းဘဲ ငြိမ်ငြိမ်ထောင်နိုင်တဲ့ ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Highlight rock-solid stability, flexible angles, and hands-free freedom while eating, video-calling, cooking, or filming TikTok clips.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'နေ့စဉ်ဖုန်းသုံးသူတိုင်း လိုအပ်ကြောင်း ဖော်ရွေသွက်လက် ပြောဟန်',
      styleInstructionSeed:
        'Speak in lively, relatable everyday-tech Myanmar showcasing hands-free comfort across daily moments.',
    },
  },
  {
    id: 'vo_hl_creator_lighting_mic_pro',
    number: 397,
    name: 'Creator Setup Lighting & Mic Boost',
    descMy: 'TikTok/Live ရိုက်သူတွေအတွက် ပုံထွက်ပိုကြည် အသံပိုရှင်းသွားစေတဲ့ Creator Gear ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget'],
    aiDirectionHint:
      'Speak directly to creators, online sellers, and remote callers—highlighting crisp instant upgrade in video brightness or voice clarity with plug-and-play ease.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'Creator အချင်းချင်း Pro Gear ညွှန်းသလို ပြတ်သားတက်ကြွ',
      styleInstructionSeed:
        'Speak in sharp, confident content-creator Myanmar sharing an instant studio-quality upgrade anyone can use.',
    },
  },
  {
    id: 'vo_hl_laptop_ergonomic_posture',
    number: 398,
    name: 'Ergonomic Laptop & Posture Saver',
    descMy: 'ကွန်ပျူတာအကြာကြီးသုံးလည်း ဇက်မညောင်း၊ လက်ကောက်ဝတ်သက်သာစေတဲ့ Ergonomic ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'wellness_fitness'],
    aiDirectionHint:
      'Focus on comfortable eye-level angle, cool airflow, and all-day typing comfort for students, designers, and office professionals.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'အလုပ်ခွင်သက်သာမှုကို တည်ငြိမ်ရှင်းလင်းစွာ အကြံပြုဟန်',
      styleInstructionSeed:
        'Speak in grounded, thoughtful workspace-advisor Myanmar highlighting smart ergonomic comfort and steady build.',
    },
  },
  {
    id: 'vo_hl_magnetic_snap_tech_ease',
    number: 399,
    name: 'Magnetic One-Snap Tech Ease',
    descMy: 'သံလိုက်လေးနဲ့ တစ်ချက်တည်း "ကလစ်" ကပ်သုံးရတဲ့ ခေတ်မီ Smart Tech ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget'],
    aiDirectionHint:
      'Emphasize the ultra-satisfying magnetic click, secure grip, and sleek minimalist design that eliminates fumbling with clips or cords.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'ခေတ်မီ Smart ဖြစ်ပုံကို ချောမွေ့ပြတ်သား စတိုင်ကျပြောဟန်',
      styleInstructionSeed:
        'Speak in sleek, modern tech-showcase Myanmar highlighting satisfying precision and effortless one-hand use.',
    },
  },
  {
    id: 'vo_hl_waterproof_drop_proof_gear',
    number: 400,
    name: 'Durable Everyday Tech Protection',
    descMy: 'ပြုတ်ကျ/ရေစင်မှာ စိတ်မပူရဘဲ ခိုင်ခံ့သေသပ်တဲ့ Tech Case & Gear ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget'],
    aiDirectionHint:
      'Reassure clumsy phone/gadget users with practical protection, snug tactile grip, and clean aesthetics that guard expensive devices for a small price.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'ခိုင်ခံ့စိတ်ချရကြောင်း တည်ကြည်ပြတ်သား အာမခံပြောဟန်',
      styleInstructionSeed:
        'Speak in trustworthy, steady reviewer Myanmar conveying solid everyday durability and smart protection.',
    },
  },
  {
    id: 'vo_hl_mini_portable_power_hero',
    number: 401,
    name: 'Pocket-Sized Everyday Tech Hero',
    descMy: 'လက်ဖဝါးအရွယ် သေးသေးလေးနဲ့ စွမ်းဆောင်ရည်အကြီးကြီးလုပ်ပေးတဲ့ Mini Gadget ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Contrast tiny pocket-friendly size against surprisingly mighty performance—great for mini fans, power banks, mini printers, vacuums, or compact tools.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'သေးသေးလေးနဲ့ အစွမ်းထက်လွန်းလို့ အံ့ဩတက်ကြွတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in bright, amazed gadget-lover Myanmar celebrating how much punch this tiny compact tool packs.',
    },
  },
  {
    id: 'vo_hl_gamer_rgb_desk_vibe',
    number: 402,
    name: 'Gaming & Streamer Desk Upgrade',
    descMy: 'ဂိမ်းဆော့/စာလုပ်တဲ့ စားပွဲကို RGB မီးလေးတွေနဲ့ ချက်ချင်းလန်းသွားစေတဲ့ Tech ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget'],
    aiDirectionHint:
      'Bring cool modern desk-setup energy—crisp tactile response, sleek ambient glow, and instant level-up look for gamers and late-night creatives.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'Gaming Setup လို မိုက်မိုက်လန်းလန်း သွက်လက်တက်ကြွ',
      styleInstructionSeed:
        'Speak in cool, high-energy tech-enthusiast Myanmar with crisp modern excitement about aesthetic desk performance.',
    },
  },
  {
    id: 'vo_hl_car_interior_tidy_upgrade',
    number: 403,
    name: 'Neat & Comfy Car Interior Hack',
    descMy: 'ကားထဲမှာ ပစ္စည်းမရှုပ်ဘဲ မောင်းရ/စီးရ ပိုသက်သာအဆင်ပြေစေတဲ့ Car Accessory ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Speak directly to drivers and commuters—highlighting tidy console storage, secure phone mounting, fresh cabin scent, or sun-heat comfort inside the car.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'ကားသမားအချင်းချင်း အသုံးဝင်တဲ့ပစ္စည်းညွှန်းသလို ရှင်းလင်းဖော်ရွေ',
      styleInstructionSeed:
        'Speak in clear, practical driver-to-driver Myanmar highlighting daily commute convenience and a tidy cabin.',
    },
  },
  {
    id: 'vo_hl_balcony_plant_corner_zen',
    number: 404,
    name: 'Balcony & Plant Corner Refresh',
    descMy: 'ဝရန်တာ/အပင်လေးတွေစိုက်တဲ့ ထောင့်လေးကို စိမ်းလန်းအေးချမ်းသွားစေတဲ့ Home Vibe ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen'],
    aiDirectionHint:
      'Evoke fresh morning air on a tiny condo balcony or home garden corner—neat planters, easy watering, and peaceful green aesthetics.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'အပင်လေးတွေကြည့်ရသလို လန်းဆန်းအေးချမ်း ညင်သာ',
      styleInstructionSeed:
        'Speak in serene, fresh home-lifestyle Myanmar with breezy warmth and peaceful pride in a pretty corner.',
    },
  },
  {
    id: 'vo_hl_home_scent_welcome_guest',
    number: 405,
    name: 'Fresh-Smelling Home Guest Ready',
    descMy: 'အိမ်တံခါးဖွင့်ဝင်လိုက်တာနဲ့ ဟိုတယ်လို မွှေးပျံ့သန့်ရှင်းနေစေတဲ့ Home Scent ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'fragrance_jewelry'],
    aiDirectionHint:
      'Describe the welcoming impression of walking into a fresh, softly scented living room or bedroom—making guests immediately ask what diffuser or freshener you use.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'အိမ်လေးမွှေးပျံ့နွေးထွေးနေသလို ချိုသာခန့်ညား',
      styleInstructionSeed:
        'Speak in warm, polished, inviting Myanmar evoking the luxury of a fresh, beautifully scented home.',
    },
  },
  {
    id: 'vo_hl_minimal_kitchen_counter',
    number: 406,
    name: 'Clutter-Free Kitchen Counter',
    descMy: 'မီးဖိုချောင်ကောင်တာ ရှင်းရှင်းသန့်သန့်လေးနဲ့ ဟင်းချက်ချင်စိတ်ဖြစ်စေတဲ့ Minimal ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen'],
    aiDirectionHint:
      'Highlight clean minimalist aesthetics in the kitchen—matching neutral tones, clever vertical rack/tray use, and zero counter chaos.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'သပ်ရပ်ရှင်းလင်းတဲ့ Minimal Kitchen Vlog လို အေးဆေးလှပ',
      styleInstructionSeed:
        'Speak in calm, aesthetic minimalist-home Myanmar highlighting sleek neatness and peaceful cooking space.',
    },
  },
  {
    id: 'vo_hl_family_mom_approved_home',
    number: 407,
    name: 'Mom-Approved Household Essential',
    descMy: 'အိမ်ကမေမေတောင် "ဒါလေးကောင်းလိုက်တာ!" ချီးကျူးရတဲ့ မိသားစုအိမ်သုံး ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'food_beverage', 'general_product'],
    aiDirectionHint:
      'Use the ultimate household seal of approval—even picky moms who usually say online stuff is flimsy immediately loved how sturdy and useful this item is.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'မိသားစုနွေးနွေးထွေးထွေး ရယ်မောပြောပြသလို ယုံကြည်စရာကောင်း',
      styleInstructionSeed:
        'Speak in warm, affectionate family-oriented Myanmar with a cheerful smile sharing a genuinely mom-approved home find.',
    },
  },
  {
    id: 'vo_hl_student_dorm_mini_cook',
    number: 408,
    name: 'Dorm Room Mini-Living Essential',
    descMy: 'အဆောင်နေကျောင်းသား/တစ်ယောက်တည်းနေသူတွေအတွက် ကျစ်ကျစ်လျစ်လျစ် အသုံးဝင်ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'food_beverage'],
    aiDirectionHint:
      'Tailor to solo renters and dorm students with limited outlets and tiny counters—affordable, compact, easy to clean, and multi-use.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'အဆောင်/တစ်ယောက်တည်းနေသူချင်း ဖော်ရွေသွက်လက် အကြံပေးဟန်',
      styleInstructionSeed:
        'Speak in friendly, relatable young-adult Myanmar sharing a budget-smart compact essential for solo living.',
    },
  },
  {
    id: 'vo_hl_power_outage_backup_ready',
    number: 409,
    name: 'Power-Backup & Emergency Ready',
    descMy: 'မီးပျက်ချိန်/အရေးပေါ်အချိန်တိုင်း အိမ်မှာအသင့်ဆောင်ထားသင့်တဲ့ Backup Gear ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Speak directly to practical daily life in Myanmar—rechargeable lights, fans, power banks, or battery helpers that keep your home bright, cool, and connected anytime.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Gacrux',
      temperature: 0.9,
      paceMy: 'အိမ်တိုင်းဆောင်ထားသင့်ကြောင်း ပြတ်သားစိတ်ချရတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in grounded, practical, reassuring Myanmar emphasizing preparedness, long battery life, and everyday peace of mind.',
    },
  },
  {
    id: 'vo_hl_cat_owner_approved_pick',
    number: 410,
    name: 'Picky Cat Approved Must-Have',
    descMy: 'ဂျီးများတဲ့ ကြောင်သခင်လေးတွေတောင် ချက်ချင်းသဘောကျသွားတဲ့ Cat Lover ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['pet_care'],
    aiDirectionHint:
      'Playfully relate to cat parents whose picky cats usually ignore expensive things—celebrate how instantly your cat claimed and adored this item.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'ကြောင်ချစ်သူချင်း ရယ်မောချစ်စရာ ပြောပြနေသလို သွက်လက်',
      styleInstructionSeed:
        'Speak in playful, adoring cat-parent Myanmar with amused delight at winning over a picky feline boss.',
    },
  },
  {
    id: 'vo_hl_dog_walk_outing_gear',
    number: 411,
    name: 'Easy Dog Walk & Outing Gear',
    descMy: 'ခွေးလေးနဲ့ အပြင်လမ်းလျှောက်/ခရီးထွက်တိုင်း သက်သောင့်သက်သာ အဆင်ပြေစေတဲ့ ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['pet_care'],
    aiDirectionHint:
      'Highlight tangle-free walks, portable water/treats, comfy harness fit, or easy cleanup that makes every dog outing smoother and happier.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'ခွေးလေးနဲ့လမ်းလျှောက်ထွက်သလို ပျော်ရွှင်လန်းဆန်း နွေးထွေး',
      styleInstructionSeed:
        'Speak in upbeat, warm dog-lover Myanmar with cheerful outdoor energy and practical care for happy walks.',
    },
  },
  {
    id: 'vo_hl_pet_bath_groom_no_drama',
    number: 412,
    name: 'Stress-Free Pet Grooming Hack',
    descMy: 'ရေချိုး/အမွေးဖြီး/လက်သည်းညှပ်ချိန် မရုန်းဘဲ အေးအေးဆေးဆေး လုပ်ပေးနိုင်တဲ့ ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['pet_care'],
    aiDirectionHint:
      'Relate to pet bath-time and grooming struggles—show how gentle design, low noise, or easy grip makes home grooming calmer for both pet and human.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'Pet လေးတွေ စိတ်အေးချမ်းအောင် ညင်သာနွေးထွေး ပြောဟန်',
      styleInstructionSeed:
        'Speak in gentle, reassuring pet-care Myanmar conveying calm patience and relieved grooming ease.',
    },
  },
  {
    id: 'vo_hl_pet_feeding_bowl_clean',
    number: 413,
    name: 'Clean & Easy Pet Feeding Setup',
    descMy: 'အစာခွက်/ရေခွက် မဖိတ်မစင်ဘဲ သန့်သန့်ရှင်းရှင်း ကျွေးလို့ရတဲ့ Pet Care ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['pet_care', 'home_kitchen'],
    aiDirectionHint:
      'Highlight spill-free feeding, easy rinsing, fresh water flow, or comfortable eating posture that keeps both pets healthy and floors spotless.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'သန့်ရှင်းအဆင်ပြေကြောင်း ဖော်ရွေရှင်းလင်း ပြောပြဟန်',
      styleInstructionSeed:
        'Speak in friendly, thoughtful pet-parent Myanmar highlighting clean daily routines and happy mealtime.',
    },
  },
  {
    id: 'vo_hl_pet_boredom_buster_toy',
    number: 414,
    name: 'Happy Busy Pet Playtime Fix',
    descMy: 'အိမ်မှာတစ်ကောင်တည်းကျန်ခဲ့ချိန် မပျင်းဘဲ ပျော်ပျော်ရွှင်ရွှင် ဆော့နေစေမယ့် ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['pet_care'],
    aiDirectionHint:
      'Speak to busy pet parents who want their furry friend entertained, active, and not scratching furniture while they work.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Leda',
      temperature: 1.2,
      paceMy: 'ကစားနေသလို ပျော်ရွှင်တက်ကြွ ချစ်စရာကောင်းတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in playful, cheerful, animated Myanmar capturing joyful pet playtime energy.',
    },
  },
  {
    id: 'vo_hl_pet_cozy_nap_bed_love',
    number: 415,
    name: 'Cozy Pet Nap Corner Upgrade',
    descMy: 'အိပ်ရာလေးချပေးလိုက်တာနဲ့ ချက်ချင်းတက်ခွေအိပ်သွားတဲ့ ချစ်စရာ Cozy Pet ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['pet_care', 'home_kitchen'],
    aiDirectionHint:
      'Describe ultra-soft washable pet comfort or cooling mats—melting viewers with how peacefully pets nap the moment you set it down.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'နူးညံ့ချစ်စရာကောင်းပြီး စိတ်ကြည်နူးစရာ နွေးထွေးလေသံ',
      styleInstructionSeed:
        'Speak in cozy, tender, smiling Myanmar evoking a fluffy pet curled up happily in a soft new spot.',
    },
  },
  {
    id: 'vo_hl_eco_reusable_smart_home',
    number: 416,
    name: 'Reusable Eco-Smart Home Swap',
    descMy: 'တစ်ခါသုံးတွေ ခဏခဏမဝယ်ရဘဲ ပြန်သုံးလို့ရလို့ ပိုက်ဆံပါချွေတာနိုင်တဲ့ Smart Swap ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'food_beverage', 'general_product'],
    aiDirectionHint:
      'Combine eco-smart habits with real wallet savings—show how switching to this washable/reusable item pays for itself quickly and cuts clutter.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'စမတ်ကျကျ ချွေတာသုံးစွဲတတ်တဲ့ ဖော်ရွေကြည်လင် လေသံ',
      styleInstructionSeed:
        'Speak in sensible, upbeat eco-friendly Myanmar emphasizing smart reusable value and tidy simplicity.',
    },
  },
  {
    id: 'vo_hl_ice_cold_tumbler_all_day',
    number: 417,
    name: 'All-Day Ice-Cold Drink Tumbler',
    descMy: 'မနက်ထည့်ထားတဲ့ ရေခဲက ညနေထိမပျော်ဘဲ အေးစိမ့်နေစေတဲ့ Drinkware Proof ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'food_beverage', 'wellness_fitness'],
    aiDirectionHint:
      'Celebrate ice-cold refreshment lasting for hours in hot weather—leak-proof lid, zero desk condensation rings, and cute colors that make you drink more water.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'ရေခဲရေအေးအေးလေး သောက်ရသလို လန်းဆန်းတက်ကြွ',
      styleInstructionSeed:
        'Speak in crisp, refreshing, enthusiastic conversational Myanmar highlighting long-lasting cold retention and stylish daily carry.',
    },
  },
  {
    id: 'vo_hl_zero_assembly_open_use',
    number: 418,
    name: 'Open Box, Use Immediately Ease',
    descMy: 'တပ်ဆင်ရခက်မှာ မပူရဘဲ ဗူးဖောက်တာနဲ့ ချက်ချင်းသုံးလို့ရတဲ့ Zero-Fuss ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'pet_care'],
    aiDirectionHint:
      'Reassure buyers who hate complicated manuals or screwdrivers—unbox, snap or plug in, and enjoy instant usefulness within seconds.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'လွယ်ကူရိုးရှင်းကြောင်း ပြတ်သားစိတ်အေးစေတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in clear, reassuring, practical Myanmar removing all setup anxiety with upbeat simplicity.',
    },
  },
  {
    id: 'vo_hl_worth_every_baht_home_find',
    number: 419,
    name: 'Top Home & Tech Find of the Month',
    descMy: 'ဒီလထဲ ဝယ်သမျှ အိမ်သုံး/Tech ပစ္စည်းတွေထဲ နံပါတ် ၁ အတန်ဆုံးရွေးချယ်မှု ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'pet_care', 'general_product'],
    aiDirectionHint:
      'Crown this item your #1 favorite home, tech, or pet discovery of the month—backing up the bold praise with one concrete everyday moment it improved.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'တကယ်အကြိုက်ဆုံး နံပါတ် ၁ အဖြစ် ယုံကြည်မှုအပြည့် ညွှန်းပြဟန်',
      styleInstructionSeed:
        'Speak in confident, warmly enthusiastic reviewer Myanmar naming a standout monthly favorite with sincere clarity.',
    },
  },
  {
    id: 'vo_hl_home_tech_pets_master_50',
    number: 420,
    name: 'Ultimate Home, Tech & Pets Master #50',
    descMy: 'နေ့စဉ်အခက်အခဲ Hook + လက်တွေ့ Demo Proof + အိမ်တိုင်းရှိသင့် CTA အစုံပါ Master ဟန်',
    category: 'home_lifestyle_vo',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'pet_care', 'food_beverage'],
    aiDirectionHint:
      'Combine an instant everyday-life hook, crisp visual demonstration proof of convenience/durability, and a smart practical basket CTA—the flagship Home, Tech & Pets closer.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'လက်တွေ့ Demo + ယုံကြည်စိတ်ချရမှု အပြည့်စုံဆုံး Master ဟန်',
      styleInstructionSeed:
        'Speak in crisp, authoritative yet warm flagship-reviewer Myanmar: hook with a relatable daily hassle, prove effortless performance clearly, and close with an irresistible practical invite.',
    },
  },
];
