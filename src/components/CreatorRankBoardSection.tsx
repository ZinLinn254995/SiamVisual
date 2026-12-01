import { type FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Film,
  Radio,
  RotateCcw,
  Search,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import type { Translations } from '../i18n';
import {
  type CreatorChannelFilter,
  type CreatorFollowerTier,
  type CreatorSortKey,
  buildCreatorRankBoardSummary,
  filterAndSortCreatorRankRows,
  isAffiliateCreator,
} from '../lib/creatorRankAnalytics';
import type {
  CreatorRankBoardSnapshot,
  KalodataStatus,
  RankBoardCreatorItem,
  SearchDateRange,
} from '../types';
import { CustomSelect } from './CustomSelect';
import { PaginationBar } from './PaginationBar';

const CREATOR_PAGE_SIZE = 10;

interface CreatorRankBoardSectionProps {
  snapshot: CreatorRankBoardSnapshot | null;
  liveSearchSnapshot: CreatorRankBoardSnapshot | null;
  dateRange: SearchDateRange;
  hasOtherCachedRange: boolean;
  isSyncing: boolean;
  syncError: string | null;
  kalodataStatus: KalodataStatus;
  onSyncCreators?: (targetRange?: SearchDateRange) => void;
  t: Translations;
  onSelectCreator?: (creator: RankBoardCreatorItem) => void;
  onSearchLiveCreators: (query: string, targetRange?: SearchDateRange) => void;
  onClearLiveSearch: () => void;
}

function getSafeHttpUrl(raw?: string): string | null {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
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

function getRankBadgeClass(rank: number): string {
  if (rank === 1) {
    return 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/80';
  }
  if (rank === 2) {
    return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700';
  }
  if (rank === 3) {
    return 'bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800/70';
  }
  return 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border-slate-200/90 dark:border-slate-700/80';
}

function CreatorAvatar({ creator }: { creator: RankBoardCreatorItem }) {
  const [imgFailed, setImgFailed] = useState(false);
  const safeAvatar = getSafeHttpUrl(creator.avatarUrl);
  const initial = (creator.nickname || creator.handle || 'C').replace(/^@/, '').slice(0, 1).toUpperCase();

  if (!safeAvatar || imgFailed) {
    return (
      <div
        aria-hidden="true"
        className="w-10 h-10 rounded-full shrink-0 bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800/70 flex items-center justify-center text-sm font-bold text-teal-700 dark:text-teal-300"
      >
        {initial}
      </div>
    );
  }

  return (
    <img
      src={safeAvatar}
      alt={creator.nickname}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className="w-10 h-10 rounded-full shrink-0 object-cover border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800"
    />
  );
}

function ChannelMixBar({ creator }: { creator: RankBoardCreatorItem }) {
  const total = creator.videoRevenueThb + creator.liveRevenueThb + creator.shopRevenueThb;
  if (total <= 0) {
    return <span className="text-xs text-slate-400 dark:text-slate-500">—</span>;
  }
  const videoPct = Math.round((creator.videoRevenueThb / total) * 100);
  const livePct = Math.round((creator.liveRevenueThb / total) * 100);
  const shopPct = Math.max(0, 100 - videoPct - livePct);

  return (
    <div className="space-y-1 min-w-[116px]">
      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
        {videoPct > 0 && (
          <div style={{ width: `${videoPct}%` }} className="bg-teal-500 dark:bg-teal-400 h-full" />
        )}
        {livePct > 0 && (
          <div style={{ width: `${livePct}%` }} className="bg-amber-500 dark:bg-amber-400 h-full" />
        )}
        {shopPct > 0 && (
          <div style={{ width: `${shopPct}%` }} className="bg-slate-400 dark:bg-slate-500 h-full" />
        )}
      </div>
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400" />
          V {videoPct}%
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
          L {livePct}%
        </span>
      </div>
    </div>
  );
}

export function CreatorRankBoardSection({
  snapshot,
  liveSearchSnapshot,
  dateRange,
  hasOtherCachedRange,
  isSyncing,
  syncError,
  kalodataStatus,
  onSyncCreators,
  t,
  onSelectCreator,
  onSearchLiveCreators,
  onClearLiveSearch,
}: CreatorRankBoardSectionProps) {
  const [searchInput, setSearchInput] = useState('');
  const [channelFilter, setChannelFilter] = useState<CreatorChannelFilter>('all');
  const [followerTier, setFollowerTier] = useState<CreatorFollowerTier>('all');
  const [sortBy, setSortBy] = useState<CreatorSortKey>('revenue');
  const [page, setPage] = useState(1);

  const matchingSnapshot =
    snapshot && snapshot.dateRange === dateRange ? snapshot : null;
  const activeLiveSearch =
    liveSearchSnapshot && liveSearchSnapshot.dateRange === dateRange
      ? liveSearchSnapshot
      : null;

  const activeSnapshot = activeLiveSearch ?? matchingSnapshot;
  const activePeriodTag = dateRange === 'last30Day' ? '30d' : '7d';
  const activePeriodUpper = dateRange === 'last30Day' ? '30D' : '7D';

  // Local instant filtering applies when browsing Top 100 (or refining live search further)
  const localFilterQuery = useMemo(() => {
    const trimmed = searchInput.trim();
    if (
      activeLiveSearch &&
      trimmed.toLowerCase() === activeLiveSearch.query.trim().toLowerCase()
    ) {
      return '';
    }
    return trimmed;
  }, [searchInput, activeLiveSearch]);

  const affiliateCreators = useMemo(() => {
    if (!activeSnapshot) return [];
    return activeSnapshot.creators.filter(isAffiliateCreator);
  }, [activeSnapshot]);

  const effectiveSummary = useMemo(
    () => buildCreatorRankBoardSummary(affiliateCreators),
    [affiliateCreators]
  );

  const filteredCreators = useMemo(() => {
    if (!activeSnapshot) return [];
    return filterAndSortCreatorRankRows(activeSnapshot.creators, {
      searchQuery: localFilterQuery,
      affiliateOnly: true,
      channelFilter,
      followerTier,
      sortBy,
    });
  }, [activeSnapshot, localFilterQuery, channelFilter, followerTier, sortBy]);

  useEffect(() => {
    setPage(1);
  }, [
    dateRange,
    activeLiveSearch?.syncedAt,
    channelFilter,
    followerTier,
    sortBy,
    localFilterQuery,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredCreators.length / CREATOR_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedCreators = useMemo(() => {
    const start = (safePage - 1) * CREATOR_PAGE_SIZE;
    return filteredCreators.slice(start, start + CREATOR_PAGE_SIZE);
  }, [filteredCreators, safePage]);

  const hasActiveLocalFilters =
    channelFilter !== 'all' ||
    followerTier !== 'all' ||
    sortBy !== 'revenue' ||
    Boolean(localFilterQuery);

  const needsFreshAffiliateSync =
    Boolean(activeSnapshot && !activeLiveSearch && activeSnapshot.affiliateOnly !== true);

  function handleLiveSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = searchInput.trim();
    if (!cleaned) {
      if (activeLiveSearch) {
        onClearLiveSearch();
      }
      return;
    }
    onSearchLiveCreators(cleaned, dateRange);
  }

  function handleResetFilters() {
    setChannelFilter('all');
    setFollowerTier('all');
    setSortBy('revenue');
    if (!activeLiveSearch) {
      setSearchInput('');
    }
    setPage(1);
  }

  function handleBackToTop100() {
    setSearchInput('');
    onClearLiveSearch();
    setPage(1);
  }

  const followerTierOptions = [
    { value: 'all', label: 'All Followers' },
    { value: 'under_10k', label: 'Nano (<10K)' },
    { value: '10k_100k', label: 'Micro (10K–100K)' },
    { value: '100k_1m', label: 'Mid (100K–1M)' },
    { value: 'over_1m', label: 'Macro (1M+)' },
  ];

  const sortOptions = [
    { value: 'revenue', label: `Revenue (${activePeriodTag})` },
    { value: 'sales', label: 'Units Sold' },
    { value: 'videoRevenue', label: 'Video Revenue' },
    { value: 'liveRevenue', label: 'Live Revenue' },
    { value: 'followers', label: 'Followers' },
    { value: 'rank', label: 'Kalodata Rank' },
  ];

  return (
    <div className="space-y-3.5">
      {/* Affiliate Creator Search Deck */}
      <section
        aria-label="Search Thailand TikTok Shop affiliate creators"
        className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3 sm:p-3.5 space-y-2.5"
      >
        <form
          onSubmit={handleLiveSearchSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
        >
          <div className="relative flex-1 min-w-0">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              maxLength={100}
              placeholder="Search affiliate creator @handle, nickname, or niche..."
              aria-label="Search affiliate creator handle, nickname, or niche"
              className="w-full h-11 sm:h-10 pl-10 pr-9 rounded-xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/80 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 transition-colors"
            />
            {searchInput && (
              <button
                type="button"
                aria-label="Clear creator search"
                onClick={() => {
                  setSearchInput('');
                  if (activeLiveSearch) {
                    onClearLiveSearch();
                  }
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md inline-flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={isSyncing || !searchInput.trim()}
            className="h-11 sm:h-10 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span>Search Live</span>
          </button>
        </form>

        {needsFreshAffiliateSync && !isSyncing && onSyncCreators && (
          <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              Showing affiliate creators from cached data. Sync to load a dedicated Top 100 Affiliate Creator list by revenue.
            </span>
            <button
              type="button"
              onClick={() => onSyncCreators(dateRange)}
              className="font-semibold text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 cursor-pointer whitespace-nowrap"
            >
              {`Sync Top 100 Affiliates (${activePeriodTag})`}
            </button>
          </div>
        )}

        {activeLiveSearch && (
          <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="text-slate-600 dark:text-slate-300">
              Live affiliate creator search for{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                &ldquo;{activeLiveSearch.query}&rdquo;
              </span>{' '}
              <span className="font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                ({filteredCreators.length} shown · {activePeriodTag})
              </span>
            </div>
            <button
              type="button"
              onClick={handleBackToTop100}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Back to Top 100</span>
            </button>
          </div>
        )}
      </section>

      {syncError && !isSyncing && (
        <div className="px-3.5 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300">
          {syncError}
        </div>
      )}

      {/* Loading Skeleton */}
      {isSyncing && (
        <div className="space-y-3.5" aria-busy="true" aria-live="polite">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {[1, 2, 3, 4].map((slot) => (
              <div
                key={slot}
                className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2.5"
              >
                <div className="h-3 w-24 rounded bg-slate-200/70 dark:bg-slate-800 animate-pulse" />
                <div className="h-6 w-20 rounded bg-slate-200/80 dark:bg-slate-800 animate-pulse" />
              </div>
            ))}
          </div>
          <div className="h-72 rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/80 dark:border-slate-800 animate-pulse" />
        </div>
      )}

      {/* Empty State */}
      {!isSyncing && !activeSnapshot && !hasOtherCachedRange && (
        <section className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 px-6 py-12 max-w-md mx-auto text-center">
          <Users className="w-7 h-7 text-slate-400 dark:text-slate-500 mx-auto mb-2.5" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            {!kalodataStatus.connected
              ? 'Connect Kalodata API to load Thailand TikTok Shop Affiliate Creators ranked by revenue.'
              : `Sync ${activePeriodTag} Top Affiliate Creators ranked by revenue, or search live above.`}
          </p>
        </section>
      )}

      {/* Unsynced Timeframe State */}
      {!isSyncing && !activeSnapshot && hasOtherCachedRange && (
        <section className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 px-6 py-12 max-w-md mx-auto text-center">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {`No ${activePeriodTag} Affiliate Creator Rank data yet. Tap Sync ${activePeriodTag} above or run a live search.`}
          </p>
        </section>
      )}

      {/* Main Creator Board */}
      {!isSyncing && activeSnapshot && (
        <>
          {/* 4-Column Affiliate Creator KPI Strip */}
          <section
            aria-label="Affiliate creator rank summary KPIs"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
          >
            <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3 flex flex-col justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {`Affiliate Revenue · ${activePeriodUpper}`}
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {formatCompactThb(effectiveSummary.totalRevenueThb)}
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3 flex flex-col justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {`Units Sold · ${activePeriodUpper}`}
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {formatCompactCount(effectiveSummary.totalSalesVolume)}
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3 flex flex-col justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Video vs Live Share
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-base sm:text-lg font-bold tracking-tight text-teal-700 dark:text-teal-400">
                {effectiveSummary.videoSharePct.toFixed(0)}%{' '}
                <span className="text-xs font-medium text-slate-400">/</span>{' '}
                <span className="text-amber-600 dark:text-amber-400">
                  {effectiveSummary.liveSharePct.toFixed(0)}%
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3 flex flex-col justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Avg Followers
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {formatCompactCount(effectiveSummary.avgFollowers)}
              </div>
            </div>
          </section>

          {/* Creator Rankings Container */}
          <section className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 overflow-hidden">
            {/* Refinement & Sort Bar */}
            <div className="p-3 sm:p-3.5 border-b border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
              {/* Channel Filter Segmented Group */}
              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Filter creators by revenue channel"
                  className="inline-flex items-center p-0.5 rounded-lg bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80"
                >
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'video', label: 'Video' },
                      { id: 'live', label: 'Live' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={channelFilter === item.id}
                      onClick={() => setChannelFilter(item.id)}
                      className={`h-8 px-2.5 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        channelFilter === item.id
                          ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <span className="text-xs font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                  {filteredCreators.length} affiliates
                </span>

                {hasActiveLocalFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="h-8 px-2.5 rounded-lg text-xs font-semibold text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/40 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              {/* Follower Tier & Sort Controls */}
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-2">
                <div className="min-w-[140px]">
                  <CustomSelect
                    size="sm"
                    fullWidth
                    value={followerTier}
                    onChange={(val) => setFollowerTier(val as CreatorFollowerTier)}
                    options={followerTierOptions}
                    ariaLabel="Filter creators by follower tier"
                  />
                </div>
                <div className="min-w-[145px]">
                  <CustomSelect
                    size="sm"
                    fullWidth
                    value={sortBy}
                    onChange={(val) => setSortBy(val as CreatorSortKey)}
                    options={sortOptions}
                    ariaLabel="Sort creators"
                  />
                </div>
              </div>
            </div>

            {filteredCreators.length === 0 ? (
              <div className="px-6 py-12 text-center space-y-2">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  No creators match your current filters.
                </p>
                {searchInput.trim() && !activeLiveSearch && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Press <span className="font-semibold">Search Live</span> above to search all
                    Thailand TikTok Shop creators on Kalodata.
                  </p>
                )}
              </div>
            ) : (
              <>
                {/* Mobile / Compact Card List */}
                <div className="divide-y divide-slate-100 dark:divide-slate-800/90 md:hidden">
                  {paginatedCreators.map((creator, idx) => {
                    const safeProfileUrl = getSafeHttpUrl(creator.profileUrl);
                    const displayRank = (safePage - 1) * CREATOR_PAGE_SIZE + idx + 1;
                    const badgeLabel =
                      creator.creatorType || (isAffiliateCreator(creator) ? 'Affiliate' : undefined);
                    const isAffBadge = badgeLabel === 'Affiliate';
                    return (
                      <article
                        key={creator.id}
                        onClick={() => onSelectCreator?.(creator)}
                        className="p-3.5 space-y-3 cursor-pointer hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-7 h-7 rounded-lg border text-xs font-mono-num tabular-nums font-bold inline-flex items-center justify-center shrink-0 ${getRankBadgeClass(
                                displayRank
                              )}`}
                            >
                              {displayRank}
                            </span>
                            <CreatorAvatar creator={creator} />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                                  {creator.nickname}
                                </span>
                                {badgeLabel && (
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0 ${
                                      isAffBadge
                                        ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200/70 dark:border-teal-800/60'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                                    }`}
                                  >
                                    {badgeLabel}
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                @{creator.handle}
                                {creator.primaryCategory ? ` · ${creator.primaryCategory}` : ''}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectCreator?.(creator);
                              }}
                              className="h-8 px-2.5 rounded-lg bg-teal-600/10 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300 text-xs font-semibold hover:bg-teal-600/20 dark:hover:bg-teal-500/25 transition-colors cursor-pointer"
                            >
                              Details
                            </button>
                            {safeProfileUrl && (
                              <a
                                href={safeProfileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                aria-label={`Open ${creator.nickname} on TikTok`}
                                className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center shrink-0"
                              >
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-50/90 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/80 p-2.5">
                          <div>
                            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                              Revenue ({activePeriodTag})
                            </div>
                            <div className="mt-0.5 font-mono-num tabular-nums text-sm font-bold text-slate-900 dark:text-white">
                              {formatCompactThb(creator.revenueThb)}
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                              Units
                            </div>
                            <div className="mt-0.5 font-mono-num tabular-nums text-sm font-semibold text-slate-800 dark:text-slate-200">
                              {formatCompactCount(creator.salesVolume)}
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                              Followers
                            </div>
                            <div className="mt-0.5 font-mono-num tabular-nums text-sm font-semibold text-slate-800 dark:text-slate-200">
                              {formatCompactCount(creator.followerCount)}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <ChannelMixBar creator={creator} />
                          <div className="flex items-center gap-2.5 text-[11px] font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                            {creator.videoCount !== null && (
                              <span className="inline-flex items-center gap-1" title="Videos">
                                <Film className="w-3 h-3" />
                                {creator.videoCount}
                              </span>
                            )}
                            {creator.liveCount !== null && (
                              <span className="inline-flex items-center gap-1" title="Lives">
                                <Radio className="w-3 h-3" />
                                {creator.liveCount}
                              </span>
                            )}
                            {creator.productCount !== null && (
                              <span className="inline-flex items-center gap-1" title="Products">
                                <ShoppingBag className="w-3 h-3" />
                                {creator.productCount}
                              </span>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Desktop / Tablet Data Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <th className="py-2.5 pl-4 pr-2 w-12">#</th>
                        <th className="py-2.5 px-3">Affiliate Creator</th>
                        <th className="py-2.5 px-3 text-right">Followers</th>
                        <th className="py-2.5 px-3 text-right">{`Revenue (${activePeriodTag})`}</th>
                        <th className="py-2.5 px-3">Channel Mix</th>
                        <th className="py-2.5 px-3 text-right">Units</th>
                        <th className="py-2.5 px-3 text-right">Content</th>
                        <th className="py-2.5 pl-3 pr-4 text-right">Profile</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
                      {paginatedCreators.map((creator, idx) => {
                        const safeProfileUrl = getSafeHttpUrl(creator.profileUrl);
                        const displayRank = (safePage - 1) * CREATOR_PAGE_SIZE + idx + 1;
                        const badgeLabel =
                          creator.creatorType || (isAffiliateCreator(creator) ? 'Affiliate' : undefined);
                        const isAffBadge = badgeLabel === 'Affiliate';
                        return (
                          <tr
                            key={creator.id}
                            onClick={() => onSelectCreator?.(creator)}
                            className="hover:bg-slate-50/70 dark:hover:bg-slate-800/35 transition-colors cursor-pointer"
                          >
                            <td className="py-3 pl-4 pr-2 align-middle">
                              <span
                                className={`w-7 h-7 rounded-lg border text-xs font-mono-num tabular-nums font-bold inline-flex items-center justify-center ${getRankBadgeClass(
                                  displayRank
                                )}`}
                              >
                                {displayRank}
                              </span>
                            </td>
                            <td className="py-3 px-3 align-middle max-w-[280px]">
                              <div className="flex items-center gap-3 min-w-0">
                                <CreatorAvatar creator={creator} />
                                <div className="min-w-0">
                                  <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                                    {creator.nickname}
                                  </div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate flex items-center gap-1.5">
                                    <span>@{creator.handle}</span>
                                    {creator.primaryCategory && (
                                      <>
                                        <span>·</span>
                                        <span className="truncate">{creator.primaryCategory}</span>
                                      </>
                                    )}
                                    {badgeLabel && (
                                      <span
                                        className={`px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0 ${
                                          isAffBadge
                                            ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200/70 dark:border-teal-800/60'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                                        }`}
                                      >
                                        {badgeLabel}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-3 align-middle text-right font-mono-num tabular-nums font-medium text-slate-700 dark:text-slate-300">
                              {formatCompactCount(creator.followerCount)}
                            </td>
                            <td className="py-3 px-3 align-middle text-right font-mono-num tabular-nums font-bold text-slate-900 dark:text-white">
                              {formatCompactThb(creator.revenueThb)}
                            </td>
                            <td className="py-3 px-3 align-middle">
                              <ChannelMixBar creator={creator} />
                            </td>
                            <td className="py-3 px-3 align-middle text-right font-mono-num tabular-nums text-slate-700 dark:text-slate-300">
                              {formatCompactCount(creator.salesVolume)}
                            </td>
                            <td className="py-3 px-3 align-middle text-right">
                              <div className="inline-flex items-center justify-end gap-2 text-xs font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                                {creator.videoCount !== null && (
                                  <span className="inline-flex items-center gap-1" title="Videos">
                                    <Film className="w-3.5 h-3.5" />
                                    {creator.videoCount}
                                  </span>
                                )}
                                {creator.liveCount !== null && (
                                  <span className="inline-flex items-center gap-1" title="Lives">
                                    <Radio className="w-3.5 h-3.5" />
                                    {creator.liveCount}
                                  </span>
                                )}
                                {creator.videoCount === null && creator.liveCount === null && '—'}
                              </div>
                            </td>
                            <td className="py-3 pl-3 pr-4 align-middle text-right">
                              <div className="inline-flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectCreator?.(creator);
                                  }}
                                  className="h-8 px-2.5 rounded-lg bg-teal-600/10 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300 hover:bg-teal-600/20 dark:hover:bg-teal-500/25 text-xs font-semibold transition-colors cursor-pointer"
                                >
                                  Details
                                </button>
                                {safeProfileUrl && (
                                  <a
                                    href={safeProfileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    aria-label={`Open ${creator.nickname} on TikTok`}
                                    className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center transition-colors"
                                  >
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                  </a>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {totalPages > 1 && (
                  <div className="px-3.5 py-3 border-t border-slate-200/80 dark:border-slate-800">
                    <PaginationBar
                      currentPage={safePage}
                      totalPages={totalPages}
                      t={t}
                      onPageChange={(nextPage) => setPage(nextPage)}
                    />
                  </div>
                )}
              </>
            )}
          </section>
        </>
      )}
    </div>
  );
}
