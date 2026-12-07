import { Type } from '@google/genai';
import {
  READY_MADE_PROMPT_STYLES,
  detectProductPromptProfile,
  type PromptStyleId,
} from '../src/lib/promptStyleLibrary.ts';
import {
  getStudioPatternStageMeta,
  isValidStudioPatternId,
  isValidStudioPatternStageId,
  type StudioPatternId,
  type StudioPatternStageId,
} from '../src/lib/studioPatternSuggestions.ts';
import type { ProductItem } from '../src/types.ts';
import { generateStructuredJsonStream } from './gemini.ts';

export interface AiStylePromptPayload {
  prompt: string;
  fitNoteMy: string;
  angleLabel: string;
  styleId: PromptStyleId;
  styleName: string;
  productTypeMy: string;
  productTypeEn: string;
  generatedAt: string;
}

export interface GenerateAiStylePromptInput {
  product: ProductItem;
  styleId: PromptStyleId;
  hasReferenceImage: boolean;
  customNote?: string;
  previousPrompt?: string;
  patternId?: StudioPatternId;
  stageId?: StudioPatternStageId;
}

const VALID_STYLE_IDS = new Set<string>(READY_MADE_PROMPT_STYLES.map((s) => s.id));

export function isValidPromptStyleId(value: unknown): value is PromptStyleId {
  return typeof value === 'string' && VALID_STYLE_IDS.has(value);
}

export function normalizeOneLinePrompt(raw: string): string {
  return raw
    .replace(/[\r\n]+/g, ' ')
    .replace(/^["'`]+|["'`]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function generateCustomStylePromptWithAi(
  input: GenerateAiStylePromptInput
): Promise<AiStylePromptPayload> {
  if (!input.hasReferenceImage) {
    throw new Error('REFERENCE_IMAGE_REQUIRED');
  }

  const style = READY_MADE_PROMPT_STYLES.find((s) => s.id === input.styleId);
  if (!style) {
    throw new Error('INVALID_PROMPT_STYLE');
  }

  const profile = detectProductPromptProfile(input.product);
  const productTitleEn = input.product.clearTitle?.en?.trim() || input.product.thaiTitle.trim();
  const productTitleMy = input.product.clearTitle?.my?.trim() || '';
  const whatItIsEn = input.product.whatItIs?.en?.trim() || '';
  const categoryEn = input.product.categoryLabel?.en?.trim() || profile.labelEn;
  const customNote = (input.customNote ?? '').trim().slice(0, 240);
  const previousPrompt = (input.previousPrompt ?? '').trim().slice(0, 600);
  const patternStageMeta =
    isValidStudioPatternId(input.patternId) &&
    (!input.stageId || isValidStudioPatternStageId(input.stageId))
      ? getStudioPatternStageMeta(input.patternId, input.stageId)
      : null;

  const systemInstruction = `You are a 100% Real-Person Smartphone UGC Video Prompt Director for authentic everyday TikTok product videos.
Your ONLY task is to write ONE simple, natural, unscripted-feeling one-line English sentence prompt that looks like a real ordinary person filmed the exact product on their own smartphone in everyday life.

Strict Authenticity Rules:
1. The prompt MUST be a SINGLE clean English sentence (one line, 28-55 words, zero line breaks, zero bullet points, zero quotes, zero technical camera specs like "8K, f/1.8, Octane Render").
2. It MUST explicitly refer to "the exact reference image" or "the exact product in the reference image" because the user will attach the reference product photo.
3. It MUST explicitly preserve the original product design, logo, colors, shape, and packaging completely unchanged and intact.
4. ALWAYS shoot like a real person using a smartphone: handheld phone camera with natural slight hand micro-shake, or phone casually propped against a book/mirror/desk, lit ONLY by natural window daylight, everyday indoor room light, warm bedside lamp, or real outdoor daylight, with real human skin/hand texture and an authentic lived-in home, bedroom, kitchen, study desk, cafe table, or street background.
5. STRICTLY FORBIDDEN (NEVER use any of these concepts or words): cinematic, commercial, studio spotlight, floating particles, dramatic slow-motion, orbiting camera, glowing effects, levitating, luxury salon, hologram, pedestal, plinth, VFX, 3D render, ghost mannequin, runway, slow-mo splash, editorial studio, sparkling magic trails.
6. If the selected style is a neck-down apparel mirror try-on, keep the framing strictly below the chin/neck (faceless, no face visible).
7. Never invent fake brand names or alter the product itself.

Reference Quality Examples (match this exact natural real-person smartphone UGC feel):
- "Filmed casually on a handheld smartphone by a real person near a sunlit bedroom window, holding and gently turning the exact product from the reference image between both hands with natural daylight and subtle handheld movement over a lived-in wooden dresser, preserving the original product design, logo, colors, and packaging completely unchanged."
- "A first-person smartphone clip where a real person reaches onto their everyday study desk to pick up and inspect the exact product in the reference image under soft natural room daylight, tilting it closer so the true texture and size show naturally while keeping the original product design, colors, logo, and packaging completely intact."
- "A propped smartphone recording in a bright lived-in home kitchen as real human hands slice open a delivery parcel and lift out the exact product from the reference image onto the everyday counter in natural window light, showing real casual hand motion while preserving the original product design, logo, colors, and packaging perfectly."`;

  const contents = [
    `Selected Style: #${style.number} ${style.name} (${style.descMy})`,
    `Style Best-Fit Context: ${style.bestForLabelEn}`,
    patternStageMeta
      ? `Video Narrative Pattern & Stage Role: Pattern "${patternStageMeta.pattern.titleEn}" → Step ${patternStageMeta.stage.stepNumber} (${patternStageMeta.stage.labelEn}). ${patternStageMeta.stage.promptGoalEn} Keep it 100% grounded like a real person filming naturally on their smartphone.`
      : null,
    `Product Category: ${categoryEn} (Profile: ${profile.labelEn})`,
    `Product Name: ${productTitleEn}${productTitleMy ? ` (${productTitleMy})` : ''}`,
    whatItIsEn ? `Product Summary: ${whatItIsEn}` : null,
    customNote ? `User Extra Direction: ${customNote}` : null,
    previousPrompt
      ? `Previous Prompt (write a FRESH, noticeably different everyday smartphone UGC variation while keeping the same style and one-line simplicity): ${previousPrompt}`
      : null,
    `Return valid JSON matching the schema with:
- "prompt": one single clean English sentence describing a real person filming this exact product on their smartphone.
- "fitNoteMy": one short natural Burmese sentence explaining how this real-life smartphone clip highlights this specific product.
- "angleLabel": short 2-4 word English label describing the natural filming angle (e.g. "Window Daylight Hold", "Desk Two-Hand Demo", "Mirror Fit Check").`,
  ]
    .filter(Boolean)
    .join('\n');

  const rawResult = await generateStructuredJsonStream<{
    prompt?: string;
    fitNoteMy?: string;
    angleLabel?: string;
  }>({
    label: 'STYLE_PROMPT_AI',
    contents,
    timeoutMs: 25000,
    config: {
      systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          prompt: {
            type: Type.STRING,
            description:
              'Single natural one-line English sentence prompt referencing the exact reference image and keeping the original product completely unchanged.',
          },
          fitNoteMy: {
            type: Type.STRING,
            description:
              'One concise Burmese sentence explaining why this AI-tailored prompt fits this product and style.',
          },
          angleLabel: {
            type: Type.STRING,
            description: 'Short 2-4 word English label for this visual direction.',
          },
        },
        required: ['prompt', 'fitNoteMy', 'angleLabel'],
      },
    },
  });

  const cleanPrompt = normalizeOneLinePrompt(String(rawResult.prompt ?? ''));
  if (!cleanPrompt || cleanPrompt.length < 24) {
    throw new Error('STYLE_PROMPT_AI_EMPTY_RESPONSE');
  }

  const fitNoteMy =
    normalizeOneLinePrompt(String(rawResult.fitNoteMy ?? '')) ||
    `${profile.labelMy} အတွက် ${style.name} စတိုင်ဖြင့် AI မှ သီးသန့်ဖန်တီးပေးထားသော Prompt ဖြစ်ပါသည်။`;
  const angleLabel =
    normalizeOneLinePrompt(String(rawResult.angleLabel ?? '')).slice(0, 48) ||
    'AI Tailored Direction';

  return {
    prompt: cleanPrompt,
    fitNoteMy,
    angleLabel,
    styleId: style.id,
    styleName: style.name,
    productTypeMy: profile.labelMy,
    productTypeEn: profile.labelEn,
    generatedAt: new Date().toISOString(),
  };
}
