import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ImageOff,
  ImagePlus,
  Info,
  Loader2,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import {
  PROMPT_STYLE_CATEGORIES,
  READY_MADE_PROMPT_STYLES,
  detectProductPromptProfile,
  generateReadyStylePrompt,
  getPromptStyleCategoryMeta,
  getRecommendedPromptStyleIds,
  getValidProductReferenceImages,
  type PromptStyleCategoryId,
  type PromptStyleId,
} from '../lib/promptStyleLibrary';
import {
  getStylePromptsForProduct,
  loadPromptGeneratorUiState,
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
}

type StyleFilterMode = 'all' | 'recommended';

const VALID_STYLE_ID_SET = new Set<string>(READY_MADE_PROMPT_STYLES.map((s) => s.id));

function resolveValidStyleId(candidate?: string | null): PromptStyleId | null {
  if (!candidate || typeof candidate !== 'string') return null;
  return VALID_STYLE_ID_SET.has(candidate) ? (candidate as PromptStyleId) : null;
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

function HintTooltipIcon({ text }: { text: string }) {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex items-center shrink-0 group">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onBlur={() => setOpen(false)}
        aria-label={text}
        title={text}
        className="inline-flex items-center justify-center w-6 h-6 rounded-md text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors focus:outline-none focus:ring-1 focus:ring-teal-500/50"
      >
        <Info className="w-3.5 h-3.5" />
      </button>
      <span
        role="tooltip"
        className={`pointer-events-none absolute right-0 bottom-full mb-1.5 z-20 w-max max-w-[240px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-2.5 py-1.5 text-[11px] leading-snug shadow-md transition-opacity ${
          open ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
        }`}
      >
        {text}
      </span>
    </span>
  );
}

export function PromptGeneratorSection({
  product,
  copiedKey,
  onCopyText,
  savedStylePrompts,
  onSaveStylePrompt,
}: PromptGeneratorSectionProps) {
  const productImages = useMemo(() => getValidProductReferenceImages(product), [product]);
  const productProfile = useMemo(() => detectProductPromptProfile(product), [product]);
  const recommendedStyleIds = useMemo(
    () => getRecommendedPromptStyleIds(product),
    [product],
  );
  const recommendedSet = useMemo(
    () => new Set<PromptStyleId>(recommendedStyleIds),
    [recommendedStyleIds],
  );

  const [selectedProductImageIdx, setSelectedProductImageIdx] = useState<number>(
    () => loadPromptGeneratorUiState(product.id)?.selectedProductImageIdx ?? 0,
  );
  const [brokenUrls, setBrokenUrls] = useState<Set<string>>(() => new Set());
  const [uploadedImage, setUploadedImage] = useState<{ url: string; name: string } | null>(null);
  const [isImageCleared, setIsImageCleared] = useState(false);
  const [selectedStyleId, setSelectedStyleId] = useState<PromptStyleId>(() => {
    const savedUi = loadPromptGeneratorUiState(product.id);
    return (
      resolveValidStyleId(savedUi?.selectedStyleId) ??
      pickLatestSavedStyleId({
        ...getStylePromptsForProduct(product.id),
        ...(savedStylePrompts ?? {}),
      }) ??
      recommendedStyleIds[0] ??
      'cinematic_luxury_reveal'
    );
  });
  const [filterMode, setFilterMode] = useState<StyleFilterMode>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | PromptStyleCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  // AI Custom Prompt state (hydrated from persistent storage + App synced cache per product.id)
  const [aiPromptsByStyle, setAiPromptsByStyle] = useState<
    Partial<Record<PromptStyleId, SavedStylePromptEntry>>
  >(() => ({
    ...(getStylePromptsForProduct(product.id) as Partial<
      Record<PromptStyleId, SavedStylePromptEntry>
    >),
    ...((savedStylePrompts ?? {}) as Partial<Record<PromptStyleId, SavedStylePromptEntry>>),
  }));
  const [customNote, setCustomNote] = useState(
    () => loadPromptGeneratorUiState(product.id)?.customNote ?? '',
  );
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const aiRequestSeqRef = useRef(0);
  const lastProductIdRef = useRef(product.id);

  // Load persisted prompts & UI selections when switching products in Product Studio
  useEffect(() => {
    if (lastProductIdRef.current === product.id) return;
    lastProductIdRef.current = product.id;
    aiRequestSeqRef.current += 1;
    const savedUi = loadPromptGeneratorUiState(product.id);
    setSelectedProductImageIdx(savedUi?.selectedProductImageIdx ?? 0);
    setBrokenUrls(new Set());
    setUploadedImage(null);
    setIsImageCleared(false);
    setUploadNotice(null);
    setAiPromptsByStyle({
      ...(getStylePromptsForProduct(product.id) as Partial<
        Record<PromptStyleId, SavedStylePromptEntry>
      >),
      ...((savedStylePrompts ?? {}) as Partial<Record<PromptStyleId, SavedStylePromptEntry>>),
    });
    setCustomNote(savedUi?.customNote ?? '');
    setIsGeneratingAi(false);
    setAiError(null);
    setSelectedStyleId(
      resolveValidStyleId(savedUi?.selectedStyleId) ??
        pickLatestSavedStyleId({
          ...getStylePromptsForProduct(product.id),
          ...(savedStylePrompts ?? {}),
        }) ??
        recommendedStyleIds[0] ??
        'cinematic_luxury_reveal',
    );
  }, [product.id, recommendedStyleIds, savedStylePrompts]);

  // Merge asynchronously hydrated prompts (IndexedDB / server disk cache) when they arrive
  useEffect(() => {
    if (!savedStylePrompts || Object.keys(savedStylePrompts).length === 0) return;
    setAiPromptsByStyle((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const [styleKey, entry] of Object.entries(savedStylePrompts)) {
        const validId = resolveValidStyleId(styleKey);
        if (!validId || !entry) continue;
        const existing = next[validId];
        const existingMs = existing ? Date.parse(existing.generatedAt) || 0 : 0;
        const incomingMs = Date.parse(entry.generatedAt) || 0;
        if (!existing || incomingMs > existingMs) {
          next[validId] = entry;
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
  const readyPromptText = hasReferenceImage ? readyResult.prompt : null;

  const basePoolStyles = useMemo(() => {
    if (filterMode === 'recommended') {
      return recommendedStyleIds
        .map((id) => READY_MADE_PROMPT_STYLES.find((item) => item.id === id))
        .filter((item): item is (typeof READY_MADE_PROMPT_STYLES)[number] => Boolean(item));
    }
    return READY_MADE_PROMPT_STYLES;
  }, [filterMode, recommendedStyleIds]);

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

  const handleSelectStyle = (styleId: PromptStyleId) => {
    setSelectedStyleId(styleId);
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
        prompt: payload.prompt!,
        fitNoteMy: payload.fitNoteMy || readyResult.fitNoteMy,
        angleLabel: payload.angleLabel || 'AI Tailored',
        generatedAt: payload.generatedAt || new Date().toISOString(),
        ...(customNote.trim() ? { customNote: customNote.trim() } : {}),
      };

      saveStylePromptForProduct(product.id, targetStyleId, savedEntry);
      onSaveStylePrompt?.(targetStyleId, savedEntry);

      setAiPromptsByStyle((prev) => ({
        ...prev,
        [targetStyleId]: savedEntry,
      }));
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

  const readyCopyKey = `prompt-gen-${readyResult.style.id}-ready`;
  const aiCopyKey = `prompt-gen-${readyResult.style.id}-ai`;
  const isReadyCopied = copiedKey === readyCopyKey;
  const isAiCopied = copiedKey === aiCopyKey;
  const formattedNumber = String(readyResult.style.number).padStart(2, '0');

  return (
    <section aria-label="Prompt generator" className="mt-3.5 space-y-3.5">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload reference product image"
      />

      {/* 1. Reference Product Image Gate + Output Workspace (Single Elevation) */}
      <div
        ref={outputRef}
        className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden"
      >
        {/* Reference Product Image Strip */}
        <div className="px-4 py-3.5 border-b border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {activeReferenceImageUrl ? (
              <div className="w-14 h-14 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 shrink-0">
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
              </div>
            ) : (
              <button
                type="button"
                onClick={handleOpenUpload}
                className="w-14 h-14 rounded-lg border border-dashed border-amber-400/90 dark:border-amber-500/60 bg-amber-50/70 dark:bg-amber-950/20 flex flex-col items-center justify-center text-amber-700 dark:text-amber-300 hover:bg-amber-100/70 dark:hover:bg-amber-950/40 transition-colors shrink-0"
                title="Upload reference product image"
              >
                <ImagePlus className="w-4 h-4" />
              </button>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  Reference Product Image
                </span>
                <span className="text-slate-300 dark:text-slate-700">·</span>
                <span
                  className={
                    hasReferenceImage
                      ? 'font-medium text-emerald-700 dark:text-emerald-400'
                      : 'font-medium text-amber-700 dark:text-amber-400'
                  }
                >
                  {hasReferenceImage
                    ? uploadedImage
                      ? `Uploaded (${uploadedImage.name})`
                      : 'Ready from product'
                    : 'Required to generate'}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Product ပုံထည့်ထားမှ Prompt ထုတ်ပေးမည် · မူရင်း Product ဒီဇိုင်း၊ Logo နှင့် အရောင်ကို မပြောင်းလဲစေပါ။
              </p>
              {uploadNotice && (
                <p className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400">
                  {uploadNotice}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {workingProductImages.length > 1 && (
              <div className="flex items-center gap-1 mr-1">
                {workingProductImages.slice(0, 5).map((url, idx) => {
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
                      className={`w-8 h-8 rounded-md overflow-hidden border transition-all ${
                        isActive
                          ? 'border-teal-600 dark:border-teal-400 ring-1 ring-teal-500/40'
                          : 'border-slate-200 dark:border-slate-700 opacity-70 hover:opacity-100'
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
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors whitespace-nowrap"
              >
                Use product image
              </button>
            )}

            <button
              type="button"
              onClick={handleOpenUpload}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors whitespace-nowrap"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              {hasReferenceImage ? 'Change image' : 'Upload image'}
            </button>

            {hasReferenceImage && (
              <button
                type="button"
                onClick={handleClearReferenceImage}
                title="Remove reference image"
                aria-label="Remove reference image"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Generated One-Line Prompt Output Area */}
        <div className="p-4 sm:p-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-mono text-xs font-semibold tabular-nums text-teal-600 dark:text-teal-400">
                {formattedNumber}
              </span>
              <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
                {readyResult.style.name}
              </h2>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {activeStyleCategoryMeta.labelEn}
              </span>
              {readyResult.isRecommendedForProduct && (
                <>
                  <span className="text-slate-300 dark:text-slate-700">·</span>
                  <span className="text-xs font-medium text-teal-700 dark:text-teal-400">
                    Best match for this product
                  </span>
                </>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              {readyResult.style.descMy}
            </p>
          </div>

          {readyPromptText ? (
            <div className="mt-3.5 space-y-3.5">
              {/* Ready-Made Prompt Box (Dedicated — never mixed with AI Custom) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Ready-Made Prompt
                  </span>
                  <HintTooltipIcon text="One-line prompt · Attach reference product image" />
                </div>

                <div className="relative rounded-lg bg-slate-50 dark:bg-[#0D131A] border border-slate-200/90 dark:border-slate-800 px-3.5 py-3 pr-11">
                  <p
                    data-testid="generated-one-line-prompt"
                    className="text-[13.5px] leading-relaxed text-slate-900 dark:text-slate-100 select-all"
                  >
                    {readyPromptText}
                  </p>
                  <button
                    type="button"
                    data-testid="copy-ready-made-prompt-btn"
                    onClick={() => onCopyText(readyCopyKey, readyPromptText)}
                    aria-label={isReadyCopied ? 'Copied Ready-Made Prompt' : 'Copy Ready-Made Prompt'}
                    title={isReadyCopied ? 'Copied' : 'Copy Ready-Made Prompt'}
                    className={`absolute top-2.5 right-2.5 inline-flex items-center justify-center w-7 h-7 rounded-md transition-colors ${
                      isReadyCopied
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-500 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                    }`}
                  >
                    {isReadyCopied ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {readyResult.fitNoteMy}
                </p>
              </div>

              {/* Dedicated AI Custom Prompt section (AI output sits separately above the input) */}
              <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800/80 space-y-2.5">
                {aiEntryForActiveStyle && (
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                        AI Custom Prompt · {aiEntryForActiveStyle.angleLabel}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        AI tailored for {productProfile.labelMy}
                      </span>
                    </div>

                    <div className="relative rounded-lg bg-teal-50/45 dark:bg-teal-950/20 border border-teal-200/80 dark:border-teal-800/60 px-3.5 py-3 pr-11">
                      <p
                        data-testid="generated-ai-custom-prompt"
                        className="text-[13.5px] leading-relaxed text-slate-900 dark:text-slate-100 select-all"
                      >
                        {aiEntryForActiveStyle.prompt}
                      </p>
                      <button
                        type="button"
                        data-testid="copy-ai-custom-prompt-btn"
                        onClick={() => onCopyText(aiCopyKey, aiEntryForActiveStyle.prompt)}
                        aria-label={isAiCopied ? 'Copied AI Custom Prompt' : 'Copy AI Custom Prompt'}
                        title={isAiCopied ? 'Copied' : 'Copy AI Custom Prompt'}
                        className={`absolute top-2.5 right-2.5 inline-flex items-center justify-center w-7 h-7 rounded-md transition-colors ${
                          isAiCopied
                            ? 'bg-emerald-600 text-white'
                            : 'text-teal-700/80 dark:text-teal-300/80 hover:text-teal-800 dark:hover:text-teal-200 hover:bg-teal-100/80 dark:hover:bg-teal-900/50'
                        }`}
                      >
                        {isAiCopied ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {aiEntryForActiveStyle.fitNoteMy}
                    </p>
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

                {/* Optional direction input + full-width AI Custom Generate button */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleGenerateAiCustomPrompt();
                  }}
                  className="space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={customNote}
                      onChange={(e) => setCustomNote(e.target.value)}
                      maxLength={240}
                      disabled={isGeneratingAi}
                      placeholder="AI အတွက် ထပ်ဖြည့်လိုသော Mood/အသေးစိတ် (Optional — ဥပမာ sunset glow, marble surface, calm pace)"
                      aria-label="Optional custom direction for AI prompt generation"
                      className="flex-1 min-w-0 px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-[#0D131A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400"
                    />
                    <HintTooltipIcon text="Style + Product အမျိုးအစားအလိုက် AI မှ သီးသန့်ရေးပေးမည်" />
                  </div>

                  <button
                    type="submit"
                    data-testid="ai-custom-generate-btn"
                    disabled={isGeneratingAi}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap"
                  >
                    {isGeneratingAi ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-600 dark:text-teal-400" />
                        AI Generating...
                      </>
                    ) : aiEntryForActiveStyle ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                        AI Regenerate
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                        AI Custom Generate
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div
              data-testid="reference-image-required-gate"
              className="mt-3.5 rounded-lg border border-dashed border-amber-300 dark:border-amber-700/70 bg-amber-50/50 dark:bg-amber-950/15 px-4 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-2.5">
                <ImageOff className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Reference Product Image ထည့်မှသာ Prompt ထုတ်ပေးနိုင်ပါမည်
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                    ပုံထည့်ပြီးတာနဲ့ Ready-made Style သို့မဟုတ် AI Custom Generate ဖြင့် Product မူရင်းပုံစံမပျက် One-line Prompt ကိုချက်ချင်းထုတ်ပေးပါမည်။
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {workingProductImages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleRestoreProductImage}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    Use product photo
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleOpenUpload}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 transition-colors whitespace-nowrap"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  Upload Product Image
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2. Ready-Made Styles Selector (100 Categorized Styles) */}
      <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <div>
                <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Ready-Made Prompt Styles
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Detected product type: {productProfile.labelMy} ({productProfile.labelEn})
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="tablist"
                aria-label="Filter prompt styles"
                className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-[#0D131A] border border-slate-200/80 dark:border-slate-800"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterMode === 'all'}
                  onClick={() => setFilterMode('all')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
                    filterMode === 'all'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  All {READY_MADE_PROMPT_STYLES.length} Styles
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterMode === 'recommended'}
                  onClick={() => {
                    setFilterMode('recommended');
                    setSelectedCategory('all');
                  }}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
                    filterMode === 'recommended'
                      ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  Best for This Product ({recommendedStyleIds.length})
                </button>
              </div>

              <div className="relative flex-1 sm:flex-initial sm:w-48 min-w-[160px]">
                <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search styles..."
                  aria-label="Search ready-made prompt styles"
                  className="w-full pl-8 pr-7 py-1.5 rounded-lg text-xs bg-slate-50 dark:bg-[#0D131A] border border-slate-200/90 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Style Category Filter Bar (8 Categories) */}
          <div
            role="tablist"
            aria-label="Prompt style categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 -mx-1 px-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums border ${
                selectedCategory === 'all'
                  ? 'border-teal-600/80 dark:border-teal-400/70 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200'
                  : 'border-slate-200/90 dark:border-slate-800 bg-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              All Categories ({basePoolStyles.length})
            </button>

            {PROMPT_STYLE_CATEGORIES.map((category) => {
              const count = categoryCounts[category.id];
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category.id)}
                  title={category.labelMy}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums border ${
                    isActive
                      ? 'border-teal-600/80 dark:border-teal-400/70 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200'
                      : 'border-slate-200/90 dark:border-slate-800 bg-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  {category.labelEn} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {visibleStyles.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
              ရွေးထားသော Category သို့မဟုတ် ရှာဖွေမှုနှင့် ကိုက်ညီသော Style မတွေ့ပါ။
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setFilterMode('all');
                setSearchQuery('');
              }}
              className="mt-2.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-slate-200/70 dark:divide-slate-800/80">
            {visibleStyles.map((style, index) => {
              const isSelected = style.id === selectedStyleId;
              const isRecommended = recommendedSet.has(style.id);
              const hasAiSaved = Boolean(aiPromptsByStyle[style.id]);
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
                  className={`text-left px-4 py-3.5 transition-colors flex flex-col gap-1 ${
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
                    <span className="text-[11px] shrink-0 whitespace-nowrap">
                      {hasAiSaved || isRecommended ? (
                        <span className="font-medium text-teal-700 dark:text-teal-400">
                          {hasAiSaved && isRecommended
                            ? 'AI ready · Best match'
                            : hasAiSaved
                              ? 'AI ready'
                              : 'Best match'}
                        </span>
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500">
                          {catMeta.labelEn}
                        </span>
                      )}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-6">
                    {style.descMy}
                  </p>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pl-6">
                    <span className="font-medium text-slate-600 dark:text-slate-300">
                      Best for:
                    </span>{' '}
                    {style.bestForLabelMy}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
