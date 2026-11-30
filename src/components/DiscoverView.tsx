import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Link2,
  RefreshCw,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { UI_STRINGS } from '../i18n';
import { doesProductMatchSelectedCategories } from '../lib/categoryTranslations';
import {
  applyDiscoveryFiltersAndSort,
  DEFAULT_DISCOVERY_FILTER_STATE,
  type DiscoveryFilterState,
  type DiscoveryPriceBand,
  type DiscoveryShortlistPreset,
  type DiscoverySortMode,
} from '../lib/discoveryFilterEngine';
import { buildProductIntelligenceView } from '../lib/productIntelligenceView';
import { inspectQueryLink } from '../lib/productLinkInspector';
import type {
  HistoricalMetricSnapshot,
  KalodataCategoryItem,
  Language,
  ProductItem,
  ProductObservationSnapshot,
  ResultGridCols,
  ResultViewMode,
} from '../types';
import { BottomSheet } from './BottomSheet';
import { Chip } from './Chip';
import { useCreditAction } from './ConfirmCreditSheet';
import { EmptyState } from './EmptyState';
import { IconButton } from './IconButton';
import { ProductCard } from './ProductCard';
import { ResultsToolbar, type ResultsToolbarTab } from './ResultsToolbar';
import { ProductCardSkeleton } from './Skeleton';

const DISCOVER_CREDIT_COST = 0.2;
const ITEMS_PER_PAGE = 24;

const COMMISSION_OPTIONS: Array<{ value: number | null; labelKey?: 'any'; label?: string }> = [
  { value: null, labelKey: 'any' },
  { value: 5, label: '5%+' },
  { value: 10, label: '10%+' },
  { value: 15, label: '15%+' },
  { value: 20, label: '20%+' },
];

const VIDEO_SHARE_OPTIONS: Array<{ value: number | null; labelKey?: 'any'; label?: string }> = [
  { value: null, labelKey: 'any' },
  { value: 25, label: '25%+' },
  { value: 50, label: '50%+' },
  { value: 75, label: '75%+' },
];

const SORT_OPTIONS: DiscoverySortMode[] = [
  'search_score_desc',
  'video_revenue_desc',
  'payout_desc',
  'commission_desc',
  'revenue_desc',
  'sales_desc',
  'intelligence',
];

export interface DiscoverFetchParams {
  query: string;
  cateIds: string[];
  mode: 'rank' | 'single_link';
}

export interface DiscoverViewProps {
  products: ProductItem[];
  allKnownProducts: ProductItem[];
  categories: KalodataCategoryItem[];
  historicalSnapshotsByProductId: Record<string, HistoricalMetricSnapshot[]>;
  observationSnapshotsByProductId: Record<string, ProductObservationSnapshot[]>;
  language: Language;
  viewport: 'phone' | 'tablet' | 'desktop';
  isLoading: boolean;
  error: string | null;
  savedProductIds: Set<string>;
  selectedProductId: string | null;
  hasDesktopDetail: boolean;
  viewMode: ResultViewMode;
  onViewModeChange: (mode: ResultViewMode) => void;
  gridCols: ResultGridCols;
  onGridColsChange: (cols: ResultGridCols) => void;
  availableGridCols: ResultGridCols[];
  onSelectProduct: (product: ProductItem) => void;
  onToggleSave: (product: ProductItem) => void;
  onFetchProducts: (params: DiscoverFetchParams) => Promise<void>;
  onRetryLastFetch: () => Promise<void>;
}

function matchesLocalText(product: ProductItem, text: string): boolean {
  const q = text.trim().toLowerCase();
  if (!q) return true;
  return (
    product.thaiTitle.toLowerCase().includes(q) ||
    product.clearTitle.en.toLowerCase().includes(q) ||
    product.clearTitle.my.toLowerCase().includes(q) ||
    product.shopName.toLowerCase().includes(q) ||
    product.categoryLabel.en.toLowerCase().includes(q) ||
    product.categoryLabel.my.toLowerCase().includes(q) ||
    product.id.toLowerCase().includes(q)
  );
}

function getDiscoverGridClass(
  viewport: 'phone' | 'tablet' | 'desktop',
  cols: ResultGridCols,
  hasDesktopDetail: boolean
): string {
  // Phone is strictly fixed at 2 columns grid
  if (viewport === 'phone') {
    return 'grid-cols-2';
  }
  if (viewport === 'tablet') {
    return cols === 2 ? 'grid-cols-2' : 'grid-cols-3';
  }
  // Desktop (user-selectable 3 / 4 / 5; steps down gracefully when side detail panel is open)
  const effective = hasDesktopDetail ? Math.max(2, cols - 1) : cols;
  if (effective <= 2) return 'grid-cols-2';
  if (effective === 3) return 'grid-cols-3';
  if (effective === 4) return 'grid-cols-4';
  return 'grid-cols-5';
}

export function DiscoverView({
  products,
  allKnownProducts,
  categories,
  historicalSnapshotsByProductId,
  observationSnapshotsByProductId,
  language,
  viewport,
  isLoading,
  error,
  savedProductIds,
  selectedProductId,
  hasDesktopDetail,
  viewMode,
  onViewModeChange,
  gridCols,
  onGridColsChange,
  availableGridCols,
  onSelectProduct,
  onToggleSave,
  onFetchProducts,
  onRetryLastFetch,
}: DiscoverViewProps) {
  const ui = UI_STRINGS[language];

  const [searchText, setSearchText] = useState('');
  const [selectedCateIds, setSelectedCateIds] = useState<string[]>([]);
  const [filterState, setFilterState] = useState<DiscoveryFilterState>({
    ...DEFAULT_DISCOVERY_FILTER_STATE,
    sortMode: 'search_score_desc',
  });
  const [page, setPage] = useState(1);

  // Popover / BottomSheet open states
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement | null>(null);
  const filterPopoverRef = useRef<HTMLDivElement | null>(null);

  const trimmedQuery = searchText.trim();
  const linkInfo = useMemo(() => inspectQueryLink(trimmedQuery), [trimmedQuery]);

  // Close desktop popovers on outside click or Escape
  useEffect(() => {
    if (!isSortOpen && !isFiltersOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (isSortOpen && sortRef.current && !sortRef.current.contains(target)) {
        setIsSortOpen(false);
      }
      if (
        isFiltersOpen &&
        viewport !== 'phone' &&
        filterPopoverRef.current &&
        !filterPopoverRef.current.contains(target)
      ) {
        setIsFiltersOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSortOpen(false);
        if (viewport !== 'phone') {
          setIsFiltersOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSortOpen, isFiltersOpen, viewport]);

  // Credit-confirmed Kalodata actions (cost never shown on buttons)
  const triggerKeywordSearch = useCreditAction(
    DISCOVER_CREDIT_COST,
    async (queryStr: string) => {
      await onFetchProducts({
        query: queryStr,
        cateIds: selectedCateIds,
        mode: 'rank',
      });
      setSearchText('');
      setPage(1);
    },
    ui.creditConfirm.searchProducts
  );

  const triggerSingleLinkFetch = useCreditAction(
    DISCOVER_CREDIT_COST,
    async (linkStr: string) => {
      await onFetchProducts({
        query: linkStr,
        cateIds: [],
        mode: 'single_link',
      });
      setSearchText('');
      setPage(1);
    },
    ui.discover.openProduct
  );

  const triggerDefaultSearch = useCreditAction(
    DISCOVER_CREDIT_COST,
    async () => {
      await onFetchProducts({
        query: '',
        cateIds: selectedCateIds,
        mode: 'rank',
      });
      setPage(1);
    },
    ui.creditConfirm.searchProducts
  );

  const triggerRefresh = useCreditAction(
    DISCOVER_CREDIT_COST,
    async () => {
      await onFetchProducts({
        query: '',
        cateIds: selectedCateIds,
        mode: 'rank',
      });
      setPage(1);
    },
    ui.actions.refresh
  );

  const triggerRetry = useCreditAction(
    DISCOVER_CREDIT_COST,
    async () => {
      await onRetryLastFetch();
    },
    ui.discover.tryAgainBtn
  );

  const handleActionRowClick = () => {
    if (!trimmedQuery) return;
    if (linkInfo.isLinkOrId) {
      // Zero-cost fast path if product is already loaded locally
      if (linkInfo.productId) {
        const existing = allKnownProducts.find((p) => p.id === linkInfo.productId);
        if (existing) {
          onSelectProduct(existing);
          setSearchText('');
          return;
        }
      }
      triggerSingleLinkFetch(trimmedQuery);
      return;
    }
    triggerKeywordSearch(trimmedQuery);
  };

  // Step 1: Free, instant local filtering by search field + selected categories
  const baseFilteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (
        selectedCateIds.length > 0 &&
        !doesProductMatchSelectedCategories(product, selectedCateIds, categories)
      ) {
        return false;
      }
      if (trimmedQuery && !linkInfo.isLinkOrId) {
        if (!matchesLocalText(product, trimmedQuery)) return false;
      } else if (trimmedQuery && linkInfo.productId) {
        if (!product.id.includes(linkInfo.productId)) return false;
      }
      return true;
    });
  }, [products, selectedCateIds, categories, trimmedQuery, linkInfo]);

  // Step 2: Build intelligence model & apply preset tabs + advanced filters + sort
  const intelligenceView = useMemo(
    () =>
      buildProductIntelligenceView(baseFilteredProducts, 'overall', {
        historicalSnapshotsByProductId,
        observationSnapshotsByProductId,
      }),
    [baseFilteredProducts, historicalSnapshotsByProductId, observationSnapshotsByProductId]
  );

  const filterResult = useMemo(
    () => applyDiscoveryFiltersAndSort(intelligenceView.rankedEntries, filterState),
    [intelligenceView.rankedEntries, filterState]
  );

  const totalPages = Math.max(1, Math.ceil(filterResult.entries.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    setPage(1);
  }, [trimmedQuery, selectedCateIds, filterState]);

  const paginatedEntries = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filterResult.entries.slice(start, start + ITEMS_PER_PAGE);
  }, [filterResult.entries, safePage]);

  const advancedFilterCount = useMemo(() => {
    let count = 0;
    if (filterState.minCommissionPct !== null) count += 1;
    if (filterState.minVideoSharePct !== null) count += 1;
    if (filterState.priceBand !== 'all') count += 1;
    return count;
  }, [filterState.minCommissionPct, filterState.minVideoSharePct, filterState.priceBand]);

  const hasActiveFilters =
    filterState.preset !== 'all' ||
    advancedFilterCount > 0 ||
    selectedCateIds.length > 0 ||
    trimmedQuery.length > 0;

  const handleResetAllFilters = () => {
    setFilterState((prev) => ({
      ...DEFAULT_DISCOVERY_FILTER_STATE,
      sortMode: prev.sortMode,
    }));
    setSelectedCateIds([]);
    setSearchText('');
    setPage(1);
  };

  const handleToggleCategory = (cateId: string) => {
    if (!cateId) {
      setSelectedCateIds([]);
      return;
    }
    setSelectedCateIds((prev) =>
      prev.includes(cateId) ? prev.filter((id) => id !== cateId) : [...prev, cateId]
    );
  };

  const tabs: ResultsToolbarTab<DiscoveryShortlistPreset>[] = [
    { id: 'all', label: ui.discover.tabs.all, count: filterResult.counts.totalCount },
    {
      id: 'monetizable_only',
      label: ui.discover.tabs.monetizable_only,
      count: filterResult.counts.monetizableCount,
    },
    {
      id: 'video_proven',
      label: ui.discover.tabs.video_proven,
      count: filterResult.counts.videoProvenCount,
    },
    {
      id: 'strong_earnings',
      label: ui.discover.tabs.strong_earnings,
      count: filterResult.counts.strongEarningsCount,
    },
    {
      id: 'rising_trend',
      label: ui.discover.tabs.rising_trend,
      count: filterResult.counts.risingTrendCount,
    },
  ];

  const priceOptions: Array<{ value: DiscoveryPriceBand; label: string }> = [
    { value: 'all', label: ui.discover.filters.any },
    { value: 'under_300', label: ui.discover.filters.under300 },
    { value: '300_1000', label: ui.discover.filters.between300And1000 },
    { value: 'over_1000', label: ui.discover.filters.over1000 },
  ];

  const renderFilterFields = (isSheet: boolean) => (
    <div className={isSheet ? 'p-5 space-y-5' : 'p-4 space-y-4 w-72'}>
      <div className="space-y-2">
        <div className="text-xs font-medium text-[var(--text-secondary)]">
          {ui.discover.filters.commission}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {COMMISSION_OPTIONS.map((opt) => (
            <Chip
              key={String(opt.value)}
              compact
              selected={filterState.minCommissionPct === opt.value}
              onClick={() =>
                setFilterState((prev) => ({ ...prev, minCommissionPct: opt.value }))
              }
            >
              {opt.labelKey ? ui.discover.filters[opt.labelKey] : opt.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-medium text-[var(--text-secondary)]">
          {ui.discover.filters.videoShare}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {VIDEO_SHARE_OPTIONS.map((opt) => (
            <Chip
              key={String(opt.value)}
              compact
              selected={filterState.minVideoSharePct === opt.value}
              onClick={() =>
                setFilterState((prev) => ({ ...prev, minVideoSharePct: opt.value }))
              }
            >
              {opt.labelKey ? ui.discover.filters[opt.labelKey] : opt.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-medium text-[var(--text-secondary)]">
          {ui.discover.filters.price}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {priceOptions.map((opt) => (
            <Chip
              key={opt.value}
              compact
              selected={filterState.priceBand === opt.value}
              onClick={() => setFilterState((prev) => ({ ...prev, priceBand: opt.value }))}
            >
              {opt.label}
            </Chip>
          ))}
        </div>
      </div>

      {isSheet && (
        <div className="flex items-center gap-2.5 pt-2">
          {advancedFilterCount > 0 && (
            <button
              type="button"
              onClick={() =>
                setFilterState((prev) => ({
                  ...prev,
                  minCommissionPct: null,
                  minVideoSharePct: null,
                  priceBand: 'all',
                }))
              }
              className="flex-1 min-h-[44px] px-4 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] text-sm font-medium text-[var(--text-primary)] cursor-pointer"
            >
              {ui.discover.filters.reset}
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsFiltersOpen(false)}
            className="flex-1 min-h-[44px] px-4 rounded-[var(--radius-control)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] text-sm font-medium cursor-pointer"
          >
            {ui.discover.filters.apply}
          </button>
        </div>
      )}
    </div>
  );

  const gridClass = getDiscoverGridClass(viewport, gridCols, hasDesktopDetail);
  const showToolbarAndCategories = (products.length > 0 || isLoading) && !error;

  const pageNumbers = useMemo(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: number[] = [];
    const start = Math.max(1, Math.min(safePage - 1, totalPages - 3));
    const end = Math.min(totalPages, start + 3);
    if (start > 1) pages.push(1);
    for (let p = start; p <= end; p += 1) pages.push(p);
    if (end < totalPages) pages.push(totalPages);
    return Array.from(new Set(pages));
  }, [safePage, totalPages]);

  return (
    <div className="space-y-4">
      {/* 1. Full-width Search Field + 2. Conditional single action row directly under it */}
      <div className="space-y-2">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]"
          />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && trimmedQuery) {
                e.preventDefault();
                handleActionRowClick();
              }
            }}
            placeholder={ui.discover.searchPlaceholder}
            aria-label={ui.discover.searchPlaceholder}
            className="w-full h-12 pl-10 pr-12 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-teal-500/20 transition-colors"
          />
          {searchText.length > 0 && (
            <button
              type="button"
              onClick={() => setSearchText('')}
              aria-label={ui.actions.clear}
              className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {trimmedQuery.length > 0 && (
          <button
            type="button"
            disabled={isLoading}
            onClick={handleActionRowClick}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-control)] border border-[var(--accent-border)] bg-[var(--accent-soft)] hover:bg-[var(--accent-soft)]/80 text-[var(--accent-text)] text-sm font-medium flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              {linkInfo.isLinkOrId ? (
                <Link2 className="w-4 h-4 shrink-0" />
              ) : (
                <Search className="w-4 h-4 shrink-0" />
              )}
              <span className="truncate">
                {linkInfo.isLinkOrId
                  ? ui.discover.openProduct
                  : ui.discover.searchKalodataFor(trimmedQuery)}
              </span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        )}
      </div>

      {/* 3. ResultsToolbar + 4. Category Chips */}
      {showToolbarAndCategories && (
        <div className="space-y-3">
          <ResultsToolbar<DiscoveryShortlistPreset>
            tabs={tabs}
            activeTab={filterState.preset}
            onTabChange={(preset) => setFilterState((prev) => ({ ...prev, preset }))}
            leftSlot={
              <>
                {/* Sort dropdown */}
                <div ref={sortRef} className="relative">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={isSortOpen}
                    onClick={() => {
                      setIsSortOpen((v) => !v);
                      setIsFiltersOpen(false);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    <span>{ui.discover.sort[filterState.sortMode]}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </button>

                  {isSortOpen && (
                    <div
                      role="listbox"
                      aria-label={ui.discover.sort.label}
                      className="absolute left-0 mt-1.5 z-30 w-44 py-1 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] shadow-lg"
                    >
                      {SORT_OPTIONS.map((mode) => {
                        const selected = filterState.sortMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => {
                              setFilterState((prev) => ({ ...prev, sortMode: mode }));
                              setIsSortOpen(false);
                            }}
                            className={`w-full min-h-[40px] px-3 flex items-center justify-between gap-2 text-xs font-medium text-left transition-colors cursor-pointer ${
                              selected
                                ? 'text-[var(--accent-text)] bg-[var(--accent-soft)]'
                                : 'text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                            }`}
                          >
                            <span>{ui.discover.sort[mode]}</span>
                            {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Filters button (BottomSheet on phone / Popover on tablet+desktop) */}
                <div ref={filterPopoverRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={isFiltersOpen}
                    onClick={() => {
                      setIsFiltersOpen((v) => !v);
                      setIsSortOpen(false);
                    }}
                    className={`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3 rounded-[var(--radius-control)] border text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      advancedFilterCount > 0 || isFiltersOpen
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                        : 'border-[var(--border-default)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                    <span>{ui.discover.filters.button}</span>
                    {advancedFilterCount > 0 && (
                      <span className="font-mono-num tabular-nums text-[11px]">
                        {advancedFilterCount}
                      </span>
                    )}
                  </button>

                  {isFiltersOpen && viewport !== 'phone' && (
                    <div className="absolute left-0 sm:right-0 sm:left-auto mt-1.5 z-30 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--surface-card)] shadow-lg">
                      {renderFilterFields(false)}
                    </div>
                  )}
                </div>

                {/* Reset button — visible ONLY when filters are active */}
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetAllFilters}
                    className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[40px] px-2.5 rounded-[var(--radius-control)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                    <span>{ui.discover.filters.reset}</span>
                  </button>
                )}
              </>
            }
            rightSlot={
              <IconButton
                icon={<RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />}
                label={ui.actions.refresh}
                variant="outline"
                disabled={isLoading}
                onClick={() => triggerRefresh()}
                className="min-h-[44px] min-w-[44px] sm:min-h-[42px] sm:min-w-[42px]"
              />
            }
            viewMode={viewMode}
            onViewModeChange={onViewModeChange}
            gridCols={gridCols}
            onGridColsChange={onGridColsChange}
            availableGridCols={availableGridCols}
            gridLabel={ui.actions.grid}
            listLabel={ui.actions.list}
          />

          {/* 4. Category Chips — horizontally scrollable single row, pill/chip style distinct from underline tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {categories.map((cat) => {
              const isAll = cat.id === '';
              const selected = isAll
                ? selectedCateIds.length === 0
                : selectedCateIds.includes(cat.id);
              const label = cat.label[language] || cat.label.en || cat.label.my;
              return (
                <Chip
                  key={cat.id || 'all'}
                  compact
                  selected={selected}
                  onClick={() => handleToggleCategory(cat.id)}
                  className="rounded-full"
                >
                  {label}
                </Chip>
              );
            })}
          </div>
        </div>
      )}

      {/* 5 & 6. States & Results */}
      {isLoading ? (
        <div
          className={
            viewMode === 'list'
              ? 'flex flex-col gap-3'
              : `grid gap-3 sm:gap-4 ${gridClass}`
          }
        >
          {Array.from({ length: viewport === 'phone' ? 6 : 8 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} variant={viewMode} />
          ))}
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-20 sm:py-24 px-4 gap-4 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[var(--danger-soft)] border border-[var(--danger)]/25 flex items-center justify-center text-[var(--danger)]">
            <AlertCircle className="w-6 h-6" />
          </div>
          <p className="text-sm font-medium text-[var(--danger-text)] max-w-sm">{error}</p>
          <button
            type="button"
            onClick={() => triggerRetry()}
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-[var(--radius-control)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] text-sm font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {ui.discover.tryAgainBtn}
          </button>
        </div>
      ) : products.length === 0 ? (
        trimmedQuery.length === 0 ? (
          <EmptyState
            icon={<Search className="w-6 h-6" />}
            actionLabel={ui.discover.searchKalodataBtn}
            onAction={() => triggerDefaultSearch()}
          />
        ) : null
      ) : filterResult.entries.length === 0 ? (
        <EmptyState
          icon={<SlidersHorizontal className="w-6 h-6" />}
          actionLabel={ui.discover.resetFiltersBtn}
          onAction={handleResetAllFilters}
        />
      ) : (
        <div className="space-y-6">
          <div
            className={
              viewMode === 'list'
                ? 'flex flex-col gap-3'
                : `grid gap-3 sm:gap-4 ${gridClass}`
            }
          >
            {paginatedEntries.map((entry) => (
              <ProductCard
                key={entry.product.id}
                product={entry.product}
                searchScore={entry.searchScore}
                variant={viewMode}
                language={language}
                isSaved={savedProductIds.has(entry.product.id)}
                selected={selectedProductId === entry.product.id}
                onSelect={onSelectProduct}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>

          {/* Minimal Pagination (no verbose text) */}
          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="flex items-center justify-center gap-1.5 pt-2"
            >
              <IconButton
                icon={<ChevronLeft className="w-4 h-4" />}
                label={ui.discover.pagination.prev}
                variant="outline"
                disabled={safePage <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />

              {pageNumbers.map((num, idx) => {
                const prevNum = pageNumbers[idx - 1];
                const showEllipsis = prevNum !== undefined && num - prevNum > 1;
                const active = num === safePage;
                return (
                  <div key={num} className="inline-flex items-center gap-1.5">
                    {showEllipsis && (
                      <span
                        aria-hidden="true"
                        className="px-1 text-xs font-mono-num text-[var(--text-muted)]"
                      >
                        …
                      </span>
                    )}
                    <button
                      type="button"
                      aria-current={active ? 'page' : undefined}
                      onClick={() => {
                        setPage(num);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`min-h-[44px] min-w-[44px] px-2 rounded-[var(--radius-control)] border font-mono-num tabular-nums text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                        active
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                          : 'border-[var(--border-default)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {num}
                    </button>
                  </div>
                );
              })}

              <IconButton
                icon={<ChevronRight className="w-4 h-4" />}
                label={ui.discover.pagination.next}
                variant="outline"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </nav>
          )}
        </div>
      )}

      {/* Phone BottomSheet for Filters */}
      {viewport === 'phone' && (
        <BottomSheet
          isOpen={isFiltersOpen}
          onClose={() => setIsFiltersOpen(false)}
          historyKey="discover_filters_sheet"
          mode="sheet"
          ariaLabel={ui.discover.filters.button}
        >
          {renderFilterFields(true)}
        </BottomSheet>
      )}
    </div>
  );
}
