import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProductRankBoardView } from '../src/components/ProductRankBoardView.tsx';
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
  loadAllRankBoardSnapshots,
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

test('ProductRankBoardView renders empty state, populated ranked rows, pagination, and zero credit text on buttons in MY & EN', () => {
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

  const renderRank = (
    lang: 'en' | 'my',
    overrides: Partial<React.ComponentProps<typeof ProductRankBoardView>> = {}
  ) =>
    renderToStaticMarkup(
      React.createElement(ProductRankBoardView, {
        snapshot: null,
        dateRange: 'last7Day',
        isSyncing: false,
        syncError: null,
        limitWarning: null,
        kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
        savedProductIds: new Set<string>(),
        language: lang,
        nowMs: Date.UTC(2026, 10, 26, 12, 0, 0),
        t: TRANSLATIONS[lang],
        onChangeDateRange: () => {},
        onSync: () => {},
        onOpenConnectPanel: () => {},
        onSelectProduct: () => {},
        onToggleSaveProduct: () => {},
        ...overrides,
      })
    );

  const emptyMyHtml = renderRank('my', { snapshot: null });
  assert.ok(emptyMyHtml.includes(TRANSLATIONS.my.rankBoard.syncBtn(0.4)));
  assert.ok(!emptyMyHtml.includes('cr)'));

  const emptyEnHtml = renderRank('en', { snapshot: null });
  assert.ok(emptyEnHtml.includes(TRANSLATIONS.en.rankBoard.syncBtn(0.4)));
  assert.ok(!emptyEnHtml.includes('cr)'));

  const populatedEnHtml = renderRank('en', { snapshot });
  assert.ok(populatedEnHtml.includes('เซรั่มวิตามินซี หน้าใส ลดจุดด่างดำ 30ml'));
  assert.ok(!populatedEnHtml.includes('cr)'));
  assert.ok(!populatedEnHtml.includes('<h1'));

  const manyProducts = Array.from({ length: 14 }, (_, idx) =>
    makeSampleProduct({
      id: `p_page_${idx + 1}`,
      thaiTitle: `Product Row ${idx + 1}`,
    })
  );
  const pagedSnapshot = buildRankBoardSnapshot({
    products: manyProducts,
    liveCategories: [],
    dateRange: 'last7Day',
    syncedAt: '2026-11-26T12:00:00.000Z',
    creditsUsed: 0.4,
  });
  const pagedHtml = renderRank('en', { snapshot: pagedSnapshot });
  assert.ok(pagedHtml.includes('Product Row 1'));
  assert.ok(pagedHtml.includes('Product Row 10'));
  assert.ok(!pagedHtml.includes('Product Row 11'));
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
    // Saving 7d under tight quota must NOT cause loadRankBoardSnapshot('last30Day') to return 7d
    assert.equal(loadRankBoardSnapshot('last30Day'), null);

    // Saving 30d under tight quota must preserve 7d in its per-range key and vice versa
    saveRankBoardSnapshot(snap30d);
    assert.equal(loadRankBoardSnapshot('last7Day')?.products[0]?.id, 'p_7d');
    assert.equal(loadRankBoardSnapshot('last30Day')?.products[0]?.id, 'p_30d');
    const both = loadAllRankBoardSnapshots();
    assert.equal(both.last7Day?.products[0]?.id, 'p_7d');
    assert.equal(both.last30Day?.products[0]?.id, 'p_30d');

    // Syncing 7d again must still preserve 30d
    saveRankBoardSnapshot({ ...snap7d, syncedAt: '2026-11-29T12:00:00.000Z' });
    assert.equal(loadRankBoardSnapshot('last7Day')?.products[0]?.id, 'p_7d');
    assert.equal(loadRankBoardSnapshot('last30Day')?.products[0]?.id, 'p_30d');
    assert.equal(loadRankBoardSnapshot()?.dateRange, 'last7Day');

    // Backup & Restore operates strictly on Saved products (excludes rankBoardSnapshot and recentSearches)
    quotaLimitBytes = Number.POSITIVE_INFINITY;
    const backup = buildBackupPayload({
      entries: [],
    });
    assert.equal(backup.rankBoardSnapshot, undefined);
    assert.equal(backup.recentSearches, undefined);
    const parsed = parseBackupFile(
      JSON.stringify({
        ...backup,
        rankBoardSnapshot: snap7d,
        recentSearches: [],
      })
    );
    assert.ok(parsed);
    assert.equal('rankBoardSnapshot' in parsed, false);
    assert.equal('recentSearches' in parsed, false);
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




