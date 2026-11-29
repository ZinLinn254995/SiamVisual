import type { ReactNode } from 'react';
import { useState } from 'react';
import { ArrowUpDown, ChevronDown, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { Translations } from '../i18n';
import {
  DEFAULT_DISCOVERY_FILTER_STATE,
  type DiscoveryFilterPoolCounts,
  type DiscoveryFilterState,
  type DiscoveryPriceBand,
  type DiscoveryShortlistPreset,
  type DiscoverySortMode,
} from '../lib/discoveryFilterEngine';
import { CustomSelect, type CustomSelectOption } from './CustomSelect';

interface DiscoveryFilterBarProps {
  state: DiscoveryFilterState;
  counts: DiscoveryFilterPoolCounts;
  dateRange?: 'last7Day' | 'last30Day';
  t: Translations;
  onChange: (next: DiscoveryFilterState) => void;
  rightSlot?: ReactNode;
}

const PRESET_ORDER: DiscoveryShortlistPreset[] = [
  'all',
  'monetizable_only',
  'video_proven',
  'strong_earnings',
  'rising_trend',
];

const SORT_ORDER: DiscoverySortMode[] = [
  'search_score_desc',
  'video_revenue_desc',
  'payout_desc',
  'commission_desc',
  'revenue_desc',
  'sales_desc',
];

const COMMISSION_STEPS: readonly (number | null)[] = [null, 5, 10, 15];
const VIDEO_SHARE_STEPS: readonly (number | null)[] = [null, 25, 50];
const PRICE_BAND_ORDER: readonly DiscoveryPriceBand[] = [
  'all',
  'under_300',
  '300_1000',
  'over_1000',
];

export function DiscoveryFilterBar({
  state,
  counts,
  dateRange,
  t,
  onChange,
  rightSlot,
}: DiscoveryFilterBarProps) {
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);
  const copy = t.v2.discoveryFilter;
  const is30d = dateRange === 'last30Day';
  const effectiveSort: DiscoverySortMode =
    state.sortMode === 'intelligence' ? 'search_score_desc' : state.sortMode;
  const activeAdvancedCount =
    (state.minCommissionPct !== null ? 1 : 0) +
    (state.minVideoSharePct !== null ? 1 : 0) +
    (state.priceBand !== 'all' ? 1 : 0);
  const showAdvancedRow = isFiltersExpanded || activeAdvancedCount > 0;
  const isDefault =
    state.preset === 'all' &&
    state.minCommissionPct === null &&
    state.minVideoSharePct === null &&
    state.priceBand === 'all' &&
    effectiveSort === 'search_score_desc';

  const presetCountMap: Record<DiscoveryShortlistPreset, number> = {
    all: counts.totalCount,
    monetizable_only: counts.monetizableCount,
    video_proven: counts.videoProvenCount,
    strong_earnings: counts.strongEarningsCount,
    rising_trend: counts.risingTrendCount,
  };

  const sortOptions: CustomSelectOption[] = SORT_ORDER.map((mode) => {
    const rawLabel = copy.sortOptions[mode];
    return {
      value: mode,
      label: is30d
        ? rawLabel.replace(/7d/g, '30d').replace(/၇ ရက်/g, '၃၀ ရက်').replace(/7 ရက်/g, '30 ရက်')
        : rawLabel,
    };
  });

  return (
    <section
      aria-label={copy.barAriaLabel}
      className="mb-3 rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/85 dark:border-slate-800 overflow-hidden"
    >
      {/* Split-Deck Editorial Toolbar: 2 clean bands on Mobile & Tablet (<1024px), single sleek bar on Desktop (lg+) */}
      <div className="flex flex-col lg:flex-row lg:items-stretch lg:justify-between divide-y divide-slate-100 dark:divide-slate-800/85 lg:divide-y-0 lg:gap-4 lg:px-4">
        {/* Band 1: Editorial Underline Shortlist Tabs (zero nested chip boxes) */}
        <div
          role="group"
          aria-label={copy.barAriaLabel}
          className="flex items-center gap-0.5 sm:gap-1.5 lg:gap-5 overflow-x-auto no-scrollbar touch-pan-x overscroll-x-contain px-2 sm:px-3.5 lg:px-0 min-w-0"
        >
          {PRESET_ORDER.map((preset) => {
            const isSelected = state.preset === preset;
            const itemCount = presetCountMap[preset];
            return (
              <button
                key={preset}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChange({ ...state, preset })}
                className={`relative h-11 lg:h-12 px-2.5 sm:px-3 lg:px-0.5 inline-flex items-center gap-1.5 text-xs sm:text-[13px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 ${
                  isSelected
                    ? 'text-slate-900 dark:text-white font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 font-medium'
                }`}
              >
                <span>{copy.presets[preset]}</span>
                <span
                  className={`font-mono-num tabular-nums text-[11px] ${
                    isSelected
                      ? 'text-teal-700 dark:text-teal-400 font-semibold'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {itemCount}
                </span>
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 sm:inset-x-2.5 lg:inset-x-0 bottom-0 h-[2px] rounded-full bg-teal-600 dark:bg-teal-400"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Band 2: Sort, Refine Toggle, Reset & Adaptive Right Context (Mobile View Slot / Tablet Count) */}
        <div className="px-2.5 sm:px-3.5 lg:px-0 py-2 lg:py-0 bg-slate-50/55 dark:bg-slate-900/35 lg:bg-transparent lg:dark:bg-transparent flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 lg:flex-initial">
            <div className="flex items-center gap-1.5 min-w-0 flex-1 sm:flex-initial">
              <ArrowUpDown
                className="sm:hidden w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0"
                aria-hidden="true"
              />
              <span className="hidden sm:inline text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                {copy.sortLabel}
              </span>
              <CustomSelect
                id="discovery-sort-select"
                ariaLabel={copy.sortLabel}
                size="sm"
                fullWidth
                className="min-w-0 flex-1 sm:flex-initial sm:w-auto max-w-[196px] sm:max-w-[210px]"
                value={effectiveSort}
                options={sortOptions}
                isHighlighted={effectiveSort !== 'search_score_desc'}
                onChange={(val) => onChange({ ...state, sortMode: val as DiscoverySortMode })}
              />
            </div>

            <button
              type="button"
              aria-expanded={showAdvancedRow}
              aria-label={copy.zeroCreditHint}
              onClick={() => setIsFiltersExpanded((prev) => !prev)}
              className={`h-9 sm:h-8 px-2.5 sm:px-3 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                showAdvancedRow || activeAdvancedCount > 0
                  ? 'border-teal-500/80 dark:border-teal-500/70 bg-teal-50/80 dark:bg-teal-950/45 text-teal-800 dark:text-teal-200'
                  : 'border-slate-200/95 dark:border-slate-700/90 bg-white dark:bg-[#131B24] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Filters</span>
              {activeAdvancedCount > 0 && (
                <span className="font-mono-num tabular-nums text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                  {activeAdvancedCount}
                </span>
              )}
              <ChevronDown
                className={`hidden sm:block w-3 h-3 shrink-0 transition-transform duration-150 ${
                  showAdvancedRow ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </button>

            {!isDefault && (
              <button
                type="button"
                onClick={() =>
                  onChange({ ...DEFAULT_DISCOVERY_FILTER_STATE, sortMode: 'search_score_desc' })
                }
                aria-label={copy.resetBtn}
                title={copy.resetBtn}
                className="h-9 w-9 sm:h-8 sm:w-auto sm:px-2.5 rounded-lg border border-slate-200/90 dark:border-slate-700/85 bg-white dark:bg-[#131B24] text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0 active:scale-[0.98] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <RotateCcw className="w-3.5 h-3.5 sm:w-3 sm:h-3 shrink-0" />
                <span className="hidden sm:inline">{copy.resetBtn}</span>
              </button>
            )}
          </div>

          {rightSlot && (
            <div className="sm:hidden flex items-center gap-1.5 shrink-0">{rightSlot}</div>
          )}

          <span className="hidden sm:inline-flex lg:hidden items-center text-xs font-mono-num tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
            {copy.showingCount(counts.filteredCount, counts.totalCount)}
          </span>
        </div>
      </div>

      {/* Collapsible Refinement Deck: Direct One-Tap Segmented Controls (zero nested dropdown clutter) */}
      {showAdvancedRow && (
        <div className="px-3 sm:px-4 py-3 border-t border-slate-200/80 dark:border-slate-800/90 bg-slate-50/75 dark:bg-[#0E151D]/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          {/* Min Commission Rate */}
          <div className="lg:col-span-4">
            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              {copy.minCommissionLabel}
            </span>
            <div
              role="group"
              aria-label={copy.minCommissionLabel}
              className="grid grid-cols-4 p-0.5 rounded-lg bg-slate-200/65 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/75"
            >
              {COMMISSION_STEPS.map((pct) => {
                const isSelected = state.minCommissionPct === pct;
                const label = pct === null ? copy.anyOption : `≥${pct}%`;
                return (
                  <button
                    key={pct === null ? 'any' : String(pct)}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onChange({ ...state, minCommissionPct: pct })}
                    className={`h-8 rounded-md text-xs font-mono-num tabular-nums whitespace-nowrap transition-all active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      isSelected
                        ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white font-semibold shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Min Video Revenue Share */}
          <div className="lg:col-span-3">
            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              {copy.minVideoShareLabel}
            </span>
            <div
              role="group"
              aria-label={copy.minVideoShareLabel}
              className="grid grid-cols-3 p-0.5 rounded-lg bg-slate-200/65 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/75"
            >
              {VIDEO_SHARE_STEPS.map((pct) => {
                const isSelected = state.minVideoSharePct === pct;
                const label = pct === null ? copy.anyOption : `≥${pct}%`;
                return (
                  <button
                    key={pct === null ? 'any' : String(pct)}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onChange({ ...state, minVideoSharePct: pct })}
                    className={`h-8 rounded-md text-xs font-mono-num tabular-nums whitespace-nowrap transition-all active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      isSelected
                        ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white font-semibold shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Band */}
          <div className="sm:col-span-2 lg:col-span-5">
            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              {copy.priceBandLabel}
            </span>
            <div
              role="group"
              aria-label={copy.priceBandLabel}
              className="grid grid-cols-2 sm:grid-cols-4 gap-0.5 p-0.5 rounded-lg bg-slate-200/65 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/75"
            >
              {PRICE_BAND_ORDER.map((band) => {
                const isSelected = state.priceBand === band;
                return (
                  <button
                    key={band}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onChange({ ...state, priceBand: band })}
                    className={`h-8 px-1.5 rounded-md text-xs font-mono-num tabular-nums whitespace-nowrap truncate transition-all active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      isSelected
                        ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white font-semibold shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
                    }`}
                  >
                    {copy.priceBands[band]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
