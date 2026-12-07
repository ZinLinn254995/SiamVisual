import type { VoiceoverScriptStyle } from './voiceoverStyleLibrary';

export type BeautyWellnessExtraStyleId =
  | 'vo_bw_sunscreen_zero_whitecast'
  | 'vo_bw_oily_skin_matte_balance'
  | 'vo_bw_dry_skin_plump_hydrate'
  | 'vo_bw_acne_prone_lightweight'
  | 'vo_bw_lip_tint_transfer_proof'
  | 'vo_bw_no_makeup_makeup_glow'
  | 'vo_bw_sweatproof_commute_base'
  | 'vo_bw_two_min_morning_face'
  | 'vo_bw_double_cleanse_melt_off'
  | 'vo_bw_body_lotion_silky_scent'
  | 'vo_bw_shower_routine_spa_vibe'
  | 'vo_bw_underarm_fresh_confidence'
  | 'vo_bw_hand_nail_cuticle_polish'
  | 'vo_bw_hair_frizz_humidity_tame'
  | 'vo_bw_scalp_fresh_volume_lift'
  | 'vo_bw_fragrance_layering_secret'
  | 'vo_bw_pocket_perfume_touchup'
  | 'vo_bw_morning_stretch_energy'
  | 'vo_bw_neck_shoulder_desk_relief'
  | 'vo_bw_hydration_daily_reminder'
  | 'vo_bw_beginner_skincare_starter'
  | 'vo_bw_mens_grooming_zero_fuss'
  | 'vo_bw_budget_drugstore_gem'
  | 'vo_bw_luxury_vanity_ritual'
  | 'vo_bw_travel_mini_pouch_hero'
  | 'vo_bw_texture_swatch_asmr_feel'
  | 'vo_bw_layer_under_makeup_smooth'
  | 'vo_bw_post_sun_cooling_soothe'
  | 'vo_bw_blush_sun_kissed_flush'
  | 'vo_bw_lash_brow_awake_eyes'
  | 'vo_bw_oral_fresh_smile_ready'
  | 'vo_bw_foot_heel_soft_pamper'
  | 'vo_bw_gym_bag_fresh_reset'
  | 'vo_bw_teen_gentle_first_pick'
  | 'vo_bw_bridal_event_prep_glow'
  | 'vo_bw_night_mask_wake_up_fresh'
  | 'vo_bw_beauty_tool_upgrade_hack'
  | 'vo_bw_fragrance_free_pure_feel'
  | 'vo_bw_holy_grail_empty_bottle'
  | 'vo_bw_beauty_wellness_master_50';

export const BEAUTY_WELLNESS_EXTRA_STYLES: VoiceoverScriptStyle[] = [
  // Category 7 Expansion: Beauty, Skincare & Wellness (11 - 50 -> global #341 - #380)
  {
    id: 'vo_bw_sunscreen_zero_whitecast',
    number: 341,
    name: 'Zero White-Cast Sunscreen Proof',
    descMy: 'နေရောင်ကာခရင်မ် လိမ်းပြီး မျက်နှာဖြူဖွေးမနေဘဲ သဘာဝအတိုင်း စိမ့်ဝင်ပုံ ပြောဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Highlight fast-blending, zero white-cast, non-greasy daily sun protection comfort that feels great even under midday heat and makeup.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'နေရောင်ကာခရင်မ် ပေါ့ပါးစိမ့်ဝင်ပုံကို ကြည်လင်သွက်လက် ပြောဟန်',
      styleInstructionSeed:
        'Speak in bright, reassuring skincare-creator Myanmar emphasizing seamless absorption and light breathable comfort.',
    },
  },
  {
    id: 'vo_bw_oily_skin_matte_balance',
    number: 342,
    name: 'Oily Skin Fresh Balance Guide',
    descMy: 'အဆီပြန်သားတွေအတွက် တစ်နေကုန် မျက်နှာမပြောင်ဘဲ လန်းဆန်းနေစေမယ့် ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Speak directly to oily and combination skin frustrations in humid climates—emphasizing a clean, soft-matte, balanced finish without feeling tight or chalky.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'အဆီပြန်သားအတွက် လက်တွေ့အဆင်ပြေကြောင်း ရှင်းလင်းပြတ်သား',
      styleInstructionSeed:
        'Speak in crisp, empathetic, practical beauty-advisor Myanmar with relieved clarity about fresh shine-free comfort.',
    },
  },
  {
    id: 'vo_bw_dry_skin_plump_hydrate',
    number: 343,
    name: 'Dry Skin Plump Hydration Mood',
    descMy: 'အသားခြောက်ပြီး တင်းနေသူတွေအတွက် စိုစိုအိအိ ရေဓာတ်ဖြည့်ပေးတဲ့ ခံစားမှုဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Evoke comforting moisture and supple plump hydration—especially inside air-conditioned rooms—so dry-skin viewers feel instant soothing relief.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'စိုပြေနူးညံ့မှုကို ခံစားရစေမယ့် နွေးထွေးညင်သာလေသံ',
      styleInstructionSeed:
        'Speak in soothing, velvety, nurturing skincare Myanmar conveying deep comforting hydration and bouncy softness.',
    },
  },
  {
    id: 'vo_bw_acne_prone_lightweight',
    number: 344,
    name: 'Light Non-Clogging Daily Care',
    descMy: 'ချွေးပေါက်ပိတ်မှာ စိုးရိမ်သူတွေအတွက် ပေါ့ပါးညင်သာစွာ သုံးနိုင်ပုံ ပြောဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Focus on featherlight texture, clean daily comfort, and gentle non-heavy wear—keeping claims realistic and avoiding medical treatment/cure language.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'စိတ်ချလက်ချ သုံးနိုင်ကြောင်း ညင်သာယုံကြည်ရသော လေသံ',
      styleInstructionSeed:
        'Speak in calm, gentle, trustworthy conversational Myanmar focusing on lightweight breathable everyday skin comfort.',
    },
  },
  {
    id: 'vo_bw_lip_tint_transfer_proof',
    number: 345,
    name: 'Lip Tint & Gloss Stain Test',
    descMy: 'နှုတ်ခမ်းနီအရောင်လှပုံ၊ ရေသောက်လည်း မပျက်လွယ်ဘဲ နှုတ်ခမ်းမခြောက်ပုံ Review ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Spotlight juicy shade payoff, comfortable non-drying lip feel, and easy everyday flattering stain that lasts through coffee and meals.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'နှုတ်ခမ်းနီအရောင် စမ်းပြနေသလို ချစ်စရာသွက်လက် တက်ကြွ',
      styleInstructionSeed:
        'Speak in lively, expressive beauty-bestie Myanmar excitedly describing juicy color payoff and comfy wear.',
    },
  },
  {
    id: 'vo_bw_no_makeup_makeup_glow',
    number: 346,
    name: 'No-Makeup Makeup Natural Look',
    descMy: 'မိတ်ကပ်မလိမ်းထားသလို သဘာဝအတိုင်း ကြည်လင်လှပနေစေတဲ့ Natural Beauty ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Celebrate effortless "my skin but better" freshness—light, seamless, natural-looking radiance ideal for school, work, or casual errands.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.9,
      paceMy: 'သဘာဝဆန်ဆန် ပေါ့ပါးကြည်လင်ပြီး ချစ်စရာကောင်းတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in breezy, fresh, effortless beauty-vlog Myanmar highlighting natural radiant simplicity.',
    },
  },
  {
    id: 'vo_bw_sweatproof_commute_base',
    number: 347,
    name: 'Sweat-Friendly All-Day Base',
    descMy: 'နေပူထဲသွားလာ ချွေးထွက်လည်း မျက်နှာမကွက်မပြယ်ဘဲ ကြာရှည်ခံပုံ ပြောဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Address hot-weather commuting reality: praise smooth staying power, natural tone grip, and looking freshly put-together from morning till evening.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'တစ်နေကုန် ခံနိုင်ရည်စစ်ပြသလို ယုံကြည်မှုအပြည့် သွက်လက်',
      styleInstructionSeed:
        'Speak in confident, practical beauty-tester Myanmar emphasizing reliable all-day fresh wear in warm weather.',
    },
  },
  {
    id: 'vo_bw_two_min_morning_face',
    number: 348,
    name: '2-Minute Morning Fresh Face',
    descMy: 'မနက်ခင်းအလျင်လိုချိန် ၂ မိနစ်တည်းနဲ့ မျက်နှာလန်းဆန်းသွားစေတဲ့ Quick Beauty ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Appeal to sleepy busy mornings—just a quick swipe or pat with this product takes you from tired-looking to awake and polished in two minutes flat.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.0,
      paceMy: 'မနက်ခင်း ၂ မိနစ်ပြင်ဆင်မှုလို မြန်ဆန်သွက်လက် လန်းဆန်း',
      styleInstructionSeed:
        'Speak in brisk, cheerful morning-routine Myanmar with playful energy and practical time-saving charm.',
    },
  },
  {
    id: 'vo_bw_double_cleanse_melt_off',
    number: 349,
    name: 'Effortless Makeup Melt Cleanse',
    descMy: 'မိတ်ကပ်နဲ့ နေရောင်ကာခရင်မ်တွေကို မပွတ်တိုက်ရဘဲ ညင်သာစွာ သန့်စင်ပေးတဲ့ ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Describe the deeply satisfying feeling of melting away the day\'s makeup and sunscreen gently, leaving skin soft, clean, and never stripped.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'မျက်နှာသစ်ပြီး လန်းဆန်းသက်သာသွားသလို နူးညံ့ကြည်လင်',
      styleInstructionSeed:
        'Speak in soothing, fresh, satisfied skincare Myanmar capturing that clean-skin relief at the end of the day.',
    },
  },
  {
    id: 'vo_bw_body_lotion_silky_scent',
    number: 350,
    name: 'Silky Body Care & Soft Scent',
    descMy: 'တစ်ကိုယ်လုံး အသားအရေ နူးညံ့ချောမွေ့ပြီး ရနံ့သင်းသင်းလေး စွဲကျန်နေပုံ ပြောဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry'],
    aiDirectionHint:
      'Focus on velvety fast-absorbing body care—silky smooth limbs, zero sticky residue on bedsheets or clothes, and a lingering soft clean scent.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'နူးညံ့သင်းပျံ့ပြီး သက်သောင့်သက်သာရှိစေတဲ့ Body Care လေသံ',
      styleInstructionSeed:
        'Speak in warm, silky, pampering Myanmar conveying soft skin comfort and delicate lingering fragrance.',
    },
  },
  {
    id: 'vo_bw_shower_routine_spa_vibe',
    number: 351,
    name: 'Everything-Shower Home Spa',
    descMy: 'ရေချိုးခန်းထဲမှာ Spa ရောက်နေသလို စိတ်အပန်းပြေလန်းဆန်းစေတဲ့ Shower Routine ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'home_kitchen', 'fragrance_jewelry'],
    aiDirectionHint:
      'Turn an ordinary shower into a mini spa escape—rich lather, gentle scrub or soothing aroma, and stepping out feeling refreshed from head to toe.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'Spa ရောက်နေသလို အေးချမ်းနူးညံ့ စိတ်အပန်းပြေ',
      styleInstructionSeed:
        'Speak in serene, spa-like, sensory Myanmar with gentle soothing tempo and fresh pampered warmth.',
    },
  },
  {
    id: 'vo_bw_underarm_fresh_confidence',
    number: 352,
    name: 'Fresh All-Day Confidence Care',
    descMy: 'ချွေးနံ့/စေးကပ်မှု စိတ်မပူရဘဲ တစ်နေကုန် ယုံကြည်မှုအပြည့် လန်းဆန်းနေစေမယ့် ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Speak candidly and tactfully like a trusted friend about staying fresh, dry, and confident through busy hot days without staining clothes.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'ရင်းနှီးပွင့်လင်းပြီး ယုံကြည်မှုတိုးစေတဲ့ နေ့စဉ်ဂရုစိုက်မှုလေသံ',
      styleInstructionSeed:
        'Speak in friendly, candid, reassuring conversational Myanmar emphasizing crisp all-day freshness and confidence.',
    },
  },
  {
    id: 'vo_bw_hand_nail_cuticle_polish',
    number: 353,
    name: 'Soft Hands & Neat Nail Care',
    descMy: 'လက်ဖဝါးနူးညံ့ပြီး လက်သည်းလေးတွေ သပ်သပ်ရပ်ရပ် လှနေစေမယ့် Detail Care ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Highlight the classy detail of well-cared-for hands and tidy glossy nails—fast-absorbing, desk-friendly, and instantly polished.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'သပ်ရပ်နူးညံ့ပြီး ဂရုတစိုက်လှပမှု ဖော်ပြတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in refined, gentle, neat beauty-editorial Myanmar celebrating delicate hand and nail polish details.',
    },
  },
  {
    id: 'vo_bw_hair_frizz_humidity_tame',
    number: 354,
    name: 'Humidity Frizz-Taming Hair Fix',
    descMy: 'ရာသီဥတုစိုထိုင်းလို့ ဆံပင်ဖွာနေတာကို ချက်ချင်းပြေပြစ်ချောမွေ့စေတဲ့ Hair Care ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Relate directly to frizzy flyaway hair in humid weather—show how smoothly this hair product tames frizz while keeping hair bouncy and light, never weighed down.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'ဆံပင်ချောမွေ့သွားလို့ သဘောကျပျော်ရွှင်တဲ့ သွက်လက်ဟန်',
      styleInstructionSeed:
        'Speak in upbeat, relieved beauty-creator Myanmar celebrating silky smooth frizz-free hair.',
    },
  },
  {
    id: 'vo_bw_scalp_fresh_volume_lift',
    number: 355,
    name: 'Fresh Scalp & Airy Volume',
    descMy: 'ဦးရေပြားအေးမြသန့်ရှင်းပြီး ဆံပင်ပြားကပ်မနေဘဲ ဖောင်းဖောင်းလေးလှစေတဲ့ ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Describe the crisp, cooling, airy cleanliness of a refreshed scalp and lightweight bouncy hair volume that stays fresh even in tropical heat.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'ဦးရေပြားအေးမြလန်းဆန်းသလို ကြည်လင်ပေါ့ပါး',
      styleInstructionSeed:
        'Speak in crisp, breezy, refreshing Myanmar highlighting airy clean lightness and bouncy hair feel.',
    },
  },
  {
    id: 'vo_bw_fragrance_layering_secret',
    number: 356,
    name: 'Signature Scent Layering Tip',
    descMy: 'ကိုယ်ပိုင် Signature ရနံ့လေး ကြာကြာစွဲအောင် တွဲသုံးနည်းလျှို့ဝှက်ချက် ပြောဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['fragrance_jewelry', 'skincare_makeup'],
    aiDirectionHint:
      'Share an insider fragrance-lover tip on scent notes and layering so the aroma lingers softly from morning commute through evening dinner.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'ရနံ့ကျွမ်းကျင်သူလို ချိုသာခန့်ညားပြီး ဆွဲဆောင်မှုရှိ',
      styleInstructionSeed:
        'Speak in velvety, poised, alluring Myanmar sharing a refined fragrance-layering secret with intimate charm.',
    },
  },
  {
    id: 'vo_bw_pocket_perfume_touchup',
    number: 357,
    name: 'On-the-Go Pocket Scent Touch-Up',
    descMy: 'အိတ်ထဲအမြဲဆောင်ထားပြီး အချိန်မရွေး မွှေးပျံ့လန်းဆန်းနေစေတဲ့ Mini Scent ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['fragrance_jewelry', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Highlight cute purse-friendly portability—a quick spritz or swipe before stepping into a cafe, meeting, or date keeps you smelling effortlessly fresh.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'အိတ်ထဲကထုတ်ပြသလို ပေါ့ပါးချစ်စရာ သွက်လက်',
      styleInstructionSeed:
        'Speak in bright, breezy, stylish Myanmar like sharing your favorite purse essential with a friend.',
    },
  },
  {
    id: 'vo_bw_morning_stretch_energy',
    number: 358,
    name: 'Morning Mobility & Fresh Energy',
    descMy: 'မနက်ခင်း အကြောလျှော့/လေ့ကျင့်ခန်းလုပ်ပြီး တစ်နေ့တာလန်းဆန်းစေတဲ့ Wellness ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['wellness_fitness', 'food_beverage'],
    aiDirectionHint:
      'Inspire an energizing morning wellness habit—feeling light, awake, and active—without promising medical outcomes.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'မနက်ခင်းလေ့ကျင့်ခန်းလို လန်းဆန်းတက်ကြွ အားရှိစရာ',
      styleInstructionSeed:
        'Speak in bright, invigorating, optimistic wellness-creator Myanmar with crisp fresh morning energy.',
    },
  },
  {
    id: 'vo_bw_neck_shoulder_desk_relief',
    number: 359,
    name: 'Desk-Worker Comfort & Relax',
    descMy: 'ကွန်ပျူတာရှေ့ တစ်နေကုန်ထိုင်ပြီး ဇက်ကြော/ပခုံးညောင်းသူတွေ သက်သာစေတဲ့ ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['wellness_fitness', 'home_kitchen'],
    aiDirectionHint:
      'Empathize with office workers, students, and phone users with stiff shoulders—focusing on cozy daily comfort and relaxation relief without medical claims.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Gacrux',
      temperature: 0.9,
      paceMy: 'ညောင်းညာမှုပြေပျောက်သလို စာနာနွေးထွေး သက်သာစရာ',
      styleInstructionSeed:
        'Speak in warm, empathetic, comforting Myanmar conveying gentle relaxation after long hours at a desk.',
    },
  },
  {
    id: 'vo_bw_hydration_daily_reminder',
    number: 360,
    name: 'Daily Hydration & Glow Habit',
    descMy: 'နေ့တိုင်း ရေများများသောက်/အတွင်းပိုင်းဂရုစိုက်ဖို့ သတိပေးရင်း Product ချိတ်ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['wellness_fitness', 'food_beverage', 'home_kitchen'],
    aiDirectionHint:
      'Tie the product naturally into a cheerful daily hydration or inside-out wellness routine that is genuinely easy to stick with every day.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'ကျန်းမာရေးအလေ့အကျင့်ကောင်း အကြံပေးသလို ကြည်လင်ဖော်ရွေ',
      styleInstructionSeed:
        'Speak in fresh, upbeat, caring conversational Myanmar encouraging an effortless everyday hydration habit.',
    },
  },
  {
    id: 'vo_bw_beginner_skincare_starter',
    number: 361,
    name: 'Skincare Beginner Simple Start',
    descMy: 'Skincare စလိမ်းချင်ပေမယ့် ဘာကစရမှန်းမသိသူတွေအတွက် အလွယ်ဆုံးလမ်းညွှန်ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Remove overwhelm for skincare beginners—keep explanations crystal clear, jargon-free, and reassuring so anyone feels confident starting with this easy pick.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'အစကနေ နားလည်လွယ်အောင် ဖော်ရွေရှင်းလင်း လမ်းညွှန်ဟန်',
      styleInstructionSeed:
        'Speak in patient, friendly, zero-jargon Myanmar like a kind older sibling helping a beginner choose their first routine.',
    },
  },
  {
    id: 'vo_bw_mens_grooming_zero_fuss',
    number: 362,
    name: 'Zero-Fuss Men\'s Grooming Pick',
    descMy: 'အမျိုးသားတွေ အဆင့်တွေအများကြီးမလုပ်ချင်ဘဲ ရှင်းရှင်းသန့်သန့်လန်းစေမယ့် ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry', 'wellness_fitness'],
    aiDirectionHint:
      'Direct, crisp, no-nonsense grooming pitch for men (or girlfriends buying for them)—fast, clean, non-greasy, and effortlessly sharp.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'တိုတိုရှင်းရှင်း သန့်ပြန့်ခန့်ညားတဲ့ Men\'s Grooming လေသံ',
      styleInstructionSeed:
        'Speak in crisp, grounded, direct Myanmar with clean modern confidence and practical no-fuss clarity.',
    },
  },
  {
    id: 'vo_bw_budget_drugstore_gem',
    number: 363,
    name: 'Affordable Everyday Beauty Gem',
    descMy: 'ဈေးအရမ်းသက်သာပြီး Quality က Brand ကြီးတွေလို ကောင်းနေတဲ့ Beauty Find ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry'],
    aiDirectionHint:
      'Celebrate discovering a wallet-friendly beauty gem that delivers silky texture and gorgeous performance without hurting a student or monthly budget.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'ဈေးတန်ပြီး ကောင်းလွန်းလို့ အံ့ဩပျော်ရွှင်နေတဲ့ Beauty ဟန်',
      styleInstructionSeed:
        'Speak in excited, savvy beauty-bargain Myanmar with genuine delight at finding high performance for a small price.',
    },
  },
  {
    id: 'vo_bw_luxury_vanity_ritual',
    number: 364,
    name: 'Vanity Luxury Pamper Moment',
    descMy: 'မှန်တင်ခုံပေါ် တင်ထားရုံနဲ့တင် လှပခန့်ညားပြီး ကိုယ့်ကိုယ်ကို ဂရုစိုက်ရတဲ့ Luxury ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry'],
    aiDirectionHint:
      'Highlight gorgeous packaging, refined sensory texture, and the indulgent little luxury of making your daily vanity routine feel special.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'မှန်တင်ခုံ Luxury ကြော်ငြာလို ခန့်ညားသိမ်မွေ့ ညင်သာ',
      styleInstructionSeed:
        'Speak in smooth, polished, boutique-beauty Myanmar with refined elegance and unhurried sensory grace.',
    },
  },
  {
    id: 'vo_bw_travel_mini_pouch_hero',
    number: 365,
    name: 'Makeup Pouch Travel Essential',
    descMy: 'မိတ်ကပ်အိတ်ထဲ/ခရီးသွားအိတ်ထဲ နေရာမယူဘဲ အမြဲပါသင့်တဲ့ Travel Beauty ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry', 'bags_accessories'],
    aiDirectionHint:
      'Spotlight spill-proof compact packaging and multi-purpose usefulness inside a handbag or weekend travel pouch.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'မိတ်ကပ်အိတ်ထဲက ထုတ်ပြနေသလို ပေါ့ပါးသွက်လက် ရင်းနှီး',
      styleInstructionSeed:
        'Speak in breezy, practical, upbeat beauty-travel Myanmar highlighting compact convenience and everyday touch-ups.',
    },
  },
  {
    id: 'vo_bw_texture_swatch_asmr_feel',
    number: 366,
    name: 'Silky Texture Swatch Sensory',
    descMy: 'လက်ဖမိုးပေါ် Swatch ဆွဲပြရင်း Texture နူးညံ့စိမ့်ဝင်ပုံကို ASMR ဆန်ဆန် ပြောဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Pair directly with close-up swatch footage—describing gel-cream bounce, watery glide, velvet pigment, or silky melt in soothing tactile Burmese.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Aoede',
      temperature: 0.7,
      paceMy: 'Texture ခံစားမှုပေါ်လွင်အောင် ညင်သာတိုးညင်း အေးချမ်း',
      styleInstructionSeed:
        'Speak in soft, tactile, ASMR-inspired beauty Myanmar with gentle pauses letting viewers savor the silky texture.',
    },
  },
  {
    id: 'vo_bw_layer_under_makeup_smooth',
    number: 367,
    name: 'Smooth Under-Makeup Prep Base',
    descMy: 'မိတ်ကပ်မလိမ်းခင် အောက်ခံလိမ်းထားရင် မိတ်ကပ်မကွက်၊ မလိပ်ဘဲ ချောမွေ့နေပုံ ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Address pilling and patchy foundation frustrations: praise how seamlessly this prep step grips makeup and creates a smooth, natural canvas.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'မိတ်ကပ်အောက်ခံ Prep လျှို့ဝှက်ချက်ကို ရှင်းလင်းယုံကြည်စွာ ပြောဟန်',
      styleInstructionSeed:
        'Speak in knowledgeable, reassuring makeup-artist Myanmar with crisp clarity on smooth non-pilling skin prep.',
    },
  },
  {
    id: 'vo_bw_post_sun_cooling_soothe',
    number: 368,
    name: 'After-Sun Cooling Refresh Care',
    descMy: 'နေပူထဲကပြန်လာပြီး အသားအရေပူစပ်နေချိန် အေးမြသက်သာသွားစေတဲ့ Refresh ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Capture the instant cooling comfort of applying a refreshing gel, mist, or soothing care step right after coming inside from scorching hot sun.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'အေးမြသက်သာသွားသလို ကြည်လင်နူးညံ့ စိတ်အေးချမ်း',
      styleInstructionSeed:
        'Speak in cool, soothing, refreshing Myanmar evoking instant comforting chill on sun-warmed skin.',
    },
  },
  {
    id: 'vo_bw_blush_sun_kissed_flush',
    number: 369,
    name: 'Natural Sun-Kissed Cheek Flush',
    descMy: 'ပါးလေးနီနီရဲရဲ ကျန်းမာချစ်စရာကောင်းတဲ့ Sun-Kissed Flush ခံစားမှုပြောဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Celebrate a soft, blendable, natural rosy flush that wakes up the whole face in seconds without looking heavy or powdery.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ချစ်စရာကောင်းပြီး လန်းဆန်းတောက်ပတဲ့ Cheek Makeup ဟန်',
      styleInstructionSeed:
        'Speak in sweet, radiant, cheerful beauty-creator Myanmar celebrating effortless natural rosy radiance.',
    },
  },
  {
    id: 'vo_bw_lash_brow_awake_eyes',
    number: 370,
    name: 'Wide-Awake Lash & Brow Lift',
    descMy: 'မျက်တောင်/မျက်ခုံးလေး သပ်သပ်ရပ်ရပ်ထောင်တက်ပြီး မျက်လုံးပိုလှပိုလန်းစေတဲ့ ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Highlight smudge-resistant, clump-free eye/brow definition that instantly makes tired eyes look wide awake and neatly framed all day.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'မျက်လုံးလန်းဆန်းလှပသွားပုံကို သွက်လက်တိကျ ပြောဟန်',
      styleInstructionSeed:
        'Speak in bright, crisp, expressive beauty Myanmar pointing out clean lifted definition and smudge-free hold.',
    },
  },
  {
    id: 'vo_bw_oral_fresh_smile_ready',
    number: 371,
    name: 'Fresh Smile & Breath Confidence',
    descMy: 'စကားပြောတိုင်း/ပြုံးလိုက်တိုင်း လန်းဆန်းယုံကြည်မှုအပြည့်ဖြစ်စေတဲ့ Smile Care ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['wellness_fitness', 'skincare_makeup'],
    aiDirectionHint:
      'Focus on crisp minty freshness, bright confident smiles, and everyday self-care polish before coffee dates, work meetings, or close conversations.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'ပြုံးပြုံးရွှင်ရွှင် လန်းဆန်းတက်ကြွ ယုံကြည်မှုအပြည့်',
      styleInstructionSeed:
        'Speak in crisp, cheerful, fresh-toned Myanmar with bright warm confidence and friendly energy.',
    },
  },
  {
    id: 'vo_bw_foot_heel_soft_pamper',
    number: 372,
    name: 'Soft Foot & Heel Home Pamper',
    descMy: 'ခြေဖနောင့်နဲ့ ခြေထောက်လေးတွေ နူးညံ့သန့်ပြန့်နေအောင် ညဘက်ဂရုစိုက်တဲ့ ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Remind viewers not to forget foot care when wearing open sandals—framing this product as a soothing, affordable bedtime pamper treat.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'ညဘက် အေးအေးဆေးဆေး ဂရုစိုက်သလို နွေးထွေးညင်သာ',
      styleInstructionSeed:
        'Speak in gentle, cozy, practical self-care Myanmar conveying comforting smoothness and simple evening pampering.',
    },
  },
  {
    id: 'vo_bw_gym_bag_fresh_reset',
    number: 373,
    name: 'Post-Workout Fresh Reset Routine',
    descMy: 'Gym/အားကစားလုပ်ပြီး ချွေးထွက်ထားတာကို မြန်မြန်လန်းဆန်းသွားစေတဲ့ Reset ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['wellness_fitness', 'skincare_makeup', 'food_beverage'],
    aiDirectionHint:
      'Capture that invigorating post-workout refresh—wiping away sweat, hydrating, or misting up so you leave the gym feeling clean and glowing.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Fenrir',
      temperature: 1.0,
      paceMy: 'အားကစားလုပ်ပြီး လန်းဆန်းတက်ကြွနေတဲ့ Active Wellness ဟန်',
      styleInstructionSeed:
        'Speak in vibrant, fresh, active-lifestyle Myanmar with energetic post-workout glow and crisp positivity.',
    },
  },
  {
    id: 'vo_bw_teen_gentle_first_pick',
    number: 374,
    name: 'Gentle First Beauty Routine',
    descMy: 'ကျောင်းသူ/လူငယ်လေးတွေအတွက် ပေါ့ပေါ့ပါးပါး မလေးဘဲ သုံးလို့ကောင်းတဲ့ ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Keep it light, cute, gentle, and wallet-friendly—ideal for younger shoppers wanting a clean, fresh, age-appropriate everyday look.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'လူငယ်ဆန်ဆန် ချစ်စရာပေါ့ပါးပြီး နူးညံ့ရင်းနှီး',
      styleInstructionSeed:
        'Speak in sweet, youthful, gentle conversational Myanmar with breezy friendliness and wholesome charm.',
    },
  },
  {
    id: 'vo_bw_bridal_event_prep_glow',
    number: 375,
    name: 'Event-Ready Radiant Prep Glow',
    descMy: 'ပွဲတက်/ဓာတ်ပုံရိုက်မယ့်ရက်အတွက် အသားအရေ ကြည်လင်တောက်ပနေအောင် ပြင်ဆင်ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry'],
    aiDirectionHint:
      'Frame as the secret beauty prep step before weddings, graduation photos, or big nights out so your skin and look stay radiant on camera.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'အထူးပွဲတက်ပြင်ဆင်သလို ကြည်လင်တောက်ပ ခန့်ညား',
      styleInstructionSeed:
        'Speak in luminous, graceful, celebratory beauty Myanmar evoking confident red-carpet or special-day radiance.',
    },
  },
  {
    id: 'vo_bw_night_mask_wake_up_fresh',
    number: 376,
    name: 'Overnight Pamper Wake-Up Glow',
    descMy: 'ညဘက်လိမ်းအိပ်လိုက်ရုံနဲ့ မနက်နိုးလာရင် အသားအရေစိုအိလန်းဆန်းနေစေတဲ့ ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Highlight effortless overnight beauty sleep—apply once before bed, sleep peacefully, and wake up to soft, rested, fresh-looking radiance.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Sulafat',
      temperature: 0.7,
      paceMy: 'ညဘက်အိပ်စက်အနားယူသလို နူးညံ့အေးချမ်းပြီး မနက်ခင်းလို ကြည်လင်',
      styleInstructionSeed:
        'Speak in dreamy, tranquil bedtime-skincare Myanmar that gently brightens with morning-glow satisfaction.',
    },
  },
  {
    id: 'vo_bw_beauty_tool_upgrade_hack',
    number: 377,
    name: 'Beauty Tool Effortless Upgrade',
    descMy: 'လက်နဲ့လိမ်း/လုပ်တာထက် ဒီ Beauty Tool လေးသုံးလိုက်ရင် ပိုသပ်ရပ်မြန်ဆန်ပုံ ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'tech_gadget', 'wellness_fitness'],
    aiDirectionHint:
      'Spotlight how a smart sponge, brush, curler, massager, or hair tool instantly upgrades application speed, cleanliness, and smooth finish.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'Beauty Tool လက်တွေ့စမ်းပြသလို သွက်လက်ရှင်းလင်း စိတ်ဝင်စားဖွယ်',
      styleInstructionSeed:
        'Speak in crisp, savvy beauty-hack Myanmar demonstrating a clever upgrade with genuine impressed energy.',
    },
  },
  {
    id: 'vo_bw_fragrance_free_pure_feel',
    number: 378,
    name: 'Minimalist Pure Comfort Pick',
    descMy: 'အနံ့ပြင်းတာမကြိုက်သူတွေအတွက် ရှင်းရှင်းသန့်သန့် ညင်သာတဲ့ Minimal Beauty ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Appeal to shoppers who prefer clean, mild, understated formulas without heavy overpowering perfume—calm, transparent, and reassuring.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'ရှင်းလင်းတည်ငြိမ်ပြီး စိတ်ချယုံကြည်ရသော Minimal Care လေသံ',
      styleInstructionSeed:
        'Speak in calm, clean, reassuring minimalist Myanmar emphasizing pure gentle everyday comfort.',
    },
  },
  {
    id: 'vo_bw_holy_grail_empty_bottle',
    number: 379,
    name: 'Empty-Bottle Holy Grail Proof',
    descMy: '"ဘူးကုန်သွားလို့ ထပ်မှာထားရတဲ့ ကိုယ့်ရဲ့ Holy Grail!" တကယ်သုံးကုန်သက်သေဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'fragrance_jewelry'],
    aiDirectionHint:
      'Use the strongest beauty social proof—finishing a whole bottle/tube to the last drop and immediately restocking because nothing else compares.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'တကယ်ဘူးကုန်အောင်သုံးပြီး ထပ်ဝယ်ကြောင်း ရိုးသားတက်ကြွ ပြောဟန်',
      styleInstructionSeed:
        'Speak in sincere, warmly enthusiastic beauty-lover Myanmar sharing a true empty-bottle holy grail repurchase.',
    },
  },
  {
    id: 'vo_bw_beauty_wellness_master_50',
    number: 380,
    name: 'Ultimate Beauty & Glow Master #50',
    descMy: 'Texture ခံစားမှု + ရာသီဥတုနဲ့ကိုက်ညီပုံ + စိတ်ချယုံကြည်ရ CTA အစုံပါ ထိပ်တန်း Beauty ဟန်',
    category: 'beauty_wellness_vo',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'fragrance_jewelry'],
    aiDirectionHint:
      'Combine a fresh sensory hook, humid-weather comfort & realistic visible glow proof, gentle trust reassurance, and a warm inviting basket CTA—zero prohibited medical claims.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'Beauty Creator အပြည့်အစုံ ကြည်လင်နူးညံ့ပြီး ယုံကြည်စရာအကောင်းဆုံး Master ဟန်',
      styleInstructionSeed:
        'Speak in radiant, polished flagship beauty-creator Myanmar: fresh captivating opening, silky sensory warmth in the middle, and a trustworthy glowing close.',
    },
  },
];
