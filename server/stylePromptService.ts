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

  const systemInstruction = `You are a commercial AI video & image prompt director.
Your ONLY task is to write ONE simple, natural, cinematic one-line English sentence prompt tailored to the chosen visual style and the exact product type.

Strict Rules:
1. The prompt MUST be a SINGLE clean English sentence (one line, 28-55 words, zero line breaks, zero bullet points, zero quotes, zero technical camera specs like "8K, f/1.8, Octane Render").
2. It MUST explicitly refer to "the exact reference image" or "the exact product in the reference image" because the user will attach the reference product photo.
3. It MUST explicitly preserve the original product design, logo, colors, shape, and packaging completely unchanged and intact.
4. Keep the wording simple, visual, commercial, and natural—tailored to the specific product category (e.g., skincare texture/glow, beverage freshness, gadget sleekness, fashion elegance, home warmth) while staying true to the chosen style.
5. Never invent fake brand names or alter the product itself.

Reference Quality Examples (match this exact simplicity and rhythm):
- "Create a cinematic luxury product reveal using the exact reference image, with dramatic golden light sweeping across the product, a slow elegant camera push-in, subtle floating golden particles, and premium studio atmosphere, preserving the original product design, logo, colors, and packaging perfectly."
- "Bring the product in the reference image to life with magical glowing particles swirling around it, elegant light trails and a beautiful energy burst, while the camera slowly orbits the product and its original appearance remains completely unchanged."
- "Create a dynamic product commercial with realistic water splashes and sparkling droplets moving dramatically around the exact product in the reference image, using smooth slow-motion effects and cinematic camera movement while keeping the product completely dry, intact, and unchanged."`;

  const contents = [
    `Selected Style: #${style.number} ${style.name} (${style.descMy})`,
    `Style Best-Fit Context: ${style.bestForLabelEn}`,
    patternStageMeta
      ? `Video Narrative Pattern & Stage Role: Pattern "${patternStageMeta.pattern.titleEn}" → Step ${patternStageMeta.stage.stepNumber} (${patternStageMeta.stage.labelEn}). ${patternStageMeta.stage.promptGoalEn} Adapt the shot creatively to fit this specific product rather than using rigid formulaic camera clichés.`
      : null,
    `Product Category: ${categoryEn} (Profile: ${profile.labelEn})`,
    `Product Name: ${productTitleEn}${productTitleMy ? ` (${productTitleMy})` : ''}`,
    whatItIsEn ? `Product Summary: ${whatItIsEn}` : null,
    customNote ? `User Extra Direction: ${customNote}` : null,
    previousPrompt
      ? `Previous Prompt (write a FRESH, noticeably different visual variation while keeping the same style and one-line simplicity): ${previousPrompt}`
      : null,
    `Return valid JSON matching the schema with:
- "prompt": one single clean English sentence tailored to this exact product and style.
- "fitNoteMy": one short natural Burmese sentence explaining how this tailored prompt highlights this specific product.
- "angleLabel": short 2-4 word English label describing the creative visual focus (e.g. "Warm Golden Rim", "Slow-Mo Splash Glow").`,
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
