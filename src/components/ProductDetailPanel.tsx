import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Check,
  Copy,
  X,
} from 'lucide-react';
import { UI_STRINGS } from '../i18n';
import { useBackHistoryLayer } from '../lib/backHistory';
import { translateCategoryNameToMyanmar } from '../lib/categoryTranslations';
import { ensureProductV2Intelligence } from '../lib/productIntelligenceView';
import {
  evaluateSearchOpportunityScore,
  type SearchScoreGrade,
} from '../lib/searchScoreEngine';
import { getKalodataProductUrl, getTikTokShopProductUrl } from '../lib/tiktokLink';
import type {
  KalodataCreditBalance,
  Language,
  ProductItem,
  ScoreGrade,
} from '../types';
import { IconButton } from './IconButton';
import { ProductImageGallery } from './ProductImageGallery';
import { DeepDataTab, TikTokSeoTab, VideoIdeasTab } from './ProductDetailTabs';
import { ScoreRing } from './ScoreRing';
import { SegmentedControl } from './SegmentedControl';
import { copyToClipboard } from './productDetailHelpers';

type DetailTabId = 'deep_data' | 'video_ideas' | 'tiktok_seo';

export interface ProductDetailPanelProps {
  product: ProductItem | null;
  language: Language;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (product: ProductItem) => void;
  onProductUpdate: (updated: ProductItem) => void;
  onUpdateBalance: (balance: KalodataCreditBalance | null | undefined) => void;
  onShowToast: (message: string, tone?: 'neutral' | 'error') => void;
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

export function ProductDetailPanel({
  product: rawProduct,
  language,
  isSaved,
  onClose,
  onToggleSave,
  onProductUpdate,
  onUpdateBalance,
  onShowToast,
}: ProductDetailPanelProps) {
  useBackHistoryLayer(Boolean(rawProduct), onClose, 'product_detail_panel');

  const ui = UI_STRINGS[language];

  const product = useMemo(
    () => (rawProduct ? ensureProductV2Intelligence(rawProduct) : null),
    [rawProduct]
  );

  const [activeTab, setActiveTab] = useState<DetailTabId>('deep_data');
  const [aiReplyLang, setAiReplyLang] = useState<Language>(language);
  const [copiedName, setCopiedName] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  // Sync default AI reply language when UI language changes on open
  useEffect(() => {
    setAiReplyLang(language);
  }, [language]);

  useEffect(() => {
    setCopiedName(false);
    setCopiedId(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const searchScore = useMemo(
    () =>
      product?.validatedMetrics
        ? evaluateSearchOpportunityScore(product.validatedMetrics)
        : null,
    [product]
  );

  if (!product) return null;

  const scoreGrade = searchScore ? mapGrade(searchScore.grade) : 'low';
  const tiktokUrl = getTikTokShopProductUrl(product);
  const kalodataUrl = getKalodataProductUrl(product.id);

  const categoryLabel =
    language === 'my'
      ? product.categoryLabel.my && /[\u1000-\u109F]/.test(product.categoryLabel.my)
        ? product.categoryLabel.my
        : translateCategoryNameToMyanmar(
            product.categoryLabel.en || product.categoryLabel.my,
            product.kalodataCategoryId
          )
      : product.categoryLabel.en || product.categoryLabel.my;

  const hasCommission =
    product.commissionRate !== null && Number.isFinite(product.commissionRate);
  const commissionPctText = hasCommission ? `${product.commissionRate}%` : null;
  const priceText = product.priceThb !== null ? `฿${product.priceThb.toLocaleString()}` : '—';
  const commAmountText =
    product.commissionThb !== null && Number.isFinite(product.commissionThb)
      ? `฿${Math.round(product.commissionThb).toLocaleString()}`
      : null;

  const handleCopyName = async () => {
    const ok = await copyToClipboard(product.thaiTitle);
    if (ok) {
      setCopiedName(true);
      onShowToast(ui.detail.copied, 'neutral');
      window.setTimeout(() => setCopiedName(false), 1600);
    }
  };

  const handleCopyId = async () => {
    const ok = await copyToClipboard(product.id);
    if (ok) {
      setCopiedId(true);
      onShowToast(ui.detail.copied, 'neutral');
      window.setTimeout(() => setCopiedId(false), 1600);
    }
  };

  const detailTabs: Array<{ id: DetailTabId; label: string }> = [
    { id: 'deep_data', label: ui.detail.tabs.deepData },
    { id: 'video_ideas', label: ui.detail.tabs.videoIdeas },
    { id: 'tiktok_seo', label: ui.detail.tabs.tiktokSeo },
  ];

  return (
    <aside
      aria-label={product.thaiTitle}
      className="fixed inset-0 z-40 lg:static lg:z-auto lg:w-[540px] xl:w-[640px] 2xl:w-[700px] shrink-0 lg:sticky lg:top-0 lg:h-dvh bg-[var(--surface-canvas)] lg:bg-[var(--surface-card)] lg:border-l lg:border-[var(--border-default)] flex flex-col"
    >
      {/* Slim Top Bar: Back arrow top-left on phone/tablet, Close on desktop — NO title */}
      <div className="pt-safe lg:pt-0 shrink-0 border-b border-[var(--border-subtle)] bg-[var(--surface-card)]">
        <div className="h-14 px-2.5 sm:px-4 flex items-center">
          <div className="lg:hidden">
            <IconButton
              icon={<ArrowLeft className="w-5 h-5" />}
              label={ui.actions.back}
              onClick={onClose}
            />
          </div>
          <div className="hidden lg:block">
            <IconButton
              icon={<X className="w-5 h-5" />}
              label={ui.actions.close}
              onClick={onClose}
            />
          </div>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto pb-safe">
        <div className="p-4 sm:p-6 space-y-6 max-w-4xl mx-auto">
          {/* Top Hero: Phone = stacked full-width gallery then info; Tablet/Desktop = 40% image left / 60% info right */}
          <div className="grid grid-cols-1 sm:grid-cols-[2fr_3fr] gap-4 sm:gap-5 items-start">
            <ProductImageGallery
              product={product}
              fullscreenLabel={ui.detail.fullscreen}
              downloadLabel={ui.detail.downloadImage}
              closeLabel={ui.actions.close}
              prevLabel={ui.discover.pagination.prev}
              nextLabel={ui.discover.pagination.next}
            />

            {/* Info Block */}
            <div className="min-w-0 space-y-3">
              {/* Row 1: Commission badge + Category */}
              <div className="flex items-center gap-2 flex-wrap">
                {commissionPctText && (
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-mono-num tabular-nums text-xs font-semibold ${
                      (product.commissionRate ?? 0) > 0
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] border border-[var(--accent-border)]'
                        : 'bg-[var(--surface-subtle)] text-[var(--text-muted)] border border-[var(--border-subtle)]'
                    }`}
                  >
                    {commissionPctText}
                  </span>
                )}
                <span className="text-xs font-medium text-[var(--text-secondary)] truncate">
                  {categoryLabel}
                </span>
              </div>

              {/* Row 2: Product title (Thai, max 3 lines) + ScoreRing beside it */}
              <div className="flex items-start justify-between gap-3">
                <p className="text-[15px] sm:text-base font-semibold text-[var(--text-primary)] leading-snug line-clamp-3 flex-1 min-w-0 select-text">
                  {product.thaiTitle}
                </p>
                <div className="shrink-0">
                  <ScoreRing
                    score={searchScore?.score ?? null}
                    grade={scoreGrade}
                    size={46}
                    strokeWidth={3.5}
                  />
                </div>
              </div>

              {/* Row 3: Price and commission amount on ONE line */}
              <div className="flex items-baseline gap-2.5 font-mono-num tabular-nums">
                <span className="text-lg font-semibold text-[var(--text-primary)]">
                  {priceText}
                </span>
                {commAmountText && (
                  <>
                    <span aria-hidden="true" className="text-[var(--border-strong)]">
                      ·
                    </span>
                    <span className="text-base font-semibold text-[var(--accent-text)]">
                      {commAmountText}
                    </span>
                  </>
                )}
              </div>

              {/* Row 4: Compact Action Row: [Copy name] [Save] [TikTok Shop ↗] [Kalodata ↗] */}
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <button
                  type="button"
                  onClick={handleCopyName}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  {copiedName ? (
                    <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  )}
                  <span>{copiedName ? ui.detail.copied : ui.detail.copyName}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSave(product)}
                  aria-pressed={isSaved}
                  className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-[var(--radius-control)] border text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    isSaved
                      ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                      : 'border-[var(--border-default)] bg-[var(--surface-card)] hover:bg-[var(--surface-hover)] text-[var(--text-primary)]'
                  }`}
                >
                  <Bookmark
                    className="w-3.5 h-3.5"
                    fill={isSaved ? 'currentColor' : 'none'}
                  />
                  <span>{isSaved ? ui.actions.saved : ui.actions.save}</span>
                </button>

                {tiktokUrl && (
                  <a
                    href={tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    <span>{ui.detail.tiktokShop}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </a>
                )}

                {kalodataUrl && (
                  <a
                    href={kalodataUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    <span>{ui.detail.kalodata}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </a>
                )}
              </div>

              {/* Small copyable Product ID (no "ID:" label) */}
              <div>
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="inline-flex items-center gap-1.5 min-h-[32px] px-2 -ml-2 rounded-lg text-[11px] font-mono-num tabular-nums text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  <span>{product.id}</span>
                  {copiedId ? (
                    <Check className="w-3 h-3 text-[var(--accent)]" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Underline Tabs: Deep Data | Video Ideas | TikTok SEO */}
          <div className="space-y-4">
            <div
              role="tablist"
              className="flex items-center gap-1 border-b border-[var(--border-subtle)] overflow-x-auto no-scrollbar"
            >
              {detailTabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[44px] px-3 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 ${
                      active
                        ? 'border-[var(--accent)] text-[var(--text-primary)]'
                        : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Area: AI reply language MY/EN SegmentedControl at top of content (not next to tabs) */}
            <div className="space-y-4">
              <div className="flex items-center justify-end">
                <SegmentedControl<Language>
                  ariaLabel={ui.topBar.switchLang}
                  value={aiReplyLang}
                  onChange={setAiReplyLang}
                  options={[
                    { value: 'my', label: 'MY' },
                    { value: 'en', label: 'EN' },
                  ]}
                />
              </div>

              {activeTab === 'deep_data' && (
                <DeepDataTab
                  product={product}
                  language={language}
                  aiLang={aiReplyLang}
                  onProductUpdate={onProductUpdate}
                  onUpdateBalance={onUpdateBalance}
                  onShowToast={onShowToast}
                />
              )}

              {activeTab === 'video_ideas' && (
                <VideoIdeasTab
                  product={product}
                  language={language}
                  aiLang={aiReplyLang}
                  onProductUpdate={onProductUpdate}
                  onShowToast={onShowToast}
                />
              )}

              {activeTab === 'tiktok_seo' && (
                <TikTokSeoTab
                  product={product}
                  language={language}
                  aiLang={aiReplyLang}
                  onProductUpdate={onProductUpdate}
                  onShowToast={onShowToast}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
