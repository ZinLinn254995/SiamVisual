import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Database,
  Film,
  Loader2,
  Sparkles,
  X,
} from 'lucide-react';
import { UI_STRINGS } from '../i18n';
import { buildExternalAiChatPrompt } from '../lib/aiChatPromptBuilder';
import { analyzeDetailRevenueTrend } from '../lib/revenueTrendAnalyzer';
import {
  saveDeepInsightForProduct,
  saveProductAnalysisForProduct,
  hydrateProductFromStorage,
} from '../lib/storage';
import type {
  AiVisualProductionSheet,
  DeepVideoIdeaBlueprint,
  KalodataCreditBalance,
  Language,
  ProductAiAnalysis,
  ProductDeepInsights,
  ProductItem,
  ProductKalodataMetrics,
  ProductTikTokSeoPack,
  ProductValidatedMetrics,
  VideoProductionMode,
} from '../types';
import { useCreditAction } from './ConfirmCreditSheet';
import { SegmentedControl } from './SegmentedControl';
import { Skeleton } from './Skeleton';
import {
  applyReplyLanguageToPrompt,
  copyToClipboard,
  formatSeoPackForCopy,
  formatVideoIdeaForCopy,
  formatVisualSheetForCopy,
  pickLang,
  readNdjsonResponse,
} from './productDetailHelpers';

function formatCompactThb(amount: number): string {
  if (Math.abs(amount) >= 1_000_000) {
    return `฿${(amount / 1_000_000).toFixed(1)}M`;
  }
  if (Math.abs(amount) >= 10_000) {
    return `฿${(amount / 1_000).toFixed(1)}K`;
  }
  return `฿${Math.round(amount).toLocaleString()}`;
}

function formatGrowth(rate: number): string {
  const rounded = Math.round(rate * 10) / 10;
  return `${rounded > 0 ? '+' : ''}${rounded}%`;
}

function buildMinimalAnalysisShell(product: ProductItem): ProductAiAnalysis {
  const emptyBi = { my: '', en: '' };
  return {
    analyzedAt: new Date().toISOString(),
    dataSnapshot: {
      hasSalesMetrics: Boolean(product.kalodataMetrics?.revenueThb7d || product.kalodataMetrics?.salesVolume7d),
      hasDetails: Boolean(product.deepInsights?.fetchedDetails),
      hasSpecs: Boolean(product.deepInsights?.fetchedSpecs),
      hasComments: Boolean(product.deepInsights?.fetchedComments),
    },
    cleanName: product.clearTitle,
    productOverview: emptyBi,
    salesAndPricingAudit: emptyBi,
    profitCalculation: emptyBi,
    silentVideoVerdict: emptyBi,
    visualAngles: { my: [], en: [] },
    deepDataSpecsAudit: emptyBi,
    deepDataBuyerAudit: emptyBi,
    risks: { my: [], en: [] },
    missingDataNotes: { my: [], en: [] },
    decision: 'test_carefully',
    bottomLine: emptyBi,
  };
}

interface CopyChipButtonProps {
  label: string;
  copiedLabel: string;
  onCopy: () => Promise<void> | void;
}

function CopyChipButton({ label, copiedLabel, onCopy }: CopyChipButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    await onCopy();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg border border-[var(--border-default)] bg-[var(--surface-card)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-[var(--accent)]" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

/* ============================================================================
 * 1. DEEP DATA TAB
 * ========================================================================== */

export interface DeepDataTabProps {
  product: ProductItem;
  language: Language;
  aiLang: Language;
  onProductUpdate: (updated: ProductItem) => void;
  onUpdateBalance: (balance: KalodataCreditBalance | null | undefined) => void;
  onShowToast: (message: string, tone?: 'neutral' | 'error') => void;
}

export function DeepDataTab({
  product,
  language,
  aiLang,
  onProductUpdate,
  onUpdateBalance,
  onShowToast,
}: DeepDataTabProps) {
  const ui = UI_STRINGS[language];
  const d = ui.detail.deepData;

  const [isLoadingData, setIsLoadingData] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isPromptExpanded, setIsPromptExpanded] = useState(false);

  const deep = product.deepInsights;
  const metrics = product.kalodataMetrics;

  const needDetails = !deep?.fetchedDetails;
  const needSpecs = !deep?.fetchedSpecs;
  const needComments = !deep?.fetchedComments;
  const hasMissingDeepData = needDetails || needSpecs || needComments;

  const missingDataCost = useMemo(() => {
    const raw = (needDetails ? 0.2 : 0) + (needSpecs ? 0.5 : 0) + (needComments ? 1.0 : 0);
    return Math.round(raw * 100) / 100;
  }, [needDetails, needSpecs, needComments]);

  const runLoadDeepData = async () => {
    setIsLoadingData(true);
    setLoadError(null);
    try {
      const res = await fetch('/api/products/enrich', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          options: {
            includeDetails: needDetails,
            includeSpecs: needSpecs,
            includeComments: needComments,
            dateRange: metrics?.dateRange === 'last30Day' ? 'last30Day' : 'last7Day',
          },
        }),
      });
      const data = (await res.json()) as {
        deepInsights?: ProductDeepInsights;
        kalodataMetrics?: ProductKalodataMetrics;
        validatedMetrics?: ProductValidatedMetrics;
        shopName?: string;
        imageUrl?: string;
        imageUrls?: string[];
        balance?: KalodataCreditBalance | null;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || ui.toast.error);
      }
      if (data.balance !== undefined) {
        onUpdateBalance(data.balance);
      }
      if (data.deepInsights) {
        saveDeepInsightForProduct(product.id, {
          deepInsights: data.deepInsights,
          kalodataMetrics: data.kalodataMetrics,
          validatedMetrics: data.validatedMetrics,
          shopName: data.shopName,
          imageUrl: data.imageUrl,
          imageUrls: data.imageUrls,
        });
        const refreshed = hydrateProductFromStorage({
          ...product,
          deepInsights: {
            ...product.deepInsights,
            ...data.deepInsights,
          },
        });
        onProductUpdate(refreshed);
      }
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : ui.toast.error);
    } finally {
      setIsLoadingData(false);
    }
  };

  const triggerLoadDeepData = useCreditAction(
    missingDataCost,
    runLoadDeepData,
    d.loadData
  );

  const aiPrompt = useMemo(
    () => applyReplyLanguageToPrompt(buildExternalAiChatPrompt(product), aiLang),
    [product, aiLang]
  );

  const revTotal =
    typeof metrics?.revenueThb7d === 'number' && Number.isFinite(metrics.revenueThb7d)
      ? metrics.revenueThb7d
      : null;
  const videoRev =
    typeof metrics?.videoRevenueThb7d === 'number' && Number.isFinite(metrics.videoRevenueThb7d)
      ? metrics.videoRevenueThb7d
      : null;
  const liveRev =
    typeof metrics?.liveRevenueThb7d === 'number' && Number.isFinite(metrics.liveRevenueThb7d)
      ? metrics.liveRevenueThb7d
      : null;

  const videoShare =
    revTotal && revTotal > 0 && videoRev !== null
      ? Math.round((videoRev / revTotal) * 100)
      : null;
  const liveShare =
    revTotal && revTotal > 0 && liveRev !== null
      ? Math.round((liveRev / revTotal) * 100)
      : null;

  const statCards: Array<{ label: string; value: string; sub?: string }> = [];
  if (typeof metrics?.salesVolume7d === 'number' && Number.isFinite(metrics.salesVolume7d)) {
    statCards.push({
      label: d.sales,
      value: `${metrics.salesVolume7d.toLocaleString()}${ui.card.units}`,
    });
  }
  if (revTotal !== null) {
    statCards.push({ label: d.revenue, value: formatCompactThb(revTotal) });
  }
  if (videoRev !== null) {
    statCards.push({
      label: d.videoRev,
      value: formatCompactThb(videoRev),
      sub: videoShare !== null ? `${videoShare}%` : undefined,
    });
  }
  if (liveRev !== null) {
    statCards.push({
      label: d.liveRev,
      value: formatCompactThb(liveRev),
      sub: liveShare !== null ? `${liveShare}%` : undefined,
    });
  }
  if (typeof metrics?.revenueGrowthRate === 'number' && Number.isFinite(metrics.revenueGrowthRate)) {
    statCards.push({ label: d.growth, value: formatGrowth(metrics.revenueGrowthRate) });
  }
  if (typeof metrics?.creatorCount === 'number' && Number.isFinite(metrics.creatorCount)) {
    statCards.push({ label: d.creators, value: metrics.creatorCount.toLocaleString() });
  }
  if (typeof metrics?.reviewCount === 'number' && Number.isFinite(metrics.reviewCount)) {
    statCards.push({
      label: d.reviews,
      value: metrics.reviewCount.toLocaleString(),
      sub:
        typeof metrics?.rating === 'number' && Number.isFinite(metrics.rating)
          ? `${metrics.rating.toFixed(1)}★`
          : undefined,
    });
  }

  const trendAnalysis = useMemo(() => {
    if (!Array.isArray(metrics?.revenueTrendThb) || metrics.revenueTrendThb.length === 0) {
      return null;
    }
    return analyzeDetailRevenueTrend({
      dailyValues: metrics.revenueTrendThb,
      reportedRevenueThb: metrics.revenueThb7d,
      dateRange: metrics.dateRange,
    });
  }, [metrics?.revenueTrendThb, metrics?.revenueThb7d, metrics?.dateRange]);

  const maxDailyVal =
    trendAnalysis && trendAnalysis.dailyValuesThb.length > 0
      ? Math.max(...trendAnalysis.dailyValuesThb, 1)
      : 1;

  return (
    <div className="space-y-4">
      {/* Metric Data Cards */}
      {statCards.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {statCards.map((item) => (
            <div
              key={item.label}
              className="p-3 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)]"
            >
              <div className="text-[11px] font-medium text-[var(--text-muted)] truncate">
                {item.label}
              </div>
              <div className="mt-1 flex items-baseline gap-1.5 min-w-0">
                <span className="text-sm font-mono-num tabular-nums font-semibold text-[var(--text-primary)] truncate">
                  {item.value}
                </span>
                {item.sub && (
                  <span className="text-[11px] font-mono-num tabular-nums text-[var(--accent-text)] shrink-0">
                    {item.sub}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Daily Revenue Trend Sparkline Card */}
      {trendAnalysis && trendAnalysis.dailyValuesThb.length > 1 && (
        <div className="p-3.5 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--text-secondary)]">{d.trend}</span>
            {trendAnalysis.growth7dPct !== null && (
              <span className="text-xs font-mono-num tabular-nums font-semibold text-[var(--accent-text)]">
                {formatGrowth(trendAnalysis.growth7dPct)}
              </span>
            )}
          </div>
          <div className="flex items-end gap-1 h-12">
            {trendAnalysis.dailyValuesThb.slice(-14).map((val, idx) => {
              const heightPct = Math.max(8, Math.round((val / maxDailyVal) * 100));
              return (
                <div
                  key={idx}
                  title={formatCompactThb(val)}
                  className="flex-1 rounded-t bg-[var(--accent)]/75 min-w-[4px]"
                  style={{ height: `${heightPct}%` }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Deep Insights Data Cards (when loaded) */}
      {deep?.description && (
        <div className="p-3.5 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-1.5">
          <div className="text-xs font-medium text-[var(--text-secondary)]">{d.details}</div>
          <p className="text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
            {deep.description}
          </p>
        </div>
      )}

      {deep?.highlights && deep.highlights.length > 0 && (
        <div className="p-3.5 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-2">
          <div className="text-xs font-medium text-[var(--text-secondary)]">{d.specs}</div>
          <ul className="space-y-1.5 text-sm text-[var(--text-primary)]">
            {deep.highlights.map((item, idx) => (
              <li key={idx} className="leading-snug">
                • {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {deep?.painPoints && deep.painPoints.length > 0 && (
        <div className="p-3.5 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-2">
          <div className="text-xs font-medium text-[var(--text-secondary)]">{d.painPoints}</div>
          <ul className="space-y-1.5 text-sm text-[var(--text-primary)]">
            {deep.painPoints.map((item, idx) => (
              <li key={idx} className="leading-snug">
                • {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {deep?.usageScenarios && deep.usageScenarios.length > 0 && (
        <div className="p-3.5 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-2">
          <div className="text-xs font-medium text-[var(--text-secondary)]">{d.usage}</div>
          <ul className="space-y-1.5 text-sm text-[var(--text-primary)]">
            {deep.usageScenarios.map((item, idx) => (
              <li key={idx} className="leading-snug">
                • {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Load Data button (ONLY when deep data is missing; opens ConfirmCreditSheet) */}
      {hasMissingDeepData && (
        <div className="space-y-2">
          {loadError && (
            <div
              role="alert"
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-[var(--radius-control)] bg-[var(--danger-soft)] text-[var(--danger-text)] text-xs font-medium"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loadError}</span>
            </div>
          )}
          <button
            type="button"
            disabled={isLoadingData}
            onClick={() => triggerLoadDeepData()}
            className="w-full min-h-[44px] px-4 rounded-[var(--radius-control)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {isLoadingData ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Database className="w-4 h-4" />
            )}
            <span>{d.loadData}</span>
          </button>
        </div>
      )}

      {/* External AI Prompt Card */}
      <div className="rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--surface-card)] overflow-hidden">
        <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => setIsPromptExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg px-1"
          >
            <span>{d.prompt}</span>
            {isPromptExpanded ? (
              <ChevronUp className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            )}
          </button>

          <CopyChipButton
            label={d.copyPrompt}
            copiedLabel={ui.detail.copied}
            onCopy={async () => {
              const ok = await copyToClipboard(aiPrompt);
              if (ok) onShowToast(ui.detail.copied, 'neutral');
            }}
          />
        </div>

        <pre
          className={`p-3.5 text-xs font-mono text-[var(--text-secondary)] whitespace-pre-wrap break-words overflow-y-auto bg-[var(--surface-subtle)]/40 ${
            isPromptExpanded ? 'max-h-[420px]' : 'max-h-28'
          }`}
        >
          {aiPrompt}
        </pre>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. VIDEO IDEAS TAB
 * ========================================================================== */

export interface VideoIdeasTabProps {
  product: ProductItem;
  language: Language;
  aiLang: Language;
  onProductUpdate: (updated: ProductItem) => void;
  onShowToast: (message: string, tone?: 'neutral' | 'error') => void;
}

export function VideoIdeasTab({
  product,
  language,
  aiLang,
  onProductUpdate,
  onShowToast,
}: VideoIdeasTabProps) {
  const ui = UI_STRINGS[language];
  const v = ui.detail.videoIdeas;

  const [productionMode, setProductionMode] = useState<VideoProductionMode>('human_filming');
  const [hint, setHint] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [generatingVisualId, setGeneratingVisualId] = useState<string | null>(null);
  const [visualErrorById, setVisualErrorById] = useState<Record<string, string>>({});

  const analysis = product.aiAnalysis;
  const savedIdeas = analysis?.savedIdeas ?? [];
  const savedIds = useMemo(() => new Set(savedIdeas.map((i) => i.id)), [savedIdeas]);

  // Deduplicated ordered list: latest generated idea first, followed by saved ideas
  const visibleIdeas = useMemo(() => {
    const out: DeepVideoIdeaBlueprint[] = [];
    const seen = new Set<string>();
    if (analysis?.currentIdea) {
      seen.add(analysis.currentIdea.id);
      out.push(analysis.currentIdea);
    }
    for (const item of savedIdeas) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        out.push(item);
      }
    }
    return out;
  }, [analysis?.currentIdea, savedIdeas]);

  const persistAnalysis = (nextAnalysis: ProductAiAnalysis) => {
    saveProductAnalysisForProduct(product.id, nextAnalysis);
    onProductUpdate({
      ...product,
      aiAnalysis: nextAnalysis,
    });
  };

  const runGenerateIdea = async () => {
    setIsGenerating(true);
    setGenError(null);
    try {
      const excludeIdeas = visibleIdeas.slice(0, 10).map((idea) => ({
        title: pickLang(idea.title, 'en') || pickLang(idea.title, 'my'),
        creativeAngle: pickLang(idea.creativeAngle, 'en'),
        targetAudience: pickLang(idea.targetMyanmarAudience, 'en'),
      }));

      const res = await fetch('/api/products/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product,
          excludeIdeas,
          userHint: hint.trim() || undefined,
          productionMode,
        }),
      });

      const payload = await readNdjsonResponse<{ analysis: ProductAiAnalysis }>(
        res,
        ui.toast.error
      );

      if (!payload?.analysis) {
        throw new Error(ui.toast.error);
      }

      const mergedAnalysis: ProductAiAnalysis = {
        ...payload.analysis,
        savedIdeas,
        tiktokSeoPack: analysis?.tiktokSeoPack ?? payload.analysis.tiktokSeoPack,
      };
      persistAnalysis(mergedAnalysis);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : ui.toast.error);
    } finally {
      setIsGenerating(false);
    }
  };

  // Wrapped with useCreditAction (0 cr runs immediately; confirms automatically if cost > 0)
  const triggerGenerateIdea = useCreditAction(0, runGenerateIdea, v.generate);

  const handleToggleSaveIdea = (idea: DeepVideoIdeaBlueprint) => {
    const base = analysis ?? buildMinimalAnalysisShell(product);
    const exists = savedIds.has(idea.id);
    const nextSaved = exists
      ? savedIdeas.filter((item) => item.id !== idea.id)
      : [idea, ...savedIdeas];
    persistAnalysis({
      ...base,
      savedIdeas: nextSaved,
    });
    onShowToast(exists ? ui.toast.removed : ui.toast.saved, 'neutral');
  };

  const handleGenerateVisualSheet = async (idea: DeepVideoIdeaBlueprint) => {
    setGeneratingVisualId(idea.id);
    setVisualErrorById((prev) => {
      const copy = { ...prev };
      delete copy[idea.id];
      return copy;
    });
    try {
      const res = await fetch('/api/products/visual-prompts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product,
          idea,
          referenceImageMode: product.imageUrl ? 'product_reference_attached' : 'pure_concept',
          userHint: hint.trim() || undefined,
        }),
      });
      const payload = await readNdjsonResponse<{ productionSheet: AiVisualProductionSheet }>(
        res,
        ui.toast.error
      );
      if (!payload?.productionSheet) {
        throw new Error(ui.toast.error);
      }

      const attachSheet = (item: DeepVideoIdeaBlueprint): DeepVideoIdeaBlueprint =>
        item.id === idea.id
          ? { ...item, visualProductionSheet: payload.productionSheet }
          : item;

      const base = analysis ?? buildMinimalAnalysisShell(product);
      persistAnalysis({
        ...base,
        currentIdea: base.currentIdea ? attachSheet(base.currentIdea) : undefined,
        savedIdeas: (base.savedIdeas ?? []).map(attachSheet),
      });
    } catch (err) {
      setVisualErrorById((prev) => ({
        ...prev,
        [idea.id]: err instanceof Error ? err.message : ui.toast.error,
      }));
    } finally {
      setGeneratingVisualId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Mode SegmentedControl: EXACTLY 2 options, NO subtitles */}
      <SegmentedControl<VideoProductionMode>
        fullWidth
        ariaLabel="Mode"
        value={productionMode}
        onChange={setProductionMode}
        options={[
          { value: 'human_filming', label: v.humanFilming },
          { value: 'ai_production', label: v.aiVideo },
        ]}
      />

      {/* Hint input + Generate button */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1 min-w-0">
          <input
            type="text"
            value={hint}
            onChange={(e) => setHint(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !isGenerating) {
                e.preventDefault();
                triggerGenerateIdea();
              }
            }}
            placeholder={v.hintPlaceholder}
            aria-label={v.hintPlaceholder}
            className="w-full h-11 pl-3.5 pr-10 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-teal-500/20 transition-colors"
          />
          {hint.length > 0 && (
            <button
              type="button"
              onClick={() => setHint('')}
              aria-label={ui.actions.clear}
              className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          disabled={isGenerating}
          onClick={() => triggerGenerateIdea()}
          className="min-h-[44px] px-5 rounded-[var(--radius-control)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 shrink-0"
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          <span>{isGenerating ? v.generating : v.generate}</span>
        </button>
      </div>

      {/* Error alert */}
      {genError && (
        <div
          role="alert"
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-[var(--radius-control)] bg-[var(--danger-soft)] text-[var(--danger-text)] text-xs font-medium"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{genError}</span>
        </div>
      )}

      {/* Loading skeleton */}
      {isGenerating && (
        <div className="p-4 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-3">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      )}

      {/* Generated / Saved Idea Cards (nothing shown before generating) */}
      {visibleIdeas.length > 0 && (
        <div className="space-y-3.5">
          {visibleIdeas.map((idea) => {
            const isIdeaSaved = savedIds.has(idea.id);
            const b = idea.blueprint;
            const isAiMode = idea.productionMode === 'ai_production';
            const sheet = idea.visualProductionSheet;
            const isGenSheet = generatingVisualId === idea.id;
            const sheetErr = visualErrorById[idea.id];

            return (
              <article
                key={idea.id}
                className="rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--surface-card)] overflow-hidden"
              >
                {/* Card Header */}
                <div className="p-4 border-b border-[var(--border-subtle)] space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5">
                    <div className="min-w-0 space-y-1">
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                        {pickLang(idea.title, aiLang)}
                      </h3>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                        <span className="px-2 py-0.5 rounded-md bg-[var(--surface-subtle)] text-[var(--text-secondary)]">
                          {isAiMode ? v.aiVideo : v.humanFilming}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[var(--surface-subtle)] text-[var(--text-secondary)]">
                          {idea.framework}
                        </span>
                        <span className="font-mono-num tabular-nums">
                          {idea.recommendedDuration}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <CopyChipButton
                        label={v.copy}
                        copiedLabel={ui.detail.copied}
                        onCopy={async () => {
                          const ok = await copyToClipboard(formatVideoIdeaForCopy(idea, aiLang));
                          if (ok) onShowToast(ui.detail.copied, 'neutral');
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => handleToggleSaveIdea(idea)}
                        className={`inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                          isIdeaSaved
                            ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                            : 'border-[var(--border-default)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <Bookmark
                          className="w-3.5 h-3.5"
                          fill={isIdeaSaved ? 'currentColor' : 'none'}
                        />
                        <span>{isIdeaSaved ? v.saved : v.save}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-3.5 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="p-2.5 rounded-xl bg-[var(--surface-subtle)]/60 space-y-0.5">
                      <div className="text-[11px] font-medium text-[var(--text-muted)]">
                        {v.angle}
                      </div>
                      <div className="text-xs text-[var(--text-primary)] leading-relaxed">
                        {pickLang(idea.creativeAngle, aiLang)}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[var(--surface-subtle)]/60 space-y-0.5">
                      <div className="text-[11px] font-medium text-[var(--text-muted)]">
                        {v.audience}
                      </div>
                      <div className="text-xs text-[var(--text-primary)] leading-relaxed">
                        {pickLang(idea.targetMyanmarAudience, aiLang)}
                      </div>
                    </div>
                  </div>

                  {/* Hook */}
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-[var(--text-secondary)]">
                      {v.hook}
                    </div>
                    <div className="p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)]/40 space-y-1.5 text-xs">
                      <div>
                        <span className="font-medium text-[var(--text-muted)]">{v.visual}: </span>
                        <span className="text-[var(--text-primary)]">
                          {pickLang(b.hookStrategy.visualHook, aiLang)}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-[var(--text-muted)]">{v.verbal}: </span>
                        <span className="text-[var(--text-primary)]">
                          {pickLang(b.hookStrategy.verbalHook, aiLang)}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-[var(--text-muted)]">{v.text}: </span>
                        <span className="text-[var(--text-primary)]">
                          {pickLang(b.hookStrategy.textHook, aiLang)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Video Flow */}
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-[var(--text-secondary)]">
                      {v.flow}
                    </div>
                    <div className="space-y-1.5 text-xs text-[var(--text-primary)] leading-relaxed">
                      <p>{pickLang(b.videoFlow.bridgeHold, aiLang)}</p>
                      <p>{pickLang(b.videoFlow.bodyAndVisualProof, aiLang)}</p>
                      <p>{pickLang(b.videoFlow.objectionHandling, aiLang)}</p>
                      <p className="font-medium text-[var(--accent-text)]">
                        {pickLang(b.videoFlow.closingCta, aiLang)}
                      </p>
                    </div>
                  </div>

                  {/* Full Spoken Script */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--text-secondary)]">
                        {v.script}
                      </span>
                      <CopyChipButton
                        label={v.copy}
                        copiedLabel={ui.detail.copied}
                        onCopy={async () => {
                          const ok = await copyToClipboard(pickLang(b.fullSpokenScript, aiLang));
                          if (ok) onShowToast(ui.detail.copied, 'neutral');
                        }}
                      />
                    </div>
                    <div className="p-3 rounded-xl bg-[var(--surface-subtle)]/60 text-xs text-[var(--text-primary)] whitespace-pre-line leading-relaxed">
                      {pickLang(b.fullSpokenScript, aiLang)}
                    </div>
                  </div>

                  {/* Production Notes */}
                  {pickLang(b.productionAndTesting, aiLang) && (
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-[var(--text-secondary)]">
                        {v.production}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                        {pickLang(b.productionAndTesting, aiLang)}
                      </p>
                    </div>
                  )}

                  {/* AI Video Visual Prompts (Part 2) */}
                  {isAiMode && (
                    <div className="pt-2 border-t border-[var(--border-subtle)] space-y-3">
                      {!sheet ? (
                        <div className="space-y-2">
                          {sheetErr && (
                            <div
                              role="alert"
                              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--danger-soft)] text-[var(--danger-text)] text-xs font-medium"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{sheetErr}</span>
                            </div>
                          )}
                          <button
                            type="button"
                            disabled={isGenSheet}
                            onClick={() => handleGenerateVisualSheet(idea)}
                            className="w-full min-h-[44px] px-4 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-subtle)]/60 hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            {isGenSheet ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Film className="w-4 h-4 text-[var(--accent)]" />
                            )}
                            <span>{isGenSheet ? v.generating : v.visualPrompts}</span>
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[var(--text-primary)]">
                              {v.shots} ({sheet.shots.length})
                            </span>
                            <CopyChipButton
                              label={v.copy}
                              copiedLabel={ui.detail.copied}
                              onCopy={async () => {
                                const ok = await copyToClipboard(formatVisualSheetForCopy(sheet));
                                if (ok) onShowToast(ui.detail.copied, 'neutral');
                              }}
                            />
                          </div>

                          <div className="space-y-2">
                            {sheet.shots.map((shot) => (
                              <div
                                key={shot.shotNumber}
                                className="p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)]/40 space-y-2"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                                    #{shot.shotNumber} · {shot.timeRange} · {shot.beatName}
                                  </span>
                                </div>

                                <div className="space-y-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-[var(--text-muted)]">
                                      {v.imagePrompt}
                                    </span>
                                    <CopyChipButton
                                      label={v.copy}
                                      copiedLabel={ui.detail.copied}
                                      onCopy={async () => {
                                        const ok = await copyToClipboard(shot.keyframeImagePrompt);
                                        if (ok) onShowToast(ui.detail.copied, 'neutral');
                                      }}
                                    />
                                  </div>
                                  <p className="text-xs font-mono text-[var(--text-secondary)] leading-relaxed">
                                    {shot.keyframeImagePrompt}
                                  </p>
                                </div>

                                <div className="space-y-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-[var(--text-muted)]">
                                      {v.motionPrompt}
                                    </span>
                                    <CopyChipButton
                                      label={v.copy}
                                      copiedLabel={ui.detail.copied}
                                      onCopy={async () => {
                                        const ok = await copyToClipboard(shot.i2vMotionPrompt);
                                        if (ok) onShowToast(ui.detail.copied, 'neutral');
                                      }}
                                    />
                                  </div>
                                  <p className="text-xs font-mono text-[var(--text-secondary)] leading-relaxed">
                                    {shot.i2vMotionPrompt}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 3. TIKTOK SEO TAB
 * ========================================================================== */

export interface TikTokSeoTabProps {
  product: ProductItem;
  language: Language;
  aiLang: Language;
  onProductUpdate: (updated: ProductItem) => void;
  onShowToast: (message: string, tone?: 'neutral' | 'error') => void;
}

export function TikTokSeoTab({
  product,
  language,
  aiLang,
  onProductUpdate,
  onShowToast,
}: TikTokSeoTabProps) {
  const ui = UI_STRINGS[language];
  const s = ui.detail.seo;

  const [isGenerating, setIsGenerating] = useState(false);
  const [seoError, setSeoError] = useState<string | null>(null);

  const seoPack = product.aiAnalysis?.tiktokSeoPack ?? null;

  const runGenerateSeo = async () => {
    setIsGenerating(true);
    setSeoError(null);
    try {
      const res = await fetch('/api/products/seo-pack', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product,
          languagePreference: aiLang,
        }),
      });
      const payload = await readNdjsonResponse<{ seoPack: ProductTikTokSeoPack }>(
        res,
        ui.toast.error
      );
      if (!payload?.seoPack) {
        throw new Error(ui.toast.error);
      }

      const base = product.aiAnalysis ?? buildMinimalAnalysisShell(product);
      const nextAnalysis: ProductAiAnalysis = {
        ...base,
        tiktokSeoPack: payload.seoPack,
      };
      saveProductAnalysisForProduct(product.id, nextAnalysis);
      onProductUpdate({
        ...product,
        aiAnalysis: nextAnalysis,
      });
    } catch (err) {
      setSeoError(err instanceof Error ? err.message : ui.toast.error);
    } finally {
      setIsGenerating(false);
    }
  };

  const triggerGenerateSeo = useCreditAction(0, runGenerateSeo, s.generate);

  const handleCopyText = async (text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) onShowToast(ui.detail.copied, 'neutral');
  };

  const allHashtags = seoPack
    ? [...seoPack.hashtags.broad, ...seoPack.hashtags.niche, ...seoPack.hashtags.buyerIntent]
    : [];
  const allKeywords = seoPack
    ? [...seoPack.searchKeywords.primary, ...seoPack.searchKeywords.longTailQueries]
    : [];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={isGenerating}
          onClick={() => triggerGenerateSeo()}
          className="flex-1 sm:flex-initial min-h-[44px] px-5 rounded-[var(--radius-control)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          <span>{isGenerating ? s.generating : s.generate}</span>
        </button>

        {seoPack && (
          <CopyChipButton
            label={s.copyAll}
            copiedLabel={ui.detail.copied}
            onCopy={() => handleCopyText(formatSeoPackForCopy(seoPack))}
          />
        )}
      </div>

      {seoError && (
        <div
          role="alert"
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-[var(--radius-control)] bg-[var(--danger-soft)] text-[var(--danger-text)] text-xs font-medium"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{seoError}</span>
        </div>
      )}

      {isGenerating && (
        <div className="space-y-3">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
      )}

      {seoPack && !isGenerating && (
        <div className="space-y-3">
          {/* Yellow Basket Names */}
          {seoPack.basketProductNames && seoPack.basketProductNames.length > 0 && (
            <div className="p-3.5 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {s.basketNames}
                </span>
                <CopyChipButton
                  label={s.copy}
                  copiedLabel={ui.detail.copied}
                  onCopy={() => handleCopyText(seoPack.basketProductNames!.join('\n'))}
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {seoPack.basketProductNames.map((name, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleCopyText(name)}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)]/70 hover:border-[var(--accent-border)] text-xs font-medium text-[var(--text-primary)] cursor-pointer transition-colors"
                  >
                    <span>{name}</span>
                    <Copy className="w-3 h-3 text-[var(--text-muted)]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Titles */}
          {seoPack.titles.length > 0 && (
            <div className="p-3.5 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {s.titles}
                </span>
                <CopyChipButton
                  label={s.copy}
                  copiedLabel={ui.detail.copied}
                  onCopy={() => handleCopyText(seoPack.titles.join('\n'))}
                />
              </div>
              <ul className="space-y-1.5 text-sm text-[var(--text-primary)]">
                {seoPack.titles.map((title, idx) => (
                  <li key={idx} className="leading-snug">
                    {title}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Caption */}
          {seoPack.caption && (
            <div className="p-3.5 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {s.caption}
                </span>
                <CopyChipButton
                  label={s.copy}
                  copiedLabel={ui.detail.copied}
                  onCopy={() => handleCopyText(seoPack.caption)}
                />
              </div>
              <p className="text-sm text-[var(--text-primary)] whitespace-pre-line leading-relaxed">
                {seoPack.caption}
              </p>
            </div>
          )}

          {/* Hashtags */}
          {allHashtags.length > 0 && (
            <div className="p-3.5 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {s.hashtags}
                </span>
                <CopyChipButton
                  label={s.copy}
                  copiedLabel={ui.detail.copied}
                  onCopy={() => handleCopyText(allHashtags.join(' '))}
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {allHashtags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)] text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Keywords */}
          {allKeywords.length > 0 && (
            <div className="p-3.5 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {s.keywords}
                </span>
                <CopyChipButton
                  label={s.copy}
                  copiedLabel={ui.detail.copied}
                  onCopy={() => handleCopyText(allKeywords.join(', '))}
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {allKeywords.map((kw, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-[var(--surface-subtle)] text-[var(--text-primary)] text-xs"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Algorithm Signals */}
          {(seoPack.algorithmSignals.coverTextOptions.length > 0 ||
            seoPack.algorithmSignals.spokenKeywords.length > 0 ||
            seoPack.algorithmSignals.pinnedComment) && (
            <div className="p-3.5 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--surface-card)] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {s.signals}
                </span>
                <CopyChipButton
                  label={s.copy}
                  copiedLabel={ui.detail.copied}
                  onCopy={() =>
                    handleCopyText(
                      [
                        seoPack.algorithmSignals.coverTextOptions.join(' | '),
                        seoPack.algorithmSignals.spokenKeywords.join(', '),
                        seoPack.algorithmSignals.pinnedComment,
                      ]
                        .filter(Boolean)
                        .join('\n')
                    )
                  }
                />
              </div>
              <div className="space-y-2 text-xs">
                {seoPack.algorithmSignals.coverTextOptions.length > 0 && (
                  <div>
                    <span className="font-medium text-[var(--text-muted)]">{s.cover}: </span>
                    <span className="text-[var(--text-primary)]">
                      {seoPack.algorithmSignals.coverTextOptions.join(' · ')}
                    </span>
                  </div>
                )}
                {seoPack.algorithmSignals.spokenKeywords.length > 0 && (
                  <div>
                    <span className="font-medium text-[var(--text-muted)]">{s.spoken}: </span>
                    <span className="text-[var(--text-primary)]">
                      {seoPack.algorithmSignals.spokenKeywords.join(', ')}
                    </span>
                  </div>
                )}
                {seoPack.algorithmSignals.pinnedComment && (
                  <div>
                    <span className="font-medium text-[var(--text-muted)]">{s.pinned}: </span>
                    <span className="text-[var(--text-primary)]">
                      {seoPack.algorithmSignals.pinnedComment}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
