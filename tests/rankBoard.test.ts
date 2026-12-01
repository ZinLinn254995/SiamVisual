import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  calculateEstimatedCommission,
  CreatorDetailModal,
} from '../src/components/CreatorDetailModal.tsx';
import { HistoryView } from '../src/components/HistoryView.tsx';
import { ProductRankBoardView } from '../src/components/ProductRankBoardView.tsx';
import { SearchHistoryView } from '../src/components/SearchHistoryView.tsx';
import { TRANSLATIONS } from '../src/i18n.ts';
import { parseRawCreatorDetail, parseRawCreatorRow } from '../server/kalodata.ts';
import {
  applyLeaderboardRankCrossCheck,
  buildCreatorRankBoardSnapshot,
  buildCreatorRankBoardSummary,
  calculateCreatorSalesShare,
  filterAndSortCreatorRankRows,
  formatCreatorRankBadge,
  formatSharePercentage,
  getTikTokShopTotalMarketGmvThb,
  isAffiliateCreator,
  isExactCreatorHandleMatch,
  normalizeCreatorSearchQuery,
  parseFlexibleThbInput,
  rankCreatorSearchMatches,
  resolveCreatorExactRank,
} from '../src/lib/creatorRankAnalytics.ts';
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
  loadCreatorSearchHistory,
  loadRankBoardSnapshot,
  loadSavedCreators,
  parseBackupFile,
  removeCreatorSearchHistory,
  removeSavedCreator,
  saveRankBoardSnapshot,
  toggleSavedCreator,
  upsertCreatorSearchHistory,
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

test('parseRawCreatorRow parses Kalodata creator fields and blocks unsafe URLs', () => {
  const parsed = parseRawCreatorRow(
    {
      creator_id: '7310098877665544332',
      handle: '@thai_glow_kol',
      nickname: 'Nong May Beauty',
      avatar_url: 'javascript:alert(1)',
      creator_url: 'data:text/html,<script>alert(1)</script>',
      follower_count: 245000,
      revenue: 1450000,
      sales_volumn: 4200,
      video_revenue: 1100000,
      live_revenue: 250000,
      shopping_mall_revenue: 100000,
      video_number: 28,
      live_number: 4,
      product_number: 15,
      pri_category_name: 'Beauty & Personal Care',
      creator_type: 'affiliate',
    },
    1
  );

  assert.ok(parsed);
  assert.equal(parsed.id, '7310098877665544332');
  assert.equal(parsed.handle, 'thai_glow_kol');
  assert.equal(parsed.nickname, 'Nong May Beauty');
  assert.equal(parsed.avatarUrl, undefined, 'javascript: avatar URL must be stripped');
  assert.equal(
    parsed.profileUrl,
    'https://www.tiktok.com/@thai_glow_kol',
    'unsafe profileUrl must fall back to safe TikTok handle URL'
  );
  assert.equal(parsed.followerCount, 245000);
  assert.equal(parsed.revenueThb, 1450000);
  assert.equal(parsed.salesVolume, 4200);
  assert.equal(parsed.dominantChannel, 'video');
  assert.equal(parsed.creatorType, 'Affiliate');
  assert.equal(parsed.primaryCategory, 'Beauty & Personal Care');
});

test('buildCreatorRankBoardSummary and filterAndSortCreatorRankRows filter by channel, follower tier, search, and sort', () => {
  const c1 = parseRawCreatorRow(
    {
      creator_id: 'c1',
      handle: 'beauty_star',
      nickname: 'Beam Skincare',
      follower_count: 450000,
      revenue: 900000,
      sales_volumn: 3000,
      video_revenue: 720000,
      live_revenue: 180000,
      pri_category_name: 'Beauty',
    },
    1
  )!;
  const c2 = parseRawCreatorRow(
    {
      creator_id: 'c2',
      handle: 'live_queen_th',
      nickname: 'Pim Live Shop',
      follower_count: 1500000,
      revenue: 1600000,
      sales_volumn: 5000,
      video_revenue: 100000,
      live_revenue: 1500000,
      pri_category_name: 'Home Supplies',
    },
    2
  )!;

  const summary = buildCreatorRankBoardSummary([c1, c2]);
  assert.equal(summary.totalRevenueThb, 2500000);
  assert.equal(summary.totalSalesVolume, 8000);
  assert.equal(summary.videoLedCount, 1);
  assert.equal(summary.liveLedCount, 1);
  assert.equal(summary.avgFollowers, 975000);

  const liveOnly = filterAndSortCreatorRankRows([c1, c2], {
    searchQuery: '',
    channelFilter: 'live',
    followerTier: 'all',
    sortBy: 'rank',
  });
  assert.equal(liveOnly.length, 1);
  assert.equal(liveOnly[0].id, 'c2');

  const macroOnly = filterAndSortCreatorRankRows([c1, c2], {
    searchQuery: '',
    channelFilter: 'all',
    followerTier: 'over_1m',
    sortBy: 'rank',
  });
  assert.equal(macroOnly.length, 1);
  assert.equal(macroOnly[0].id, 'c2');

  const handleSearch = filterAndSortCreatorRankRows([c1, c2], {
    searchQuery: '@beauty_star',
    channelFilter: 'all',
    followerTier: 'all',
    sortBy: 'rank',
  });
  assert.equal(handleSearch.length, 1);
  assert.equal(handleSearch[0].id, 'c1');

  const sortedByRevenue = filterAndSortCreatorRankRows([c1, c2], {
    searchQuery: '',
    channelFilter: 'all',
    followerTier: 'all',
    sortBy: 'revenue',
  });
  assert.equal(sortedByRevenue[0].id, 'c2');
});

test('ProductRankBoardView renders Creators mode switcher, search bar, and populated creator rows cleanly', () => {
  const creator = parseRawCreatorRow(
    {
      creator_id: 'c_render_1',
      handle: 'bkk_creator_top',
      nickname: 'Bangkok Creator Top',
      follower_count: 320000,
      revenue: 1250000,
      sales_volumn: 3800,
      video_revenue: 950000,
      live_revenue: 300000,
      pri_category_name: 'Beauty & Personal Care',
    },
    1
  )!;
  const creatorSnap = buildCreatorRankBoardSnapshot({
    creators: [creator],
    dateRange: 'last7Day',
    query: '',
    syncedAt: '2026-11-30T10:00:00.000Z',
    creditsUsed: 0.2,
  });

  const html = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      snapshot: null,
      dateRange: 'last7Day',
      isSyncing: false,
      syncError: null,
      limitWarning: null,
      kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
      savedProductIds: new Set<string>(),
      language: 'en',
      nowMs: Date.UTC(2026, 10, 30, 10, 0, 0),
      boardMode: 'creators',
      creatorSnapshot: creatorSnap,
      t: TRANSLATIONS.en,
      onChangeDateRange: () => {},
      onSync: () => {},
      onOpenConnectPanel: () => {},
      onSelectProduct: () => {},
      onToggleSaveProduct: () => {},
    })
  );

  assert.ok(html.includes('Products'));
  assert.ok(html.includes('Creators'));
  assert.ok(html.includes('Bangkok Creator Top'));
  assert.ok(html.includes('@bkk_creator_top'));
  assert.ok(html.includes('Search Live'));
  assert.ok(html.includes('https://www.tiktok.com/@bkk_creator_top'));
});

test('parseRawCreatorDetail sanitizes URLs and parses bio, trend, contacts, top products, and top videos', () => {
  const detail = parseRawCreatorDetail(
    {
      handle: '@thai_beauty_pro',
      nickname: 'Ploy Beauty Lab',
      avatar_url: 'javascript:alert(1)',
      bio: 'Thai skincare reviews & daily demos',
      shop_name: 'Ploy Official TH',
      follower_count: 512000,
      follower_growth: 18500,
      revenue: 2450000,
      sales_volumn: 7200,
      video_revenue: 1950000,
      live_revenue: 400000,
      shopping_mall_revenue: 100000,
      avg_unit_price: 340,
      gpm: 185,
      engagement_rate: 0.068,
      avg_views: 92000,
      avg_live_views: 14500,
      revenue_trend: [210000, 320000, 410000, 390000, 520000],
      contact: {
        line: '@ploybeauty',
        email: 'work@ploybeauty.th',
      },
      top_products: [
        {
          product_id: '172999111',
          product_title: 'Vitamin C Glow Serum',
          image_url: 'https://cdn.example.com/serum.jpg',
          product_url: 'javascript:alert(2)',
          price: 299,
          revenue: 820000,
          sales_volume: 2740,
        },
      ],
      top_videos: [
        {
          video_id: '741000222',
          title: '3-second skin texture test',
          cover_url: 'https://cdn.example.com/vid.jpg',
          video_url: 'https://www.tiktok.com/@thai_beauty_pro/video/741000222',
          views: 450000,
          revenue: 640000,
          sales_volume: 2100,
        },
      ],
    },
    '7310098877665544332',
    'last7Day',
    '2026-11-30T10:25:00.000Z'
  );

  assert.equal(detail.avatarUrl, undefined);
  assert.equal(detail.profileUrl, 'https://www.tiktok.com/@thai_beauty_pro');
  assert.equal(detail.bio, 'Thai skincare reviews & daily demos');
  assert.equal(detail.linkedShopName, 'Ploy Official TH');
  assert.equal(detail.engagementRate, 6.8);
  assert.equal(detail.gpmThb, 185);
  assert.equal(detail.contacts?.line, '@ploybeauty');
  assert.equal(detail.contacts?.email, 'work@ploybeauty.th');
  assert.equal(detail.revenueTrend?.length, 5);
  assert.equal(detail.topProducts?.[0]?.productUrl, undefined, 'unsafe product URL must be stripped');
  assert.equal(detail.topVideos?.[0]?.videoUrl, 'https://www.tiktok.com/@thai_beauty_pro/video/741000222');

  const creator = parseRawCreatorRow(
    {
      creator_id: '7310098877665544332',
      handle: 'thai_beauty_pro',
      nickname: 'Ploy Beauty Lab',
      follower_count: 512000,
      revenue: 2450000,
      sales_volumn: 7200,
      video_revenue: 1950000,
      live_revenue: 400000,
    },
    1
  )!;

  const modalHtml = renderToStaticMarkup(
    React.createElement(CreatorDetailModal, {
      creator,
      detail,
      dateRange: 'last7Day',
      isLoading: false,
      error: null,
      kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
      onClose: () => {},
      onLoadDetail: () => {},
      onOpenConnectPanel: () => {},
    })
  );

  assert.ok(modalHtml.includes('Ploy Beauty Lab'));
  assert.ok(modalHtml.includes('Thai skincare reviews &amp; daily demos'));
  assert.ok(modalHtml.includes('@ploybeauty'));
  assert.ok(modalHtml.includes('Vitamin C Glow Serum'));
  assert.ok(modalHtml.includes('3-second skin texture test'));
});

test('Affiliate creator parsing and filtering excludes Shop/Brand accounts and ranks strictly by revenue DESC', () => {
  const affLow = parseRawCreatorRow(
    {
      creator_id: 'aff_low',
      handle: 'aff_starter',
      nickname: 'Affiliate Starter',
      creator_type: 'INDEPENDENT',
      revenue: 420000,
      sales_volumn: 1200,
      follower_count: 50000,
    },
    1
  )!;
  const shopHigh = parseRawCreatorRow(
    {
      creator_id: 'shop_high',
      handle: 'official_store_th',
      nickname: 'Official Store TH',
      creator_type: 'BELONGED_TO_SELLER',
      revenue: 9800000,
      sales_volumn: 25000,
      follower_count: 800000,
    },
    2
  )!;
  const brandMid = parseRawCreatorRow(
    {
      creator_id: 'brand_mid',
      handle: 'brand_official',
      nickname: 'Brand Flagship',
      creator_type: 'Brand',
      is_affiliate: 0,
      revenue: 5100000,
      sales_volumn: 14000,
      follower_count: 600000,
    },
    3
  )!;
  const affTop = parseRawCreatorRow(
    {
      creator_id: 'aff_top',
      handle: 'aff_champion',
      nickname: 'Affiliate Champion',
      creator_type: 'INDEPENDENT',
      revenue: 3650000,
      sales_volumn: 9400,
      follower_count: 240000,
    },
    4
  )!;

  assert.equal(affLow.creatorType, 'Affiliate');
  assert.equal(affLow.isAffiliate, true);
  assert.equal(isAffiliateCreator(affLow), true);

  assert.equal(shopHigh.creatorType, 'Shop');
  assert.equal(shopHigh.isAffiliate, false);
  assert.equal(isAffiliateCreator(shopHigh), false);

  assert.equal(brandMid.creatorType, 'Brand');
  assert.equal(brandMid.isAffiliate, false);
  assert.equal(isAffiliateCreator(brandMid), false);

  const affiliateRanked = filterAndSortCreatorRankRows(
    [affLow, shopHigh, brandMid, affTop],
    {
      searchQuery: '',
      affiliateOnly: true,
      channelFilter: 'all',
      followerTier: 'all',
      sortBy: 'revenue',
    }
  );

  assert.equal(affiliateRanked.length, 2);
  assert.equal(affiliateRanked[0].id, 'aff_top');
  assert.equal(affiliateRanked[1].id, 'aff_low');

  const affiliateSnapshot = buildCreatorRankBoardSnapshot({
    creators: [affLow, shopHigh, brandMid, affTop],
    dateRange: 'last7Day',
    affiliateOnly: true,
    syncedAt: '2026-11-30T10:30:00.000Z',
  });

  assert.equal(affiliateSnapshot.affiliateOnly, true);
  assert.equal(affiliateSnapshot.creators.length, 2);
  assert.equal(affiliateSnapshot.creators[0].id, 'aff_top');
  assert.equal(affiliateSnapshot.creators[0].rank, 1);
  assert.equal(affiliateSnapshot.creators[1].id, 'aff_low');
  assert.equal(affiliateSnapshot.creators[1].rank, 2);

  // Verify default Affiliate Only UI renders Affiliate Champion before Affiliate Starter and omits Shop account
  const mixedSnapshot = buildCreatorRankBoardSnapshot({
    creators: [affLow, shopHigh, affTop],
    dateRange: 'last7Day',
    affiliateOnly: false,
    syncedAt: '2026-11-30T10:30:00.000Z',
  });
  const html = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      snapshot: null,
      dateRange: 'last7Day',
      isSyncing: false,
      syncError: null,
      limitWarning: null,
      kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
      savedProductIds: new Set<string>(),
      language: 'en',
      nowMs: Date.UTC(2026, 10, 30, 10, 30, 0),
      boardMode: 'creators',
      creatorSnapshot: mixedSnapshot,
      t: TRANSLATIONS.en,
      onChangeDateRange: () => {},
      onSync: () => {},
      onOpenConnectPanel: () => {},
      onSelectProduct: () => {},
      onToggleSaveProduct: () => {},
    })
  );

  assert.ok(!html.includes('All Creators'), 'All Creators option must be removed');
  assert.ok(html.includes('Affiliate Creator'));
  assert.ok(html.includes('Affiliate Champion'));
  assert.ok(html.includes('Affiliate Starter'));
  assert.ok(!html.includes('Official Store TH'), 'Shop account must be hidden in Affiliate Only mode');
  assert.ok(
    html.indexOf('Affiliate Champion') < html.indexOf('Affiliate Starter'),
    'Higher revenue affiliate creator must appear before lower revenue affiliate creator'
  );
});

test('calculateEstimatedCommission computes accurate commission earnings, daily avg, 30d pace, and per-unit payout', () => {
  const est7d = calculateEstimatedCommission({
    gmvThb: 2_450_000,
    commissionPct: 12,
    dateRange: 'last7Day',
    salesVolume: 7_000,
  });

  assert.equal(est7d.commissionPct, 12);
  assert.equal(est7d.estimatedEarningsThb, 294_000);
  assert.equal(est7d.dailyAvgThb, 42_000);
  assert.equal(est7d.projected30dThb, 1_260_000);
  assert.equal(est7d.perUnitThb, 42);

  const clamped = calculateEstimatedCommission({
    gmvThb: 100_000,
    commissionPct: 150,
    dateRange: 'last30Day',
    salesVolume: 0,
  });
  assert.equal(clamped.commissionPct, 100);
  assert.equal(clamped.estimatedEarningsThb, 100_000);
  assert.equal(clamped.projected30dThb, 100_000);
  assert.equal(clamped.perUnitThb, null);

  const creator = parseRawCreatorRow(
    {
      creator_id: 'c_comm_test',
      handle: 'thai_aff_1',
      nickname: 'Thai Aff One',
      revenue: 2_000_000,
      sales_volumn: 5_000,
    },
    1
  )!;

  const modalHtml = renderToStaticMarkup(
    React.createElement(CreatorDetailModal, {
      creator,
      detail: null,
      dateRange: 'last7Day',
      isLoading: false,
      error: null,
      kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
      onClose: () => {},
      onLoadDetail: () => {},
      onOpenConnectPanel: () => {},
    })
  );

  assert.ok(modalHtml.includes('Est. Commission Earnings'));
  assert.ok(modalHtml.includes('฿200.0K'));
  assert.ok(modalHtml.includes('฿200,000'));
  assert.ok(modalHtml.includes('Custom'));
});

test('calculateCreatorSalesShare, parseFlexibleThbInput, and UI calculate creator % share of total TikTok Shop sales', () => {
  assert.equal(parseFlexibleThbInput('50M'), 50_000_000);
  assert.equal(parseFlexibleThbInput('1.5B'), 1_500_000_000);
  assert.equal(parseFlexibleThbInput('฿120,000,000'), 120_000_000);
  assert.equal(parseFlexibleThbInput('850k'), 850_000);
  assert.equal(parseFlexibleThbInput('invalid'), null);
  assert.equal(parseFlexibleThbInput('0'), null);

  const share = calculateCreatorSalesShare({
    creatorGmvThb: 25_000_000,
    totalShopGmvThb: 100_000_000,
  })!;
  assert.equal(share.creatorSharePct, 25);
  assert.equal(share.remainingSharePct, 75);
  assert.equal(share.remainingGmvThb, 75_000_000);
  assert.equal(share.isExceedingBase, false);
  assert.equal(formatSharePercentage(share.creatorSharePct), '25.0%');
  assert.equal(formatSharePercentage(2.35), '2.35%');
  assert.equal(formatSharePercentage(0.004), '0.004%');

  const productSnap = buildRankBoardSnapshot({
    products: [makeSampleProduct()],
    liveCategories: [
      { id: '601450', nameEn: 'Beauty', nameMy: 'Beauty', visualGroup: 'beauty', revenueThb: 600_000_000, salesVolume: 1_000_000, revenueSharePct: 60 },
      { id: '601352', nameEn: 'Home', nameMy: 'Home', visualGroup: 'home', revenueThb: 400_000_000, salesVolume: 800_000, revenueSharePct: 40 },
    ],
    dateRange: 'last7Day',
    syncedAt: '2026-12-01T10:00:00.000Z',
    creditsUsed: 0.4,
  });
  assert.equal(getTikTokShopTotalMarketGmvThb(productSnap), 1_000_000_000);

  const creator = parseRawCreatorRow(
    {
      creator_id: 'c_share_1',
      handle: 'top_aff',
      nickname: 'Top Affiliate',
      revenue: 50_000_000,
      sales_volumn: 120_000,
    },
    1
  )!;

  const modalHtml = renderToStaticMarkup(
    React.createElement(CreatorDetailModal, {
      creator,
      detail: null,
      dateRange: 'last7Day',
      isLoading: false,
      error: null,
      kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
      totalMarketGmvThb: 1_000_000_000,
      top100AffiliateGmvThb: 250_000_000,
      onClose: () => {},
      onLoadDetail: () => {},
      onOpenConnectPanel: () => {},
    })
  );

  assert.ok(modalHtml.includes('Creator Share of TikTok Shop Sales'));
  assert.ok(modalHtml.includes('5.00%'), '50M / 1B should render as 5.00%');
  assert.ok(modalHtml.includes('20.0%'), '50M / 250M Top 100 affiliates should render as 20.0%');
});

test('Direct creator username search normalizes handles/URLs, prioritizes exact match, and renders live lookup states', () => {
  const plain = normalizeCreatorSearchQuery('xuan_and_billy');
  assert.equal(plain.query, 'xuan_and_billy');
  assert.equal(plain.handleCandidate, 'xuan_and_billy');
  assert.equal(plain.isExactHandleQuery, true);

  const withAt = normalizeCreatorSearchQuery('@xuan_and_billy');
  assert.equal(withAt.query, 'xuan_and_billy');
  assert.equal(withAt.handleCandidate, 'xuan_and_billy');
  assert.equal(withAt.isExactHandleQuery, true);

  const fromUrl = normalizeCreatorSearchQuery(
    'https://www.tiktok.com/@xuan_and_billy?is_from_webapp=1&sender_device=pc'
  );
  assert.equal(fromUrl.query, 'xuan_and_billy');
  assert.equal(fromUrl.handleCandidate, 'xuan_and_billy');
  assert.equal(fromUrl.isExactHandleQuery, true);

  const fromVideoUrl = normalizeCreatorSearchQuery(
    'tiktok.com/@xuan_and_billy/video/741234567890'
  );
  assert.equal(fromVideoUrl.query, 'xuan_and_billy');
  assert.equal(fromVideoUrl.handleCandidate, 'xuan_and_billy');

  const keyword = normalizeCreatorSearchQuery('beauty skincare');
  assert.equal(keyword.query, 'beauty skincare');
  assert.equal(keyword.handleCandidate, null);
  assert.equal(keyword.isExactHandleQuery, false);

  const exactCreator = parseRawCreatorRow(
    {
      creator_id: 'c_xuan_1',
      handle: 'xuan_and_billy',
      nickname: 'Xuan & Billy',
      creator_type: 'BELONGED_TO_SELLER',
      revenue: 450_000,
      sales_volumn: 1_200,
      follower_count: 185_000,
    },
    2
  )!;
  const partialCreator = parseRawCreatorRow(
    {
      creator_id: 'c_xuan_2',
      handle: 'xuan_and_billy_fanclub',
      nickname: 'Xuan & Billy Clips',
      creator_type: 'INDEPENDENT',
      revenue: 1_200_000,
      sales_volumn: 3_500,
      follower_count: 90_000,
    },
    1
  )!;
  const unrelatedCreator = parseRawCreatorRow(
    {
      creator_id: 'c_other',
      handle: 'unrelated_top_seller',
      nickname: 'Unrelated Top Seller',
      creator_type: 'INDEPENDENT',
      revenue: 9_900_000,
      sales_volumn: 20_000,
      follower_count: 900_000,
    },
    3
  )!;

  assert.equal(isExactCreatorHandleMatch(exactCreator, '@xuan_and_billy'), true);
  assert.equal(isExactCreatorHandleMatch(partialCreator, '@xuan_and_billy'), false);

  const ranked = rankCreatorSearchMatches(
    [unrelatedCreator, partialCreator, exactCreator],
    'https://www.tiktok.com/@xuan_and_billy'
  );
  assert.equal(ranked.length, 2, 'unrelated fallback creators must be excluded');
  assert.equal(ranked[0].handle, 'xuan_and_billy', 'exact handle match must rank #1 even with lower GMV');
  assert.equal(ranked[0].rank, 1);
  assert.equal(ranked[1].handle, 'xuan_and_billy_fanclub');
  assert.equal(ranked[1].rank, 2);

  // Live search snapshot keeps Shop-linked exact match when affiliateOnly is false
  const liveSnap = buildCreatorRankBoardSnapshot({
    creators: ranked,
    dateRange: 'last7Day',
    query: '@xuan_and_billy',
    affiliateOnly: false,
    syncedAt: '2026-12-01T10:30:00.000Z',
    creditsUsed: 0.2,
  });
  assert.equal(liveSnap.query, 'xuan_and_billy');
  assert.equal(liveSnap.creators[0].handle, 'xuan_and_billy');

  const liveHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      snapshot: null,
      dateRange: 'last7Day',
      isSyncing: false,
      syncError: null,
      limitWarning: null,
      kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
      savedProductIds: new Set<string>(),
      language: 'en',
      nowMs: Date.UTC(2026, 11, 1, 10, 30, 0),
      boardMode: 'creators',
      creatorSnapshot: null,
      creatorLiveSearchSnapshot: liveSnap,
      t: TRANSLATIONS.en,
      onChangeDateRange: () => {},
      onSync: () => {},
      onOpenConnectPanel: () => {},
      onSelectProduct: () => {},
      onToggleSaveProduct: () => {},
      onSelectCreator: () => {},
      onSearchLiveCreators: () => {},
      onClearCreatorLiveSearch: () => {},
    })
  );

  assert.ok(liveHtml.includes('@xuan_and_billy'), 'Live lookup must display searched username');
  assert.ok(liveHtml.includes('Exact Match'), 'Exact handle match must display Exact Match badge');
  assert.ok(
    liveHtml.includes('Open @xuan_and_billy Details'),
    'Live lookup bar must offer direct Open Details shortcut'
  );

  // Empty live search renders honest guidance + 30d fallback button
  const emptyLiveSnap = buildCreatorRankBoardSnapshot({
    creators: [],
    dateRange: 'last7Day',
    query: 'xuan_and_billy',
    affiliateOnly: false,
    syncedAt: '2026-12-01T10:31:00.000Z',
    creditsUsed: 0.2,
  });
  const emptyHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      snapshot: null,
      dateRange: 'last7Day',
      isSyncing: false,
      syncError: null,
      limitWarning: null,
      kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
      savedProductIds: new Set<string>(),
      language: 'en',
      nowMs: Date.UTC(2026, 11, 1, 10, 31, 0),
      boardMode: 'creators',
      creatorSnapshot: null,
      creatorLiveSearchSnapshot: emptyLiveSnap,
      t: TRANSLATIONS.en,
      onChangeDateRange: () => {},
      onSync: () => {},
      onOpenConnectPanel: () => {},
      onSelectProduct: () => {},
      onToggleSaveProduct: () => {},
      onSearchLiveCreators: () => {},
      onClearCreatorLiveSearch: () => {},
    })
  );

  assert.ok(emptyHtml.includes('No TikTok Shop Thailand sales found for @xuan_and_billy'));
  assert.ok(emptyHtml.includes('Try 30d Window'));
});

test('Exact tiny Creator Share precision, Saved Creators, and separate auto-logged Creator Search History', () => {
  // 1. Exact tiny Creator Share precision (never rounds tiny values to 0% or <0.01%)
  const tinyShare = calculateCreatorSalesShare({
    creatorGmvThb: 15_000,
    totalShopGmvThb: 15_000_000_000,
  })!;
  assert.equal(formatSharePercentage(tinyShare.creatorSharePct), '0.0001%');
  assert.equal(formatSharePercentage(tinyShare.remainingSharePct), '99.9999%');

  const ultraTinyShare = calculateCreatorSalesShare({
    creatorGmvThb: 18_750,
    totalShopGmvThb: 15_000_000_000,
  })!;
  assert.equal(formatSharePercentage(ultraTinyShare.creatorSharePct), '0.000125%');

  const nanoShare = calculateCreatorSalesShare({
    creatorGmvThb: 150,
    totalShopGmvThb: 10_000_000_000,
  })!;
  assert.equal(formatSharePercentage(nanoShare.creatorSharePct), '0.0000015%');
  assert.ok(!formatSharePercentage(nanoShare.creatorSharePct).includes('<0.01%'));
  assert.ok(!formatSharePercentage(nanoShare.creatorSharePct).includes('e-'));

  const creator = parseRawCreatorRow(
    {
      creator_id: 'c_tiny_xuan',
      handle: 'xuan_and_billy',
      nickname: 'Xuan & Billy',
      revenue: 18_750,
      sales_volumn: 75,
      follower_count: 145_000,
    },
    1
  )!;

  const tinyModalHtml = renderToStaticMarkup(
    React.createElement(CreatorDetailModal, {
      creator,
      detail: null,
      dateRange: 'last7Day',
      isLoading: false,
      error: null,
      kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
      isSaved: true,
      onToggleSave: () => {},
      totalMarketGmvThb: 15_000_000_000,
      onClose: () => {},
      onLoadDetail: () => {},
      onOpenConnectPanel: () => {},
    })
  );
  assert.ok(
    tinyModalHtml.includes('0.000125%'),
    'CreatorDetailModal must display exact tiny Creator Share percentage'
  );
  assert.ok(tinyModalHtml.includes('Saved'), 'CreatorDetailModal must render Saved bookmark state');

  // 2. Saved Creators vs auto-logged Creator Search History use strictly separate storage
  const store = new Map<string, string>();
  const mockLocalStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, val: string) => {
      store.set(key, val);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => store.clear(),
    key: (i: number) => Array.from(store.keys())[i] ?? null,
    get length() {
      return store.size;
    },
  };
  const originalLocalStorage = globalThis.localStorage;
  Object.defineProperty(globalThis, 'localStorage', {
    value: mockLocalStorage,
    configurable: true,
    writable: true,
  });
  try {
    // Auto-log a creator search in History
    const afterHistory = upsertCreatorSearchHistory([], {
      id: 'cs_1',
      searchedAt: '2026-12-01T10:40:00.000Z',
      query: 'xuan_and_billy',
      rawQuery: '@xuan_and_billy',
      dateRange: 'last7Day',
      creators: [creator],
      creditsUsed: 0.2,
    });
    assert.equal(afterHistory.length, 1);
    assert.equal(loadCreatorSearchHistory().length, 1);
    // History auto-log MUST NOT populate Saved Creators
    assert.equal(loadSavedCreators().length, 0);

    // Manually Save the creator
    const toggledOn = toggleSavedCreator([], creator, 'last7Day', null);
    assert.equal(toggledOn.saved, true);
    assert.equal(toggledOn.next.length, 1);
    assert.equal(loadSavedCreators().length, 1);
    assert.equal(loadCreatorSearchHistory().length, 1);

    // Backup & restore preserves Saved Creators
    const backup = buildBackupPayload({
      entries: [],
      savedCreators: toggledOn.next,
    });
    const parsedBackup = parseBackupFile(JSON.stringify(backup));
    assert.ok(parsedBackup);
    assert.equal(parsedBackup!.savedCreators?.length, 1);
    assert.equal(parsedBackup!.savedCreators?.[0].creator.handle, 'xuan_and_billy');

    // Deleting from History MUST NOT delete from Saved Creators
    const afterDeleteHistory = removeCreatorSearchHistory(afterHistory, 'cs_1');
    assert.equal(afterDeleteHistory.length, 0);
    assert.equal(loadCreatorSearchHistory().length, 0);
    assert.equal(loadSavedCreators().length, 1);

    // Deleting from Saved Creators works independently
    const afterDeleteSaved = removeSavedCreator(toggledOn.next, toggledOn.next[0].id);
    assert.equal(afterDeleteSaved.length, 0);
    assert.equal(loadSavedCreators().length, 0);

    // 3. UI Rendering: Saved tab (HistoryView) and History tab (SearchHistoryView)
    const savedTabHtml = renderToStaticMarkup(
      React.createElement(HistoryView, {
        entries: [],
        savedCreators: toggledOn.next,
        language: 'en',
        t: TRANSLATIONS.en,
        onOpenEntry: () => {},
        onDeleteEntry: () => {},
        onOpenSavedCreator: () => {},
        onDeleteSavedCreator: () => {},
        onExportBackup: () => {},
        onImportBackupFile: () => {},
        onGoDiscover: () => {},
      })
    );
    assert.ok(savedTabHtml.includes('Creators'), 'Saved tab must show Creators switcher');
    assert.ok(savedTabHtml.includes('Xuan &amp; Billy'), 'Saved tab must render saved creator card');
    assert.ok(savedTabHtml.includes('@xuan_and_billy'));

    const historyTabHtml = renderToStaticMarkup(
      React.createElement(SearchHistoryView, {
        entries: [],
        creatorEntries: afterHistory,
        savedCreatorIds: new Set([creator.id]),
        activeRecentId: null,
        language: 'en',
        t: TRANSLATIONS.en,
        onOpenEntry: () => {},
        onDeleteEntry: () => {},
        onOpenCreatorSearchEntry: () => {},
        onSelectCreatorFromHistory: () => {},
        onToggleSaveCreator: () => {},
        onDeleteCreatorSearchEntry: () => {},
        onClearAll: () => {},
        onGoDiscover: () => {},
      })
    );
    assert.ok(historyTabHtml.includes('Creators'), 'History tab must show Creators switcher');
    assert.ok(historyTabHtml.includes('@xuan_and_billy'), 'History tab must render auto-logged creator query');
    assert.ok(historyTabHtml.includes('Open Results'), 'History tab must allow 0 cr reload of creator search');
  } finally {
    Object.defineProperty(globalThis, 'localStorage', {
      value: originalLocalStorage,
      configurable: true,
      writable: true,
    });
  }
});

test('By-username creator search resolves exact Thailand rank without faking #1 and renders Find Exact Rank UI', () => {
  // 1. Keyword search row with generic rank:1 for 1 returned row MUST NOT claim Thailand #1
  const unverifiedSearchRow = parseRawCreatorRow(
    {
      creator_id: 'c_xuan_99',
      handle: 'xuan_and_billy',
      nickname: 'Xuan & Billy',
      rank: 1,
      revenue: 120_000,
      sales_volumn: 400,
      creator_type: 'INDEPENDENT',
    },
    1,
    { isKeywordSearch: true, totalRowsReturned: 1, rankScope: 'all' }
  )!;
  assert.equal(unverifiedSearchRow.thailandRank, null);
  assert.equal(unverifiedSearchRow.thailandRankSource, 'search_result');

  // 2. Keyword search row with official overall_rank from Kalodata preserves exact rank
  const officialApiRankRow = parseRawCreatorRow(
    {
      creator_id: 'c_official_247',
      handle: 'thai_star_247',
      nickname: 'Thai Star 247',
      overall_rank: 247,
      revenue: 510_000,
      sales_volumn: 1_500,
    },
    1,
    { isKeywordSearch: true, totalRowsReturned: 1, rankScope: 'affiliate' }
  )!;
  assert.equal(officialApiRankRow.thailandRank, 247);
  assert.equal(officialApiRankRow.thailandRankSource, 'kalodata_api');
  assert.equal(
    formatCreatorRankBadge(resolveCreatorExactRank(officialApiRankRow)).label,
    'TH Affiliate Rank #247'
  );

  // 3. Creator detail payload extracts explicit rank when provided
  const detailWithRank = parseRawCreatorDetail(
    { creator_id: 'c_xuan_99', handle: 'xuan_and_billy', revenue_rank: 318 },
    'c_xuan_99',
    'last7Day',
    '2026-12-01T11:30:00.000Z'
  );
  assert.equal(detailWithRank.thailandRank, 318);
  const resolvedFromDetail = resolveCreatorExactRank(unverifiedSearchRow, {
    detail: detailWithRank,
  });
  assert.equal(resolvedFromDetail.isExact, true);
  assert.equal(resolvedFromDetail.thailandRank, 318);

  // 4. Zero-credit cross-check against cached Thailand Top 100 leaderboard
  const leaderboard = Array.from({ length: 100 }, (_, i) =>
    parseRawCreatorRow(
      {
        creator_id: i === 13 ? 'c_top14' : `c_lb_${i + 1}`,
        handle: i === 13 ? 'viral_aff_14' : `aff_creator_${i + 1}`,
        nickname: i === 13 ? 'Viral Aff 14' : `Affiliate ${i + 1}`,
        revenue: 10_000_000 - i * 90_000,
        sales_volumn: 20_000 - i * 150,
        creator_type: 'INDEPENDENT',
      },
      i + 1,
      { isKeywordSearch: false, rankScope: 'affiliate' }
    )!
  );

  const searchedTop14 = parseRawCreatorRow(
    {
      creator_id: 'c_top14',
      handle: 'viral_aff_14',
      nickname: 'Viral Aff 14',
      revenue: 8_830_000,
      sales_volumn: 18_050,
      creator_type: 'INDEPENDENT',
    },
    1,
    { isKeywordSearch: true, totalRowsReturned: 1 }
  )!;

  const crossChecked = applyLeaderboardRankCrossCheck(
    [searchedTop14, unverifiedSearchRow],
    leaderboard,
    'affiliate'
  );
  assert.equal(crossChecked[0].thailandRank, 14, 'Creator inside Top 100 must resolve exact rank #14');
  assert.equal(crossChecked[0].thailandRankSource, 'leaderboard');
  assert.equal(crossChecked[1].thailandRank, null, 'Creator with GMV below #100 must not fake #1');
  assert.equal(crossChecked[1].thailandRankSource, 'outside_top100');
  assert.equal(crossChecked[1].thailandRankFloor, 100);

  // 5. UI renders exact #14 or Outside Top 100 + Find Exact Rank button
  const liveOutsideSnap = buildCreatorRankBoardSnapshot({
    creators: [crossChecked[1]],
    dateRange: 'last7Day',
    query: 'xuan_and_billy',
    affiliateOnly: false,
    syncedAt: '2026-12-01T11:35:00.000Z',
    creditsUsed: 0.2,
  });
  const top100Snap = buildCreatorRankBoardSnapshot({
    creators: leaderboard,
    dateRange: 'last7Day',
    query: '',
    affiliateOnly: true,
    syncedAt: '2026-12-01T11:00:00.000Z',
    creditsUsed: 0.2,
  });

  const boardHtml = renderToStaticMarkup(
    React.createElement(ProductRankBoardView, {
      snapshot: null,
      dateRange: 'last7Day',
      isSyncing: false,
      syncError: null,
      limitWarning: null,
      kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
      savedProductIds: new Set<string>(),
      language: 'en',
      nowMs: Date.UTC(2026, 11, 1, 11, 35, 0),
      boardMode: 'creators',
      creatorSnapshot: top100Snap,
      creatorLiveSearchSnapshot: liveOutsideSnap,
      onLocateCreatorRank: () => {},
      t: TRANSLATIONS.en,
      onChangeDateRange: () => {},
      onSync: () => {},
      onOpenConnectPanel: () => {},
      onSelectProduct: () => {},
      onToggleSaveProduct: () => {},
      onSearchLiveCreators: () => {},
      onClearCreatorLiveSearch: () => {},
    })
  );
  assert.ok(boardHtml.includes('Outside TH Affiliate Top 100'));
  assert.ok(boardHtml.includes('Find Exact Rank'));
  assert.ok(boardHtml.includes('100+'));

  const exactModalHtml = renderToStaticMarkup(
    React.createElement(CreatorDetailModal, {
      creator: crossChecked[0],
      detail: null,
      dateRange: 'last7Day',
      isLoading: false,
      error: null,
      kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
      leaderboardCreators: leaderboard,
      onLocateExactRank: () => {},
      onClose: () => {},
      onLoadDetail: () => {},
      onOpenConnectPanel: () => {},
    })
  );
  assert.ok(exactModalHtml.includes('TH #14'), 'Modal must render exact verified TH #14 badge');

  const outsideModalHtml = renderToStaticMarkup(
    React.createElement(CreatorDetailModal, {
      creator: crossChecked[1],
      detail: null,
      dateRange: 'last7Day',
      isLoading: false,
      error: null,
      kalodataStatus: { connected: true, keySource: 'ui', maskedKey: 'kd_***', balance: null },
      leaderboardCreators: leaderboard,
      onLocateExactRank: () => {},
      onClose: () => {},
      onLoadDetail: () => {},
      onOpenConnectPanel: () => {},
    })
  );
  assert.ok(outsideModalHtml.includes('&gt; #100'));
  assert.ok(outsideModalHtml.includes('Find Exact TH Rank'));
});












