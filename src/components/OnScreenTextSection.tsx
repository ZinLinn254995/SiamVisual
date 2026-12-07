import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Loader2,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  Type as TypeIcon,
  X,
} from 'lucide-react';
import {
  ON_SCREEN_TEXT_LINE_COUNTS,
  isValidOnScreenTextAnimationMode,
  isValidOnScreenTextLineCountId,
  isValidOnScreenTextStyleId,
  type OnScreenTextAnimationMode,
  type OnScreenTextLineCountId,
  type OnScreenTextStyleId,
} from '../lib/onScreenTextStyleLibrary';
import {
  deleteOnScreenTextVersionForProduct,
  getOnScreenTextVersions,
  getOnScreenTextsForProduct,
  loadOnScreenTextUiState,
  saveOnScreenTextForProduct,
  saveOnScreenTextUiState,
} from '../lib/storage';
import type {
  ProductItem,
  ProductOnScreenTextsMap,
  SavedOnScreenTextEntry,
  SavedOnScreenTextVersion,
} from '../types';

export interface OnScreenTextSectionProps {
  product: ProductItem;
  copiedKey: string | null;
  onCopyText: (key: string, text: string) => void;
  onTextSaved?: () => void;
}

interface UnifiedOnScreenTextItem {
  ownerStyleId: string;
  version: SavedOnScreenTextVersion;
}

function formatShortTime(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function parseIsoMs(iso?: string): number {
  if (!iso) return 0;
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? 0 : ms;
}

function flattenSavedOnScreenTexts(map: ProductOnScreenTextsMap): UnifiedOnScreenTextItem[] {
  const items: UnifiedOnScreenTextItem[] = [];
  const seenIds = new Set<string>();
  for (const [styleKey, entry] of Object.entries(map)) {
    if (!entry) continue;
    for (const ver of getOnScreenTextVersions(entry)) {
      if (seenIds.has(ver.id)) continue;
      seenIds.add(ver.id);
      items.push({ ownerStyleId: styleKey, version: ver });
    }
  }
  items.sort((a, b) => parseIsoMs(b.version.generatedAt) - parseIsoMs(a.version.generatedAt));
  return items;
}

export function OnScreenTextSection({
  product,
  copiedKey,
  onCopyText,
  onTextSaved,
}: OnScreenTextSectionProps) {
  const [savedByStyle, setSavedByStyle] = useState<ProductOnScreenTextsMap>(() =>
    getOnScreenTextsForProduct(product.id),
  );

  const [lineCount, setLineCount] = useState<OnScreenTextLineCountId>(() => {
    const ui = loadOnScreenTextUiState(product.id);
    return ui?.lineCount && isValidOnScreenTextLineCountId(ui.lineCount)
      ? ui.lineCount
      : 'lines_5';
  });

  const [animationMode, setAnimationMode] = useState<OnScreenTextAnimationMode>(() => {
    const ui = loadOnScreenTextUiState(product.id);
    return ui?.animationMode && isValidOnScreenTextAnimationMode(ui.animationMode)
      ? ui.animationMode
      : 'stack_down';
  });

  const [referenceText, setReferenceText] = useState<string>(
    () => loadOnScreenTextUiState(product.id)?.customNote ?? '',
  );

  const [selectedVersionId, setSelectedVersionId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Live Typing Animation Preview state
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  const [previewLineIdx, setPreviewLineIdx] = useState(0);
  const [previewCharCount, setPreviewCharCount] = useState(0);

  const requestSeqRef = useRef(0);
  const lastProductIdRef = useRef(product.id);
  const syncedProductIdRef = useRef(product.id);

  // Reload per-product state when switching products
  useEffect(() => {
    if (lastProductIdRef.current === product.id) return;
    lastProductIdRef.current = product.id;
    syncedProductIdRef.current = '';
    requestSeqRef.current += 1;

    const stored = getOnScreenTextsForProduct(product.id);
    const ui = loadOnScreenTextUiState(product.id);
    setSavedByStyle(stored);
    setSelectedVersionId(null);
    setLineCount(
      ui?.lineCount && isValidOnScreenTextLineCountId(ui.lineCount) ? ui.lineCount : 'lines_5',
    );
    setAnimationMode(
      ui?.animationMode && isValidOnScreenTextAnimationMode(ui.animationMode)
        ? ui.animationMode
        : 'stack_down',
    );
    setReferenceText(ui?.customNote ?? '');
    setIsGenerating(false);
    setErrorMsg(null);
    setIsPreviewPlaying(false);
  }, [product.id]);

  // Persist UI preferences per product
  useEffect(() => {
    if (syncedProductIdRef.current !== product.id) {
      syncedProductIdRef.current = product.id;
      return;
    }
    saveOnScreenTextUiState(product.id, {
      lineCount,
      animationMode,
      customNote: referenceText,
    });
  }, [product.id, lineCount, animationMode, referenceText]);

  const allSavedItems = useMemo(() => flattenSavedOnScreenTexts(savedByStyle), [savedByStyle]);
  const latestVersionId = allSavedItems[0]?.version.id ?? null;

  useEffect(() => {
    setSelectedVersionId(null);
    setIsPreviewPlaying(false);
  }, [latestVersionId]);

  const activeItem =
    (selectedVersionId ? allSavedItems.find((item) => item.version.id === selectedVersionId) : null) ??
    allSavedItems[0] ??
    null;
  const activeVersion = activeItem?.version ?? null;

  // Typing animation playback engine
  useEffect(() => {
    if (!isPreviewPlaying || !activeVersion || activeVersion.lines.length === 0) return;

    const currentLine = activeVersion.lines[previewLineIdx];
    if (!currentLine) {
      setIsPreviewPlaying(false);
      return;
    }

    const chars = Array.from(currentLine.textMy);
    if (previewCharCount < chars.length) {
      const charDelay = Math.max(22, Math.min(48, Math.round(950 / Math.max(1, chars.length))));
      const timer = window.setTimeout(() => {
        setPreviewCharCount((c) => c + 1);
      }, charDelay);
      return () => window.clearTimeout(timer);
    }

    // Hold ~950ms after finishing a line so viewer reads it naturally (total ~1.7-1.9s/line)
    const holdTimer = window.setTimeout(() => {
      if (previewLineIdx + 1 < activeVersion.lines.length) {
        setPreviewLineIdx((idx) => idx + 1);
        setPreviewCharCount(0);
      } else {
        setIsPreviewPlaying(false);
      }
    }, 950);

    return () => window.clearTimeout(holdTimer);
  }, [isPreviewPlaying, activeVersion, previewLineIdx, previewCharCount]);

  const startPreview = () => {
    if (!activeVersion || activeVersion.lines.length === 0) return;
    setPreviewLineIdx(0);
    setPreviewCharCount(0);
    setIsPreviewPlaying(true);
  };

  const stopPreview = () => {
    setIsPreviewPlaying(false);
  };

  const handleGenerate = async () => {
    if (isGenerating) return;
    const seq = ++requestSeqRef.current;
    const targetProductId = product.id;

    setIsGenerating(true);
    setErrorMsg(null);
    setIsPreviewPlaying(false);

    const recentStyleIds: OnScreenTextStyleId[] = Array.from(
      new Set(
        allSavedItems
          .map((item) => item.version.styleId)
          .filter((id): id is OnScreenTextStyleId => isValidOnScreenTextStyleId(id)),
      ),
    ).slice(0, 6);

    try {
      const response = await fetch('/api/products/on-screen-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product,
          styleId: 'auto',
          lineCount,
          animationMode,
          customNote: referenceText.trim() || undefined,
          previousLines: activeVersion?.lines.map((l) => l.textMy) || undefined,
          previousStyleIds: recentStyleIds.length > 0 ? recentStyleIds : undefined,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as Partial<SavedOnScreenTextEntry> & {
        error?: string;
      };

      if (seq !== requestSeqRef.current || lastProductIdRef.current !== targetProductId) {
        return;
      }

      if (!response.ok || !Array.isArray(payload.lines) || payload.lines.length === 0) {
        setErrorMsg(
          payload.error ||
            'On-Screen Text ထုတ်ရာတွင် အဆင်မပြေဖြစ်နေပါသည်။ ထပ်မံကြိုးစားကြည့်ပါ။',
        );
        return;
      }

      const resolvedStyleId =
        payload.styleId && isValidOnScreenTextStyleId(payload.styleId)
          ? payload.styleId
          : 'ost_midday_reset';

      const savedEntry: SavedOnScreenTextEntry = {
        id: `ost_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        styleId: resolvedStyleId,
        styleName: payload.styleName || 'AI Auto-Picked',
        lineCount: payload.lineCount || lineCount,
        animationMode: payload.animationMode || animationMode,
        vibeTitleMy: payload.vibeTitleMy || payload.styleName || 'Stealth UGC Sequence',
        lines: payload.lines,
        typingTipMy: payload.typingTipMy || '',
        estimatedSeconds:
          typeof payload.estimatedSeconds === 'number'
            ? payload.estimatedSeconds
            : Math.round(payload.lines.length * 1.8),
        generatedAt: payload.generatedAt || new Date().toISOString(),
        ...(referenceText.trim() ? { customNote: referenceText.trim() } : {}),
      };

      const nextMap = saveOnScreenTextForProduct(targetProductId, resolvedStyleId, savedEntry);
      setSavedByStyle(nextMap);
      setSelectedVersionId(null);
      onTextSaved?.();
    } catch {
      if (seq === requestSeqRef.current) {
        setErrorMsg('Server နှင့် ချိတ်ဆက်မရပါ။ အင်တာနက်စစ်ပြီး ထပ်မံကြိုးစားကြည့်ပါ။');
      }
    } finally {
      if (seq === requestSeqRef.current) {
        setIsGenerating(false);
      }
    }
  };

  const handleDeleteVersion = (ownerStyleId: string, versionId: string) => {
    const nextMap = deleteOnScreenTextVersionForProduct(product.id, ownerStyleId, versionId);
    setSavedByStyle(nextMap);
    if (selectedVersionId === versionId) {
      setSelectedVersionId(null);
    }
    onTextSaved?.();
  };

  const copyAllKey = `ost-all-${product.id}-${activeVersion?.id ?? 'latest'}`;
  const isAllCopied = copiedKey === copyAllKey;
  const allLinesCopyText = activeVersion
    ? activeVersion.lines.map((l) => l.textMy).join('\n')
    : '';

  return (
    <section
      aria-label="AI Auto-Style On-Screen Text Sequence Generator"
      data-testid="on-screen-text-section"
      className="mt-4"
    >
      <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden">
        {/* Compact Header + Line Count & Typing Mode Controls */}
        <div className="px-4 py-3.5 border-b border-slate-200/80 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h2 className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-white">
                On-Screen Text
              </h2>
              <span className="text-xs text-teal-700 dark:text-teal-400 font-medium">
                · AI Auto-Pick Vibe
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              AI က ကုန်ပစ္စည်းနဲ့ အသင့်တော်ဆုံး နေ့စဉ်ဇာတ်ကြောင်းကို အလိုအလျောက်ရွေးပြီး Typing Animation စာသားအဆက် ရေးပေးမယ်
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Line Count Toggle */}
            <div
              role="radiogroup"
              aria-label="Number of On-Screen Text lines"
              className="inline-flex items-center rounded-lg border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-[#0D131A] p-0.5"
            >
              {ON_SCREEN_TEXT_LINE_COUNTS.map((item) => {
                const isSelected = lineCount === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setLineCount(item.id)}
                    disabled={isGenerating}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-white dark:bg-[#19232F] text-teal-800 dark:text-teal-200 shadow-xs border border-slate-200/80 dark:border-slate-700/80'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    {item.labelEn}
                  </button>
                );
              })}
            </div>

            {/* Typing Display Mode Toggle */}
            <div
              role="radiogroup"
              aria-label="Typing animation display mode"
              className="inline-flex items-center rounded-lg border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-[#0D131A] p-0.5"
            >
              <button
                type="button"
                role="radio"
                aria-checked={animationMode === 'stack_down'}
                onClick={() => setAnimationMode('stack_down')}
                disabled={isGenerating}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  animationMode === 'stack_down'
                    ? 'bg-white dark:bg-[#19232F] text-teal-800 dark:text-teal-200 shadow-xs border border-slate-200/80 dark:border-slate-700/80'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent'
                }`}
              >
                Stack Down
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={animationMode === 'replace_in_place'}
                onClick={() => setAnimationMode('replace_in_place')}
                disabled={isGenerating}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  animationMode === 'replace_in_place'
                    ? 'bg-white dark:bg-[#19232F] text-teal-800 dark:text-teal-200 shadow-xs border border-slate-200/80 dark:border-slate-700/80'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent'
                }`}
              >
                Replace
              </button>
            </div>
          </div>
        </div>

        {/* Workspace Body */}
        <div className="p-4 sm:p-5 space-y-4">
          {/* Reference Text Box + Generate Action */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleGenerate();
            }}
            className="space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={`ost-ref-${product.id}`}
                className="text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                Reference Text / Footage Note{' '}
                <span className="font-normal text-slate-400 dark:text-slate-500">(Optional)</span>
              </label>
              {referenceText.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => setReferenceText('')}
                  disabled={isGenerating}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            <textarea
              id={`ost-ref-${product.id}`}
              data-testid="on-screen-text-reference-input"
              rows={3}
              value={referenceText}
              onChange={(e) => setReferenceText(e.target.value)}
              maxLength={1200}
              disabled={isGenerating}
              placeholder="Reference စာသားနမူနာ (သို့) ကိုယ်ရိုက်ထားတဲ့ Video မြင်ကွင်း / Vibe ကို ထည့်နိုင်ပါတယ် (ဥပမာ — ည ၈:၃၀ ရေချိုးပြီး အနားယူချိန်၊ အိတ်ထဲကထုတ်ပြီး သုံးပြတာ) — ဘာမှမထည့်ဘဲ Generate နှိပ်ရင်လည်း AI က အသင့်တော်ဆုံး Vibe ကို ကိုယ်တိုင်ရွေးရေးပေးမယ်"
              className="w-full px-3 py-2.5 rounded-lg text-xs leading-relaxed bg-slate-50 dark:bg-[#0D131A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400 resize-y"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                1.5–2.0s / line · Natural Spoken Myanmar · Zero Hard-Sell
              </span>

              <button
                type="submit"
                data-testid="generate-on-screen-text-btn"
                disabled={isGenerating}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : activeVersion ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Generate New Variation</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate On-Screen Text</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-rose-200 dark:border-rose-900/70 bg-rose-50/70 dark:bg-rose-950/25 px-3 py-2 text-xs text-rose-700 dark:text-rose-300"
            >
              <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Generated Sequence Output */}
          {activeVersion && activeItem ? (
            <div className="pt-3.5 border-t border-slate-200/80 dark:border-slate-800 space-y-3.5">
              {/* Header Bar: AI Picked Vibe + Unified Version Switcher + Preview & Copy All */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span className="text-xs font-semibold text-slate-900 dark:text-white">
                    {activeVersion.vibeTitleMy || activeVersion.styleName}
                  </span>
                  {activeVersion.styleName && (
                    <span className="text-[11px] font-medium text-teal-700 dark:text-teal-400">
                      · {activeVersion.styleName}
                    </span>
                  )}
                  <span className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
                    · {activeVersion.lines.length} lines · ~{activeVersion.estimatedSeconds}s
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    data-testid="preview-typing-animation-btn"
                    onClick={isPreviewPlaying ? stopPreview : startPreview}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      isPreviewPlaying
                        ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950'
                        : 'text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700/80'
                    }`}
                  >
                    {isPreviewPlaying ? (
                      <>
                        <Square className="w-3 h-3 fill-current" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 fill-current" />
                        <span>Preview Typing</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    data-testid="copy-all-on-screen-text-btn"
                    onClick={() => onCopyText(copyAllKey, allLinesCopyText)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      isAllCopied
                        ? 'bg-emerald-600 text-white'
                        : 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/50 border border-teal-200/80 dark:border-teal-800/60 hover:bg-teal-100/70 dark:hover:bg-teal-900/50'
                    }`}
                  >
                    {isAllCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied All</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy All Lines</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Unified Saved Versions Bar */}
              {allSavedItems.length > 0 && (
                <div
                  data-testid="on-screen-text-versions-bar"
                  className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
                >
                  <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap shrink-0 mr-0.5">
                    Saved ({allSavedItems.length})
                  </span>
                  {allSavedItems.map((item, idx) => {
                    const isSelectedVer = activeVersion.id === item.version.id;
                    const num = String(idx + 1).padStart(2, '0');
                    const timeStr = formatShortTime(item.version.generatedAt);
                    return (
                      <div
                        key={item.version.id}
                        className={`h-6 pl-2 pr-1 rounded-md text-[11px] font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                          isSelectedVer
                            ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
                            : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedVersionId(item.version.id);
                            setIsPreviewPlaying(false);
                          }}
                          className="inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span className="font-mono tabular-nums">#{num}</span>
                          {item.version.styleName && (
                            <span className="max-w-[115px] truncate">{item.version.styleName}</span>
                          )}
                          {timeStr && (
                            <span className="font-mono tabular-nums opacity-70">{timeStr}</span>
                          )}
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete saved on-screen text version ${num}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteVersion(item.ownerStyleId, item.version.id);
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

              {/* Live Typing Animation Preview Stage */}
              {isPreviewPlaying && (
                <div
                  data-testid="typing-animation-preview-stage"
                  className="rounded-xl bg-[#0B1117] border border-slate-800 px-5 py-6 min-h-[140px] flex flex-col justify-center relative overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-2 mb-3 text-[10.5px] font-mono text-slate-400">
                    <span>
                      LIVE TYPING PREVIEW ·{' '}
                      {activeVersion.animationMode === 'stack_down' ? 'STACK DOWN' : 'REPLACE'}
                    </span>
                    <button
                      type="button"
                      onClick={startPreview}
                      className="inline-flex items-center gap-1 text-teal-400 hover:text-teal-300 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Replay</span>
                    </button>
                  </div>

                  {activeVersion.animationMode === 'stack_down' ? (
                    <div className="space-y-2">
                      {activeVersion.lines.slice(0, previewLineIdx + 1).map((line, idx) => {
                        const isCurrent = idx === previewLineIdx;
                        const chars = Array.from(line.textMy);
                        const displayed = isCurrent
                          ? chars.slice(0, previewCharCount).join('')
                          : line.textMy;
                        return (
                          <p
                            key={line.lineNumber}
                            className={`text-sm sm:text-[15px] leading-relaxed transition-opacity ${
                              isCurrent ? 'text-white font-medium' : 'text-slate-300/85'
                            }`}
                          >
                            {displayed}
                            {isCurrent && (
                              <span
                                aria-hidden="true"
                                className="inline-block w-0.5 h-4 ml-0.5 align-middle bg-teal-400 animate-pulse"
                              />
                            )}
                          </p>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="py-3 text-center">
                      <p className="text-base sm:text-[17px] leading-relaxed text-white font-medium">
                        {Array.from(activeVersion.lines[previewLineIdx]?.textMy ?? '')
                          .slice(0, previewCharCount)
                          .join('')}
                        <span
                          aria-hidden="true"
                          className="inline-block w-0.5 h-4 ml-0.5 align-middle bg-teal-400 animate-pulse"
                        />
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Line-by-Line Clean Sequence Cards */}
              <div
                data-testid="generated-on-screen-text-lines"
                className="rounded-lg border border-slate-200/90 dark:border-slate-800 divide-y divide-slate-200/80 dark:divide-slate-800/80 overflow-hidden bg-slate-50/50 dark:bg-[#0D131A]"
              >
                {activeVersion.lines.map((line) => {
                  const lineCopyKey = `ost-line-${product.id}-${activeVersion.id}-${line.lineNumber}`;
                  const isLineCopied = copiedKey === lineCopyKey;
                  return (
                    <div
                      key={line.lineNumber}
                      className="px-3.5 py-3 flex items-start justify-between gap-3 hover:bg-white/70 dark:hover:bg-[#131B24]/70 transition-colors"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px]">
                          <span className="font-mono font-semibold tabular-nums text-teal-700 dark:text-teal-400">
                            Line {line.lineNumber}
                          </span>
                          <span className="font-mono tabular-nums text-slate-400 dark:text-slate-500">
                            {line.timeRange}
                          </span>
                          {line.sceneCueMy && (
                            <>
                              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                                ·
                              </span>
                              <span className="text-slate-500 dark:text-slate-400 truncate">
                                {line.sceneCueMy}
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-[14.5px] leading-relaxed text-slate-900 dark:text-slate-100 select-all">
                          {line.textMy}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onCopyText(lineCopyKey, line.textMy)}
                        aria-label={`Copy Line ${line.lineNumber}`}
                        title={`Copy Line ${line.lineNumber}`}
                        className={`mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-md shrink-0 transition-colors cursor-pointer ${
                          isLineCopied
                            ? 'bg-emerald-600 text-white'
                            : 'text-slate-400 dark:text-slate-500 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                        }`}
                      >
                        {isLineCopied ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Typing Animation Tip Bar */}
              {activeVersion.typingTipMy && (
                <div className="rounded-lg border border-teal-200/70 dark:border-teal-800/50 bg-teal-50/40 dark:bg-teal-950/15 px-3.5 py-2.5 flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <TypeIcon className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 mt-0.5 shrink-0" />
                  <p className="leading-relaxed">
                    <span className="font-semibold text-teal-800 dark:text-teal-300 mr-1">
                      Typing Tip:
                    </span>
                    {activeVersion.typingTipMy}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div
              data-testid="on-screen-text-empty-preview"
              className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
            >
              <TypeIcon className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
              <span>
                Generate နှိပ်လိုက်တာနဲ့ AI က ကုန်ပစ္စည်းနဲ့ အလိုက်ဖက်ဆုံး နေ့စဉ် Vibe ကို ရွေးပြီး Typing Animation စာသားအဆက် ထုတ်ပေးပါမယ်။
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
