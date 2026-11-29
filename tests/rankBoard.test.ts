import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProductRankBoardView } from '../src/components/ProductRankBoardView.tsx';
import { TopBar } from '../src/components/TopBar.tsx';
import { TRANSLATIONS } from '../src/i18n.ts';
import {
  buildRankBoardCategoryMarket,
  buildRankBoardMarketSummary,
  buildRankBoardSnapshot,
  computeRankProductRow,
  filterAndSortRankBoardRows,
} from '../src/lib/rankBoardAnalytics.ts';
import {
  buildBackupPayload,
  compactRankBoardSnapshotForStorage,
  hydrateProductsFromStorage,
  loadRankBoardSnapshot,
  parseBackupFile,
  saveRankBoardSnapshot,
} from '../src/lib/storage.ts';
import type { ProductItem } from '../src/types.ts';

function makeSampleProduct(overrides: Partial<ProductItem> = {}): ProductItem {
  const priceThb = overrides.priceThb !== undefined ? overrides.priceThb : 299;
  const commissionRate = overrides.commissionRate !== undefined ? overrides.commissionRate : 15;
  const commissionThb =
    overrides.commissionThb !== undefined
      ? overrides.commissionThb
      : priceThb !== null && commissionRate !== null
        ? Math.round(priceThb * commissionRate) / 100
        : null;

  return {
    id: overrides.id ?? '172999000001',
    thaiTitle: overrides.thaiTitle ?? 'เซรั่มวิตามินซี หน้าใส ลดจุดด่างดำ 30ml',
    clearTitle: overrides.clearTitle ?? {
      my: 'Vitamin C Brightening Serum',
      en: 'Vitamin C Brightening Serum',
    },
    whatItIs: overrides.whatItIs ?? { my: '', en: '' },
    whySilentWorks: overrides.whySilentWorks ?? { my: '', en: '' },
    category: overrides.category ?? 'beauty',
    categoryLabel: overrides.categoryLabel ?? {
      my: 'အလှကုန်နှင့် အသားအရေ',
      en: 'Beauty & Personal Care',
    },
    kalodataCategoryId: overrides.kalodataCategoryId ?? '601450',
    shopName: overrides.shopName ?? 'GlowTH Official',
    priceThb,
    commissionRate,
    commissionThb,
    visualTags: overrides.visualTags ?? [],
    kalodataMetrics: overrides.kalodataMetrics ?? {
      salesVolume7d: 1200,
      revenueThb7d: 360000,
      videoRevenueThb7d: 240000,
      liveRevenueThb7d: 60000,
      shoppingMallRevenueThb7d: 60000,
      revenueGrowthRate: 18,
      dateRange: 'last7Day',
    },
    imageUrl: overrides.imageUrl ?? '',
    scoreBreakdown: overrides.scoreBreakdown ?? {
      total: 84,
      grade: 'top',
      visualDemo: 85,
      aiSuitability: 82,
      salesDemand: 80,
      commissionValue: 78,
      speechPenalty: 0,
    },
  };
}

test('buildRankBoardMarketSummary computes macro GMV, channel splits, and sweet spot counts accurately', () => {
  const products: ProductItem[] = [
    // Sweet spot (฿299, 15%), Video-led
    makeSampleProduct({
      id: 'p1',
      priceThb: 299,
      commissionRate: 15,
      kalodataMetrics: {
        salesVolume7d: 1000,
        revenueThb7d: 300000,
        videoRevenueThb7d: 210000,
        liveRevenueThb7d: 60000,
        shoppingMallRevenueThb7d: 30000,
      },
    }),
    // High price (฿1200, 5%), Live-led, not sweet spot
    makeSampleProduct({
      id: 'p2',
      thaiTitle: 'เครื่องดูดฝุ่นไร้สาย พลังดูดแรง',
      category: 'home',
      kalodataCategoryId: '600001',
      categoryLabel: { my: 'အိမ်သုံးပစ္စည်း', en: 'Home Supplies' },
      priceThb: 1200,
      commissionRate: 5,
      kalodataMetrics: {
        salesVolume7d: 200,
        revenueThb7d: 200000,
        videoRevenueThb7d: 20000,
        liveRevenueThb7d: 160000,
        shoppingMallRevenueThb7d: 20000,
      },
    }),
  ];

  const summary = buildRankBoardMarketSummary(products);
  assert.equal(summary.totalRevenueThb, 500000);
  assert.equal(summary.totalSalesVolume, 1200);
  assert.equal(summary.videoRevenueThb, 230000);
  assert.equal(summary.liveRevenueThb, 220000);
  assert.equal(summary.shopRevenueThb, 50000);
  assert.equal(summary.videoSharePct, 46);
  assert.equal(summary.liveSharePct, 44);
  assert.equal(summary.shopSharePct, 10);
  assert.equal(summary.avgCommissionRate, 10);
  assert.equal(summary.monetizableCount, 2);
  assert.equal(summary.sweetSpotCount, 1);
});

test('buildRankBoardCategoryMarket prefers live Kalodata category rank and falls back honestly to Top 100 aggregate', () => {
  const products = [
    makeSampleProduct({ id: 'p1', kalodataCategoryId: '601450' }),
    makeSampleProduct({
      id: 'p2',
      thaiTitle: 'กระทะเคลือบหินอ่อน ไม่ติดกระทะ',
      category: 'home',
      kalodataCategoryId: '600024',
      categoryLabel: { my: 'မီးဖိုချောင်သုံး', en: 'Kitchenware' },
      kalodataMetrics: {
        salesVolume7d: 500,
        revenueThb7d: 150000,
        videoRevenueThb7d: 90000,
      },
    }),
  ];

  const live = buildRankBoardCategoryMarket(products, [
    {
      id: '601450',
      nameEn: 'Beauty & Personal Care',
      nameMy: 'အလှကုန်နှင့် အသားအရေ',
      visualGroup: 'beauty',
      revenueThb: 8000000,
      salesVolume: 40000,
      revenueSharePct: null,
    },
    {
      id: '600024',
      nameEn: 'Kitchenware',
      nameMy: 'မီးဖိုချောင်သုံး',
      visualGroup: 'home',
      revenueThb: 2000000,
      salesVolume: 10000,
      revenueSharePct: null,
    },
  ]);

  assert.equal(live.source, 'kalodata_category_rank');
  assert.equal(live.items[0].id, '601450');
  assert.equal(live.items[0].marketSharePct, 80);
  assert.equal(live.items[0].productCountInTop100, 1);

  const fallback = buildRankBoardCategoryMarket(products, []);
  assert.equal(fallback.source, 'top100_aggregate');
  assert.equal(fallback.items.length, 2);
  assert.ok(fallback.items[0].marketSharePct > fallback.items[1].marketSharePct);
});

test('filterAndSortRankBoardRows supports category cross-filter, channel filter, quick filter, search, and sorting', () => {
  const p1 = makeSampleProduct({
    id: 'p1',
    priceThb: 299,
    commissionRate: 15,
    kalodataCategoryId: '601450',
    kalodataMetrics: {
      salesVolume7d: 1000,
      revenueThb7d: 300000,
      videoRevenueThb7d: 240000,
      liveRevenueThb7d: 30000,
      shoppingMallRevenueThb7d: 30000,
    },
  });
  const p2 = makeSampleProduct({
    id: 'p2',
    thaiTitle: 'หูฟังบลูทูธไร้สาย ตัดเสียงรบกวน',
    shopName: 'SoundTH',
    category: 'gadget',
    kalodataCategoryId: '601739',
    categoryLabel: { my: 'ဖုန်းနှင့် စမတ်ပစ္စည်း', en: 'Phones & Electronics' },
    priceThb: 890,
    commissionRate: 8,
    kalodataMetrics: {
      salesVolume7d: 600,
      revenueThb7d: 540000,
      videoRevenueThb7d: 40000,
      liveRevenueThb7d: 450000,
      shoppingMallRevenueThb7d: 50000,
    },
  });

  const rows = [computeRankProductRow(p1, 0), computeRankProductRow(p2, 1)];

  const sweet = filterAndSortRankBoardRows(rows, {
    selectedCategory: null,
    quickFilter: 'sweet_spot',
    channelFilter: 'all',
    searchQuery: '',
    sortBy: 'rank',
  });
  assert.equal(sweet.length, 1);
  assert.equal(sweet[0].product.id, 'p1');

  const liveLed = filterAndSortRankBoardRows(rows, {
    selectedCategory: null,
    quickFilter: 'all',
    channelFilter: 'live',
    searchQuery: '',
    sortBy: 'rank',
  });
  assert.equal(liveLed.length, 1);
  assert.equal(liveLed[0].product.id, 'p2');

  const sortedByRevenue = filterAndSortRankBoardRows(rows, {
    selectedCategory: null,
    quickFilter: 'all',
    channelFilter: 'all',
    searchQuery: '',
    sortBy: 'revenue',
  });
  assert.equal(sortedByRevenue[0].product.id, 'p2');

  const searched = filterAndSortRankBoardRows(rows, {
    selectedCategory: null,
    quickFilter: 'all',
    channelFilter: 'all',
    searchQuery: 'หูฟัง',
    sortBy: 'rank',
  });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].product.id, 'p2');
});

test('TopBar renders Rank Board tab right beside Discover in both Myanmar and English', () => {
  const baseProps = {
    activeTab: 'rank_board' as const,
    onNavigate: () => {},
    onToggleLanguage: () => {},
    theme: 'light' as const,
    onToggleTheme: () => {},
    searchHistoryCount: 2,
    savedCount: 3,
    kalodataStatus: {
      connected: true,
      keySource: 'ui' as const,
      maskedKey: null,
      balance: {
        available: 12.5,
        mainRemain: 12.5,
        subRemain: null,
        accountType: 'main' as const,
        unit: 'credits',
        checkedAt: '2026-11-26T12:00:00.000Z',
      },
    },
    kalodataLimits: {
      maxSpendCredits: null,
      minBalanceReserve: null,
      trackedSpentCredits: 0,
    },
    isKalodataPanelOpen: false,
    onToggleKalodataPanel: () => {},
  };

  const myHtml = renderToStaticMarkup(
    React.createElement(TopBar, { ...baseProps, language: 'my', t: TRANSLATIONS.my })
  );
  assert.ok(myHtml.includes('အဆင့်ဇယား'));
  assert.ok(myHtml.includes('grid-cols-4'));

  const enHtml = renderToStaticMarkup(
    React.createElement(TopBar, { ...baseProps, language: 'en', t: TRANSLATIONS.en })
  );
  assert.ok(enHtml.includes('Rank Board'));
});

test('ProductRankBoardView renders empty state, loading state, and populated dashboard without throwing in MY & EN', () => {
  const snapshot = buildRankBoardSnapshot({
    products: [makeSampleProduct()],
    liveCategories: [
      {
        id: '601450',
        nameEn: 'Beauty & Personal Care',
        nameMy: 'အလှကုန်နှင့် အသားအရေ',
        visualGroup: 'beauty',
        revenueThb: 5200000,
        salesVolume: 22000,
        revenueSharePct: 34.5,
      },
    ],
    dateRange: 'last7Day',
    syncedAt: '2026-11-26T12:00:00.000Z',
    creditsUsed: 0.4,
  });

  const commonProps = {
    dateRange: 'last7Day' as const,
    syncError: null,
    limitWarning: null,
    kalodataStatus: {
      connected: true,
      keySource: 'ui' as const,
      maskedKey: null,
      balance: {
        available: 10,
        mainRemain: 10,
        subRemain: null,
        accountType: 'main' as const,
        unit: 'credits',
        checkedAt: '2026-11-26T12:00:00.000Z',
      },
    },
    savedProductIds: new Set<string>(),
    nowMs: Date.parse('2026-11-26T13:00:00.000Z'),
    onChangeDateRange: () => {},
    onSync: () => {},
    onOpenConnectPanel: () => {},
    onSelectProduct: () => {},
    onToggleSaveProduct: () => {},
  };

  const emptyHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      ...commonProps,
      snapshot: null,
      isSyncing: false,
      language: 'my',
      t: TRANSLATIONS.my,
    })
  );
  assert.ok(emptyHtml.includes(TRANSLATIONS.my.rankBoard.emptyCtaBtn(0.4)));
  assert.ok(!emptyHtml.includes(TRANSLATIONS.my.rankBoard.emptyDesc));

  const loadingHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      ...commonProps,
      snapshot: null,
      isSyncing: true,
      language: 'en',
      t: TRANSLATIONS.en,
    })
  );
  assert.ok(loadingHtml.includes(TRANSLATIONS.en.rankBoard.loadingNote));

  const myPopulatedRankingsHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      ...commonProps,
      snapshot,
      isSyncing: false,
      language: 'my',
      initialSubpage: 'rankings',
      t: TRANSLATIONS.my,
    })
  );
  assert.ok(myPopulatedRankingsHtml.includes('เซรั่มวิตามินซี หน้าใส ลดจุดด่างดำ 30ml'));
  assert.ok(myPopulatedRankingsHtml.includes(TRANSLATIONS.my.rankBoard.subpages.rankings));
  assert.ok(myPopulatedRankingsHtml.includes(TRANSLATIONS.my.rankBoard.subpages.analytics));
  assert.ok(!myPopulatedRankingsHtml.includes(TRANSLATIONS.my.rankBoard.matrixSectionTitle));

  const myPopulatedAnalyticsHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      ...commonProps,
      snapshot,
      isSyncing: false,
      language: 'my',
      initialSubpage: 'analytics',
      t: TRANSLATIONS.my,
    })
  );
  assert.ok(myPopulatedAnalyticsHtml.includes(TRANSLATIONS.my.rankBoard.channelSectionTitle));
  assert.ok(myPopulatedAnalyticsHtml.includes(TRANSLATIONS.my.rankBoard.matrixSectionTitle));
  assert.ok(!myPopulatedAnalyticsHtml.includes('Open Video Studio'));

  const enPopulatedHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      ...commonProps,
      snapshot,
      isSyncing: false,
      language: 'en',
      t: TRANSLATIONS.en,
    })
  );
  assert.ok(enPopulatedHtml.includes('Thailand TikTok Shop Rank Board'));
  assert.ok(enPopulatedHtml.includes(TRANSLATIONS.en.rankBoard.openStudioAction));

  const enPopulatedAnalyticsHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      ...commonProps,
      snapshot,
      isSyncing: false,
      language: 'en',
      initialSubpage: 'analytics',
      t: TRANSLATIONS.en,
    })
  );
  assert.ok(enPopulatedAnalyticsHtml.includes('Open Video Studio'));

  // Verify 10-row client-side pagination on Rankings subpage
  const manyProducts = Array.from({ length: 15 }, (_, idx) =>
    makeSampleProduct({
      id: `p_page_${idx + 1}`,
      thaiTitle: `Product Row ${idx + 1}`,
      kalodataMetrics: {
        ...makeSampleProduct().kalodataMetrics,
        revenueThb7d: 500000 - idx * 10000,
      },
    })
  );
  const pagedSnapshot = buildRankBoardSnapshot({
    products: manyProducts,
    liveCategories: [],
    dateRange: 'last7Day',
    syncedAt: '2026-11-26T12:00:00.000Z',
    creditsUsed: 0.4,
  });
  const pagedHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      ...commonProps,
      snapshot: pagedSnapshot,
      isSyncing: false,
      language: 'en',
      t: TRANSLATIONS.en,
    })
  );
  assert.ok(pagedHtml.includes('Product Row 1'));
  assert.ok(pagedHtml.includes('Product Row 10'));
  assert.ok(!pagedHtml.includes('Product Row 11'));
  assert.ok(pagedHtml.includes('aria-label="Pagination"'));
});

test('compactRankBoardSnapshotForStorage strips heavy V2 derived objects and re-hydrates cleanly', () => {
  const rawProducts = Array.from({ length: 12 }, (_, idx) =>
    makeSampleProduct({
      id: `p_compact_${idx + 1}`,
      thaiTitle: `สินค้าทดสอบ ${idx + 1}`,
      whatItIs: { my: 'ရှင်းလင်းချက်', en: 'Test description' },
      whySilentWorks: { my: 'အကြောင်းရင်း', en: 'Visual demo proof' },
      visualTags: ['Before/After', 'Texture', 'Close-Up'],
    })
  );
  const hydratedProducts = hydrateProductsFromStorage(rawProducts);
  assert.ok(hydratedProducts[0].validatedMetrics, 'hydrated product should have validatedMetrics');
  assert.ok(hydratedProducts[0].commercialScoreV2, 'hydrated product should have commercialScoreV2');
  assert.ok(
    hydratedProducts[0].strategyIntelligenceV2,
    'hydrated product should have strategyIntelligenceV2'
  );

  const hydratedSnapshot = buildRankBoardSnapshot({
    products: hydratedProducts,
    liveCategories: [],
    dateRange: 'last7Day',
    syncedAt: '2026-11-29T12:00:00.000Z',
    creditsUsed: 0.4,
  });

  const compact = compactRankBoardSnapshotForStorage(hydratedSnapshot, false);
  assert.equal(compact.products.length, 12);
  assert.equal(compact.products[0].validatedMetrics, undefined);
  assert.equal(compact.products[0].commercialScoreV2, undefined);
  assert.equal(compact.products[0].strategyIntelligenceV2, undefined);
  assert.equal(compact.products[0].aiAnalysis, undefined);
  assert.equal(compact.products[0].deepInsights, undefined);
  assert.equal(compact.products[0].scoreBreakdown, undefined);
  assert.equal(compact.products[0].kalodataMetrics?.revenueThb7d, 360000);

  const hydratedJsonLen = JSON.stringify(hydratedSnapshot).length;
  const compactJsonLen = JSON.stringify(compact).length;
  assert.ok(
    compactJsonLen < hydratedJsonLen * 0.45,
    `Expected compact snapshot (${compactJsonLen}B) to be <45% of hydrated size (${hydratedJsonLen}B)`
  );

  // Re-hydrating compacted products restores full V2 intelligence deterministically
  const rehydrated = hydrateProductsFromStorage(compact.products);
  assert.ok(rehydrated[0].validatedMetrics);
  assert.ok(rehydrated[0].commercialScoreV2);
  assert.ok(rehydrated[0].strategyIntelligenceV2);
  assert.equal(
    rehydrated[0].commercialScoreV2?.commercialOpportunityScore,
    hydratedProducts[0].commercialScoreV2?.commercialOpportunityScore
  );
});

test('saveRankBoardSnapshot and loadRankBoardSnapshot persist across sessions, support 7d/30d switching, and survive QuotaExceededError', () => {
  const prevStorage = (globalThis as unknown as { localStorage?: Storage }).localStorage;
  const store = new Map<string, string>();
  let quotaLimitBytes = Number.POSITIVE_INFINITY;

  const mockStorage: Storage = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      if (value.length > quotaLimitBytes) {
        throw new Error('QuotaExceededError');
      }
      store.set(key, value);
    },
  };

  Object.defineProperty(globalThis, 'localStorage', {
    value: mockStorage,
    configurable: true,
    writable: true,
  });

  try {
    const snap7d = buildRankBoardSnapshot({
      products: hydrateProductsFromStorage([
        makeSampleProduct({
          id: 'p_7d',
          whatItIs: { my: 'A'.repeat(250), en: 'B'.repeat(250) },
          whySilentWorks: { my: 'C'.repeat(250), en: 'D'.repeat(250) },
          visualTags: ['Tag1', 'Tag2', 'Tag3', 'Tag4'],
        }),
      ]),
      liveCategories: [],
      dateRange: 'last7Day',
      syncedAt: '2026-11-29T10:00:00.000Z',
      creditsUsed: 0.4,
    });
    const snap30d = buildRankBoardSnapshot({
      products: hydrateProductsFromStorage([makeSampleProduct({ id: 'p_30d' })]),
      liveCategories: [],
      dateRange: 'last30Day',
      syncedAt: '2026-11-29T11:00:00.000Z',
      creditsUsed: 0.4,
    });

    saveRankBoardSnapshot(snap7d);
    saveRankBoardSnapshot(snap30d);

    const latest = loadRankBoardSnapshot();
    assert.equal(latest?.dateRange, 'last30Day');
    assert.equal(latest?.products[0]?.id, 'p_30d');

    const restored7d = loadRankBoardSnapshot('last7Day');
    assert.equal(restored7d?.dateRange, 'last7Day');
    assert.equal(restored7d?.products[0]?.id, 'p_7d');

    const restored30d = loadRankBoardSnapshot('last30Day');
    assert.equal(restored30d?.dateRange, 'last30Day');
    assert.equal(restored30d?.products[0]?.id, 'p_30d');

    // Simulate tight localStorage quota so normal compact fails and ultraCompact succeeds
    store.clear();
    const normalCompactSize = JSON.stringify(compactRankBoardSnapshotForStorage(snap7d, false)).length;
    const ultraCompactSize = JSON.stringify(compactRankBoardSnapshotForStorage(snap7d, true)).length;
    assert.ok(ultraCompactSize < normalCompactSize);
    quotaLimitBytes = ultraCompactSize + 20;

    saveRankBoardSnapshot(snap7d);
    const fallbackLoaded = loadRankBoardSnapshot();
    assert.equal(fallbackLoaded?.products[0]?.id, 'p_7d');
    assert.equal(fallbackLoaded?.products[0]?.whatItIs.en, '');
    assert.ok((fallbackLoaded?.products[0]?.visualTags.length ?? 0) <= 2);

    // Backup & Restore round-trip preserves rankBoardSnapshot
    quotaLimitBytes = Number.POSITIVE_INFINITY;
    const backup = buildBackupPayload({
      entries: [],
      rankBoardSnapshot: snap7d,
    });
    assert.ok(backup.rankBoardSnapshot);
    const parsed = parseBackupFile(JSON.stringify(backup));
    assert.ok(parsed?.rankBoardSnapshot);
    assert.equal(parsed?.rankBoardSnapshot?.dateRange, 'last7Day');
    assert.equal(parsed?.rankBoardSnapshot?.products[0]?.id, 'p_7d');
    assert.equal(parsed?.rankBoardSnapshot?.syncedAt, '2026-11-29T10:00:00.000Z');
  } finally {
    if (prevStorage === undefined) {
      delete (globalThis as unknown as { localStorage?: Storage }).localStorage;
    } else {
      Object.defineProperty(globalThis, 'localStorage', {
        value: prevStorage,
        configurable: true,
        writable: true,
      });
    }
  }
});

test('ProductRankBoardView strictly isolates 7d vs 30d snapshots and never shows mismatched timeframe data', () => {
  const snapshot30d = buildRankBoardSnapshot({
    products: [
      makeSampleProduct({
        id: 'p_30d_only',
        thaiTitle: 'สินค้าขายดี 30 วัน',
        kalodataMetrics: {
          ...makeSampleProduct().kalodataMetrics,
          dateRange: 'last30Day',
          revenueThb7d: 15000000,
          salesVolume7d: 50000,
        },
      }),
    ],
    liveCategories: [],
    dateRange: 'last30Day',
    syncedAt: '2026-11-29T22:21:00.000Z',
    creditsUsed: 0.4,
  });

  const baseProps = {
    isSyncing: false,
    syncError: null,
    limitWarning: null,
    kalodataStatus: { connected: true, keySource: 'env' as const, maskedKey: null, balance: null },
    savedProductIds: new Set<string>(),
    language: 'en' as const,
    nowMs: Date.parse('2026-11-29T22:22:00.000Z'),
    t: TRANSLATIONS.en,
    onChangeDateRange: () => {},
    onSync: () => {},
    onOpenConnectPanel: () => {},
    onSelectProduct: () => {},
    onToggleSaveProduct: () => {},
  };

  // Selecting 7d when only 30d snapshot exists must NOT render 30d numbers under 7d tab
  const mismatched7dHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      ...baseProps,
      snapshot: snapshot30d,
      dateRange: 'last7Day',
      cachedRanges: { last7Day: false, last30Day: true },
    })
  );
  assert.ok(!mismatched7dHtml.includes('สินค้าขายดี 30 วัน'));
  assert.ok(!mismatched7dHtml.includes('฿15.0M'));
  assert.ok(mismatched7dHtml.includes('No 7-Day (7d) Rank Board data synced yet'));
  assert.ok(mismatched7dHtml.includes('Sync 7d Data (~0.4 cr)'));
  assert.ok(mismatched7dHtml.includes('View Saved 30d Board'));

  // Selecting 30d with matching 30d snapshot renders 30d KPIs and 30d column labels
  const matching30dHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      ...baseProps,
      snapshot: snapshot30d,
      dateRange: 'last30Day',
      cachedRanges: { last7Day: false, last30Day: true },
    })
  );
  assert.ok(matching30dHtml.includes('สินค้าขายดี 30 วัน'));
  assert.ok(matching30dHtml.includes('30D'));
  assert.ok(matching30dHtml.includes('30d Revenue'));
  assert.ok(matching30dHtml.includes('Update 30d (~0.4 cr)'));

  // Scroll-driven compact Rank Board bar: pushes to y=0 when header is hidden, docks at headerHeight-safeTop when header is revealed
  const compactHiddenHeaderHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      ...baseProps,
      snapshot: snapshot30d,
      dateRange: 'last30Day',
      cachedRanges: { last7Day: false, last30Day: true },
      showCompactBar: true,
      isHeaderHidden: true,
      headerHeight: 68,
      headerSafeTop: 12,
    })
  );
  assert.ok(compactHiddenHeaderHtml.includes('translate3d(0, 0px, 0)'));
  assert.ok(compactHiddenHeaderHtml.includes('h-[calc(52px+env(safe-area-inset-top))]'));

  const compactDockedHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      ...baseProps,
      snapshot: snapshot30d,
      dateRange: 'last30Day',
      cachedRanges: { last7Day: false, last30Day: true },
      showCompactBar: true,
      isHeaderHidden: false,
      headerHeight: 68,
      headerSafeTop: 12,
    })
  );
  assert.ok(compactDockedHtml.includes('translate3d(0, 56px, 0)'));
});




