import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ImageOff,
  ImagePlus,
  Loader2,
  RefreshCw,
  Search,
  Shuffle,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import {
  PROMPT_STYLE_CATEGORIES,
  READY_MADE_PROMPT_STYLES,
  detectProductPromptFocus,
  generateReadyStylePrompt,
  getProductPromptSuggestions,
  getPromptStyleCategoryMeta,
  getValidProductReferenceImages,
  pickRandomPromptCandidate,
  type PromptStyleCategoryId,
  type PromptStyleId,
} from '../lib/promptStyleLibrary';
import {
  STUDIO_PATTERN_STAGE_PAGE_SIZE,
  getProductPatternPromptSuite,
  getStudioPatternStageMeta,
  type StudioPatternContext,
  type StudioPatternId,
  type StudioPatternStageId,
} from '../lib/studioPatternSuggestions';
import {
  deleteStylePromptVersionForProduct,
  getStylePromptVersions,
  getStylePromptsForProduct,
  loadPromptGeneratorUiState,
  mergeStylePromptEntries,
  savePromptGeneratorUiState,
  saveStylePromptForProduct,
} from '../lib/storage';
import type {
  ProductItem,
  ProductStylePromptsMap,
  SavedStylePromptEntry,
} from '../types';

export interface PromptGeneratorSectionProps {
  product: ProductItem;
  copiedKey: string | null;
  onCopyText: (key: string, text: string) => void;
  savedStylePrompts?: ProductStylePromptsMap;
  onSaveStylePrompt?: (styleId: PromptStyleId, entry: SavedStylePromptEntry) => void;
  onDeleteStylePromptVersion?: (styleId: PromptStyleId, versionId: string) => void;
  externalSelectedStyleId?: PromptStyleId | null;
}

const VALID_STYLE_ID_SET = new Set<string>(READY_MADE_PROMPT_STYLES.map((s) => s.id));
const STYLE_BY_ID_MAP = new Map(READY_MADE_PROMPT_STYLES.map((s) => [s.id, s]));

function resolveValidStyleId(candidate?: string | null): PromptStyleId | null {
  if (!candidate || typeof candidate !== 'string') return null;
  return VALID_STYLE_ID_SET.has(candidate) ? (candidate as PromptStyleId) : null;
}

function mergeStylePromptMaps(
  base?: ProductStylePromptsMap | null,
  incoming?: ProductStylePromptsMap | null,
): Partial<Record<PromptStyleId, SavedStylePromptEntry>> {
  const result: Partial<Record<PromptStyleId, SavedStylePromptEntry>> = {};
  for (const source of [base, incoming]) {
    if (!source) continue;
    for (const [key, entry] of Object.entries(source)) {
      const validId = resolveValidStyleId(key);
      if (!validId || !entry) continue;
      const merged = mergeStylePromptEntries(result[validId], entry);
      if (merged) {
        result[validId] = merged;
      }
    }
  }
  return result;
}

function formatShortPromptTime(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function pickLatestSavedStyleId(
  map?: ProductStylePromptsMap | null,
): PromptStyleId | null {
  if (!map) return null;
  let bestId: PromptStyleId | null = null;
  let bestMs = -1;
  for (const [key, entry] of Object.entries(map)) {
    const validId = resolveValidStyleId(key);
    if (!validId || !entry) continue;
    const ms = Date.parse(entry.generatedAt) || 0;
    if (ms >= bestMs) {
      bestMs = ms;
      bestId = validId;
    }
  }
  return bestId;
}

export function PromptGeneratorSection({
  product,
  copiedKey,
  onCopyText,
  savedStylePrompts,
  onSaveStylePrompt,
  onDeleteStylePromptVersion,
  externalSelectedStyleId,
}: PromptGeneratorSectionProps) {
  const productImages = useMemo(() => getValidProductReferenceImages(product), [product]);
  const productFocus = useMemo(() => detectProductPromptFocus(product), [product]);
  const productSuggestions = useMemo(() => getProductPromptSuggestions(product, 18), [product]);
  const patternPromptSuite = useMemo(() => getProductPatternPromptSuite(product, 'all'), [product]);

  const [selectedProductImageIdx, setSelectedProductImageIdx] = useState<number>(
    () => loadPromptGeneratorUiState(product.id)?.selectedProductImageIdx ?? 0,
  );
  const [brokenUrls, setBrokenUrls] = useState<Set<string>>(() => new Set());
  const [uploadedImage, setUploadedImage] = useState<{ url: string; name: string } | null>(null);
  const [isImageCleared, setIsImageCleared] = useState(false);
  const [selectedStyleId, setSelectedStyleId] = useState<PromptStyleId>(() => {
    const savedUi = loadPromptGeneratorUiState(product.id);
    return (
      resolveValidStyleId(externalSelectedStyleId) ??
      resolveValidStyleId(savedUi?.selectedStyleId) ??
      pickLatestSavedStyleId(
        mergeStylePromptMaps(getStylePromptsForProduct(product.id), savedStylePrompts) as ProductStylePromptsMap,
      ) ??
      productSuggestions[0]?.style.id ??
      'cinematic_luxury_reveal'
    );
  });
  const [selectedAiVersionId, setSelectedAiVersionId] = useState<string | null>(null);
  const [pickerTab, setPickerTab] = useState<'patterns' | 'catalog'>('patterns');
  const [stagePages, setStagePages] = useState<Partial<Record<StudioPatternStageId, number>>>({});
  const [activePatternId, setActivePatternId] = useState<StudioPatternId>(
    () => patternPromptSuite.recommendedPatternId,
  );
  const [selectedPatternContext, setSelectedPatternContext] = useState<StudioPatternContext | null>(
    null,
  );
  const [selectedCategory, setSelectedCategory] = useState<'all' | PromptStyleCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  // AI Custom Prompt state (hydrated from persistent storage + App synced cache per product.id)
  const [aiPromptsByStyle, setAiPromptsByStyle] = useState<
    Partial<Record<PromptStyleId, SavedStylePromptEntry>>
  >(() => mergeStylePromptMaps(getStylePromptsForProduct(product.id), savedStylePrompts));
  const [customNote, setCustomNote] = useState(
    () => loadPromptGeneratorUiState(product.id)?.customNote ?? '',
  );
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [lastRandomCopied, setLastRandomCopied] = useState<{
    key: string;
    styleId: PromptStyleId;
    styleNumber: number;
    styleName: string;
    source: 'ready' | 'ai';
    angleLabel?: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const aiRequestSeqRef = useRef(0);
  const lastProductIdRef = useRef(product.id);
  const pendingRandomAiVersionRef = useRef<string | null>(null);

  // Load persisted prompts & UI selections when switching products in Product Studio
  useEffect(() => {
    if (lastProductIdRef.current === product.id) return;
    lastProductIdRef.current = product.id;
    aiRequestSeqRef.current += 1;
    const savedUi = loadPromptGeneratorUiState(product.id);
    const mergedForProduct = mergeStylePromptMaps(
      getStylePromptsForProduct(product.id),
      savedStylePrompts,
    );
    setSelectedProductImageIdx(savedUi?.selectedProductImageIdx ?? 0);
    setBrokenUrls(new Set());
    setUploadedImage(null);
    setIsImageCleared(false);
    setUploadNotice(null);
    setAiPromptsByStyle(mergedForProduct);
    setSelectedAiVersionId(null);
    setCustomNote(savedUi?.customNote ?? '');
    setIsGeneratingAi(false);
    setAiError(null);
    setLastRandomCopied(null);
    pendingRandomAiVersionRef.current = null;
    setStagePages({});
    setActivePatternId(patternPromptSuite.recommendedPatternId);
    setSelectedPatternContext(null);
    setSelectedStyleId(
      resolveValidStyleId(externalSelectedStyleId) ??
        resolveValidStyleId(savedUi?.selectedStyleId) ??
        pickLatestSavedStyleId(mergedForProduct as ProductStylePromptsMap) ??
        productSuggestions[0]?.style.id ??
        'cinematic_luxury_reveal',
    );
  }, [product.id, savedStylePrompts, externalSelectedStyleId, productSuggestions, patternPromptSuite.recommendedPatternId]);

  useEffect(() => {
    const validExternal = resolveValidStyleId(externalSelectedStyleId);
    if (validExternal) {
      setSelectedStyleId(validExternal);
      setSelectedAiVersionId(null);
      setAiError(null);
    }
  }, [externalSelectedStyleId]);

  // Merge asynchronously hydrated prompts (IndexedDB / server disk cache) non-destructively when they arrive
  useEffect(() => {
    if (!savedStylePrompts || Object.keys(savedStylePrompts).length === 0) return;
    setAiPromptsByStyle((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const [styleKey, entry] of Object.entries(savedStylePrompts)) {
        const validId = resolveValidStyleId(styleKey);
        if (!validId || !entry) continue;
        const existing = next[validId];
        const merged = mergeStylePromptEntries(existing, entry);
        if (merged && JSON.stringify(merged) !== JSON.stringify(existing)) {
          next[validId] = merged;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [savedStylePrompts]);

  // Persist selected style, optional custom note, and chosen product image index across reloads & tab switches
  useEffect(() => {
    savePromptGeneratorUiState(product.id, {
      selectedStyleId,
      customNote,
      selectedProductImageIdx,
    });
  }, [product.id, selectedStyleId, customNote, selectedProductImageIdx]);

  const workingProductImages = useMemo(
    () => productImages.filter((url) => !brokenUrls.has(url)),
    [productImages, brokenUrls],
  );

  const activeReferenceImageUrl = useMemo(() => {
    if (uploadedImage?.url) return uploadedImage.url;
    if (isImageCleared) return null;
    if (workingProductImages.length === 0) return null;
    const clampedIdx = Math.min(selectedProductImageIdx, workingProductImages.length - 1);
    return workingProductImages[clampedIdx] ?? null;
  }, [uploadedImage, isImageCleared, workingProductImages, selectedProductImageIdx]);

  const hasReferenceImage = Boolean(activeReferenceImageUrl);

  const readyResult = useMemo(
    () =>
      generateReadyStylePrompt({
        styleId: selectedStyleId,
        product,
        hasReferenceImage,
      }),
    [selectedStyleId, product, hasReferenceImage],
  );

  const aiEntryForActiveStyle = hasReferenceImage
    ? (aiPromptsByStyle[selectedStyleId] ?? null)
    : null;
  const activeAiVersions = useMemo(
    () => getStylePromptVersions(aiEntryForActiveStyle),
    [aiEntryForActiveStyle],
  );
  const latestAiVersionId = activeAiVersions[0]?.id ?? null;

  useEffect(() => {
    if (pendingRandomAiVersionRef.current) {
      setSelectedAiVersionId(pendingRandomAiVersionRef.current);
      pendingRandomAiVersionRef.current = null;
      return;
    }
    setSelectedAiVersionId(null);
  }, [selectedStyleId, latestAiVersionId]);

  const activeAiVersion =
    (selectedAiVersionId
      ? activeAiVersions.find((item) => item.id === selectedAiVersionId)
      : null) ??
    activeAiVersions[0] ??
    null;

  const savedAiStylesSummary = useMemo(() => {
    const items: Array<{
      styleId: PromptStyleId;
      styleName: string;
      styleNumber: number;
      versionCount: number;
      latestMs: number;
    }> = [];
    for (const [key, entry] of Object.entries(aiPromptsByStyle)) {
      const validId = resolveValidStyleId(key);
      if (!validId || !entry) continue;
      const versions = getStylePromptVersions(entry);
      if (versions.length === 0) continue;
      const styleMeta = STYLE_BY_ID_MAP.get(validId);
      if (!styleMeta) continue;
      items.push({
        styleId: validId,
        styleName: styleMeta.name,
        styleNumber: styleMeta.number,
        versionCount: versions.length,
        latestMs: Date.parse(versions[0].generatedAt) || 0,
      });
    }
    return items.sort((a, b) => b.latestMs - a.latestMs);
  }, [aiPromptsByStyle]);

  const totalSavedAiVersions = useMemo(
    () => savedAiStylesSummary.reduce((sum, item) => sum + item.versionCount, 0),
    [savedAiStylesSummary],
  );

  const readyPromptText = hasReferenceImage ? readyResult.prompt : null;

  const basePoolStyles = READY_MADE_PROMPT_STYLES;

  const categoryCounts = useMemo(() => {
    const counts: Record<PromptStyleCategoryId, number> = {
      ai_freestyle: 0,
      comedy_funny: 0,
      character_showcase: 0,
      character_in_use: 0,
      viral_tiktok_hooks: 0,
      asmr_sensory: 0,
      luxury_editorial: 0,
      cinematic_camera: 0,
      nature_elements: 0,
      futuristic_tech: 0,
      magic_fantasy: 0,
      abstract_art: 0,
      retro_cinema: 0,
      lifestyle_scene: 0,
      festive_seasonal: 0,
      impact_reveal: 0,
      animation_stopmotion: 0,
      unboxing_demo_lab: 0,
      architecture_landmarks: 0,
      sports_extreme_action: 0,
      fashion_runway_lookbook: 0,
      apparel_fabric_display: 0,
      mens_neckdown_tryon: 0,
      womens_neckdown_tryon: 0,
      apparel_parcel_unboxing: 0,
      apparel_luxury_unboxing: 0,
      two_hand_studio_showcase: 0,
      two_hand_lifestyle_demo: 0,
      first_person_pov_showcase: 0,
      pov_action_cinematic: 0,
      raw_phone_ugc_home: 0,
      raw_phone_outdoor_daily: 0,
      hook_scroll_stop_visual: 0,
      hook_curiosity_problem_openers: 0,
    };
    for (const style of basePoolStyles) {
      counts[style.styleCategory] += 1;
    }
    return counts;
  }, [basePoolStyles]);

  const visibleStyles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return basePoolStyles.filter((style) => {
      if (selectedCategory !== 'all' && style.styleCategory !== selectedCategory) {
        return false;
      }
      if (!query) return true;
      const catMeta = getPromptStyleCategoryMeta(style.styleCategory);
      return (
        style.name.toLowerCase().includes(query) ||
        style.descMy.toLowerCase().includes(query) ||
        style.bestForLabelMy.toLowerCase().includes(query) ||
        style.bestForLabelEn.toLowerCase().includes(query) ||
        catMeta.labelEn.toLowerCase().includes(query) ||
        catMeta.labelMy.toLowerCase().includes(query) ||
        String(style.number) === query
      );
    });
  }, [basePoolStyles, selectedCategory, searchQuery]);

  const activeStyleCategoryMeta = useMemo(
    () => getPromptStyleCategoryMeta(readyResult.style.styleCategory),
    [readyResult.style.styleCategory],
  );

  const handleOpenUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadNotice('ပုံဖိုင် (JPG, PNG, WEBP) ကိုသာ ရွေးချယ်ပါ။');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
        setUploadedImage({ url: reader.result, name: file.name });
        setIsImageCleared(false);
        setUploadNotice(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSelectProductImage = (index: number) => {
    setUploadedImage(null);
    setIsImageCleared(false);
    setSelectedProductImageIdx(index);
    setUploadNotice(null);
  };

  const handleClearReferenceImage = () => {
    setUploadedImage(null);
    setIsImageCleared(true);
    setUploadNotice(null);
    setAiError(null);
  };

  const handleRestoreProductImage = () => {
    setUploadedImage(null);
    setIsImageCleared(false);
    setSelectedProductImageIdx(0);
    setUploadNotice(null);
  };

  const handleSelectStyle = (
    styleId: PromptStyleId,
    patternContext: StudioPatternContext | null = null,
  ) => {
    setSelectedStyleId(styleId);
    setSelectedPatternContext(patternContext);
    setAiError(null);
    if (outputRef.current && typeof window !== 'undefined') {
      const rect = outputRef.current.getBoundingClientRect();
      if (rect.top < 72 || rect.bottom > window.innerHeight) {
        outputRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  const handleGenerateAiCustomPrompt = async () => {
    if (!hasReferenceImage || isGeneratingAi) return;

    const requestId = ++aiRequestSeqRef.current;
    const targetStyleId = selectedStyleId;
    const previousPrompt = aiPromptsByStyle[targetStyleId]?.prompt;

    setIsGeneratingAi(true);
    setAiError(null);

    try {
      const response = await fetch('/api/products/style-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product,
          styleId: targetStyleId,
          hasReferenceImage: true,
          customNote: customNote.trim() || undefined,
          previousPrompt,
          patternId: selectedPatternContext?.patternId,
          stageId: selectedPatternContext?.stageId,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        prompt?: string;
        fitNoteMy?: string;
        angleLabel?: string;
        generatedAt?: string;
        error?: string;
      };

      if (aiRequestSeqRef.current !== requestId) return;

      if (!response.ok || !payload.prompt) {
        throw new Error(
          payload.error || 'AI မှ Prompt ဖန်တီးမရဖြစ်နေပါသည်။ ခဏနေမှ ပြန်စမ်းကြည့်ပါ။',
        );
      }

      const savedEntry: SavedStylePromptEntry = {
        id: `sp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        prompt: payload.prompt!,
        fitNoteMy: payload.fitNoteMy || readyResult.fitNoteMy,
        angleLabel: payload.angleLabel || 'AI Tailored',
        generatedAt: payload.generatedAt || new Date().toISOString(),
        ...(customNote.trim() ? { customNote: customNote.trim() } : {}),
      };

      const nextForProduct = saveStylePromptForProduct(product.id, targetStyleId, savedEntry);
      const mergedEntry = nextForProduct[targetStyleId] ?? savedEntry;
      onSaveStylePrompt?.(targetStyleId, mergedEntry);

      setAiPromptsByStyle((prev) => ({
        ...prev,
        [targetStyleId]: mergedEntry,
      }));
      setSelectedAiVersionId(null);
    } catch (err) {
      if (aiRequestSeqRef.current !== requestId) return;
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'AI မှ Prompt ဖန်တီးရာတွင် အမှားဖြစ်ပွားပါသည်။';
      setAiError(msg);
    } finally {
      if (aiRequestSeqRef.current === requestId) {
        setIsGeneratingAi(false);
      }
    }
  };

  const handleDeleteAiVersion = (styleId: PromptStyleId, versionId: string) => {
    const nextForProduct = deleteStylePromptVersionForProduct(product.id, styleId, versionId);
    setAiPromptsByStyle(
      nextForProduct as Partial<Record<PromptStyleId, SavedStylePromptEntry>>,
    );
    if (selectedAiVersionId === versionId) {
      setSelectedAiVersionId(null);
    }
    onDeleteStylePromptVersion?.(styleId, versionId);
  };

  const readyCopyKey = `prompt-gen-${readyResult.style.id}-ready`;
  const aiCopyKey = `prompt-gen-${readyResult.style.id}-ai-${activeAiVersion?.id ?? 'latest'}`;
  const randomCopyKey = `prompt-gen-${product.id}-random`;
  const isReadyCopied = copiedKey === readyCopyKey;
  const isAiCopied = copiedKey === aiCopyKey;
  const isRandomCopied = copiedKey === randomCopyKey;
  const formattedNumber = String(readyResult.style.number).padStart(2, '0');

  const handleRandomPromptCopy = () => {
    if (!hasReferenceImage) return;
    const savedAiPool: Array<{
      styleId: PromptStyleId;
      versionId: string;
      prompt: string;
      angleLabel?: string;
    }> = [];
    for (const [key, entry] of Object.entries(aiPromptsByStyle)) {
      const validId = resolveValidStyleId(key);
      if (!validId || !entry) continue;
      for (const ver of getStylePromptVersions(entry)) {
        if (ver.prompt?.trim()) {
          savedAiPool.push({
            styleId: validId,
            versionId: ver.id,
            prompt: ver.prompt,
            angleLabel: ver.angleLabel,
          });
        }
      }
    }

    const picked = pickRandomPromptCandidate({
      product,
      hasReferenceImage: true,
      savedAiPrompts: savedAiPool,
      excludeKey: lastRandomCopied?.key ?? `ready:${selectedStyleId}`,
    });
    if (!picked) return;

    onCopyText(randomCopyKey, picked.prompt);
    setSelectedStyleId(picked.styleId);
    setAiError(null);
    if (picked.source === 'ai' && picked.versionId) {
      pendingRandomAiVersionRef.current = picked.versionId;
      setSelectedAiVersionId(picked.versionId);
    } else {
      pendingRandomAiVersionRef.current = null;
      setSelectedAiVersionId(null);
    }
    setLastRandomCopied({
      key: picked.key,
      styleId: picked.styleId,
      styleNumber: picked.styleNumber,
      styleName: picked.styleName,
      source: picked.source,
      angleLabel: picked.angleLabel,
    });
  };

  const activePatternPlan =
    patternPromptSuite.patterns.find((item) => item.pattern.id === activePatternId) ??
    patternPromptSuite.patterns[0];
  const suitablePoolCount = activePatternPlan.stages[0]?.suggestions.length ?? 0;
  const handleRefreshStage = (stageId: StudioPatternStageId, stageTotalPages: number) => {
    if (stageTotalPages <= 1) return;
    setStagePages((prev) => ({
      ...prev,
      [stageId]: ((prev[stageId] ?? 0) + 1) % stageTotalPages,
    }));
  };
  const activePatternMeta = selectedPatternContext
    ? getStudioPatternStageMeta(selectedPatternContext.patternId, selectedPatternContext.stageId)
    : null;

  return (
    <section aria-label="Prompt generator" className="mt-4 space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload reference product image"
      />

      {/* Card 1: Active Prompt Workspace */}
      <div
        ref={outputRef}
        className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden"
      >
        {/* Compact Unified Header: Image Thumbnail + Active Style + Quick Actions */}
        <div className="px-4 py-3.5 border-b border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {activeReferenceImageUrl ? (
              <button
                type="button"
                onClick={handleOpenUpload}
                title="Change reference product image"
                aria-label="Change reference product image"
                className="group relative w-11 h-11 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 shrink-0 cursor-pointer"
              >
                <img
                  src={activeReferenceImageUrl}
                  alt={product.clearTitle.en || product.thaiTitle || 'Reference product'}
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (uploadedImage?.url === activeReferenceImageUrl) {
                      setUploadedImage(null);
                    } else {
                      setBrokenUrls((prev) => {
                        const next = new Set(prev);
                        next.add(activeReferenceImageUrl);
                        return next;
                      });
                    }
                  }}
                  className="w-full h-full object-cover"
                />
                <span className="absolute inset-0 bg-slate-950/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <ImagePlus className="w-3.5 h-3.5" />
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleOpenUpload}
                className="w-11 h-11 rounded-lg border border-dashed border-amber-400/90 dark:border-amber-500/60 bg-amber-50/70 dark:bg-amber-950/20 flex items-center justify-center text-amber-700 dark:text-amber-300 hover:bg-amber-100/70 dark:hover:bg-amber-950/40 transition-colors shrink-0 cursor-pointer"
                title="Upload reference product image"
                aria-label="Upload reference product image"
              >
                <ImagePlus className="w-4 h-4" />
              </button>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="font-mono text-xs font-semibold tabular-nums text-teal-600 dark:text-teal-400">
                  #{formattedNumber}
                </span>
                <h2 className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-white truncate">
                  {readyResult.style.name}
                </h2>
                <span className="text-xs text-slate-400 dark:text-slate-500 truncate">
                  · {activeStyleCategoryMeta.labelEn}
                </span>
              </div>

              {activePatternMeta ? (
                <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-teal-700 dark:text-teal-300">
                  <span className="font-medium">
                    Pattern {activePatternMeta.pattern.number} · Step {activePatternMeta.stage.stepNumber}: {activePatternMeta.stage.labelEn}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPatternContext(null)}
                    aria-label="Clear active pattern stage"
                    className="inline-flex items-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                  {readyResult.style.descMy}
                </p>
              )}

              {uploadNotice && (
                <p className="mt-0.5 text-[11px] font-medium text-rose-600 dark:text-rose-400">
                  {uploadNotice}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {workingProductImages.length > 1 && (
              <div className="flex items-center gap-1">
                {workingProductImages.slice(0, 4).map((url, idx) => {
                  const isActive =
                    !uploadedImage &&
                    !isImageCleared &&
                    Math.min(selectedProductImageIdx, workingProductImages.length - 1) === idx;
                  return (
                    <button
                      key={url}
                      type="button"
                      onClick={() => handleSelectProductImage(idx)}
                      aria-label={`Use product image ${idx + 1}`}
                      className={`w-7 h-7 rounded-md overflow-hidden border transition-all cursor-pointer ${
                        isActive
                          ? 'border-teal-600 dark:border-teal-400 ring-1 ring-teal-500/40'
                          : 'border-slate-200 dark:border-slate-700 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={url}
                        alt={`Product angle ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        onError={() => {
                          setBrokenUrls((prev) => {
                            const next = new Set(prev);
                            next.add(url);
                            return next;
                          });
                        }}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {isImageCleared && workingProductImages.length > 0 && (
              <button
                type="button"
                onClick={handleRestoreProductImage}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors whitespace-nowrap cursor-pointer"
              >
                Use product photo
              </button>
            )}

            <button
              type="button"
              onClick={handleOpenUpload}
              title={hasReferenceImage ? 'Change reference image' : 'Upload reference image'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors whitespace-nowrap cursor-pointer"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{hasReferenceImage ? 'Change' : 'Upload'}</span>
            </button>

            {hasReferenceImage && (
              <button
                type="button"
                onClick={handleClearReferenceImage}
                title="Remove reference image"
                aria-label="Remove reference image"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}

            {readyPromptText && (
              <button
                type="button"
                data-testid="random-prompt-copy-btn"
                onClick={handleRandomPromptCopy}
                title="Random Prompt တစ်ခုကို ချက်ချင်း Copy ကူးမည်"
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isRandomCopied
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 border-teal-600 dark:border-teal-500 text-white dark:text-slate-950'
                }`}
              >
                {isRandomCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span className="tabular-nums">
                      Copied #{String(lastRandomCopied?.styleNumber ?? readyResult.style.number).padStart(2, '0')}
                    </span>
                  </>
                ) : (
                  <>
                    <Shuffle className="w-3.5 h-3.5 shrink-0" />
                    <span>Random Prompt Copy</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Workspace Output Body */}
        <div className="p-4 sm:p-5">
          {readyPromptText ? (
            <div className="space-y-4">
              {/* Ready-Made Prompt Output */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Ready-Made Prompt
                  </span>
                  <button
                    type="button"
                    data-testid="copy-ready-made-prompt-btn"
                    onClick={() => onCopyText(readyCopyKey, readyPromptText)}
                    aria-label={isReadyCopied ? 'Copied Ready-Made Prompt' : 'Copy Ready-Made Prompt'}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      isReadyCopied
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700/80'
                    }`}
                  >
                    {isReadyCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded-lg bg-slate-50 dark:bg-[#0D131A] border border-slate-200/90 dark:border-slate-800 px-3.5 py-3">
                  <p
                    data-testid="generated-one-line-prompt"
                    className="text-[13.5px] leading-[1.65] text-slate-900 dark:text-slate-100 select-all"
                  >
                    {readyPromptText}
                  </p>
                </div>
              </div>

              {/* AI Custom Prompt Output (shown cleanly only when generated) */}
              {activeAiVersion && (
                <div className="space-y-2 pt-3 border-t border-slate-200/70 dark:border-slate-800/80">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <span className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                        AI Custom · {activeAiVersion.angleLabel}
                      </span>

                      {activeAiVersions.length > 0 && (
                        <div
                          data-testid="ai-style-prompt-versions-bar"
                          className="flex items-center gap-1 overflow-x-auto no-scrollbar"
                        >
                          {activeAiVersions.map((ver, idx) => {
                            const isSelectedVer = activeAiVersion.id === ver.id;
                            const num = String(idx + 1).padStart(2, '0');
                            const timeStr = formatShortPromptTime(ver.generatedAt);
                            return (
                              <div
                                key={ver.id}
                                className={`h-6 pl-2 pr-1 rounded-md text-[11px] font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                                  isSelectedVer
                                    ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
                                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => setSelectedAiVersionId(ver.id)}
                                  className="inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <span className="font-mono tabular-nums">#{num}</span>
                                  {timeStr && (
                                    <span className="font-mono tabular-nums opacity-75">
                                      {timeStr}
                                    </span>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Delete saved AI prompt version ${num}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteAiVersion(selectedStyleId, ver.id);
                                  }}
                                  className={`w-4 h-4 rounded inline-flex items-center justify-center cursor-pointer transition-colors ${
                                    isSelectedVer
                                      ? 'hover:bg-white/20 text-white dark:text-slate-950'
                                      : 'hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-rose-500'
                                  }`}
                                >
                                  <Trash2 className="w-2.5 h-2.5" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      data-testid="copy-ai-custom-prompt-btn"
                      onClick={() => onCopyText(aiCopyKey, activeAiVersion.prompt)}
                      aria-label={isAiCopied ? 'Copied AI Custom Prompt' : 'Copy AI Custom Prompt'}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                        isAiCopied
                          ? 'bg-emerald-600 text-white'
                          : 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/50 hover:bg-teal-100 dark:hover:bg-teal-900/60'
                      }`}
                    >
                      {isAiCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="rounded-lg bg-teal-50/45 dark:bg-teal-950/20 border border-teal-200/80 dark:border-teal-800/60 px-3.5 py-3">
                    <p
                      data-testid="generated-ai-custom-prompt"
                      className="text-[13.5px] leading-[1.65] text-slate-900 dark:text-slate-100 select-all"
                    >
                      {activeAiVersion.prompt}
                    </p>
                  </div>
                </div>
              )}

              {aiError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-rose-200 dark:border-rose-900/70 bg-rose-50/70 dark:bg-rose-950/25 px-3 py-2 text-xs text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <span>{aiError}</span>
                </div>
              )}

              {/* Compact 1-Row Inline AI Composer */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void handleGenerateAiCustomPrompt();
                }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1"
              >
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  maxLength={240}
                  disabled={isGeneratingAi}
                  placeholder="Optional note (e.g. sunset glow, marble desk, slow pan)"
                  aria-label="Optional custom direction for AI prompt generation"
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg text-xs bg-slate-50 dark:bg-[#0D131A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400"
                />

                <button
                  type="submit"
                  data-testid="ai-custom-generate-btn"
                  disabled={isGeneratingAi}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isGeneratingAi ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-600 dark:text-teal-400" />
                      <span>Generating...</span>
                    </>
                  ) : aiEntryForActiveStyle ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      <span>AI Regenerate</span>
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      <span>AI Custom Generate</span>
                    </>
                  )}
                </button>
              </form>

              {/* Compact 1-Line Saved History Strip */}
              {savedAiStylesSummary.length > 0 && (
                <div
                  data-testid="saved-ai-prompts-summary"
                  className="flex items-center gap-2 pt-2.5 border-t border-slate-200/70 dark:border-slate-800/80 overflow-x-auto no-scrollbar"
                >
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                    Saved ({totalSavedAiVersions})
                  </span>
                  <div className="flex items-center gap-1.5">
                    {savedAiStylesSummary.map((item) => {
                      const isCurrent = item.styleId === selectedStyleId;
                      return (
                        <button
                          key={item.styleId}
                          type="button"
                          onClick={() => handleSelectStyle(item.styleId)}
                          className={`h-6 px-2 rounded-md text-[11px] font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                            isCurrent
                              ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
                              : 'bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700/80'
                          }`}
                        >
                          <span className="font-mono tabular-nums opacity-75">
                            #{String(item.styleNumber).padStart(2, '0')}
                          </span>
                          <span className="max-w-[130px] truncate">{item.styleName}</span>
                          {item.versionCount > 1 && (
                            <span className="font-mono tabular-nums opacity-75">
                              · {item.versionCount}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div
              data-testid="reference-image-required-gate"
              className="rounded-lg border border-dashed border-amber-300 dark:border-amber-700/70 bg-amber-50/50 dark:bg-amber-950/15 px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5">
                <ImageOff className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                  Reference Product Image ထည့်မှသာ Prompt ထုတ်ပေးနိုင်ပါမည်။
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {workingProductImages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleRestoreProductImage}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Use product photo
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleOpenUpload}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  Upload Product Image
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card 2: Unified Style Picker (2 Clean Modes: Pattern Suggestions vs Full Library) */}
      <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden">
        {/* Mode Switcher + Contextual Controls */}
        <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div
            role="tablist"
            aria-label="Prompt style picker view"
            className="inline-flex items-center rounded-lg border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-[#0D131A] p-0.5 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={pickerTab === 'patterns'}
              onClick={() => setPickerTab('patterns')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                pickerTab === 'patterns'
                  ? 'bg-white dark:bg-[#19232F] text-slate-900 dark:text-white shadow-xs border border-slate-200/80 dark:border-slate-700/80'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 border border-transparent'
              }`}
            >
              Prompt Suggestions
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pickerTab === 'catalog'}
              onClick={() => setPickerTab('catalog')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                pickerTab === 'catalog'
                  ? 'bg-white dark:bg-[#19232F] text-slate-900 dark:text-white shadow-xs border border-slate-200/80 dark:border-slate-700/80'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 border border-transparent'
              }`}
            >
              Ready-Made Prompt Styles ({READY_MADE_PROMPT_STYLES.length})
            </button>
          </div>

          {pickerTab === 'patterns' && (
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] font-medium text-teal-700 dark:text-teal-400 truncate max-w-[180px]">
                {productFocus.labelMy}
              </span>
              {suitablePoolCount > 0 && (
                <span className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500 whitespace-nowrap">
                  · {suitablePoolCount.toLocaleString()} styles
                </span>
              )}
            </div>
          )}
        </div>

        {/* Tab Panel 1: 3-Pattern Step-by-Step Suggestions */}
        <div
          role="tabpanel"
          hidden={pickerTab !== 'patterns'}
          data-testid="product-prompt-suggestions"
        >
          {/* 3-Pattern Selector Bar */}
          <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0D131A]/50 flex flex-col gap-2">
            <div
              role="tablist"
              aria-label="Video narrative patterns for prompt suggestions"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
            >
              {patternPromptSuite.patterns.map((plan) => {
                const isActive = plan.pattern.id === activePatternPlan.pattern.id;
                return (
                  <button
                    key={plan.pattern.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`prompt-pattern-tab-${plan.pattern.id}`}
                    onClick={() => setActivePatternId(plan.pattern.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 border cursor-pointer ${
                      isActive
                        ? 'border-teal-600/80 dark:border-teal-400/70 bg-white dark:bg-[#19232F] text-teal-800 dark:text-teal-200'
                        : 'border-slate-200/80 dark:border-slate-800 bg-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <span className="font-mono tabular-nums opacity-70 mr-1">
                      {plan.pattern.number}.
                    </span>
                    <span>{plan.pattern.shortTitleEn}</span>
                    {plan.isRecommended && (
                      <span className="ml-1.5 text-[11px] font-semibold text-teal-600 dark:text-teal-400">
                        · Best fit
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                {activePatternPlan.pattern.titleMy}
              </span>
              {' — '}
              {activePatternPlan.pattern.summaryMy}
            </p>
          </div>

          {/* 3-Column Stage Progression: Step 1 -> Step 2 -> Step 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/80 dark:divide-slate-800">
            {activePatternPlan.stages.map((stagePlan) => {
              const stageTotal = stagePlan.suggestions.length;
              const stageTotalPages = Math.max(
                1,
                Math.ceil(stageTotal / STUDIO_PATTERN_STAGE_PAGE_SIZE),
              );
              const stageSafePage = (stagePages[stagePlan.stage.id] ?? 0) % stageTotalPages;
              const stageStartIdx = stageSafePage * STUDIO_PATTERN_STAGE_PAGE_SIZE;
              const visibleStageItems = stagePlan.suggestions.slice(
                stageStartIdx,
                stageStartIdx + STUDIO_PATTERN_STAGE_PAGE_SIZE,
              );

              return (
                <div
                  key={stagePlan.stage.id}
                  data-testid={`prompt-pattern-stage-${stagePlan.stage.id}`}
                  className="flex flex-col"
                >
                  <div className="px-4 py-2.5 border-b border-slate-200/70 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-900/20">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-1.5 min-w-0">
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-teal-700 dark:text-teal-400 shrink-0">
                          0{stagePlan.stage.stepNumber}
                        </span>
                        <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100 shrink-0">
                          {stagePlan.stage.labelEn}
                        </h4>
                        <span className="text-[11px] text-slate-400 dark:text-slate-500 truncate">
                          · {stagePlan.stage.labelMy}
                        </span>
                      </div>

                      {stageTotalPages > 1 && (
                        <button
                          type="button"
                          data-testid={`refresh-prompt-stage-${stagePlan.stage.id}`}
                          onClick={() => handleRefreshStage(stagePlan.stage.id, stageTotalPages)}
                          title={`Refresh Step ${stagePlan.stage.stepNumber} (${stagePlan.stage.labelEn}) suggestions (${stageSafePage + 1}/${stageTotalPages})`}
                          aria-label={`Refresh Step ${stagePlan.stage.stepNumber} ${stagePlan.stage.labelEn} suggestions`}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#19232F] text-slate-700 dark:text-slate-200 hover:border-teal-500/70 hover:text-teal-700 dark:hover:text-teal-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span>Refresh</span>
                          <span className="font-mono text-[10px] tabular-nums text-slate-400 dark:text-slate-500">
                            {stageSafePage + 1}/{stageTotalPages}
                          </span>
                        </button>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {stagePlan.stageTipMy}
                    </p>
                  </div>

                  <div className="divide-y divide-slate-200/70 dark:divide-slate-800/80 flex flex-col">
                    {visibleStageItems.map(({ style, categoryMeta }) => {
                      const isSelected =
                        style.id === selectedStyleId &&
                        (!selectedPatternContext ||
                          (selectedPatternContext.patternId === activePatternPlan.pattern.id &&
                            selectedPatternContext.stageId === stagePlan.stage.id));
                      const num = String(style.number).padStart(2, '0');
                      const quickCopyKey = `suggestion-prompt-${product.id}-${activePatternPlan.pattern.id}-${stagePlan.stage.id}-${style.id}`;
                      const isQuickCopied = copiedKey === quickCopyKey;

                      return (
                        <div
                          key={style.id}
                          className={`relative flex items-center transition-colors ${
                            isSelected
                              ? 'bg-teal-50/75 dark:bg-teal-950/30'
                              : 'hover:bg-slate-50/90 dark:hover:bg-slate-800/35'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectStyle(style.id, {
                                patternId: activePatternPlan.pattern.id,
                                stageId: stagePlan.stage.id,
                              })
                            }
                            aria-pressed={isSelected}
                            className={`text-left flex-1 min-w-0 px-4 py-2.5 ${hasReferenceImage ? 'pr-12' : ''} flex flex-col gap-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 cursor-pointer`}
                          >
                            <div className="flex items-baseline gap-1.5 min-w-0">
                              <span
                                className={`font-mono text-[11px] font-semibold tabular-nums shrink-0 ${
                                  isSelected
                                    ? 'text-teal-700 dark:text-teal-400'
                                    : 'text-slate-400 dark:text-slate-500'
                                }`}
                              >
                                #{num}
                              </span>
                              <span
                                className={`text-[13px] font-semibold truncate ${
                                  isSelected
                                    ? 'text-teal-900 dark:text-teal-200'
                                    : 'text-slate-900 dark:text-slate-100'
                                }`}
                              >
                                {style.name}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-400 dark:text-slate-500 truncate">
                              {categoryMeta.labelEn}
                            </span>
                            <p className="text-[11.5px] text-slate-600 dark:text-slate-300 truncate">
                              {style.descMy}
                            </p>
                          </button>

                          {hasReferenceImage && (
                            <button
                              type="button"
                              onClick={() => {
                                const quick = generateReadyStylePrompt({
                                  styleId: style.id,
                                  product,
                                  hasReferenceImage: true,
                                });
                                if (quick.prompt) {
                                  onCopyText(quickCopyKey, quick.prompt);
                                }
                              }}
                              aria-label={
                                isQuickCopied
                                  ? `Copied ${style.name} prompt`
                                  : `Copy ${style.name} prompt`
                              }
                              title={isQuickCopied ? 'Copied' : `Copy ${style.name}`}
                              className={`absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer ${
                                isQuickCopied
                                  ? 'bg-emerald-600 text-white'
                                  : 'text-slate-400 dark:text-slate-500 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                              }`}
                            >
                              {isQuickCopied ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tab Panel 2: Bounded Searchable Full Style Library (Hidden until tab selected) */}
        <div role="tabpanel" hidden={pickerTab !== 'catalog'}>
          <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0D131A]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <select
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value as 'all' | PromptStyleCategoryId)
              }
              aria-label="Filter prompt style category"
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400 sm:max-w-[260px]"
            >
              <option value="all">All Categories ({basePoolStyles.length})</option>
              {PROMPT_STYLE_CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.labelEn} ({categoryCounts[category.id]})
                </option>
              ))}
            </select>

            <div className="relative flex-1 sm:max-w-xs">
              <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search styles..."
                aria-label="Search ready-made prompt styles"
                className="w-full pl-8 pr-7 py-1.5 rounded-lg text-xs bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {visibleStyles.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                ကိုက်ညီသော Style မတွေ့ပါ။
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-2.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="max-h-[460px] overflow-y-auto grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-slate-200/70 dark:divide-slate-800/80">
              {visibleStyles.map((style, index) => {
                const isSelected = style.id === selectedStyleId;
                const savedCount = getStylePromptVersions(aiPromptsByStyle[style.id]).length;
                const catMeta = getPromptStyleCategoryMeta(style.styleCategory);
                const num = String(style.number).padStart(2, '0');
                const isRightCol = index % 2 === 1;
                const hasBottomBorder =
                  index < visibleStyles.length - (visibleStyles.length % 2 === 0 ? 2 : 1);

                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => handleSelectStyle(style.id)}
                    aria-pressed={isSelected}
                    className={`text-left px-4 py-3 transition-colors flex flex-col gap-0.5 cursor-pointer ${
                      isRightCol
                        ? 'md:border-l md:border-slate-200/70 md:dark:border-slate-800/80'
                        : ''
                    } ${
                      hasBottomBorder
                        ? 'md:border-b md:border-slate-200/70 md:dark:border-slate-800/80'
                        : ''
                    } ${
                      isSelected
                        ? 'bg-teal-50/75 dark:bg-teal-950/30'
                        : 'hover:bg-slate-50/90 dark:hover:bg-slate-800/35'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span
                          className={`font-mono text-[11px] font-semibold tabular-nums shrink-0 ${
                            isSelected
                              ? 'text-teal-700 dark:text-teal-400'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {num}
                        </span>
                        <span
                          className={`text-[13px] font-semibold truncate ${
                            isSelected
                              ? 'text-teal-900 dark:text-teal-200'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {style.name}
                        </span>
                      </div>
                      <span className="text-[11px] shrink-0 whitespace-nowrap tabular-nums">
                        {savedCount > 0 ? (
                          <span className="font-medium text-teal-700 dark:text-teal-400">
                            {savedCount > 1 ? `Saved · ${savedCount}` : 'Saved'}
                          </span>
                        ) : (
                          <span className="text-slate-400 dark:text-slate-500">
                            {catMeta.labelEn}
                          </span>
                        )}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate pl-6">
                      {style.descMy}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
