import { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Check, ShoppingBag, Trash2, Users } from 'lucide-react';
import { motion } from 'motion/react';
import type { Translations } from '../i18n';
import { translateCategoryNameToMyanmar } from '../lib/categoryTranslations';
import { normalizeCreatorSearchQuery } from '../lib/creatorRankAnalytics';
import { getStudioFallbackImage } from '../lib/media';
import type {
  BilingualText,
  CreatorSearchHistoryEntry,
  Language,
  RankBoardCreatorItem,
  RecentSearchEntry,
  SearchDateRange,
} from '../types';
import { PAGE_SHELL_CLASS } from './PageHeaderBar';
import { PaginationBar } from './PaginationBar';
import { TranslatableProductName } from './ProductNameTooltip';

const SEARCH_HISTORY_PAGE_SIZE = 6;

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

interface SearchHistoryViewProps {
  entries: RecentSearchEntry[];
  creatorEntries?: CreatorSearchHistoryEntry[];
  savedCreatorIds?: Set<string>;
  activeRecentId: string | null;
  discoverRecentId?: string | null;
  language: Language;
  t: Translations;
  onOpenEntry: (entry: RecentSearchEntry) => void;
  onSelectDiscoverRecent?: (entry: RecentSearchEntry) => void;
  onDeleteEntry: (entryId: string) => void;
  onOpenCreatorSearchEntry?: (entry: CreatorSearchHistoryEntry) => void;
  onSelectCreatorFromHistory?: (
    creator: RankBoardCreatorItem,
    dateRange: SearchDateRange
  ) => void;
  onToggleSaveCreator?: (
    creator: RankBoardCreatorItem,
    dateRange: SearchDateRange
  ) => void;
  onDeleteCreatorSearchEntry?: (entryId: string) => void;
  onClearAll: () => void;
  onGoDiscover: () => void;
}

const HAS_MYANMAR_SCRIPT = /[\u1000-\u109F]/;

function localizeSavedCateLabel(lbl: BilingualText, language: Language): string {
  if (language === 'my') {
    if (lbl.my && HAS_MYANMAR_SCRIPT.test(lbl.my)) return lbl.my;
    return translateCategoryNameToMyanmar(lbl.en || lbl.my);
  }
  return lbl.en || lbl.my;
}

export function SearchHistoryView({
  entries,
  creatorEntries = [],
  savedCreatorIds,
  activeRecentId,
  discoverRecentId,
  language,
  t,
  onOpenEntry,
  onSelectDiscoverRecent,
  onDeleteEntry,
  onOpenCreatorSearchEntry,
  onSelectCreatorFromHistory,
  onToggleSaveCreator,
  onDeleteCreatorSearchEntry,
}: SearchHistoryViewProps) {
  const [historyTab, setHistoryTab] = useState<'products' | 'creators'>(() =>
    entries.length === 0 && creatorEntries.length > 0 ? 'creators' : 'products'
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmDeleteCreatorId, setConfirmDeleteCreatorId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [creatorPage, setCreatorPage] = useState(1);

  const effectiveDiscoverRecentId = useMemo(() => {
    if (entries.length === 0) return null;
    if (discoverRecentId && entries.some((entry) => entry.id === discoverRecentId)) {
      return discoverRecentId;
    }
    return entries[0]?.id ?? null;
  }, [entries, discoverRecentId]);

  const totalPages = Math.max(1, Math.ceil(entries.length / SEARCH_HISTORY_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedEntries = useMemo(() => {
    const start = (safePage - 1) * SEARCH_HISTORY_PAGE_SIZE;
    return entries.slice(start, start + SEARCH_HISTORY_PAGE_SIZE);
  }, [entries, safePage]);

  const creatorTotalPages = Math.max(
    1,
    Math.ceil(creatorEntries.length / SEARCH_HISTORY_PAGE_SIZE)
  );
  const safeCreatorPage = Math.min(creatorPage, creatorTotalPages);
  const pagedCreatorEntries = useMemo(() => {
    const start = (safeCreatorPage - 1) * SEARCH_HISTORY_PAGE_SIZE;
    return creatorEntries.slice(start, start + SEARCH_HISTORY_PAGE_SIZE);
  }, [creatorEntries, safeCreatorPage]);

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleCreatorPageChange(nextPage: number) {
    setCreatorPage(nextPage);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function formatDate(iso: string): string {
    try {
      return new Intl.DateTimeFormat(language === 'my' ? 'my-MM' : 'en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  }

  function getEntryModeLabel(entry: RecentSearchEntry): string {
    if (entry.mode === 'single_link') return t.searchHistoryPage.modeLink;
    if (entry.query.trim()) return t.searchHistoryPage.modeKeyword;
    if (entry.cateLabels.length > 0 || entry.cateIds.length > 0) {
      return t.searchHistoryPage.modeCategory;
    }
    return t.searchHistoryPage.modeDefault;
  }

  function getEntryWindowTag(entry: RecentSearchEntry): '7d' | '30d' {
    const firstDateRange =
      entry.products[0]?.kalodataMetrics?.dateRange ??
      entry.products[0]?.validatedMetrics?.dateRange;
    return firstDateRange === 'last30Day' ? '30d' : '7d';
  }

  function getEntryTitle(entry: RecentSearchEntry): string {
    const localizedCates = entry.cateLabels.map((lbl) =>
      localizeSavedCateLabel(lbl, language)
    );
    if (entry.mode === 'single_link') {
      return entry.products[0]?.clearTitle[language] || entry.query;
    }
    if (entry.query.trim()) {
      return localizedCates.length > 0
        ? `${entry.query.trim()} · ${localizedCates.join(', ')}`
        : entry.query.trim();
    }
    if (localizedCates.length > 0) {
      return localizedCates.join(', ');
    }
    return t.recent.defaultBestLabel;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={PAGE_SHELL_CLASS}
    >
      {/* 50-50% Products / Creators Search History Switcher */}
      <div
        role="group"
        aria-label="Search history category"
        className="mb-3.5 grid grid-cols-2 w-full p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80"
      >
        <button
          type="button"
          aria-pressed={historyTab === 'products'}
          onClick={() => setHistoryTab('products')}
          className={`h-9 px-3 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
            historyTab === 'products'
              ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
          <span>Products</span>
          <span className="font-mono-num tabular-nums text-[11px] opacity-75">
            ({entries.length})
          </span>
        </button>
        <button
          type="button"
          aria-pressed={historyTab === 'creators'}
          onClick={() => setHistoryTab('creators')}
          className={`h-9 px-3 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
            historyTab === 'creators'
              ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Users className="w-3.5 h-3.5 shrink-0" />
          <span>Creators</span>
          <span className="font-mono-num tabular-nums text-[11px] opacity-75">
            ({creatorEntries.length})
          </span>
        </button>
      </div>

      {/* Creator Search History View (Auto-Logged By-Name Lookups) */}
      {historyTab === 'creators' && (
        creatorEntries.length === 0 ? (
          <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/85 dark:border-slate-800 px-6 py-12 text-center max-w-md mx-auto mt-6">
            <Users className="w-7 h-7 text-slate-400 dark:text-slate-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              No creator search history yet. Creators searched by username or name in Rank → Creators are automatically logged here.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {pagedCreatorEntries.map((entry) => {
                const isLatest = creatorEntries[0]?.id === entry.id;
                const isConfirming = confirmDeleteCreatorId === entry.id;
                const normalized = normalizeCreatorSearchQuery(entry.query);
                const displayQuery = normalized.handleCandidate
                  ? `@${normalized.handleCandidate}`
                  : entry.query;
                const periodTag = entry.dateRange === 'last30Day' ? '30d' : '7d';
                const topCreators = entry.creators.slice(0, 2);

                return (
                  <article
                    key={entry.id}
                    className="flex flex-col bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 rounded-xl p-3.5 transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      {isLatest && (
                        <>
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {t.searchHistoryPage.latestTag}
                          </span>
                          <span aria-hidden="true">·</span>
                        </>
                      )}
                      <span>Creator Lookup</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num font-semibold text-slate-700 dark:text-slate-300">
                        {periodTag}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num tabular-nums">
                        {formatDate(entry.searchedAt)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num tabular-nums">
                        {entry.creators.length}{' '}
                        {entry.creators.length === 1 ? 'match' : 'matches'}
                      </span>
                    </div>

                    <h2 className="mt-1.5 font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 truncate select-text">
                      {displayQuery}
                    </h2>

                    {topCreators.length > 0 ? (
                      <div className="mt-2.5 space-y-1.5">
                        {topCreators.map((creator) => {
                          const safeAvatar = getSafeHttpUrl(creator.avatarUrl);
                          const isSaved = Boolean(savedCreatorIds?.has(creator.id));
                          const initial = (creator.nickname || creator.handle || 'C')
                            .replace(/^@/, '')
                            .slice(0, 1)
                            .toUpperCase();
                          return (
                            <div
                              key={creator.id}
                              className="flex items-center justify-between gap-2 rounded-lg bg-slate-50/90 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/80 px-2.5 py-2"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                {safeAvatar ? (
                                  <img
                                    src={safeAvatar}
                                    alt={creator.nickname}
                                    referrerPolicy="no-referrer"
                                    className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                                  />
                                ) : (
                                  <div
                                    aria-hidden="true"
                                    className="w-8 h-8 rounded-full shrink-0 bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800/70 flex items-center justify-center text-xs font-bold text-teal-700 dark:text-teal-300"
                                  >
                                    {initial}
                                  </div>
                                )}
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    {typeof creator.thailandRank === 'number' &&
                                    creator.thailandRank >= 1 ? (
                                      <span className="px-1.5 py-0.5 rounded bg-teal-50 dark:bg-teal-950/50 border border-teal-200/80 dark:border-teal-800/70 font-mono-num tabular-nums font-bold text-[10px] text-teal-700 dark:text-teal-300 shrink-0">
                                        {`#${creator.thailandRank.toLocaleString()}`}
                                      </span>
                                    ) : typeof creator.thailandRankFloor === 'number' &&
                                      creator.thailandRankFloor >= 1 ? (
                                      <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-mono-num tabular-nums font-semibold text-[10px] text-slate-600 dark:text-slate-300 shrink-0">
                                        {`>${creator.thailandRankFloor.toLocaleString()}`}
                                      </span>
                                    ) : null}
                                    <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                                      {creator.nickname}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                    @{creator.handle}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="font-mono-num tabular-nums text-xs font-bold text-slate-900 dark:text-white">
                                  {formatCompactThb(creator.revenueThb)}
                                </span>
                                {onToggleSaveCreator && (
                                  <button
                                    type="button"
                                    onClick={() => onToggleSaveCreator(creator, entry.dateRange)}
                                    aria-pressed={isSaved}
                                    aria-label={
                                      isSaved
                                        ? `Remove @${creator.handle} from Saved`
                                        : `Save @${creator.handle}`
                                    }
                                    title={isSaved ? 'Saved Creator' : 'Save Creator'}
                                    className={`h-7 w-7 rounded-md border inline-flex items-center justify-center transition-colors cursor-pointer ${
                                      isSaved
                                        ? 'border-teal-500/80 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300'
                                        : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800'
                                    }`}
                                  >
                                    <Bookmark
                                      className="w-3.5 h-3.5"
                                      fill={isSaved ? 'currentColor' : 'none'}
                                    />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                        {entry.creators.length > 2 && (
                          <div className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400 pl-1">
                            +{entry.creators.length - 2} more creators
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                        No Thailand TikTok Shop sales matched in this {periodTag} window.
                      </p>
                    )}

                    <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/90 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenCreatorSearchEntry?.(entry)}
                        className="flex-1 min-w-[116px] h-10 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer"
                      >
                        <span>Open Results</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      {entry.creators[0] && onSelectCreatorFromHistory && (
                        <button
                          type="button"
                          onClick={() =>
                            onSelectCreatorFromHistory(entry.creators[0], entry.dateRange)
                          }
                          className="h-10 px-3 rounded-lg border border-teal-200 dark:border-teal-800/80 bg-teal-50/70 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 hover:bg-teal-100/70 dark:hover:bg-teal-950/70 text-xs font-semibold whitespace-nowrap cursor-pointer"
                        >
                          Details
                        </button>
                      )}

                      {isConfirming ? (
                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteCreatorSearchEntry?.(entry.id);
                              setConfirmDeleteCreatorId(null);
                            }}
                            className="h-10 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
                          >
                            {t.searchHistoryPage.confirmDelete}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCreatorId(null)}
                            className="h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap cursor-pointer"
                          >
                            {t.searchHistoryPage.cancel}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCreatorId(entry.id)}
                          aria-label={t.searchHistoryPage.deleteBtn}
                          title={t.searchHistoryPage.deleteBtn}
                          className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-red-600 hover:border-red-200 dark:hover:border-red-900/60 transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
            <PaginationBar
              currentPage={safeCreatorPage}
              totalPages={creatorTotalPages}
              t={t}
              onPageChange={handleCreatorPageChange}
              className="mt-5"
            />
          </>
        )
      )}

      {/* Product Search History View */}
      {historyTab === 'products' && (entries.length === 0 ? (
        <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/85 dark:border-slate-800 px-6 py-12 text-center max-w-md mx-auto mt-6">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {t.searchHistoryPage.emptyTitle}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {pagedEntries.map((entry) => {
                const isLatest = entries[0]?.id === entry.id;
                const isDiscoverSelected = effectiveDiscoverRecentId === entry.id;
                const isCurrentlyShown = activeRecentId === entry.id;
                const isConfirming = confirmDeleteId === entry.id;
                const previews = entry.products.slice(0, 4);

                return (
                  <article
                    key={entry.id}
                    role={onSelectDiscoverRecent ? 'button' : undefined}
                    tabIndex={onSelectDiscoverRecent ? 0 : undefined}
                    aria-pressed={onSelectDiscoverRecent ? isDiscoverSelected : undefined}
                    onClick={() => {
                      if (!onSelectDiscoverRecent) return;
                      if (window.getSelection()?.toString()) return;
                      onSelectDiscoverRecent(entry);
                    }}
                    onKeyDown={(e) => {
                      if (!onSelectDiscoverRecent || e.target !== e.currentTarget) return;
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectDiscoverRecent(entry);
                      }
                    }}
                    className={`flex flex-col bg-white dark:bg-[#131B24] border rounded-xl p-3.5 transition-colors ${
                      onSelectDiscoverRecent
                        ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500'
                        : ''
                    } ${
                      isDiscoverSelected
                        ? 'border-teal-500/90 dark:border-teal-600 ring-1 ring-teal-500/15'
                        : isCurrentlyShown
                          ? 'border-teal-400/70 dark:border-teal-800 hover:border-teal-400 dark:hover:border-teal-600'
                          : 'border-slate-200/90 dark:border-slate-800 hover:border-teal-400/80 dark:hover:border-teal-700'
                    }`}
                  >
                    {/* Unboxed Metadata Header Row */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      {isDiscoverSelected && (
                        <>
                          <span className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-400">
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span>{t.searchHistoryPage.onDiscoverTag}</span>
                          </span>
                          <span aria-hidden="true">·</span>
                        </>
                      )}
                      {isLatest && (
                        <>
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {t.searchHistoryPage.latestTag}
                          </span>
                          <span aria-hidden="true">·</span>
                        </>
                      )}
                      <span>{getEntryModeLabel(entry)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num font-semibold text-slate-700 dark:text-slate-300">
                        {getEntryWindowTag(entry)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num tabular-nums">
                        {formatDate(entry.searchedAt)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num tabular-nums">
                        {t.recent.itemsCount(entry.products.length)}
                      </span>
                    </div>

                    {/* Search Title */}
                    {entry.mode === 'single_link' && entry.products[0] ? (
                      <TranslatableProductName
                        as="h2"
                        text={getEntryTitle(entry)}
                        product={entry.products[0]}
                        className="mt-1.5 font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 line-clamp-2 select-text"
                      />
                    ) : (
                      <h2 className="mt-1.5 font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 line-clamp-2 select-text">
                        {getEntryTitle(entry)}
                      </h2>
                    )}

                    {/* Product Thumbnail Strip Preview */}
                    {previews.length > 0 && (
                      <div className="mt-2.5 flex items-center gap-1.5">
                        {previews.map((product) => {
                          const fallback = getStudioFallbackImage(product.category);
                          return (
                            <img
                              key={product.id}
                              src={product.imageUrl || fallback}
                              alt={product.clearTitle[language]}
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                if (e.currentTarget.src !== fallback) {
                                  e.currentTarget.src = fallback;
                                }
                              }}
                              className="w-10 h-10 rounded-lg object-cover bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shrink-0"
                            />
                          );
                        })}
                        {entry.products.length > 4 && (
                          <span className="ml-1 text-xs font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                            +{entry.products.length - 4}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Top Product Sample Line */}
                    {entry.products[0] && (
                      <TranslatableProductName
                        as="p"
                        text={entry.products[0].clearTitle[language]}
                        product={entry.products[0]}
                        className="mt-2 text-xs text-slate-500 dark:text-slate-400 truncate select-text"
                      />
                    )}

                    {/* Action Buttons */}
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800/90 flex flex-wrap items-center gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenEntry(entry)}
                        className="flex-1 min-w-[124px] h-10 px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                      >
                        <span>{t.searchHistoryPage.openResultsBtn}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      {isConfirming ? (
                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteEntry(entry.id);
                              setConfirmDeleteId(null);
                            }}
                            className="h-10 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                          >
                            {t.searchHistoryPage.confirmDelete}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                          >
                            {t.searchHistoryPage.cancel}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(entry.id)}
                          aria-label={t.searchHistoryPage.deleteBtn}
                          title={t.searchHistoryPage.deleteBtn}
                          className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-red-600 hover:border-red-200 dark:hover:border-red-900/60 transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
              </div>
              <PaginationBar
                currentPage={safePage}
                totalPages={totalPages}
                t={t}
                onPageChange={handlePageChange}
                className="mt-5"
              />
        </>
      ))}
    </motion.section>
  );
}
