import type { ProductItem } from '../types';
import type { ProductPromptSubtype } from './promptStyleLibrary';
import {
  recommendVoiceoverStylesForProduct,
  type ProductVoiceoverStyleSuggestion,
} from './voiceoverRecommendation';

export type VoiceoverStyleCategoryId =
  | 'honest_review'
  | 'problem_selling'
  | 'viral_hooks'
  | 'story_aesthetic'
  | 'live_authority_vo';

export type VoiceoverDurationId = 'short_10s' | 'standard_15s' | 'full_30s';

export interface VoiceoverDurationMeta {
  id: VoiceoverDurationId;
  labelEn: string;
  labelMy: string;
  secondsRange: string;
  targetSeconds: number;
  targetSentenceCount: string;
  guidanceEn: string;
}

export const VOICEOVER_DURATIONS: VoiceoverDurationMeta[] = [
  {
    id: 'short_10s',
    labelEn: '7–10s Short',
    labelMy: 'တိုတိုထိထိ (၇–၁၀ စက္ကန့်)',
    secondsRange: '7–10s',
    targetSeconds: 9,
    targetSentenceCount: '2–3 short punchy sentences',
    guidanceEn:
      'Keep it ultra-concise for a 7 to 10 second TikTok clip: 2 to 3 crisp spoken Burmese sentences (~25–42 spoken syllables/words total), immediate hook + 1 key benefit + quick CTA.',
  },
  {
    id: 'standard_15s',
    labelEn: '15s Standard',
    labelMy: 'ပုံမှန် TikTok (၁၅ စက္ကန့်)',
    secondsRange: '14–18s',
    targetSeconds: 15,
    targetSentenceCount: '3–4 natural sentences',
    guidanceEn:
      'Target a 15-second TikTok Affiliate clip: 3 to 4 flowing spoken Burmese sentences (~45–70 words/phrases), smooth rhythm: 3s hook → 8s product highlight/proof → 4s natural CTA.',
  },
  {
    id: 'full_30s',
    labelEn: '30s Story / Review',
    labelMy: 'အပြည့်အစုံ (၂၅–၃၀ စက္ကန့်)',
    secondsRange: '25–32s',
    targetSeconds: 28,
    targetSentenceCount: '5–7 conversational sentences',
    guidanceEn:
      'Target a 25 to 30 second storytelling or honest review clip: 5 to 7 natural spoken Burmese sentences (~85–125 words/phrases), strong hook → relatable context/problem → specific details/experience → warm closing CTA.',
  },
];

export function getVoiceoverDurationMeta(id: VoiceoverDurationId): VoiceoverDurationMeta {
  return VOICEOVER_DURATIONS.find((d) => d.id === id) ?? VOICEOVER_DURATIONS[1];
}

export interface GoogleAiStudioTtsVoiceMeta {
  name: string;
  characterEn: string;
  characterMy: string;
  bestForEn: string;
}

/**
 * Official Google AI Studio Gemini TTS prebuilt voices.
 */
export const GOOGLE_AI_STUDIO_TTS_VOICES: GoogleAiStudioTtsVoiceMeta[] = [
  {
    name: 'Zephyr',
    characterEn: 'Bright & Friendly',
    characterMy: 'ကြည်လင်သွက်လက်ပြီး ရင်းနှီးသောအသံ',
    bestForEn: 'Casual friend recs, lifestyle, fashion, daily reviews',
  },
  {
    name: 'Aoede',
    characterEn: 'Breezy & Natural',
    characterMy: 'ပေါ့ပါးသဘာဝကျသော စကားပြောအသံ',
    bestForEn: 'Storytime, GRWM, skincare routines, cozy lifestyle',
  },
  {
    name: 'Kore',
    characterEn: 'Firm & Clear',
    characterMy: 'ပြတ်သားယုံကြည်စိတ်ချရသောအသံ',
    bestForEn: 'Honest reviews, expert tips, problem-solution, demos',
  },
  {
    name: 'Puck',
    characterEn: 'Upbeat & Playful',
    characterMy: 'တက်ကြွပျော်ရွှင်ပြီး ဟာသဆန်သောအသံ',
    bestForEn: 'Viral hooks, fast energy, playful value shock',
  },
  {
    name: 'Leda',
    characterEn: 'Youthful & Expressive',
    characterMy: 'လူငယ်ဆန်ပြီး ခံစားချက်ပေါ်လွင်သောအသံ',
    bestForEn: 'POV relatable, TikTok Made Me Buy It, beauty & fashion',
  },
  {
    name: 'Fenrir',
    characterEn: 'Excitable & High-Energy',
    characterMy: 'အားမာန်အပြည့် ဆွဲဆောင်မှုပြင်းသောအသံ',
    bestForEn: 'Flash deals, urgency rush, high-hype pitches',
  },
  {
    name: 'Sulafat',
    characterEn: 'Warm & Comforting',
    characterMy: 'နွေးထွေးသက်သောင့်သက်သာ ခံစားရသောအသံ',
    bestForEn: 'Self-care, home/cozy products, soft no-pressure CTA',
  },
  {
    name: 'Vindemiatrix',
    characterEn: 'Gentle & Calm',
    characterMy: 'နူးညံ့တိုးညင်းပြီး စိတ်အေးချမ်းစေသောအသံ',
    bestForEn: 'ASMR whisper, night routines, aesthetic mood',
  },
  {
    name: 'Despina',
    characterEn: 'Smooth & Refined',
    characterMy: 'ချောမွေ့ခန့်ညားပြီး Luxury ဆန်သောအသံ',
    bestForEn: 'Luxury boutique, fragrance, jewelry, premium editorial',
  },
  {
    name: 'Charon',
    characterEn: 'Informative & Grounded',
    characterMy: 'တည်ငြိမ်ပြီး အချက်အလက်ရှင်းလင်းသောအသံ',
    bestForEn: 'Tech specs, myth busters, expert breakdowns, upgrades',
  },
  {
    name: 'Achird',
    characterEn: 'Friendly & Approachable',
    characterMy: 'ဖော်ရွေပြီး ယုံကြည်ချင်စရာကောင်းသောအသံ',
    bestForEn: 'Practical buyer advice, Q&A doubt killer, everyday upgrades',
  },
  {
    name: 'Gacrux',
    characterEn: 'Mature & Trustworthy',
    characterMy: 'ရင့်ကျက်တည်ကြည်ပြီး ယုံကြည်ရသောအသံ',
    bestForEn: 'Brutally honest verdicts, specialist reviews, wellness',
  },
];

export const VALID_TTS_VOICE_NAMES = new Set(GOOGLE_AI_STUDIO_TTS_VOICES.map((v) => v.name));

export function getTtsVoiceMeta(voiceName: string): GoogleAiStudioTtsVoiceMeta {
  return (
    GOOGLE_AI_STUDIO_TTS_VOICES.find(
      (v) => v.name.toLowerCase() === voiceName.trim().toLowerCase(),
    ) ?? GOOGLE_AI_STUDIO_TTS_VOICES[0]
  );
}

export interface VoiceoverStyleCategoryMeta {
  id: VoiceoverStyleCategoryId;
  labelEn: string;
  labelMy: string;
}

export const VOICEOVER_STYLE_CATEGORIES: VoiceoverStyleCategoryMeta[] = [
  {
    id: 'honest_review',
    labelEn: 'Honest Review & Friend Talk',
    labelMy: 'သူငယ်ချင်းပြောသလို ယုံကြည်ရသော Review',
  },
  {
    id: 'problem_selling',
    labelEn: 'Problem → Solution Sell',
    labelMy: 'ပြဿနာဖြေရှင်းပြပြီး တိုက်ရိုက်ရောင်း',
  },
  {
    id: 'viral_hooks',
    labelEn: 'Fast Viral Hooks',
    labelMy: 'ပထမ ၂ စက္ကန့် Scroll ရပ်စေမည့် Hook',
  },
  {
    id: 'story_aesthetic',
    labelEn: 'Soft Aesthetic & Story',
    labelMy: 'နူးညံ့သော Aesthetic နှင့် Lifestyle Mood',
  },
  {
    id: 'live_authority_vo',
    labelEn: 'Quick Clear Pitch & Deal',
    labelMy: 'ပြတ်သားယုံကြည်ရသော ရှင်းပြချက်နှင့် ဈေးတန် Pitch',
  },
];

export function getVoiceoverCategoryMeta(
  id: VoiceoverStyleCategoryId,
): VoiceoverStyleCategoryMeta {
  return VOICEOVER_STYLE_CATEGORIES.find((c) => c.id === id) ?? VOICEOVER_STYLE_CATEGORIES[0];
}

export type VoiceoverStyleId =
  // 1. Honest Review & Friend Talk (6)
  | 'vo_bestie_casual_rec'
  | 'vo_brutally_honest_review'
  | 'vo_first_impression_unbox'
  | 'vo_seven_day_verdict'
  | 'vo_skeptic_turned_fan'
  | 'vo_repeat_buyer_confession'
  // 2. Problem -> Solution Sell (6)
  | 'vo_pain_point_pas'
  | 'vo_before_after_contrast'
  | 'vo_time_effort_saver'
  | 'vo_old_vs_new_upgrade'
  | 'vo_daily_life_upgrade'
  | 'vo_qa_doubt_killer'
  // 3. Fast Viral Hooks (6)
  | 'vo_curiosity_cliffhanger'
  | 'vo_stop_scrolling_callout'
  | 'vo_myth_buster_dont_buy'
  | 'vo_tiktok_made_me_buy'
  | 'vo_pov_relatable'
  | 'vo_ultra_short_7s_punchline'
  // 4. Soft Aesthetic & Story (6)
  | 'vo_mini_storytime'
  | 'vo_soft_asmr_whisper'
  | 'vo_luxury_boutique_editorial'
  | 'vo_morning_night_routine'
  | 'vo_warm_cozy_lifestyle'
  | 'vo_soft_no_pressure_cta'
  // 5. Quick Clear Pitch & Deal (6)
  | 'vo_expert_breakdown'
  | 'vo_practical_everyday_buyer'
  | 'vo_price_value_shock'
  | 'vo_dupe_vs_expensive'
  | 'vo_flash_deal_urgency'
  | 'vo_minimalist_clean_facts';

export interface VoiceoverTtsPreset {
  voiceName: string;
  altVoiceName: string;
  temperature: number;
  paceMy: string;
  styleInstructionSeed: string;
}

export interface VoiceoverScriptStyle {
  id: VoiceoverStyleId;
  number: number;
  name: string;
  descMy: string;
  category: VoiceoverStyleCategoryId;
  bestForSubtypes: ProductPromptSubtype[];
  aiDirectionHint: string;
  ttsPreset: VoiceoverTtsPreset;
}

/**
 * Curated Core 5 Myanmar TikTok Shop Affiliate Voiceover Library:
 * 5 proven categories × 6 high-converting styles each = 30 focused styles.
 */
export const VOICEOVER_SCRIPT_STYLES: VoiceoverScriptStyle[] = [
  // 1. Honest Review & Friend Talk (1 - 6)
  {
    id: 'vo_bestie_casual_rec',
    number: 1,
    name: 'Bestie Casual Recommendation',
    descMy: 'သူငယ်ချင်းအချင်းချင်း အကြံပေးသလို ပေါ့ပေါ့ပါးပါး ရင်းနှီးတဲ့လေသံ',
    category: 'honest_review',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'bags_accessories', 'food_beverage'],
    aiDirectionHint:
      'Write like a close Burmese friend casually chatting over coffee and genuinely recommending something she/he personally loved—zero salesy jargon, super warm and natural.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'သူငယ်ချင်းစကားပြောသလို အေးဆေးရင်းနှီး နွေးထွေး',
      styleInstructionSeed:
        'Speak in warm, relaxed, smiling conversational Myanmar like chatting with a close best friend. Natural breathing, unhurried pace, genuine enthusiasm without sounding like an advertisement.',
    },
  },
  {
    id: 'vo_brutally_honest_review',
    number: 2,
    name: 'Brutally Honest Review',
    descMy: 'ကောင်းတာရော သတိထားရမယ့်အချက်ပါ ပွင့်ပွင့်လင်းလင်းပြောပြီး ယုံကြည်မှုတည်ဆောက်ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'tech_gadget', 'clothing_apparel', 'footwear_sneakers'],
    aiDirectionHint:
      'Sound candid and trustworthy: state plainly what really works well, mention one realistic minor caveat or who it suits best, and conclude with why it is still totally worth grabbing.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'ပွင့်လင်းတည်ငြိမ်ပြီး ယုံကြည်စိတ်ချချင်စရာ လေသံ',
      styleInstructionSeed:
        'Speak in candid, grounded, no-nonsense conversational Myanmar with calm credibility. Avoid hype; sound completely truthful, balanced, and reassuring.',
    },
  },
  {
    id: 'vo_first_impression_unbox',
    number: 3,
    name: 'First Impression Unboxing',
    descMy: 'ပစ္စည်းစဖောက်ချိန် ခံစားချက်အစစ်အမှန်ကို အတူတူဖောက်ကြည့်သလို ပြောဟန်',
    category: 'honest_review',
    bestForSubtypes: ['tech_gadget', 'bags_accessories', 'clothing_apparel', 'fragrance_jewelry'],
    aiDirectionHint:
      'Narrate the real-time moment of opening the parcel—noticing the packaging, texture, weight, and first look right out of the box with genuine fresh excitement.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'ပါဆယ်စဖောက်နေသလို လတ်ဆတ်တက်ကြွပြီး စကားပြောသဘာဝကျ',
      styleInstructionSeed:
        'Speak in fresh, spontaneous spoken Myanmar as if opening a parcel live on camera. Include subtle delight in tone when describing the texture and look, keeping the rhythm lively and authentic.',
    },
  },
  {
    id: 'vo_seven_day_verdict',
    number: 4,
    name: '7-Day Real Usage Verdict',
    descMy: 'တကယ်သုံးကြည့်ပြီး ရက်ပိုင်းအကြာ ရလဒ်ပြန်ပြောပြတဲ့ Review ဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'home_kitchen', 'footwear_sneakers'],
    aiDirectionHint:
      'Frame as a real follow-up after actually using/wearing the product for a week, sharing practical day-to-day observations and why it earned a permanent spot.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'လက်တွေ့အတွေ့အကြုံ ပြန်ပြောပြသလို တည်ငြိမ်ရှင်းလင်း',
      styleInstructionSeed:
        'Speak in steady, sincere, experiential conversational Myanmar like sharing a real one-week follow-up review. Measured pacing, warm sincerity, clear emphasis on real-life results.',
    },
  },
  {
    id: 'vo_skeptic_turned_fan',
    number: 5,
    name: 'Skeptic Turned Fan',
    descMy: '"အစက မယုံဘူး၊ စမ်းသုံးကြည့်မှ တကယ်ကြိုက်သွားတာ" ပြောင်းလဲမှုပြောဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'home_kitchen', 'tech_gadget', 'general_product'],
    aiDirectionHint:
      'Start by admitting you honestly doubted it at first because it looked too good or too affordable, then explain the exact moment it won you over completely.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Achird',
      temperature: 1.1,
      paceMy: 'အစပိုင်း သံသယလေသံမှ တကယ်သဘောကျသွားတဲ့ အံ့ဩလေသံသို့ ပြောင်း',
      styleInstructionSeed:
        'Speak in expressive conversational Myanmar: begin with a light skeptical tone admitting doubt, then smoothly brighten into genuine pleasant surprise and enthusiastic approval.',
    },
  },
  {
    id: 'vo_repeat_buyer_confession',
    number: 6,
    name: 'Repeat Buyer Confession',
    descMy: '"ဒါက ထပ်မှာသုံးနေတာ" ဆိုပြီး ယုံကြည်မှုတိုးစေတဲ့ ပြောဟန်',
    category: 'honest_review',
    bestForSubtypes: ['skincare_makeup', 'food_beverage', 'wellness_fitness', 'pet_care'],
    aiDirectionHint:
      'Open by casually sharing that you keep restocking or buying another color/pack because it ran out and you cannot go without it—strong organic social proof.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'တကယ်ကြိုက်လို့ ထပ်ဝယ်မိကြောင်း ရိုးသားနွေးထွေးစွာ ပြောဟန်',
      styleInstructionSeed:
        'Speak in genuine, affectionate conversational Myanmar with a warm smile in the voice, like admitting you just restocked your favorite staple again.',
    },
  },

  // 2. Problem -> Solution Sell (7 - 12)
  {
    id: 'vo_pain_point_pas',
    number: 7,
    name: 'Pain-Point Direct Hit (PAS)',
    descMy: 'ကြုံနေရတဲ့ အခက်အခဲကို တည့်တည့်ထိပြီး ဖြေရှင်းနည်း ချက်ချင်းပြဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'skincare_makeup', 'wellness_fitness', 'tech_gadget'],
    aiDirectionHint:
      'Follow natural Problem → Agitate → Solution flow in crisp spoken Burmese: name the exact daily annoyance, empathize briefly, present this product as the clean fix, and close with CTA.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ပြဿနာကို ထိထိမိမိ ထောက်ပြပြီး ဖြေရှင်းနည်းကို ယုံကြည်မှုအပြည့် ပြောဟန်',
      styleInstructionSeed:
        'Speak in persuasive yet natural conversational Myanmar: start with an empathetic relatable tone on the problem, build brisk clarity as you introduce the solution, and finish firmly and warmly.',
    },
  },
  {
    id: 'vo_before_after_contrast',
    number: 8,
    name: 'Before vs After Contrast',
    descMy: 'မသုံးခင်နဲ့ သုံးပြီး ကွာခြားချက်ကို ရှင်းရှင်းလင်းလင်း နှိုင်းယှဉ်ပြောဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['skincare_makeup', 'home_kitchen', 'clothing_apparel', 'wellness_fitness'],
    aiDirectionHint:
      'Contrast the frustrating "before" state vividly against the smooth, satisfying "after" transformation using this product, keeping claims realistic and compliant.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'အစပိုင်း အခက်အခဲလေသံမှ သုံးပြီးနောက် ကြည်လင်တက်ကြွလေသံသို့ ပြောင်း',
      styleInstructionSeed:
        'Speak in clear expressive Myanmar: begin with a slightly empathetic, weary tone for the before situation, pause briefly, then shift into a bright, relieved, satisfied tone for the after result.',
    },
  },
  {
    id: 'vo_time_effort_saver',
    number: 9,
    name: 'Time & Effort Saver',
    descMy: 'အချိန်ကုန်/ပင်ပန်းသက်သာစေတဲ့ အကျိုးကျေးဇူးကို အသားပေးပြောဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'skincare_makeup', 'general_product'],
    aiDirectionHint:
      'Focus specifically on busy people who want faster, easier results with less hassle—highlighting speed and convenience.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'သွက်လက်တိကျပြီး အလုပ်ရှုပ်သက်သာကြောင်း ပြတ်သားစွာပြောဟန်',
      styleInstructionSeed:
        'Speak in brisk, crisp, practical conversational Myanmar tailored to busy listeners. Keep sentences snappy, clear, and energetically reassuring.',
    },
  },
  {
    id: 'vo_old_vs_new_upgrade',
    number: 10,
    name: 'Old vs New Upgrade',
    descMy: 'အရင်သုံးနေကျ ပစ္စည်းအဟောင်းနဲ့ ဒီအသစ် ဘာကွာလဲ နှိုင်းပြဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'footwear_sneakers', 'clothing_apparel'],
    aiDirectionHint:
      'Compare the clunky old way/item with this upgraded version so the viewer immediately sees why switching now feels so much better.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'အဟောင်းနဲ့အသစ် ကွာခြားချက်ကို ရှင်းရှင်းလင်းလင်း နှိုင်းပြဟန်',
      styleInstructionSeed:
        'Speak in clear, persuasive, contrasting conversational Myanmar—matter-of-fact on the old frustrating version, then noticeably brighter and more satisfied when introducing the new upgrade.',
    },
  },
  {
    id: 'vo_daily_life_upgrade',
    number: 11,
    name: 'Daily Life Upgrade',
    descMy: 'နေ့စဉ်ဘဝ ပိုသက်သာအဆင်ပြေသွားစေမယ့် Lifestyle Upgrade ဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'wellness_fitness', 'clothing_apparel'],
    aiDirectionHint:
      'Show how one small smart purchase noticeably upgrades everyday comfort, neatness, or mood without needing a huge budget.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'သက်သောင့်သက်သာ ခေတ်မီ Lifestyle ခံစားမှုပေးသော လေသံ',
      styleInstructionSeed:
        'Speak in pleasant, optimistic, relaxed spoken Myanmar highlighting everyday comfort and simple life upgrades with smooth natural flow.',
    },
  },
  {
    id: 'vo_qa_doubt_killer',
    number: 12,
    name: 'Q&A Buyer Doubt Killer',
    descMy: 'ဝယ်သူတွေ အမေးများဆုံး သံသယတွေကို တစ်ခါတည်း ဖြေရှင်းပေးဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'tech_gadget', 'footwear_sneakers'],
    aiDirectionHint:
      'Open with the #1 question hesitant buyers ask ("ဒါဝတ်ရင် ပူလား?" / "အဆီပြန်သားသုံးလို့ရလား?" / "ခိုင်လား?"), answer it directly and reassuringly, then invite them to check the basket.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'မေးခွန်းမေးပြီး ချက်ချင်းရှင်းလင်းဖြေကြားပေးသော ဖော်ရွေဟန်',
      styleInstructionSeed:
        'Speak in helpful, clear, reassuring spoken Myanmar. Give a light inquisitive tone on the common buyer question, pause briefly, then deliver a confident, friendly answer.',
    },
  },

  // 3. Fast Viral Hooks (13 - 18)
  {
    id: 'vo_curiosity_cliffhanger',
    number: 13,
    name: 'Curiosity Cliffhanger Hook',
    descMy: 'မေးခွန်း/လျှို့ဝှက်ချက်နဲ့စပြီး အဆုံးထိကြည့်ချင်အောင် ဆွဲခေါ်ပြောဟန်',
    category: 'viral_hooks',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'tech_gadget', 'clothing_apparel'],
    aiDirectionHint:
      'Open with an intriguing spoken Burmese question or secret tease that triggers curiosity without clickbait lying, then reveal why this exact product surprised you, ending with a casual basket CTA.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'အစပိုင်း စူးစမ်းလိုစိတ်ဆွဲဆောင်ပြီး အလယ်ပိုင်း သွက်လက်ရှင်းလင်း',
      styleInstructionSeed:
        'Speak in natural, expressive conversational Myanmar with a curious, intrigued upward inflection on the opening question, building playful anticipation in the middle, and ending with a warm friendly invitation.',
    },
  },
  {
    id: 'vo_stop_scrolling_callout',
    number: 14,
    name: 'Stop Scrolling Direct Callout',
    descMy: '"ခဏလေး မကျော်သွားနဲ့!" လို တိုက်ရိုက်ခေါ်ပြောပြီး အာရုံဖမ်းဟန်',
    category: 'viral_hooks',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'home_kitchen', 'skincare_makeup'],
    aiDirectionHint:
      'Open with an immediate friendly Burmese callout directly addressing the viewer who needs this product right now, followed by a punchy clear reason to keep watching and a crisp CTA.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'အစ ၂ စက္ကန့် ခပ်သွက်သွက် ခေါ်ပြောပြီး တိကျပြတ်သား',
      styleInstructionSeed:
        'Speak in lively, engaging spoken Myanmar with an attention-grabbing energetic opening callout, crisp confident pacing through the main point, and an upbeat encouraging close.',
    },
  },
  {
    id: 'vo_myth_buster_dont_buy',
    number: 15,
    name: 'Myth Buster / "Don\'t Buy Yet"',
    descMy: '"မဝယ်ခင် ဒါအရင်သိထား!" ဆိုပြီး သတိပေးရင်း ယုံကြည်မှုယူဟန်',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'tech_gadget', 'wellness_fitness', 'home_kitchen'],
    aiDirectionHint:
      'Start with a helpful caution hook ("မဝယ်ခင် ဒါလေးအရင်သိထားပါဦး"), bust one common buyer mistake/myth, explain why this product gets it right, and finish with a trustworthy recommendation.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'တည်ငြိမ်ပြတ်သားပြီး အကြံကောင်းပေးနေသလို ယုံကြည်စိတ်ချရ',
      styleInstructionSeed:
        'Speak in clear, grounded, trustworthy conversational Myanmar like a knowledgeable friend giving honest buying advice. Start with a slightly serious cautionary pause, then soften into reassuring clarity.',
    },
  },
  {
    id: 'vo_tiktok_made_me_buy',
    number: 16,
    name: 'TikTok Made Me Buy It',
    descMy: 'TikTok မှာ ခေတ်စားလွန်းလို့ ဝယ်စမ်းကြည့်ပြီး တကယ်ကောင်း/မကောင်း ပြောဟန်',
    category: 'viral_hooks',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'food_beverage', 'clothing_apparel'],
    aiDirectionHint:
      'Start with how this product kept popping up on your TikTok feed until you finally ordered it to test if the hype is real, then deliver an authentic verdict.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'ပေါ့ပါးသွက်လက်ပြီး TikTok Creator စကားပြောဟန်',
      styleInstructionSeed:
        'Speak in fun, trendy, natural Myanmar like a TikTok creator sharing a viral find. Keep the voice bright, spontaneous, and genuinely amused/impressed.',
    },
  },
  {
    id: 'vo_pov_relatable',
    number: 17,
    name: 'POV Relatable Moment',
    descMy: 'နေ့စဉ်ကြုံနေကျ အခြေအနေကို POV အနေနဲ့ တိုက်ရိုက်ထိအောင် ပြောဟန်',
    category: 'viral_hooks',
    bestForSubtypes: ['clothing_apparel', 'home_kitchen', 'skincare_makeup', 'food_beverage'],
    aiDirectionHint:
      'Paint an instant everyday scenario the viewer recognizes immediately ("မနက်မိုးလင်းတာနဲ့..." / "အပြင်သွားခါနီး..."), then naturally show how this product solves that exact moment.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.1,
      paceMy: 'နေ့စဉ်စကားပြောလို ပေါ့ပါးရင်းနှီးပြီး ခံစားချက်ပါ',
      styleInstructionSeed:
        'Speak in relatable, natural everyday spoken Myanmar with expressive storytelling inflection, light humor on the relatable moment, and warm satisfaction when revealing the solution.',
    },
  },
  {
    id: 'vo_ultra_short_7s_punchline',
    number: 18,
    name: 'Ultra-Short 7s Punchline',
    descMy: '၇ စက္ကန့်အတွင်း တိုတိုထိထိမိမိ ပြီးသွားတဲ့ Micro Voiceover ဟန်',
    category: 'viral_hooks',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'tech_gadget', 'food_beverage'],
    aiDirectionHint:
      'Write a razor-sharp 2-sentence micro voiceover designed to finish cleanly inside 7 seconds for high replay loops on TikTok.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'တိုတိုပြတ်ပြတ် ၇ စက္ကန့်အတွင်း ထိထိမိမိ ပြီးဆုံး',
      styleInstructionSeed:
        'Speak in crisp, punchy, ultra-concise conversational Myanmar with zero wasted breath, sparkling opening delivery, and a snappy memorable close.',
    },
  },

  // 4. Soft Aesthetic & Story (19 - 24)
  {
    id: 'vo_mini_storytime',
    number: 19,
    name: 'Mini Storytime Narrative',
    descMy: 'ဖြစ်ရပ်တိုလေး ပြောပြရင်း Product ကို သဘာဝကျကျ ချိတ်ဆက်ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'fragrance_jewelry', 'skincare_makeup', 'pet_care'],
    aiDirectionHint:
      'Tell a tiny, believable real-life anecdote (getting a compliment, an unexpected rainy day, a busy morning) that naturally revolves around this product.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Leda',
      temperature: 1.1,
      paceMy: 'ပုံပြင်/အတွေ့အကြုံလေး ပြန်ပြောပြသလို စီးဆင်းမှုကောင်း',
      styleInstructionSeed:
        'Speak in captivating, natural storytelling Myanmar with conversational flow, warm expressive rhythm, and gentle pauses that keep listeners hooked to the end.',
    },
  },
  {
    id: 'vo_soft_asmr_whisper',
    number: 20,
    name: 'Soft ASMR Whisper Calm',
    descMy: 'နူးနူးညံ့ညံ့ တိုးတိုးညင်သာ စိတ်အေးချမ်းစေတဲ့ ASMR လေသံ',
    category: 'story_aesthetic',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Use soothing, sensory, gentle Burmese phrasing with calm short sentences that leave breathing room for ASMR visual/audio moments.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Sulafat',
      temperature: 0.7,
      paceMy: 'တိုးတိုးညင်သာ အေးအေးဆေးဆေး ASMR ခံစားမှု',
      styleInstructionSeed:
        'Speak in very soft, soothing, intimate ASMR-inspired Myanmar with slow calm pacing, gentle breathy warmth, and peaceful pauses between phrases.',
    },
  },
  {
    id: 'vo_luxury_boutique_editorial',
    number: 21,
    name: 'Luxury Boutique Editorial',
    descMy: 'ဇိမ်ခံ Brand ကြော်ငြာလို ခန့်ညားသေသပ်တဲ့ Premium လေသံ',
    category: 'story_aesthetic',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'clothing_apparel', 'skincare_makeup'],
    aiDirectionHint:
      'Elevate the tone to poised, refined, effortless elegance—highlighting silhouette, luster, scent, or craftsmanship with tasteful restraint.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.7,
      paceMy: 'တည်ငြိမ်ခန့်ညားပြီး Luxury Commercial ဆန်သော လေသံ',
      styleInstructionSeed:
        'Speak in smooth, poised, sophisticated luxury-commercial Myanmar. Unhurried deliberate pacing, velvety clarity, refined confidence, and subtle elegance.',
    },
  },
  {
    id: 'vo_morning_night_routine',
    number: 22,
    name: 'Morning / Night Routine',
    descMy: 'မနက်ခင်း/ညဘက် Routine လုပ်ရင်း အေးအေးဆေးဆေး ပြောပြဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['skincare_makeup', 'wellness_fitness', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Narrate peacefully as part of a daily morning or evening self-care ritual, describing how good it feels to use this step.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'မနက်ခင်း/ညဘက် Vlog လို အေးချမ်းနွေးထွေး',
      styleInstructionSeed:
        'Speak in calm, breezy, cozy vlog-style Myanmar like narrating a peaceful morning or night routine. Soft cadence, natural warmth, relaxed breathing.',
    },
  },
  {
    id: 'vo_warm_cozy_lifestyle',
    number: 23,
    name: 'Warm Cozy Lifestyle',
    descMy: 'အိမ်တွင်း နွေးထွေးသက်သောင့်သက်သာ ခံစားမှုပေးတဲ့ လေသံ',
    category: 'story_aesthetic',
    bestForSubtypes: ['home_kitchen', 'pet_care', 'clothing_apparel', 'food_beverage'],
    aiDirectionHint:
      'Evoke cozy weekend-at-home comfort, warmth, and simple joy around using or wearing this product.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'အိမ်လိုနွေးထွေးပြီး စိတ်သက်သာစေသော ညင်သာလေသံ',
      styleInstructionSeed:
        'Speak in cozy, comforting, warm-hearted conversational Myanmar with gentle relaxed pacing and a welcoming homey smile.',
    },
  },
  {
    id: 'vo_soft_no_pressure_cta',
    number: 24,
    name: 'Soft No-Pressure CTA',
    descMy: 'အတင်းမရောင်းဘဲ "လိုအပ်ရင် အောက်မှာချိတ်ပေးထားတယ်နော်" ညင်သာတဲ့ဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'home_kitchen', 'wellness_fitness'],
    aiDirectionHint:
      'Deliver zero hard-sell pressure: simply share why it is nice and gently leave the yellow basket link at the end for anyone who happens to be looking for one.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'အတင်းမတိုက်တွန်းဘဲ ညင်သာအေးဆေး ယုံကြည်စရာလေသံ',
      styleInstructionSeed:
        'Speak in gentle, unhurried, non-pushy conversational Myanmar with warm sincerity and a soft relaxed ending.',
    },
  },

  // 5. Quick Clear Pitch & Deal (25 - 30)
  {
    id: 'vo_expert_breakdown',
    number: 25,
    name: 'Expert / Specialist Breakdown',
    descMy: 'ကျွမ်းကျင်သူတစ်ယောက်လို အသေးစိတ်အချက်အလက်နဲ့ ရှင်းလင်းပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['skincare_makeup', 'tech_gadget', 'wellness_fitness', 'fragrance_jewelry'],
    aiDirectionHint:
      'Highlight key material, ingredient, build, or design details clearly in easy-to-understand Burmese so the viewer immediately sees the craftsmanship and real quality.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Gacrux',
      temperature: 0.8,
      paceMy: 'တိကျရှင်းလင်းပြီး ပညာရှင်ဆန်သော ယုံကြည်ရလေသံ',
      styleInstructionSeed:
        'Speak in articulate, authoritative yet approachable spoken Myanmar like a friendly specialist explaining product quality clearly. Crisp pronunciation and confident steady pacing.',
    },
  },
  {
    id: 'vo_practical_everyday_buyer',
    number: 26,
    name: 'Practical Everyday Buyer',
    descMy: 'လက်တွေ့သုံးသူအမြင်နဲ့ ဈေးနဲ့တန်/မတန် စစ်ဆေးပြောပြဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['home_kitchen', 'clothing_apparel', 'pet_care', 'food_beverage'],
    aiDirectionHint:
      'Focus on practical value, durability, ease of use, and everyday convenience—speaking from the perspective of a smart, budget-conscious shopper.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'လက်တွေ့ကျပြီး ဖော်ရွေယုံကြည်ရသော စကားပြောဟန်',
      styleInstructionSeed:
        'Speak in warm, down-to-earth, practical spoken Myanmar like a smart everyday shopper sharing a genuinely useful household or wardrobe find.',
    },
  },
  {
    id: 'vo_price_value_shock',
    number: 27,
    name: 'Price-to-Value Shock',
    descMy: 'ဈေးသက်သာပြီး Quality မြင့်တာကို အဓိကထား အံ့ဩစေတဲ့ Value ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'home_kitchen', 'general_product'],
    aiDirectionHint:
      'Highlight how expensive/premium the product looks and feels compared to its surprisingly budget-friendly price point, creating irresistible value-for-money excitement.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Leda',
      temperature: 1.1,
      paceMy: 'ဈေးတန်လွန်းလို့ အံ့ဩတက်ကြွနေတဲ့ လေသံသွက်သွက်',
      styleInstructionSeed:
        'Speak in upbeat, genuinely amazed conversational Myanmar, emphasizing the surprising affordability with a bright expressive lift and energetic friendly pacing.',
    },
  },
  {
    id: 'vo_dupe_vs_expensive',
    number: 28,
    name: 'Dupe vs Expensive Brand',
    descMy: 'ဈေးကြီး Brand တွေနဲ့ယှဉ်ပြီး ပိုတန်တဲ့အကြောင်း နှိုင်းယှဉ်ပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['fragrance_jewelry', 'skincare_makeup', 'bags_accessories', 'clothing_apparel'],
    aiDirectionHint:
      'Smartly compare paying high luxury prices versus getting a nearly identical aesthetic/experience for a fraction of the budget—without naming trademarked competitor brands.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'စမတ်ကျကျ ရွေးချယ်တတ်တဲ့ သူငယ်ချင်းပြောဟန်',
      styleInstructionSeed:
        'Speak in savvy, confident, slightly playful spoken Myanmar like sharing a smart budget hack that still looks and feels high-end.',
    },
  },
  {
    id: 'vo_flash_deal_urgency',
    number: 29,
    name: 'Flash Deal / Urgency Rush',
    descMy: 'Stock နည်း/ဈေးလျှော့နေတုန်း မြန်မြန်ယူဖို့ တွန်းအားပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'general_product', 'tech_gadget'],
    aiDirectionHint:
      'Create crisp, friendly urgency around popular colors/sizes or deals selling out fast while keeping the tone exciting and believable rather than spammy.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'မြန်မြန်သွက်သွက် အချိန်မီယူဖို့ တက်ကြွစွာ ပြောဟန်',
      styleInstructionSeed:
        'Speak in fast, energetic, urgent-yet-friendly spoken Myanmar like alerting a friend to a hot deal before it sells out. Crisp pace, high momentum, strong closing call to action.',
    },
  },
  {
    id: 'vo_minimalist_clean_facts',
    number: 30,
    name: 'Minimalist Clean Facts',
    descMy: 'စကားပိုမပါဘဲ တိုတိုရှင်းရှင်း သပ်သပ်ရပ်ရပ် ပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'clothing_apparel', 'general_product'],
    aiDirectionHint:
      'Zero fluff, zero exaggeration: deliver crisp, clean, minimal spoken Burmese sentences highlighting only the real essentials.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Despina',
      temperature: 0.7,
      paceMy: 'စကားပိုမပါ တိကျသေသပ် ရှင်းလင်းပြတ်သား',
      styleInstructionSeed:
        'Speak in clean, calm, minimalist modern Myanmar with crisp enunciation, zero exaggeration, and tidy unhurried pacing.',
    },
  },
];

const VALID_VOICEOVER_STYLE_ID_SET = new Set<string>(VOICEOVER_SCRIPT_STYLES.map((s) => s.id));

export function isValidVoiceoverStyleId(value: unknown): value is VoiceoverStyleId {
  return typeof value === 'string' && VALID_VOICEOVER_STYLE_ID_SET.has(value);
}

export function isValidVoiceoverDuration(value: unknown): value is VoiceoverDurationId {
  return value === 'short_10s' || value === 'standard_15s' || value === 'full_30s';
}

export function getVoiceoverStyleById(styleId: VoiceoverStyleId): VoiceoverScriptStyle {
  return VOICEOVER_SCRIPT_STYLES.find((s) => s.id === styleId) ?? VOICEOVER_SCRIPT_STYLES[0];
}

export type { ProductVoiceoverStyleSuggestion };

/**
 * Recommends a diversified set of top voiceover script styles matched to the exact product,
 * combining subtype affinity, price-tier awareness, and keyword relevance across the 5 Core categories.
 */
export function getVoiceoverStyleSuggestions(
  product: ProductItem,
  limit = 6,
): ProductVoiceoverStyleSuggestion[] {
  return recommendVoiceoverStylesForProduct(
    product,
    VOICEOVER_SCRIPT_STYLES,
    getVoiceoverCategoryMeta,
    limit,
  );
}
