import type {
  AiVisualProductionSheet,
  BilingualText,
  DeepVideoIdeaBlueprint,
  Language,
  ProductTikTokSeoPack,
} from '../types';

/**
 * Reads an NDJSON streamed response (with ping/result/error frames) or falls back to standard JSON.
 */
export async function readNdjsonResponse<T>(res: Response, fallbackError: string): Promise<T> {
  const contentType = res.headers.get('content-type') || '';

  if (!res.ok) {
    try {
      const errJson = (await res.json()) as { error?: string };
      throw new Error(errJson.error || fallbackError);
    } catch (err) {
      if (err instanceof Error && err.message) throw err;
      throw new Error(fallbackError);
    }
  }

  if (contentType.includes('application/json')) {
    const json = (await res.json()) as T & { error?: string };
    if (json && typeof json === 'object' && 'error' in json && typeof json.error === 'string') {
      throw new Error(json.error);
    }
    return json;
  }

  if (!res.body) {
    const text = await res.text();
    const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
    for (let i = lines.length - 1; i >= 0; i -= 1) {
      const frame = JSON.parse(lines[i]) as { type?: string; data?: T; error?: string };
      if (frame.type === 'error') throw new Error(frame.error || fallbackError);
      if (frame.type === 'result' && frame.data !== undefined) return frame.data;
    }
    throw new Error(fallbackError);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let resultData: T | undefined;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let newlineIdx = buffer.indexOf('\n');
    while (newlineIdx !== -1) {
      const rawLine = buffer.slice(0, newlineIdx).trim();
      buffer = buffer.slice(newlineIdx + 1);
      if (rawLine) {
        const frame = JSON.parse(rawLine) as { type?: string; data?: T; error?: string };
        if (frame.type === 'error') {
          throw new Error(frame.error || fallbackError);
        }
        if (frame.type === 'result' && frame.data !== undefined) {
          resultData = frame.data;
        }
      }
      newlineIdx = buffer.indexOf('\n');
    }
  }

  const trailing = buffer.trim();
  if (trailing) {
    const frame = JSON.parse(trailing) as { type?: string; data?: T; error?: string };
    if (frame.type === 'error') {
      throw new Error(frame.error || fallbackError);
    }
    if (frame.type === 'result' && frame.data !== undefined) {
      resultData = frame.data;
    }
  }

  if (resultData === undefined) {
    throw new Error(fallbackError);
  }
  return resultData;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to textarea fallback
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function pickLang(text: BilingualText | undefined | null, lang: Language): string {
  if (!text) return '';
  return (lang === 'my' ? text.my : text.en)?.trim() || (lang === 'my' ? text.en : text.my)?.trim() || '';
}

/**
 * Adapts the external AI prompt's reply language directive to match the MY/EN AI reply language toggle
 * without modifying src/lib/aiChatPromptBuilder.ts.
 */
export function applyReplyLanguageToPrompt(prompt: string, aiLang: Language): string {
  if (aiLang === 'my') return prompt;
  return prompt
    .replace(
      /- Language: Reply in natural, clear Myanmar \(Burmese\)\./,
      '- Language: Reply in clear, concise English.'
    )
    .replace(
      /3\. Reply briefly in natural Myanmar confirming readiness/,
      '3. Reply briefly in clear English confirming readiness'
    );
}

export function formatVideoIdeaForCopy(idea: DeepVideoIdeaBlueprint, aiLang: Language): string {
  const b = idea.blueprint;
  const hooks = (aiLang === 'my' ? b.hookStrategy.extraHooks.my : b.hookStrategy.extraHooks.en) || [];
  const lines = [
    pickLang(idea.title, aiLang),
    `${idea.framework} · ${idea.recommendedDuration} · ${pickLang(idea.ugcFormat, aiLang)}`,
    '',
    `Angle: ${pickLang(idea.creativeAngle, aiLang)}`,
    `Audience: ${pickLang(idea.targetMyanmarAudience, aiLang)}`,
    '',
    `Concept: ${pickLang(b.conceptAndStrategy, aiLang)}`,
    `Psychology: ${pickLang(b.audiencePsychology, aiLang)}`,
    '',
    `Hook (${pickLang(b.hookStrategy.hookType, aiLang)}):`,
    `- Visual: ${pickLang(b.hookStrategy.visualHook, aiLang)}`,
    `- Verbal: ${pickLang(b.hookStrategy.verbalHook, aiLang)}`,
    `- Text: ${pickLang(b.hookStrategy.textHook, aiLang)}`,
    ...(hooks.length > 0 ? [`- Variations:\n${hooks.map((h) => `  • ${h}`).join('\n')}`] : []),
    '',
    `Bridge: ${pickLang(b.videoFlow.bridgeHold, aiLang)}`,
    `Body: ${pickLang(b.videoFlow.bodyAndVisualProof, aiLang)}`,
    `Objection: ${pickLang(b.videoFlow.objectionHandling, aiLang)}`,
    `CTA: ${pickLang(b.videoFlow.closingCta, aiLang)}`,
    '',
    `Script:\n${pickLang(b.fullSpokenScript, aiLang)}`,
    '',
    `Production: ${pickLang(b.productionAndTesting, aiLang)}`,
  ];
  return lines.join('\n').trim();
}

export function formatVisualSheetForCopy(sheet: AiVisualProductionSheet): string {
  const a = sheet.anchorSheet;
  const lines = [
    `${sheet.projectOverview.productSummary} (${sheet.projectOverview.targetDurationAndFormat})`,
    '',
    'ANCHORS:',
    `- Product: ${a.productAnchor}`,
    `- Subject: ${a.subjectAndHandAnchor}`,
    `- Wardrobe: ${a.wardrobeAnchor}`,
    `- Environment: ${a.environmentAndSurfaceAnchor}`,
    `- Lighting: ${a.globalLightingAndColorLock}`,
    '',
    'SHOTS:',
    ...sheet.shots.flatMap((s) => [
      `Shot ${s.shotNumber} (${s.timeRange}) — ${s.beatName}`,
      `Image Prompt: ${s.keyframeImagePrompt}`,
      `Motion Prompt: ${s.i2vMotionPrompt}`,
      `Transition/SFX: ${s.transitionAndSfxCue}`,
      '',
    ]),
  ];
  return lines.join('\n').trim();
}

export function formatSeoPackForCopy(seo: ProductTikTokSeoPack): string {
  const allHashtags = [
    ...seo.hashtags.broad,
    ...seo.hashtags.niche,
    ...seo.hashtags.buyerIntent,
  ];
  const allKeywords = [
    ...seo.searchKeywords.primary,
    ...seo.searchKeywords.longTailQueries,
  ];
  const lines: string[] = [];
  if (seo.basketProductNames && seo.basketProductNames.length > 0) {
    lines.push(seo.basketProductNames.join('\n'), '');
  }
  if (seo.titles.length > 0) {
    lines.push(seo.titles.join('\n'), '');
  }
  if (seo.caption) {
    lines.push(seo.caption, '');
  }
  if (allHashtags.length > 0) {
    lines.push(allHashtags.join(' '), '');
  }
  if (allKeywords.length > 0) {
    lines.push(allKeywords.join(', '), '');
  }
  if (seo.algorithmSignals.pinnedComment) {
    lines.push(seo.algorithmSignals.pinnedComment);
  }
  return lines.join('\n').trim();
}
