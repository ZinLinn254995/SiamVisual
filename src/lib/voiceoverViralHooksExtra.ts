import type { VoiceoverScriptStyle } from './voiceoverStyleLibrary';

export type ViralHooksExtraStyleId =
  | 'vo_vh_wish_i_knew_sooner'
  | 'vo_vh_wait_till_the_end'
  | 'vo_vh_nobody_talks_about'
  | 'vo_vh_stop_wasting_money'
  | 'vo_vh_if_you_struggle_callout'
  | 'vo_vh_spotted_the_trick'
  | 'vo_vh_hear_me_out'
  | 'vo_vh_red_flag_warning'
  | 'vo_vh_do_this_instead'
  | 'vo_vh_bet_you_didnt_know'
  | 'vo_vh_instant_result_first'
  | 'vo_vh_comment_baited_question'
  | 'vo_vh_cheap_looks_expensive'
  | 'vo_vh_viral_fomo_soldout'
  | 'vo_vh_tiny_detail_obsession'
  | 'vo_vh_challenge_test_hook'
  | 'vo_vh_one_second_sound_cue'
  | 'vo_vh_dont_scroll_if_you_are'
  | 'vo_vh_hard_truth_slap'
  | 'vo_vh_plot_twist_opener'
  | 'vo_vh_save_this_video_now'
  | 'vo_vh_secret_weapon_reveal'
  | 'vo_vh_five_second_rule'
  | 'vo_vh_gatekeep_no_more'
  | 'vo_vh_price_guess_game'
  | 'vo_vh_mistake_you_make_daily'
  | 'vo_vh_friend_caught_me'
  | 'vo_vh_zero_filter_realness'
  | 'vo_vh_lazy_genius_shortcut'
  | 'vo_vh_replace_three_items'
  | 'vo_vh_myanmar_in_thailand_callout'
  | 'vo_vh_late_night_scroll_catch'
  | 'vo_vh_oddly_satisfying_hook'
  | 'vo_vh_i_tested_so_you_dont_have_to'
  | 'vo_vh_under_100_baht_vibe'
  | 'vo_vh_before_you_checkout'
  | 'vo_vh_one_thing_changed_everything'
  | 'vo_vh_viral_myth_vs_fact'
  | 'vo_vh_instant_envy_flex'
  | 'vo_vh_viral_hook_master_50';

export const VIRAL_HOOKS_EXTRA_STYLES: VoiceoverScriptStyle[] = [
  // Category 1 Expansion: Viral Hooks & Scroll-Stoppers (11 - 50 -> global #101 - #140)
  {
    id: 'vo_vh_wish_i_knew_sooner',
    number: 101,
    name: '"Wish I Knew Sooner" Regret Hook',
    descMy: 'ဒါကို ဘာလို့အခုမှသိရတာလဲလို့ ခံစားချက်အပြည့် နောင်တရဟန် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['general_product', 'home_kitchen', 'skincare_makeup', 'tech_gadget'],
    aiDirectionHint:
      'Open with genuine playful regret ("ဒါကို ဘာလို့အခုမှသိရတာလဲမသိဘူး"), explain how much hassle or time it would have saved earlier, then highlight the product benefit and close with a friendly basket CTA.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'အစပိုင်း နှမြောအံ့ဩဟန်မှ နောက်ပိုင်း စိတ်ကျေနပ်ပျော်ရွှင်ဟန်',
      styleInstructionSeed:
        'Speak in expressive, relatable conversational Myanmar with playful mock-regret on the opening line, shifting into genuine delight and warm recommendation.',
    },
  },
  {
    id: 'vo_vh_wait_till_the_end',
    number: 102,
    name: '"Wait Until the End" Payoff Tease',
    descMy: 'အဆုံးထိကြည့်လိုက် မထင်မှတ်ထားတဲ့ရလဒ်မြင်ရမယ်လို့ ဆွဲခေါ်ဟန် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['home_kitchen', 'skincare_makeup', 'clothing_apparel', 'tech_gadget'],
    aiDirectionHint:
      'Hook viewers immediately by teasing a clear visual payoff coming in a few seconds, build brisk momentum through the product demonstration, and deliver a satisfying reveal + CTA.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Leda',
      temperature: 1.1,
      paceMy: 'စိတ်ဝင်စားမှုမြင့်တက်အောင် အရှိန်လေးနဲ့ ဆွဲခေါ်ပြောဟန်',
      styleInstructionSeed:
        'Speak in upbeat, suspenseful spoken Myanmar with rising anticipation on the opening tease, snappy middle pacing, and an enthusiastic payoff reveal.',
    },
  },
  {
    id: 'vo_vh_nobody_talks_about',
    number: 103,
    name: '"Why Is Nobody Talking About This?"',
    descMy: 'ဒီလောက်ကောင်းတာ ဘာလို့လူသိပ်မပြောကြတာလဲ အံ့ဩမေးခွန်းထုတ် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'bags_accessories', 'home_kitchen', 'general_product'],
    aiDirectionHint:
      'Open with sincere disbelief that such a useful underrated item is still flying under the radar, quickly prove its standout feature, and invite viewers to grab it before it goes viral.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'တကယ်အံ့ဩစိတ်ဝင်စားပြီး သူငယ်ချင်းကို မျှဝေဟန်',
      styleInstructionSeed:
        'Speak in bright, candid conversational Myanmar with genuine curiosity and mild disbelief at the start, followed by clear enthusiastic explanation.',
    },
  },
  {
    id: 'vo_vh_stop_wasting_money',
    number: 104,
    name: '"Stop Wasting Money On..." Alert',
    descMy: 'ပိုက်ဆံအလကားမကုန်အောင် ဒါလေးအရင်ကြည့်ထားလို့ သတိပေး Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Open with a protective money-saving alert warning viewers not to waste cash on weak alternatives, clearly contrast why this product delivers real value, and finish with a confident CTA.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'ပြတ်သားပြီး ဝယ်သူဘက်ကနေ ကာကွယ်အကြံပေးသလို လေသံ',
      styleInstructionSeed:
        'Speak in firm, helpful, trustworthy spoken Myanmar like a smart older sibling saving the listener from wasting money, clear emphasis on value.',
    },
  },
  {
    id: 'vo_vh_if_you_struggle_callout',
    number: 105,
    name: 'Specific Problem Group Callout',
    descMy: 'ဒီပြဿနာကြုံနေရတဲ့သူတွေအတွက်ပဲ တိုက်ရိုက်နာမည်တပ်ခေါ် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'home_kitchen', 'clothing_apparel', 'wellness_fitness'],
    aiDirectionHint:
      'Call out the exact buyer group experiencing a frustrating daily problem in the first 2 seconds so they stop scrolling immediately, then present the product as their tailored fix.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'ကိုယ့်ကိုတိုက်ရိုက်ခေါ်ပြောသလို ရင်းနှီးတိကျတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in warm, direct conversational Myanmar, targeting the listener personally in the first line with empathy before presenting the solution clearly.',
    },
  },
  {
    id: 'vo_vh_spotted_the_trick',
    number: 106,
    name: '"I Found the Real Hack" Discovery',
    descMy: 'တကယ်အလုပ်ဖြစ်တဲ့ လျှို့ဝှက်နည်းလမ်းရှာတွေ့ပြီလို့ ဝမ်းသာအားရပြော Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['home_kitchen', 'skincare_makeup', 'clothing_apparel', 'tech_gadget'],
    aiDirectionHint:
      'Frame the product as a clever everyday hack you just discovered, explain the smart mechanism in plain everyday Burmese, and close with a breezy CTA.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'နည်းလမ်းကောင်းရှာတွေ့ထားလို့ တက်ကြွသွက်လက်ဟန်',
      styleInstructionSeed:
        'Speak in sparkling, upbeat spoken Myanmar with excited discovery energy at the start and crisp, easy-to-follow delivery.',
    },
  },
  {
    id: 'vo_vh_hear_me_out',
    number: 107,
    name: '"Hear Me Out" Bold Pitch',
    descMy: 'ခဏနားထောင်ကြည့် ဒါကမထင်မှတ်လောက်အောင် အဆင်ပြေတယ်လို့ ယုံကြည်မှုအပြည့် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'food_beverage', 'bags_accessories', 'general_product'],
    aiDirectionHint:
      'Start with a bold "ခဏလေး နားထောင်ကြည့်ဦး" hook that sounds like an unstoppable friend pitching their favorite find, deliver two crisp reasons why, and wrap with a natural CTA.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'စိတ်အားထက်သန်ပြီး သူငယ်ချင်းကို အတင်းညွှန်းသလို သွက်လက်',
      styleInstructionSeed:
        'Speak in animated, persuasive friend-to-friend Myanmar with playful urgency in the opening line and genuine enthusiasm throughout.',
    },
  },
  {
    id: 'vo_vh_red_flag_warning',
    number: 108,
    name: '"Red Flag vs Green Flag" Hook',
    descMy: 'ဝယ်ရင်ရှောင်ရမယ့် Red Flag နဲ့ ဒီပစ္စည်းရဲ့ Green Flag နှိုင်းယှဉ် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Open by naming one common "Red Flag" buyers hate in cheap products of this category, then contrast it immediately with this item\'s "Green Flag" advantage.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Charon',
      temperature: 1.0,
      paceMy: 'ရှင်းလင်းပြတ်သားပြီး နှိုင်းယှဉ်ချက်ပေါ်လွင်တဲ့ စကားပြောဟန်',
      styleInstructionSeed:
        'Speak in crisp, articulate spoken Myanmar with a slight cautionary dip on the red-flag drawback and a bright approving lift on the green-flag highlight.',
    },
  },
  {
    id: 'vo_vh_do_this_instead',
    number: 109,
    name: '"Stop Doing X, Do This Instead"',
    descMy: 'အရင်နည်းအတိုင်းမလုပ်နဲ့တော့ ဒီပစ္စည်းနဲ့ပြောင်းသုံးကြည့်လို့ တန်းညွှန် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['home_kitchen', 'skincare_makeup', 'wellness_fitness', 'tech_gadget'],
    aiDirectionHint:
      'Interrupt the viewer\'s old tiring routine in sentence one ("အရင်လိုပင်ပန်းခံမနေနဲ့တော့"), immediately introduce this easier smarter replacement, and finish with a crisp CTA.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'တိုက်ရိုက်ပြတ်သားပြီး အကြံကောင်းပေးဟန်',
      styleInstructionSeed:
        'Speak in confident, actionable conversational Myanmar with decisive rhythm on the opening contrast and smooth encouraging energy at the close.',
    },
  },
  {
    id: 'vo_vh_bet_you_didnt_know',
    number: 110,
    name: '"Bet You Didn\'t Know This" Trivia',
    descMy: 'ဒါကို လူတော်တော်များများ မသိကြသေးဘူးမလား ဆိုပြီး စူးစမ်းချင်စိတ်နှိုး Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['tech_gadget', 'skincare_makeup', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Open with a clever little-known insight or smart usage detail tied directly to this product, connect it smoothly to real buyer benefit, and invite viewers to check the yellow basket.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ဗဟုသုတမျှဝေသလို ကြည်လင်စိတ်ဝင်စားဖွယ် လေသံ',
      styleInstructionSeed:
        'Speak in engaging, smart conversational Myanmar with a playful knowing tone on the opening question and clear, accessible explanation.',
    },
  },
  {
    id: 'vo_vh_instant_result_first',
    number: 111,
    name: 'Result-First Instant Proof Hook',
    descMy: 'စကားပလ္လင်မခံဘဲ ရလဒ်ကောင်းကို ပထမ ၁ စက္ကန့်မှာ တန်းပြောဖွင့် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['home_kitchen', 'skincare_makeup', 'clothing_apparel', 'footwear_sneakers'],
    aiDirectionHint:
      'Lead straight with the visible finished outcome in the very first breath ("ကြည့်လိုက် ဒီလိုချက်ချင်းပြောင်းသွားတာ"), then briefly explain what product achieved it and how to get it.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'အစကတည်းက ရလဒ်ကို တန်းပြပြီး အားမာန်ပါပါပြောဟန်',
      styleInstructionSeed:
        'Speak in energetic, proud, direct spoken Myanmar, delivering immediate punch on the opening result statement with clean, brisk follow-through.',
    },
  },
  {
    id: 'vo_vh_comment_baited_question',
    number: 112,
    name: 'Debate / Comment-Spark Question',
    descMy: 'မင်းဆိုဘယ်လိုရွေးမလဲ Comment ဝင်ဖြေချင်အောင် မေးခွန်းထုတ်ဖွင့် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'food_beverage', 'general_product'],
    aiDirectionHint:
      'Open with a fun either-or or preference question in spoken Burmese that makes viewers want to vote in comments, showcase why this product wins, and prompt both comment + basket check.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'ပရိသတ်နဲ့ အပြန်အလှန်စကားပြောသလို ပေါ့ပါးသွက်လက်',
      styleInstructionSeed:
        'Speak in playful, interactive conversational Myanmar as if chatting live with friends, using upbeat questioning intonation that invites a reply.',
    },
  },
  {
    id: 'vo_vh_cheap_looks_expensive',
    number: 113,
    name: '"Looks Expensive, Costs Peanuts" Hook',
    descMy: 'ဈေးကြီးပစ္စည်းထင်ရပေမယ့် တကယ်ဈေးတန်နေတဲ့ Shock ဖွင့်ဟန် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'fragrance_jewelry', 'footwear_sneakers'],
    aiDirectionHint:
      'Hook immediately by highlighting how luxury or high-end the item looks compared to its surprisingly approachable real price (without inventing fake discounts), then highlight craftsmanship details.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'အဆင့်အတန်းရှိပြီး ဈေးတန်မှုကို အံ့ဩဖွယ်ဖော်ပြဟန်',
      styleInstructionSeed:
        'Speak in poised, stylish conversational Myanmar with a delighted subtle reveal when contrasting the expensive look with the approachable price.',
    },
  },
  {
    id: 'vo_vh_viral_fomo_soldout',
    number: 114,
    name: '"Sold Out 3 Times" FOMO Alert',
    descMy: 'လူကြိုက်များပြီး ခဏခဏ Stock ပြတ်တတ်တဲ့ ပစ္စည်းပြန်ရောက်ပြီလို့ နှိုးဆော် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'bags_accessories', 'general_product'],
    aiDirectionHint:
      'Open with urgent friendly FOMO excitement that a popular crowd-favorite item is finally available right now, state the #1 reason people rush for it, and give a snappy basket CTA.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Leda',
      temperature: 1.2,
      paceMy: 'သွက်လက်မြန်ဆန်ပြီး မမီလိုက်မှာစိုးသလို တက်ကြွလေသံ',
      styleInstructionSeed:
        'Speak in lively, fast-moving excited Myanmar with genuine friendly urgency, keeping the voice bright and enthusiastic rather than pushy.',
    },
  },
  {
    id: 'vo_vh_tiny_detail_obsession',
    number: 115,
    name: 'Hidden Micro-Detail Zoom Hook',
    descMy: 'လူတွေသတိမထားမိတဲ့ အသေးစိတ်ဒီဇိုင်းလေးတစ်ခုကို ဆွဲထုတ်ပြော Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'tech_gadget', 'footwear_sneakers'],
    aiDirectionHint:
      'Open by zooming straight onto one tiny thoughtful design detail (stitching, clasp, texture, grip, nozzle, lining) that proves quality far better than broad claims.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'အသေးစိတ်ကို သေချာဂရုစိုက်ရှင်းပြသလို တည်ငြိမ်ကြည်လင်',
      styleInstructionSeed:
        'Speak in attentive, observant conversational Myanmar with appreciative warmth as if pointing out a clever hidden detail right up close.',
    },
  },
  {
    id: 'vo_vh_challenge_test_hook',
    number: 116,
    name: '"Let\'s Put It to the Real Test"',
    descMy: 'တကယ်ကောင်းလား မကောင်းလား လက်တွေ့စမ်းသပ်ပြမယ်လို့ စိန်ခေါ်ဖွင့် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'skincare_makeup', 'footwear_sneakers'],
    aiDirectionHint:
      'Start by challenging the product to a real hands-on durability, waterproof, comfort, or performance test right on camera, narrate the pass smoothly, and close with a credible CTA.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Puck',
      temperature: 1.0,
      paceMy: 'စမ်းသပ်စစ်ဆေးနေသလို စူးစမ်းတက်ကြွပြီး ယုံကြည်ရဟန်',
      styleInstructionSeed:
        'Speak in clear, investigative conversational Myanmar with curious challenge energy at the start and genuine impressed satisfaction at the outcome.',
    },
  },
  {
    id: 'vo_vh_one_second_sound_cue',
    number: 117,
    name: 'Crisp Sensory Opening Hook',
    descMy: 'ပထမ ၁ စက္ကန့်မှာ အသံ/အထိအတွေ့ခံစားချက်နဲ့ တန်းဖမ်းစားဖွင့် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['food_beverage', 'skincare_makeup', 'home_kitchen', 'fragrance_jewelry'],
    aiDirectionHint:
      'Open with a vivid sensory callout matching crisp sound or texture (crunch, click, spray, glide, snap) in natural spoken Burmese, letting sensory desire drive the pitch.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'အသံနဲ့အထိအတွေ့ ခံစားချက်ပေါ်လွင်အောင် ကြည်လင်နူးညံ့',
      styleInstructionSeed:
        'Speak in crisp, tactile, close-mic conversational Myanmar with delicate pauses that highlight sensory texture and soothing satisfaction.',
    },
  },
  {
    id: 'vo_vh_dont_scroll_if_you_are',
    number: 118,
    name: 'Identity Filter Callout',
    descMy: 'ရုံးဝန်ထမ်း၊ ကျောင်းသား၊ မေမေ စတဲ့ Target ပရိသတ်ကို တိတိကျကျခေါ် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'tech_gadget', 'home_kitchen', 'wellness_fitness'],
    aiDirectionHint:
      'Open by directly naming the exact lifestyle identity of the ideal Myanmar buyer ("ရုံးသွားရတဲ့သူတွေ", "အဆောင်နေသူတွေ", "ကလေးမေမေတွေ") so they feel this clip was made exclusively for them.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'ပစ်မှတ်ဝယ်သူကို တိုက်ရိုက်ရင်းနှီးစွာ ခေါ်ပြောဟန်',
      styleInstructionSeed:
        'Speak in friendly, focused conversational Myanmar with welcoming direct eye-contact energy on the opening callout and clear practical benefits.',
    },
  },
  {
    id: 'vo_vh_hard_truth_slap',
    number: 119,
    name: '"Hard Truth" Wake-Up Hook',
    descMy: 'ပွင့်ပွင့်လင်းလင်း အမှန်အတိုင်းပြောရရင်... လို့ စိတ်ဝင်စားအောင်နှိုး Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'clothing_apparel', 'tech_gadget'],
    aiDirectionHint:
      'Open with a candid no-nonsense truth buyers rarely hear out loud, pivot smoothly into why this product solves the real root issue, and close with grounded confidence.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'ရင့်ကျက်တည်ငြိမ်ပြီး ပွင့်ပွင့်လင်းလင်း အမှန်ပြောဟန်',
      styleInstructionSeed:
        'Speak in grounded, mature, straight-talking Myanmar with calm authority and zero fluff, sounding completely authentic and unscripted.',
    },
  },
  {
    id: 'vo_vh_plot_twist_opener',
    number: 120,
    name: 'Unexpected Plot-Twist Opener',
    descMy: 'အစပိုင်းတစ်မျိုးထင်ရပြီး ချက်ချင်းလှည့်ကွက်ပြောင်းသွားတဲ့ Plot-Twist Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['general_product', 'food_beverage', 'clothing_apparel', 'home_kitchen'],
    aiDirectionHint:
      'Begin with a setup that sounds like a complaint or funny mishap, flip it within 2 seconds into an unexpected rave about the product, and finish cleanly with a basket CTA.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Leda',
      temperature: 1.2,
      paceMy: 'အစပိုင်း တည်တည်လေးကနေ ချက်ချင်းလှည့်ကွက်နဲ့ ပျော်ရွှင်သွက်လက်',
      styleInstructionSeed:
        'Speak in playful, expressive Myanmar: deliver the first clause with brief deadpan seriousness, pause a beat, then pivot brightly into amused delight.',
    },
  },
  {
    id: 'vo_vh_save_this_video_now',
    number: 121,
    name: '"Save This Before You Forget"',
    descMy: 'နောက်မှရှာမတွေ့ဖြစ်မစိုးလို့ အခုပဲ Save ထားလိုက်တော့လို့ ဖွင့်ပြော Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'home_kitchen', 'bags_accessories'],
    aiDirectionHint:
      'Trigger instant save/bookmark behavior in line one ("ဒီဗီဒီယိုလေး မကျော်ခင် Save ထားလိုက်နော်"), deliver high-utility reasons why this product is a keeper, and end with basket CTA.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'သူငယ်ချင်းကောင်းလို စေတနာပါပါ သတိပေးပြောဟန်',
      styleInstructionSeed:
        'Speak in helpful, cheerful conversational Myanmar with warm practical pacing that feels like a thoughtful tip worth bookmarking.',
    },
  },
  {
    id: 'vo_vh_secret_weapon_reveal',
    number: 122,
    name: '"My Everyday Secret Weapon"',
    descMy: 'နေ့တိုင်းမပါမဖြစ် သုံးနေရတဲ့ လျှို့ဝှက်လက်နက်လေး ထုတ်ပြမယ် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry', 'clothing_apparel', 'tech_gadget'],
    aiDirectionHint:
      'Position the product as your reliable everyday secret weapon that quietly makes life, outfits, or routines look effortless, keeping delivery smooth and confident.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ယုံကြည်မှုရှိပြီး စတိုင်ကျကျ လျှို့ဝှက်ချက်ထုတ်ပြဟန်',
      styleInstructionSeed:
        'Speak in smooth, confident, slightly playful spoken Myanmar as if revealing the effortless secret behind your polished daily routine.',
    },
  },
  {
    id: 'vo_vh_five_second_rule',
    number: 123,
    name: '5-Second Speed Transformation Hook',
    descMy: '၅ စက္ကန့်အတွင်း မြန်မြန်ဆန်ဆန် ပြောင်းလဲသွားတာကြည့်လိုက်လို့ ဆွဲခေါ် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['home_kitchen', 'skincare_makeup', 'clothing_apparel', 'tech_gadget'],
    aiDirectionHint:
      'Emphasize instant speed and zero effort right in the opening sentence, making busy viewers stop immediately to see how fast the product works.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Fenrir',
      temperature: 1.1,
      paceMy: 'မြန်ဆန်သွက်လက်ပြီး အချိန်သက်သာမှုကို အားပြုပြောဟန်',
      styleInstructionSeed:
        'Speak in brisk, energetic conversational Myanmar with crisp tempo emphasizing speed, simplicity, and instant payoff.',
    },
  },
  {
    id: 'vo_vh_gatekeep_no_more',
    number: 124,
    name: '"I Won\'t Gatekeep This Anymore"',
    descMy: 'ကိုယ်တစ်ယောက်တည်း လျှို့ဝှက်မသုံးတော့ဘူး အကုန်ပြောပြမယ် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'fragrance_jewelry', 'bags_accessories'],
    aiDirectionHint:
      'Open playfully promising not to gatekeep your favorite find anymore ("လျှို့ဝှက်မထားတော့ဘူးနော်"), describe why you fell in love with it, and point warmly to the basket.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Aoede',
      temperature: 1.1,
      paceMy: 'ရင်းနှီးပျော်ရွှင်ပြီး အချစ်ဆုံးပစ္စည်း မျှဝေပေးဟန်',
      styleInstructionSeed:
        'Speak in warm, giggly-friendly conversational Myanmar like sharing a treasured favorite find with your best friend.',
    },
  },
  {
    id: 'vo_vh_price_guess_game',
    number: 125,
    name: '"Guess How Much This Costs?"',
    descMy: 'ဒါဘယ်လောက်ပေးရမယ်ထင်လဲ ခန့်မှန်းကြည့်လို့ စိတ်ဝင်စားအောင်မေး Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'Open by asking viewers to guess the price from how neat and quality it looks, build a quick 2-second beat highlighting key details, then reveal the value and CTA.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'ဂိမ်းကစားသလို ပျော်ပျော်ပါးပါး မေးခွန်းထုတ် ဖွင့်ဟန်',
      styleInstructionSeed:
        'Speak in lively, engaging conversational Myanmar with a playful quiz inflection on the opening question and an upbeat reveal.',
    },
  },
  {
    id: 'vo_vh_mistake_you_make_daily',
    number: 126,
    name: '"Mistake You Make Every Day"',
    descMy: 'နေ့တိုင်းမသိလိုက်ဘဲ လုပ်မိနေတဲ့ အမှားလေးတစ်ခု ပြင်လိုက်ပါ Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'home_kitchen', 'pet_care'],
    aiDirectionHint:
      'Hook with a gentle eye-opening daily habit mistake most people overlook, explain the simple upgrade this product brings, and finish with reassuring practical advice.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'တည်ငြိမ်နားဝင်ချိုပြီး အသုံးဝင်တဲ့အချက် ထောက်ပြဟန်',
      styleInstructionSeed:
        'Speak in informative, calm, approachable Myanmar like a trusted guide gently correcting a common everyday habit.',
    },
  },
  {
    id: 'vo_vh_friend_caught_me',
    number: 127,
    name: '"Everyone Asked Where I Got This"',
    descMy: 'မြင်သမျှသူငယ်ချင်းတိုင်း ဘယ်ကဝယ်တာလဲ မေးနေကြတဲ့ပစ္စည်း Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'fragrance_jewelry', 'footwear_sneakers'],
    aiDirectionHint:
      'Open with natural social proof ("အပြင်ထွက်တိုင်း သူငယ်ချင်းတွေ ဘယ်ကဝယ်တာလဲ မေးနေကြလို့"), describe what makes it instantly eye-catching, and tell viewers the link is right below.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'ဂုဏ်ယူပျော်ရွှင်ပြီး သူငယ်ချင်းကို ပြန်ဖြေပြသလို လေသံ',
      styleInstructionSeed:
        'Speak in bright, pleased, natural conversational Myanmar as if casually answering dozens of friends asking where you bought your favorite item.',
    },
  },
  {
    id: 'vo_vh_zero_filter_realness',
    number: 128,
    name: '"No Filter, Real Lighting Proof"',
    descMy: 'Filter လုံးဝမပါဘဲ အရှိအတိုင်း လက်တွေ့ပြမယ်လို့ ယုံကြည်မှုတည်ဆောက် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Lead immediately with raw honesty ("Filter လုံးဝမပါဘူး အရှိအတိုင်းပြမယ်"), narrate the real texture/color/performance candidly, and close with grounded trustworthiness.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Gacrux',
      temperature: 0.9,
      paceMy: 'ရိုးသားပွင့်လင်းပြီး လက်တွေ့သက်သေပြဟန်',
      styleInstructionSeed:
        'Speak in straightforward, transparent, honest spoken Myanmar with crisp steady cadence that instantly earns viewer trust.',
    },
  },
  {
    id: 'vo_vh_lazy_genius_shortcut',
    number: 129,
    name: '"Lazy Genius Shortcut" Hook',
    descMy: 'အချိန်မကုန် ပင်ပန်းမခံချင်တဲ့သူတွေအတွက် ဖြတ်လမ်းနည်းလမ်း Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['home_kitchen', 'skincare_makeup', 'food_beverage', 'tech_gadget'],
    aiDirectionHint:
      'Open with relatable self-aware humor for busy/lazy folks who still want great results ("ပင်ပန်းမခံချင်ပေမယ့် သေသပ်ချင်တဲ့သူတွေအတွက်"), show the effortless payoff, and wrap smoothly.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Aoede',
      temperature: 1.1,
      paceMy: 'ပေါ့ပါးရယ်မောဖွယ် ဖြတ်လမ်းအကြံကောင်းပေးဟန်',
      styleInstructionSeed:
        'Speak in lighthearted, witty conversational Myanmar with a cheeky relatable smile in the voice and relaxed easygoing flow.',
    },
  },
  {
    id: 'vo_vh_replace_three_items',
    number: 130,
    name: '"1 Item Replaces 3 Things" Hook',
    descMy: 'ဒါတစ်ခုတည်းနဲ့ ပစ္စည်း ၂-၃ မျိုးစာ အစားထိုးနိုင်ကြောင်း Value Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Hook immediately with a multi-purpose value punch ("တစ်ခုတည်းနဲ့ အလုပ်အများကြီးပြီးတယ်"), show how it declutters space and budget, and close with a crisp CTA.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'တန်ဖိုးပေါ်လွင်အောင် ရှင်းရှင်းလင်းလင်း တွက်ပြဟန်',
      styleInstructionSeed:
        'Speak in clear, practical, enthusiastic spoken Myanmar highlighting smart versatility and budget-friendly efficiency.',
    },
  },
  {
    id: 'vo_vh_myanmar_in_thailand_callout',
    number: 131,
    name: 'Myanmar Expats Relatable Callout',
    descMy: 'ထိုင်းရောက်မြန်မာတွေ နေ့စဉ်ကြုံရတဲ့အခက်အခဲကို တိုက်ရိုက်ထိအောင်ခေါ် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['general_product', 'home_kitchen', 'clothing_apparel', 'food_beverage'],
    aiDirectionHint:
      'Open with warm solidarity speaking directly to Myanmar workers/students living in Thailand (hot weather, small condo/dorm, busy shifts, quick TikTok Shop delivery), then show why this item fits their life.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'မိသားစုသူငယ်ချင်းလို နွေးထွေးရင်းနှီးတဲ့ မြန်မာစကားပြောဟန်',
      styleInstructionSeed:
        'Speak in warm, heartfelt, relatable everyday Myanmar like talking to a close friend living abroad, comforting and genuinely helpful.',
    },
  },
  {
    id: 'vo_vh_late_night_scroll_catch',
    number: 132,
    name: 'Late-Night Scroller Catch Hook',
    descMy: 'ညဘက်ဖုန်းပွတ်နေရင်း မအိပ်သေးတဲ့သူတွေကို ရင်းနှီးစွာဖမ်းခေါ် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Open softly catching late-night TikTok scrollers ("ညဘက်မအိပ်သေးဘဲ ဖုန်းပွတ်နေရင် ဒါလေးခဏကြည့်သွား"), match a cozy intimate cadence, and end with a gentle low-pressure CTA.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'ညဘက်တိတ်တိတ်လေး စကားပြောသလို နူးညံ့သက်သောင့်သက်သာ',
      styleInstructionSeed:
        'Speak in calm, intimate, late-night conversational Myanmar with soft gentle phrasing and cozy relaxed pacing.',
    },
  },
  {
    id: 'vo_vh_oddly_satisfying_hook',
    number: 133,
    name: 'Oddly Satisfying Visual Hook',
    descMy: 'ကြည့်ရုံနဲ့ စိတ်ချမ်းသာပြေလျော့သွားစေမယ့် Satisfying ဖွင့်ဟန် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['home_kitchen', 'skincare_makeup', 'food_beverage', 'bags_accessories'],
    aiDirectionHint:
      'Sync the opening words to a clean, oddly satisfying visual moment (smooth peel, clean wipe, neat click, perfect pour), keeping the voice calm, appreciative, and rhythmic.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.9,
      paceMy: 'စိတ်ပြေလျော့ကျေနပ်စရာ ညင်သာချောမွေ့တဲ့ စည်းချက်',
      styleInstructionSeed:
        'Speak in smooth, soothing, quietly delighted Myanmar with unhurried rhythm that amplifies a clean satisfying visual demonstration.',
    },
  },
  {
    id: 'vo_vh_i_tested_so_you_dont_have_to',
    number: 134,
    name: '"I Tested It So You Don\'t Have To"',
    descMy: 'မင်းတို့ပိုက်ဆံမကုန်အောင် ငါအရင်ဝယ်စမ်းပေးထားတယ်လို့ ယုံကြည်မှုယူ Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'tech_gadget', 'home_kitchen', 'general_product'],
    aiDirectionHint:
      'Open with instant credibility ("မင်းတို့ပိုက်ဆံအလကားမကုန်အောင် ငါအရင်ဝယ်စမ်းပေးထားတယ်"), share the genuine verdict concisely, and tell them whether it deserves a spot in their basket.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Gacrux',
      temperature: 1.0,
      paceMy: 'သူငယ်ချင်းအတွက် အရင်စမ်းသပ်ပေးထားသလို ရိုးသားဖော်ရွေ',
      styleInstructionSeed:
        'Speak in trustworthy, friendly, candid Myanmar like a reliable reviewer sharing a real hands-on test verdict.',
    },
  },
  {
    id: 'vo_vh_under_100_baht_vibe',
    number: 135,
    name: 'Tiny-Price Big-Impact Opener',
    descMy: 'ကော်ဖီတစ်ခွက်ဖိုးလောက်နဲ့ တန်လွန်းတဲ့ Impact ကြီးကြောင်း ဖွင့်ပြော Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['general_product', 'home_kitchen', 'bags_accessories', 'clothing_apparel'],
    aiDirectionHint:
      'Anchor the product\'s affordability against an everyday small treat (like a cup of iced coffee or milk tea) right in the opening hook, then show the big daily upgrade it delivers.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'ဈေးတန်မှုကို ပေါ့ပါးသွက်လက်စွာ နှိုင်းယှဉ်ပြောဟန်',
      styleInstructionSeed:
        'Speak in cheerful, relatable conversational Myanmar with bright excitement when comparing the small price to the big everyday usefulness.',
    },
  },
  {
    id: 'vo_vh_before_you_checkout',
    number: 136,
    name: '"Check This Before You Checkout"',
    descMy: 'ခြင်းထဲမထည့်ခင် ဒီတစ်ချက်လေးအရင်စစ်ကြည့်လို့ စိတ်ဝင်စားအောင်ဆွဲ Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'tech_gadget', 'skincare_makeup', 'footwear_sneakers'],
    aiDirectionHint:
      'Stop buyers mid-decision with a quick smart pre-purchase tip ("မမှာခင် ဒီတစ်ချက်လေးအရင်ကြည့်"), explain why this product checks the right box, and guide them smoothly to the basket.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'ဝယ်သူအတွက် အသေးစိတ်စစ်ပေးသလို ရှင်းလင်းတိကျ',
      styleInstructionSeed:
        'Speak in crisp, reassuring, helpful conversational Myanmar with clear pacing and practical buyer-first emphasis.',
    },
  },
  {
    id: 'vo_vh_one_thing_changed_everything',
    number: 137,
    name: '"One Small Switch Changed Everything"',
    descMy: 'ဒီပစ္စည်းလေးတစ်ခုပြောင်းသုံးလိုက်တာနဲ့ အကုန်အဆင်ပြေသွားကြောင်း Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'home_kitchen', 'wellness_fitness', 'clothing_apparel'],
    aiDirectionHint:
      'Open with a clean minimalist transformation statement ("ဒီတစ်ခုလေးပြောင်းလိုက်တာနဲ့ တော်တော်ကွာသွားတယ်"), concisely prove the difference, and finish with a warm CTA.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'သဘာဝကျကျ ပြောင်းလဲမှုကို စိတ်အေးလက်အေး ပြောပြဟန်',
      styleInstructionSeed:
        'Speak in smooth, sincere, conversational Myanmar conveying quiet relief and genuine satisfaction over a simple daily upgrade.',
    },
  },
  {
    id: 'vo_vh_viral_myth_vs_fact',
    number: 138,
    name: '"Viral Claim vs Real Fact"',
    descMy: 'TikTok မှာပြောနေကြသလို တကယ်ဟုတ်မဟုတ် အမှန်အတိုင်းစစ်ပြ Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'tech_gadget', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Open by referencing viral TikTok hype around this kind of item and immediately testing whether the claim is myth or real fact, delivering an honest, engaging conclusion.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'အချက်အလက်မှန်ကန်စွာ ခွဲခြမ်းစိတ်ဖြာပြောဟန်',
      styleInstructionSeed:
        'Speak in crisp, curious, fact-checking conversational Myanmar with sharp contrast between skeptical opening and verified conclusion.',
    },
  },
  {
    id: 'vo_vh_instant_envy_flex',
    number: 139,
    name: 'Soft Aesthetic Flex Opener',
    descMy: 'မကြွားချင်ပေမယ့် မြင်တာနဲ့လိုချင်သွားမယ့် Soft Aesthetic ဖွင့်ဟန် Hook',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'fragrance_jewelry', 'home_kitchen'],
    aiDirectionHint:
      'Open with understated, effortlessly chic charm rather than loud selling, making the product feel aspirational and tasteful while keeping Myanmar phrasing natural and warm.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.9,
      paceMy: 'အေးဆေးတည်ငြိမ်ပြီး အဆင့်အတန်းရှိတဲ့ Soft Aesthetic လေသံ',
      styleInstructionSeed:
        'Speak in refined, effortless, smooth conversational Myanmar with relaxed confidence and subtle tasteful allure.',
    },
  },
  {
    id: 'vo_vh_viral_hook_master_50',
    number: 140,
    name: 'Ultimate 3-Layer Viral Hook #50',
    descMy: 'Scroll ရပ်စေမယ့် Callout + လက်တွေ့သက်သေ + ချက်ချင်းဝယ်ချင်စိတ် ၃ ဆင့်ပေါင်း Hook #50',
    category: 'viral_hooks',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'skincare_makeup', 'home_kitchen'],
    aiDirectionHint:
      'Combine the strongest viral scroll-stopper formula into one master hook: immediate target callout in 2 seconds -> unmistakable sensory/value proof -> irresistible friction-free Burmese basket CTA.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Fenrir',
      temperature: 1.1,
      paceMy: 'အစ-အလယ်-အဆုံး စည်းချက်ကျကျ ဆွဲဆောင်မှုအမြင့်ဆုံး ဟန်',
      styleInstructionSeed:
        'Speak in high-clarity, charismatic, natural Myanmar with an electric scroll-stopping opening beat, persuasive confident middle proof, and a warm decisive closing CTA.',
    },
  },
];
