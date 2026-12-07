import type {
  AiVisualProductionSheet,
  DeepVideoIdeaBlueprint,
  ProductAiAnalysis,
  ProductStylePromptsMap,
  ProductTikTokSeoPack,
  ProductVoiceoverScriptsMap,
  SavedStylePromptEntry,
  SavedStylePromptVersion,
  SavedVoiceoverScriptEntry,
  SavedVoiceoverScriptVersion,
  VideoAdPlan,
  VideoIdeaIndex,
} from '../types.ts';

export const MAX_SAVED_VERSIONS_PER_ITEM = 30;

export function parseIsoMs(iso?: string | null): number {
  if (!iso || typeof iso !== 'string') return 0;
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : 0;
}

export function makeStableVersionId(
  prefix: string,
  generatedAt: string,
  content: string,
): string {
  let hash = 2166136261;
  const sample = `${generatedAt}|${content.slice(0, 160)}`;
  for (let i = 0; i < sample.length; i++) {
    hash ^= sample.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `${prefix}_${(hash >>> 0).toString(36)}`;
}

// ---------------------------------------------------------------------------
// Style Prompts (Ready-Made AI Custom + Category Random) Sanitization & Merge
// ---------------------------------------------------------------------------

function isValidSavedStylePromptBase(value: unknown): value is SavedStylePromptEntry {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.prompt === 'string' &&
    obj.prompt.trim().length > 0 &&
    typeof obj.fitNoteMy === 'string' &&
    typeof obj.angleLabel === 'string' &&
    typeof obj.generatedAt === 'string'
  );
}

function toStylePromptVersion(
  entry: SavedStylePromptEntry | SavedStylePromptVersion,
): SavedStylePromptVersion {
  const prompt = entry.prompt.trim().slice(0, 1600);
  const generatedAt = (entry.generatedAt || new Date().toISOString()).slice(0, 64);
  const id =
    typeof entry.id === 'string' && entry.id.trim()
      ? entry.id.trim().slice(0, 96)
      : makeStableVersionId('sp', generatedAt, prompt);
  return {
    id,
    prompt,
    fitNoteMy: entry.fitNoteMy.slice(0, 400),
    angleLabel: entry.angleLabel.slice(0, 120),
    generatedAt,
    ...(typeof entry.customNote === 'string' && entry.customNote.trim()
      ? { customNote: entry.customNote.trim().slice(0, 240) }
      : {}),
  };
}

export function getStylePromptVersions(
  entry?: SavedStylePromptEntry | null,
): SavedStylePromptVersion[] {
  if (!entry || !isValidSavedStylePromptBase(entry)) return [];
  const rawList: SavedStylePromptVersion[] = [toStylePromptVersion(entry)];
  if (Array.isArray(entry.previousVersions)) {
    for (const item of entry.previousVersions) {
      if (isValidSavedStylePromptBase(item)) {
        rawList.push(toStylePromptVersion(item));
      }
    }
  }
  const seenIds = new Set<string>();
  const seenContent = new Set<string>();
  const unique: SavedStylePromptVersion[] = [];
  for (const v of rawList) {
    const contentKey = `${v.prompt}::${v.generatedAt}`;
    if (seenIds.has(v.id) || seenContent.has(contentKey)) continue;
    seenIds.add(v.id);
    seenContent.add(contentKey);
    unique.push(v);
  }
  unique.sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt));
  return unique.slice(0, MAX_SAVED_VERSIONS_PER_ITEM);
}

export function buildStylePromptEntryFromVersions(
  versions: SavedStylePromptVersion[],
): SavedStylePromptEntry | null {
  if (versions.length === 0) return null;
  const [latest, ...rest] = versions;
  return {
    id: latest.id,
    prompt: latest.prompt,
    fitNoteMy: latest.fitNoteMy,
    angleLabel: latest.angleLabel,
    generatedAt: latest.generatedAt,
    ...(latest.customNote ? { customNote: latest.customNote } : {}),
    ...(rest.length > 0 ? { previousVersions: rest } : {}),
  };
}

export function mergeStylePromptEntries(
  existing: SavedStylePromptEntry | undefined | null,
  incoming: SavedStylePromptEntry | undefined | null,
): SavedStylePromptEntry | undefined {
  if (!existing && !incoming) return undefined;
  const combined = [
    ...(incoming ? getStylePromptVersions(incoming) : []),
    ...(existing ? getStylePromptVersions(existing) : []),
  ];
  const deduped: SavedStylePromptVersion[] = [];
  const seenIds = new Set<string>();
  const seenContent = new Set<string>();
  for (const item of combined) {
    const contentKey = `${item.prompt}::${item.generatedAt}`;
    if (seenIds.has(item.id) || seenContent.has(contentKey)) continue;
    seenIds.add(item.id);
    seenContent.add(contentKey);
    deduped.push(item);
  }
  deduped.sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt));
  return (
    buildStylePromptEntryFromVersions(deduped.slice(0, MAX_SAVED_VERSIONS_PER_ITEM)) ?? undefined
  );
}

export function sanitizeStylePromptsCache(
  raw: unknown,
): Record<string, ProductStylePromptsMap> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, ProductStylePromptsMap> = {};
  for (const [productId, styleMap] of Object.entries(raw as Record<string, unknown>)) {
    const cleanProductId = typeof productId === 'string' ? productId.trim().slice(0, 120) : '';
    if (!cleanProductId || !styleMap || typeof styleMap !== 'object' || Array.isArray(styleMap)) {
      continue;
    }
    const cleanStyles: ProductStylePromptsMap = {};
    for (const [styleId, entry] of Object.entries(styleMap as Record<string, unknown>)) {
      const cleanStyleId = typeof styleId === 'string' ? styleId.trim().slice(0, 100) : '';
      if (!cleanStyleId || !isValidSavedStylePromptBase(entry)) continue;
      const built = buildStylePromptEntryFromVersions(getStylePromptVersions(entry));
      if (built) {
        cleanStyles[cleanStyleId] = built;
      }
    }
    if (Object.keys(cleanStyles).length > 0) {
      result[cleanProductId] = cleanStyles;
    }
  }
  return result;
}

export function mergeStylePromptsCaches(
  local: Record<string, ProductStylePromptsMap>,
  incoming: Record<string, ProductStylePromptsMap>,
): Record<string, ProductStylePromptsMap> {
  const cleanLocal = sanitizeStylePromptsCache(local);
  const cleanIncoming = sanitizeStylePromptsCache(incoming);
  const merged: Record<string, ProductStylePromptsMap> = { ...cleanLocal };
  for (const [productId, incStyles] of Object.entries(cleanIncoming)) {
    const curStyles = { ...(merged[productId] ?? {}) };
    for (const [styleId, incEntry] of Object.entries(incStyles)) {
      const combined = mergeStylePromptEntries(curStyles[styleId], incEntry);
      if (combined) {
        curStyles[styleId] = combined;
      }
    }
    if (Object.keys(curStyles).length > 0) {
      merged[productId] = curStyles;
    }
  }
  return merged;
}

// ---------------------------------------------------------------------------
// Voiceover Scripts Sanitization & Merge
// ---------------------------------------------------------------------------

function isValidSavedVoiceoverBase(value: unknown): value is SavedVoiceoverScriptEntry {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.styleId === 'string' &&
    obj.styleId.trim().length > 0 &&
    typeof obj.scriptMy === 'string' &&
    obj.scriptMy.trim().length > 0 &&
    typeof obj.generatedAt === 'string'
  );
}

function toVoiceoverScriptVersion(
  entry: SavedVoiceoverScriptEntry | SavedVoiceoverScriptVersion,
): SavedVoiceoverScriptVersion {
  const scriptMy = entry.scriptMy.trim().slice(0, 3500);
  const generatedAt = (entry.generatedAt || new Date().toISOString()).slice(0, 64);
  const id =
    typeof entry.id === 'string' && entry.id.trim()
      ? entry.id.trim().slice(0, 96)
      : makeStableVersionId('vo', generatedAt, scriptMy);
  return {
    id,
    styleId: entry.styleId.trim().slice(0, 100),
    styleName: (typeof entry.styleName === 'string' ? entry.styleName : entry.styleId).slice(
      0,
      160,
    ),
    duration:
      entry.duration === 'short_10s' || entry.duration === 'full_30s'
        ? entry.duration
        : 'standard_15s',
    scriptMy,
    ttsStyleInstruction:
      typeof entry.ttsStyleInstruction === 'string'
        ? entry.ttsStyleInstruction.trim().slice(0, 1200)
        : '',
    suggestedVoiceName:
      typeof entry.suggestedVoiceName === 'string' && entry.suggestedVoiceName.trim()
        ? entry.suggestedVoiceName.trim().slice(0, 80)
        : 'Kore',
    suggestedVoiceCharacterEn:
      typeof entry.suggestedVoiceCharacterEn === 'string'
        ? entry.suggestedVoiceCharacterEn.slice(0, 120)
        : '',
    suggestedVoiceReasonMy:
      typeof entry.suggestedVoiceReasonMy === 'string'
        ? entry.suggestedVoiceReasonMy.slice(0, 400)
        : '',
    alternativeVoiceName:
      typeof entry.alternativeVoiceName === 'string'
        ? entry.alternativeVoiceName.slice(0, 80)
        : '',
    alternativeVoiceCharacterEn:
      typeof entry.alternativeVoiceCharacterEn === 'string'
        ? entry.alternativeVoiceCharacterEn.slice(0, 120)
        : '',
    suggestedTemperature:
      typeof entry.suggestedTemperature === 'number' && Number.isFinite(entry.suggestedTemperature)
        ? entry.suggestedTemperature
        : 1.0,
    expressionNotesMy:
      typeof entry.expressionNotesMy === 'string' ? entry.expressionNotesMy.slice(0, 600) : '',
    estimatedSeconds:
      typeof entry.estimatedSeconds === 'number' && Number.isFinite(entry.estimatedSeconds)
        ? Math.max(5, Math.min(90, Math.round(entry.estimatedSeconds)))
        : 15,
    generatedAt,
    ...(typeof entry.customNote === 'string' && entry.customNote.trim()
      ? { customNote: entry.customNote.trim().slice(0, 240) }
      : {}),
  };
}

export function getVoiceoverScriptVersions(
  entry?: SavedVoiceoverScriptEntry | null,
): SavedVoiceoverScriptVersion[] {
  if (!entry || !isValidSavedVoiceoverBase(entry)) return [];
  const rawList: SavedVoiceoverScriptVersion[] = [toVoiceoverScriptVersion(entry)];
  if (Array.isArray(entry.previousVersions)) {
    for (const item of entry.previousVersions) {
      if (isValidSavedVoiceoverBase(item)) {
        rawList.push(toVoiceoverScriptVersion(item));
      }
    }
  }
  const deduped: SavedVoiceoverScriptVersion[] = [];
  const seenIds = new Set<string>();
  const seenContent = new Set<string>();
  for (const v of rawList) {
    const contentKey = `${v.scriptMy}::${v.generatedAt}`;
    if (seenIds.has(v.id) || seenContent.has(contentKey)) continue;
    seenIds.add(v.id);
    seenContent.add(contentKey);
    deduped.push(v);
  }
  deduped.sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt));
  return deduped.slice(0, MAX_SAVED_VERSIONS_PER_ITEM);
}

export function buildVoiceoverEntryFromVersions(
  versions: SavedVoiceoverScriptVersion[],
): SavedVoiceoverScriptEntry | null {
  if (versions.length === 0) return null;
  const [latest, ...rest] = versions;
  return {
    ...latest,
    ...(rest.length > 0 ? { previousVersions: rest } : {}),
  };
}

export function mergeVoiceoverScriptEntries(
  existing: SavedVoiceoverScriptEntry | undefined | null,
  incoming: SavedVoiceoverScriptEntry | undefined | null,
): SavedVoiceoverScriptEntry | undefined {
  if (!existing && !incoming) return undefined;
  const combined = [
    ...(incoming ? getVoiceoverScriptVersions(incoming) : []),
    ...(existing ? getVoiceoverScriptVersions(existing) : []),
  ];
  const deduped: SavedVoiceoverScriptVersion[] = [];
  const seenIds = new Set<string>();
  const seenContent = new Set<string>();
  for (const v of combined) {
    const contentKey = `${v.scriptMy}::${v.generatedAt}`;
    if (seenIds.has(v.id) || seenContent.has(contentKey)) continue;
    seenIds.add(v.id);
    seenContent.add(contentKey);
    deduped.push(v);
  }
  deduped.sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt));
  return (
    buildVoiceoverEntryFromVersions(deduped.slice(0, MAX_SAVED_VERSIONS_PER_ITEM)) ?? undefined
  );
}

export function sanitizeVoiceoverScriptsCache(
  raw: unknown,
): Record<string, ProductVoiceoverScriptsMap> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, ProductVoiceoverScriptsMap> = {};
  for (const [productId, styleMap] of Object.entries(raw as Record<string, unknown>)) {
    const cleanProductId = typeof productId === 'string' ? productId.trim().slice(0, 120) : '';
    if (!cleanProductId || !styleMap || typeof styleMap !== 'object' || Array.isArray(styleMap)) {
      continue;
    }
    const cleanStyles: ProductVoiceoverScriptsMap = {};
    for (const [styleId, entry] of Object.entries(styleMap as Record<string, unknown>)) {
      const cleanStyleId = typeof styleId === 'string' ? styleId.trim().slice(0, 100) : '';
      if (!cleanStyleId || !isValidSavedVoiceoverBase(entry)) continue;
      const built = buildVoiceoverEntryFromVersions(getVoiceoverScriptVersions(entry));
      if (built) {
        cleanStyles[cleanStyleId] = built;
      }
    }
    if (Object.keys(cleanStyles).length > 0) {
      result[cleanProductId] = cleanStyles;
    }
  }
  return result;
}

export function mergeVoiceoverScriptsCaches(
  local: Record<string, ProductVoiceoverScriptsMap>,
  incoming: Record<string, ProductVoiceoverScriptsMap>,
): Record<string, ProductVoiceoverScriptsMap> {
  const cleanLocal = sanitizeVoiceoverScriptsCache(local);
  const cleanIncoming = sanitizeVoiceoverScriptsCache(incoming);
  const merged: Record<string, ProductVoiceoverScriptsMap> = { ...cleanLocal };
  for (const [productId, incStyles] of Object.entries(cleanIncoming)) {
    const curStyles = { ...(merged[productId] ?? {}) };
    for (const [styleId, incEntry] of Object.entries(incStyles)) {
      const combined = mergeVoiceoverScriptEntries(curStyles[styleId], incEntry);
      if (combined) {
        curStyles[styleId] = combined;
      }
    }
    if (Object.keys(curStyles).length > 0) {
      merged[productId] = curStyles;
    }
  }
  return merged;
}

// ---------------------------------------------------------------------------
// Visual Production Sheets, TikTok SEO Packs, Deep Analysis & Idea Plans Merge
// ---------------------------------------------------------------------------

export function getVisualProductionSheetVersions(
  idea?: DeepVideoIdeaBlueprint | null,
): AiVisualProductionSheet[] {
  if (!idea) return [];
  const list: AiVisualProductionSheet[] = [];
  if (idea.visualProductionSheet?.id) {
    list.push(idea.visualProductionSheet);
  }
  if (Array.isArray(idea.visualProductionSheetHistory)) {
    for (const sheet of idea.visualProductionSheetHistory) {
      if (sheet?.id) {
        list.push(sheet);
      }
    }
  }
  const byId = new Map<string, AiVisualProductionSheet>();
  for (const sheet of list) {
    const prev = byId.get(sheet.id);
    if (!prev || parseIsoMs(sheet.generatedAt) >= parseIsoMs(prev.generatedAt)) {
      byId.set(sheet.id, sheet);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt))
    .slice(0, MAX_SAVED_VERSIONS_PER_ITEM);
}

export function getSavedSeoPacks(
  analysis?: ProductAiAnalysis | null,
): ProductTikTokSeoPack[] {
  if (!analysis) return [];
  const list: ProductTikTokSeoPack[] = [];
  if (analysis.tiktokSeoPack?.id) {
    list.push(analysis.tiktokSeoPack);
  }
  if (Array.isArray(analysis.savedSeoPacks)) {
    for (const pack of analysis.savedSeoPacks) {
      if (pack?.id) {
        list.push(pack);
      }
    }
  }
  const byId = new Map<string, ProductTikTokSeoPack>();
  for (const pack of list) {
    const prev = byId.get(pack.id);
    if (!prev || parseIsoMs(pack.generatedAt) >= parseIsoMs(prev.generatedAt)) {
      byId.set(pack.id, pack);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt))
    .slice(0, MAX_SAVED_VERSIONS_PER_ITEM);
}

function mergeSingleDeepIdea(
  a?: DeepVideoIdeaBlueprint,
  b?: DeepVideoIdeaBlueprint,
): DeepVideoIdeaBlueprint | undefined {
  if (!a) return b;
  if (!b) return a;
  if (a.id === b.id) {
    const mergedSheets = getVisualProductionSheetVersions({
      ...a,
      visualProductionSheet: a.visualProductionSheet ?? b.visualProductionSheet,
      visualProductionSheetHistory: [
        ...getVisualProductionSheetVersions(a),
        ...getVisualProductionSheetVersions(b),
      ],
    });
    const bestSheet = mergedSheets[0];
    const base = parseIsoMs(b.createdAt) > parseIsoMs(a.createdAt) ? b : a;
    return bestSheet
      ? {
          ...base,
          visualProductionSheet: bestSheet,
          ...(mergedSheets.length > 0 ? { visualProductionSheetHistory: mergedSheets } : {}),
        }
      : base;
  }
  const msA = Math.max(parseIsoMs(a.createdAt), parseIsoMs(a.visualProductionSheet?.generatedAt));
  const msB = Math.max(parseIsoMs(b.createdAt), parseIsoMs(b.visualProductionSheet?.generatedAt));
  return msB > msA ? b : a;
}

export function mergeSingleProductAnalysis(
  local: ProductAiAnalysis | undefined,
  incoming: ProductAiAnalysis | undefined,
): ProductAiAnalysis | undefined {
  if (!local) return incoming;
  if (!incoming) return local;

  const base =
    parseIsoMs(incoming.analyzedAt) > parseIsoMs(local.analyzedAt) ? incoming : local;
  const currentIdea = mergeSingleDeepIdea(local.currentIdea, incoming.currentIdea);

  const savedById = new Map<string, DeepVideoIdeaBlueprint>();
  const allSavedCandidates: DeepVideoIdeaBlueprint[] = [
    ...(local.savedIdeas ?? []),
    ...(incoming.savedIdeas ?? []),
    ...(local.currentIdea ? [local.currentIdea] : []),
    ...(incoming.currentIdea ? [incoming.currentIdea] : []),
  ];
  for (const idea of allSavedCandidates) {
    if (!idea?.id) continue;
    const existing = savedById.get(idea.id);
    savedById.set(idea.id, mergeSingleDeepIdea(existing, idea) ?? idea);
  }
  const mergedSavedIdeas = Array.from(savedById.values())
    .sort((x, y) => parseIsoMs(y.createdAt) - parseIsoMs(x.createdAt))
    .slice(0, MAX_SAVED_VERSIONS_PER_ITEM);

  const mergedSeoPacks = getSavedSeoPacks({
    ...base,
    tiktokSeoPack: local.tiktokSeoPack ?? incoming.tiktokSeoPack,
    savedSeoPacks: [...getSavedSeoPacks(local), ...getSavedSeoPacks(incoming)],
  });
  const tiktokSeoPack = mergedSeoPacks[0];

  return {
    ...base,
    ...(currentIdea ? { currentIdea } : {}),
    ...(mergedSavedIdeas.length > 0 ? { savedIdeas: mergedSavedIdeas } : {}),
    ...(tiktokSeoPack ? { tiktokSeoPack } : {}),
    ...(mergedSeoPacks.length > 0 ? { savedSeoPacks: mergedSeoPacks } : {}),
  };
}

export function mergeProductAnalysisRecords(
  local: Record<string, ProductAiAnalysis>,
  incoming: Record<string, ProductAiAnalysis>,
): Record<string, ProductAiAnalysis> {
  const merged: Record<string, ProductAiAnalysis> = { ...local };
  for (const [productId, inc] of Object.entries(incoming)) {
    if (!productId || !inc) continue;
    const combined = mergeSingleProductAnalysis(merged[productId], inc);
    if (combined) {
      merged[productId] = combined;
    }
  }
  return merged;
}

export function mergeIdeaPlansCaches(
  local: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>,
  incoming: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>,
): Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>> {
  const merged: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>> = { ...local };
  for (const [productId, incPlans] of Object.entries(incoming)) {
    if (!productId || !incPlans) continue;
    const curPlans = { ...(merged[productId] ?? {}) };
    for (const idx of [0, 1, 2] as const) {
      const a = curPlans[idx];
      const b = incPlans[idx];
      if (!b) continue;
      if (!a || parseIsoMs(b.createdAt) > parseIsoMs(a.createdAt)) {
        curPlans[idx] = b;
      }
    }
    if (Object.keys(curPlans).length > 0) {
      merged[productId] = curPlans;
    }
  }
  return merged;
}
