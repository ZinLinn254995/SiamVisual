import { Type } from '@google/genai';
import {
  ON_SCREEN_TEXT_STYLES,
  getOnScreenTextLineCountMeta,
  getOnScreenTextStyleById,
  getOnScreenTextStyleSuggestions,
  isValidOnScreenTextAnimationMode,
  isValidOnScreenTextLineCountId,
  isValidOnScreenTextStyleId,
  type OnScreenTextAnimationMode,
  type OnScreenTextLineCountId,
  type OnScreenTextStyleId,
} from '../src/lib/onScreenTextStyleLibrary.ts';
import { detectProductPromptFocus } from '../src/lib/promptStyleLibrary.ts';
import type { OnScreenTextLineItem, ProductItem } from '../src/types.ts';
import { generateStructuredJsonStream } from './gemini.ts';

export {
  isValidOnScreenTextAnimationMode,
  isValidOnScreenTextLineCountId,
  isValidOnScreenTextStyleId,
};

export interface GeneratedOnScreenTextPayload {
  styleId: OnScreenTextStyleId;
  styleName: string;
  lineCount: OnScreenTextLineCountId;
  animationMode: OnScreenTextAnimationMode;
  vibeTitleMy: string;
  lines: OnScreenTextLineItem[];
  typingTipMy: string;
  estimatedSeconds: number;
  generatedAt: string;
  customNote?: string;
}

export interface GenerateOnScreenTextInput {
  product: ProductItem;
  styleId?: OnScreenTextStyleId | 'auto';
  lineCount: OnScreenTextLineCountId;
  animationMode: OnScreenTextAnimationMode;
  customNote?: string;
  previousLines?: string[];
  previousStyleIds?: OnScreenTextStyleId[];
}

export function normalizeOnScreenTextLine(raw: string): string {
  return raw
    .trim()
    .replace(/^["'“”`]+|["'“”`]+$/g, '')
    .replace(/^\s*[-•·*]+\s+/, '')
    .replace(/^(?:line\s*\d+|စာကြောင်း\s*[၀-၉\d]+)\s*[:：\-–—]\s*/i, '')
    .replace(/^["'“”`]+|["'“”`]+$/g, '')
    .replace(/[*_`#]+/g, '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatSec(sec: number): string {
  return `${sec.toFixed(1)}s`;
}

export function buildDefaultLineTimeRange(index: number, secPerLine = 1.8): string {
  const start = index * secPerLine;
  const end = (index + 1) * secPerLine;
  return `${formatSec(start)}–${formatSec(end)}`;
}

export async function generateOnScreenTextWithAi(
  input: GenerateOnScreenTextInput,
): Promise<GeneratedOnScreenTextPayload> {
  const isAutoStyle = !input.styleId || input.styleId === 'auto';
  if (!isAutoStyle && !isValidOnScreenTextStyleId(input.styleId)) {
    throw new Error('INVALID_ON_SCREEN_TEXT_STYLE');
  }
  if (!isValidOnScreenTextLineCountId(input.lineCount)) {
    throw new Error('INVALID_ON_SCREEN_TEXT_LINE_COUNT');
  }
  if (!isValidOnScreenTextAnimationMode(input.animationMode)) {
    throw new Error('INVALID_ON_SCREEN_TEXT_ANIMATION_MODE');
  }

  const lineCountMeta = getOnScreenTextLineCountMeta(input.lineCount);
  const focus = detectProductPromptFocus(input.product);
  const previousStyleIds = Array.isArray(input.previousStyleIds)
    ? input.previousStyleIds.filter((id): id is OnScreenTextStyleId => isValidOnScreenTextStyleId(id))
    : [];

  const rankedSuggestions = getOnScreenTextStyleSuggestions(input.product, ON_SCREEN_TEXT_STYLES.length);
  const fallbackAutoStyle =
    rankedSuggestions.find((s) => !previousStyleIds.includes(s.style.id))?.style ??
    rankedSuggestions[0]?.style ??
    ON_SCREEN_TEXT_STYLES[0];
  const explicitStyle = !isAutoStyle && isValidOnScreenTextStyleId(input.styleId)
    ? getOnScreenTextStyleById(input.styleId)
    : null;

  const productTitleMy = input.product.clearTitle?.my?.trim() || '';
  const productTitleEn = input.product.clearTitle?.en?.trim() || input.product.thaiTitle.trim();
  const whatItIsMy = input.product.whatItIs?.my?.trim() || '';
  const whatItIsEn = input.product.whatItIs?.en?.trim() || '';
  const customNote = (input.customNote ?? '').trim().slice(0, 1200);
  const previousLines = Array.isArray(input.previousLines)
    ? input.previousLines
        .map((l) => (typeof l === 'string' ? l.trim() : ''))
        .filter(Boolean)
        .slice(0, 6)
    : [];

  const deep = input.product.deepInsights;
  const highlights = Array.isArray(deep?.highlights) ? deep.highlights.slice(0, 5) : [];
  const painPoints = Array.isArray(deep?.painPoints) ? deep.painPoints.slice(0, 4) : [];
  const usageScenarios = Array.isArray(deep?.usageScenarios) ? deep.usageScenarios.slice(0, 4) : [];
  const descriptionSnippet =
    typeof deep?.description === 'string' && deep.description.trim()
      ? deep.description.trim().slice(0, 420)
      : '';

  const animationDesc =
    input.animationMode === 'stack_down'
      ? 'Stack Down Typing Animation (each line types out cleanly and remains stacked down the screen one after another so viewers read the micro-story continuously)'
      : 'Replace-in-Place Typing Animation (each line types out sequentially in the same clean center-safe spot every 1.5–2 seconds so viewers keep watching for the next line)';

  const styleCatalogGuide = ON_SCREEN_TEXT_STYLES.map(
    (s) => `- ${s.id} (${s.name} / ${s.nameMy}): ${s.aiDirectionHint}`,
  ).join('\n');

  const systemInstruction = `You are a master Myanmar TikTok Stealth UGC & Story-Driven On-Screen Text writer specializing in Native / Stealth Marketing, Subconscious Priming (Trojan Content), and Kinetic Typing Typography videos.

Your job is to craft ONE cohesive, binge-readable line-by-line On-Screen Text sequence in natural, everyday spoken Myanmar (မြန်မာစကားပြော) designed for Typing Animation over an authentic self-filmed or daily POV video.

STRICT CREATIVE RULES (STEALTH UGC + MICRO-NARRATIVE):
1. AUTO-STYLE SELECTION: When no fixed style is forced, carefully analyze the product + the user's Reference Text / Footage Note (if provided), pick the SINGLE best-fitting Stealth UGC style ID from the available list, and commit fully to that everyday situation and tone. If the user pasted sample reference lines or footage notes, mirror that exact vibe, rhythm, and scene flow closely (adapted naturally to this product without copying verbatim).
2. ZERO HARD-SELL / ZERO AD LANGUAGE: NEVER write "ဝယ်ပါ", "အခုဝယ်", "ခြင်းတောင်းဝါ", "လင့်ခ်နှိပ်", "Promotion", "လျှော့ဈေး", "အကောင်းဆုံး", or loud sales slogans. It MUST read like a real person's quiet, authentic everyday thought or diary caption.
3. NATURAL SPOKEN MYANMAR ONLY: Use warm, relatable everyday spoken Burmese endings ("တယ်", "တာ", "ဘူး", "ပဲ", "ရော", "တုန်းပဲ", "လိုက်တယ်") — NEVER stiff formal written Burmese ("ဖြစ်ပါသည်", "ရရှိနိုင်ပါသည်"). ZERO Thai text, ZERO emojis, ZERO hashtags, ZERO bullet symbols, ZERO "Line 1:" prefixes inside textMy.
4. MICRO-NARRATIVE ARC ACROSS EXACTLY ${lineCountMeta.count} LINES:
   - Early lines: Relatable everyday real-life moment, feeling, or tiny authentic friction that stops the scroll naturally.
   - Middle lines: Quiet, natural physical interaction or subtle habit with the product (never exaggerate or invent fake specs/problems).
   - Final line: Calm, understated personal satisfaction or quiet relief that creates subconscious desire and curiosity without selling.
5. TYPING ANIMATION PACING (1.5s–2.0s PER LINE): Keep every single line concise, rhythmically readable in 1.5–2 seconds on a mobile screen (roughly 18–52 Myanmar characters per line, never a long paragraph).
6. SCENE CUE PAIRING: For each line, provide a super-short practical Burmese footage cue ("sceneCueMy") describing what simple daily clip/hand movement pairs best with that line (e.g. "မှန်ကြည့်နေပုံ", "အိတ်ထဲက ထုတ်ယူပုံ", "ပါးပါးလေး ဖိပုတ်ပြပုံ"). If the user provided Reference Text or footage scenes, sync lines directly to those scenes!
7. Keep all product facts honest and grounded in the verified product details.`;

  const contents = [
    explicitStyle
      ? `Selected On-Screen Text Style: #${explicitStyle.number} ${explicitStyle.name} (${explicitStyle.nameMy} — ${explicitStyle.descMy})\nStyle Creative Direction: ${explicitStyle.aiDirectionHint}`
      : `Mode: AUTO-SELECT BEST STYLE. Choose the single most fitting style ID from the list below for this product (and any Reference Text provided):\n${styleCatalogGuide}`,
    !explicitStyle && previousStyleIds.length > 0
      ? `Recently Used Style IDs (prefer a DIFFERENT fresh style/moment unless the user's Reference Text specifically asks for one of these): ${previousStyleIds.join(', ')}`
      : null,
    `Exact Number of Lines Required: ${lineCountMeta.count} lines (target total duration ${lineCountMeta.secondsRange})`,
    `Typing Animation Display Mode: ${animationDesc}`,
    `Product Focus: ${focus.labelEn} (${focus.labelMy})`,
    `Product Name (EN): ${productTitleEn}`,
    productTitleMy ? `Product Name (MY): ${productTitleMy}` : null,
    `Raw Thai Listing Title: ${input.product.thaiTitle.trim()}`,
    whatItIsMy || whatItIsEn ? `What It Is: ${whatItIsMy || whatItIsEn}` : null,
    highlights.length > 0 ? `Key Product Highlights: ${highlights.join(' | ')}` : null,
    painPoints.length > 0 ? `Real Buyer Pain Points: ${painPoints.join(' | ')}` : null,
    usageScenarios.length > 0 ? `Usage Scenarios: ${usageScenarios.join(' | ')}` : null,
    descriptionSnippet ? `Product Details Context: ${descriptionSnippet}` : null,
    customNote
      ? `User's Reference Text / Footage Note (HIGHEST PRIORITY — follow this vibe, scene order, or reference style closely): ${customNote}`
      : null,
    previousLines.length > 0
      ? `Previous Sequence (write a FRESH, noticeably different everyday moment and wording): ${previousLines.join(' / ')}`
      : null,
    `Return valid JSON matching the exact schema with exactly ${lineCountMeta.count} items in "lines".`,
  ]
    .filter(Boolean)
    .join('\n');

  const rawResult = await generateStructuredJsonStream<{
    chosenStyleId?: string;
    vibeTitleMy?: string;
    lines?: Array<{
      textMy?: string;
      timeRange?: string;
      sceneCueMy?: string;
    }>;
    typingTipMy?: string;
    estimatedSeconds?: number;
  }>({
    label: 'ON_SCREEN_TEXT_AI',
    contents,
    timeoutMs: 30000,
    config: {
      systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          chosenStyleId: {
            type: Type.STRING,
            description:
              'The single best-fitting Stealth UGC style ID chosen from the provided list (e.g. "ost_midday_reset", "ost_after_work_tired", "ost_quick_morning", "ost_quiet_carry").',
          },
          vibeTitleMy: {
            type: Type.STRING,
            description:
              'Short evocative Burmese title for this everyday moment/vibe (e.g. "နေ့လယ် အဆီပြန်တဲ့အချိန် (Midday Reset)").',
          },
          lines: {
            type: Type.ARRAY,
            description: `Exactly ${lineCountMeta.count} sequential On-Screen Text lines in natural spoken Burmese for Typing Animation.`,
            items: {
              type: Type.OBJECT,
              properties: {
                textMy: {
                  type: Type.STRING,
                  description:
                    'One concise, natural everyday spoken Myanmar line readable in 1.5–2 seconds with Typing Animation. No Line prefix, no emojis, no hard-sell.',
                },
                timeRange: {
                  type: Type.STRING,
                  description: 'Suggested display window in seconds, e.g. "0.0s–1.8s".',
                },
                sceneCueMy: {
                  type: Type.STRING,
                  description:
                    'Very short Burmese footage/action cue pairing with this line (4–12 words).',
                },
              },
              required: ['textMy', 'timeRange', 'sceneCueMy'],
            },
          },
          typingTipMy: {
            type: Type.STRING,
            description:
              'One practical, concise Burmese editing tip for Typing Animation pacing, placement, and keeping the Stealth UGC vibe natural.',
          },
          estimatedSeconds: {
            type: Type.INTEGER,
            description: 'Total estimated video text reading duration in seconds.',
          },
        },
        required: ['chosenStyleId', 'vibeTitleMy', 'lines', 'typingTipMy', 'estimatedSeconds'],
      },
    },
  });

  const resolvedStyle =
    explicitStyle ??
    (isValidOnScreenTextStyleId(rawResult.chosenStyleId)
      ? getOnScreenTextStyleById(rawResult.chosenStyleId)
      : fallbackAutoStyle);

  const rawLines = Array.isArray(rawResult.lines) ? rawResult.lines : [];
  const normalizedLines: OnScreenTextLineItem[] = [];
  for (let i = 0; i < rawLines.length; i += 1) {
    const item = rawLines[i];
    const cleanText = normalizeOnScreenTextLine(String(item?.textMy ?? ''));
    if (!cleanText) continue;
    const rawTime = typeof item?.timeRange === 'string' ? item.timeRange.trim() : '';
    const cleanCue =
      typeof item?.sceneCueMy === 'string'
        ? item.sceneCueMy.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120)
        : '';
    normalizedLines.push({
      lineNumber: normalizedLines.length + 1,
      textMy: cleanText,
      timeRange:
        rawTime && /\d/.test(rawTime) && rawTime.length <= 24
          ? rawTime
          : buildDefaultLineTimeRange(normalizedLines.length),
      ...(cleanCue ? { sceneCueMy: cleanCue } : {}),
    });
    if (normalizedLines.length >= 6) break;
  }

  if (normalizedLines.length < 2) {
    throw new Error('ON_SCREEN_TEXT_AI_EMPTY_RESPONSE');
  }

  const vibeTitleMy =
    normalizeOnScreenTextLine(String(rawResult.vibeTitleMy ?? '')).slice(0, 120) ||
    `${resolvedStyle.nameMy} (${resolvedStyle.name})`;

  const defaultTipMy =
    input.animationMode === 'stack_down'
      ? 'စာကြောင်းတစ်ကြောင်းချင်းစီကို ၁.၅–၂ စက္ကန့်စီ ခွဲပြီး မျက်နှာပြင်အလယ်ပိုင်းမှာ အစီအစဉ်တကျ ဆင်းလာအောင် Typing Animation ထည့်ရင် ကြည့်သူက ဆုံးအောင်ဖတ်သွားပါလိမ့်မယ်။'
      : 'စာကြောင်းတစ်ကြောင်းချင်းစီကို ၁.၅–၂ စက္ကန့်စီ ခွဲပြီး နေရာတစ်ခုတည်းမှာပဲ ဆက်တိုက် Typing ရိုက်ပြသွားရင် နောက်တစ်ကြောင်း ဘာလာမလဲဆိုပြီး ဆုံးအောင် ကြည့်သွားပါလိမ့်မယ်။';

  const typingTipMy =
    typeof rawResult.typingTipMy === 'string' && rawResult.typingTipMy.trim()
      ? rawResult.typingTipMy.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 320)
      : defaultTipMy;

  const rawSec = Number(rawResult.estimatedSeconds);
  const estimatedSeconds =
    Number.isFinite(rawSec) && rawSec >= 4 && rawSec <= 30
      ? Math.round(rawSec)
      : Math.round(normalizedLines.length * 1.8);

  return {
    styleId: resolvedStyle.id,
    styleName: resolvedStyle.name,
    lineCount: input.lineCount,
    animationMode: input.animationMode,
    vibeTitleMy,
    lines: normalizedLines,
    typingTipMy,
    estimatedSeconds,
    generatedAt: new Date().toISOString(),
    ...(customNote ? { customNote } : {}),
  };
}
