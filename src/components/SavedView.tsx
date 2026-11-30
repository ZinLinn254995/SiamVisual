import { useMemo, useState } from 'react';
import { Bookmark, Search, X } from 'lucide-react';
import { UI_STRINGS } from '../i18n';
import type {
  Language,
  ProductItem,
  ResultGridCols,
  ResultViewMode,
  SavedHistoryEntry,
} from '../types';
import { EmptyState } from './EmptyState';
import { ProductCard } from './ProductCard';
import { ResultsToolbar } from './ResultsToolbar';

export interface SavedViewProps {
  entries: SavedHistoryEntry[];
  language: Language;
  viewport: 'phone' | 'tablet' | 'desktop';
  selectedProductId: string | null;
  hasDesktopDetail: boolean;
  viewMode: ResultViewMode;
  onViewModeChange: (mode: ResultViewMode) => void;
  gridCols: ResultGridCols;
  onGridColsChange: (cols: ResultGridCols) => void;
  availableGridCols: ResultGridCols[];
  onSelectProduct: (product: ProductItem) => void;
  onToggleSave: (product: ProductItem) => void;
  onGoDiscover: () => void;
}

function matchesLocalText(product: ProductItem, text: string): boolean {
  const q = text.trim().toLowerCase();
  if (!q) return true;
  return (
    product.thaiTitle.toLowerCase().includes(q) ||
    product.clearTitle.en.toLowerCase().includes(q) ||
    product.clearTitle.my.toLowerCase().includes(q) ||
    product.shopName.toLowerCase().includes(q) ||
    product.categoryLabel.en.toLowerCase().includes(q) ||
    product.categoryLabel.my.toLowerCase().includes(q) ||
    product.id.toLowerCase().includes(q)
  );
}

function getSavedGridClass(
  viewport: 'phone' | 'tablet' | 'desktop',
  cols: ResultGridCols,
  hasDesktopDetail: boolean
): string {
  if (viewport === 'phone') return 'grid-cols-2';
  if (viewport === 'tablet') return cols === 2 ? 'grid-cols-2' : 'grid-cols-3';
  const effective = hasDesktopDetail ? Math.max(2, cols - 1) : cols;
  if (effective <= 2) return 'grid-cols-2';
  if (effective === 3) return 'grid-cols-3';
  if (effective === 4) return 'grid-cols-4';
  return 'grid-cols-5';
}

export function SavedView({
  entries,
  language,
  viewport,
  selectedProductId,
  hasDesktopDetail,
  viewMode,
  onViewModeChange,
  gridCols,
  onGridColsChange,
  availableGridCols,
  onSelectProduct,
  onToggleSave,
  onGoDiscover,
}: SavedViewProps) {
  const ui = UI_STRINGS[language];
  const [filterText, setFilterText] = useState('');

  const filtered = useMemo(
    () => entries.filter((entry) => matchesLocalText(entry.product, filterText)),
    [entries, filterText]
  );

  if (entries.length === 0) {
    return (
      <EmptyState
        icon={<Bookmark className="w-6 h-6" />}
        actionLabel={ui.actions.discover}
        onAction={onGoDiscover}
      />
    );
  }

  const gridClass = getSavedGridClass(viewport, gridCols, hasDesktopDetail);

  return (
    <div className="space-y-4">
      {/* Local filter field (same position & style as Discover) */}
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]"
        />
        <input
          type="text"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder={ui.placeholders.filter}
          aria-label={ui.placeholders.filter}
          className="w-full h-12 pl-10 pr-12 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-teal-500/20 transition-colors"
        />
        {filterText.length > 0 && (
          <button
            type="button"
            onClick={() => setFilterText('')}
            aria-label={ui.actions.clear}
            className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* ResultsToolbar: same Grid/List toggle + column selector as Discover */}
      <ResultsToolbar
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
        gridCols={gridCols}
        onGridColsChange={onGridColsChange}
        availableGridCols={availableGridCols}
        gridLabel={ui.actions.grid}
        listLabel={ui.actions.list}
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="w-6 h-6" />}
          actionLabel={ui.actions.clear}
          onAction={() => setFilterText('')}
        />
      ) : (
        <div
          className={
            viewMode === 'list' ? 'flex flex-col gap-3' : `grid gap-3 sm:gap-4 ${gridClass}`
          }
        >
          {filtered.map((entry) => (
            <ProductCard
              key={entry.id}
              product={entry.product}
              variant={viewMode}
              language={language}
              isSaved
              selected={selectedProductId === entry.product.id}
              onSelect={onSelectProduct}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}
    </div>
  );
}
