import type { ProductItem } from '../types';
import {
  detectProductPromptFocus,
  type ProductPromptFocusMeta,
  type ProductPromptSubtype,
} from './promptStyleLibrary';
import {
  EXTENDED_VOICEOVER_SCRIPT_STYLES,
  type ExtendedVoiceoverStyleId,
} from './voiceoverStyleExtended';
import {
  VIRAL_HOOKS_EXTRA_STYLES,
  type ViralHooksExtraStyleId,
} from './voiceoverViralHooksExtra';
import {
  HONEST_REVIEW_EXTRA_STYLES,
  type HonestReviewExtraStyleId,
} from './voiceoverHonestReviewExtra';
import {
  PROBLEM_SELLING_EXTRA_STYLES,
  type ProblemSellingExtraStyleId,
} from './voiceoverProblemSellingExtra';
import {
  STORY_AESTHETIC_EXTRA_STYLES,
  type StoryAestheticExtraStyleId,
} from './voiceoverStoryAestheticExtra';
import {
  COMEDY_CATEGORY_EXTRA_STYLES,
  type ComedyCategoryExtraStyleId,
} from './voiceoverComedyCategoryExtra';
import {
  FASHION_APPAREL_EXTRA_STYLES,
  type FashionApparelExtraStyleId,
} from './voiceoverFashionApparelExtra';
import {
  BEAUTY_WELLNESS_EXTRA_STYLES,
  type BeautyWellnessExtraStyleId,
} from './voiceoverBeautyWellnessExtra';
import {
  HOME_LIFESTYLE_EXTRA_STYLES,
  type HomeLifestyleExtraStyleId,
} from './voiceoverHomeLifestyleExtra';
import {
  SEASONAL_GIFTING_EXTRA_STYLES,
  type SeasonalGiftingExtraStyleId,
} from './voiceoverSeasonalGiftingExtra';
import {
  LIVE_AUTHORITY_EXTRA_STYLES,
  type LiveAuthorityExtraStyleId,
} from './voiceoverLiveAuthorityExtra';

export type VoiceoverStyleCategoryId =
  | 'viral_hooks'
  | 'honest_review'
  | 'problem_selling'
  | 'story_aesthetic'
  | 'comedy_category'
  | 'fashion_apparel_vo'
  | 'beauty_wellness_vo'
  | 'home_lifestyle_vo'
  | 'seasonal_gifting_vo'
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
    bestForEn: 'Viral hooks, comedy twists, fast energy, Gen-Z vibe',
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
    bestForEn: 'Flash deals, urgency rush, shock reveals, high-hype pitches',
  },
  {
    name: 'Sulafat',
    characterEn: 'Warm & Comforting',
    characterMy: 'နွေးထွေးသက်သောင့်သက်သာ ခံစားရသောအသံ',
    bestForEn: 'Self-care, home/cozy products, soft no-pressure CTA, gifts',
  },
  {
    name: 'Vindemiatrix',
    characterEn: 'Gentle & Calm',
    characterMy: 'နူးညံ့တိုးညင်းပြီး စိတ်အေးချမ်းစေသောအသံ',
    bestForEn: 'ASMR whisper, night routines, aesthetic diary, minimalist',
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
    bestForEn: 'Tech specs, myth busters, pros & cons, practical advice',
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
    id: 'viral_hooks',
    labelEn: 'Viral Hooks & Scroll-Stoppers',
    labelMy: 'ချက်ချင်း Scroll ရပ်ကြည့်စေမည့် Hook များ',
  },
  {
    id: 'honest_review',
    labelEn: 'Honest Review & Friend Talk',
    labelMy: 'သူငယ်ချင်းပြောသလို ယုံကြည်ရသော Review များ',
  },
  {
    id: 'problem_selling',
    labelEn: 'Problem–Solution & Selling',
    labelMy: 'ပြဿနာဖြေရှင်းပြပြီး ရောင်းအားတက်စေမည့် Style များ',
  },
  {
    id: 'story_aesthetic',
    labelEn: 'Storytelling, Vibe & Aesthetic',
    labelMy: 'ဇာတ်လမ်း၊ ခံစားချက်နှင့် Aesthetic Style များ',
  },
  {
    id: 'comedy_category',
    labelEn: 'Comedy, Energy & Specialty',
    labelMy: 'ဟာသ၊ သွက်လက်မှုနှင့် အထူးပြု Style များ',
  },
  {
    id: 'fashion_apparel_vo',
    labelEn: 'Fashion & Outfit',
    labelMy: 'ဖက်ရှင်နှင့် အဝတ်အစား Voiceover များ',
  },
  {
    id: 'beauty_wellness_vo',
    labelEn: 'Beauty, Skincare & Wellness',
    labelMy: 'အလှကုန်၊ Skincare နှင့် ကျန်းမာရေး',
  },
  {
    id: 'home_lifestyle_vo',
    labelEn: 'Home, Kitchen, Tech & Pets',
    labelMy: 'အိမ်သုံး၊ မီးဖိုချောင်၊ Tech နှင့် Pet',
  },
  {
    id: 'seasonal_gifting_vo',
    labelEn: 'Seasonal, Payday & Gifting',
    labelMy: 'ရာသီအလိုက်၊ လစာထုတ်ရက်နှင့် လက်ဆောင်',
  },
  {
    id: 'live_authority_vo',
    labelEn: 'Live-Style & Social Proof',
    labelMy: 'Live ဆန်ဆန်၊ ဝယ်သူသက်သေနှင့် အရောင်းသွက် Style များ',
  },
];

export function getVoiceoverCategoryMeta(
  id: VoiceoverStyleCategoryId,
): VoiceoverStyleCategoryMeta {
  return VOICEOVER_STYLE_CATEGORIES.find((c) => c.id === id) ?? VOICEOVER_STYLE_CATEGORIES[0];
}

export type VoiceoverStyleId =
  | 'vo_curiosity_cliffhanger'
  | 'vo_stop_scrolling_callout'
  | 'vo_myth_buster_dont_buy'
  | 'vo_three_sec_shock'
  | 'vo_unpopular_opinion'
  | 'vo_secret_insider_tip'
  | 'vo_pov_relatable'
  | 'vo_before_after_contrast'
  | 'vo_countdown_top_three'
  | 'vo_tiktok_made_me_buy'
  | 'vo_bestie_casual_rec'
  | 'vo_brutally_honest_review'
  | 'vo_first_impression_unbox'
  | 'vo_seven_day_verdict'
  | 'vo_skeptic_turned_fan'
  | 'vo_pros_cons_balanced'
  | 'vo_expert_breakdown'
  | 'vo_practical_everyday_buyer'
  | 'vo_repeat_buyer_confession'
  | 'vo_qa_doubt_killer'
  | 'vo_pain_point_pas'
  | 'vo_price_value_shock'
  | 'vo_dupe_vs_expensive'
  | 'vo_flash_deal_urgency'
  | 'vo_gift_idea_pitch'
  | 'vo_daily_life_upgrade'
  | 'vo_time_effort_saver'
  | 'vo_old_vs_new_upgrade'
  | 'vo_must_have_essential'
  | 'vo_soft_no_pressure_cta'
  | 'vo_mini_storytime'
  | 'vo_soft_asmr_whisper'
  | 'vo_luxury_boutique_editorial'
  | 'vo_morning_night_routine'
  | 'vo_grwm_chat'
  | 'vo_aesthetic_diary_mood'
  | 'vo_warm_cozy_lifestyle'
  | 'vo_self_care_confidence'
  | 'vo_travel_on_the_go'
  | 'vo_minimalist_clean_facts'
  | 'vo_playful_comedy_twist'
  | 'vo_dramatic_overreaction'
  | 'vo_fast_paced_hype'
  | 'vo_genz_trendy_slang'
  | 'vo_talking_product_pov'
  | 'vo_fashion_styling_pitch'
  | 'vo_skincare_glow_texture'
  | 'vo_tech_gadget_demo'
  | 'vo_food_craving_sensory'
  | 'vo_ultra_short_7s_punchline'
  | ExtendedVoiceoverStyleId
  | ViralHooksExtraStyleId
  | HonestReviewExtraStyleId
  | ProblemSellingExtraStyleId
  | StoryAestheticExtraStyleId
  | ComedyCategoryExtraStyleId
  | FashionApparelExtraStyleId
  | BeautyWellnessExtraStyleId
  | HomeLifestyleExtraStyleId
  | SeasonalGiftingExtraStyleId
  | LiveAuthorityExtraStyleId;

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

export const VOICEOVER_SCRIPT_STYLES: VoiceoverScriptStyle[] = [
  // 1. Viral Hooks & Scroll-Stoppers (1 - 10)
  {
    id: 'vo_curiosity_cliffhanger',
    number: 1,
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
    number: 2,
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
    number: 3,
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
    id: 'vo_three_sec_shock',
    number: 4,
    name: '3-Second Shock Reveal',
    descMy: 'ပထမ ၃ စက္ကန့်မှာ အံ့ဩစရာအချက်နဲ့ တန်းဖွင့်ပြောဟန်',
    category: 'viral_hooks',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'clothing_apparel', 'footwear_sneakers'],
    aiDirectionHint:
      'Lead straight away with the single most surprising visual or value fact about the product in the very first sentence, then back it up smoothly and end with a punchy CTA.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'အစပိုင်း အံ့ဩတက်ကြွပြီး အရှိန်မှန်မှန် ဆွဲခေါ်သွား',
      styleInstructionSeed:
        'Speak in dynamic, genuinely surprised spoken Myanmar with an immediate burst of excitement in the first sentence, quick energetic pacing, and a punchy confident finish.',
    },
  },
  {
    id: 'vo_unpopular_opinion',
    number: 5,
    name: 'Unpopular Opinion Hook',
    descMy: 'လူအများထင်ထားတာနဲ့ ပြောင်းပြန်အမြင်ပြောပြီး စိတ်ဝင်စားအောင် ဆွဲဟန်',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'fragrance_jewelry', 'general_product'],
    aiDirectionHint:
      'Open with a bold, relatable contrarian take in spoken Burmese (e.g., expensive does not always mean better, or simple beats complicated), then introduce this product as proof.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'ယုံကြည်မှုအပြည့် ပွင့်ပွင့်လင်းလင်း စကားပြောဟန်',
      styleInstructionSeed:
        'Speak in confident, candid spoken Myanmar with a slightly bold, matter-of-fact tone on the opening statement, conversational rhythm in the explanation, and a cool assured ending.',
    },
  },
  {
    id: 'vo_secret_insider_tip',
    number: 6,
    name: 'Secret Insider Tip',
    descMy: '"လူသိပ်မသိသေးတဲ့ လျှို့ဝှက်ချက်လေး ပြောပြမယ်" တီးတိုးအကြံပေးဟန်',
    category: 'viral_hooks',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'bags_accessories', 'home_kitchen'],
    aiDirectionHint:
      'Speak intimately as if sharing a hidden gem or insider secret only close friends know, keeping the tone warm, hushed-excited, and authentic.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'နီးနီးကပ်ကပ် တီးတိုးပြောပြသလို နွေးထွေးစိတ်ဝင်စားဖွယ်',
      styleInstructionSeed:
        'Speak in close, warm, conspiratorial conversational Myanmar as if leaning in to share a favorite hidden gem with a close friend, soft playful energy and natural gentle pauses.',
    },
  },
  {
    id: 'vo_pov_relatable',
    number: 7,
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
    id: 'vo_before_after_contrast',
    number: 8,
    name: 'Before vs After Contrast',
    descMy: 'မသုံးခင်နဲ့ သုံးပြီး ကွာခြားချက်ကို ရှင်းရှင်းလင်းလင်း နှိုင်းယှဉ်ပြောဟန်',
    category: 'viral_hooks',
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
    id: 'vo_countdown_top_three',
    number: 9,
    name: 'Countdown Top 3 Reasons',
    descMy: '"ဒီပစ္စည်းကို ဝယ်သင့်တဲ့ အချက် ၃ ချက်" အစဉ်လိုက် စီပြောဟန်',
    category: 'viral_hooks',
    bestForSubtypes: ['tech_gadget', 'clothing_apparel', 'home_kitchen', 'general_product'],
    aiDirectionHint:
      'Structure naturally as spoken flow (no bullet symbols) counting 3 distinct, concrete reasons people love this product: first, second, and the best third point.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'တစ်ချက်ချင်း ပြတ်သားသွက်လက်ပြီး နားထောင်ရလွယ်ကူ',
      styleInstructionSeed:
        'Speak in crisp, structured, lively conversational Myanmar with clear rhythmic cadence on each of the three points, slight rising energy toward the third point, and a clean friendly sign-off.',
    },
  },
  {
    id: 'vo_tiktok_made_me_buy',
    number: 10,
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

  // 2. Honest Review & Friend Talk (11 - 20)
  {
    id: 'vo_bestie_casual_rec',
    number: 11,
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
    number: 12,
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
    number: 13,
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
    number: 14,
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
    number: 15,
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
    id: 'vo_pros_cons_balanced',
    number: 16,
    name: 'Pros & Cons Balanced Guide',
    descMy: 'ဘယ်သူနဲ့သင့်တော်ပြီး ဘယ်သူနဲ့မသင့်တော်ဘူး မျှမျှတတ ရှင်းပြဟန်',
    category: 'honest_review',
    bestForSubtypes: ['clothing_apparel', 'tech_gadget', 'skincare_makeup', 'wellness_fitness'],
    aiDirectionHint:
      'Give a quick, fair buyer guide explaining who will absolutely love this item and one simple fit/usage tip so viewers feel respected and ready to buy confidently.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.8,
      paceMy: 'မျှတတည်ငြိမ်ပြီး ဝယ်သူအတွက် အကျိုးရှိစေမယ့် လမ်းညွှန်လေသံ',
      styleInstructionSeed:
        'Speak in calm, balanced, helpful spoken Myanmar like a trusted product reviewer guiding a shopper. Even pace, clear articulation, warm objectivity.',
    },
  },
  {
    id: 'vo_expert_breakdown',
    number: 17,
    name: 'Expert / Specialist Breakdown',
    descMy: 'ကျွမ်းကျင်သူတစ်ယောက်လို အသေးစိတ်အချက်အလက်နဲ့ ရှင်းလင်းပြောဟန်',
    category: 'honest_review',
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
    number: 18,
    name: 'Practical Everyday Buyer',
    descMy: 'လက်တွေ့သုံးသူအမြင်နဲ့ ဈေးနဲ့တန်/မတန် စစ်ဆေးပြောပြဟန်',
    category: 'honest_review',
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
    id: 'vo_repeat_buyer_confession',
    number: 19,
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
  {
    id: 'vo_qa_doubt_killer',
    number: 20,
    name: 'Q&A Buyer Doubt Killer',
    descMy: 'ဝယ်သူတွေ အမေးများဆုံး သံသယတွေကို တစ်ခါတည်း ဖြေရှင်းပေးဟန်',
    category: 'honest_review',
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

  // 3. Problem–Solution & Selling (21 - 30)
  {
    id: 'vo_pain_point_pas',
    number: 21,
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
    id: 'vo_price_value_shock',
    number: 22,
    name: 'Price-to-Value Shock',
    descMy: 'ဈေးသက်သာပြီး Quality မြင့်တာကို အဓိကထား အံ့ဩစေတဲ့ Value ဟန်',
    category: 'problem_selling',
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
    number: 23,
    name: 'Dupe vs Expensive Brand',
    descMy: 'ဈေးကြီး Brand တွေနဲ့ယှဉ်ပြီး ပိုတန်တဲ့အကြောင်း နှိုင်းယှဉ်ပြောဟန်',
    category: 'problem_selling',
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
    number: 24,
    name: 'Flash Deal / Urgency Rush',
    descMy: 'Stock နည်း/ဈေးလျှော့နေတုန်း မြန်မြန်ယူဖို့ တွန်းအားပေးဟန်',
    category: 'problem_selling',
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
    id: 'vo_gift_idea_pitch',
    number: 25,
    name: 'Gift Idea Pitch',
    descMy: 'ချစ်သူ/မိဘ/သူငယ်ချင်းကို လက်ဆောင်ပေးဖို့ အကောင်းဆုံးဆိုပြီး အကြံပြုဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Position this product as a thoughtful, impressive gift that makes the receiver smile—highlighting presentation, usefulness, and effortless charm.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'နွေးထွေးကြည်နူးစရာ လက်ဆောင်အကြံပေးလေသံ',
      styleInstructionSeed:
        'Speak in warm, heartfelt, smiling conversational Myanmar with gentle enthusiasm, evoking the joy of giving a thoughtful gift to someone special.',
    },
  },
  {
    id: 'vo_daily_life_upgrade',
    number: 26,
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
    id: 'vo_time_effort_saver',
    number: 27,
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
    number: 28,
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
    id: 'vo_must_have_essential',
    number: 29,
    name: 'Must-Have Essential',
    descMy: '"ဒါလေးတစ်ခုရှိထားရင် အားလုံးအဆင်ပြေပြီ" ဆိုတဲ့ မရှိမဖြစ်ဟန်',
    category: 'problem_selling',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'skincare_makeup', 'home_kitchen'],
    aiDirectionHint:
      'Frame as an all-rounder wardrobe/desk/home staple you reach for constantly because it pairs with everything and never lets you down.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'ယုံကြည်မှုရှိပြီး ဖော်ရွေစွာ အကြံပြုဟန်',
      styleInstructionSeed:
        'Speak in assured, warm, friendly spoken Myanmar emphasizing effortless versatility and everyday dependability.',
    },
  },
  {
    id: 'vo_soft_no_pressure_cta',
    number: 30,
    name: 'Soft No-Pressure CTA',
    descMy: 'အတင်းမရောင်းဘဲ "လိုအပ်ရင် အောက်မှာချိတ်ပေးထားတယ်နော်" ညင်သာတဲ့ဟန်',
    category: 'problem_selling',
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

  // 4. Storytelling, Vibe & Aesthetic (31 - 40)
  {
    id: 'vo_mini_storytime',
    number: 31,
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
    number: 32,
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
    number: 33,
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
    number: 34,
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
    id: 'vo_grwm_chat',
    number: 35,
    name: 'GRWM (Get Ready With Me)',
    descMy: 'အပြင်သွားဖို့ ပြင်ဆင်ရင်း စကားလက်ဆုံကျသလို ပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Chat naturally while getting ready to head out—highlighting how this piece pulls the whole look together effortlessly.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'အပြင်သွားဖို့ပြင်ရင်း စကားပြောသလို သွက်လက်ရင်းနှီး',
      styleInstructionSeed:
        'Speak in breezy, cheerful, chatty Myanmar like a Get Ready With Me TikTok vlog. Playful warmth, lively natural tempo, friendly eye-contact energy.',
    },
  },
  {
    id: 'vo_aesthetic_diary_mood',
    number: 36,
    name: 'Aesthetic Diary Mood',
    descMy: 'ခံစားချက်ဆန်ဆန် လှပတဲ့ စကားလုံးလေးတွေနဲ့ Mood ဖော်ပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['clothing_apparel', 'fragrance_jewelry', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Write evocative, aesthetic, gentle spoken Burmese lines that feel like a dreamy short film voiceover while still naturally guiding to the product.',
    ttsPreset: {
      voiceName: 'Vindemiatrix',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'နူးညံ့လှပပြီး ခံစားချက် Mood ပေါ်လွင်သော နှေးညင်သာဟန်',
      styleInstructionSeed:
        'Speak in soft, poetic, atmospheric Myanmar like an aesthetic lifestyle diary reel. Gentle melodic cadence, unhurried flow, warm emotional resonance.',
    },
  },
  {
    id: 'vo_warm_cozy_lifestyle',
    number: 37,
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
    id: 'vo_self_care_confidence',
    number: 38,
    name: 'Self-Care & Confidence Boost',
    descMy: 'ကိုယ့်ကိုယ်ကို ဂရုစိုက်ဖို့နဲ့ ယုံကြည်မှုတိုးစေဖို့ အားပေးပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'wellness_fitness', 'fragrance_jewelry'],
    aiDirectionHint:
      'Deliver an uplifting, empowering message about treating yourself well and feeling confident in your own skin/style with this product.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Despina',
      temperature: 0.9,
      paceMy: 'အားပေးနွေးထွေးပြီး ယုံကြည်မှုတိုးစေသော လေသံ',
      styleInstructionSeed:
        'Speak in encouraging, warm, confident conversational Myanmar that feels uplifting and empowering, with steady gentle warmth.',
    },
  },
  {
    id: 'vo_travel_on_the_go',
    number: 39,
    name: 'Travel & On-the-Go Vibe',
    descMy: 'ခရီးသွား/အပြင်ထွက်တိုင်း ယူသွားသင့်တဲ့ Vibe နဲ့ ပြောဟန်',
    category: 'story_aesthetic',
    bestForSubtypes: ['bags_accessories', 'clothing_apparel', 'tech_gadget', 'footwear_sneakers'],
    aiDirectionHint:
      'Highlight portability, packability, photo-readiness, and how effortless this item is for trips, cafes, and weekend outings.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ခရီးသွား Vlog လို လန်းဆန်းပေါ့ပါး တက်ကြွ',
      styleInstructionSeed:
        'Speak in fresh, upbeat, breezy travel-vlog Myanmar with light adventurous energy and easygoing conversational flow.',
    },
  },
  {
    id: 'vo_minimalist_clean_facts',
    number: 40,
    name: 'Minimalist Clean Facts',
    descMy: 'စကားပိုမပါဘဲ တိုတိုရှင်းရှင်း သပ်သပ်ရပ်ရပ် ပြောဟန်',
    category: 'story_aesthetic',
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

  // 5. Comedy, Energy & Specialty (41 - 50)
  {
    id: 'vo_playful_comedy_twist',
    number: 41,
    name: 'Playful Comedy / Sarcastic Twist',
    descMy: 'ဟာသလေးနှောပြီး ရယ်ရင်းနဲ့ Product ကို စွဲမှတ်သွားစေဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'pet_care', 'food_beverage', 'home_kitchen'],
    aiDirectionHint:
      'Open with a funny, lighthearted Burmese joke or relatable self-teasing twist (e.g., promising not to buy anything else on TikTok today... and failing immediately), then smoothly show why this item is worth it.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Leda',
      temperature: 1.3,
      paceMy: 'ဟာသအထာလေးနဲ့ ပေါ့ပါးရွှင်လန်း ရယ်ချင်စဖွယ်',
      styleInstructionSeed:
        'Speak in playful, witty, comedic conversational Myanmar with lighthearted comedic timing, subtle cheeky amusement, and bright upbeat delivery.',
    },
  },
  {
    id: 'vo_dramatic_overreaction',
    number: 42,
    name: 'Dramatic Overreaction',
    descMy: 'ဇာတ်လမ်းတွဲဆန်ဆန် ပိုပိုသာသာ အံ့ဩပြတဲ့ ဟာသ Viral ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['food_beverage', 'clothing_apparel', 'general_product', 'pet_care'],
    aiDirectionHint:
      'Use playful soap-opera dramatic Burmese reactions ("ဘယ်လိုတောင်လဲ!", "ဒါကို ဘာလို့ အခုမှတွေ့ရတာလဲ!") for hilarious scroll-stopping charm.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.4,
      paceMy: 'ဇာတ်လမ်းတွဲဆန်ဆန် အမူအရာပြင်းပြင်း ဟာသတက်ကြွ',
      styleInstructionSeed:
        'Speak in hilariously dramatic, theatrical yet friendly spoken Myanmar with exaggerated surprise and expressive comedic pitch swings.',
    },
  },
  {
    id: 'vo_fast_paced_hype',
    number: 43,
    name: 'Fast-Paced High Energy Hype',
    descMy: 'မြန်မြန်သွက်သွက် စွမ်းအင်အပြည့်နဲ့ ဆွဲခေါ်ပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['footwear_sneakers', 'tech_gadget', 'food_beverage', 'general_product'],
    aiDirectionHint:
      'High-tempo, punchy short phrases with relentless energy that match fast-cut TikTok edits and speed ramps.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'အရှိန်မြန်မြန် စွမ်းအင်အပြည့် Fast-Cut Edit နဲ့ ကိုက်ညီ',
      styleInstructionSeed:
        'Speak in fast-paced, high-energy, punchy spoken Myanmar matching quick-cut TikTok edits. Snappy tempo, lively vocal projection, zero drag.',
    },
  },
  {
    id: 'vo_genz_trendy_slang',
    number: 44,
    name: 'Gen-Z Trendy Slang Vibe',
    descMy: 'လူငယ်တွေကြား ခေတ်စားတဲ့ ပေါ့ပါးသွက်လက် စကားပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Use fresh, modern young-Myanmar TikTok casual phrasing (natural light slang like လုံးဝမိုက်, vibe အပြည့်, တကယ်လန်း, never forced or cringe).',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'လူငယ်ဆန်ဆန် သွက်လက်ခေတ်မီ Vibe အပြည့်',
      styleInstructionSeed:
        'Speak in youthful, trendy, casual modern Myanmar like a stylish Gen-Z TikTok creator. Effortlessly cool, upbeat, and expressive.',
    },
  },
  {
    id: 'vo_talking_product_pov',
    number: 45,
    name: 'Product POV (Talking Product)',
    descMy: 'ပစ္စည်းကိုယ်တိုင်က စကားထပြောနေသလို Creative ဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'home_kitchen', 'pet_care'],
    aiDirectionHint:
      'Write in first-person from the product itself playfully talking to the viewer ("ဟေး ငါ့ကို ကျော်မသွားနဲ့ဦးလေ..."), pitching its own best feature with charm.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Leda',
      temperature: 1.3,
      paceMy: 'ပစ္စည်းကိုယ်တိုင် စကားပြောနေသလို ချစ်စရာသွက်လက်',
      styleInstructionSeed:
        'Speak in charming, animated, mischievous conversational Myanmar as if the product itself came to life and is playfully talking directly to the viewer.',
    },
  },
  {
    id: 'vo_fashion_styling_pitch',
    number: 46,
    name: 'Fashion Styling & Outfit Pitch',
    descMy: 'အဝတ်အစား အထည်သား၊ Cutting နဲ့ တွဲဖက်ဝတ်ပုံ အထူးပြုပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Focus specifically on fabric drape, breathable comfort, flattering silhouette/cutting, and how easily it pairs with everyday outfits for Myanmar/Thailand weather.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'ဖက်ရှင် Stylist လို သွက်လက်လှပပြီး ယုံကြည်မှုရှိ',
      styleInstructionSeed:
        'Speak in stylish, bright, approachable fashion-lookbook Myanmar with warm enthusiasm for fabric feel, silhouette, and effortless styling.',
    },
  },
  {
    id: 'vo_skincare_glow_texture',
    number: 47,
    name: 'Skincare Glow & Texture Focus',
    descMy: 'အသားအရေ စိမ့်ဝင်ပုံ၊ Texture နဲ့ Glow ဖြစ်ပုံ အထူးပြုပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['skincare_makeup'],
    aiDirectionHint:
      'Describe sensory application feel—lightweight absorption, non-sticky finish, dewy glow, and daily comfort in humid weather—without making prohibited medical cure claims.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.9,
      paceMy: 'နူးညံ့ကြည်လင်ပြီး အသားအရေ Glow ခံစားမှုပေါ်လွင်',
      styleInstructionSeed:
        'Speak in silky, gentle, radiant beauty-creator Myanmar with smooth soothing inflection emphasizing light texture and fresh glowing skin.',
    },
  },
  {
    id: 'vo_tech_gadget_demo',
    number: 48,
    name: 'Tech & Gadget Feature Demo',
    descMy: 'Gadget ရဲ့ လုပ်ဆောင်ချက်နဲ့ လက်တွေ့သုံးပြမှု အထူးပြုပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['tech_gadget'],
    aiDirectionHint:
      'Walk cleanly through the standout smart feature, ease of setup/use, and real-world convenience in crisp modern Burmese.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'ခေတ်မီ Tech Reviewer လို ပြတ်သားသွက်လက် ရှင်းလင်း',
      styleInstructionSeed:
        'Speak in crisp, confident, modern tech-reviewer Myanmar with clean articulation, brisk informative pacing, and enthusiastic clarity on key features.',
    },
  },
  {
    id: 'vo_food_craving_sensory',
    number: 49,
    name: 'Food & Drink Craving Sensory',
    descMy: 'အရသာ၊ အနံ့၊ ကြွပ်ရွမှု စားချင်စဖွယ် ခံစားချက်ပေါ်အောင် ပြောဟန်',
    category: 'comedy_category',
    bestForSubtypes: ['food_beverage'],
    aiDirectionHint:
      'Trigger instant appetite with mouthwatering sensory Burmese descriptions of aroma, crispness, richness, or refreshing coolness.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.2,
      paceMy: 'စားချင်သောက်ချင်စိတ် ပေါ်လွင်အောင် ခံစားချက်အပြည့် တက်ကြွ',
      styleInstructionSeed:
        'Speak in warm, delighted, mouthwatering food-lover Myanmar with expressive delight on taste and texture words and lively joyful rhythm.',
    },
  },
  {
    id: 'vo_ultra_short_7s_punchline',
    number: 50,
    name: 'Ultra-Short 7s Punchline',
    descMy: '၇ စက္ကန့်အတွင်း တိုတိုထိထိမိမိ ပြီးသွားတဲ့ Micro Voiceover ဟန်',
    category: 'comedy_category',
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
  ...EXTENDED_VOICEOVER_SCRIPT_STYLES,
  ...VIRAL_HOOKS_EXTRA_STYLES,
  ...HONEST_REVIEW_EXTRA_STYLES,
  ...PROBLEM_SELLING_EXTRA_STYLES,
  ...STORY_AESTHETIC_EXTRA_STYLES,
  ...COMEDY_CATEGORY_EXTRA_STYLES,
  ...FASHION_APPAREL_EXTRA_STYLES,
  ...BEAUTY_WELLNESS_EXTRA_STYLES,
  ...HOME_LIFESTYLE_EXTRA_STYLES,
  ...SEASONAL_GIFTING_EXTRA_STYLES,
  ...LIVE_AUTHORITY_EXTRA_STYLES,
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

export interface ProductVoiceoverStyleSuggestion {
  style: VoiceoverScriptStyle;
  categoryMeta: VoiceoverStyleCategoryMeta;
  focus: ProductPromptFocusMeta;
}

/**
 * Recommends a diversified set of top voiceover script styles matched to the exact product subtype.
 */
export function getVoiceoverStyleSuggestions(
  product: ProductItem,
  limit = 6,
): ProductVoiceoverStyleSuggestion[] {
  const focus = detectProductPromptFocus(product);

  const scored = VOICEOVER_SCRIPT_STYLES.map((style) => {
    let score = 0;
    const subtypeIdx = style.bestForSubtypes.indexOf(focus.subtype);
    if (subtypeIdx !== -1) {
      const specialtyBonus =
        style.bestForSubtypes.length === 1
          ? 32
          : style.bestForSubtypes.length <= 3
            ? 24
            : 12;
      score += 45 + specialtyBonus - subtypeIdx * 4;
    } else if (style.bestForSubtypes.includes('general_product')) {
      score += 20;
    }
    return { style, score };
  });

  scored.sort((a, b) => b.score - a.score || a.style.number - b.style.number);

  // Diversify across the 5 categories first so the user sees varied voiceover angles
  const picked: ProductVoiceoverStyleSuggestion[] = [];
  const usedIds = new Set<VoiceoverStyleId>();
  const usedCategories = new Set<VoiceoverStyleCategoryId>();

  for (const item of scored) {
    if (picked.length >= limit) break;
    if (!usedCategories.has(item.style.category)) {
      usedCategories.add(item.style.category);
      usedIds.add(item.style.id);
      picked.push({
        style: item.style,
        categoryMeta: getVoiceoverCategoryMeta(item.style.category),
        focus,
      });
    }
  }

  for (const item of scored) {
    if (picked.length >= limit) break;
    if (usedIds.has(item.style.id)) continue;
    usedIds.add(item.style.id);
    picked.push({
      style: item.style,
      categoryMeta: getVoiceoverCategoryMeta(item.style.category),
      focus,
    });
  }

  return picked;
}
