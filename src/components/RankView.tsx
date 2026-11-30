import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  RotateCcw,
  Search,
  Trophy,
  X,
} from 'lucide-react';
import { UI_STRINGS } from '../i18n';
import { doesProductMatchSelectedCategories } from '../lib/categoryTranslations';
import { ensureProductV2Intelligence } from '../lib/productIntelligenceView';
import { evaluateSearchOpportunityScore } from '../lib/searchScoreEngine';
import type {
  KalodataCategoryItem,
  Language,
  ProductItem,
  RankBoardSnapshot,
  ResultGridCols,
  ResultViewMode,
  SearchDateRange,
} from '../types';
import { Chip } from './Chip';
import { useCreditAction } from './ConfirmCreditSheet';
import { EmptyState } from './EmptyState';
import { IconButton } from './IconButton';
import { ProductCard } from './ProductCard';
import { ResultsToolbar } from './ResultsToolbar';
import { SegmentedControl } from './SegmentedControl';
import { ProductCardSkeleton } from './Skeleton';

const RANK_SYNC_COST = 0.4;
const ITEMS_PER_PAGE = 24;

type RankSortMode =
  | 'rank'
  | 'search_score_desc'
  | 'video_revenue_desc'
  | 'payout_desc'
  | 'commission_desc'
  | 'revenue_desc'
  | 'sales_desc';

const RANK_SORT_OPTIONS: RankSortMode[] = [
  'rank',
  'search_score_desc',
  'video_revenue_desc',
  'payout_desc',
  'commission_desc',
  'revenue_desc',
  'sales_desc',
];

export interface RankViewProps {
  snapshot: RankBoardSnapshot | null;
  categories: KalodataCategoryItem[];
  rankRange: SearchDateRange;
  onRankRangeChange: (range: SearchDateRange) => void;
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
  onSyncRank: () => Promise<void>;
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

function getRankGridClass(
  viewport: 'phone' | 'tablet' | 'desktop',
  cols: ResultGridCols,
  hasDesktopDetail: boolean
): string {
  if (viewport === 'phone') return 'grid-cols-2';
  if (viewport === 'tablet') return cols === 2 ? 'grid-cols-2' : 'grid-cols-3';
  const effective = hasDesktopDetail ? Math.max(2, cols - 1) : cols;
  if (effective <= 2) return 'grid-cols-2';
  if (effective === 3) return 'grid-cols-3';
  if (effective === 4) return 'grid-cols-4';
  return 'grid-cols-5';
}

export function RankView({
  snapshot,
  categories,
  rankRange,
  onRankRangeChange,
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
  onSyncRank,
}: RankViewProps) {
  const ui = UI_STRINGS[language];

  const [searchText, setSearchText] = useState('');
  const [selectedCateIds, setSelectedCateIds] = useState<string[]>([]);
  const [sortMode, setSortMode] = useState<RankSortMode>('rank');
  const [page, setPage] = useState(1);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isSortOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setIsSortOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSortOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isSortOpen]);

  const triggerSync = useCreditAction(
    RANK_SYNC_COST,
    onSyncRank,
    ui.creditConfirm.syncRankBoard
  );

  // Merge available category chips from snapshot categoryMarket + official categories
  const rankCategories = useMemo<KalodataCategoryItem[]>(() => {
    const out: KalodataCategoryItem[] = [];
    const seen = new Set<string>();
    const allItem = categories.find((c) => c.id === '') ?? {
      id: '',
      label: { my: 'အားလုံး', en: 'All' },
      visualGroup: 'beauty' as const,
      source: 'official' as const,
    };
    out.push(allItem);
    seen.add('');

    if (snapshot?.categoryMarket && snapshot.categoryMarket.length > 0) {
      for (const cat of snapshot.categoryMarket) {
        if (!cat.id || seen.has(cat.id)) continue;
        seen.add(cat.id);
        out.push({
          id: cat.id,
          label: cat.label,
          visualGroup: cat.visualGroup,
          source: 'kalodata_live',
        });
      }
    }

    for (const cat of categories) {
      if (!cat.id || seen.has(cat.id)) continue;
      seen.add(cat.id);
      out.push(cat);
    }
    return out;
  }, [categories, snapshot?.categoryMarket]);

  const rankedEntries = useMemo(() => {
    const raw = snapshot?.products ?? [];
    return raw.map((item, idx) => {
      const product = ensureProductV2Intelligence(item);
      const searchScore = evaluateSearchOpportunityScore(product.validatedMetrics!);
      return {
        rank: idx + 1,
        product,
        searchScore,
      };
    });
  }, [snapshot?.products]);

  const trimmedQuery = searchText.trim();

  const filteredAndSorted = useMemo(() => {
    const filtered = rankedEntries.filter(({ product }) => {
      if (
        selectedCateIds.length > 0 &&
        !doesProductMatchSelectedCategories(product, selectedCateIds, rankCategories)
      ) {
        return false;
      }
      if (trimmedQuery && !matchesLocalText(product, trimmedQuery)) {
        return false;
      }
      return true;
    });

    if (sortMode === 'rank') return filtered;

    return [...filtered].sort((a, b) => {
      switch (sortMode) {
        case 'search_score_desc':
          return (b.searchScore.score ?? -1) - (a.searchScore.score ?? -1) || a.rank - b.rank;
        case 'video_revenue_desc':
          return (
            (b.product.kalodataMetrics?.videoRevenueThb7d ?? -1) -
              (a.product.kalodataMetrics?.videoRevenueThb7d ?? -1) || a.rank - b.rank
          );
        case 'payout_desc':
          return (b.product.commissionThb ?? -1) - (a.product.commissionThb ?? -1) || a.rank - b.rank;
        case 'commission_desc':
          return (
            (b.product.commissionRate ?? -1) - (a.product.commissionRate ?? -1) || a.rank - b.rank
          );
        case 'revenue_desc':
          return (
            (b.product.kalodataMetrics?.revenueThb7d ?? -1) -
              (a.product.kalodataMetrics?.revenueThb7d ?? -1) || a.rank - b.rank
          );
        case 'sales_desc':
          return (
            (b.product.kalodataMetrics?.salesVolume7d ?? -1) -
              (a.product.kalodataMetrics?.salesVolume7d ?? -1) || a.rank - b.rank
          );
        default:
          return a.rank - b.rank;
      }
    });
  }, [rankedEntries, selectedCateIds, rankCategories, trimmedQuery, sortMode]);

  useEffect(() => {
    setPage(1);
  }, [trimmedQuery, selectedCateIds, sortMode, rankRange]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredAndSorted.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAndSorted, safePage]);

  const pageNumbers = useMemo(() => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: number[] = [];
    const start = Math.max(1, Math.min(safePage - 1, totalPages - 3));
    const end = Math.min(totalPages, start + 3);
    if (start > 1) pages.push(1);
    for (let p = start; p <= end; p += 1) pages.push(p);
    if (end < totalPages) pages.push(totalPages);
    return Array.from(new Set(pages));
  }, [safePage, totalPages]);

  const hasActiveFilters =
    selectedCateIds.length > 0 || trimmedQuery.length > 0 || sortMode !== 'rank';

  const handleReset = () => {
    setSelectedCateIds([]);
    setSearchText('');
    setSortMode('rank');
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

  const getSortLabel = (mode: RankSortMode): string => {
    if (mode === 'rank') return ui.rank.sortRank;
    return ui.discover.sort[mode];
  };

  const gridClass = getRankGridClass(viewport, gridCols, hasDesktopDetail);
  const hasProducts = rankedEntries.length > 0;
  const showFullToolbar = (hasProducts || isLoading) && !error;

  const periodControl = (
    <SegmentedControl<SearchDateRange>
      ariaLabel="Period"
      value={rankRange}
      onChange={onRankRangeChange}
      options={[
        { value: 'last7Day', label: ui.rank.d7 },
        { value: 'last30Day', label: ui.rank.d30 },
      ]}
    />
  );

  return (
    <div className="space-y-4">
      {/* 1. Local search field (same position & style as Discover) */}
      {hasProducts && (
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]"
          />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder={ui.placeholders.filter}
            aria-label={ui.placeholders.filter}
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
      )}

      {/* 2. ResultsToolbar + Category Chips */}
      {showFullToolbar ? (
        <div className="space-y-3">
          <ResultsToolbar
            leftSlot={
              <>
                {periodControl}

                <div ref={sortRef} className="relative">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={isSortOpen}
                    onClick={() => setIsSortOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    <span>{getSortLabel(sortMode)}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </button>

                  {isSortOpen && (
                    <div
                      role="listbox"
                      aria-label={ui.discover.sort.label}
                      className="absolute left-0 mt-1.5 z-30 w-44 py-1 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] shadow-lg"
                    >
                      {RANK_SORT_OPTIONS.map((mode) => {
                        const selected = sortMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => {
                              setSortMode(mode);
                              setIsSortOpen(false);
                            }}
                            className={`w-full min-h-[40px] px-3 flex items-center justify-between gap-2 text-xs font-medium text-left transition-colors cursor-pointer ${
                              selected
                                ? 'text-[var(--accent-text)] bg-[var(--accent-soft)]'
                                : 'text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                            }`}
                          >
                            <span>{getSortLabel(mode)}</span>
                            {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleReset}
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
                onClick={() => triggerSync()}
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

          {/* Category chips single row */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {rankCategories.map((cat) => {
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
      ) : (
        !error && <ResultsToolbar leftSlot={periodControl} />
      )}

      {/* 3. States & Ranked Results */}
      {isLoading ? (
        <div
          className={
            viewMode === 'list' ? 'flex flex-col gap-3' : `grid gap-3 sm:gap-4 ${gridClass}`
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
            onClick={() => triggerSync()}
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-[var(--radius-control)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] text-sm font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {ui.discover.tryAgainBtn}
          </button>
        </div>
      ) : !hasProducts ? (
        <EmptyState
          icon={<Trophy className="w-6 h-6" />}
          actionLabel={ui.actions.sync}
          onAction={() => triggerSync()}
        />
      ) : filteredAndSorted.length === 0 ? (
        <EmptyState
          icon={<Trophy className="w-6 h-6" />}
          actionLabel={ui.discover.resetFiltersBtn}
          onAction={handleReset}
        />
      ) : (
        <div className="space-y-6">
          <div
            className={
              viewMode === 'list' ? 'flex flex-col gap-3' : `grid gap-3 sm:gap-4 ${gridClass}`
            }
          >
            {paginated.map(({ rank, product, searchScore }) => (
              <ProductCard
                key={product.id}
                product={product}
                searchScore={searchScore}
                rank={rank}
                variant={viewMode}
                language={language}
                isSaved={savedProductIds.has(product.id)}
                selected={selectedProductId === product.id}
                onSelect={onSelectProduct}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>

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
    </div>
  );
}
