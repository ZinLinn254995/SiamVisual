import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AppShell } from '../src/components/AppShell.tsx';
import {
  ConfirmCreditSheet,
  CreditActionProvider,
} from '../src/components/ConfirmCreditSheet.tsx';
import { DiscoverView } from '../src/components/DiscoverView.tsx';
import { HistoryView } from '../src/components/HistoryView.tsx';
import { ProductDetailPanel } from '../src/components/ProductDetailPanel.tsx';
import { RankView } from '../src/components/RankView.tsx';
import { SavedView } from '../src/components/SavedView.tsx';
import { UI_STRINGS } from '../src/i18n.ts';
import { buildRankBoardSnapshot } from '../src/lib/rankBoardAnalytics.ts';
import type { ProductItem, RecentSearchEntry, SavedHistoryEntry } from '../src/types.ts';

function makeProduct(id = '172999111222'): ProductItem {
  return {
    id,
    thaiTitle: 'เซรั่มวิตามินซี หน้าใส ลดจุดด่างดำ 30ml',
    clearTitle: { en: 'Vitamin C Serum 30ml', my: 'ဗီတာမင်စီ ဆီရမ် 30ml' },
    whatItIs: { en: 'Serum', my: 'ဆီရမ်' },
    whySilentWorks: { en: 'Clear texture', my: 'မြင်သာ' },
    category: 'beauty',
    categoryLabel: { en: 'Beauty', my: 'အလှကုန်' },
    kalodataCategoryId: '601450',
    shopName: 'GlowTH',
    priceThb: 299,
    commissionRate: 15,
    commissionThb: 45,
    visualTags: [],
    imageUrl: 'https://p16-oec-va.ibyteimg.com/tos-maliva/cover.jpg',
    kalodataMetrics: {
      salesVolume7d: 1400,
      revenueThb7d: 418600,
      videoRevenueThb7d: 290000,
      liveRevenueThb7d: 80000,
      shoppingMallRevenueThb7d: 48600,
      dateRange: 'last7Day',
    },
  };
}

test('AppShell renders minimal top bar, desktop sidebar, and safe-area 4-tab bottom nav in EN and MY', () => {
  for (const lang of ['en', 'my'] as const) {
    const ui = UI_STRINGS[lang];
    const html = renderToStaticMarkup(
      React.createElement(AppShell, {
        activeTab: 'discover',
        onSelectTab: () => {},
        language: lang,
        onToggleLanguage: () => {},
        theme: 'light',
        onToggleTheme: () => {},
        kalodataStatus: {
          connected: true,
          keySource: 'ui',
          maskedKey: 'kd_***',
          balance: {
            available: 12.4,
            unit: 'credits',
            checkedAt: '2026-11-29T00:00:00.000Z',
          },
        },
        onOpenCredits: () => {},
        historyCount: 3,
        savedCount: 5,
        children: React.createElement('div', null, 'content'),
      })
    );

    assert.ok(html.includes(ui.nav.discover));
    assert.ok(html.includes(ui.nav.rank));
    assert.ok(html.includes(ui.nav.history));
    assert.ok(html.includes(ui.nav.saved));
    assert.ok(html.includes('12.4 cr'));
    assert.ok(html.includes('pb-safe'));
    assert.ok(!html.includes('<h1'));
    assert.ok(!html.includes('<h2'));
  }
});

test('ConfirmCreditSheet renders cost, balance, balance after, Cancel and Confirm in EN and MY', () => {
  for (const lang of ['en', 'my'] as const) {
    const ui = UI_STRINGS[lang];
    const html = renderToStaticMarkup(
      React.createElement(ConfirmCreditSheet, {
        isOpen: true,
        actionLabel: ui.creditConfirm.searchProducts,
        cost: 0.2,
        balance: 10,
        connected: true,
        language: lang,
        onCancel: () => {},
        onConfirm: () => {},
      })
    );

    assert.ok(html.includes(ui.creditConfirm.cost));
    assert.ok(html.includes(ui.creditConfirm.balance));
    assert.ok(html.includes(ui.creditConfirm.after));
    assert.ok(html.includes('-0.2 cr'));
    assert.ok(html.includes('9.8 cr'));
    assert.ok(html.includes(ui.actions.cancel));
    assert.ok(html.includes(ui.actions.confirm));
  }
});

test('DiscoverView, RankView, HistoryView, SavedView, and ProductDetailPanel obey minimal UI rules in EN & MY', () => {
  const product = makeProduct();
  const rankSnapshot = buildRankBoardSnapshot({
    products: [product],
    liveCategories: [],
    dateRange: 'last7Day',
    syncedAt: '2026-11-29T00:00:00.000Z',
    creditsUsed: 0.4,
  });
  const historyEntry: RecentSearchEntry = {
    id: 'hist_1',
    searchedAt: '2026-11-29T10:00:00.000Z',
    query: 'serum',
    cateIds: [],
    cateLabels: [],
    mode: 'rank',
    products: [product],
    creditsUsed: 0.2,
  };
  const savedEntry: SavedHistoryEntry = {
    id: `prod_${product.id}`,
    savedAt: '2026-11-29T10:00:00.000Z',
    product,
  };

  for (const lang of ['en', 'my'] as const) {
    const ui = UI_STRINGS[lang];
    const wrap = (node: React.ReactElement) =>
      renderToStaticMarkup(
        React.createElement(CreditActionProvider, {
          balance: 15,
          connected: true,
          language: lang,
          children: node,
        })
      );

    // 1. Discover
    const discoverHtml = wrap(
      React.createElement(DiscoverView, {
        products: [product],
        allKnownProducts: [product],
        categories: [],
        historicalSnapshotsByProductId: {},
        observationSnapshotsByProductId: {},
        language: lang,
        viewport: 'phone',
        isLoading: false,
        error: null,
        savedProductIds: new Set([product.id]),
        selectedProductId: null,
        hasDesktopDetail: false,
        viewMode: 'grid',
        onViewModeChange: () => {},
        gridCols: 2,
        onGridColsChange: () => {},
        availableGridCols: [],
        onSelectProduct: () => {},
        onToggleSave: () => {},
        onFetchProducts: async () => {},
        onRetryLastFetch: async () => {},
      })
    );
    assert.ok(discoverHtml.includes(ui.discover.searchPlaceholder));
    assert.ok(discoverHtml.includes(ui.discover.tabs.monetizable_only));
    assert.ok(discoverHtml.includes(product.thaiTitle));
    assert.ok(!discoverHtml.includes('cr)'));
    assert.ok(!discoverHtml.includes('<h1'));
    assert.ok(!discoverHtml.includes('<h2'));

    // 2. Rank
    const rankHtml = wrap(
      React.createElement(RankView, {
        snapshot: rankSnapshot,
        categories: [],
        rankRange: 'last7Day',
        onRankRangeChange: () => {},
        language: lang,
        viewport: 'tablet',
        isLoading: false,
        error: null,
        savedProductIds: new Set<string>(),
        selectedProductId: null,
        hasDesktopDetail: false,
        viewMode: 'grid',
        onViewModeChange: () => {},
        gridCols: 3,
        onGridColsChange: () => {},
        availableGridCols: [2, 3],
        onSelectProduct: () => {},
        onToggleSave: () => {},
        onSyncRank: async () => {},
      })
    );
    assert.ok(rankHtml.includes('#1'));
    assert.ok(rankHtml.includes(ui.rank.d7));
    assert.ok(rankHtml.includes(ui.rank.d30));
    assert.ok(!rankHtml.includes('cr)'));
    assert.ok(!rankHtml.includes('<h1'));
    assert.ok(!rankHtml.includes('<h2'));

    // 3. History (populated + empty)
    const historyHtml = renderToStaticMarkup(
      React.createElement(HistoryView, {
        entries: [historyEntry],
        language: lang,
        onOpenEntry: () => {},
        onDeleteEntry: () => {},
        onGoDiscover: () => {},
      })
    );
    assert.ok(historyHtml.includes('serum'));
    assert.ok(historyHtml.includes(ui.actions.delete));
    assert.ok(!historyHtml.includes('<h1'));
    assert.ok(!historyHtml.includes('<h2'));

    const emptyHistoryHtml = renderToStaticMarkup(
      React.createElement(HistoryView, {
        entries: [],
        language: lang,
        onOpenEntry: () => {},
        onDeleteEntry: () => {},
        onGoDiscover: () => {},
      })
    );
    assert.ok(emptyHistoryHtml.includes(ui.actions.discover));

    // 4. Saved (populated + empty)
    const savedHtml = renderToStaticMarkup(
      React.createElement(SavedView, {
        entries: [savedEntry],
        language: lang,
        viewport: 'desktop',
        selectedProductId: null,
        hasDesktopDetail: false,
        viewMode: 'grid',
        onViewModeChange: () => {},
        gridCols: 4,
        onGridColsChange: () => {},
        availableGridCols: [3, 4, 5],
        onSelectProduct: () => {},
        onToggleSave: () => {},
        onGoDiscover: () => {},
      })
    );
    assert.ok(savedHtml.includes(product.thaiTitle));
    assert.ok(savedHtml.includes(ui.actions.grid));
    assert.ok(savedHtml.includes(ui.actions.list));
    assert.ok(!savedHtml.includes('<h1'));
    assert.ok(!savedHtml.includes('<h2'));

    const emptySavedHtml = renderToStaticMarkup(
      React.createElement(SavedView, {
        entries: [],
        language: lang,
        viewport: 'desktop',
        selectedProductId: null,
        hasDesktopDetail: false,
        viewMode: 'grid',
        onViewModeChange: () => {},
        gridCols: 4,
        onGridColsChange: () => {},
        availableGridCols: [3, 4, 5],
        onSelectProduct: () => {},
        onToggleSave: () => {},
        onGoDiscover: () => {},
      })
    );
    assert.ok(emptySavedHtml.includes(ui.actions.discover));

    // 5. Product Detail
    const detailHtml = wrap(
      React.createElement(ProductDetailPanel, {
        product,
        language: lang,
        isSaved: true,
        onClose: () => {},
        onToggleSave: () => {},
        onProductUpdate: () => {},
        onUpdateBalance: () => {},
        onShowToast: () => {},
      })
    );
    assert.ok(detailHtml.includes(product.thaiTitle));
    assert.ok(detailHtml.includes(ui.detail.copyName));
    assert.ok(detailHtml.includes(ui.detail.tabs.deepData));
    assert.ok(detailHtml.includes(ui.detail.tabs.videoIdeas));
    assert.ok(detailHtml.includes(ui.detail.tabs.tiktokSeo));
    assert.ok(detailHtml.includes(ui.detail.deepData.loadData));
    assert.ok(!detailHtml.includes('cr)'));
    assert.ok(!detailHtml.includes('<h1'));
    assert.ok(!detailHtml.includes('<h2'));
  }
});
