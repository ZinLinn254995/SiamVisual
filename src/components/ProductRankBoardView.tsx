import { type RefObject, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpDown,
  ArrowUpRight,
  BarChart3,
  Bookmark,
  Check,
  Filter,
  Layers,
  ListOrdered,
  RefreshCw,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { Translations } from '../i18n';
import { getTikTokShopTotalMarketGmvThb } from '../lib/creatorRankAnalytics';
import { getStudioFallbackImage } from '../lib/media';
import { CreatorRankBoardSection } from './CreatorRankBoardSection';
import { CustomSelect } from './CustomSelect';
import {
  PAGE_BTN_PRIMARY,
  PAGE_BTN_SECONDARY,
  PAGE_SEGMENT_ITEM_ACTIVE,
  PAGE_SEGMENT_ITEM_BASE,
  PAGE_SEGMENT_ITEM_IDLE,
  PAGE_SHELL_CLASS,
  PageHeaderBar,
} from './PageHeaderBar';
import { PaginationBar } from './PaginationBar';
import { TranslatableProductName } from './ProductNameTooltip';
import {
  type ComputedRankProductRow,
  computeRankProductRow,
  filterAndSortRankBoardRows,
  type RankBoardChannelFilter,
  type RankBoardQuickFilter,
  type RankBoardSortKey,
} from '../lib/rankBoardAnalytics';
import type {
  CreatorRankBoardSnapshot,
  KalodataStatus,
  Language,
  ProductItem,
  RankBoardCategoryMarketItem,
  RankBoardCreatorItem,
  RankBoardEntityMode,
  RankBoardSnapshot,
  SearchDateRange,
} from '../types';

export const RANK_BOARD_SYNC_COST = 0.4;
export const CREATOR_RANK_BOARD_SYNC_COST = 0.2;
export type RankBoardSubpage = 'rankings' | 'analytics';
const RANK_BOARD_PAGE_SIZE = 10;

interface ProductRankBoardViewProps {
  snapshot: RankBoardSnapshot | null;
  dateRange: SearchDateRange;
  cachedRanges?: { last7Day: boolean; last30Day: boolean };
  isSyncing: boolean;
  syncError: string | null;
  limitWarning: string | null;
  kalodataStatus: KalodataStatus;
  savedProductIds: Set<string>;
  language: Language;
  nowMs: number;
  initialSubpage?: RankBoardSubpage;
  boardMode?: RankBoardEntityMode;
  onChangeBoardMode?: (next: RankBoardEntityMode) => void;
  creatorSnapshot?: CreatorRankBoardSnapshot | null;
  creatorLiveSearchSnapshot?: CreatorRankBoardSnapshot | null;
  creatorCachedRanges?: { last7Day: boolean; last30Day: boolean };
  isSyncingCreators?: boolean;
  creatorSyncError?: string | null;
  onSyncCreators?: (targetRange?: SearchDateRange) => void;
  onSearchLiveCreators?: (query: string, targetRange?: SearchDateRange) => void;
  onClearCreatorLiveSearch?: () => void;
  savedCreatorIds?: Set<string>;
  onToggleSaveCreator?: (creator: RankBoardCreatorItem) => void;
  onSelectCreator?: (creator: RankBoardCreatorItem) => void;
  locatingRankCreatorId?: string | null;
  onLocateCreatorRank?: (creator: RankBoardCreatorItem, maxPages?: number) => void;
  headerAnchorRef?: RefObject<HTMLElement | null>;
  showCompactBar?: boolean;
  isHeaderHidden?: boolean;
  headerHeight?: number;
  headerSafeTop?: number;
  t: Translations;
  onChangeDateRange: (next: SearchDateRange) => void;
  onSync: (targetRange?: SearchDateRange) => void;
  onOpenConnectPanel: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onToggleSaveProduct: (product: ProductItem) => void;
}

function formatCompactThb(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) return '—';
  const abs = Math.abs(amount);
  if (abs >= 1_000_000_000) return `฿${(amount / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `฿${(amount / 1_000_000).toFixed(1)}M`;
  if (abs >= 10_000) return `฿${(amount / 1_000).toFixed(1)}K`;
  return `฿${Math.round(amount).toLocaleString()}`;
}

function formatCompactCount(count: number | null | undefined): string {
  if (count === null || count === undefined || !Number.isFinite(count)) return '—';
  const abs = Math.abs(count);
  if (abs >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (abs >= 10_000) return `${(count / 1_000).toFixed(1)}K`;
  return Math.round(count).toLocaleString();
}

// Piecewise X-axis mapping for Price (THB) so ฿0–฿600 (Sweet Spot zone) gets 56% of horizontal width
// while higher prices up to ฿2,500+ compress cleanly without cramping the core Thai TikTok Shop range.
const PLOT_LEFT = 54;
const PLOT_RIGHT = 736;
const PLOT_TOP = 18;
const PLOT_BOTTOM = 242;
const PLOT_WIDTH = PLOT_RIGHT - PLOT_LEFT;
const PLOT_HEIGHT = PLOT_BOTTOM - PLOT_TOP;
const MAX_COMM_PLOT = 30;

function mapPriceToX(price: number): number {
  const clamped = Math.max(0, Math.min(2500, price));
  const splitPrice = 600;
  const splitRatio = 0.56;
  const normalized =
    clamped <= splitPrice
      ? (clamped / splitPrice) * splitRatio
      : splitRatio + ((clamped - splitPrice) / (2500 - splitPrice)) * (1 - splitRatio);
  return PLOT_LEFT + normalized * PLOT_WIDTH;
}

function mapCommToY(comm: number): number {
  const clamped = Math.max(0, Math.min(MAX_COMM_PLOT, comm));
  return PLOT_BOTTOM - (clamped / MAX_COMM_PLOT) * PLOT_HEIGHT;
}

function computeDotRadius(revenueThb: number, maxRev: number): number {
  if (maxRev <= 0 || revenueThb <= 0) return 5;
  const ratio = Math.sqrt(Math.min(1, revenueThb / maxRev));
  return Math.round((4.5 + ratio * 8.5) * 10) / 10;
}

export interface ScatterPointTarget {
  id: string;
  cx: number;
  cy: number;
}

export function findNearestScatterPointId(params: {
  clientX: number;
  clientY: number;
  rect: { left: number; width: number; top: number; height: number };
  viewBoxWidth: number;
  viewBoxHeight: number;
  points: ScatterPointTarget[];
  maxScreenRadiusPx?: number;
}): string | null {
  const {
    clientX,
    clientY,
    rect,
    viewBoxWidth,
    viewBoxHeight,
    points,
    maxScreenRadiusPx = 24,
  } = params;
  if (rect.width <= 0 || rect.height <= 0 || points.length === 0) return null;

  let bestId: string | null = null;
  let bestDist = maxScreenRadiusPx;

  for (const pt of points) {
    const screenX = rect.left + (pt.cx / viewBoxWidth) * rect.width;
    const screenY = rect.top + (pt.cy / viewBoxHeight) * rect.height;
    const dist = Math.hypot(clientX - screenX, clientY - screenY);
    if (dist <= bestDist) {
      bestDist = dist;
      bestId = pt.id;
    }
  }
  return bestId;
}

function getScoreBadgeClass(score: number | null): string {
  if (score === null) {
    return 'text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/40';
  }
  if (score >= 78) {
    return 'text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800/80 bg-teal-50/70 dark:bg-teal-950/40';
  }
  if (score >= 60) {
    return 'text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/60 dark:bg-emerald-950/30';
  }
  if (score >= 42) {
    return 'text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/80 bg-amber-50/60 dark:bg-amber-950/30';
  }
  return 'text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50';
}

function getScoreTierSymbol(score: number | null): string {
  if (score === null) return '◌';
  if (score >= 78) return '★';
  if (score >= 60) return '◆';
  if (score >= 42) return '●';
  return '▾';
}

export function ProductRankBoardView({
  snapshot,
  dateRange,
  cachedRanges,
  isSyncing,
  syncError,
  limitWarning,
  kalodataStatus,
  savedProductIds,
  language,
  initialSubpage = 'rankings',
  boardMode: controlledBoardMode,
  onChangeBoardMode,
  creatorSnapshot = null,
  creatorLiveSearchSnapshot = null,
  creatorCachedRanges,
  isSyncingCreators = false,
  creatorSyncError = null,
  onSyncCreators,
  onSearchLiveCreators,
  onClearCreatorLiveSearch,
  savedCreatorIds,
  onToggleSaveCreator,
  onSelectCreator,
  locatingRankCreatorId = null,
  onLocateCreatorRank,
  headerAnchorRef,
  showCompactBar = false,
  isHeaderHidden = false,
  headerHeight = 60,
  headerSafeTop = 0,
  t,
  onChangeDateRange,
  onSync,
  onOpenConnectPanel,
  onSelectProduct,
  onToggleSaveProduct,
}: ProductRankBoardViewProps) {
  const rb = t.rankBoard;
  const [internalBoardMode, setInternalBoardMode] = useState<RankBoardEntityMode>('products');
  const boardMode: RankBoardEntityMode = controlledBoardMode ?? internalBoardMode;
  const isCreatorsMode = boardMode === 'creators';

  function handleBoardModeChange(next: RankBoardEntityMode) {
    if (onChangeBoardMode) {
      onChangeBoardMode(next);
    } else {
      setInternalBoardMode(next);
    }
  }

  // Strictly match displayed data to the selected timeframe so 7d and 30d can never bleed into each other
  const matchingSnapshot =
    snapshot && snapshot.dateRange === dateRange ? snapshot : null;
  const matchingCreatorSnapshot =
    creatorSnapshot && creatorSnapshot.dateRange === dateRange ? creatorSnapshot : null;
  const matchingCreatorLiveSearch =
    creatorLiveSearchSnapshot && creatorLiveSearchSnapshot.dateRange === dateRange
      ? creatorLiveSearchSnapshot
      : null;
  const activePeriodTag = dateRange === 'last30Day' ? '30d' : '7d';
  const activePeriodUpper = dateRange === 'last30Day' ? '30D' : '7D';
  const otherRange: SearchDateRange =
    dateRange === 'last30Day' ? 'last7Day' : 'last30Day';
  const otherPeriodTag = otherRange === 'last30Day' ? '30d' : '7d';
  const hasOtherCachedRange = Boolean(
    cachedRanges?.[otherRange] || (snapshot && snapshot.dateRange === otherRange)
  );
  const hasOtherCreatorCachedRange = Boolean(
    creatorCachedRanges?.[otherRange] || (creatorSnapshot && creatorSnapshot.dateRange === otherRange)
  );
  const activeModeCachedRanges = isCreatorsMode ? creatorCachedRanges : cachedRanges;
  const activeModeIsSyncing = isCreatorsMode ? isSyncingCreators : isSyncing;
  const activeModeHasData = isCreatorsMode
    ? Boolean(matchingCreatorSnapshot || matchingCreatorLiveSearch)
    : Boolean(matchingSnapshot);
  const activeModeHasOtherCached = isCreatorsMode
    ? hasOtherCreatorCachedRange
    : hasOtherCachedRange;
  const periodRevenueLabel = `${activePeriodTag} ${rb.colRevenue}`;
  const periodUnitsLabel = `${activePeriodTag} ${rb.colUnits}`;

  // Scroll-driven compact bar geometry (matches Discover CompactFilterBar 1:1)
  const isCompactVisible = Boolean(showCompactBar && activeModeHasData && !activeModeIsSyncing);
  const dockedY = Math.max(0, headerHeight - headerSafeTop);
  const compactTranslateY = isCompactVisible ? (isHeaderHidden ? 0 : dockedY) : dockedY;

  // Subpage & pagination + cross-filtering state (0 cr — strictly client-side over synced snapshot)
  const [activeSubpage, setActiveSubpage] = useState<RankBoardSubpage>(initialSubpage);
  const [tablePage, setTablePage] = useState<number>(1);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [channelFilter, setChannelFilter] = useState<RankBoardChannelFilter>('all');
  const [quickFilter, setQuickFilter] = useState<RankBoardQuickFilter>('all');
  const [sortBy, setSortBy] = useState<RankBoardSortKey>('rank');
  const [inspectedProductId, setInspectedProductId] = useState<string | null>(null);
  const scatterSvgRef = useRef<SVGSVGElement | null>(null);
  const activeScrubPointerIdRef = useRef<number | null>(null);

  const allComputedRows = useMemo<ComputedRankProductRow[]>(() => {
    if (!matchingSnapshot) return [];
    return matchingSnapshot.products.map((product, idx) => computeRankProductRow(product, idx));
  }, [matchingSnapshot]);

  const selectedCategory = useMemo<RankBoardCategoryMarketItem | null>(() => {
    if (!matchingSnapshot || !selectedCategoryId) return null;
    return matchingSnapshot.categoryMarket.find((c) => c.id === selectedCategoryId) ?? null;
  }, [matchingSnapshot, selectedCategoryId]);

  const quickFilterCounts = useMemo(() => {
    const base = filterAndSortRankBoardRows(allComputedRows, {
      selectedCategory,
      quickFilter: 'all',
      channelFilter,
      searchQuery: '',
      sortBy: 'rank',
    });
    return {
      all: base.length,
      video_proven: base.filter((r) => r.isVideoProven).length,
      high_commission: base.filter((r) => r.commissionRate !== null && r.commissionRate >= 10).length,
      sweet_spot: base.filter((r) => r.isSweetSpot).length,
    };
  }, [allComputedRows, selectedCategory, channelFilter]);

  const filteredRows = useMemo(
    () =>
      filterAndSortRankBoardRows(allComputedRows, {
        selectedCategory,
        quickFilter,
        channelFilter,
        searchQuery: '',
        sortBy,
      }),
    [allComputedRows, selectedCategory, quickFilter, channelFilter, sortBy]
  );

  const totalTablePages = Math.max(1, Math.ceil(filteredRows.length / RANK_BOARD_PAGE_SIZE));
  const safeTablePage = Math.min(tablePage, totalTablePages);
  const pagedRows = useMemo(() => {
    const start = (safeTablePage - 1) * RANK_BOARD_PAGE_SIZE;
    return filteredRows.slice(start, start + RANK_BOARD_PAGE_SIZE);
  }, [filteredRows, safeTablePage]);

  function handleSubpageChange(next: RankBoardSubpage) {
    setActiveSubpage(next);
    if (typeof window !== 'undefined' && window.scrollY > 140) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleTablePageChange(nextPage: number) {
    setTablePage(nextPage);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Scatter matrix rows: only products with verified price & commission
  const scatterRows = useMemo(() => {
    const valid = filteredRows.filter(
      (r) => r.priceThb !== null && r.priceThb > 0 && r.commissionRate !== null
    );
    // Render largest dots first so smaller dots stay clickable on top
    return [...valid].sort((a, b) => b.revenueThb - a.revenueThb);
  }, [filteredRows]);

  const maxRowRevenue = useMemo(
    () => Math.max(1, ...allComputedRows.map((r) => r.revenueThb)),
    [allComputedRows]
  );

  const maxCategoryShare = useMemo(() => {
    if (!matchingSnapshot || matchingSnapshot.categoryMarket.length === 0) return 100;
    return Math.max(1, ...matchingSnapshot.categoryMarket.map((c) => c.marketSharePct));
  }, [matchingSnapshot]);

  // Keep inspector focused on tapped dot or default to top filtered scatter row
  const inspectedRow = useMemo<ComputedRankProductRow | null>(() => {
    if (inspectedProductId) {
      const exact = filteredRows.find((r) => r.product.id === inspectedProductId);
      if (exact) return exact;
    }
    return scatterRows[0] ?? filteredRows[0] ?? null;
  }, [inspectedProductId, filteredRows, scatterRows]);

  const scatterPoints = useMemo<ScatterPointTarget[]>(
    () =>
      scatterRows.map((row) => ({
        id: row.product.id,
        cx: mapPriceToX(row.priceThb ?? 0),
        cy: mapCommToY(row.commissionRate ?? 0),
      })),
    [scatterRows]
  );

  // Paint selected dot last so it always renders cleanly above overlapping bubbles
  const orderedScatterRows = useMemo(() => {
    const selectedId = inspectedRow?.product.id;
    if (!selectedId) return scatterRows;
    const nonSelected = scatterRows.filter((r) => r.product.id !== selectedId);
    const selected = scatterRows.find((r) => r.product.id === selectedId);
    return selected ? [...nonSelected, selected] : scatterRows;
  }, [scatterRows, inspectedRow]);

  function selectNearestDotAtClientPoint(clientX: number, clientY: number) {
    const svg = scatterSvgRef.current;
    if (!svg) return;
    const hitId = findNearestScatterPointId({
      clientX,
      clientY,
      rect: svg.getBoundingClientRect(),
      viewBoxWidth: 760,
      viewBoxHeight: 278,
      points: scatterPoints,
      maxScreenRadiusPx: 24,
    });
    if (hitId) {
      setInspectedProductId((prev) => (prev === hitId ? prev : hitId));
    }
  }

  function handleToggleChannelFilter(channel: Exclude<RankBoardChannelFilter, 'all'>) {
    setChannelFilter((prev) => (prev === channel ? 'all' : channel));
    setTablePage(1);
  }

  // Donut Chart geometry (r = 68, circumference = 2 * pi * 68 ≈ 427.26)
  const donutRadius = 68;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const summary = matchingSnapshot?.marketSummary ?? null;
  const videoPct = summary?.videoSharePct ?? 0;
  const livePct = summary?.liveSharePct ?? 0;
  const shopPct = summary?.shopSharePct ?? 0;

  const videoArc = (videoPct / 100) * donutCircumference;
  const liveArc = (livePct / 100) * donutCircumference;
  const shopArc = Math.max(0, donutCircumference - videoArc - liveArc);

  const dominantChannelMeta = (() => {
    if (!summary) return { label: rb.channelVideo, pct: 0, color: 'text-teal-700 dark:text-teal-400' };
    if (videoPct >= livePct && videoPct >= shopPct) {
      return { label: rb.channelVideo, pct: videoPct, color: 'text-teal-700 dark:text-teal-400' };
    }
    if (livePct >= videoPct && livePct >= shopPct) {
      return { label: rb.channelLive, pct: livePct, color: 'text-indigo-700 dark:text-indigo-400' };
    }
    return { label: rb.channelShop, pct: shopPct, color: 'text-amber-700 dark:text-amber-400' };
  })();

  const sweetX1 = mapPriceToX(100);
  const sweetX2 = mapPriceToX(600);
  const sweetY1 = mapCommToY(MAX_COMM_PLOT);
  const sweetY2 = mapCommToY(10);

  const hasActiveFilters = Boolean(
    selectedCategory || channelFilter !== 'all' || quickFilter !== 'all'
  );

  function handleResetFilters() {
    setSelectedCategoryId(null);
    setChannelFilter('all');
    setQuickFilter('all');
    setTablePage(1);
  }

  function handleToggleCategoryFilter(catId: string) {
    setSelectedCategoryId((prev) => (prev === catId ? null : catId));
    setTablePage(1);
  }

  return (
    <div className={PAGE_SHELL_CLASS}>
      {/* Scroll-Driven Compact Rank Board Header Bar (pushes out TopBar on scroll, matching Discover CompactFilterBar) */}
      {activeModeHasData && (
        <div
          aria-hidden={!isCompactVisible}
          style={{ transform: `translate3d(0, ${compactTranslateY}px, 0)` }}
          className={`fixed top-0 inset-x-0 z-[29] pt-[env(safe-area-inset-top)] h-[calc(52px+env(safe-area-inset-top))] mobile-landscape-compact-bar border-b border-slate-200/85 dark:border-slate-800/90 bg-[#F8FAFC]/95 dark:bg-[#0B1117]/95 backdrop-blur-md transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            isCompactVisible
              ? 'opacity-100 pointer-events-auto shadow-[0_4px_16px_-10px_rgba(15,23,42,0.16)] dark:shadow-[0_4px_16px_-10px_rgba(0,0,0,0.45)]'
              : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="max-w-6xl mx-auto px-3 sm:px-6 h-full flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              {/* Compact Entity Switcher (Products | Creators) */}
              <div
                role="tablist"
                aria-label="Rank Board mode"
                className="inline-flex items-center p-0.5 rounded-lg bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  tabIndex={isCompactVisible ? 0 : -1}
                  aria-selected={!isCreatorsMode}
                  onClick={() => handleBoardModeChange('products')}
                  className={`h-8 px-2.5 rounded-md text-xs font-semibold inline-flex items-center gap-1 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    !isCreatorsMode
                      ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Products</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  tabIndex={isCompactVisible ? 0 : -1}
                  aria-selected={isCreatorsMode}
                  onClick={() => handleBoardModeChange('creators')}
                  className={`h-8 px-2.5 rounded-md text-xs font-semibold inline-flex items-center gap-1 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    isCreatorsMode
                      ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Creators</span>
                </button>
              </div>

              {/* Compact Subpage Switcher (Products mode only) */}
              {!isCreatorsMode && matchingSnapshot && (
                <div
                  role="tablist"
                  aria-label={rb.title}
                  className="hidden sm:inline-flex items-center p-0.5 rounded-lg bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    tabIndex={isCompactVisible ? 0 : -1}
                    aria-selected={activeSubpage === 'rankings'}
                    onClick={() => handleSubpageChange('rankings')}
                    className={`h-8 px-2.5 rounded-md text-xs font-semibold inline-flex items-center gap-1 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      activeSubpage === 'rankings'
                        ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <ListOrdered className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden md:inline">{rb.subpages.rankings}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    tabIndex={isCompactVisible ? 0 : -1}
                    aria-selected={activeSubpage === 'analytics'}
                    onClick={() => handleSubpageChange('analytics')}
                    className={`h-8 px-2.5 rounded-md text-xs font-semibold inline-flex items-center gap-1 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      activeSubpage === 'analytics'
                        ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden md:inline">{rb.subpages.analytics}</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div
                role="group"
                aria-label="Rank Board timeframe"
                className="inline-flex items-center p-0.5 rounded-lg bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80"
              >
                <button
                  type="button"
                  tabIndex={isCompactVisible ? 0 : -1}
                  disabled={activeModeIsSyncing}
                  onClick={() => onChangeDateRange('last7Day')}
                  aria-pressed={dateRange === 'last7Day'}
                  className={`h-8 px-2 sm:px-2.5 rounded-md text-xs font-semibold inline-flex items-center gap-1 transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    dateRange === 'last7Day'
                      ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <span>7d</span>
                  {(activeModeCachedRanges?.last7Day ||
                    (!isCreatorsMode && snapshot?.dateRange === 'last7Day') ||
                    (isCreatorsMode && creatorSnapshot?.dateRange === 'last7Day')) && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400"
                    />
                  )}
                </button>
                <button
                  type="button"
                  tabIndex={isCompactVisible ? 0 : -1}
                  disabled={activeModeIsSyncing}
                  onClick={() => onChangeDateRange('last30Day')}
                  aria-pressed={dateRange === 'last30Day'}
                  className={`h-8 px-2 sm:px-2.5 rounded-md text-xs font-semibold inline-flex items-center gap-1 transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    dateRange === 'last30Day'
                      ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <span>30d</span>
                  {(activeModeCachedRanges?.last30Day ||
                    (!isCreatorsMode && snapshot?.dateRange === 'last30Day') ||
                    (isCreatorsMode && creatorSnapshot?.dateRange === 'last30Day')) && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400"
                    />
                  )}
                </button>
              </div>

              <button
                type="button"
                tabIndex={isCompactVisible ? 0 : -1}
                disabled={activeModeIsSyncing}
                onClick={() =>
                  isCreatorsMode ? onSyncCreators?.(dateRange) : onSync(dateRange)
                }
                className="h-9 px-3 sm:px-3.5 rounded-lg bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 shrink-0 ${activeModeIsSyncing ? 'animate-spin' : ''}`}
                />
                <span>
                  {activeModeIsSyncing
                    ? rb.syncingBtn
                    : activeModeHasData
                      ? `Update ${activePeriodTag}`
                      : `Sync ${activePeriodTag}`}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Unified Opening Toolbar (title-free, consistent across all viewports) */}
      <PageHeaderBar
        anchorRef={headerAnchorRef}
        headerActions={
          <>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto sm:mr-auto min-w-0">
              {/* Primary Entity Switcher: Products | Creators */}
              <div
                role="tablist"
                aria-label="Rank Board mode"
                className="grid grid-cols-2 sm:inline-flex items-center p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 w-full sm:w-auto shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isCreatorsMode}
                  onClick={() => handleBoardModeChange('products')}
                  className={`${PAGE_SEGMENT_ITEM_BASE} sm:px-3 min-w-0 ${
                    !isCreatorsMode ? PAGE_SEGMENT_ITEM_ACTIVE : PAGE_SEGMENT_ITEM_IDLE
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Products</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isCreatorsMode}
                  onClick={() => handleBoardModeChange('creators')}
                  className={`${PAGE_SEGMENT_ITEM_BASE} sm:px-3 min-w-0 ${
                    isCreatorsMode ? PAGE_SEGMENT_ITEM_ACTIVE : PAGE_SEGMENT_ITEM_IDLE
                  }`}
                >
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Creators</span>
                </button>
              </div>

              {/* Products Subpage Switcher (Rankings | Analytics) */}
              {!isCreatorsMode && !isSyncing && matchingSnapshot && summary && (
                <div
                  role="tablist"
                  aria-label={rb.title}
                  className="grid grid-cols-2 sm:inline-flex items-center p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 w-full sm:w-auto shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeSubpage === 'rankings'}
                    onClick={() => handleSubpageChange('rankings')}
                    className={`${PAGE_SEGMENT_ITEM_BASE} sm:px-2.5 md:px-3 min-w-0 ${
                      activeSubpage === 'rankings'
                        ? PAGE_SEGMENT_ITEM_ACTIVE
                        : PAGE_SEGMENT_ITEM_IDLE
                    }`}
                  >
                    <ListOrdered className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{rb.subpages.rankings}</span>
                    <span className="font-mono-num tabular-nums text-[11px] opacity-75 shrink-0">
                      ({filteredRows.length})
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeSubpage === 'analytics'}
                    onClick={() => handleSubpageChange('analytics')}
                    className={`${PAGE_SEGMENT_ITEM_BASE} sm:px-2.5 md:px-3 min-w-0 ${
                      activeSubpage === 'analytics'
                        ? PAGE_SEGMENT_ITEM_ACTIVE
                        : PAGE_SEGMENT_ITEM_IDLE
                    }`}
                  >
                    <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{rb.subpages.analytics}</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto sm:ml-auto shrink-0">
              <div
                role="group"
                aria-label="Rank Board timeframe"
                className="grid grid-cols-2 sm:inline-flex items-center p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shrink-0"
              >
                <button
                  type="button"
                  disabled={activeModeIsSyncing}
                  onClick={() => onChangeDateRange('last7Day')}
                  aria-pressed={dateRange === 'last7Day'}
                  className={`${PAGE_SEGMENT_ITEM_BASE} sm:px-2.5 md:px-3 ${
                    dateRange === 'last7Day' ? PAGE_SEGMENT_ITEM_ACTIVE : PAGE_SEGMENT_ITEM_IDLE
                  }`}
                >
                  <span>7d</span>
                  {(activeModeCachedRanges?.last7Day ||
                    (!isCreatorsMode && snapshot?.dateRange === 'last7Day') ||
                    (isCreatorsMode && creatorSnapshot?.dateRange === 'last7Day')) && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400"
                    />
                  )}
                </button>
                <button
                  type="button"
                  disabled={activeModeIsSyncing}
                  onClick={() => onChangeDateRange('last30Day')}
                  aria-pressed={dateRange === 'last30Day'}
                  className={`${PAGE_SEGMENT_ITEM_BASE} sm:px-2.5 md:px-3 ${
                    dateRange === 'last30Day' ? PAGE_SEGMENT_ITEM_ACTIVE : PAGE_SEGMENT_ITEM_IDLE
                  }`}
                >
                  <span>30d</span>
                  {(activeModeCachedRanges?.last30Day ||
                    (!isCreatorsMode && snapshot?.dateRange === 'last30Day') ||
                    (isCreatorsMode && creatorSnapshot?.dateRange === 'last30Day')) && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400"
                    />
                  )}
                </button>
              </div>

              {!kalodataStatus.connected && !activeModeHasData && !activeModeHasOtherCached ? (
                <button
                  type="button"
                  onClick={onOpenConnectPanel}
                  className="flex-1 sm:flex-initial h-11 sm:h-10 px-4 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  {t.nav.connectApiShort}
                </button>
              ) : (
                <button
                  type="button"
                  disabled={activeModeIsSyncing}
                  onClick={() =>
                    isCreatorsMode ? onSyncCreators?.(dateRange) : onSync(dateRange)
                  }
                  className={`${PAGE_BTN_PRIMARY} sm:px-3.5 md:px-4 flex-1 sm:flex-initial`}
                >
                  <RefreshCw
                    className={`w-4 h-4 shrink-0 ${activeModeIsSyncing ? 'animate-spin' : ''}`}
                  />
                  <span>
                    {activeModeIsSyncing
                      ? rb.syncingBtn
                      : activeModeHasData
                        ? `Update ${activePeriodTag}`
                        : `Sync ${activePeriodTag}`}
                  </span>
                </button>
              )}
            </div>
          </>
        }
        footerSlot={
          !isCreatorsMode &&
          ((syncError && !isSyncing) ||
            (activeSubpage === 'analytics' && hasActiveFilters && matchingSnapshot)) ? (
            <div className="space-y-2">
              {syncError && !isSyncing && (
                <div className="px-3.5 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300">
                  {syncError}
                </div>
              )}
              {activeSubpage === 'analytics' && hasActiveFilters && matchingSnapshot && !isSyncing && (
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => handleSubpageChange('rankings')}
                    className={PAGE_BTN_PRIMARY}
                  >
                    <span>{rb.subpages.viewFilteredBtn(filteredRows.length)}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              )}
            </div>
          ) : undefined
        }
      />

      {/* Creators Mode Body */}
      {isCreatorsMode && (
        <CreatorRankBoardSection
          snapshot={creatorSnapshot}
          liveSearchSnapshot={creatorLiveSearchSnapshot}
          dateRange={dateRange}
          hasOtherCachedRange={hasOtherCreatorCachedRange}
          isSyncing={isSyncingCreators}
          syncError={creatorSyncError}
          kalodataStatus={kalodataStatus}
          totalMarketGmvThb={getTikTokShopTotalMarketGmvThb(matchingSnapshot)}
          onSyncMarketGmv={(range) => onSync(range ?? dateRange)}
          onSyncCreators={onSyncCreators}
          t={t}
          savedCreatorIds={savedCreatorIds}
          onToggleSaveCreator={onToggleSaveCreator}
          onSelectCreator={onSelectCreator}
          locatingRankCreatorId={locatingRankCreatorId}
          onLocateCreatorRank={onLocateCreatorRank}
          onSearchLiveCreators={(q, range) => onSearchLiveCreators?.(q, range)}
          onClearLiveSearch={() => onClearCreatorLiveSearch?.()}
        />
      )}

      {/* Products Mode: Empty State */}
      {!isCreatorsMode && !isSyncing && !matchingSnapshot && !hasOtherCachedRange && (
        <section className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 px-6 py-12 max-w-md mx-auto text-center mt-4">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {!kalodataStatus.connected ? rb.connectPromptNote : rb.emptyTitle}
          </p>
        </section>
      )}

      {/* Products Mode: Unsynced Timeframe State */}
      {!isCreatorsMode && !isSyncing && !matchingSnapshot && hasOtherCachedRange && (
        <section className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 px-6 py-12 max-w-md mx-auto text-center mt-4">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {`No ${activePeriodTag} Rank Board data yet.`}
          </p>
        </section>
      )}

      {/* Products Mode: Loading Skeleton State (1:1 Executive Dashboard structure) */}
      {!isCreatorsMode && isSyncing && (
        <div className="space-y-4" aria-busy="true" aria-live="polite">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {[1, 2, 3, 4].map((slot) => (
              <div
                key={slot}
                className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/80 dark:border-slate-800 p-4 space-y-3"
              >
                <div className="h-3 w-28 rounded bg-slate-200/70 dark:bg-slate-800 animate-pulse" />
                <div className="h-7 w-24 rounded bg-slate-200/80 dark:bg-slate-800 animate-pulse" />
                <div className="h-1.5 w-full rounded bg-slate-200/60 dark:bg-slate-800/70 animate-pulse" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 h-72 rounded-2xl bg-white dark:bg-[#131B24] border border-slate-200/80 dark:border-slate-800 animate-pulse" />
            <div className="lg:col-span-7 h-72 rounded-2xl bg-white dark:bg-[#131B24] border border-slate-200/80 dark:border-slate-800 animate-pulse" />
          </div>
          <div className="h-80 rounded-2xl bg-white dark:bg-[#131B24] border border-slate-200/80 dark:border-slate-800 animate-pulse" />
        </div>
      )}

      {/* Products Mode: Executive Dashboard Body */}
      {!isCreatorsMode && !isSyncing && matchingSnapshot && summary && (
        <div className="space-y-3.5">
          {/* 1. 4-Column Market KPI Strip */}
          <section
            aria-label="Market summary KPIs"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
          >
            {/* KPI 1: Top 100 Total GMV */}
            <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3 flex flex-col justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {`${rb.kpiGmvTitle} · ${activePeriodUpper}`}
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {formatCompactThb(summary.totalRevenueThb)}
              </div>
            </div>

            {/* KPI 2: Total Units Sold */}
            <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3 flex flex-col justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {`${rb.kpiUnitsTitle} · ${activePeriodUpper}`}
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {formatCompactCount(summary.totalSalesVolume)}
              </div>
            </div>

            {/* KPI 3: Short Video Share */}
            <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3 flex flex-col justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {rb.kpiVideoShareTitle}
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-lg sm:text-xl font-bold tracking-tight text-teal-700 dark:text-teal-400">
                {summary.videoSharePct.toFixed(1)}%
              </div>
            </div>

            {/* KPI 4: Avg Commission */}
            <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3 flex flex-col justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {rb.kpiAvgCommTitle}
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {summary.avgCommissionRate !== null ? `${summary.avgCommissionRate.toFixed(1)}%` : '—'}
              </div>
            </div>
          </section>

          {activeSubpage === 'analytics' && (
            <>
              {/* 2. Analytics Row 1: Channel Split Donut (Left) + Category Market Share Progress Bars (Right) */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
            {/* Left Card: Channel Revenue Split */}
            <div className="lg:col-span-5 rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3.5 sm:p-4 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                  {rb.channelSectionTitle}
                </h2>

                {/* Interactive SVG Donut + Center Readout */}
                <div className="mt-3 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-3.5">
                  <div className="relative w-40 h-40 sm:w-44 sm:h-44 shrink-0">
                    <svg
                      viewBox="0 0 180 180"
                      className="w-full h-full -rotate-90"
                      role="img"
                      aria-label={rb.channelSectionTitle}
                    >
                      <circle
                        cx="90"
                        cy="90"
                        r={donutRadius}
                        fill="none"
                        strokeWidth="18"
                        className="stroke-slate-100 dark:stroke-slate-800/90"
                      />
                      {videoPct > 0 && (
                        <circle
                          cx="90"
                          cy="90"
                          r={donutRadius}
                          fill="none"
                          strokeWidth={channelFilter === 'video' ? 22 : 18}
                          strokeDasharray={`${videoArc} ${donutCircumference}`}
                          strokeDashoffset={0}
                          onClick={() => handleToggleChannelFilter('video')}
                          className="stroke-teal-600 dark:stroke-teal-400 transition-all duration-200 cursor-pointer"
                        />
                      )}
                      {livePct > 0 && (
                        <circle
                          cx="90"
                          cy="90"
                          r={donutRadius}
                          fill="none"
                          strokeWidth={channelFilter === 'live' ? 22 : 18}
                          strokeDasharray={`${liveArc} ${donutCircumference}`}
                          strokeDashoffset={-videoArc}
                          onClick={() => handleToggleChannelFilter('live')}
                          className="stroke-indigo-600 dark:stroke-indigo-400 transition-all duration-200 cursor-pointer"
                        />
                      )}
                      {shopPct > 0 && (
                        <circle
                          cx="90"
                          cy="90"
                          r={donutRadius}
                          fill="none"
                          strokeWidth={channelFilter === 'shop' ? 22 : 18}
                          strokeDasharray={`${shopArc} ${donutCircumference}`}
                          strokeDashoffset={-(videoArc + liveArc)}
                          onClick={() => handleToggleChannelFilter('shop')}
                          className="stroke-amber-500 dark:stroke-amber-400 transition-all duration-200 cursor-pointer"
                        />
                      )}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-6">
                      <span className="text-[10px] leading-tight font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate max-w-[82px]">
                        {rb.channelDominantLabel}
                      </span>
                      <span
                        className={`font-mono-num tabular-nums text-base sm:text-lg leading-tight font-bold mt-0.5 ${dominantChannelMeta.color}`}
                      >
                        {dominantChannelMeta.pct.toFixed(1)}%
                      </span>
                      <span className="text-[11px] leading-tight font-medium text-slate-600 dark:text-slate-300 truncate max-w-[86px] mt-0.5">
                        {dominantChannelMeta.label}
                      </span>
                    </div>
                  </div>

                  {/* Clickable Channel Rows */}
                  <div className="flex-1 w-full space-y-1.5">
                    {(
                      [
                        {
                          key: 'video' as const,
                          label: rb.channelVideo,
                          rev: summary.videoRevenueThb,
                          pct: videoPct,
                          dotClass: 'bg-teal-600 dark:bg-teal-400',
                          barClass: 'bg-teal-600 dark:bg-teal-400',
                          activeRing:
                            'border-teal-500/80 bg-teal-50/60 dark:bg-teal-950/35',
                        },
                        {
                          key: 'live' as const,
                          label: rb.channelLive,
                          rev: summary.liveRevenueThb,
                          pct: livePct,
                          dotClass: 'bg-indigo-600 dark:bg-indigo-400',
                          barClass: 'bg-indigo-600 dark:bg-indigo-400',
                          activeRing:
                            'border-indigo-500/80 bg-indigo-50/60 dark:bg-indigo-950/35',
                        },
                        {
                          key: 'shop' as const,
                          label: rb.channelShop,
                          rev: summary.shopRevenueThb,
                          pct: shopPct,
                          dotClass: 'bg-amber-500 dark:bg-amber-400',
                          barClass: 'bg-amber-500 dark:bg-amber-400',
                          activeRing:
                            'border-amber-500/80 bg-amber-50/60 dark:bg-amber-950/35',
                        },
                      ] as const
                    ).map((ch) => {
                      const isSelected = channelFilter === ch.key;
                      return (
                        <button
                          key={ch.key}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleToggleChannelFilter(ch.key)}
                          className={`w-full text-left p-2 rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                            isSelected
                              ? ch.activeRing
                              : 'border-slate-200/75 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="inline-flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                              <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${ch.dotClass}`} />
                              <span>{ch.label}</span>
                            </span>
                            <span className="font-mono-num tabular-nums font-semibold text-slate-900 dark:text-white">
                              {ch.pct.toFixed(1)}%
                            </span>
                          </div>
                          <div className="mt-1 flex items-center gap-2">
                            <div className="flex-1 h-1 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${ch.barClass} transition-all duration-300`}
                                style={{ width: `${Math.min(100, ch.pct)}%` }}
                              />
                            </div>
                            <span className="font-mono-num tabular-nums text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                              {formatCompactThb(ch.rev)}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card: Category Market Share Breakdown (No Nested Scroll) */}
            <div className="lg:col-span-7 rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3.5 sm:p-4 flex flex-col justify-between">
              {(() => {
                const topCategories = matchingSnapshot.categoryMarket.slice(0, 10);
                const barPalette = [
                  'bg-teal-600 dark:bg-teal-400',
                  'bg-sky-600 dark:bg-sky-400',
                  'bg-indigo-500 dark:bg-indigo-400',
                  'bg-amber-500 dark:bg-amber-400',
                  'bg-emerald-600 dark:bg-emerald-400',
                  'bg-slate-400 dark:bg-slate-500',
                ];
                const totalDisplayedShare = topCategories.reduce(
                  (acc, item) => acc + Math.max(0, item.marketSharePct),
                  0
                );
                const otherSharePct = Math.max(0, 100 - totalDisplayedShare);

                return (
                  <div>
                    {/* Header Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2 min-w-0">
                        <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {rb.categorySectionTitle}
                        </h2>
                        {topCategories.length > 0 && (
                          <span className="font-mono-num tabular-nums text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                            Top {topCategories.length}
                          </span>
                        )}
                      </div>

                      {selectedCategory && (
                        <button
                          type="button"
                          onClick={() => setSelectedCategoryId(null)}
                          className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                        >
                          {rb.clearAllFilters}
                        </button>
                      )}
                    </div>

                    {/* Stacked Proportional Market Share Strip */}
                    {topCategories.length > 0 && (
                      <div
                        aria-hidden="true"
                        className="mt-3 h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800/90 overflow-hidden flex gap-0.5 p-0.5"
                      >
                        {topCategories.map((cat, idx) => {
                          const colorClass = barPalette[Math.min(idx, barPalette.length - 1)];
                          const isSelected = selectedCategoryId === cat.id;
                          const isDimmed = Boolean(selectedCategoryId && !isSelected);
                          const widthPct =
                            totalDisplayedShare > 0
                              ? Math.max(
                                  1.5,
                                  (cat.marketSharePct /
                                    Math.max(100, totalDisplayedShare)) *
                                    100
                                )
                              : 0;
                          return (
                            <div
                              key={cat.id}
                              style={{ width: `${widthPct}%` }}
                              className={`h-full first:rounded-l-full last:rounded-r-full transition-opacity duration-200 ${colorClass} ${
                                isDimmed ? 'opacity-25' : 'opacity-100'
                              }`}
                            />
                          );
                        })}
                        {otherSharePct >= 1 && (
                          <div
                            style={{ width: `${otherSharePct}%` }}
                            className={`h-full last:rounded-r-full bg-slate-300/70 dark:bg-slate-700/70 transition-opacity duration-200 ${
                              selectedCategoryId ? 'opacity-20' : 'opacity-100'
                            }`}
                          />
                        )}
                      </div>
                    )}

                    {/* Clean 2-Column Category Grid (No Nested Scroll) */}
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {topCategories.map((cat, idx) => {
                        const isSelected = selectedCategoryId === cat.id;
                        const isDimmed = Boolean(selectedCategoryId && !isSelected);
                        const accentBar = barPalette[Math.min(idx, barPalette.length - 1)];
                        const relativeWidth = Math.max(
                          5,
                          Math.min(100, (cat.marketSharePct / maxCategoryShare) * 100)
                        );

                        return (
                          <button
                            key={cat.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleToggleCategoryFilter(cat.id)}
                            className={`group w-full text-left px-3 py-2 rounded-lg border transition-all duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                              isSelected
                                ? 'border-teal-500/90 bg-teal-50/70 dark:bg-teal-950/40'
                                : 'border-slate-200/70 dark:border-slate-800/90 bg-slate-50/45 dark:bg-slate-900/35 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/45'
                            } ${isDimmed ? 'opacity-65 hover:opacity-100' : ''}`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span
                                  aria-hidden="true"
                                  className={`w-2 h-2 rounded-xs shrink-0 ${accentBar}`}
                                />
                                <span className="font-mono-num tabular-nums text-[11px] font-medium text-slate-400 dark:text-slate-500 shrink-0">
                                  {idx + 1}.
                                </span>
                                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                                  {cat.label[language]}
                                </span>
                                {isSelected && (
                                  <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                                )}
                              </div>
                              <span className="font-mono-num tabular-nums text-xs font-bold text-slate-900 dark:text-white shrink-0">
                                {cat.marketSharePct.toFixed(1)}%
                              </span>
                            </div>

                            <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200/70 dark:bg-slate-800 overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  isSelected ? 'bg-teal-600 dark:bg-teal-400' : accentBar
                                }`}
                                style={{ width: `${relativeWidth}%` }}
                              />
                            </div>

                            <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                              <span className="truncate">
                                {cat.revenueThb !== null ? formatCompactThb(cat.revenueThb) : '—'}
                              </span>
                              <span className="whitespace-nowrap shrink-0">
                                {rb.categoryTop100Count(cat.productCountInTop100)}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {selectedCategory && (
                <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-medium text-teal-700 dark:text-teal-400 truncate">
                    <Layers className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{selectedCategory.label[language]}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCategoryId(null)}
                    className="font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    {rb.clearAllFilters}
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* 3. Analytics Row 2: Full-Width Price × Commission Opportunity Matrix */}
          <section className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3.5 sm:p-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                {rb.matrixSectionTitle}
              </h2>
              {/* Compact Semantic Legend */}
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-600 dark:bg-teal-400" />
                  <span>{rb.matrixLegendVideo}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                  <span>{rb.matrixLegendLive}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-500 dark:bg-slate-400" />
                  <span>{rb.matrixLegendOther}</span>
                </span>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
              {/* Interactive SVG Scatter Plot (SVG-level coordinate matching & drag scrubbing) */}
              <div className="lg:col-span-8 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0E151D] p-2 overflow-hidden">
                <svg
                  ref={scatterSvgRef}
                  viewBox="0 0 760 278"
                  onPointerDown={(e) => {
                    if (e.pointerType === 'mouse' && e.button !== 0) return;
                    activeScrubPointerIdRef.current = e.pointerId;
                    try {
                      e.currentTarget.setPointerCapture(e.pointerId);
                    } catch {
                      // ignore unsupported capture
                    }
                    selectNearestDotAtClientPoint(e.clientX, e.clientY);
                  }}
                  onPointerMove={(e) => {
                    if (
                      activeScrubPointerIdRef.current === e.pointerId ||
                      e.pointerType === 'mouse'
                    ) {
                      selectNearestDotAtClientPoint(e.clientX, e.clientY);
                    }
                  }}
                  onPointerUp={(e) => {
                    if (activeScrubPointerIdRef.current === e.pointerId) {
                      activeScrubPointerIdRef.current = null;
                      try {
                        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                          e.currentTarget.releasePointerCapture(e.pointerId);
                        }
                      } catch {
                        // ignore
                      }
                    }
                  }}
                  onPointerCancel={(e) => {
                    if (activeScrubPointerIdRef.current === e.pointerId) {
                      activeScrubPointerIdRef.current = null;
                    }
                  }}
                  className="w-full h-auto block select-none touch-none cursor-crosshair"
                  role="img"
                  aria-label={rb.matrixSectionTitle}
                >
                  {/* Sweet Spot Shaded Zone (฿100–฿600 & ≥10% Comm) */}
                  <rect
                    x={sweetX1}
                    y={sweetY1}
                    width={sweetX2 - sweetX1}
                    height={sweetY2 - sweetY1}
                    rx={6}
                    className="fill-teal-500/10 dark:fill-teal-400/10 stroke-teal-600/45 dark:stroke-teal-400/45"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={sweetX1 + 8}
                    y={sweetY1 + 15}
                    className="fill-teal-700 dark:fill-teal-300 text-[10px] font-semibold"
                  >
                    ★ {rb.matrixSweetSpotLabel}
                  </text>

                  {/* Horizontal Gridlines & Y-Axis (Commission %) */}
                  {[0, 10, 20, 30].map((commTick) => {
                    const y = mapCommToY(commTick);
                    return (
                      <g key={commTick}>
                        <line
                          x1={PLOT_LEFT}
                          x2={PLOT_RIGHT}
                          y1={y}
                          y2={y}
                          className="stroke-slate-200 dark:stroke-slate-800"
                          strokeWidth="1"
                        />
                        <text
                          x={PLOT_LEFT - 8}
                          y={y + 3.5}
                          textAnchor="end"
                          className="fill-slate-500 dark:fill-slate-400 font-mono-num text-[10px]"
                        >
                          {commTick === 30 ? '30%+' : `${commTick}%`}
                        </text>
                      </g>
                    );
                  })}

                  {/* Vertical Gridlines & X-Axis (Price THB) */}
                  {[0, 100, 300, 600, 1200, 2500].map((priceTick) => {
                    const x = mapPriceToX(priceTick);
                    return (
                      <g key={priceTick}>
                        <line
                          x1={x}
                          x2={x}
                          y1={PLOT_TOP}
                          y2={PLOT_BOTTOM}
                          className="stroke-slate-200/80 dark:stroke-slate-800/80"
                          strokeWidth="1"
                          strokeDasharray={priceTick === 0 ? undefined : '2 3'}
                        />
                        <text
                          x={x}
                          y={PLOT_BOTTOM + 16}
                          textAnchor="middle"
                          className="fill-slate-500 dark:fill-slate-400 font-mono-num text-[10px]"
                        >
                          {priceTick === 2500
                            ? '฿2.5K+'
                            : priceTick >= 1000
                              ? `฿${(priceTick / 1000).toFixed(1)}K`
                              : `฿${priceTick}`}
                        </text>
                      </g>
                    );
                  })}

                  {/* Axis Titles */}
                  <text
                    x={(PLOT_LEFT + PLOT_RIGHT) / 2}
                    y={273}
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400 text-[10px] font-medium"
                  >
                    {rb.matrixAxisPrice}
                  </text>
                  <text
                    x={13}
                    y={(PLOT_TOP + PLOT_BOTTOM) / 2}
                    textAnchor="middle"
                    transform={`rotate(-90 13 ${(PLOT_TOP + PLOT_BOTTOM) / 2})`}
                    className="fill-slate-500 dark:fill-slate-400 text-[10px] font-medium"
                  >
                    {rb.matrixAxisComm}
                  </text>

                  {/* Product Bubbles */}
                  {orderedScatterRows.map((row) => {
                    const cx = mapPriceToX(row.priceThb ?? 0);
                    const cy = mapCommToY(row.commissionRate ?? 0);
                    const r = computeDotRadius(row.revenueThb, maxRowRevenue);
                    const isSelected = inspectedRow?.product.id === row.product.id;
                    const displayR = isSelected ? r + 2.5 : r;

                    const fillClass = isSelected
                      ? row.dominantChannel === 'video'
                        ? 'fill-teal-500 dark:fill-teal-300'
                        : row.dominantChannel === 'live'
                          ? 'fill-indigo-500 dark:fill-indigo-300'
                          : 'fill-slate-700 dark:fill-slate-100'
                      : row.dominantChannel === 'video'
                        ? 'fill-teal-600/75 dark:fill-teal-400/75'
                        : row.dominantChannel === 'live'
                          ? 'fill-indigo-600/75 dark:fill-indigo-400/75'
                          : 'fill-slate-500/70 dark:fill-slate-400/70';

                    return (
                      <g
                        key={row.product.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`#${row.rank} ${row.product.thaiTitle}`}
                        aria-pressed={isSelected}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setInspectedProductId(row.product.id);
                          }
                        }}
                        className="cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-500"
                      >
                        {isSelected && (
                          <>
                            <circle
                              cx={cx}
                              cy={cy}
                              r={displayR + 7.5}
                              fill="none"
                              strokeWidth="3"
                              className="stroke-teal-500/30 dark:stroke-teal-300/30"
                            />
                            <circle
                              cx={cx}
                              cy={cy}
                              r={displayR + 4}
                              fill="none"
                              strokeWidth="2"
                              className="stroke-slate-900 dark:stroke-white"
                            />
                          </>
                        )}
                        <circle
                          cx={cx}
                          cy={cy}
                          r={displayR}
                          className={`${fillClass} stroke-white dark:stroke-[#0E151D] transition-all duration-150`}
                          strokeWidth={isSelected ? 2 : 1}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Right Panel: Selected Product Inspector Card */}
              <div className="lg:col-span-4 rounded-xl border border-slate-200/85 dark:border-slate-800 bg-slate-50/40 dark:bg-[#0E151D] p-3 flex flex-col justify-between">
                {inspectedRow ? (
                  <>
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono-num font-bold text-teal-700 dark:text-teal-400">
                          Rank #{inspectedRow.rank}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {language === 'my'
                            ? inspectedRow.categoryNameMy
                            : inspectedRow.categoryNameEn}
                        </span>
                      </div>

                      <div className="mt-2 flex items-start gap-2.5">
                        <img
                          src={
                            inspectedRow.product.imageUrl ||
                            getStudioFallbackImage(inspectedRow.product.category)
                          }
                          alt={inspectedRow.product.thaiTitle}
                          className="w-14 h-14 rounded-lg object-cover border border-slate-200/80 dark:border-slate-700/80 shrink-0 bg-slate-100 dark:bg-slate-800"
                        />
                        <div className="min-w-0">
                          <TranslatableProductName
                            as="h3"
                            text={inspectedRow.product.thaiTitle}
                            product={inspectedRow.product}
                            className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 line-clamp-2 leading-snug"
                          />
                          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {inspectedRow.product.shopName}
                          </p>
                        </div>
                      </div>

                      {/* Inspector Key Numbers */}
                      <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2 rounded-lg bg-white dark:bg-[#131B24] border border-slate-200/75 dark:border-slate-800">
                          <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {periodRevenueLabel}
                          </div>
                          <div className="mt-0.5 font-mono-num tabular-nums font-bold text-slate-900 dark:text-white">
                            {formatCompactThb(inspectedRow.revenueThb)}
                          </div>
                        </div>
                        <div className="p-2 rounded-lg bg-white dark:bg-[#131B24] border border-slate-200/75 dark:border-slate-800">
                          <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {rb.colPrice}
                          </div>
                          <div className="mt-0.5 font-mono-num tabular-nums font-bold text-slate-900 dark:text-white">
                            {inspectedRow.priceThb !== null
                              ? `฿${Math.round(inspectedRow.priceThb).toLocaleString()}`
                              : '—'}
                          </div>
                        </div>
                        <div className="p-2 rounded-lg bg-white dark:bg-[#131B24] border border-slate-200/75 dark:border-slate-800">
                          <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {rb.colCommission}
                          </div>
                          <div className="mt-0.5 font-mono-num tabular-nums font-bold text-teal-700 dark:text-teal-400">
                            {inspectedRow.commissionRate !== null
                              ? `${inspectedRow.commissionRate}%`
                              : '—'}
                          </div>
                        </div>
                        <div className="p-2 rounded-lg bg-white dark:bg-[#131B24] border border-slate-200/75 dark:border-slate-800">
                          <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {rb.colPayout}
                          </div>
                          <div className="mt-0.5 font-mono-num tabular-nums font-bold text-emerald-700 dark:text-emerald-400">
                            {inspectedRow.payoutThb !== null
                              ? `฿${Math.round(inspectedRow.payoutThb).toLocaleString()}`
                              : '—'}
                          </div>
                        </div>
                      </div>

                      {/* Mini Stacked Channel Mix Bar */}
                      <div className="mt-2.5">
                        <div className="flex items-center justify-between text-[11px] font-mono-num text-slate-500 dark:text-slate-400">
                          <span>V {inspectedRow.videoSharePct.toFixed(0)}%</span>
                          <span>L {inspectedRow.liveSharePct.toFixed(0)}%</span>
                          <span>S {inspectedRow.shopSharePct.toFixed(0)}%</span>
                        </div>
                        <div className="mt-1 h-1.5 w-full rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden flex">
                          <div
                            className="h-full bg-teal-600 dark:bg-teal-400"
                            style={{ width: `${inspectedRow.videoSharePct}%` }}
                          />
                          <div
                            className="h-full bg-indigo-600 dark:bg-indigo-400"
                            style={{ width: `${inspectedRow.liveSharePct}%` }}
                          />
                          <div
                            className="h-full bg-amber-500 dark:bg-amber-400"
                            style={{ width: `${inspectedRow.shopSharePct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(inspectedRow.product)}
                      className="mt-3 h-9 w-full rounded-lg bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                    >
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>{rb.matrixOpenStudioBtn}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-center p-4 text-xs text-slate-500 dark:text-slate-400">
                    {rb.matrixInspectorEmpty}
                  </div>
                )}
              </div>
            </div>
          </section>
            </>
          )}

          {/* 4. Ranked Product Leaderboard Table (Rankings Subpage) */}
          {activeSubpage === 'rankings' && (
          <section className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden">
            {/* Table Quick Filters & Mobile Sort (Split-Deck Editorial Toolbar matching DiscoveryFilterBar) */}
            <div className="border-b border-slate-200/80 dark:border-slate-800">
              <div className="flex flex-col lg:flex-row lg:items-stretch lg:justify-between divide-y divide-slate-100 dark:divide-slate-800/85 lg:divide-y-0 lg:gap-4 lg:px-4">
                {/* Band 1: Editorial Underline Filter Tabs */}
                <div
                  role="group"
                  aria-label="Quick rank filters"
                  className="flex items-center gap-0.5 sm:gap-1.5 lg:gap-5 overflow-x-auto no-scrollbar touch-pan-x overscroll-x-contain px-2 sm:px-3.5 lg:px-0 min-w-0"
                >
                  {(
                    [
                      { key: 'all' as const, label: rb.filterAll },
                      { key: 'video_proven' as const, label: rb.filterVideoProven },
                      { key: 'high_commission' as const, label: rb.filterHighComm },
                      { key: 'sweet_spot' as const, label: rb.filterSweetSpot },
                    ] as const
                  ).map((opt) => {
                    const isSelected = quickFilter === opt.key;
                    const itemCount = quickFilterCounts[opt.key];
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setQuickFilter(opt.key);
                          setTablePage(1);
                        }}
                        className={`relative h-11 lg:h-12 px-2.5 sm:px-3 lg:px-0.5 inline-flex items-center gap-1.5 text-xs sm:text-[13px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 ${
                          isSelected
                            ? 'text-slate-900 dark:text-white font-semibold'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 font-medium'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span
                          className={`font-mono-num tabular-nums text-[11px] ${
                            isSelected
                              ? 'text-teal-700 dark:text-teal-400 font-semibold'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {itemCount}
                        </span>
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-2 sm:inset-x-2.5 lg:inset-x-0 bottom-0 h-[2px] rounded-full bg-teal-600 dark:bg-teal-400"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Band 2: Mobile Sort, Reset & Active Cross-Filter Context */}
                <div className="px-2.5 sm:px-3.5 lg:px-0 py-2 lg:py-0 bg-slate-50/55 dark:bg-slate-900/35 lg:bg-transparent lg:dark:bg-transparent flex flex-wrap items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 lg:flex-initial">
                    <div className="flex items-center gap-1.5 min-w-0 flex-1 sm:flex-initial md:hidden">
                      <ArrowUpDown
                        className="sm:hidden w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="hidden sm:inline text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {rb.sortLabel}
                      </span>
                      <CustomSelect
                        id="rank-board-mobile-sort"
                        ariaLabel={rb.sortLabel}
                        size="sm"
                        fullWidth
                        className="min-w-0 flex-1 sm:flex-initial sm:w-auto max-w-[196px] sm:max-w-[210px]"
                        value={sortBy}
                        isHighlighted={sortBy !== 'rank'}
                        options={[
                          { value: 'rank', label: rb.colRank },
                          { value: 'revenue', label: periodRevenueLabel },
                          { value: 'sales', label: periodUnitsLabel },
                          { value: 'commission', label: rb.colCommission },
                          { value: 'payout', label: rb.colPayout },
                          { value: 'videoShare', label: 'Video %' },
                          { value: 'score', label: rb.colScore },
                        ]}
                        onChange={(val) => {
                          setSortBy(val as RankBoardSortKey);
                          setTablePage(1);
                        }}
                      />
                    </div>

                    {(hasActiveFilters || sortBy !== 'rank') && (
                      <button
                        type="button"
                        onClick={() => {
                          handleResetFilters();
                          setSortBy('rank');
                        }}
                        aria-label={rb.clearAllFilters}
                        title={rb.clearAllFilters}
                        className="h-9 w-9 sm:h-8 sm:w-auto sm:px-2.5 rounded-lg border border-slate-200/90 dark:border-slate-700/85 bg-white dark:bg-[#131B24] text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0 active:scale-[0.98] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                      >
                        <RotateCcw className="w-3.5 h-3.5 sm:w-3 sm:h-3 shrink-0" />
                        <span className="hidden sm:inline">{rb.clearAllFilters}</span>
                      </button>
                    )}

                    {(selectedCategory || channelFilter !== 'all') && (
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <Filter className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                        {selectedCategory && (
                          <span className="inline-flex items-center gap-1 font-medium text-teal-800 dark:text-teal-300">
                            <span>{rb.activeCategoryFilter(selectedCategory.label[language])}</span>
                            <button
                              type="button"
                              onClick={() => setSelectedCategoryId(null)}
                              aria-label={t.history.clearFilterAria}
                              className="p-0.5 rounded hover:text-slate-900 dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        )}
                        {channelFilter !== 'all' && (
                          <span className="inline-flex items-center gap-1 font-medium text-indigo-700 dark:text-indigo-300">
                            <span>
                              {rb.activeChannelFilter(
                                channelFilter === 'video'
                                  ? rb.channelVideo
                                  : channelFilter === 'live'
                                    ? rb.channelLive
                                    : rb.channelShop
                              )}
                            </span>
                            <button
                              type="button"
                              onClick={() => setChannelFilter('all')}
                              aria-label={t.history.clearFilterAria}
                              className="p-0.5 rounded hover:text-slate-900 dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <span className="text-xs font-mono-num tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                    {`${
                      filteredRows.length !== allComputedRows.length
                        ? `${filteredRows.length} / ${allComputedRows.length}`
                        : `${allComputedRows.length}`
                    } · ${activePeriodUpper}`}
                  </span>
                </div>
              </div>
            </div>

            {filteredRows.length === 0 ? (
              <div className="p-8 text-center">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="h-10 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    {rb.clearAllFilters}
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Desktop / Tablet (md+) Clean Executive Data Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0E151D]/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {(
                          [
                            { key: 'rank' as const, label: rb.colRank, align: 'text-left w-12 pl-5' },
                            { key: null, label: rb.colProduct, align: 'text-left' },
                            { key: null, label: rb.colPrice, align: 'text-right w-24' },
                            { key: 'revenue' as const, label: periodRevenueLabel, align: 'text-right w-36' },
                            { key: 'sales' as const, label: periodUnitsLabel, align: 'text-right w-24' },
                            { key: 'commission' as const, label: rb.colCommission, align: 'text-right w-24' },
                            { key: 'payout' as const, label: rb.colPayout, align: 'text-right w-24' },
                            { key: 'videoShare' as const, label: rb.colChannels, align: 'text-left w-36' },
                            { key: 'score' as const, label: rb.colScore, align: 'text-right w-20' },
                            { key: null, label: '', align: 'text-right w-24 pr-5' },
                          ] as const
                        ).map((col, idx) => (
                          <th key={idx} className={`py-3 px-2.5 whitespace-nowrap ${col.align}`}>
                            {col.key ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setSortBy(col.key);
                                  setTablePage(1);
                                }}
                                className={`inline-flex items-center gap-1 cursor-pointer transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                                  sortBy === col.key
                                    ? 'text-teal-700 dark:text-teal-400'
                                    : 'hover:text-slate-800 dark:hover:text-slate-200'
                                }`}
                              >
                                <span>{col.label}</span>
                                {sortBy === col.key && <ArrowDown className="w-3 h-3 shrink-0" />}
                              </button>
                            ) : (
                              <span>{col.label}</span>
                            )}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
                      {pagedRows.map((row) => {
                        const isSaved = savedProductIds.has(row.product.id);
                        const revBarPct = Math.max(
                          3,
                          Math.min(100, (row.revenueThb / maxRowRevenue) * 100)
                        );
                        return (
                          <tr
                            key={row.product.id}
                            onClick={() => onSelectProduct(row.product)}
                            className="group hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                          >
                            {/* Rank */}
                            <td className="py-3 pl-5 pr-2 font-mono-num tabular-nums font-bold text-slate-500 dark:text-slate-400">
                              <span
                                className={
                                  row.rank <= 3
                                    ? 'text-teal-700 dark:text-teal-400'
                                    : 'text-slate-500 dark:text-slate-400'
                                }
                              >
                                #{row.rank}
                              </span>
                            </td>

                            {/* Product Thumbnail + Untouched Thai Title */}
                            <td className="py-3 px-2.5 max-w-[280px]">
                              <div className="flex items-center gap-3 min-w-0">
                                <img
                                  src={
                                    row.product.imageUrl ||
                                    getStudioFallbackImage(row.product.category)
                                  }
                                  alt={row.product.thaiTitle}
                                  loading="lazy"
                                  className="w-11 h-11 rounded-lg object-cover border border-slate-200/80 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-800 shrink-0"
                                />
                                <div className="min-w-0">
                                  <TranslatableProductName
                                    as="div"
                                    text={row.product.thaiTitle}
                                    product={row.product}
                                    className="font-medium text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors line-clamp-2 leading-snug"
                                  />
                                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                    {row.product.shopName} ·{' '}
                                    {language === 'my' ? row.categoryNameMy : row.categoryNameEn}
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Price */}
                            <td className="py-3 px-2.5 text-right font-mono-num tabular-nums font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                              {row.priceThb !== null
                                ? `฿${Math.round(row.priceThb).toLocaleString()}`
                                : '—'}
                            </td>

                            {/* Revenue + Inline Progress Bar */}
                            <td className="py-3 px-2.5 text-right whitespace-nowrap">
                              <div className="font-mono-num tabular-nums font-semibold text-slate-900 dark:text-white">
                                {formatCompactThb(row.revenueThb)}
                              </div>
                              <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-teal-600/85 dark:bg-teal-400/85"
                                  style={{ width: `${revBarPct}%` }}
                                />
                              </div>
                            </td>

                            {/* Units */}
                            <td className="py-3 px-2.5 text-right font-mono-num tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                              {formatCompactCount(row.salesVolume)}
                            </td>

                            {/* Commission */}
                            <td className="py-3 px-2.5 text-right font-mono-num tabular-nums whitespace-nowrap">
                              <span
                                className={
                                  row.commissionRate !== null && row.commissionRate >= 10
                                    ? 'font-semibold text-teal-700 dark:text-teal-400'
                                    : 'text-slate-600 dark:text-slate-400'
                                }
                              >
                                {row.commissionRate !== null ? `${row.commissionRate}%` : '—'}
                              </span>
                            </td>

                            {/* Payout / Sale */}
                            <td className="py-3 px-2.5 text-right font-mono-num tabular-nums font-medium text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                              {row.payoutThb !== null
                                ? `฿${Math.round(row.payoutThb).toLocaleString()}`
                                : '—'}
                            </td>

                            {/* Video / Live / Shop Stacked Bar */}
                            <td className="py-3 px-2.5">
                              <div className="flex items-center justify-between text-[10px] font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                                <span className="text-teal-700 dark:text-teal-400 font-semibold">
                                  V {row.videoSharePct.toFixed(0)}%
                                </span>
                                <span>L {row.liveSharePct.toFixed(0)}%</span>
                              </div>
                              <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
                                <div
                                  className="h-full bg-teal-600 dark:bg-teal-400"
                                  style={{ width: `${row.videoSharePct}%` }}
                                />
                                <div
                                  className="h-full bg-indigo-600 dark:bg-indigo-400"
                                  style={{ width: `${row.liveSharePct}%` }}
                                />
                                <div
                                  className="h-full bg-amber-500 dark:bg-amber-400"
                                  style={{ width: `${row.shopSharePct}%` }}
                                />
                              </div>
                            </td>

                            {/* Search Score */}
                            <td className="py-3 px-2.5 text-right whitespace-nowrap">
                              <span
                                className={`inline-flex items-center justify-center gap-1 min-w-[34px] h-6 px-1.5 rounded-md border font-mono-num tabular-nums text-[11px] font-bold ${getScoreBadgeClass(
                                  row.searchScore
                                )}`}
                              >
                                <span aria-hidden="true">{getScoreTierSymbol(row.searchScore)}</span>
                                <span>{row.searchScore ?? '—'}</span>
                              </span>
                            </td>

                            {/* Actions: Save + Studio */}
                            <td className="py-3 pl-2 pr-5 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  aria-label={
                                    isSaved ? t.card.unsaveProduct : t.card.saveProduct
                                  }
                                  title={isSaved ? t.card.unsaveProduct : t.card.saveProduct}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onToggleSaveProduct(row.product);
                                  }}
                                  className={`h-8 w-8 inline-flex items-center justify-center rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                                    isSaved
                                      ? 'border-teal-500/70 bg-teal-50/70 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400'
                                      : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                                  }`}
                                >
                                  <Bookmark
                                    className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                                  />
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectProduct(row.product);
                                  }}
                                  className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0E151D] group-hover:border-teal-500/80 group-hover:text-teal-700 dark:group-hover:text-teal-400 text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                                >
                                  <span>{rb.openStudioAction}</span>
                                  <ArrowUpRight className="w-3 h-3" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile (< md) Structured Rank Cards */}
                <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
                  {pagedRows.map((row) => {
                    const isSaved = savedProductIds.has(row.product.id);
                    return (
                      <div
                        key={row.product.id}
                        onClick={() => onSelectProduct(row.product)}
                        className="p-3 active:bg-slate-50 dark:active:bg-slate-800/50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative shrink-0">
                            <img
                              src={
                                row.product.imageUrl ||
                                getStudioFallbackImage(row.product.category)
                              }
                              alt={row.product.thaiTitle}
                              loading="lazy"
                              className="w-14 h-14 rounded-lg object-cover border border-slate-200/80 dark:border-slate-700 bg-slate-100 dark:bg-slate-800"
                            />
                            <span className="absolute -top-1.5 -left-1.5 px-1.5 py-0.5 rounded-md bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-mono-num text-[10px] font-bold">
                              #{row.rank}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <TranslatableProductName
                              as="div"
                              text={row.product.thaiTitle}
                              product={row.product}
                              className={`text-xs font-semibold text-slate-900 dark:text-slate-100 line-clamp-2 select-text ${
                                language === 'my' ? 'leading-[1.55]' : 'leading-snug'
                              }`}
                            />
                            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 truncate select-text">
                              {row.product.shopName} ·{' '}
                              {language === 'my' ? row.categoryNameMy : row.categoryNameEn}
                            </div>
                          </div>
                          <span
                            className={`inline-flex items-center justify-center gap-1 min-w-[30px] h-6 px-1.5 rounded-md border font-mono-num text-[11px] font-bold shrink-0 ${getScoreBadgeClass(
                              row.searchScore
                            )}`}
                          >
                            <span aria-hidden="true">{getScoreTierSymbol(row.searchScore)}</span>
                            <span>{row.searchScore ?? '—'}</span>
                          </span>
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-2 text-xs font-mono-num tabular-nums">
                          <div className="p-2 rounded-lg bg-slate-50 dark:bg-[#0E151D] border border-slate-200/60 dark:border-slate-800">
                            <div className="text-[10px] font-sans text-slate-500 dark:text-slate-400">{periodRevenueLabel}</div>
                            <div className="font-semibold text-slate-900 dark:text-white select-text">
                              {formatCompactThb(row.revenueThb)}
                            </div>
                          </div>
                          <div className="p-2 rounded-lg bg-slate-50 dark:bg-[#0E151D] border border-slate-200/60 dark:border-slate-800">
                            <div className="text-[10px] font-sans text-slate-500 dark:text-slate-400">{rb.colPrice}</div>
                            <div className="font-semibold text-slate-900 dark:text-white select-text">
                              {row.priceThb !== null ? `฿${Math.round(row.priceThb)}` : '—'}
                            </div>
                          </div>
                          <div className="p-2 rounded-lg bg-slate-50 dark:bg-[#0E151D] border border-slate-200/60 dark:border-slate-800">
                            <div className="text-[10px] font-sans text-slate-500 dark:text-slate-400">{rb.colCommission}</div>
                            <div className="font-semibold text-teal-700 dark:text-teal-400 select-text">
                              {row.commissionRate !== null ? `${row.commissionRate}%` : '—'}
                              {row.payoutThb !== null ? ` · ฿${Math.round(row.payoutThb)}` : ''}
                            </div>
                          </div>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center justify-between text-[10px] font-mono-num text-slate-500 dark:text-slate-400">
                              <span>V {row.videoSharePct.toFixed(0)}%</span>
                              <span>L {row.liveSharePct.toFixed(0)}%</span>
                              <span>S {row.shopSharePct.toFixed(0)}%</span>
                            </div>
                            <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
                              <div
                                className="h-full bg-teal-600 dark:bg-teal-400"
                                style={{ width: `${row.videoSharePct}%` }}
                              />
                              <div
                                className="h-full bg-indigo-600 dark:bg-indigo-400"
                                style={{ width: `${row.liveSharePct}%` }}
                              />
                              <div
                                className="h-full bg-amber-500 dark:bg-amber-400"
                                style={{ width: `${row.shopSharePct}%` }}
                              />
                            </div>
                          </div>
                          <div className="inline-flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              aria-label={isSaved ? t.card.unsaveProduct : t.card.saveProduct}
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleSaveProduct(row.product);
                              }}
                              className={`relative h-11 w-11 inline-flex items-center justify-center rounded-lg border transition-transform active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                                isSaved
                                  ? 'border-teal-500/70 bg-teal-50/70 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400'
                                  : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              <Bookmark
                                className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                              />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectProduct(row.product);
                              }}
                              className="h-11 px-3.5 rounded-lg bg-teal-600 dark:bg-teal-500 text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center gap-1 active:scale-[0.98] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                            >
                              <span>{rb.openStudioAction}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {totalTablePages > 1 && (
                  <div className="p-3 sm:p-4 border-t border-slate-100 dark:border-slate-800">
                    <PaginationBar
                      currentPage={safeTablePage}
                      totalPages={totalTablePages}
                      t={t}
                      onPageChange={handleTablePageChange}
                    />
                  </div>
                )}
              </>
            )}
          </section>
          )}
        </div>
      )}
    </div>
  );
}
