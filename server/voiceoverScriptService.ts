import { Type } from '@google/genai';
import {
  GOOGLE_AI_STUDIO_TTS_VOICES,
  VALID_TTS_VOICE_NAMES,
  getTtsVoiceMeta,
  getVoiceoverDurationMeta,
  getVoiceoverStyleById,
  isValidVoiceoverDuration,
  isValidVoiceoverStyleId,
  type VoiceoverDurationId,
  type VoiceoverStyleId,
} from '../src/lib/voiceoverStyleLibrary.ts';
import { detectProductPromptFocus } from '../src/lib/promptStyleLibrary.ts';
import {
  getStudioPatternById,
  getStudioPatternStageMeta,
  isValidStudioPatternId,
  isValidStudioPatternStageId,
  type StudioPatternId,
  type StudioPatternStageId,
} from '../src/lib/studioPatternSuggestions.ts';
import type { ProductItem } from '../src/types.ts';
import { generateStructuredJsonStream } from './gemini.ts';

export { isValidVoiceoverDuration, isValidVoiceoverStyleId };

export interface GeneratedVoiceoverScriptPayload {
  styleId: VoiceoverStyleId;
  styleName: string;
  duration: VoiceoverDurationId;
  /** Pure copy-ready full Myanmar spoken script with zero timestamps, brackets, or labels. */
  scriptMy: string;
  /** Ready-to-paste Google AI Studio TTS "Style instructions" expression prompt. */
  ttsStyleInstruction: string;
  /** Official Google AI Studio Gemini TTS prebuilt voice name (e.g., Zephyr, Aoede, Kore). */
  suggestedVoiceName: string;
  suggestedVoiceCharacterEn: string;
  suggestedVoiceReasonMy: string;
  /** Secondary Google AI Studio Gemini TTS voice option for variety. */
  alternativeVoiceName: string;
  alternativeVoiceCharacterEn: string;
  /** Suggested Temperature slider setting in Google AI Studio TTS (0.6 - 1.5). */
  suggestedTemperature: number;
  /** Concise Burmese note explaining the expression arc, pacing, and tone cues. */
  expressionNotesMy: string;
  estimatedSeconds: number;
  generatedAt: string;
  customNote?: string;
}

export interface GenerateVoiceoverScriptInput {
  product: ProductItem;
  styleId: VoiceoverStyleId;
  duration: VoiceoverDurationId;
  includePrice?: boolean;
  customNote?: string;
  previousScript?: string;
  patternId?: StudioPatternId;
  stageId?: StudioPatternStageId;
}

/**
 * Strips timestamps, bracketed cues, speaker prefixes, markdown, and stray quotes
 * so the returned Myanmar script can be pasted directly into Google AI Studio TTS.
 */
export function normalizeCleanVoiceoverScript(raw: string): string {
  return raw
    .trim()
    .replace(/^["'“”]+|["'“”]+$/g, '')
    .replace(/\[[^\]]{1,48}\]/g, ' ')
    .replace(/\((?:pause|beat|whisper|laugh|smile|hook|cta|body|intro|outro|0\s*[-–]\s*\d+s?)\)/gi, ' ')
    .replace(/\b(?:speaker\s*\d*|voiceover|narrator|script|vo)\s*:\s*/gi, '')
    .replace(/[*_`#]+/g, '')
    .replace(/^\s*[-•·]\s+/gm, '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/^["'“”]+|["'“”]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeCleanInstruction(raw: string): string {
  return raw
    .replace(/[\r\n]+/g, ' ')
    .replace(/^["'“`]+|["'”`]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function clampTemperature(value: unknown, fallback: number): number {
  const num = typeof value === 'number' && Number.isFinite(value) ? value : fallback;
  const clamped = Math.min(1.5, Math.max(0.6, num));
  return Math.round(clamped * 10) / 10;
}

function resolveValidVoiceName(candidate: unknown, fallback: string): string {
  if (typeof candidate === 'string') {
    const trimmed = candidate.trim();
    for (const valid of VALID_TTS_VOICE_NAMES) {
      if (valid.toLowerCase() === trimmed.toLowerCase()) {
        return valid;
      }
    }
  }
  return fallback;
}

export async function generateVoiceoverScriptWithAi(
  input: GenerateVoiceoverScriptInput,
): Promise<GeneratedVoiceoverScriptPayload> {
  if (!isValidVoiceoverStyleId(input.styleId)) {
    throw new Error('INVALID_VOICEOVER_STYLE');
  }
  if (!isValidVoiceoverDuration(input.duration)) {
    throw new Error('INVALID_VOICEOVER_DURATION');
  }

  const style = getVoiceoverStyleById(input.styleId);
  const durationMeta = getVoiceoverDurationMeta(input.duration);
  const focus = detectProductPromptFocus(input.product);

  const productTitleMy = input.product.clearTitle?.my?.trim() || '';
  const productTitleEn = input.product.clearTitle?.en?.trim() || input.product.thaiTitle.trim();
  const whatItIsMy = input.product.whatItIs?.my?.trim() || '';
  const whatItIsEn = input.product.whatItIs?.en?.trim() || '';
  const priceThb =
    typeof input.product.priceThb === 'number' && Number.isFinite(input.product.priceThb)
      ? Math.round(input.product.priceThb)
      : null;
  const includePrice = input.includePrice !== false && priceThb !== null;
  const customNote = (input.customNote ?? '').trim().slice(0, 240);
  const previousScript = (input.previousScript ?? '').trim().slice(0, 1200);
  const patternMeta = isValidStudioPatternId(input.patternId)
    ? getStudioPatternById(input.patternId)
    : null;
  const explicitStageMeta =
    patternMeta && isValidStudioPatternStageId(input.stageId)
      ? getStudioPatternStageMeta(patternMeta.id, input.stageId).stage
      : null;

  const deep = input.product.deepInsights;
  const highlights = Array.isArray(deep?.highlights) ? deep.highlights.slice(0, 5) : [];
  const painPoints = Array.isArray(deep?.painPoints) ? deep.painPoints.slice(0, 4) : [];
  const usageScenarios = Array.isArray(deep?.usageScenarios) ? deep.usageScenarios.slice(0, 4) : [];
  const descriptionSnippet =
    typeof deep?.description === 'string' && deep.description.trim()
      ? deep.description.trim().slice(0, 420)
      : '';

  const voiceCatalogPrompt = GOOGLE_AI_STUDIO_TTS_VOICES.map(
    (v) => `- ${v.name} (${v.characterEn}): ${v.bestForEn}`,
  ).join('\n');

  const systemInstruction = `You are a top Myanmar TikTok Shop Affiliate voiceover scriptwriter AND a Google AI Studio Gemini TTS (Speech Generation) vocal director.

Your job is to write ONE complete, super-natural spoken Burmese (မြန်မာစကားပြော) voiceover script tailored to the exact product and selected voiceover style, PLUS exact Google AI Studio TTS Style Instructions (Expression) and Voice Settings so the creator can copy-paste straight into Google AI Studio TTS.

STRICT RULES FOR "scriptMy" (Clean Copy-Ready Myanmar Script):
1. Write 100% in natural, authentic spoken Myanmar (စကားပြောလေသံ) that real Myanmar TikTok creators actually speak — NEVER stiff newsreader/formal written Burmese (avoid "ဖြစ်ပါသည်", "ရရှိနိုင်ပါသည်", "ပြုလုပ်ထားပါသည်"; instead use natural spoken endings like "နော်", "တာ", "တယ်", "ပါပြီ", "လိုက်နော်", "တကယ်", "လုံးဝ", "အရမ်း").
2. Output PURE CONTINUOUS SPOKEN TEXT ONLY from start to finish — ZERO timestamps like [0-3s], ZERO section labels like "Hook:" or "Body:", ZERO bracketed cues like (pause) or [smile], ZERO bullet points, ZERO emojis, ZERO markdown formatting, ZERO quotation marks.
3. Use natural Burmese punctuation (၊ and ။ and gentle ellipses ... only where a natural spoken breath helps TTS phrasing) so Google AI Studio Gemini TTS reads it with smooth rhythm and realistic pauses.
4. Keep every claim truthful and TikTok-Shop compliant (no exaggerated medical cure claims, no fake celebrity claims).
5. Mention the product naturally in Burmese (or simple familiar English product word if natural in Myanmar speech, e.g. Serum, Linen Dress, Earbuds) rather than robotic raw Thai titles.
6. End naturally with a TikTok Shop yellow-basket CTA in Burmese (e.g. အောက်က ခြင်းတောင်းလေး / လိမ္မော်ရောင်ခြင်းတောင်းလေး) matching the style's energy.

STRICT RULES FOR GOOGLE AI STUDIO TTS SETTINGS:
1. "ttsStyleInstruction": Write a clear, concise 2-3 sentence English instruction designed to be pasted directly into Google AI Studio TTS's "Style instructions" box. Specify:
   - Vocal persona & emotion (e.g. warm Burmese friend, poised luxury narrator, lively TikTok creator)
   - Spoken Burmese delivery rhythm & expression curve (opening hook inflection, mid-script pacing/emphasis, brief natural pause before CTA, closing warmth).
2. "suggestedVoiceName" and "alternativeVoiceName": MUST be chosen strictly from this official Google AI Studio Gemini TTS prebuilt voice list:
${voiceCatalogPrompt}
3. "suggestedTemperature": Choose an optimal numeric temperature between 0.6 and 1.5 for Google AI Studio TTS (lower 0.7-0.8 for calm/luxury/ASMR/clear expert; 0.9-1.1 for natural friendly reviews; 1.2-1.4 for expressive comedy/high-energy/dramatic styles).`;

  const contents = [
    `Selected Voiceover Style: #${style.number} ${style.name} (${style.descMy})`,
    `Style Creative Direction: ${style.aiDirectionHint}`,
    patternMeta
      ? explicitStageMeta
        ? `Video Narrative Structure Pattern: "${patternMeta.titleEn}" (${patternMeta.titleMy}) — structure the spoken Burmese script smoothly across all 3 beats (${patternMeta.stages.map((s) => `${s.stepNumber}. ${s.labelEn}`).join(' → ')}) with NO visible headings or labels, while giving special emphasis to Step ${explicitStageMeta.stepNumber} (${explicitStageMeta.labelEn}): ${explicitStageMeta.voiceoverGoalEn}`
        : `Video Narrative Structure Pattern: "${patternMeta.titleEn}" (${patternMeta.titleMy}) — structure the continuous spoken Burmese script smoothly across the full 3-beat arc (${patternMeta.stages.map((s) => `${s.stepNumber}. ${s.labelEn}`).join(' → ')}) with NO visible headings or labels, flowing naturally from opening hook to middle proof/reveal to a satisfying TikTok Shop yellow-basket CTA${patternMeta.id === 'problem_solution_result' ? ' (IMPORTANT: only highlight real everyday needs this exact product genuinely solves—never invent fake problems)' : ''}.`
      : null,
    `Default TTS Preset Hint: Voice=${style.ttsPreset.voiceName} (Alt=${style.ttsPreset.altVoiceName}), Temp=${style.ttsPreset.temperature}, StyleSeed="${style.ttsPreset.styleInstructionSeed}"`,
    `Target Duration: ${durationMeta.labelEn} (${durationMeta.secondsRange}) — ${durationMeta.guidanceEn}`,
    `Product Focus: ${focus.labelEn} (${focus.labelMy})`,
    `Product Name (EN): ${productTitleEn}`,
    productTitleMy ? `Product Name (MY): ${productTitleMy}` : null,
    `Raw Thai Title: ${input.product.thaiTitle.trim()}`,
    whatItIsMy || whatItIsEn ? `What It Is: ${whatItIsMy || whatItIsEn}` : null,
    includePrice && priceThb
      ? `Price: ${priceThb} THB (You may mention the affordable ${priceThb} ဘတ် price naturally if it fits the style).`
      : `Price Rule: Do NOT mention a specific price number in the script.`,
    highlights.length > 0 ? `Key Product Highlights: ${highlights.join(' | ')}` : null,
    painPoints.length > 0 ? `Buyer Pain Points: ${painPoints.join(' | ')}` : null,
    usageScenarios.length > 0 ? `Usage Scenarios: ${usageScenarios.join(' | ')}` : null,
    descriptionSnippet ? `Product Details Context: ${descriptionSnippet}` : null,
    customNote ? `User Extra Direction (follow closely): ${customNote}` : null,
    previousScript
      ? `Previous Script (write a FRESH, noticeably different hook and wording while keeping the same style and duration): ${previousScript}`
      : null,
    `Return valid JSON matching the exact schema.`,
  ]
    .filter(Boolean)
    .join('\n');

  const rawResult = await generateStructuredJsonStream<{
    scriptMy?: string;
    ttsStyleInstruction?: string;
    suggestedVoiceName?: string;
    suggestedVoiceReasonMy?: string;
    alternativeVoiceName?: string;
    suggestedTemperature?: number;
    expressionNotesMy?: string;
    estimatedSeconds?: number;
  }>({
    label: 'VOICEOVER_SCRIPT_AI',
    contents,
    timeoutMs: 30000,
    config: {
      systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          scriptMy: {
            type: Type.STRING,
            description:
              'Complete clean spoken Myanmar voiceover script from start to finish, ready to paste directly into Google AI Studio TTS with zero brackets, timestamps, labels, bullets, or emojis.',
          },
          ttsStyleInstruction: {
            type: Type.STRING,
            description:
              'Ready-to-paste English Style instructions / Expression prompt for Google AI Studio TTS describing tone, emotion, pacing curve, pauses, and vocal warmth.',
          },
          suggestedVoiceName: {
            type: Type.STRING,
            description:
              'Exact official Google AI Studio Gemini TTS prebuilt voice name (e.g., Zephyr, Aoede, Kore, Puck, Leda, Fenrir, Sulafat, Vindemiatrix, Despina, Charon, Achird, Gacrux).',
          },
          suggestedVoiceReasonMy: {
            type: Type.STRING,
            description:
              'One concise Burmese sentence explaining why this Google AI Studio TTS voice fits this product and voiceover style.',
          },
          alternativeVoiceName: {
            type: Type.STRING,
            description:
              'Second best official Google AI Studio Gemini TTS prebuilt voice name different from suggestedVoiceName.',
          },
          suggestedTemperature: {
            type: Type.NUMBER,
            description:
              'Recommended Google AI Studio TTS temperature setting between 0.6 and 1.5.',
          },
          expressionNotesMy: {
            type: Type.STRING,
            description:
              'Short practical Burmese summary explaining the vocal expression arc and pacing (Hook -> Body -> CTA) for this script.',
          },
          estimatedSeconds: {
            type: Type.INTEGER,
            description: 'Estimated spoken duration of scriptMy in seconds.',
          },
        },
        required: [
          'scriptMy',
          'ttsStyleInstruction',
          'suggestedVoiceName',
          'suggestedVoiceReasonMy',
          'alternativeVoiceName',
          'suggestedTemperature',
          'expressionNotesMy',
          'estimatedSeconds',
        ],
      },
    },
  });

  const scriptMy = normalizeCleanVoiceoverScript(String(rawResult.scriptMy ?? ''));
  if (!scriptMy || scriptMy.length < 20) {
    throw new Error('VOICEOVER_SCRIPT_AI_EMPTY_RESPONSE');
  }

  const ttsStyleInstruction =
    normalizeCleanInstruction(String(rawResult.ttsStyleInstruction ?? '')) ||
    style.ttsPreset.styleInstructionSeed;

  const suggestedVoiceName = resolveValidVoiceName(
    rawResult.suggestedVoiceName,
    style.ttsPreset.voiceName,
  );
  let alternativeVoiceName = resolveValidVoiceName(
    rawResult.alternativeVoiceName,
    style.ttsPreset.altVoiceName,
  );
  if (alternativeVoiceName === suggestedVoiceName) {
    alternativeVoiceName =
      style.ttsPreset.altVoiceName !== suggestedVoiceName
        ? style.ttsPreset.altVoiceName
        : suggestedVoiceName === 'Zephyr'
          ? 'Aoede'
          : 'Zephyr';
  }

  const primaryVoiceMeta = getTtsVoiceMeta(suggestedVoiceName);
  const altVoiceMeta = getTtsVoiceMeta(alternativeVoiceName);

  const suggestedTemperature = clampTemperature(
    rawResult.suggestedTemperature,
    style.ttsPreset.temperature,
  );

  const suggestedVoiceReasonMy =
    normalizeCleanInstruction(String(rawResult.suggestedVoiceReasonMy ?? '')) ||
    `${primaryVoiceMeta.name} (${primaryVoiceMeta.characterMy}) အသံက ${style.name} စတိုင်အတွက် အသင့်တော်ဆုံးဖြစ်ပါသည်။`;

  const expressionNotesMy =
    normalizeCleanInstruction(String(rawResult.expressionNotesMy ?? '')) ||
    style.ttsPreset.paceMy;

  const rawSec = Number(rawResult.estimatedSeconds);
  const estimatedSeconds =
    Number.isFinite(rawSec) && rawSec >= 5 && rawSec <= 60
      ? Math.round(rawSec)
      : durationMeta.targetSeconds;

  return {
    styleId: style.id,
    styleName: style.name,
    duration: input.duration,
    scriptMy,
    ttsStyleInstruction,
    suggestedVoiceName: primaryVoiceMeta.name,
    suggestedVoiceCharacterEn: primaryVoiceMeta.characterEn,
    suggestedVoiceReasonMy,
    alternativeVoiceName: altVoiceMeta.name,
    alternativeVoiceCharacterEn: altVoiceMeta.characterEn,
    suggestedTemperature,
    expressionNotesMy,
    estimatedSeconds,
    generatedAt: new Date().toISOString(),
    ...(customNote ? { customNote } : {}),
  };
}
