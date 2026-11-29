import type { ReactNode, RefObject } from 'react';
import { Search, X } from 'lucide-react';

/** Unified outer container rhythm shared by Discover, Rank Board, Search History, and Saved Products. */
export const PAGE_SHELL_CLASS = 'max-w-6xl mx-auto px-3 sm:px-6 pt-3 sm:pt-4 pb-5 sm:pb-6';

/** Unified search field geometry (44px mobile touch target + 16px iOS zoom-safe font, 40px tablet/desktop). */
export const PAGE_SEARCH_INPUT_CLASS =
  'w-full h-11 sm:h-10 pl-10 pr-11 rounded-xl border border-slate-200/95 dark:border-slate-800 bg-white dark:bg-[#131B24] text-base sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 hover:border-slate-300 dark:hover:border-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500';

/** Unified clear-input button positioned inside the search bar. */
export const PAGE_SEARCH_CLEAR_BTN_CLASS =
  'absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-8 sm:w-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 active:scale-95 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500';

/** Unified primary CTA button (teal). */
export const PAGE_BTN_PRIMARY =
  'h-11 sm:h-10 px-3.5 sm:px-4 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500';

/** Unified secondary bordered button. */
export const PAGE_BTN_SECONDARY =
  'h-11 sm:h-10 px-3.5 sm:px-4 rounded-xl border border-slate-200/95 dark:border-slate-700/90 bg-white dark:bg-[#131B24] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500';

/** Unified subtle destructive button (hover red). */
export const PAGE_BTN_DANGER_SUBTLE =
  'h-11 sm:h-10 px-3.5 sm:px-4 rounded-xl border border-slate-200/95 dark:border-slate-700/90 bg-white dark:bg-[#131B24] text-slate-600 dark:text-slate-300 hover:text-red-600 hover:border-red-200 dark:hover:text-red-400 dark:hover:border-red-900/60 text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500';

/** Unified confirm destructive button (solid red). */
export const PAGE_BTN_DANGER =
  'h-11 sm:h-10 px-3.5 sm:px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500';

/** Unified segmented control container (total height matches h-11 sm:h-10). */
export const PAGE_SEGMENT_TRACK =
  'inline-flex items-center p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shrink-0';

/** Unified segmented control option button. */
export const PAGE_SEGMENT_ITEM_BASE =
  'h-9 sm:h-8 px-2.5 sm:px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500';

export const PAGE_SEGMENT_ITEM_ACTIVE =
  'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs';

export const PAGE_SEGMENT_ITEM_IDLE =
  'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200';

export interface PageSearchInputProps {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  clearAriaLabel: string;
  className?: string;
}

export function PageSearchInput({
  value,
  onChange,
  placeholder,
  clearAriaLabel,
  className = '',
}: PageSearchInputProps) {
  return (
    <div className={`relative min-w-0 ${className}`}>
      <Search
        aria-hidden="true"
        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={PAGE_SEARCH_INPUT_CLASS}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={clearAriaLabel}
          className={PAGE_SEARCH_CLEAR_BTN_CLASS}
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export interface PageHeaderBarProps {
  anchorRef?: RefObject<HTMLElement | null>;
  title: string;
  meta?: string | null;
  headerActions?: ReactNode;
  actionsLayout?: 'inline' | 'responsive' | 'wrap';
  searchSlot?: ReactNode;
  footerSlot?: ReactNode;
}

export function PageHeaderBar({
  anchorRef,
  title,
  meta,
  headerActions,
  actionsLayout = 'responsive',
  searchSlot,
  footerSlot,
}: PageHeaderBarProps) {
  const rowLayoutClass =
    actionsLayout === 'inline'
      ? 'flex items-center justify-between gap-2.5 sm:gap-4 min-w-0'
      : actionsLayout === 'wrap'
        ? 'flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 min-w-0'
        : 'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4 min-w-0';

  const actionsContainerClass =
    actionsLayout === 'inline'
      ? 'flex items-center gap-1.5 sm:gap-2 shrink-0'
      : actionsLayout === 'wrap'
        ? 'flex flex-wrap items-center gap-2 shrink-0'
        : 'flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto shrink-0';

  return (
    <section
      ref={anchorRef}
      className="pb-3.5 sm:pb-4 mb-3.5 sm:mb-4 border-b border-slate-200/85 dark:border-slate-800/90 space-y-2.5 sm:space-y-3"
    >
      <div className={rowLayoutClass}>
        <div className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-snug truncate">
            {title}
          </h1>
          {meta && (
            <span className="text-xs font-mono-num tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
              {meta}
            </span>
          )}
        </div>

        {headerActions && <div className={actionsContainerClass}>{headerActions}</div>}
      </div>

      {searchSlot && <div>{searchSlot}</div>}

      {footerSlot && <div>{footerSlot}</div>}
    </section>
  );
}
