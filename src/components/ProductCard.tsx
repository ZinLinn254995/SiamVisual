import { useEffect, useMemo, useState } from 'react';
import { Bookmark } from 'lucide-react';
import { UI_STRINGS } from '../i18n';
import { getStudioFallbackImage } from '../lib/media';
import { ensureProductV2Intelligence } from '../lib/productIntelligenceView';
import {
  evaluateSearchOpportunityScore,
  type SearchOpportunityScoreResult,
  type SearchScoreGrade,
} from '../lib/searchScoreEngine';
import type { Language, ProductItem, ResultViewMode, ScoreGrade } from '../types';
import { ScoreRing } from './ScoreRing';

export interface ProductCardProps {
  product: ProductItem;
  searchScore?: SearchOpportunityScoreResult;
  rank?: number;
  variant?: ResultViewMode;
  language: Language;
  isSaved: boolean;
  selected?: boolean;
  onSelect: (product: ProductItem) => void;
  onToggleSave: (product: ProductItem) => void;
}

function mapGrade(grade: SearchScoreGrade): ScoreGrade {
  switch (grade) {
    case 'TOP':
      return 'top';
    case 'STRONG':
      return 'strong';
    case 'MODERATE':
      return 'fair';
    default:
      return 'low';
  }
}

export function ProductCard({
  product: rawProduct,
  searchScore: precomputedScore,
  rank,
  variant = 'grid',
  language,
  isSaved,
  selected = false,
  onSelect,
  onToggleSave,
}: ProductCardProps) {
  const ui = UI_STRINGS[language];
  const product = useMemo(
    () => (precomputedScore ? rawProduct : ensureProductV2Intelligence(rawProduct)),
    [rawProduct, precomputedScore]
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

  const searchScore = useMemo(
    () => precomputedScore ?? evaluateSearchOpportunityScore(product.validatedMetrics!),
    [precomputedScore, product.validatedMetrics]
  );
  const scoreGrade = mapGrade(searchScore.grade);

  const isZeroCommission =
    product.commissionRate === 0 || searchScore.status === 'NOT_MONETIZABLE';
  const priceText = product.priceThb !== null ? `฿${product.priceThb.toLocaleString()}` : '—';
  const commText = product.commissionRate !== null ? `${product.commissionRate}%` : '—';
  const saveLabel = isSaved ? ui.actions.unsave : ui.actions.save;

  const borderClass = selected
    ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/30'
    : 'border-[var(--border-default)] hover:border-[var(--border-strong)]';

  if (variant === 'list') {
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
        className={`group flex items-center gap-3 p-3 rounded-[var(--radius-card)] bg-[var(--surface-card)] border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${borderClass}`}
      >
        {rank !== undefined && (
          <span
            className={`w-7 shrink-0 text-center font-mono-num tabular-nums text-xs font-semibold ${
              rank <= 3 ? 'text-[var(--accent-text)]' : 'text-[var(--text-muted)]'
            }`}
          >
            #{rank}
          </span>
        )}
        <div
          className={`w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[var(--border-subtle)] ${
            usingFallback ? 'bg-[var(--surface-subtle)]' : 'bg-[var(--surface-subtle)] p-1.5'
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
            className={`w-full h-full ${usingFallback ? 'object-cover' : 'object-contain'}`}
          />
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          <h3 className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors line-clamp-2 leading-snug">
            {product.thaiTitle}
          </h3>

          <div className="flex items-center gap-2.5 text-sm font-mono-num tabular-nums">
            <span className="font-semibold text-[var(--text-primary)]">{priceText}</span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              ·
            </span>
            <span
              className={`font-semibold ${
                isZeroCommission ? 'text-[var(--danger)]' : 'text-[var(--accent-text)]'
              }`}
            >
              {commText}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <ScoreRing score={searchScore.score} grade={scoreGrade} size={38} strokeWidth={3} />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(product);
            }}
            aria-pressed={isSaved}
            aria-label={saveLabel}
            className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[var(--radius-control)] transition-colors cursor-pointer shrink-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              isSaved
                ? 'text-[var(--accent-text)] bg-[var(--accent-soft)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </article>
    );
  }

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
      className={`group flex flex-col rounded-[var(--radius-card)] bg-[var(--surface-card)] border overflow-hidden transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${borderClass}`}
    >
      <div
        className={`relative aspect-square w-full overflow-hidden border-b border-[var(--border-subtle)] ${
          usingFallback ? 'bg-[var(--surface-subtle)]' : 'bg-[var(--surface-subtle)] p-2'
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
          className={`w-full h-full transition-transform duration-200 group-hover:scale-[1.03] ${
            usingFallback ? 'object-cover' : 'object-contain'
          }`}
        />

        {rank !== undefined && (
          <span
            className={`absolute top-1.5 left-1.5 px-2 py-0.5 rounded-lg border backdrop-blur-sm font-mono-num tabular-nums text-[11px] font-semibold ${
              rank <= 3
                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : 'border-[var(--border-default)] bg-[var(--surface-overlay)] text-[var(--text-primary)]'
            }`}
          >
            #{rank}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(product);
          }}
          aria-pressed={isSaved}
          aria-label={saveLabel}
          className={`absolute top-1.5 right-1.5 inline-flex items-center justify-center w-9 h-9 rounded-[var(--radius-control)] border backdrop-blur-sm transition-colors cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 before:content-[""] before:absolute before:-inset-1 ${
            isSaved
              ? 'border-[var(--accent-border)] bg-[var(--surface-overlay)] text-[var(--accent-text)]'
              : 'border-[var(--border-default)] bg-[var(--surface-overlay)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-col flex-1 p-3 gap-2.5">
        <h3 className="text-[13px] sm:text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors line-clamp-2 leading-snug min-h-[2.4em]">
          {product.thaiTitle}
        </h3>

        <div className="mt-auto pt-1 flex items-center justify-between gap-2">
          <div className="min-w-0 flex flex-col">
            <span className="text-sm font-mono-num tabular-nums font-semibold text-[var(--text-primary)] truncate">
              {priceText}
            </span>
            <span
              className={`text-xs font-mono-num tabular-nums font-semibold truncate ${
                isZeroCommission ? 'text-[var(--danger)]' : 'text-[var(--accent-text)]'
              }`}
            >
              {commText}
            </span>
          </div>

          <ScoreRing score={searchScore.score} grade={scoreGrade} size={36} strokeWidth={3} />
        </div>
      </div>
    </article>
  );
}
