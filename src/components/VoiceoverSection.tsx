import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Loader2,
  Mic,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import {
  VOICEOVER_DURATIONS,
  VOICEOVER_SCRIPT_STYLES,
  VOICEOVER_STYLE_CATEGORIES,
  getTtsVoiceMeta,
  getVoiceoverCategoryMeta,
  getVoiceoverStyleById,
  getVoiceoverStyleSuggestions,
  isValidVoiceoverDuration,
  isValidVoiceoverStyleId,
  type VoiceoverDurationId,
  type VoiceoverStyleCategoryId,
  type VoiceoverStyleId,
} from '../lib/voiceoverStyleLibrary';
import { detectProductPromptFocus } from '../lib/promptStyleLibrary';
import {
  deleteVoiceoverScriptVersionForProduct,
  getVoiceoverScriptVersions,
  getVoiceoverScriptsForProduct,
  loadVoiceoverUiState,
  mergeVoiceoverScriptEntries,
  saveVoiceoverScriptForProduct,
  saveVoiceoverUiState,
} from '../lib/storage';
import type {
  ProductItem,
  ProductVoiceoverScriptsMap,
  SavedVoiceoverScriptEntry,
} from '../types';

export interface VoiceoverSectionProps {
  product: ProductItem;
  copiedKey: string | null;
  onCopyText: (key: string, text: string) => void;
  savedVoiceoverScripts?: ProductVoiceoverScriptsMap;
  onSaveVoiceoverScript?: (styleId: string, entry: SavedVoiceoverScriptEntry) => void;
  onDeleteVoiceoverScriptVersion?: (styleId: string, versionId: string) => void;
  onVoiceoverSaved?: () => void;
}

function mergeVoiceoverMaps(
  base?: ProductVoiceoverScriptsMap | null,
  incoming?: ProductVoiceoverScriptsMap | null,
): ProductVoiceoverScriptsMap {
  const result: ProductVoiceoverScriptsMap = {};
  for (const source of [base, incoming]) {
    if (!source) continue;
    for (const [key, entry] of Object.entries(source)) {
      if (!isValidVoiceoverStyleId(key) || !entry) continue;
      const merged = mergeVoiceoverScriptEntries(result[key], entry);
      if (merged) {
        result[key] = merged;
      }
    }
  }
  return result;
}

function formatShortVoiceoverTime(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function pickLatestSavedVoiceoverStyleId(
  map?: ProductVoiceoverScriptsMap | null,
): VoiceoverStyleId | null {
  if (!map) return null;
  let bestId: VoiceoverStyleId | null = null;
  let bestMs = -1;
  for (const [key, entry] of Object.entries(map)) {
    if (!isValidVoiceoverStyleId(key) || !entry) continue;
    const ms = Date.parse(entry.generatedAt) || 0;
    if (ms >= bestMs) {
      bestMs = ms;
      bestId = key;
    }
  }
  return bestId;
}

export function VoiceoverSection({
  product,
  copiedKey,
  onCopyText,
  savedVoiceoverScripts,
  onSaveVoiceoverScript,
  onDeleteVoiceoverScriptVersion,
  onVoiceoverSaved,
}: VoiceoverSectionProps) {
  const productFocus = useMemo(() => detectProductPromptFocus(product), [product]);
  const suggestedStyles = useMemo(() => getVoiceoverStyleSuggestions(product, 6), [product]);
  const hasPrice = typeof product.priceThb === 'number' && Number.isFinite(product.priceThb);

  const [savedScriptsByStyle, setSavedScriptsByStyle] = useState<ProductVoiceoverScriptsMap>(
    () => mergeVoiceoverMaps(getVoiceoverScriptsForProduct(product.id), savedVoiceoverScripts),
  );

  const [selectedStyleId, setSelectedStyleId] = useState<VoiceoverStyleId>(() => {
    const ui = loadVoiceoverUiState(product.id);
    if (ui?.selectedStyleId && isValidVoiceoverStyleId(ui.selectedStyleId)) {
      return ui.selectedStyleId;
    }
    return (
      pickLatestSavedVoiceoverStyleId(
        mergeVoiceoverMaps(getVoiceoverScriptsForProduct(product.id), savedVoiceoverScripts),
      ) ??
      suggestedStyles[0]?.style.id ??
      'vo_bestie_casual_rec'
    );
  });
  const [selectedVersionId, setSelectedVersionId] = useState<string | null>(null);

  const [duration, setDuration] = useState<VoiceoverDurationId>(() => {
    const ui = loadVoiceoverUiState(product.id);
    return ui?.duration && isValidVoiceoverDuration(ui.duration) ? ui.duration : 'standard_15s';
  });

  const [includePrice, setIncludePrice] = useState<boolean>(() => {
    const ui = loadVoiceoverUiState(product.id);
    return typeof ui?.includePrice === 'boolean' ? ui.includePrice : true;
  });

  const [customNote, setCustomNote] = useState<string>(
    () => loadVoiceoverUiState(product.id)?.customNote ?? '',
  );

  const [selectedCategory, setSelectedCategory] = useState<'all' | VoiceoverStyleCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const requestSeqRef = useRef(0);
  const lastProductIdRef = useRef(product.id);
  const syncedProductIdRef = useRef(product.id);

  // Reload per-product state when switching products
  useEffect(() => {
    if (lastProductIdRef.current === product.id) return;
    lastProductIdRef.current = product.id;
    syncedProductIdRef.current = '';
    requestSeqRef.current += 1;
    const scripts = mergeVoiceoverMaps(
      getVoiceoverScriptsForProduct(product.id),
      savedVoiceoverScripts,
    );
    const ui = loadVoiceoverUiState(product.id);
    setSavedScriptsByStyle(scripts);
    setSelectedVersionId(null);
    setSelectedStyleId(
      ui?.selectedStyleId && isValidVoiceoverStyleId(ui.selectedStyleId)
        ? ui.selectedStyleId
        : pickLatestSavedVoiceoverStyleId(scripts) ??
            suggestedStyles[0]?.style.id ??
            'vo_bestie_casual_rec',
    );
    setDuration(
      ui?.duration && isValidVoiceoverDuration(ui.duration) ? ui.duration : 'standard_15s',
    );
    setIncludePrice(typeof ui?.includePrice === 'boolean' ? ui.includePrice : true);
    setCustomNote(ui?.customNote ?? '');
    setIsGenerating(false);
    setErrorMsg(null);
  }, [product.id, savedVoiceoverScripts, suggestedStyles]);

  // Merge asynchronously hydrated voiceover scripts (IndexedDB / server disk cache) non-destructively
  useEffect(() => {
    if (!savedVoiceoverScripts || Object.keys(savedVoiceoverScripts).length === 0) return;
    setSavedScriptsByStyle((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const [styleKey, entry] of Object.entries(savedVoiceoverScripts)) {
        if (!isValidVoiceoverStyleId(styleKey) || !entry) continue;
        const existing = next[styleKey];
        const merged = mergeVoiceoverScriptEntries(existing, entry);
        if (merged && JSON.stringify(merged) !== JSON.stringify(existing)) {
          next[styleKey] = merged;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [savedVoiceoverScripts]);

  // Persist UI preferences per product (only after switching has synced to the active product)
  useEffect(() => {
    if (syncedProductIdRef.current !== product.id) {
      syncedProductIdRef.current = product.id;
      return;
    }
    saveVoiceoverUiState(product.id, {
      selectedStyleId,
      duration,
      includePrice,
      customNote,
    });
  }, [product.id, selectedStyleId, duration, includePrice, customNote]);

  const activeStyle = useMemo(() => getVoiceoverStyleById(selectedStyleId), [selectedStyleId]);
  const activeCategoryMeta = useMemo(
    () => getVoiceoverCategoryMeta(activeStyle.category),
    [activeStyle.category],
  );
  const defaultVoiceMeta = useMemo(
    () => getTtsVoiceMeta(activeStyle.ttsPreset.voiceName),
    [activeStyle.ttsPreset.voiceName],
  );

  const activeGeneratedEntry: SavedVoiceoverScriptEntry | null =
    savedScriptsByStyle[selectedStyleId] ?? null;
  const activeVersions = useMemo(
    () => getVoiceoverScriptVersions(activeGeneratedEntry),
    [activeGeneratedEntry],
  );
  const latestVersionId = activeVersions[0]?.id ?? null;

  useEffect(() => {
    setSelectedVersionId(null);
  }, [selectedStyleId, latestVersionId]);

  const activeVersion =
    (selectedVersionId ? activeVersions.find((v) => v.id === selectedVersionId) : null) ??
    activeVersions[0] ??
    null;

  const savedStylesSummary = useMemo(() => {
    const items: Array<{
      styleId: VoiceoverStyleId;
      styleName: string;
      styleNumber: number;
      versionCount: number;
      latestMs: number;
    }> = [];
    for (const [key, entry] of Object.entries(savedScriptsByStyle)) {
      if (!isValidVoiceoverStyleId(key) || !entry) continue;
      const versions = getVoiceoverScriptVersions(entry);
      if (versions.length === 0) continue;
      const styleMeta = getVoiceoverStyleById(key);
      items.push({
        styleId: key,
        styleName: styleMeta.name,
        styleNumber: styleMeta.number,
        versionCount: versions.length,
        latestMs: Date.parse(versions[0].generatedAt) || 0,
      });
    }
    return items.sort((a, b) => b.latestMs - a.latestMs);
  }, [savedScriptsByStyle]);

  const totalSavedScriptsCount = useMemo(
    () => savedStylesSummary.reduce((sum, item) => sum + item.versionCount, 0),
    [savedStylesSummary],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<VoiceoverStyleCategoryId, number> = {
      viral_hooks: 0,
      honest_review: 0,
      problem_selling: 0,
      story_aesthetic: 0,
      comedy_category: 0,
      fashion_apparel_vo: 0,
      beauty_wellness_vo: 0,
      home_lifestyle_vo: 0,
      seasonal_gifting_vo: 0,
      live_authority_vo: 0,
    };
    for (const style of VOICEOVER_SCRIPT_STYLES) {
      counts[style.category] += 1;
    }
    return counts;
  }, []);

  const visibleStyles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return VOICEOVER_SCRIPT_STYLES.filter((style) => {
      if (selectedCategory !== 'all' && style.category !== selectedCategory) return false;
      if (!query) return true;
      const catMeta = getVoiceoverCategoryMeta(style.category);
      return (
        style.name.toLowerCase().includes(query) ||
        style.descMy.toLowerCase().includes(query) ||
        style.ttsPreset.voiceName.toLowerCase().includes(query) ||
        catMeta.labelEn.toLowerCase().includes(query) ||
        catMeta.labelMy.toLowerCase().includes(query) ||
        String(style.number) === query
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleSelectStyle = (styleId: VoiceoverStyleId) => {
    setSelectedStyleId(styleId);
    setErrorMsg(null);
    if (workspaceRef.current && typeof window !== 'undefined') {
      const rect = workspaceRef.current.getBoundingClientRect();
      if (rect.top < 72 || rect.bottom > window.innerHeight) {
        workspaceRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  const handleGenerate = async () => {
    if (isGenerating) return;
    const seq = ++requestSeqRef.current;
    const targetProductId = product.id;
    const targetStyleId = selectedStyleId;

    setIsGenerating(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/products/voiceover-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product,
          styleId: targetStyleId,
          duration,
          includePrice: hasPrice ? includePrice : false,
          customNote: customNote.trim() || undefined,
          previousScript: activeGeneratedEntry?.scriptMy || undefined,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as Partial<SavedVoiceoverScriptEntry> & {
        error?: string;
      };

      if (seq !== requestSeqRef.current || lastProductIdRef.current !== targetProductId) {
        return;
      }

      if (!response.ok || !payload.scriptMy) {
        setErrorMsg(
          payload.error || 'Voiceover Script ထုတ်ရာတွင် အဆင်မပြေဖြစ်နေပါသည်။ ထပ်မံကြိုးစားကြည့်ပါ။',
        );
        return;
      }

      const savedEntry: SavedVoiceoverScriptEntry = {
        id: `vo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        styleId: targetStyleId,
        styleName: payload.styleName || activeStyle.name,
        duration: payload.duration || duration,
        scriptMy: payload.scriptMy,
        ttsStyleInstruction: payload.ttsStyleInstruction || activeStyle.ttsPreset.styleInstructionSeed,
        suggestedVoiceName: payload.suggestedVoiceName || activeStyle.ttsPreset.voiceName,
        suggestedVoiceCharacterEn:
          payload.suggestedVoiceCharacterEn || defaultVoiceMeta.characterEn,
        suggestedVoiceReasonMy: payload.suggestedVoiceReasonMy || '',
        alternativeVoiceName: payload.alternativeVoiceName || activeStyle.ttsPreset.altVoiceName,
        alternativeVoiceCharacterEn:
          payload.alternativeVoiceCharacterEn ||
          getTtsVoiceMeta(activeStyle.ttsPreset.altVoiceName).characterEn,
        suggestedTemperature:
          typeof payload.suggestedTemperature === 'number'
            ? payload.suggestedTemperature
            : activeStyle.ttsPreset.temperature,
        expressionNotesMy: payload.expressionNotesMy || activeStyle.ttsPreset.paceMy,
        estimatedSeconds:
          typeof payload.estimatedSeconds === 'number' ? payload.estimatedSeconds : 15,
        generatedAt: payload.generatedAt || new Date().toISOString(),
        ...(customNote.trim() ? { customNote: customNote.trim() } : {}),
      };

      const nextMap = saveVoiceoverScriptForProduct(targetProductId, targetStyleId, savedEntry);
      setSavedScriptsByStyle(nextMap);
      setSelectedVersionId(null);
      onSaveVoiceoverScript?.(targetStyleId, nextMap[targetStyleId] ?? savedEntry);
      onVoiceoverSaved?.();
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

  const handleDeleteVersion = (styleId: string, versionId: string) => {
    const nextMap = deleteVoiceoverScriptVersionForProduct(product.id, styleId, versionId);
    setSavedScriptsByStyle(nextMap);
    if (selectedVersionId === versionId) {
      setSelectedVersionId(null);
    }
    onDeleteVoiceoverScriptVersion?.(styleId, versionId);
    onVoiceoverSaved?.();
  };

  const scriptCopyKey = `voiceover-script-${product.id}-${selectedStyleId}-${activeVersion?.id ?? 'latest'}`;
  const expressionCopyKey = `voiceover-expression-${product.id}-${selectedStyleId}-${activeVersion?.id ?? 'latest'}`;
  const isScriptCopied = copiedKey === scriptCopyKey;
  const isExpressionCopied = copiedKey === expressionCopyKey;

  const activeNum = String(activeStyle.number).padStart(2, '0');

  return (
    <section
      aria-label="Myanmar Voiceover Script & Google AI Studio TTS Generator"
      className="mt-4 space-y-4"
    >
      {/* 1. Active Voiceover Generator Workspace */}
      <div
        ref={workspaceRef}
        className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden"
      >
        {/* Header Bar */}
        <div className="px-4 py-3.5 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-mono text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-400">
                #{activeNum}
              </span>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {activeStyle.name}
              </h2>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                · {activeCategoryMeta.labelEn}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeStyle.descMy}
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
            <Mic className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>Myanmar · Google AI Studio TTS</span>
          </div>
        </div>

        {/* Controls & Output Body */}
        <div className="p-4 space-y-4">
          {/* Duration & Price Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div
              role="radiogroup"
              aria-label="Voiceover script duration"
              className="inline-flex items-center rounded-lg border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-[#0D131A] p-0.5"
            >
              {VOICEOVER_DURATIONS.map((item) => {
                const isSelected = duration === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setDuration(item.id)}
                    disabled={isGenerating}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

            {hasPrice && (
              <button
                type="button"
                role="switch"
                aria-checked={includePrice}
                onClick={() => setIncludePrice((prev) => !prev)}
                disabled={isGenerating}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer font-mono tabular-nums ${
                  includePrice
                    ? 'border-teal-600/70 dark:border-teal-500/60 bg-teal-50/70 dark:bg-teal-950/35 text-teal-800 dark:text-teal-200'
                    : 'border-slate-200 dark:border-slate-800 bg-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {includePrice
                  ? `✓ Include ฿${Math.round(product.priceThb!).toLocaleString()}`
                  : `Hide price`}
              </button>
            )}
          </div>

          {/* Optional Direction + Generate Button */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleGenerate();
            }}
            className="space-y-2.5"
          >
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              maxLength={240}
              disabled={isGenerating}
              placeholder="AI အတွက် ထပ်ဖြည့်လိုသော ညွှန်ကြားချက် (Optional — ဥပမာ မိန်းကလေးလေသံ ပိုချစ်စရာကောင်းအောင်၊ အရောင်စုံရှိကြောင်းထည့်ပြော)"
              aria-label="Optional custom direction for Myanmar voiceover script"
              className="w-full px-3 py-2 rounded-lg text-xs bg-slate-50 dark:bg-[#0D131A] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-teal-500 dark:focus:border-teal-400"
            />

            <button
              type="submit"
              data-testid="generate-voiceover-script-btn"
              disabled={isGenerating}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>AI Generating Myanmar Voiceover Script...</span>
                </>
              ) : activeGeneratedEntry ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Regenerate Voiceover Script</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate Voiceover Script</span>
                </>
              )}
            </button>
          </form>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-rose-200 dark:border-rose-900/70 bg-rose-50/70 dark:bg-rose-950/25 px-3 py-2.5 text-xs text-rose-700 dark:text-rose-300"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Quick-Jump Bar for All Auto-Saved Voiceover Styles on This Product */}
          {savedStylesSummary.length > 0 && (
            <div
              data-testid="saved-voiceover-scripts-summary"
              className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D131A]/70 px-3 py-2 space-y-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                  Saved Voiceover Scripts ({totalSavedScriptsCount})
                </span>
                <span className="text-slate-400 dark:text-slate-500">
                  အသစ်ထုတ်တိုင်း အဟောင်းများကိုပါ အလိုအလျောက်သိမ်းပေးထားသည်
                </span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {savedStylesSummary.map((item) => {
                  const isCurrent = item.styleId === selectedStyleId;
                  return (
                    <button
                      key={item.styleId}
                      type="button"
                      onClick={() => handleSelectStyle(item.styleId)}
                      className={`h-7 px-2.5 rounded-md text-[11px] font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        isCurrent
                          ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
                          : 'bg-white dark:bg-[#131B24] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-400 dark:hover:border-teal-600'
                      }`}
                    >
                      <span className="font-mono tabular-nums opacity-75">
                        #{String(item.styleNumber).padStart(2, '0')}
                      </span>
                      <span className="max-w-[140px] truncate">{item.styleName}</span>
                      {item.versionCount > 1 && (
                        <span className="font-mono tabular-nums opacity-80">
                          · {item.versionCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Output Area */}
          {activeVersion ? (
            <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-4">
              {/* Auto-Saved Versions Switcher for Active Style */}
              {activeVersions.length > 0 && (
                <div
                  data-testid="voiceover-versions-bar"
                  className="flex flex-wrap items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                      Auto-saved ({activeVersions.length})
                    </span>
                    {activeVersions.map((ver, idx) => {
                      const isSelectedVer = activeVersion.id === ver.id;
                      const num = String(idx + 1).padStart(2, '0');
                      const timeStr = formatShortVoiceoverTime(ver.generatedAt);
                      return (
                        <div
                          key={ver.id}
                          className={`h-7 pl-2 pr-1 rounded-md text-[11px] font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                            isSelectedVer
                              ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
                              : 'bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedVersionId(ver.id)}
                            className="inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span className="font-mono tabular-nums opacity-80">#{num}</span>
                            <span>{idx === 0 ? 'Latest' : `~${ver.estimatedSeconds}s`}</span>
                            {timeStr && (
                              <span className="font-mono tabular-nums opacity-75">
                                · {timeStr}
                              </span>
                            )}
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete saved voiceover script version ${num}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteVersion(selectedStyleId, ver.id);
                            }}
                            className={`w-5 h-5 rounded inline-flex items-center justify-center cursor-pointer transition-colors ${
                              isSelectedVer
                                ? 'hover:bg-white/20 text-white dark:text-slate-950'
                                : 'hover:bg-slate-200/80 dark:hover:bg-slate-800 text-slate-400 hover:text-rose-500'
                            }`}
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Box 1: Clean Full Myanmar Script (Copy-ready for Google AI Studio TTS Text Input) */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                    Myanmar Voiceover Script (Clean Copy for Google AI Studio TTS)
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
                    ~{activeVersion.estimatedSeconds}s
                  </span>
                </div>

                <div className="relative rounded-lg bg-slate-50 dark:bg-[#0D131A] border border-slate-200/90 dark:border-slate-800 px-3.5 py-3.5 pr-12">
                  <p
                    data-testid="generated-voiceover-script"
                    className="text-[14px] leading-relaxed text-slate-900 dark:text-slate-100 select-all whitespace-pre-wrap"
                  >
                    {activeVersion.scriptMy}
                  </p>
                  <button
                    type="button"
                    data-testid="copy-voiceover-script-btn"
                    onClick={() => onCopyText(scriptCopyKey, activeVersion.scriptMy)}
                    aria-label={isScriptCopied ? 'Copied Voiceover Script' : 'Copy Voiceover Script'}
                    title={isScriptCopied ? 'Copied' : 'Copy Clean Myanmar Script'}
                    className={`absolute top-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer ${
                      isScriptCopied
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-500 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                    }`}
                  >
                    {isScriptCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Box 2: Google AI Studio TTS Expression / Style Instructions */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                    Google AI Studio TTS · Style Instructions (Expression)
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500">
                    Paste into &ldquo;Style instructions&rdquo;
                  </span>
                </div>

                <div className="relative rounded-lg bg-teal-50/45 dark:bg-teal-950/20 border border-teal-200/80 dark:border-teal-800/60 px-3.5 py-3 pr-12">
                  <p
                    data-testid="generated-tts-style-instruction"
                    className="text-[13px] leading-relaxed text-slate-900 dark:text-slate-100 select-all"
                  >
                    {activeVersion.ttsStyleInstruction}
                  </p>
                  <button
                    type="button"
                    data-testid="copy-tts-expression-btn"
                    onClick={() =>
                      onCopyText(expressionCopyKey, activeVersion.ttsStyleInstruction)
                    }
                    aria-label={
                      isExpressionCopied
                        ? 'Copied TTS Style Instructions'
                        : 'Copy TTS Style Instructions'
                    }
                    title={isExpressionCopied ? 'Copied' : 'Copy Google AI Studio TTS Expression'}
                    className={`absolute top-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer ${
                      isExpressionCopied
                        ? 'bg-emerald-600 text-white'
                        : 'text-teal-700/80 dark:text-teal-300/80 hover:text-teal-800 dark:hover:text-teal-200 hover:bg-teal-100/80 dark:hover:bg-teal-900/50'
                    }`}
                  >
                    {isExpressionCopied ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Box 3: Suggested Google AI Studio TTS Voice & Settings Panel */}
              <div
                data-testid="tts-voice-settings-panel"
                className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D131A]/70 overflow-hidden"
              >
                <div className="px-3.5 py-2 border-b border-slate-200/70 dark:border-slate-800/80 flex items-center gap-1.5">
                  <Volume2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                    Suggested Google AI Studio TTS Voice Settings
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/70 dark:divide-slate-800/80">
                  <div className="px-3.5 py-2.5">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Recommended Voice
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {activeVersion.suggestedVoiceName}{' '}
                      <span className="font-normal text-slate-500 dark:text-slate-400">
                        · {activeVersion.suggestedVoiceCharacterEn}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Alt: {activeVersion.alternativeVoiceName} (
                      {activeVersion.alternativeVoiceCharacterEn})
                    </div>
                  </div>

                  <div className="px-3.5 py-2.5">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Mode &amp; Temperature
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      Temp {activeVersion.suggestedTemperature.toFixed(1)}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Single-speaker · Gemini TTS
                    </div>
                  </div>

                  <div className="px-3.5 py-2.5">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Expression &amp; Voice Fit
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-slate-700 dark:text-slate-200 leading-snug">
                      {activeVersion.expressionNotesMy}
                    </p>
                    {activeVersion.suggestedVoiceReasonMy && (
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                        {activeVersion.suggestedVoiceReasonMy}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div
              data-testid="voiceover-empty-preview"
              className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400"
            >
              <div>
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  Preset TTS Voice:
                </span>{' '}
                <span className="font-semibold text-teal-700 dark:text-teal-400">
                  {defaultVoiceMeta.name}
                </span>{' '}
                ({defaultVoiceMeta.characterEn}) ·{' '}
                <span className="font-mono tabular-nums">
                  Temp {activeStyle.ttsPreset.temperature.toFixed(1)}
                </span>
              </div>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                {activeStyle.ttsPreset.paceMy}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Product-Matched Voiceover Style Suggestions */}
      {suggestedStyles.length > 0 && (
        <div
          data-testid="voiceover-product-suggestions"
          className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Suggested Voiceover Styles
              </h3>
              <span className="text-[11px] font-medium text-teal-700 dark:text-teal-400">
                · {productFocus.labelMy}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              ဒီ Product နဲ့ အကိုက်ညီဆုံး Voiceover Style ၆ မျိုးကို ရွေးထုတ်အကြံပြုပေးထားပါသည်
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {suggestedStyles.map(({ style, categoryMeta }, index) => {
              const isSelected = style.id === selectedStyleId;
              const savedCount = getVoiceoverScriptVersions(savedScriptsByStyle[style.id]).length;
              const num = String(style.number).padStart(2, '0');

              const borderClasses = [
                index > 0 ? 'border-t sm:border-t-0 border-slate-200/70 dark:border-slate-800/80' : '',
                index >= 2 ? 'sm:border-t lg:border-t-0 border-slate-200/70 dark:border-slate-800/80' : '',
                index >= 3 ? 'lg:border-t border-slate-200/70 dark:border-slate-800/80' : '',
                index % 2 === 1 ? 'sm:border-l lg:border-l-0 border-slate-200/70 dark:border-slate-800/80' : '',
                index % 3 !== 0 ? 'lg:border-l border-slate-200/70 dark:border-slate-800/80' : '',
              ].join(' ');

              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => handleSelectStyle(style.id)}
                  aria-pressed={isSelected}
                  className={`text-left px-4 py-3.5 transition-colors flex flex-col gap-1 cursor-pointer ${borderClasses} ${
                    isSelected
                      ? 'bg-teal-50/75 dark:bg-teal-950/30'
                      : 'hover:bg-slate-50/90 dark:hover:bg-slate-800/35'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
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
                    <span className="text-[11px] shrink-0 whitespace-nowrap tabular-nums">
                      {savedCount > 0 ? (
                        <span className="font-medium text-teal-700 dark:text-teal-400">
                          {savedCount > 1 ? `Saved · ${savedCount}` : 'Saved'}
                        </span>
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500">
                          {style.ttsPreset.voiceName}
                        </span>
                      )}
                    </span>
                  </div>

                  <span className="text-[11px] font-medium text-teal-700/85 dark:text-teal-400/85 truncate">
                    {categoryMeta.labelEn}
                  </span>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug line-clamp-2">
                    {style.descMy}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Full 50 Voiceover Script Styles Catalog */}
      <div
        data-testid="voiceover-styles-catalog"
        className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <Mic className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <div>
                <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  Voiceover Script Styles ({VOICEOVER_SCRIPT_STYLES.length})
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Style တစ်ခုရွေးပြီး Generate နှိပ်ပါ — Clean Myanmar Script + Google AI Studio TTS Expression ထုတ်ပေးမည်
                </p>
              </div>
            </div>

            <div className="relative flex-1 sm:flex-initial sm:w-56 min-w-[180px]">
              <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${VOICEOVER_SCRIPT_STYLES.length} voiceover styles...`}
                aria-label="Search voiceover script styles"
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

          {/* 5 Category Tabs */}
          <div
            role="tablist"
            aria-label="Voiceover style categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 -mx-1 px-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums border cursor-pointer ${
                selectedCategory === 'all'
                  ? 'border-teal-600/80 dark:border-teal-400/70 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200'
                  : 'border-slate-200/90 dark:border-slate-800 bg-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              All Styles ({VOICEOVER_SCRIPT_STYLES.length})
            </button>

            {VOICEOVER_STYLE_CATEGORIES.map((category) => {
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
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums border cursor-pointer ${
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
              ရှာဖွေမှုနှင့် ကိုက်ညီသော Voiceover Style မတွေ့ပါ။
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
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-slate-200/70 dark:divide-slate-800/80">
            {visibleStyles.map((style, index) => {
              const isSelected = style.id === selectedStyleId;
              const savedCount = getVoiceoverScriptVersions(savedScriptsByStyle[style.id]).length;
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
                  className={`text-left px-4 py-3.5 transition-colors flex flex-col gap-1 cursor-pointer ${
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
                          {savedCount > 1 ? `Saved · ${savedCount}` : 'Script saved'}
                        </span>
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500">
                          TTS: {style.ttsPreset.voiceName}
                        </span>
                      )}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-6">
                    {style.descMy}
                  </p>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pl-6">
                    {style.ttsPreset.paceMy} ·{' '}
                    <span className="font-mono tabular-nums">
                      Temp {style.ttsPreset.temperature.toFixed(1)}
                    </span>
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
