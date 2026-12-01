import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  ExternalLink,
  ShoppingBag,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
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
import type { Language, SavedCreatorEntry, SavedHistoryEntry } from '../types';
import {
  PAGE_BTN_PRIMARY,
  PAGE_BTN_SECONDARY,
  PAGE_SHELL_CLASS,
  PageHeaderBar,
} from './PageHeaderBar';
import { PaginationBar } from './PaginationBar';
import { TranslatableProductName } from './ProductNameTooltip';

const HISTORY_PAGE_SIZE = 6;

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
  savedCreators?: SavedCreatorEntry[];
  recentSearchesCount?: number;
  language: Language;
  nowMs?: number;
  t: Translations;
  onOpenEntry: (entry: SavedHistoryEntry) => void;
  onDeleteEntry: (entryId: string) => void;
  onOpenSavedCreator?: (entry: SavedCreatorEntry) => void;
  onDeleteSavedCreator?: (entryId: string) => void;
  onExportBackup: () => void;
  onImportBackupFile: (file: File) => void;
  onGoDiscover: () => void;
}

export function HistoryView({
  entries,
  savedCreators = [],
  language,
  nowMs,
  t,
  onOpenEntry,
  onDeleteEntry,
  onOpenSavedCreator,
  onDeleteSavedCreator,
  onExportBackup,
  onImportBackupFile,
}: HistoryViewProps) {
  const [savedTab, setSavedTab] = useState<'products' | 'creators'>(() =>
    entries.length === 0 && savedCreators.length > 0 ? 'creators' : 'products'
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmDeleteCreatorId, setConfirmDeleteCreatorId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [creatorPage, setCreatorPage] = useState(1);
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

  const creatorTotalPages = Math.max(1, Math.ceil(savedCreators.length / HISTORY_PAGE_SIZE));
  const safeCreatorPage = Math.min(creatorPage, creatorTotalPages);
  const pagedCreators = useMemo(() => {
    const start = (safeCreatorPage - 1) * HISTORY_PAGE_SIZE;
    return savedCreators.slice(start, start + HISTORY_PAGE_SIZE);
  }, [savedCreators, safeCreatorPage]);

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
              disabled={entries.length === 0 && savedCreators.length === 0}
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

      {/* 50-50% Products / Creators Saved Switcher */}
      <div
        role="group"
        aria-label="Saved items category"
        className="mt-3 grid grid-cols-2 w-full p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80"
      >
        <button
          type="button"
          aria-pressed={savedTab === 'products'}
          onClick={() => setSavedTab('products')}
          className={`h-9 px-3 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
            savedTab === 'products'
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
          aria-pressed={savedTab === 'creators'}
          onClick={() => setSavedTab('creators')}
          className={`h-9 px-3 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
            savedTab === 'creators'
              ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Users className="w-3.5 h-3.5 shrink-0" />
          <span>Creators</span>
          <span className="font-mono-num tabular-nums text-[11px] opacity-75">
            ({savedCreators.length})
          </span>
        </button>
      </div>

      {/* Saved Creators View */}
      {savedTab === 'creators' && (
        savedCreators.length === 0 ? (
          <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/85 dark:border-slate-800 px-6 py-12 text-center max-w-md mx-auto mt-4">
            <Users className="w-7 h-7 text-slate-400 dark:text-slate-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              No saved creators yet. Tap the bookmark button on any creator in Rank Board or Creator Details to save them here.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {pagedCreators.map((entry) => {
                const { creator } = entry;
                const safeAvatar = getSafeHttpUrl(creator.avatarUrl);
                const safeProfileUrl = getSafeHttpUrl(creator.profileUrl);
                const isConfirming = confirmDeleteCreatorId === entry.id;
                const initial = (creator.nickname || creator.handle || 'C')
                  .replace(/^@/, '')
                  .slice(0, 1)
                  .toUpperCase();
                const periodTag = entry.dateRange === 'last30Day' ? '30d' : '7d';

                return (
                  <article
                    key={entry.id}
                    className="flex flex-col bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 rounded-xl overflow-hidden"
                  >
                    <div className="flex items-start gap-3 p-3.5">
                      {safeAvatar ? (
                        <img
                          src={safeAvatar}
                          alt={creator.nickname}
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 shrink-0"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="w-11 h-11 rounded-full shrink-0 bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800/70 flex items-center justify-center text-sm font-bold text-teal-700 dark:text-teal-300"
                        >
                          {initial}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {typeof creator.thailandRank === 'number' &&
                          creator.thailandRank >= 1 ? (
                            <span className="px-1.5 py-0.5 rounded bg-teal-50 dark:bg-teal-950/50 border border-teal-200/80 dark:border-teal-800/70 font-mono-num tabular-nums font-bold text-[10px] text-teal-700 dark:text-teal-300">
                              {`TH #${creator.thailandRank.toLocaleString()}`}
                            </span>
                          ) : typeof creator.thailandRankFloor === 'number' &&
                            creator.thailandRankFloor >= 1 ? (
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-mono-num tabular-nums font-semibold text-[10px] text-slate-600 dark:text-slate-300">
                              {`> #${creator.thailandRankFloor.toLocaleString()}`}
                            </span>
                          ) : null}
                          <span className="font-mono-num font-semibold text-teal-700 dark:text-teal-400">
                            {periodTag}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num">{formatSavedDate(entry.savedAt)}</span>
                        </div>
                        <h2 className="mt-0.5 font-display text-sm font-semibold text-slate-900 dark:text-slate-100 truncate select-text">
                          {creator.nickname}
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate select-text">
                          @{creator.handle}
                          {creator.primaryCategory ? ` · ${creator.primaryCategory}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="px-3.5 pb-3.5 mt-auto space-y-2.5">
                      <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-50/90 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/80 p-2.5">
                        <div>
                          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            {`GMV (${periodTag})`}
                          </div>
                          <div className="mt-0.5 font-mono-num tabular-nums text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                            {formatCompactThb(creator.revenueThb)}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Units
                          </div>
                          <div className="mt-0.5 font-mono-num tabular-nums text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                            {formatCompactCount(creator.salesVolume)}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Followers
                          </div>
                          <div className="mt-0.5 font-mono-num tabular-nums text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                            {formatCompactCount(creator.followerCount)}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenSavedCreator?.(entry)}
                          className="flex-1 min-w-[120px] h-10 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                        >
                          <span>Creator Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        {safeProfileUrl && (
                          <a
                            href={safeProfileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${creator.nickname} on TikTok`}
                            title="Open on TikTok"
                            className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}

                        {isConfirming ? (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteSavedCreator?.(entry.id);
                                setConfirmDeleteCreatorId(null);
                              }}
                              className="h-10 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
                            >
                              {t.history.confirmDelete}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteCreatorId(null)}
                              className="h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap cursor-pointer"
                            >
                              {t.history.cancel}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCreatorId(entry.id)}
                            aria-label={`Remove @${creator.handle} from Saved`}
                            title="Remove from Saved"
                            className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-red-600 hover:border-red-200 dark:hover:border-red-900/60 transition-colors shrink-0 cursor-pointer"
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
              currentPage={safeCreatorPage}
              totalPages={creatorTotalPages}
              t={t}
              onPageChange={handleCreatorPageChange}
              className="mt-5"
            />
          </>
        )
      )}

      {/* Saved Products View */}
      {savedTab === 'products' && (entries.length === 0 ? (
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
      ))}
    </motion.section>
  );
}
