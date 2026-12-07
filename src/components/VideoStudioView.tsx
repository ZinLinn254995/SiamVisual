import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Copy,
  Database,
  ExternalLink,
  Loader2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Translations } from '../i18n';
import { copyTextToClipboard } from '../lib/clipboard';
import { getKalodataProductUrl, getTikTokShopProductUrl } from '../lib/tiktokLink';
import type {
  DeepVideoIdeaBlueprint,
  KalodataLimitSettings,
  KalodataStatus,
  ProductEnrichOptions,
  ProductItem,
  ProductStylePromptsMap,
  ProductVoiceoverScriptsMap,
  SavedStylePromptEntry,
  SavedVoiceoverScriptEntry,
  ScoreGrade,
  SeoLanguagePreference,
  VideoAdPlan,
  VideoIdeaIndex,
  VisualReferenceImageMode,
} from '../types';
import {
  generateReadyStylePrompt,
  getProductPromptSuggestions,
  getValidProductReferenceImages,
  type PromptStyleId,
} from '../lib/promptStyleLibrary';
import { ensureProductV2Intelligence } from '../lib/productIntelligenceView.ts';
import { TranslatableProductName } from './ProductNameTooltip';
import {
  evaluateSearchOpportunityScore,
  type SearchScoreGrade,
} from '../lib/searchScoreEngine.ts';
import { AiChatPromptCard } from './AiChatPromptCard';
import { BottomSheet } from './BottomSheet';
import { ProductImageGallery } from './ProductImageGallery';
import { OnScreenTextSection } from './OnScreenTextSection';
import { PromptGeneratorSection } from './PromptGeneratorSection';
import { ScoreRing } from './ScoreRing';
import { TikTokSeoPackSection } from './TikTokSeoPackSection';
import { VideoIdeasSection } from './VideoIdeasSection';
import { VoiceoverSection } from './VoiceoverSection';
import {
  getOnScreenTextsForProduct,
  getSavedSeoPacks,
  getVoiceoverScriptsForProduct,
} from '../lib/storage';
import { useBackHistoryLayer } from '../lib/backHistory';

export type StudioSubpage =
  | 'data'
  | 'ideas'
  | 'seo'
  | 'prompt_generator'
  | 'voiceover'
  | 'on_screen_text';
export type StudioIdeasTab = 'idea_0' | 'idea_1' | 'idea_2' | 'summary' | 'seo';
export type StudioIdeaPlanSection = 'script' | 'prompts' | 'seo';

interface VideoStudioViewProps {
  product: ProductItem;
  isSaved: boolean;
  ideaPlans: Partial<Record<VideoIdeaIndex, VideoAdPlan>>;
  generatingIdeaIndex: VideoIdeaIndex | null;
  planErrorByIdea: Partial<Record<VideoIdeaIndex, string | null>>;
  isEnrichingProduct: boolean;
  isAnalyzingProduct: boolean;
  isGeneratingSeoPack?: boolean;
  isGeneratingVisualPrompts?: boolean;
  enrichError: string | null;
  analysisError: string | null;
  seoPackError?: string | null;
  visualPromptsError?: string | null;
  cameFromHistory: boolean;
  returnTab?: 'discover' | 'rank_board' | 'history';
  nowMs?: number;
  kalodataStatus: KalodataStatus;
  kalodataLimits: KalodataLimitSettings;
  isOffline?: boolean;
  isBottomNavHidden?: boolean;
  initialSubpage?: StudioSubpage;
  initialIdeasTab?: StudioIdeasTab;
  initialPlanSection?: StudioIdeaPlanSection;
  savedStylePrompts?: ProductStylePromptsMap;
  savedVoiceoverScripts?: ProductVoiceoverScriptsMap;
  t: Translations;
  onBack: () => void;
  onSubpageChange?: (subpage: StudioSubpage) => void;
  onSaveStylePrompt?: (styleId: PromptStyleId, entry: SavedStylePromptEntry) => void;
  onDeleteStylePromptVersion?: (styleId: PromptStyleId, versionId: string) => void;
  onSaveVoiceoverScript?: (styleId: string, entry: SavedVoiceoverScriptEntry) => void;
  onDeleteVoiceoverScriptVersion?: (styleId: string, versionId: string) => void;
  onToggleSave: (product: ProductItem) => void;
  onGenerateIdeaPlan: (ideaIndex: VideoIdeaIndex, forceFresh: boolean) => void | Promise<void>;
  onFetchDeepInsights: (options: ProductEnrichOptions) => Promise<void>;
  onAnalyzeProduct: (userHint?: string) => Promise<void>;
  onGenerateVisualPrompts?: (
    idea: DeepVideoIdeaBlueprint,
    options?: { referenceImageMode?: VisualReferenceImageMode; userHint?: string }
  ) => Promise<void>;
  onDeleteVisualProductionSheetVersion?: (ideaId: string, sheetId: string) => void;
  onGenerateSeoPack?: (options?: {
    languagePreference?: SeoLanguagePreference;
    userHint?: string;
  }) => Promise<void>;
  onDeleteSavedSeoPack?: (packId: string) => void;
  onToggleSaveIdea?: (idea: DeepVideoIdeaBlueprint) => void;
  onDeleteSavedIdea?: (ideaId: string) => void;
  onOpenScoreDetails: (product: ProductItem) => void;
  onNotifyToast?: (text: string, tone?: 'neutral' | 'error') => void;
}

const SINGLE_DETAIL_COST = 0.2;
const SINGLE_SPECS_COST = 0.5;
const SINGLE_COMMENTS_COST = 1.0;

function formatGrowthRate(rate: number): string {
  const pct = Math.round(rate * 10) / 10;
  return `${pct > 0 ? '▲ +' : pct < 0 ? '▼ ' : '• '}${pct}%`;
}

function searchGradeSymbol(grade: SearchScoreGrade): string {
  switch (grade) {
    case 'TOP':
      return '★';
    case 'STRONG':
      return '◆';
    case 'MODERATE':
      return '●';
    case 'WEAK':
      return '▾';
    case 'NOT_MONETIZABLE':
      return '✕';
    default:
      return '◌';
  }
}

export function VideoStudioView({
  product,
  isSaved,
  generatingIdeaIndex,
  isEnrichingProduct,
  isAnalyzingProduct,
  isGeneratingSeoPack = false,
  isGeneratingVisualPrompts = false,
  enrichError,
  analysisError,
  seoPackError = null,
  visualPromptsError = null,
  cameFromHistory,
  returnTab,
  nowMs,
  kalodataStatus,
  kalodataLimits,
  isOffline = false,
  isBottomNavHidden = false,
  initialSubpage,
  savedStylePrompts,
  savedVoiceoverScripts,
  t,
  onBack,
  onSubpageChange,
  onSaveStylePrompt,
  onDeleteStylePromptVersion,
  onSaveVoiceoverScript,
  onDeleteVoiceoverScriptVersion,
  onToggleSave,
  onFetchDeepInsights,
  onAnalyzeProduct,
  onGenerateVisualPrompts,
  onDeleteVisualProductionSheetVersion,
  onGenerateSeoPack,
  onDeleteSavedSeoPack,
  onToggleSaveIdea,
  onDeleteSavedIdea,
  onOpenScoreDetails,
  onNotifyToast,
}: VideoStudioViewProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const tabBarSentinelRef = useRef<HTMLSpanElement | null>(null);
  const tabBarRef = useRef<HTMLDivElement | null>(null);

  const deep = product.deepInsights;
  const metrics = product.kalodataMetrics;
  const analysis = product.aiAnalysis;
  const currentIdea = analysis?.currentIdea ?? null;
  const savedIdeas = Array.isArray(analysis?.savedIdeas) ? analysis.savedIdeas : [];
  const savedSeoPacks = getSavedSeoPacks(analysis);
  const tiktokSeoPack = savedSeoPacks[0] ?? analysis?.tiktokSeoPack ?? null;
  const hasAnyDeepIdea = Boolean(currentIdea || savedIdeas.length > 0);
  const hasSeoPack = savedSeoPacks.length > 0;
  const hasSavedStylePrompts = Boolean(
    savedStylePrompts && Object.keys(savedStylePrompts).length > 0
  );
  const [voiceoverSavedRevision, setVoiceoverSavedRevision] = useState(0);
  const [onScreenTextSavedRevision, setOnScreenTextSavedRevision] = useState(0);
  const [manualCopyFallback, setManualCopyFallback] = useState<{
    key: string;
    text: string;
  } | null>(null);
  const manualCopyTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const hasSavedVoiceoverScripts = useMemo(
    () =>
      Boolean(savedVoiceoverScripts && Object.keys(savedVoiceoverScripts).length > 0) ||
      Object.keys(getVoiceoverScriptsForProduct(product.id)).length > 0,
    [product.id, savedVoiceoverScripts, voiceoverSavedRevision]
  );
  const hasSavedOnScreenTexts = useMemo(
    () => Object.keys(getOnScreenTextsForProduct(product.id)).length > 0,
    [product.id, onScreenTextSavedRevision]
  );
  const tiktokShopUrl = getTikTokShopProductUrl(product);
  const kalodataProductUrl = getKalodataProductUrl(product.id);

  const hasSavedDetails = Boolean(deep?.description && deep.description.trim());
  const hasSavedSpecs = Boolean(deep?.highlights && deep.highlights.length > 0);
  const hasSavedComments = Boolean(
    (deep?.painPoints && deep.painPoints.length > 0) ||
      (deep?.usageScenarios && deep.usageScenarios.length > 0)
  );
  const hasFetchedDetailsLayer = Boolean(hasSavedDetails || deep?.fetchedDetails);
  const hasFetchedSpecsLayer = Boolean(hasSavedSpecs || deep?.fetchedSpecs);
  const hasFetchedCommentsLayer = Boolean(hasSavedComments || deep?.fetchedComments);
  const fetchedLayerCount =
    Number(hasFetchedDetailsLayer) +
    Number(hasFetchedSpecsLayer) +
    Number(hasFetchedCommentsLayer);

  const is30dMetrics =
    metrics?.dateRange === 'last30Day' || product.validatedMetrics?.dateRange === 'last30Day';
  const periodTag = is30dMetrics ? '30d' : '7d';
  const formatPeriodLabel = (label: string) =>
    is30dMetrics
      ? label.replace(/7d/g, '30d').replace(/၇ ရက်/g, '၃၀ ရက်').replace(/7 ရက်/g, '30 ရက်')
      : label;

  const hasSalesMetrics = Boolean(
    (typeof metrics?.salesVolume7d === 'number' && Number.isFinite(metrics.salesVolume7d)) ||
      (typeof metrics?.revenueThb7d === 'number' && Number.isFinite(metrics.revenueThb7d)) ||
      (typeof metrics?.videoRevenueThb7d === 'number' && Number.isFinite(metrics.videoRevenueThb7d))
  );
  const hasAnyMetricsData = Boolean(
    hasSalesMetrics ||
      (typeof metrics?.liveRevenueThb7d === 'number' && Number.isFinite(metrics.liveRevenueThb7d)) ||
      (typeof metrics?.revenueGrowthRate === 'number' && Number.isFinite(metrics.revenueGrowthRate)) ||
      (typeof metrics?.creatorCount === 'number' && Number.isFinite(metrics.creatorCount)) ||
      (typeof metrics?.rating === 'number' && Number.isFinite(metrics.rating)) ||
      (typeof metrics?.reviewCount === 'number' && Number.isFinite(metrics.reviewCount))
  );
  const hasAnyDeepDataInitial = Boolean(
    hasFetchedDetailsLayer ||
      hasFetchedSpecsLayer ||
      hasFetchedCommentsLayer ||
      (deep?.fetchedAt && hasAnyMetricsData)
  );

  const [activeSubpage, setActiveSubpage] = useState<StudioSubpage>(
    () => initialSubpage ?? (hasAnyDeepIdea ? 'ideas' : 'data')
  );
  const [requestedPromptStyleId, setRequestedPromptStyleId] = useState<PromptStyleId | null>(null);

  const overviewPromptSuggestions = useMemo(
    () => getProductPromptSuggestions(product, 4),
    [product]
  );
  const hasReferenceProductPhoto = useMemo(
    () => getValidProductReferenceImages(product).length > 0,
    [product]
  );

  const [isDeepPanelOpen, setIsDeepPanelOpen] = useState<boolean>(() => !hasAnyDeepDataInitial);
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const [enrichOpts, setEnrichOpts] = useState<ProductEnrichOptions>({
    includeDetails: !hasFetchedDetailsLayer,
    includeSpecs: false,
    includeComments: false,
    dateRange: 'last7Day',
  });

  useEffect(() => {
    setIsDescExpanded(false);
    setCopiedKey(null);
    setShowLeaveConfirm(false);
    setRequestedPromptStyleId(null);
    setIsDeepPanelOpen(!hasAnyDeepDataInitial);
    const nextSubpage = initialSubpage ?? (hasAnyDeepIdea ? 'ideas' : 'data');
    setActiveSubpage(nextSubpage);
    onSubpageChange?.(nextSubpage);
  }, [product.id]);

  useEffect(() => {
    setEnrichOpts({
      includeDetails: !Boolean(
        product.deepInsights?.description || product.deepInsights?.fetchedDetails
      ),
      includeSpecs: false,
      includeComments: false,
      dateRange: product.kalodataMetrics?.dateRange === 'last30Day' ? 'last30Day' : 'last7Day',
    });
  }, [
    product.id,
    product.deepInsights?.description,
    product.deepInsights?.fetchedDetails,
    product.deepInsights?.fetchedSpecs,
    product.deepInsights?.fetchedComments,
  ]);

  const isStudioBusy =
    generatingIdeaIndex !== null ||
    isAnalyzingProduct ||
    isGeneratingSeoPack ||
    isGeneratingVisualPrompts ||
    isEnrichingProduct;

  useEffect(() => {
    if (!isStudioBusy) {
      setShowLeaveConfirm(false);
    }
  }, [isStudioBusy]);

  useBackHistoryLayer(isStudioBusy, () => setShowLeaveConfirm(true), 'studio_busy_guard');

  useEffect(() => {
    const syncScrollTop = () => {
      setShowScrollTop(window.scrollY > 480);
    };
    syncScrollTop();
    window.addEventListener('scroll', syncScrollTop, { passive: true });
    return () => window.removeEventListener('scroll', syncScrollTop);
  }, []);

  const productWithV2 = useMemo(
    () =>
      ensureProductV2Intelligence(
        product,
        nowMs !== undefined ? { nowMs } : undefined
      ),
    [product, nowMs]
  );
  const searchScore = useMemo(
    () =>
      evaluateSearchOpportunityScore(
        productWithV2.validatedMetrics!,
        nowMs !== undefined ? { nowMs } : undefined
      ),
    [productWithV2, nowMs]
  );
  const studioScore = searchScore.score;
  const studioGrade: ScoreGrade =
    searchScore.grade === 'TOP'
      ? 'top'
      : searchScore.grade === 'STRONG'
        ? 'strong'
        : searchScore.grade === 'MODERATE'
          ? 'fair'
          : 'low';
  const studioGradeTextClass: Record<SearchScoreGrade, string> = {
    TOP: 'text-emerald-700 dark:text-emerald-400',
    STRONG: 'text-teal-700 dark:text-teal-400',
    MODERATE: 'text-amber-700 dark:text-amber-400',
    WEAK: 'text-rose-700 dark:text-rose-400',
    NOT_MONETIZABLE: 'text-rose-700 dark:text-rose-400',
    INSUFFICIENT: 'text-slate-600 dark:text-slate-400',
  };
  const studioGradeClass = studioGradeTextClass[searchScore.grade];

  const enrichEstimatedCost = useMemo(() => {
    const sum =
      (enrichOpts.includeDetails ? SINGLE_DETAIL_COST : 0) +
      (enrichOpts.includeSpecs ? SINGLE_SPECS_COST : 0) +
      (enrichOpts.includeComments ? SINGLE_COMMENTS_COST : 0);
    return Math.round(sum * 100) / 100;
  }, [enrichOpts]);

  const enrichLimitWarning = useMemo(() => {
    if (!kalodataStatus.connected || enrichEstimatedCost <= 0) return null;
    if (
      kalodataLimits.maxSpendCredits !== null &&
      kalodataLimits.trackedSpentCredits + enrichEstimatedCost >
        kalodataLimits.maxSpendCredits + 0.0001
    ) {
      return t.kalodata.limitExceededMaxSpend(
        kalodataLimits.trackedSpentCredits,
        enrichEstimatedCost,
        kalodataLimits.maxSpendCredits
      );
    }
    const avail = kalodataStatus.balance?.available;
    if (
      kalodataLimits.minBalanceReserve !== null &&
      avail !== null &&
      avail !== undefined &&
      avail - enrichEstimatedCost < kalodataLimits.minBalanceReserve - 0.0001
    ) {
      return t.kalodata.limitExceededReserve(
        avail,
        enrichEstimatedCost,
        kalodataLimits.minBalanceReserve
      );
    }
    return null;
  }, [kalodataStatus, kalodataLimits, enrichEstimatedCost, t]);

  async function copyText(key: string, text: string) {
    const normalized = typeof text === 'string' ? text : '';
    if (!normalized) return;

    const ok = await copyTextToClipboard(normalized);
    if (!ok) {
      setManualCopyFallback({ key, text: normalized });
      return;
    }
    setCopiedKey(key);
    onNotifyToast?.(t.studio.copied, 'neutral');
    setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 1800);
  }

  useEffect(() => {
    if (!manualCopyFallback) return;
    const timer = window.setTimeout(() => {
      const el = manualCopyTextareaRef.current;
      if (!el) return;
      try {
        el.focus({ preventScroll: true });
        el.select();
        el.setSelectionRange(0, el.value.length);
      } catch {
        // Ignore selection errors
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [manualCopyFallback]);

  const hasAnyDeepData = Boolean(
    hasFetchedDetailsLayer ||
      hasFetchedSpecsLayer ||
      hasFetchedCommentsLayer ||
      (deep?.fetchedAt && hasAnyMetricsData)
  );

  function buildDeepDataCopyText(): string {
    const lines: string[] = [
      `=== Kalodata Deep Data: ${product.thaiTitle} ===`,
      `Product ID: ${product.id}`,
      `Shop: ${product.shopName}`,
    ];
    if (typeof metrics?.salesVolume7d === 'number') {
      lines.push(`${periodTag} Units Sold: ${metrics.salesVolume7d.toLocaleString()}`);
    }
    if (typeof metrics?.revenueThb7d === 'number') {
      lines.push(`${periodTag} Total Revenue: ฿${Math.round(metrics.revenueThb7d).toLocaleString()}`);
    }
    if (typeof metrics?.videoRevenueThb7d === 'number') {
      lines.push(`${periodTag} Video Revenue: ฿${Math.round(metrics.videoRevenueThb7d).toLocaleString()}`);
    }
    if (typeof metrics?.liveRevenueThb7d === 'number') {
      lines.push(`${periodTag} Live Revenue: ฿${Math.round(metrics.liveRevenueThb7d).toLocaleString()}`);
    }
    if (typeof metrics?.revenueGrowthRate === 'number') {
      lines.push(`${periodTag} Growth Rate: ${formatGrowthRate(metrics.revenueGrowthRate)}`);
    }
    if (typeof metrics?.creatorCount === 'number') {
      lines.push(`Active Creators: ${metrics.creatorCount.toLocaleString()}`);
    }
    if (typeof metrics?.rating === 'number' || typeof metrics?.reviewCount === 'number') {
      const ratingPart = typeof metrics?.rating === 'number' ? `${metrics.rating.toFixed(1)}/5` : '—';
      const reviewPart =
        typeof metrics?.reviewCount === 'number'
          ? ` (${metrics.reviewCount.toLocaleString()} reviews)`
          : '';
      lines.push(`Rating: ${ratingPart}${reviewPart}`);
    }
    if (deep?.highlights && deep.highlights.length > 0) {
      lines.push('', `[${t.studio.deepHighlightsLabel}]`, ...deep.highlights.map((h) => `- ${h}`));
    }
    if (deep?.painPoints && deep.painPoints.length > 0) {
      lines.push('', `[${t.studio.deepPainPointsLabel}]`, ...deep.painPoints.map((p) => `- ${p}`));
    }
    if (deep?.usageScenarios && deep.usageScenarios.length > 0) {
      lines.push('', `[${t.studio.deepUsageLabel}]`, ...deep.usageScenarios.map((u) => `- ${u}`));
    }
    if (deep?.description) {
      lines.push('', `[${t.studio.deepDescLabel}]`, deep.description);
    }
    return lines.join('\n');
  }


  const backLabel =
    returnTab === 'rank_board'
      ? t.studio.backToRankBoard
      : cameFromHistory || returnTab === 'history'
        ? t.studio.backToHistory
        : t.studio.backToResults;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      {/* Full-Bleed Top Product Image Gallery (All Images + Fullscreen + Save) */}
      <ProductImageGallery
        product={product}
        isSaved={isSaved}
        backLabel={backLabel}
        hasFetchedDetails={hasFetchedDetailsLayer}
        t={t}
        onBack={() => {
          if (isStudioBusy) {
            setShowLeaveConfirm(true);
          } else {
            onBack();
          }
        }}
        onToggleSave={onToggleSave}
        onNotifyToast={onNotifyToast}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-5">
      {/* Product Summary Strip */}
      <div className="space-y-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="min-w-0 space-y-2.5">
          {/* Score Ring + Grade / Category / Shop Metadata Row */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onOpenScoreDetails(productWithV2)}
              title={`${t.v2.searchScore.badgeShort}: ${t.v2.searchScore.grades[searchScore.grade]} (${
                studioScore ?? '—'
              }/100) — ${t.score.tooltipBtn}`}
              aria-label={`${t.score.tooltipBtn}: ${studioScore ?? '—'}`}
              className="shrink-0 inline-flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:scale-[1.04] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <ScoreRing
                score={studioScore}
                grade={studioGrade}
                size={46}
                strokeWidth={3.5}
                className="w-[44px] h-[44px] sm:w-[48px] sm:h-[48px]"
              />
            </button>

            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                <span className={`font-semibold ${studioGradeClass}`}>
                  <span aria-hidden="true">{searchGradeSymbol(searchScore.grade)} </span>
                  {t.v2.searchScore.grades[searchScore.grade]}
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => onOpenScoreDetails(productWithV2)}
                  className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
                >
                  {t.score.tooltipBtn}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                <span>{product.categoryLabel.en || product.categoryLabel.my}</span>
                {product.shopName && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="select-text truncate max-w-full">{product.shopName}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Dedicated Full-Width Product Name */}
          <TranslatableProductName
            as="h1"
            text={product.thaiTitle}
            product={product}
            className="font-display text-base sm:text-xl font-bold text-slate-900 dark:text-slate-100 select-text leading-snug"
          />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => copyText('prod_thai', product.thaiTitle)}
              className="h-9 sm:h-7 px-3 sm:px-2.5 rounded-md border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center gap-1.5 whitespace-nowrap active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {copiedKey === 'prod_thai' ? (
                <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
              <span>{copiedKey === 'prod_thai' ? t.card.copiedShort : t.card.copyThai}</span>
            </button>
            <button
              type="button"
              onClick={() => copyText('prod_id', product.id)}
              aria-label={`Copy product ID ${product.id}`}
              className="h-9 sm:h-7 px-3 sm:px-2.5 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-mono-num text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center gap-1.5 whitespace-nowrap active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {copiedKey === 'prod_id' ? (
                <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
              ) : (
                <span>ID: {product.id.slice(0, 12)}</span>
              )}
            </button>
            {tiktokShopUrl && (
              <a
                href={tiktokShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={t.card.openTikTokShop}
                aria-label={t.card.openTikTokShop}
                className="h-9 sm:h-7 px-3 sm:px-2.5 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-medium text-teal-700 dark:text-teal-400 hover:border-teal-500/70 dark:hover:border-teal-500/70 inline-flex items-center gap-1.5 whitespace-nowrap active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <span>{t.card.openTikTokShort}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            )}
            {kalodataProductUrl && (
              <a
                href={kalodataProductUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open Product on Kalodata"
                aria-label="Open Product on Kalodata"
                className="h-9 sm:h-7 px-3 sm:px-2.5 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <span>Kalodata</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm">
            <div>
              <span className="text-slate-500 dark:text-slate-400 mr-1.5">{t.card.price}:</span>
              <span className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                {product.priceThb !== null ? `฿${product.priceThb.toLocaleString()}` : '—'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 mr-1.5">{t.card.commission}:</span>
              <span className="font-mono-num font-semibold text-teal-700 dark:text-teal-400">
                {product.commissionRate !== null
                  ? `${product.commissionRate}%${
                      product.commissionThb !== null
                        ? ` (฿${product.commissionThb.toLocaleString()} ${t.card.perSale})`
                        : ''
                    }`
                  : '—'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Studio Subpage Navigation Bar (3 Subpages) */}
      <span ref={tabBarSentinelRef} aria-hidden="true" className="block h-0" />
      <div
        ref={tabBarRef}
        className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] sm:top-[calc(3.75rem+env(safe-area-inset-top))] mobile-landscape-studio-sticky z-20 mt-3 -mx-4 sm:-mx-6 px-4 sm:px-6 py-2 bg-[#F8FAFC]/95 dark:bg-[#0B1117]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800"
      >
        <div className="flex items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="Studio workspace sections"
            className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x overscroll-x-contain pl-0.5 pr-2"
          >
            {(
              [
                { key: 'data', label: t.studio.subpages.data, ready: hasAnyDeepData },
                {
                  key: 'ideas',
                  label: t.studio.subpages.ideas,
                  ready: hasAnyDeepIdea,
                },
                {
                  key: 'prompt_generator',
                  label: 'Prompt generator',
                  ready: hasSavedStylePrompts,
                },
                {
                  key: 'voiceover',
                  label: 'Voiceover',
                  ready: hasSavedVoiceoverScripts,
                },
                {
                  key: 'on_screen_text',
                  label: 'On-Screen Text',
                  ready: hasSavedOnScreenTexts,
                },
                {
                  key: 'seo',
                  label: t.studio.subpages.seo,
                  ready: hasSeoPack,
                },
              ] as Array<{ key: StudioSubpage; label: string; ready: boolean }>
            ).map((tab) => {
              const isActive = activeSubpage === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveSubpage(tab.key);
                    onSubpageChange?.(tab.key);
                    if (typeof window !== 'undefined' && tabBarSentinelRef.current) {
                      const stickyStyles = tabBarRef.current
                        ? window.getComputedStyle(tabBarRef.current)
                        : null;
                      const stickyTop = stickyStyles ? parseFloat(stickyStyles.top) || 0 : 0;
                      const stickyMarginTop = stickyStyles
                        ? parseFloat(stickyStyles.marginTop) || 0
                        : 0;
                      const tabTopY = Math.max(
                        0,
                        Math.round(
                          tabBarSentinelRef.current.getBoundingClientRect().top +
                            window.scrollY +
                            stickyMarginTop -
                            stickyTop
                        )
                      );
                      if (window.scrollY > tabTopY + 4) {
                        window.scrollTo({ top: tabTopY, behavior: 'smooth' });
                      }
                    }
                  }}
                  className={`min-h-[40px] sm:min-h-[36px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    isActive
                      ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 shadow-xs'
                      : 'bg-white dark:bg-[#131B24] border border-slate-200/85 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.ready && (
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isActive ? 'bg-teal-400 dark:bg-teal-600' : 'bg-teal-500'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subpage 1: Unified Kalodata Deep Data + AI Chat Prompt Workspace */}
      {activeSubpage === 'data' && (
        <>
        <div className="mt-3.5 rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden">
          <div className="px-3.5 sm:px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 min-w-0">
              <Database className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <button
                type="button"
                onClick={() => setIsDeepPanelOpen((prev) => !prev)}
                aria-expanded={isDeepPanelOpen}
                className="text-left text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-teal-700 dark:hover:text-teal-400 transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                {t.studio.deepToggleTitle}
              </button>
              <span
                data-testid="deep-layer-summary"
                className={`text-xs font-semibold font-mono-num whitespace-nowrap ${
                  fetchedLayerCount === 3
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : fetchedLayerCount > 0
                      ? 'text-teal-700 dark:text-teal-400'
                      : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {t.studio.deepLayerSummary(fetchedLayerCount, 3)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsDeepPanelOpen((prev) => !prev)}
              aria-expanded={isDeepPanelOpen}
              aria-label={isDeepPanelOpen ? t.studio.deepHideFetchBtn : t.studio.deepManageFetchBtn}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white shrink-0 cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <span className="hidden sm:inline">
                {isDeepPanelOpen ? t.studio.deepHideFetchBtn : t.studio.deepManageFetchBtn}
              </span>
              {isDeepPanelOpen ? (
                <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
              )}
            </button>
          </div>

          {isDeepPanelOpen && (
            <div className="px-3.5 sm:px-4 pb-3.5 pt-2.5 border-t border-slate-100 dark:border-slate-800/90 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Product Details */}
                <div
                  data-testid="deep-opt-card-details"
                  data-fetched={hasFetchedDetailsLayer ? 'true' : 'false'}
                  className={`flex flex-col justify-between gap-2.5 p-3.5 sm:p-3 min-h-[48px] rounded-lg border transition-colors ${
                    hasFetchedDetailsLayer
                      ? 'border-teal-300/80 dark:border-teal-800/60 bg-teal-50/45 dark:bg-teal-950/20'
                      : 'border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 sm:gap-2 min-w-0">
                      <input
                        id="deep-opt-details"
                        type="checkbox"
                        checked={enrichOpts.includeDetails}
                        onChange={(e) =>
                          setEnrichOpts((prev) => ({ ...prev, includeDetails: e.target.checked }))
                        }
                        className="mt-0.5 h-5 w-5 sm:h-4 sm:w-4 accent-teal-600 shrink-0 cursor-pointer"
                      />
                      <div className="min-w-0">
                        <label
                          htmlFor="deep-opt-details"
                          className="block text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer leading-snug"
                        >
                          {t.studio.deepOptDetailTitle}
                        </label>
                        <div className="mt-1 flex items-center gap-1 text-[11px] font-medium">
                          {hasFetchedDetailsLayer ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                              <span className="text-teal-700 dark:text-teal-300">
                                {hasSavedDetails
                                  ? t.studio.deepLayerFetched
                                  : t.studio.deepLayerFetchedEmpty}
                              </span>
                            </>
                          ) : (
                            <>
                              <Circle className="w-3 h-3 text-slate-300 dark:text-slate-600 shrink-0" />
                              <span className="text-slate-400 dark:text-slate-500">
                                {t.studio.deepLayerNotFetched}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    {hasFetchedDetailsLayer && !enrichOpts.includeDetails && (
                      <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap shrink-0">
                        {t.studio.deepLayerRefetchHint}
                      </span>
                    )}
                  </div>
                  {enrichOpts.includeDetails && (
                    <div className="flex items-center justify-end gap-2 pl-7 sm:pl-6 pt-1.5 border-t border-slate-100 dark:border-slate-800/80">
                      <div className="inline-flex rounded-md border border-slate-200 dark:border-slate-700 overflow-hidden text-[11px]">
                        <button
                          type="button"
                          onClick={() => setEnrichOpts((prev) => ({ ...prev, dateRange: 'last7Day' }))}
                          className={`h-8 sm:h-auto px-2.5 sm:px-2 py-0.5 font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                            (enrichOpts.dateRange ?? 'last7Day') === 'last7Day'
                              ? 'bg-teal-600 text-white'
                              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          {t.v2.detailTrend.detailWindow7d}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEnrichOpts((prev) => ({ ...prev, dateRange: 'last30Day' }))}
                          className={`h-8 sm:h-auto px-2.5 sm:px-2 py-0.5 font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                            enrichOpts.dateRange === 'last30Day'
                              ? 'bg-teal-600 text-white'
                              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          {t.v2.detailTrend.detailWindow30d}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Selling Specs */}
                <div
                  data-testid="deep-opt-card-specs"
                  data-fetched={hasFetchedSpecsLayer ? 'true' : 'false'}
                  className={`flex items-start justify-between gap-3 p-3.5 sm:p-3 min-h-[48px] rounded-lg border transition-colors ${
                    hasFetchedSpecsLayer
                      ? 'border-teal-300/80 dark:border-teal-800/60 bg-teal-50/45 dark:bg-teal-950/20'
                      : 'border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-2.5 sm:gap-2 min-w-0">
                    <input
                      id="deep-opt-specs"
                      type="checkbox"
                      checked={enrichOpts.includeSpecs}
                      onChange={(e) =>
                        setEnrichOpts((prev) => ({ ...prev, includeSpecs: e.target.checked }))
                      }
                      className="mt-0.5 h-5 w-5 sm:h-4 sm:w-4 accent-teal-600 shrink-0 cursor-pointer"
                    />
                    <div className="min-w-0">
                      <label
                        htmlFor="deep-opt-specs"
                        className="block text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer leading-snug"
                      >
                        {t.studio.deepOptSpecsTitle}
                      </label>
                      <div className="mt-1 flex items-center gap-1 text-[11px] font-medium">
                        {hasFetchedSpecsLayer ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                            <span className="text-teal-700 dark:text-teal-300">
                              {hasSavedSpecs
                                ? t.studio.deepLayerFetched
                                : t.studio.deepLayerFetchedEmpty}
                            </span>
                          </>
                        ) : (
                          <>
                            <Circle className="w-3 h-3 text-slate-300 dark:text-slate-600 shrink-0" />
                            <span className="text-slate-400 dark:text-slate-500">
                              {t.studio.deepLayerNotFetched}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  {hasFetchedSpecsLayer && !enrichOpts.includeSpecs && (
                    <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap shrink-0">
                      {t.studio.deepLayerRefetchHint}
                    </span>
                  )}
                </div>

                {/* Buyer Reviews */}
                <div
                  data-testid="deep-opt-card-comments"
                  data-fetched={hasFetchedCommentsLayer ? 'true' : 'false'}
                  className={`flex items-start justify-between gap-3 p-3.5 sm:p-3 min-h-[48px] rounded-lg border transition-colors ${
                    hasFetchedCommentsLayer
                      ? 'border-teal-300/80 dark:border-teal-800/60 bg-teal-50/45 dark:bg-teal-950/20'
                      : 'border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-2.5 sm:gap-2 min-w-0">
                    <input
                      id="deep-opt-comments"
                      type="checkbox"
                      checked={enrichOpts.includeComments}
                      onChange={(e) =>
                        setEnrichOpts((prev) => ({ ...prev, includeComments: e.target.checked }))
                      }
                      className="mt-0.5 h-5 w-5 sm:h-4 sm:w-4 accent-teal-600 shrink-0 cursor-pointer"
                    />
                    <div className="min-w-0">
                      <label
                        htmlFor="deep-opt-comments"
                        className="block text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer leading-snug"
                      >
                        {t.studio.deepOptCommentsTitle}
                      </label>
                      <div className="mt-1 flex items-center gap-1 text-[11px] font-medium">
                        {hasFetchedCommentsLayer ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                            <span className="text-teal-700 dark:text-teal-300">
                              {hasSavedComments
                                ? t.studio.deepLayerFetched
                                : t.studio.deepLayerFetchedEmpty}
                            </span>
                          </>
                        ) : (
                          <>
                            <Circle className="w-3 h-3 text-slate-300 dark:text-slate-600 shrink-0" />
                            <span className="text-slate-400 dark:text-slate-500">
                              {t.studio.deepLayerNotFetched}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  {hasFetchedCommentsLayer && !enrichOpts.includeComments && (
                    <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap shrink-0">
                      {t.studio.deepLayerRefetchHint}
                    </span>
                  )}
                </div>
              </div>

              {enrichError && (
                <p className="text-xs font-medium text-red-600 dark:text-red-400">{enrichError}</p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={enrichEstimatedCost <= 0 || isEnrichingProduct}
                  onClick={() => onFetchDeepInsights(enrichOpts)}
                  className="h-10 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center gap-2 transition-colors disabled:opacity-50 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  {isEnrichingProduct && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />}
                  <span>
                    {isEnrichingProduct
                      ? t.studio.deepFetchingBtn
                      : t.studio.deepFetchBtn(enrichEstimatedCost)}
                  </span>
                </button>
              </div>
            </div>
          )}

          {hasAnyDeepData && deep && (
            <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/20">
              <div className="px-3.5 sm:px-4 py-2 flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800/90">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {t.studio.deepDataHeading}
                </span>

                <button
                  type="button"
                  onClick={() => copyText('deep_data_all', buildDeepDataCopyText())}
                  className="h-7 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  {copiedKey === 'deep_data_all' ? (
                    <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>
                    {copiedKey === 'deep_data_all' ? t.studio.copied : t.studio.deepCopyDataBtn}
                  </span>
                </button>
              </div>

              {/* Clean inline 3-layer fetched checklist (always visible even when options drawer is collapsed) */}
              <div
                data-testid="deep-layer-checklist"
                className="px-3.5 sm:px-4 py-2 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-slate-100 dark:border-slate-800/90 text-[11px]"
              >
                {(
                  [
                    {
                      key: 'details',
                      label: t.studio.deepOptDetailTitle,
                      fetched: hasFetchedDetailsLayer,
                      hasContent: hasSavedDetails,
                    },
                    {
                      key: 'specs',
                      label: t.studio.deepOptSpecsTitle,
                      fetched: hasFetchedSpecsLayer,
                      hasContent: hasSavedSpecs,
                    },
                    {
                      key: 'comments',
                      label: t.studio.deepOptCommentsTitle,
                      fetched: hasFetchedCommentsLayer,
                      hasContent: hasSavedComments,
                    },
                  ] as const
                ).map((layer) => (
                  <span key={layer.key} className="inline-flex items-center gap-1">
                    {layer.fetched ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                    ) : (
                      <Circle className="w-3 h-3 text-slate-300 dark:text-slate-600 shrink-0" />
                    )}
                    <span
                      className={
                        layer.fetched
                          ? 'font-semibold text-slate-800 dark:text-slate-200'
                          : 'font-medium text-slate-400 dark:text-slate-500'
                      }
                    >
                      {layer.label}:
                    </span>
                    <span
                      className={
                        layer.fetched
                          ? layer.hasContent
                            ? 'font-medium text-teal-700 dark:text-teal-300'
                            : 'font-medium text-slate-500 dark:text-slate-400'
                          : 'text-slate-400 dark:text-slate-500'
                      }
                    >
                      {layer.fetched
                        ? layer.hasContent
                          ? t.studio.deepLayerFetched
                          : t.studio.deepLayerFetchedEmpty
                        : t.studio.deepLayerNotFetched}
                    </span>
                  </span>
                ))}
              </div>

              {(hasAnyMetricsData || (hasFetchedDetailsLayer && product.shopName)) && (
                <div className="px-3.5 sm:px-4 py-2.5 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 border-b border-slate-100 dark:border-slate-800/90">
                  {typeof metrics?.salesVolume7d === 'number' &&
                    Number.isFinite(metrics.salesVolume7d) && (
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {formatPeriodLabel(t.studio.analysisMetricSales7d)}
                        </div>
                        <div className="mt-0.5 text-sm font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                          {metrics.salesVolume7d.toLocaleString()}
                          {t.card.unitsSuffix}
                        </div>
                      </div>
                    )}

                  {typeof metrics?.revenueThb7d === 'number' &&
                    Number.isFinite(metrics.revenueThb7d) && (
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {formatPeriodLabel(t.studio.analysisMetricRevenue7d)}
                        </div>
                        <div className="mt-0.5 text-sm font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                          ฿{Math.round(metrics.revenueThb7d).toLocaleString()}
                        </div>
                      </div>
                    )}

                  {typeof metrics?.videoRevenueThb7d === 'number' &&
                    Number.isFinite(metrics.videoRevenueThb7d) && (
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {formatPeriodLabel(t.studio.analysisMetricVideoRev7d)}
                        </div>
                        <div className="mt-0.5 text-sm font-mono-num font-semibold text-teal-700 dark:text-teal-400">
                          ฿{Math.round(metrics.videoRevenueThb7d).toLocaleString()}
                        </div>
                      </div>
                    )}

                  {typeof metrics?.liveRevenueThb7d === 'number' &&
                    Number.isFinite(metrics.liveRevenueThb7d) && (
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {formatPeriodLabel(t.studio.deepMetricLiveRev7d)}
                        </div>
                        <div className="mt-0.5 text-sm font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                          ฿{Math.round(metrics.liveRevenueThb7d).toLocaleString()}
                        </div>
                      </div>
                    )}

                  {typeof metrics?.revenueGrowthRate === 'number' &&
                    Number.isFinite(metrics.revenueGrowthRate) && (
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {t.studio.analysisMetricGrowth}
                        </div>
                        <div
                          className={`mt-0.5 text-sm font-mono-num font-semibold ${
                            metrics.revenueGrowthRate >= 0
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {formatGrowthRate(metrics.revenueGrowthRate)}
                        </div>
                      </div>
                    )}

                  {typeof metrics?.creatorCount === 'number' &&
                    Number.isFinite(metrics.creatorCount) && (
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {t.studio.deepMetricCreators}
                        </div>
                        <div className="mt-0.5 text-sm font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                          {metrics.creatorCount.toLocaleString()}
                        </div>
                      </div>
                    )}

                  {((typeof metrics?.rating === 'number' && Number.isFinite(metrics.rating)) ||
                    (typeof metrics?.reviewCount === 'number' &&
                      Number.isFinite(metrics.reviewCount))) && (
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {t.studio.deepMetricRating}
                      </div>
                      <div className="mt-0.5 text-sm font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                        {typeof metrics?.rating === 'number' ? `${metrics.rating.toFixed(1)} ★` : '—'}
                        {typeof metrics?.reviewCount === 'number' && (
                          <span className="ml-1.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                            ({metrics.reviewCount.toLocaleString()})
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {hasFetchedDetailsLayer && product.shopName && (
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {t.studio.deepMetricShop}
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {product.shopName}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {(hasFetchedDetailsLayer || hasFetchedSpecsLayer || hasFetchedCommentsLayer) && (
                <div className="px-3.5 sm:px-4 py-3 space-y-3 text-xs">
                  {deep.highlights && deep.highlights.length > 0 ? (
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {t.studio.deepHighlightsLabel}
                      </div>
                      <ul className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-slate-600 dark:text-slate-300 list-disc pl-4 leading-relaxed select-text">
                        {deep.highlights.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ) : hasFetchedSpecsLayer ? (
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {t.studio.deepHighlightsLabel}
                      </div>
                      <p className="mt-1 text-slate-500 dark:text-slate-400">
                        {t.studio.deepNoSpecsReturned}
                      </p>
                    </div>
                  ) : null}

                  {hasSavedComments ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {deep.painPoints && deep.painPoints.length > 0 && (
                        <div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            {t.studio.deepPainPointsLabel}
                          </div>
                          <ul className="mt-1.5 space-y-1 text-slate-600 dark:text-slate-300 list-disc pl-4 leading-relaxed select-text">
                            {deep.painPoints.map((pt, i) => (
                              <li key={i}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {deep.usageScenarios && deep.usageScenarios.length > 0 && (
                        <div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            {t.studio.deepUsageLabel}
                          </div>
                          <ul className="mt-1.5 space-y-1 text-slate-600 dark:text-slate-300 list-disc pl-4 leading-relaxed select-text">
                            {deep.usageScenarios.map((u, i) => (
                              <li key={i}>{u}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : hasFetchedCommentsLayer ? (
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {t.studio.deepOptCommentsTitle}
                      </div>
                      <p className="mt-1 text-slate-500 dark:text-slate-400">
                        {t.studio.deepNoCommentsReturned}
                      </p>
                    </div>
                  ) : null}

                  {deep.description ? (
                    <div>
                      <TranslatableProductName
                        as="div"
                        text={t.studio.deepDescLabel}
                        sourceText={deep.description}
                        kind="description"
                        className="inline-block font-semibold text-slate-800 dark:text-slate-200"
                      />
                      <div className="mt-1.5">
                        <TranslatableProductName
                          as="p"
                          text={
                            isDescExpanded || deep.description.length <= 320
                              ? deep.description
                              : `${deep.description.slice(0, 320).trimEnd()}…`
                          }
                          sourceText={deep.description}
                          kind="description"
                          className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line select-text"
                        />
                        {deep.description.length > 320 && (
                          <button
                            type="button"
                            onClick={() => setIsDescExpanded((prev) => !prev)}
                            className="mt-1.5 text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                          >
                            {isDescExpanded ? t.studio.deepShowLess : t.studio.deepShowMore}
                          </button>
                        )}
                      </div>
                    </div>
                  ) : hasFetchedDetailsLayer ? (
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {t.studio.deepDescLabel}
                      </div>
                      <p className="mt-1 text-slate-500 dark:text-slate-400">
                        {t.studio.deepNoDescReturned}
                      </p>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Product-Matched Prompt Suggestions Preview (1-click jump to Prompt Generator or copy) */}
        {overviewPromptSuggestions.length > 0 && (
          <div
            data-testid="product-overview-prompt-suggestions"
            className="mt-4 rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Prompt Suggestions
                  </h3>
                  <span className="text-[11px] font-medium text-teal-700 dark:text-teal-400">
                    · {overviewPromptSuggestions[0].focus.labelMy}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  ဒီ Product နဲ့ ကိုက်ညီမဲ့ Style များကို နှိပ်ပြီး ချက်ချင်း Prompt ထုတ်နိုင်ပါသည်
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveSubpage('prompt_generator');
                  onSubpageChange?.('prompt_generator');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-teal-700 dark:text-teal-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Prompt generator</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              {overviewPromptSuggestions.map((item, idx) => {
                const { style, categoryMeta, reasonMy } = item;
                const num = String(style.number).padStart(2, '0');
                const copyKey = `overview-suggestion-${product.id}-${style.id}`;
                const isCopied = copiedKey === copyKey;

                const dividerClass = [
                  idx > 0 ? 'border-t sm:border-t-0 border-slate-200/70 dark:border-slate-800/80' : '',
                  idx >= 2 ? 'sm:border-t border-slate-200/70 dark:border-slate-800/80' : '',
                  idx % 2 === 1 ? 'sm:border-l border-slate-200/70 dark:border-slate-800/80' : '',
                ].join(' ');

                return (
                  <div
                    key={style.id}
                    className={`relative flex flex-col hover:bg-slate-50/90 dark:hover:bg-slate-800/35 transition-colors ${dividerClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setRequestedPromptStyleId(style.id);
                        setActiveSubpage('prompt_generator');
                        onSubpageChange?.('prompt_generator');
                      }}
                      className={`text-left flex-1 px-4 py-3 ${hasReferenceProductPhoto ? 'pr-11' : ''} flex flex-col gap-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500`}
                    >
                      <div className="flex items-baseline gap-1.5 min-w-0">
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-slate-400 dark:text-slate-500 shrink-0">
                          #{num}
                        </span>
                        <span className="text-[13px] font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {style.name}
                        </span>
                      </div>
                      <span className="text-[11px] font-medium text-teal-700/85 dark:text-teal-400/85 truncate">
                        {categoryMeta.labelEn}
                      </span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                        {reasonMy}
                      </p>
                    </button>

                    {hasReferenceProductPhoto && (
                      <button
                        type="button"
                        onClick={() => {
                          const generated = generateReadyStylePrompt({
                            styleId: style.id,
                            product,
                            hasReferenceImage: true,
                          });
                          if (generated.prompt) {
                            copyText(copyKey, generated.prompt);
                          }
                        }}
                        aria-label={isCopied ? `Copied ${style.name} prompt` : `Copy ${style.name} prompt`}
                        title={isCopied ? 'Copied' : `Copy one-line prompt (${style.name})`}
                        className={`absolute top-2.5 right-2.5 inline-flex items-center justify-center w-7 h-7 rounded-md transition-colors cursor-pointer ${
                          isCopied
                            ? 'bg-emerald-600 text-white'
                            : 'text-slate-400 dark:text-slate-500 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                        }`}
                      >
                        {isCopied ? (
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
        )}

        <AiChatPromptCard product={product} t={t} onNotifyToast={onNotifyToast} />
        </>
      )}

      {/* Subpage 2: Unified Product-Selling Video Idea Advice (AI & Self-Filming Compatible + Auto-Saved History) */}
      {activeSubpage === 'ideas' && (
        <VideoIdeasSection
          productTitle={product.thaiTitle}
          currentIdea={currentIdea}
          savedIdeas={savedIdeas}
          isAnalyzingProduct={isAnalyzingProduct}
          analysisError={analysisError}
          isOffline={isOffline}
          copiedKey={copiedKey}
          t={t}
          onAnalyzeProduct={onAnalyzeProduct}
          onToggleSaveIdea={onToggleSaveIdea}
          onDeleteSavedIdea={onDeleteSavedIdea}
          onCopyText={copyText}
        />
      )}

      {/* Subpage 3: Dedicated Multi-Language TikTok SEO Pack Generator */}
      {activeSubpage === 'seo' && (
        <TikTokSeoPackSection
          productTitle={product.thaiTitle}
          seoPack={tiktokSeoPack}
          savedSeoPacks={savedSeoPacks}
          isGeneratingSeoPack={isGeneratingSeoPack}
          seoPackError={seoPackError}
          isOffline={isOffline}
          copiedKey={copiedKey}
          t={t}
          onGenerateSeoPack={onGenerateSeoPack ?? (async () => {})}
          onDeleteSavedSeoPack={onDeleteSavedSeoPack}
          onCopyText={copyText}
        />
      )}

      {/* Subpage 4: Prompt generator (1100 ready-made + AI custom reference-image styles) */}
      {activeSubpage === 'prompt_generator' && (
        <PromptGeneratorSection
          product={product}
          copiedKey={copiedKey}
          onCopyText={copyText}
          savedStylePrompts={savedStylePrompts}
          onSaveStylePrompt={onSaveStylePrompt}
          onDeleteStylePromptVersion={onDeleteStylePromptVersion}
          externalSelectedStyleId={requestedPromptStyleId}
        />
      )}

      {/* Subpage 5: Myanmar Voiceover Script & Google AI Studio TTS Generator */}
      {activeSubpage === 'voiceover' && (
        <VoiceoverSection
          product={product}
          copiedKey={copiedKey}
          onCopyText={copyText}
          savedVoiceoverScripts={savedVoiceoverScripts}
          onSaveVoiceoverScript={onSaveVoiceoverScript}
          onDeleteVoiceoverScriptVersion={onDeleteVoiceoverScriptVersion}
          onVoiceoverSaved={() => setVoiceoverSavedRevision((prev) => prev + 1)}
        />
      )}

      {/* Subpage 6: Stealth UGC + Story-Driven On-Screen Typing Text Generator */}
      {activeSubpage === 'on_screen_text' && (
        <OnScreenTextSection
          product={product}
          copiedKey={copiedKey}
          onCopyText={copyText}
          onTextSaved={() => setOnScreenTextSavedRevision((prev) => prev + 1)}
        />
      )}

      {/* Busy-State Back / Leave Confirmation Dialog */}
      <BottomSheet
        isOpen={showLeaveConfirm}
        onClose={() => setShowLeaveConfirm(false)}
        historyKey="studio_leave_confirm"
        variant="dialog"
        maxWidthClass="max-w-md"
        labelledBy="leave-busy-title"
        showMobileHandle={false}
      >
        <div
          data-sheet-handle="true"
          className="px-5 pt-4 sm:pt-6 pb-3 flex items-start justify-between gap-3 touch-none"
        >
          <div className="flex items-center gap-2 min-w-0">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <h3
              id="leave-busy-title"
              className="font-display text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              {t.studio.leaveBusyTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowLeaveConfirm(false)}
            aria-label={t.studio.leaveStayBtn}
            className="h-10 w-10 sm:h-8 sm:w-8 inline-flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div
          data-sheet-scroll="true"
          className="flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-6"
        >
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.studio.leaveBusyDesc}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setShowLeaveConfirm(false)}
              className="h-11 sm:h-10 px-4 flex-1 sm:flex-none justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium inline-flex items-center active:scale-[0.98] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {t.studio.leaveStayBtn}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowLeaveConfirm(false);
                onBack();
              }}
              className="h-11 sm:h-10 px-4 flex-1 sm:flex-none justify-center rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 active:scale-[0.98] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <span>{t.studio.leaveConfirmBtn}</span>
            </button>
          </div>
        </div>
      </BottomSheet>

      {/* Manual Copy Fallback Dialog (shown only if browser/WebView blocks auto-clipboard) */}
      <BottomSheet
        isOpen={Boolean(manualCopyFallback)}
        onClose={() => setManualCopyFallback(null)}
        historyKey="studio_manual_copy"
        variant="dialog"
        maxWidthClass="max-w-lg"
        labelledBy="manual-copy-title"
        showMobileHandle={false}
      >
        <div
          data-sheet-handle="true"
          className="px-5 pt-4 sm:pt-5 pb-2.5 flex items-start justify-between gap-3 touch-none"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Copy className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <h3
              id="manual-copy-title"
              className="font-display text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              Prompt Copy ကူးရန်
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setManualCopyFallback(null)}
            aria-label="Close"
            className="h-9 w-9 sm:h-8 sm:w-8 inline-flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div
          data-sheet-scroll="true"
          className="flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-5 space-y-3"
        >
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Browser က Auto-Copy ကို ကန့်သတ်ထားပါတယ်။ အောက်က Prompt ကို Ctrl+C / Cmd+C သို့မဟုတ် Long-Press နှိပ်ပြီး Copy ကူးနိုင်ပါတယ်။
          </p>
          <textarea
            ref={manualCopyTextareaRef}
            readOnly
            value={manualCopyFallback?.text ?? ''}
            onFocus={(e) => {
              e.currentTarget.select();
            }}
            rows={5}
            className="w-full rounded-lg bg-slate-50 dark:bg-[#0D131A] border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-xs font-mono text-slate-900 dark:text-slate-100 leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-500/50"
          />
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                const el = manualCopyTextareaRef.current;
                if (!el) return;
                el.focus();
                el.select();
                el.setSelectionRange(0, el.value.length);
              }}
              className="h-9 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium inline-flex items-center cursor-pointer"
            >
              Select All
            </button>
            <button
              type="button"
              onClick={async () => {
                if (!manualCopyFallback) return;
                const ok = await copyTextToClipboard(manualCopyFallback.text);
                if (ok) {
                  const key = manualCopyFallback.key;
                  setManualCopyFallback(null);
                  setCopiedKey(key);
                  onNotifyToast?.(t.studio.copied, 'neutral');
                  setTimeout(() => {
                    setCopiedKey((current) => (current === key ? null : current));
                  }, 1800);
                } else {
                  const el = manualCopyTextareaRef.current;
                  if (el) {
                    el.focus();
                    el.select();
                    el.setSelectionRange(0, el.value.length);
                  }
                }
              }}
              className="h-9 px-4 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </button>
          </div>
        </div>
      </BottomSheet>

      {/* Mobile / Tablet Floating Scroll-to-Top Action */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 8 }}
            transition={{ duration: 0.16 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t.studio.scrollToTopAria}
            title={t.studio.scrollToTopAria}
            className={`lg:hidden fixed right-4 ${
              isBottomNavHidden
                ? 'bottom-[calc(1rem+env(safe-area-inset-bottom))]'
                : 'bottom-[calc(4.75rem+env(safe-area-inset-bottom))]'
            } z-30 h-11 w-11 rounded-full bg-slate-900/90 dark:bg-slate-100/95 text-white dark:text-slate-950 shadow-lg border border-slate-800/80 dark:border-slate-300/80 backdrop-blur-sm inline-flex items-center justify-center active:scale-95 transition-[bottom,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500`}
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
      </div>
    </motion.div>
  );
}
