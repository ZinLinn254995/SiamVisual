import type { ReactNode } from 'react';
import { LayoutGrid, List, Search, X } from 'lucide-react';
import type { ResultGridCols, ResultViewMode } from '../types';
import { IconButton } from './IconButton';

export interface ResultsToolbarTab<T extends string = string> {
  id: T;
  label: string;
  count?: number;
}

export interface ResultsToolbarProps<T extends string = string> {
  tabs?: ResultsToolbarTab<T>[];
  activeTab?: T;
  onTabChange?: (id: T) => void;
  filterValue?: string;
  onFilterChange?: (value: string) => void;
  filterPlaceholder?: string;
  clearLabel?: string;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  actionSlot?: ReactNode;
  viewMode?: ResultViewMode;
  onViewModeChange?: (mode: ResultViewMode) => void;
  gridCols?: ResultGridCols;
  onGridColsChange?: (cols: ResultGridCols) => void;
  availableGridCols?: ResultGridCols[];
  gridLabel?: string;
  listLabel?: string;
  className?: string;
}

export function ResultsToolbar<T extends string = string>({
  tabs,
  activeTab,
  onTabChange,
  filterValue,
  onFilterChange,
  filterPlaceholder = 'Filter...',
  clearLabel = 'Clear',
  leftSlot,
  rightSlot,
  actionSlot,
  viewMode,
  onViewModeChange,
  gridCols,
  onGridColsChange,
  availableGridCols,
  gridLabel = 'Grid',
  listLabel = 'List',
  className = '',
}: ResultsToolbarProps<T>) {
  const hasTabs = Boolean(tabs && tabs.length > 0 && onTabChange);
  const hasFilterInput = onFilterChange !== undefined;
  const hasViewControls = viewMode !== undefined && onViewModeChange !== undefined;
  const showColumnToggle =
    hasViewControls &&
    viewMode === 'grid' &&
    gridCols !== undefined &&
    onGridColsChange !== undefined &&
    availableGridCols &&
    availableGridCols.length > 1;

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 ${
        hasTabs ? 'border-b border-[var(--border-subtle)] pb-2' : ''
      } ${className}`}
    >
      {hasTabs && tabs && onTabChange && (
        <div
          role="tablist"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`relative inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 ${
                  isActive
                    ? 'border-[var(--accent)] text-[var(--text-primary)]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`font-mono-num tabular-nums text-[11px] ${
                      isActive ? 'text-[var(--accent-text)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {hasFilterInput && (
        <div className="relative flex-1 min-w-[200px]">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]"
          />
          <input
            type="search"
            value={filterValue ?? ''}
            onChange={(e) => onFilterChange(e.target.value)}
            placeholder={filterPlaceholder}
            className="w-full h-11 pl-10 pr-10 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-teal-500/20 transition-colors"
          />
          {filterValue && filterValue.length > 0 && (
            <button
              type="button"
              onClick={() => onFilterChange('')}
              aria-label={clearLabel}
              className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 flex-1 sm:flex-initial min-w-0">
        {leftSlot && <div className="flex items-center gap-1.5 flex-wrap">{leftSlot}</div>}

        <div className="flex items-center gap-1.5 ml-auto shrink-0">
          {rightSlot}

          {hasViewControls && (
            <div className="inline-flex items-center rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] p-0.5">
              <IconButton
                icon={<LayoutGrid className="w-4 h-4" />}
                label={gridLabel}
                active={viewMode === 'grid'}
                onClick={() => onViewModeChange('grid')}
                className="min-h-[40px] min-w-[40px] rounded-[9px]"
              />
              <IconButton
                icon={<List className="w-4 h-4" />}
                label={listLabel}
                active={viewMode === 'list'}
                onClick={() => onViewModeChange('list')}
                className="min-h-[40px] min-w-[40px] rounded-[9px]"
              />
            </div>
          )}

          {showColumnToggle && (
            <div className="hidden sm:inline-flex items-center p-0.5 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)]">
              {availableGridCols.map((col) => {
                const active = gridCols === col;
                return (
                  <button
                    key={col}
                    type="button"
                    onClick={() => onGridColsChange(col)}
                    aria-pressed={active}
                    className={`min-h-[40px] min-w-[36px] px-2 rounded-[9px] font-mono-num text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      active
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {col}
                  </button>
                );
              })}
            </div>
          )}

          {actionSlot}
        </div>
      </div>
    </div>
  );
}
