import { useMemo, useRef, useState } from 'react';
import { ArrowRight, Download, ExternalLink, Trash2, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import type { Translations } from '../i18n';
import { translateCategoryNameToMyanmar } from '../lib/categoryTranslations';
import { getStudioFallbackImage } from '../lib/media';
import {
  evaluateSearchOpportunityScore,
  type SearchScoreGrade,
} from '../lib/searchScoreEngine.ts';
import { hydrateProductFromStorage } from '../lib/storage';
import { getTikTokShopProductUrl } from '../lib/tiktokLink';
import type { Language, SavedHistoryEntry } from '../types';
import {
  PAGE_BTN_PRIMARY,
  PAGE_BTN_SECONDARY,
  PAGE_SHELL_CLASS,
  PageHeaderBar,
} from './PageHeaderBar';
import { PaginationBar } from './PaginationBar';
import { TranslatableProductName } from './ProductNameTooltip';

const HISTORY_PAGE_SIZE = 6;

function historyGradeClass(grade: SearchScoreGrade): string {
  switch (grade) {
    case 'TOP':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'STRONG':
      return 'text-teal-700 dark:text-teal-400';
    case 'MODERATE':
      return 'text-amber-700 dark:text-amber-400';
    case 'WEAK':
    case 'NOT_MONETIZABLE':
      return 'text-rose-700 dark:text-rose-400';
    case 'INSUFFICIENT':
    default:
      return 'text-slate-600 dark:text-slate-400';
  }
}

function historyGradeSymbol(grade: SearchScoreGrade): string {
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
    case 'INSUFFICIENT':
    default:
      return '◌';
  }
}

interface HistoryViewProps {
  entries: SavedHistoryEntry[];
  recentSearchesCount?: number;
  language: Language;
  nowMs?: number;
  t: Translations;
  onOpenEntry: (entry: SavedHistoryEntry) => void;
  onDeleteEntry: (entryId: string) => void;
  onExportBackup: () => void;
  onImportBackupFile: (file: File) => void;
  onGoDiscover: () => void;
}

export function HistoryView({
  entries,
  recentSearchesCount = 0,
  language,
  nowMs,
  t,
  onOpenEntry,
  onDeleteEntry,
  onExportBackup,
  onImportBackupFile,
}: HistoryViewProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hydratedEntries = useMemo(
    () =>
      entries.map((entry) => ({
        ...entry,
        product: hydrateProductFromStorage(
          entry.product,
          nowMs !== undefined ? { nowMs } : undefined
        ),
      })),
    [entries, nowMs]
  );

  const totalPages = Math.max(1, Math.ceil(hydratedEntries.length / HISTORY_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedEntries = useMemo(() => {
    const start = (safePage - 1) * HISTORY_PAGE_SIZE;
    return hydratedEntries.slice(start, start + HISTORY_PAGE_SIZE);
  }, [hydratedEntries, safePage]);

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function formatSavedDate(iso: string): string {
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

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={PAGE_SHELL_CLASS}
    >
      <PageHeaderBar
        headerActions={
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5 w-full">
            <button
              type="button"
              onClick={onExportBackup}
              disabled={entries.length === 0}
              className={`${PAGE_BTN_SECONDARY} w-full`}
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{t.history.backupBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`${PAGE_BTN_PRIMARY} w-full`}
            >
              <Upload className="w-4 h-4 shrink-0" />
              <span>{t.history.restoreBtn}</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  onImportBackupFile(file);
                }
                e.target.value = '';
              }}
            />
          </div>
        }
      />

      {/* Empty State */}
      {entries.length === 0 ? (
        <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/85 dark:border-slate-800 px-6 py-12 text-center max-w-md mx-auto mt-4">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {t.history.emptyTitle}
          </p>
        </div>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {pagedEntries.map((entry) => {
              const fallback = getStudioFallbackImage(entry.product.category);
              const isConfirming = confirmDeleteId === entry.id;
              const primaryTitle = entry.product.thaiTitle;
              const displayCategoryLabel =
                language === 'my'
                  ? entry.product.categoryLabel.my && /[\u1000-\u109F]/.test(entry.product.categoryLabel.my)
                    ? entry.product.categoryLabel.my
                    : translateCategoryNameToMyanmar(
                        entry.product.categoryLabel.en || entry.product.categoryLabel.my,
                        entry.product.kalodataCategoryId
                      )
                  : entry.product.categoryLabel.en || entry.product.categoryLabel.my;
              const tiktokShopUrl = getTikTokShopProductUrl(entry.product);
              const entrySearchScore = evaluateSearchOpportunityScore(
                entry.product,
                nowMs !== undefined ? { nowMs } : undefined
              );

              return (
                <article
                  key={entry.id}
                  className="flex flex-col bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 rounded-xl overflow-hidden"
                >
                  <div className="flex items-start gap-3 p-3">
                    <img
                      src={entry.product.imageUrl || fallback}
                      alt={primaryTitle}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        if (e.currentTarget.src !== fallback) {
                          e.currentTarget.src = fallback;
                        }
                      }}
                      className="w-16 h-16 rounded-lg object-contain bg-slate-50 dark:bg-slate-900/70 p-1 border border-slate-100 dark:border-slate-800 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {(() => {
                          const savedIdeaNumbers = ([0, 1, 2] as const)
                            .filter((idx) => Boolean(entry.ideaPlans?.[idx]))
                            .map((idx) => idx + 1);
                          if (savedIdeaNumbers.length > 0) {
                            return (
                              <span className="font-medium text-teal-700 dark:text-teal-400">
                                {t.history.ideaPlansSavedLabel(savedIdeaNumbers)}
                              </span>
                            );
                          }
                          if (entry.plan?.conceptTitle?.[language]) {
                            return (
                              <span className="font-medium text-teal-700 dark:text-teal-400">
                                {entry.plan.conceptTitle[language]}
                              </span>
                            );
                          }
                          return <span>{displayCategoryLabel}</span>;
                        })()}
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="font-mono-num">{formatSavedDate(entry.savedAt)}</span>
                      </div>
                      <TranslatableProductName
                        as="h2"
                        text={primaryTitle}
                        product={entry.product}
                        className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-slate-100 line-clamp-2 select-text"
                      />
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate select-text">
                        {entry.product.shopName}
                      </p>
                    </div>
                  </div>

                  <div className="px-3 pb-3 mt-auto">
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-2 text-xs font-mono-num">
                      <div className="flex items-center gap-2 min-w-0 truncate select-text">
                        <span
                          className={`font-semibold tabular-nums ${historyGradeClass(
                            entrySearchScore.grade
                          )}`}
                        >
                          <span aria-hidden="true">
                            {historyGradeSymbol(entrySearchScore.grade)}{' '}
                          </span>
                          {entrySearchScore.score !== null
                            ? `${entrySearchScore.score}/100`
                            : '—'}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
                        <span className="text-slate-800 dark:text-slate-200 font-semibold">
                          {entry.product.priceThb !== null
                            ? `฿${entry.product.priceThb.toLocaleString()}`
                            : '—'}
                        </span>
                        <span className="text-teal-700 dark:text-teal-400 font-medium truncate">
                          {entry.product.commissionRate !== null
                            ? `${entry.product.commissionRate}%${
                                entry.product.commissionThb !== null
                                  ? ` · ฿${entry.product.commissionThb.toLocaleString()}`
                                  : ''
                              }`
                            : '—'}
                        </span>
                      </div>
                      {tiktokShopUrl && (
                        <a
                          href={tiktokShopUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={t.card.openTikTokShop}
                          aria-label={`${t.card.openTikTokShop}: ${primaryTitle}`}
                          className='relative font-sans h-9 sm:h-6 px-2.5 sm:px-1.5 rounded text-[11px] font-medium text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/50 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 before:content-[""] before:absolute before:-inset-1 sm:before:hidden'
                        >
                          <span>Shop</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      )}
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenEntry(entry)}
                        className="flex-1 min-w-[120px] h-10 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                      >
                        <span>{t.history.openPlan}</span>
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
                            {t.history.confirmDelete}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                          >
                            {t.history.cancel}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(entry.id)}
                          aria-label={t.history.deleteBtn}
                          title={t.history.deleteBtn}
                          className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-red-600 hover:border-red-200 dark:hover:border-red-900/60 transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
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
