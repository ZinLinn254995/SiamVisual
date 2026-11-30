import { useMemo, useState } from 'react';
import { ArrowRight, Check, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import type { Translations } from '../i18n';
import { translateCategoryNameToMyanmar } from '../lib/categoryTranslations';
import { getStudioFallbackImage } from '../lib/media';
import type { BilingualText, Language, RecentSearchEntry } from '../types';
import { PAGE_SHELL_CLASS } from './PageHeaderBar';
import { PaginationBar } from './PaginationBar';
import { TranslatableProductName } from './ProductNameTooltip';

const SEARCH_HISTORY_PAGE_SIZE = 6;

interface SearchHistoryViewProps {
  entries: RecentSearchEntry[];
  activeRecentId: string | null;
  discoverRecentId?: string | null;
  language: Language;
  t: Translations;
  onOpenEntry: (entry: RecentSearchEntry) => void;
  onSelectDiscoverRecent?: (entry: RecentSearchEntry) => void;
  onDeleteEntry: (entryId: string) => void;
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
  activeRecentId,
  discoverRecentId,
  language,
  t,
  onOpenEntry,
  onSelectDiscoverRecent,
  onDeleteEntry,
}: SearchHistoryViewProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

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

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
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
      {/* Empty State */}
      {entries.length === 0 ? (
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
      )}
    </motion.section>
  );
}
