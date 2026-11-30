import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Bookmark, ExternalLink } from 'lucide-react';
import type { Translations } from '../i18n';
import { getStudioFallbackImage } from '../lib/media';
import {
  ensureProductV2Intelligence,
  type ExcludedIntelligenceCardItem,
  type RankedIntelligenceCardItem,
} from '../lib/productIntelligenceView';
import {
  evaluateSearchOpportunityScore,
  type SearchOpportunityScoreResult,
  type SearchScoreGrade,
} from '../lib/searchScoreEngine';
import { getTikTokShopProductUrl } from '../lib/tiktokLink';
import type {
  CardDensity,
  Language,
  ProductItem,
  ResultViewMode,
  ScoreGrade,
} from '../types';
import { TranslatableProductName } from './ProductNameTooltip';
import { ScoreRing } from './ScoreRing';

export interface ProductCardProps {
  product: ProductItem;
  intelligenceItem?: RankedIntelligenceCardItem | ExcludedIntelligenceCardItem;
  index: number;
  language: Language;
  isSaved: boolean;
  viewMode: ResultViewMode;
  density: CardDensity;
  nowMs?: number;
  t: Translations;
  onSelect: (product: ProductItem) => void;
  onToggleSave: (product: ProductItem) => void;
  onOpenScoreDetails: (product: ProductItem) => void;
}

function mapSearchGradeToRingGrade(grade: SearchScoreGrade): ScoreGrade {
  switch (grade) {
    case 'TOP':
      return 'top';
    case 'STRONG':
      return 'strong';
    case 'MODERATE':
      return 'fair';
    case 'WEAK':
    case 'NOT_MONETIZABLE':
    default:
      return 'low';
  }
}

function searchGradeSymbol(grade: SearchScoreGrade): string {
  switch (grade) {
    case 'TOP':
      return '★';
    case 'STRONG':
      return '◆';
    case 'MODERATE':
      return '●';
    default:
      return '▾';
  }
}

function getSearchGradeBadgeClass(grade: SearchScoreGrade): string {
  switch (grade) {
    case 'TOP':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'STRONG':
      return 'text-teal-700 dark:text-teal-400';
    case 'MODERATE':
      return 'text-amber-700 dark:text-amber-400';
    case 'NOT_MONETIZABLE':
    case 'WEAK':
      return 'text-rose-700 dark:text-rose-400';
    default:
      return 'text-slate-500 dark:text-slate-400';
  }
}

function formatCompactThb(value: number | null | undefined): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `฿${(value / 1_000_000).toFixed(1)}M`;
  if (abs >= 10_000) return `฿${Math.round(value / 1_000)}k`;
  if (abs >= 1_000) return `฿${(value / 1_000).toFixed(1)}k`;
  return `฿${Math.round(value).toLocaleString()}`;
}

function formatCompactCount(value: number | null | undefined): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (abs >= 10_000) return `${Math.round(value / 1_000)}k`;
  if (abs >= 1_000) return `${(value / 1_000).toFixed(1)}k`;
  return Math.round(value).toLocaleString();
}

function adaptWindowLabel(label: string, is30d: boolean): string {
  if (!is30d) return label;
  return label.replace(/7d/gi, '30d').replace(/၇\s*ရက်/g, '၃၀ ရက်');
}

export function ProductCard({
  product: rawProduct,
  intelligenceItem,
  language,
  isSaved,
  viewMode,
  density,
  nowMs,
  t,
  onSelect,
  onToggleSave,
  onOpenScoreDetails,
}: ProductCardProps) {
  const product = useMemo(
    () => intelligenceItem?.product ?? ensureProductV2Intelligence(rawProduct, { nowMs }),
    [intelligenceItem, rawProduct, nowMs]
  );

  const searchScore: SearchOpportunityScoreResult = useMemo(
    () =>
      intelligenceItem?.searchScore ??
      evaluateSearchOpportunityScore(product.validatedMetrics!),
    [intelligenceItem, product.validatedMetrics]
  );

  const fallbackSrc = getStudioFallbackImage(product.category);
  const [imgSrc, setImgSrc] = useState<string>(product.imageUrl || fallbackSrc);
  const [usingFallback, setUsingFallback] = useState<boolean>(!product.imageUrl);

  useEffect(() => {
    if (product.imageUrl) {
      setImgSrc(product.imageUrl);
      setUsingFallback(false);
    } else {
      setImgSrc(fallbackSrc);
      setUsingFallback(true);
    }
  }, [product.id, product.imageUrl, fallbackSrc]);

  const ringGrade = mapSearchGradeToRingGrade(searchScore.grade);
  const gradeLabel = t.v2.searchScore.grades[searchScore.grade];
  const gradeClass = getSearchGradeBadgeClass(searchScore.grade);
  const gradeSymbol = searchGradeSymbol(searchScore.grade);

  const dateRange =
    product.kalodataMetrics?.dateRange ?? product.validatedMetrics?.dateRange ?? 'last7Day';
  const is30d = dateRange === 'last30Day';

  const salesLabel = adaptWindowLabel(t.card.sales7d, is30d);
  const videoRevLabel = adaptWindowLabel(t.card.videoRev7d, is30d);

  const isZeroCommission =
    product.commissionRate === 0 || searchScore.status === 'NOT_MONETIZABLE';
  const priceText = product.priceThb !== null ? `฿${product.priceThb.toLocaleString()}` : '—';
  const commRateText = product.commissionRate !== null ? `${product.commissionRate}%` : '—';
  const commThbText =
    product.commissionThb !== null && product.commissionThb > 0
      ? `฿${Math.round(product.commissionThb).toLocaleString()}`
      : null;

  const salesVal = product.kalodataMetrics?.salesVolume7d ?? null;
  const videoRevVal = product.kalodataMetrics?.videoRevenueThb7d ?? null;
  const tiktokUrl = getTikTokShopProductUrl(product);
  const saveLabel = isSaved ? t.card.unsaveProduct : t.card.saveProduct;
  const titleLeadingClass = language === 'my' ? 'leading-[1.55]' : 'leading-snug';
  const isMicro = density === 'micro';
  const isCompact = density === 'compact';

  // Micro Grid View (ultra-dense visual browsing)
  if (viewMode === 'grid' && isMicro) {
    return (
      <article
        data-product-id={product.id}
        onClick={() => onSelect(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(product);
          }
        }}
        className="group flex flex-col rounded-xl bg-white dark:bg-[#131B24] border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-600 overflow-hidden transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
      >
        <div className="relative aspect-square w-full overflow-hidden bg-slate-50 dark:bg-[#0D131A] border-b border-slate-100 dark:border-slate-800/80">
          <img
            src={imgSrc}
            alt={product.thaiTitle}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => {
              if (imgSrc !== fallbackSrc) {
                setImgSrc(fallbackSrc);
                setUsingFallback(true);
              }
            }}
            className={`w-full h-full ${usingFallback ? 'object-cover' : 'object-contain p-1.5'}`}
          />
        </div>

        <div className="p-2 flex flex-col gap-1.5 flex-1">
          <TranslatableProductName
            as="h3"
            text={product.thaiTitle}
            product={product}
            className={`text-[11px] font-medium text-slate-900 dark:text-slate-100 line-clamp-2 select-text ${titleLeadingClass}`}
          />
          <div className="flex items-baseline justify-between gap-1 min-w-0">
            <span className="text-xs font-mono-num font-semibold text-slate-900 dark:text-slate-100 truncate">
              {priceText}
            </span>
            <span
              className={`text-[10px] font-mono-num font-semibold truncate ${
                isZeroCommission
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-teal-700 dark:text-teal-400'
              }`}
            >
              {commRateText}
            </span>
          </div>
          <div className="mt-auto flex items-center justify-between gap-1 pt-1 border-t border-slate-100 dark:border-slate-800/70">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenScoreDetails(product);
              }}
              aria-label={`${t.score.tooltipBtn}: ${searchScore.score ?? '—'}`}
              className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 cursor-pointer"
            >
              <ScoreRing score={searchScore.score} grade={ringGrade} size={28} strokeWidth={2.75} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(product);
              }}
              aria-pressed={isSaved}
              aria-label={saveLabel}
              className={`relative inline-flex items-center justify-center w-7 h-7 rounded-lg border transition-colors cursor-pointer before:content-[""] before:absolute before:-inset-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                isSaved
                  ? 'border-teal-500/40 bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </article>
    );
  }

  // List View
  if (viewMode === 'list') {
    return (
      <article
        onClick={() => onSelect(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(product);
          }
        }}
        className={`group flex items-start sm:items-center gap-3 sm:gap-4 rounded-2xl bg-white dark:bg-[#131B24] border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
          isMicro ? 'p-2.5' : 'p-3 sm:p-4'
        }`}
      >
        <div
          className={`rounded-xl overflow-hidden shrink-0 border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-[#0D131A] ${
            isMicro ? 'w-14 h-14' : isCompact ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-20 h-20 sm:w-24 sm:h-24'
          }`}
        >
          <img
            src={imgSrc}
            alt={product.thaiTitle}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => {
              if (imgSrc !== fallbackSrc) {
                setImgSrc(fallbackSrc);
                setUsingFallback(true);
              }
            }}
            className={`w-full h-full ${usingFallback ? 'object-cover' : 'object-contain p-1.5'}`}
          />
        </div>

        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span className={`font-semibold ${gradeClass}`}>
              <span aria-hidden="true">{gradeSymbol} </span>
              {gradeLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate max-w-[140px]">
              {product.categoryLabel[language] || product.categoryLabel.en}
            </span>
            {!isMicro && product.shopName && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate max-w-[140px]">{product.shopName}</span>
              </>
            )}
          </div>

          <TranslatableProductName
            as="h3"
            text={product.thaiTitle}
            product={product}
            className={`text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors line-clamp-2 select-text ${titleLeadingClass}`}
          />

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-num">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {priceText}
            </span>
            <span
              className={`font-semibold ${
                isZeroCommission
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-teal-700 dark:text-teal-400'
              }`}
            >
              {commRateText}
              {commThbText ? ` (${commThbText})` : ''}
            </span>
            {!isMicro && (
              <>
                <span className="text-slate-500 dark:text-slate-400">
                  {salesLabel}: <strong className="text-slate-700 dark:text-slate-200">{formatCompactCount(salesVal)}</strong>
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {videoRevLabel}: <strong className="text-slate-700 dark:text-slate-200">{formatCompactThb(videoRevVal)}</strong>
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenScoreDetails(product);
            }}
            aria-label={`${t.v2.searchScore.badgeShort}: ${searchScore.score ?? '—'}`}
            title={`${t.v2.searchScore.badgeShort}: ${gradeLabel}`}
            className="inline-flex flex-col items-center gap-0.5 rounded-xl p-1 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <ScoreRing
              score={searchScore.score}
              grade={ringGrade}
              size={isMicro ? 34 : 40}
              strokeWidth={3}
            />
            {!isMicro && (
              <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 leading-none">
                {t.v2.searchScore.badgeShort}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(product);
            }}
            aria-pressed={isSaved}
            aria-label={saveLabel}
            className={`relative inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors cursor-pointer before:content-[""] before:absolute before:-inset-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              isSaved
                ? 'border-teal-500/40 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </article>
    );
  }

  // Grid View (spacious / standard / compact)
  return (
    <article
      data-product-id={product.id}
      onClick={() => onSelect(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(product);
        }
      }}
      className="group flex flex-col rounded-2xl bg-white dark:bg-[#131B24] border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-600 overflow-hidden transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
    >
      {/* Product Image Header */}
      <div className="relative aspect-square w-full overflow-hidden bg-slate-50 dark:bg-[#0D131A] border-b border-slate-100 dark:border-slate-800/80">
        <img
          src={imgSrc}
          alt={product.thaiTitle}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => {
            if (imgSrc !== fallbackSrc) {
              setImgSrc(fallbackSrc);
              setUsingFallback(true);
            }
          }}
          className={`w-full h-full transition-transform duration-200 group-hover:scale-[1.03] ${
            usingFallback ? 'object-cover' : 'object-contain p-2.5'
          }`}
        />
      </div>

      {/* Card Body */}
      <div className={`flex flex-col flex-1 ${isCompact ? 'p-2.5 gap-2' : 'p-3.5 gap-3'}`}>
        {/* Header Row: Score Ring + Grade/Category + Save Bookmark */}
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenScoreDetails(product);
              }}
              aria-label={`${t.score.tooltipBtn}: ${searchScore.score ?? '—'}`}
              title={`${t.v2.searchScore.badgeShort}: ${gradeLabel}`}
              className="shrink-0 rounded-full hover:scale-105 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <ScoreRing
                score={searchScore.score}
                grade={ringGrade}
                size={isCompact ? 32 : 36}
                strokeWidth={3}
              />
            </button>

            <div className="min-w-0 flex-1">
              <div className={`text-[11px] font-semibold truncate leading-tight ${gradeClass}`}>
                <span aria-hidden="true">{gradeSymbol} </span>
                {gradeLabel}
              </div>
              {!isCompact && (
                <div className="text-[11px] text-slate-400 dark:text-slate-500 truncate leading-tight mt-0.5">
                  {product.categoryLabel[language] || product.categoryLabel.en}
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(product);
            }}
            aria-pressed={isSaved}
            aria-label={saveLabel}
            className={`relative inline-flex items-center justify-center shrink-0 rounded-xl border transition-colors cursor-pointer active:scale-95 before:content-[""] before:absolute before:-inset-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              isCompact ? 'w-8 h-8' : 'w-9 h-9'
            } ${
              isSaved
                ? 'border-teal-500/40 bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Title */}
        <TranslatableProductName
          as="h3"
          text={product.thaiTitle}
          product={product}
          className={`font-semibold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors line-clamp-2 select-text ${
            isCompact ? 'text-xs' : 'text-sm'
          } ${titleLeadingClass}`}
        />

        {/* 2-Column Core Metrics Grid */}
        <div className="grid grid-cols-2 gap-1.5 pt-0.5">
          <div className="rounded-lg bg-slate-50 dark:bg-[#0D131A] px-2 py-1.5 min-w-0">
            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
              {t.card.price}
            </div>
            <div className="text-xs sm:text-sm font-mono-num font-semibold text-slate-900 dark:text-slate-100 truncate">
              {priceText}
            </div>
          </div>

          <div className="rounded-lg bg-slate-50 dark:bg-[#0D131A] px-2 py-1.5 min-w-0">
            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
              {t.card.commission}
            </div>
            <div
              className={`text-xs sm:text-sm font-mono-num font-semibold truncate ${
                isZeroCommission
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-teal-700 dark:text-teal-400'
              }`}
            >
              {commRateText}
              {!isCompact && commThbText ? (
                <span className="text-[10px] font-normal text-slate-500 dark:text-slate-400 ml-1">
                  {commThbText}
                </span>
              ) : null}
            </div>
          </div>

          {!isCompact && (
            <>
              <div className="rounded-lg bg-slate-50 dark:bg-[#0D131A] px-2 py-1.5 min-w-0">
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {salesLabel}
                </div>
                <div className="text-xs font-mono-num font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {formatCompactCount(salesVal)}
                </div>
              </div>

              <div className="rounded-lg bg-slate-50 dark:bg-[#0D131A] px-2 py-1.5 min-w-0">
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {videoRevLabel}
                </div>
                <div className="text-xs font-mono-num font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {formatCompactThb(videoRevVal)}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {!isCompact && (
          <div className="mt-auto pt-1 flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(product);
              }}
              className="flex-1 min-h-[38px] px-3 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <span className="truncate">{t.card.createPlan}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>

            {tiktokUrl && (
              <a
                href={tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={t.card.openTikTokShop}
                title={t.card.openTikTokShop}
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
