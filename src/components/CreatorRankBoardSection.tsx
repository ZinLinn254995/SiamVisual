import { type FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Film,
  PieChart,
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
  calculateCreatorSalesShare,
  filterAndSortCreatorRankRows,
  formatCreatorRankBadge,
  formatSharePercentage,
  isAffiliateCreator,
  isExactCreatorHandleMatch,
  normalizeCreatorSearchQuery,
  parseFlexibleThbInput,
  resolveCreatorExactRank,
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
  totalMarketGmvThb?: number | null;
  onSyncMarketGmv?: (targetRange?: SearchDateRange) => void;
  onSyncCreators?: (targetRange?: SearchDateRange) => void;
  t: Translations;
  savedCreatorIds?: Set<string>;
  onToggleSaveCreator?: (creator: RankBoardCreatorItem) => void;
  onSelectCreator?: (creator: RankBoardCreatorItem) => void;
  locatingRankCreatorId?: string | null;
  onLocateCreatorRank?: (creator: RankBoardCreatorItem, maxPages?: number) => void;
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
  totalMarketGmvThb = null,
  onSyncMarketGmv,
  onSyncCreators,
  t,
  savedCreatorIds,
  onToggleSaveCreator,
  onSelectCreator,
  locatingRankCreatorId = null,
  onLocateCreatorRank,
  onSearchLiveCreators,
  onClearLiveSearch,
}: CreatorRankBoardSectionProps) {
  const [searchInput, setSearchInput] = useState('');
  const [channelFilter, setChannelFilter] = useState<CreatorChannelFilter>('all');
  const [followerTier, setFollowerTier] = useState<CreatorFollowerTier>('all');
  const [sortBy, setSortBy] = useState<CreatorSortKey>('revenue');
  const [page, setPage] = useState(1);
  const [shareSourceMode, setShareSourceMode] = useState<'market' | 'custom'>('market');
  const [customTotalShopGmvInput, setCustomTotalShopGmvInput] = useState('');

  const matchingSnapshot =
    snapshot && snapshot.dateRange === dateRange ? snapshot : null;
  const activeLiveSearch =
    liveSearchSnapshot && liveSearchSnapshot.dateRange === dateRange
      ? liveSearchSnapshot
      : null;

  const activeSnapshot = activeLiveSearch ?? matchingSnapshot;
  const activePeriodTag = dateRange === 'last30Day' ? '30d' : '7d';
  const activePeriodUpper = dateRange === 'last30Day' ? '30D' : '7D';
  const alternateDateRange: SearchDateRange =
    dateRange === 'last30Day' ? 'last7Day' : 'last30Day';
  const alternatePeriodTag = alternateDateRange === 'last30Day' ? '30d' : '7d';

  const normalizedSearchInput = useMemo(
    () => normalizeCreatorSearchQuery(searchInput),
    [searchInput]
  );

  // Local instant filtering applies when browsing Top 100 (or refining live search further)
  const localFilterQuery = useMemo(() => {
    const trimmed = searchInput.trim();
    if (
      activeLiveSearch &&
      normalizedSearchInput.query.toLowerCase() ===
        normalizeCreatorSearchQuery(activeLiveSearch.query).query.toLowerCase()
    ) {
      return '';
    }
    return trimmed;
  }, [searchInput, normalizedSearchInput.query, activeLiveSearch]);

  // Keep Top 100 strictly Affiliate Only; allow direct live username searches to show any matched creator
  const scopedCreators = useMemo(() => {
    if (!activeSnapshot) return [];
    return activeLiveSearch
      ? activeSnapshot.creators
      : activeSnapshot.creators.filter(isAffiliateCreator);
  }, [activeSnapshot, activeLiveSearch]);

  const effectiveSummary = useMemo(
    () => buildCreatorRankBoardSummary(scopedCreators),
    [scopedCreators]
  );

  const parsedCustomTotalGmv = parseFlexibleThbInput(customTotalShopGmvInput);
  const activeTotalShopGmvThb =
    shareSourceMode === 'custom' ? parsedCustomTotalGmv : totalMarketGmvThb;
  const boardCreatorShare = useMemo(
    () =>
      calculateCreatorSalesShare({
        creatorGmvThb: effectiveSummary.totalRevenueThb,
        totalShopGmvThb: activeTotalShopGmvThb,
      }),
    [effectiveSummary.totalRevenueThb, activeTotalShopGmvThb]
  );

  const filteredCreators = useMemo(() => {
    if (!activeSnapshot) return [];
    return filterAndSortCreatorRankRows(activeSnapshot.creators, {
      searchQuery: localFilterQuery,
      affiliateOnly: !activeLiveSearch,
      prioritizeHandle: activeLiveSearch
        ? activeLiveSearch.query
        : normalizedSearchInput.handleCandidate,
      channelFilter,
      followerTier,
      sortBy,
    });
  }, [
    activeSnapshot,
    activeLiveSearch,
    localFilterQuery,
    normalizedSearchInput.handleCandidate,
    channelFilter,
    followerTier,
    sortBy,
  ]);

  const exactMatchCreator = useMemo(() => {
    if (!activeLiveSearch) return null;
    return (
      filteredCreators.find((c) => isExactCreatorHandleMatch(c, activeLiveSearch.query)) ??
      null
    );
  }, [activeLiveSearch, filteredCreators]);

  const exactMatchRank = useMemo(() => {
    if (!exactMatchCreator) return null;
    return resolveCreatorExactRank(exactMatchCreator, {
      leaderboardCreators: matchingSnapshot?.creators ?? null,
      leaderboardScope: 'affiliate',
      isFromLeaderboard: false,
    });
  }, [exactMatchCreator, matchingSnapshot]);

  const activeLiveNormalized = useMemo(
    () => normalizeCreatorSearchQuery(activeLiveSearch?.query ?? ''),
    [activeLiveSearch?.query]
  );

  const isEmptyLiveSearchResult = Boolean(
    activeLiveSearch && activeLiveSearch.creators.length === 0
  );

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
    const cleaned = normalizedSearchInput.query;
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
              maxLength={200}
              placeholder="Search @username (e.g. xuan_and_billy) or paste TikTok link..."
              aria-label="Search creator username, handle, nickname, or TikTok profile link"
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
            disabled={isSyncing || !normalizedSearchInput.query}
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
            <div className="flex flex-wrap items-center gap-2 text-slate-600 dark:text-slate-300">
              <span>
                Creator lookup for{' '}
                <span className="font-semibold text-slate-900 dark:text-white">
                  {activeLiveNormalized.handleCandidate
                    ? `@${activeLiveNormalized.handleCandidate}`
                    : `"${activeLiveSearch.query}"`}
                </span>{' '}
                <span className="font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                  ({filteredCreators.length} {filteredCreators.length === 1 ? 'match' : 'matches'} · {activePeriodTag})
                </span>
              </span>
              {exactMatchCreator && exactMatchRank && (
                <span
                  className={`px-2 py-0.5 rounded-md border text-[11px] font-mono-num tabular-nums font-semibold ${
                    exactMatchRank.isExact
                      ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border-teal-200/80 dark:border-teal-800/70'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-700'
                  }`}
                >
                  {formatCreatorRankBadge(exactMatchRank).label}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {exactMatchCreator &&
                exactMatchRank &&
                !exactMatchRank.isExact &&
                (exactMatchRank.floor ?? 0) < 1000 &&
                onLocateCreatorRank && (
                  <button
                    type="button"
                    disabled={locatingRankCreatorId === exactMatchCreator.id}
                    onClick={() =>
                      onLocateCreatorRank(
                        exactMatchCreator,
                        (exactMatchRank.floor ?? 0) >= 500 ? 10 : 5
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:text-amber-800 dark:hover:text-amber-200 cursor-pointer disabled:opacity-50"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>
                      {locatingRankCreatorId === exactMatchCreator.id
                        ? 'Checking Rank...'
                        : (exactMatchRank.floor ?? 0) >= 500
                          ? 'Scan Top 1,000'
                          : 'Find Exact Rank'}
                    </span>
                  </button>
                )}
              {exactMatchCreator && onSelectCreator && (
                <button
                  type="button"
                  onClick={() => onSelectCreator(exactMatchCreator)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 cursor-pointer"
                >
                  <span>{`Open @${exactMatchCreator.handle} Details`}</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleBackToTop100}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Back to Top 100</span>
              </button>
            </div>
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

      {/* Empty Live Creator Lookup State */}
      {!isSyncing && isEmptyLiveSearchResult && activeLiveSearch && (
        <section className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 px-6 py-10 max-w-lg mx-auto text-center space-y-3">
          <Users className="w-7 h-7 text-slate-400 dark:text-slate-500 mx-auto" />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {`No TikTok Shop Thailand sales found for ${
                activeLiveNormalized.handleCandidate
                  ? `@${activeLiveNormalized.handleCandidate}`
                  : `"${activeLiveSearch.query}"`
              } (${activePeriodTag})`}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Kalodata only lists creators with Thailand TikTok Shop sales in the selected window. Try checking the{' '}
              {alternatePeriodTag} window or verify the exact @username.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onSearchLiveCreators(activeLiveSearch.query, alternateDateRange)}
              className="h-9 px-3.5 rounded-lg bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{`Try ${alternatePeriodTag} Window`}</span>
            </button>
            <button
              type="button"
              onClick={handleBackToTop100}
              className="h-9 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Back to Top 100</span>
            </button>
          </div>
        </section>
      )}

      {/* Main Creator Board */}
      {!isSyncing && activeSnapshot && !isEmptyLiveSearchResult && (
        <>
          {/* 4-Column Affiliate Creator KPI Strip */}
          <section
            aria-label="Affiliate creator rank summary KPIs"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
          >
            <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3 flex flex-col justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {`${activeLiveSearch ? 'Matched Revenue' : 'Affiliate Revenue'} · ${activePeriodUpper}`}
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

          {/* Affiliate Creators Share of Total TikTok Shop Sales */}
          <section
            aria-label="Affiliate creators share of total TikTok Shop sales"
            className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3.5 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <PieChart className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                <span>
                  {`Affiliate Creators Share of TikTok Shop · ${activePeriodUpper}`}
                </span>
              </div>

              <div
                role="group"
                aria-label="Total TikTok Shop GMV reference"
                className="inline-flex items-center p-0.5 rounded-lg bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80"
              >
                <button
                  type="button"
                  aria-pressed={shareSourceMode === 'market'}
                  onClick={() => setShareSourceMode('market')}
                  className={`h-7 px-2.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    shareSourceMode === 'market'
                      ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  TikTok Shop TH
                </button>
                <button
                  type="button"
                  aria-pressed={shareSourceMode === 'custom'}
                  onClick={() => setShareSourceMode('custom')}
                  className={`h-7 px-2.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    shareSourceMode === 'custom'
                      ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  Custom Shop GMV
                </button>
              </div>
            </div>

            {shareSourceMode === 'custom' && (
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <label className="text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                  Total TikTok Shop GMV (THB)
                </label>
                <div className="relative flex-1 min-w-0">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                    ฿
                  </span>
                  <input
                    type="text"
                    inputMode="text"
                    aria-label="Enter total TikTok Shop GMV in THB"
                    value={customTotalShopGmvInput}
                    onChange={(e) => setCustomTotalShopGmvInput(e.target.value)}
                    placeholder="e.g. 2.5B, 800M, or 500,000,000"
                    className="w-full h-9 pl-7 pr-3 rounded-lg bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-xs font-mono-num tabular-nums text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500"
                  />
                </div>
              </div>
            )}

            {boardCreatorShare ? (
              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-num tabular-nums">
                    {`${
                      activeLiveSearch
                        ? `${scopedCreators.length} Matched ${scopedCreators.length === 1 ? 'Creator' : 'Creators'}`
                        : `Top ${scopedCreators.length} Affiliates`
                    } ${formatCompactThb(
                      boardCreatorShare.creatorGmvThb
                    )} / Total Shop ${formatCompactThb(boardCreatorShare.totalShopGmvThb)}`}
                  </div>
                  <div className="font-mono-num tabular-nums text-lg sm:text-xl font-bold tracking-tight text-teal-700 dark:text-teal-400">
                    {formatSharePercentage(boardCreatorShare.creatorSharePct)}
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(
                          boardCreatorShare.creatorSharePct > 0 ? 1.5 : 0,
                          boardCreatorShare.creatorSharePct
                        )
                      )}%`,
                    }}
                    className="h-full rounded-full bg-teal-600 dark:bg-teal-400 transition-all duration-200"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                  <span>
                    {`Affiliate Creators: ${formatSharePercentage(
                      boardCreatorShare.creatorSharePct
                    )} (${formatCompactThb(boardCreatorShare.creatorGmvThb)})`}
                  </span>
                  <span>
                    {`Rest of Market: ${formatSharePercentage(
                      boardCreatorShare.remainingSharePct
                    )} (${formatCompactThb(boardCreatorShare.remainingGmvThb)})`}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg bg-slate-50/90 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/80 p-2.5 text-xs">
                <span className="text-slate-600 dark:text-slate-300">
                  {shareSourceMode === 'market'
                    ? `Sync Product Rank Board (${activePeriodTag}) to fetch Total TikTok Shop TH GMV automatically, or enter Custom Shop GMV to calculate.`
                    : `Enter Total TikTok Shop GMV (${activePeriodTag}) above (e.g. 2B or 500M) to see what % Affiliate Creators sell.`}
                </span>
                {shareSourceMode === 'market' && onSyncMarketGmv && kalodataStatus.connected && (
                  <button
                    type="button"
                    onClick={() => onSyncMarketGmv(dateRange)}
                    className="h-8 px-3 rounded-lg bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {`Sync Market GMV (${activePeriodTag})`}
                  </button>
                )}
              </div>
            )}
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
                  {filteredCreators.length}{' '}
                  {activeLiveSearch
                    ? filteredCreators.length === 1
                      ? 'creator'
                      : 'creators'
                    : 'affiliates'}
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
              <div className="px-6 py-12 text-center space-y-3">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  {normalizedSearchInput.query && !activeLiveSearch
                    ? `${
                        normalizedSearchInput.handleCandidate
                          ? `@${normalizedSearchInput.handleCandidate}`
                          : `"${normalizedSearchInput.query}"`
                      } is not in the cached Top 100 Affiliate list.`
                    : 'No creators match your current filters.'}
                </p>
                {normalizedSearchInput.query && !activeLiveSearch && (
                  <div className="space-y-2">
                    <button
                      type="button"
                      disabled={isSyncing}
                      onClick={() =>
                        onSearchLiveCreators(normalizedSearchInput.query, dateRange)
                      }
                      className="h-9 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>
                        {`Search ${
                          normalizedSearchInput.handleCandidate
                            ? `@${normalizedSearchInput.handleCandidate}`
                            : `"${normalizedSearchInput.query}"`
                        } Live (${activePeriodTag})`}
                      </span>
                    </button>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Searches all Thailand TikTok Shop creators on Kalodata (~0.2 cr).
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Mobile / Compact Card List */}
                <div className="divide-y divide-slate-100 dark:divide-slate-800/90 md:hidden">
                  {paginatedCreators.map((creator, idx) => {
                    const safeProfileUrl = getSafeHttpUrl(creator.profileUrl);
                    const resolvedRank = resolveCreatorExactRank(creator, {
                      leaderboardCreators: matchingSnapshot?.creators ?? null,
                      leaderboardScope: 'affiliate',
                      isFromLeaderboard: !activeLiveSearch,
                    });
                    const rankBadge = formatCreatorRankBadge(resolvedRank);
                    const rowOrderRank = (safePage - 1) * CREATOR_PAGE_SIZE + idx + 1;
                    const displayRankText = activeLiveSearch
                      ? rankBadge.compact
                      : resolvedRank.isExact && resolvedRank.thailandRank !== null
                        ? String(resolvedRank.thailandRank)
                        : String(rowOrderRank);
                    const rankColorValue =
                      resolvedRank.isExact && resolvedRank.thailandRank !== null
                        ? resolvedRank.thailandRank
                        : 999;
                    const badgeLabel =
                      creator.creatorType || (isAffiliateCreator(creator) ? 'Affiliate' : undefined);
                    const isAffBadge = badgeLabel === 'Affiliate';
                    const isExactMatch = Boolean(
                      activeLiveSearch &&
                        isExactCreatorHandleMatch(creator, activeLiveSearch.query)
                    );
                    return (
                      <article
                        key={creator.id}
                        onClick={() => onSelectCreator?.(creator)}
                        className={`p-3.5 space-y-3 cursor-pointer transition-colors ${
                          isExactMatch
                            ? 'bg-teal-50/40 dark:bg-teal-950/20 hover:bg-teal-50/70 dark:hover:bg-teal-950/30'
                            : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/30'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              title={rankBadge.label}
                              className={`min-w-7 h-7 px-1.5 rounded-lg border text-xs font-mono-num tabular-nums font-bold inline-flex items-center justify-center shrink-0 ${getRankBadgeClass(
                                rankColorValue
                              )}`}
                            >
                              {displayRankText}
                            </span>
                            <CreatorAvatar creator={creator} />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                                  {creator.nickname}
                                </span>
                                {isExactMatch && (
                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70">
                                    Exact Match
                                  </span>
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
                              <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                @{creator.handle}
                                {creator.primaryCategory ? ` · ${creator.primaryCategory}` : ''}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {onToggleSaveCreator && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleSaveCreator(creator);
                                }}
                                aria-pressed={Boolean(savedCreatorIds?.has(creator.id))}
                                aria-label={
                                  savedCreatorIds?.has(creator.id)
                                    ? `Remove @${creator.handle} from Saved`
                                    : `Save @${creator.handle}`
                                }
                                title={
                                  savedCreatorIds?.has(creator.id)
                                    ? 'Saved Creator'
                                    : 'Save Creator'
                                }
                                className={`h-8 w-8 rounded-lg border inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                  savedCreatorIds?.has(creator.id)
                                    ? 'border-teal-500/80 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300'
                                    : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200'
                                }`}
                              >
                                <Bookmark
                                  className="w-3.5 h-3.5"
                                  fill={savedCreatorIds?.has(creator.id) ? 'currentColor' : 'none'}
                                />
                              </button>
                            )}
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
                        const resolvedRank = resolveCreatorExactRank(creator, {
                          leaderboardCreators: matchingSnapshot?.creators ?? null,
                          leaderboardScope: 'affiliate',
                          isFromLeaderboard: !activeLiveSearch,
                        });
                        const rankBadge = formatCreatorRankBadge(resolvedRank);
                        const rowOrderRank = (safePage - 1) * CREATOR_PAGE_SIZE + idx + 1;
                        const displayRankText = activeLiveSearch
                          ? rankBadge.compact
                          : resolvedRank.isExact && resolvedRank.thailandRank !== null
                            ? String(resolvedRank.thailandRank)
                            : String(rowOrderRank);
                        const rankColorValue =
                          resolvedRank.isExact && resolvedRank.thailandRank !== null
                            ? resolvedRank.thailandRank
                            : 999;
                        const badgeLabel =
                          creator.creatorType || (isAffiliateCreator(creator) ? 'Affiliate' : undefined);
                        const isAffBadge = badgeLabel === 'Affiliate';
                        const isExactMatch = Boolean(
                          activeLiveSearch &&
                            isExactCreatorHandleMatch(creator, activeLiveSearch.query)
                        );
                        return (
                          <tr
                            key={creator.id}
                            onClick={() => onSelectCreator?.(creator)}
                            className={`transition-colors cursor-pointer ${
                              isExactMatch
                                ? 'bg-teal-50/40 dark:bg-teal-950/20 hover:bg-teal-50/70 dark:hover:bg-teal-950/30'
                                : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/35'
                            }`}
                          >
                            <td className="py-3 pl-4 pr-2 align-middle">
                              <span
                                title={rankBadge.label}
                                className={`min-w-7 h-7 px-1.5 rounded-lg border text-xs font-mono-num tabular-nums font-bold inline-flex items-center justify-center whitespace-nowrap ${getRankBadgeClass(
                                  rankColorValue
                                )}`}
                              >
                                {displayRankText}
                              </span>
                            </td>
                            <td className="py-3 px-3 align-middle max-w-[280px]">
                              <div className="flex items-center gap-3 min-w-0">
                                <CreatorAvatar creator={creator} />
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                                      {creator.nickname}
                                    </span>
                                    {isExactMatch && (
                                      <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70">
                                        Exact Match
                                      </span>
                                    )}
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
                                {onToggleSaveCreator && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onToggleSaveCreator(creator);
                                    }}
                                    aria-pressed={Boolean(savedCreatorIds?.has(creator.id))}
                                    aria-label={
                                      savedCreatorIds?.has(creator.id)
                                        ? `Remove @${creator.handle} from Saved`
                                        : `Save @${creator.handle}`
                                    }
                                    title={
                                      savedCreatorIds?.has(creator.id)
                                        ? 'Saved Creator'
                                        : 'Save Creator'
                                    }
                                    className={`h-8 w-8 rounded-lg border inline-flex items-center justify-center transition-colors cursor-pointer ${
                                      savedCreatorIds?.has(creator.id)
                                        ? 'border-teal-500/80 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300'
                                        : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200'
                                    }`}
                                  >
                                    <Bookmark
                                      className="w-3.5 h-3.5"
                                      fill={
                                        savedCreatorIds?.has(creator.id) ? 'currentColor' : 'none'
                                      }
                                    />
                                  </button>
                                )}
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
