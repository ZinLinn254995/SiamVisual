import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clearAllRecentSearches,
  compactRecentSearchEntryForStorage,
  hydrateProductsFromStorage,
  loadRecentSearches,
  mergeRecentSearchLists,
  persistRecentSearches,
  removeRecentSearch,
  upsertRecentSearch,
} from '../src/lib/storage.ts';
import type { ProductItem, RecentSearchEntry } from '../src/types.ts';

function createMemoryLocalStorage(maxBytes = Infinity): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      let totalBytes = value.length;
      for (const [k, v] of store.entries()) {
        if (k !== key) totalBytes += v.length;
      }
      if (totalBytes > maxBytes) {
        throw new Error('QuotaExceededError');
      }
      store.set(key, value);
    },
  };
}

function makeRichProduct(index: number): ProductItem {
  const base: ProductItem = {
    id: `prod_${1000 + index}`,
    thaiTitle: `สินค้าทดสอบคุณภาพสูง รุ่นที่ ${index} สำหรับขายดีบน TikTok Shop`,
    clearTitle: {
      my: `စမ်းသပ်ထုတ်ကုန် ${index}`,
      en: `Test Product ${index}`,
    },
    whatItIs: {
      my: 'နေ့စဉ်သုံး အရည်အသွေးမြင့် ပစ္စည်း',
      en: 'High-demand daily product',
    },
    whySilentWorks: {
      my: 'အသံမလိုဘဲ ပြသရလွယ်ကူသည်',
      en: 'Clear visual demo without voiceover',
    },
    category: 'beauty',
    categoryLabel: { my: 'အလှကုန်', en: 'Beauty' },
    kalodataCategoryId: '601450',
    shopName: `Shop ${index}`,
    priceThb: 299 + index,
    commissionRate: 15,
    commissionThb: 45,
    visualTags: ['Demo', 'Before/After', 'Close-up', 'Texture'],
    imageUrl: `https://p16-oec-va.ibyteimg.com/tos-maliva/${index}-1.jpg`,
    imageUrls: [
      `https://p16-oec-va.ibyteimg.com/tos-maliva/${index}-1.jpg`,
      `https://p16-oec-va.ibyteimg.com/tos-maliva/${index}-2.jpg`,
      `https://p16-oec-va.ibyteimg.com/tos-maliva/${index}-3.jpg`,
      `https://p16-oec-va.ibyteimg.com/tos-maliva/${index}-4.jpg`,
    ],
    kalodataMetrics: {
      salesVolume7d: 500 + index,
      revenueThb7d: 150000 + index * 1000,
      videoRevenueThb7d: 90000,
      liveRevenueThb7d: 30000,
      revenueGrowthRate: 25,
      creatorCount: 18,
      rating: 4.8,
      reviewCount: 220,
      dateRange: 'last7Day',
      fetchedAt: '2026-11-29T10:00:00.000Z',
    },
    deepInsights: {
      description: 'Long seller description '.repeat(60),
      highlights: ['Spec A', 'Spec B', 'Spec C'],
      painPoints: ['Pain A', 'Pain B'],
      usageScenarios: ['Usage A'],
      fetchedDetails: true,
      fetchedSpecs: true,
      fetchedComments: true,
      fetchedAt: '2026-11-29T10:00:00.000Z',
    },
  };
  return hydrateProductsFromStorage([base], { nowMs: Date.parse('2026-11-29T12:00:00.000Z') })[0];
}

function makeSearchEntry(id: string, searchedAt: string, productCount = 10): RecentSearchEntry {
  return {
    id,
    searchedAt,
    query: `query ${id}`,
    cateIds: ['601450'],
    cateLabels: [{ my: 'အလှကုန်', en: 'Beauty' }],
    mode: 'rank',
    products: Array.from({ length: productCount }, (_, i) => makeRichProduct(i)),
    creditsUsed: 0.2,
  };
}

test('compactRecentSearchEntryForStorage strips heavy recomputable V2/deep fields and shrinks payload dramatically', () => {
  const originalGlobalStorage = globalThis.localStorage;
  globalThis.localStorage = createMemoryLocalStorage();
  try {
    const rawEntry = makeSearchEntry('srch_1', '2026-11-29T12:00:00.000Z', 40);
    const compact = compactRecentSearchEntryForStorage(rawEntry, false);

    const rawBytes = JSON.stringify(rawEntry).length;
    const compactBytes = JSON.stringify(compact).length;
    assert.ok(compactBytes < rawBytes * 0.4, `Expected compact (${compactBytes}) < 40% of raw (${rawBytes})`);

    for (const p of compact.products) {
      assert.equal(p.validatedMetrics, undefined);
      assert.equal(p.commercialScoreV2, undefined);
      assert.equal(p.strategyIntelligenceV2, undefined);
      assert.equal(p.deepInsights, undefined);
      assert.ok(p.kalodataMetrics);
    }

    const rehydrated = hydrateProductsFromStorage(compact.products, {
      nowMs: Date.parse('2026-11-29T12:05:00.000Z'),
    });
    assert.equal(rehydrated.length, 40);
    assert.ok(rehydrated[0].validatedMetrics);
    assert.ok(rehydrated[0].commercialScoreV2);
    assert.ok(rehydrated[0].strategyIntelligenceV2);
  } finally {
    globalThis.localStorage = originalGlobalStorage;
  }
});

test('upsertRecentSearch & persistRecentSearches survive tight localStorage quota and reload cleanly', () => {
  const originalGlobalStorage = globalThis.localStorage;
  // Tight 200KB cap — would fail immediately with uncompacted 100-product searches, succeeds cleanly with compaction
  globalThis.localStorage = createMemoryLocalStorage(200_000);
  try {
    const entry1 = makeSearchEntry('srch_old', '2026-11-29T10:00:00.000Z', 100);
    const entry2 = makeSearchEntry('srch_new', '2026-11-29T11:00:00.000Z', 100);

    let list = upsertRecentSearch([], entry1);
    list = upsertRecentSearch(list, entry2);
    assert.equal(list.length, 2);

    const reloaded = loadRecentSearches();
    assert.ok(reloaded.length >= 1);
    assert.equal(reloaded[0].id, 'srch_new');
    assert.equal(reloaded[0].products.length, 100);
  } finally {
    globalThis.localStorage = originalGlobalStorage;
  }
});

test('mergeRecentSearchLists merges multi-source history, deduplicates, sorts newest-first, and respects tombstones', () => {
  const originalGlobalStorage = globalThis.localStorage;
  globalThis.localStorage = createMemoryLocalStorage();
  try {
    const s1 = makeSearchEntry('srch_1', '2026-11-29T09:00:00.000Z', 2);
    const s2 = makeSearchEntry('srch_2', '2026-11-29T10:00:00.000Z', 2);
    const s3 = makeSearchEntry('srch_3', '2026-11-29T11:00:00.000Z', 2);

    const merged = mergeRecentSearchLists([s1], [s3, s2, s1], {
      clearedAt: '2026-11-29T09:30:00.000Z',
      deletedIds: { srch_2: '2026-11-29T10:30:00.000Z' },
    });

    assert.deepEqual(
      merged.map((e) => e.id),
      ['srch_3']
    );

    persistRecentSearches([s3, s2, s1]);
    const afterRemove = removeRecentSearch([s3, s2, s1], 'srch_2');
    assert.deepEqual(
      afterRemove.map((e) => e.id),
      ['srch_3', 'srch_1']
    );

    const afterClear = clearAllRecentSearches();
    assert.equal(afterClear.length, 0);
    assert.equal(loadRecentSearches().length, 0);
  } finally {
    globalThis.localStorage = originalGlobalStorage;
  }
});
