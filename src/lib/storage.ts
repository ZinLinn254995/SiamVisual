import type {
  AiVisualProductionSheet,
  BackupPayload,
  CreatorDetailRecord,
  CreatorRankBoardSnapshot,
  CreatorSearchHistoryEntry,
  DeepVideoIdeaBlueprint,
  KalodataCategoryItem,
  KalodataLimitSettings,
  Language,
  ProductAiAnalysis,
  ProductDeepInsights,
  ProductItem,
  ProductKalodataMetrics,
  ProductObservationSnapshot,
  ProductOnScreenTextsMap,
  ProductStylePromptsMap,
  ProductTikTokSeoPack,
  ProductValidatedMetrics,
  ProductVoiceoverScriptsMap,
  RankBoardCreatorItem,
  RankBoardSnapshot,
  RecentSearchEntry,
  ResultGridCols,
  ResultListZoom,
  ResultViewMode,
  SavedCreatorEntry,
  SavedDeepInsightRecord,
  SavedHistoryEntry,
  SavedOnScreenTextEntry,
  SavedOnScreenTextVersion,
  SavedStylePromptEntry,
  SavedStylePromptVersion,
  SavedVoiceoverScriptEntry,
  SavedVoiceoverScriptVersion,
  SearchDateRange,
  Theme,
  VideoAdPlan,
  VideoIdeaIndex,
} from '../types';
import {
  inferSpecificProductCategory,
  isLegacyDefaultHomeLabel,
  localizeCategories,
} from './categoryTranslations';
import {
  adaptProductItemToValidatedMetrics,
  computeSyntheticCommissionThb,
  refreshProductValidatedMetricsFreshness,
} from './metricFoundation';
import { evaluateProductCommercialV2 } from './scoringEngineV2';
import {
  loadProductSnapshotsFromStorage,
  sanitizeImportedProductSnapshotsMap,
} from './snapshotStore';
import { evaluateProductStrategiesV2 } from './strategyEngineV2';

const HISTORY_KEY = 'siamvisual_history_v1';
const RECENT_SEARCHES_KEY = 'siamvisual_recent_searches_v1';
const DEEP_INSIGHTS_KEY = 'siamvisual_deep_insights_v1';
const AI_EXPLANATIONS_KEY = 'siamvisual_ai_explanations_v1';
const PRODUCT_ANALYSIS_KEY = 'siamvisual_product_analysis_v1';
const IDEA_PLANS_KEY = 'siamvisual_idea_plans_v1';
const STYLE_PROMPTS_KEY = 'siamvisual_style_prompts_v1';
const STUDIO_SESSION_KEY = 'siamvisual_studio_session_v1';
const PROMPT_GEN_UI_KEY = 'siamvisual_prompt_gen_ui_v1';
const VOICEOVER_SCRIPTS_KEY = 'siamvisual_voiceover_scripts_v1';
const VOICEOVER_UI_KEY = 'siamvisual_voiceover_ui_v1';
const ON_SCREEN_TEXTS_KEY = 'siamvisual_on_screen_texts_v1';
const ON_SCREEN_TEXT_UI_KEY = 'siamvisual_on_screen_text_ui_v1';
const THEME_KEY = 'siamvisual_theme_v1';
const LANG_KEY = 'siamvisual_lang_v1';
const KALO_LIMITS_KEY = 'siamvisual_kalo_limits_v1';
const KALO_CATEGORIES_KEY = 'siamvisual_kalo_categories_v1';
const RESULT_VIEW_KEY = 'siamvisual_result_view_v1';
const RESULT_GRID_COLS_KEY = 'siamvisual_result_grid_cols_v1';
const RESULT_LIST_ZOOM_KEY = 'siamvisual_result_list_zoom_v1';
const RANK_BOARD_SNAPSHOT_KEY = 'siamvisual_rank_board_snapshot_v1';
const RANK_BOARD_LATEST_RANGE_KEY = 'siamvisual_rank_board_latest_range_v1';
const CREATOR_RANK_BOARD_SNAPSHOT_KEY = 'siamvisual_creator_rank_board_v1';
const CREATOR_RANK_BOARD_LATEST_RANGE_KEY = 'siamvisual_creator_rank_board_latest_range_v1';
const CREATOR_DETAILS_CACHE_KEY = 'siamvisual_creator_details_v1';
const SAVED_CREATORS_KEY = 'siamvisual_saved_creators_v1';
const CREATOR_SEARCH_HISTORY_KEY = 'siamvisual_creator_search_history_v1';
const DISCOVER_RECENT_SEARCH_ID_KEY = 'siamvisual_discover_recent_id_v1';
const RECENT_SEARCH_TOMBSTONES_KEY = 'siamvisual_recent_search_tombstones_v1';
const PINCH_HINT_SEEN_KEY = 'siamvisual_pinch_hint_seen_v1';

const MAX_RECENT_SEARCHES = 30;
const MAX_CREATOR_SEARCH_HISTORY = 30;
const MAX_SAVED_CREATORS = 120;
const RECENT_SEARCHES_IDB_NAME = 'siamvisual_recent_searches_db_v1';
const RECENT_SEARCHES_IDB_STORE = 'search_history';
const CATEGORIES_IDB_NAME = 'siamvisual_categories_db_v1';
const CATEGORIES_IDB_STORE = 'categories';
const STUDIO_PROMPTS_IDB_NAME = 'siamvisual_studio_prompts_db_v1';
const STUDIO_PROMPTS_IDB_STORE = 'studio_prompts';

export const DEFAULT_OFFICIAL_CATEGORIES: KalodataCategoryItem[] = [
  {
    id: '',
    label: { my: 'အားလုံး', en: 'All' },
    visualGroup: 'beauty',
    source: 'official',
  },
  {
    id: '601450',
    label: { my: 'အလှကုန်နှင့် အသားအရေ', en: 'Beauty & Personal Care' },
    visualGroup: 'beauty',
    source: 'official',
  },
  {
    id: '600001',
    label: { my: 'အိမ်သုံးပစ္စည်း', en: 'Home Supplies' },
    visualGroup: 'home',
    source: 'official',
  },
  {
    id: '600024',
    label: { my: 'မီးဖိုချောင်သုံး', en: 'Kitchenware' },
    visualGroup: 'home',
    source: 'official',
  },
  {
    id: '601739',
    label: { my: 'ဖုန်းနှင့် စမတ်ပစ္စည်း', en: 'Phones & Electronics' },
    visualGroup: 'gadget',
    source: 'official',
  },
  {
    id: '601152',
    label: { my: 'အမျိုးသမီးဖက်ရှင်', en: 'Womenswear & Fashion' },
    visualGroup: 'fashion',
    source: 'official',
  },
  {
    id: '700645',
    label: { my: 'ကျန်းမာရေး', en: 'Health' },
    visualGroup: 'wellness',
    source: 'official',
  },
  {
    id: '602118',
    label: { my: 'အိမ်မွေးတိရစ္ဆာန်သုံး', en: 'Pet Supplies' },
    visualGroup: 'pet',
    source: 'official',
  },
  {
    id: '605196',
    label: { my: 'ကားနှင့် ဆိုင်ကယ်သုံး', en: 'Automotive & Moto' },
    visualGroup: 'gadget',
    source: 'official',
  },
];

const DEFAULT_KALODATA_LIMITS: KalodataLimitSettings = {
  maxSpendCredits: null,
  minBalanceReserve: null,
  trackedSpentCredits: 0,
};

export interface CachedCategoriesRecord {
  items: KalodataCategoryItem[];
  savedAt: number;
}

const VALID_CATEGORY_VISUAL_GROUPS = new Set<KalodataCategoryItem['visualGroup']>([
  'beauty',
  'home',
  'gadget',
  'fashion',
  'wellness',
  'pet',
]);

function isValidCachedCategoryItem(value: unknown): value is KalodataCategoryItem {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  if (typeof obj.id !== 'string') return false;
  if (!obj.label || typeof obj.label !== 'object') return false;
  const label = obj.label as Record<string, unknown>;
  if (typeof label.en !== 'string' || typeof label.my !== 'string') return false;
  if (
    typeof obj.visualGroup !== 'string' ||
    !VALID_CATEGORY_VISUAL_GROUPS.has(obj.visualGroup as KalodataCategoryItem['visualGroup'])
  ) {
    return false;
  }
  return obj.source === 'official' || obj.source === 'kalodata_live';
}

function openCategoriesIdb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(CATEGORIES_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(CATEGORIES_IDB_STORE)) {
          db.createObjectStore(CATEGORIES_IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeCategoriesIdb(record: CachedCategoriesRecord): Promise<void> {
  const db = await openCategoriesIdb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(CATEGORIES_IDB_STORE, 'readwrite');
      tx.objectStore(CATEGORIES_IDB_STORE).put(record, 'live');
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
      tx.onabort = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function loadCachedCategoriesFromIdb(): Promise<CachedCategoriesRecord | null> {
  const db = await openCategoriesIdb();
  if (!db) return null;
  return new Promise<CachedCategoriesRecord | null>((resolve) => {
    try {
      const tx = db.transaction(CATEGORIES_IDB_STORE, 'readonly');
      const req = tx.objectStore(CATEGORIES_IDB_STORE).get('live');
      req.onsuccess = () => {
        const val = req.result as Partial<CachedCategoriesRecord> | undefined;
        db.close();
        if (val && Array.isArray(val.items)) {
          const valid = val.items.filter(isValidCachedCategoryItem);
          if (valid.length > 1) {
            resolve({
              items: localizeCategories(valid),
              savedAt:
                typeof val.savedAt === 'number' && Number.isFinite(val.savedAt)
                  ? val.savedAt
                  : 0,
            });
            return;
          }
        }
        resolve(null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export function loadCachedCategoriesRecord(): CachedCategoriesRecord | null {
  try {
    const raw = localStorage.getItem(KALO_CATEGORIES_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      savedAt?: number;
      items?: unknown[];
    };
    if (parsed && Array.isArray(parsed.items)) {
      const valid = parsed.items.filter(isValidCachedCategoryItem);
      if (valid.length > 1) {
        return {
          items: localizeCategories(valid),
          savedAt:
            typeof parsed.savedAt === 'number' && Number.isFinite(parsed.savedAt)
              ? parsed.savedAt
              : 0,
        };
      }
    }
  } catch {
    // ignore corrupt cache
  }
  return null;
}

export function loadCachedCategories(): KalodataCategoryItem[] {
  return loadCachedCategoriesRecord()?.items ?? DEFAULT_OFFICIAL_CATEGORIES;
}

export function saveCachedCategories(items: KalodataCategoryItem[], savedAt = Date.now()): void {
  const valid = items.filter(isValidCachedCategoryItem);
  if (valid.length <= 1) return;
  const localized = localizeCategories(valid);
  const record: CachedCategoriesRecord = {
    savedAt: Number.isFinite(savedAt) ? savedAt : Date.now(),
    items: localized,
  };
  try {
    localStorage.setItem(KALO_CATEGORIES_KEY, JSON.stringify(record));
  } catch {
    // ignore storage quota errors; IndexedDB mirror still persists synced categories
  }
  void writeCategoriesIdb(record);
}

export function loadKalodataLimits(): KalodataLimitSettings {
  try {
    const raw = localStorage.getItem(KALO_LIMITS_KEY);
    if (!raw) return { ...DEFAULT_KALODATA_LIMITS };
    const parsed = JSON.parse(raw) as Partial<KalodataLimitSettings>;
    if (!parsed || typeof parsed !== 'object') {
      return { ...DEFAULT_KALODATA_LIMITS };
    }
    const maxSpendCredits =
      typeof parsed.maxSpendCredits === 'number' &&
      Number.isFinite(parsed.maxSpendCredits) &&
      parsed.maxSpendCredits > 0
        ? Math.round(parsed.maxSpendCredits * 100) / 100
        : null;
    const minBalanceReserve =
      typeof parsed.minBalanceReserve === 'number' &&
      Number.isFinite(parsed.minBalanceReserve) &&
      parsed.minBalanceReserve >= 0
        ? Math.round(parsed.minBalanceReserve * 100) / 100
        : null;
    const trackedSpentCredits =
      typeof parsed.trackedSpentCredits === 'number' &&
      Number.isFinite(parsed.trackedSpentCredits) &&
      parsed.trackedSpentCredits >= 0
        ? Math.round(parsed.trackedSpentCredits * 100) / 100
        : 0;
    return {
      maxSpendCredits,
      minBalanceReserve,
      trackedSpentCredits,
    };
  } catch {
    return { ...DEFAULT_KALODATA_LIMITS };
  }
}

export function saveKalodataLimits(settings: KalodataLimitSettings): void {
  try {
    localStorage.setItem(KALO_LIMITS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function loadSavedHistory(): SavedHistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidHistoryEntry);
  } catch {
    return [];
  }
}

export function persistSavedHistory(entries: SavedHistoryEntry[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function upsertHistoryEntry(
  current: SavedHistoryEntry[],
  newEntry: SavedHistoryEntry
): SavedHistoryEntry[] {
  const existingForProduct = current.filter((item) => item.product.id === newEntry.product.id);
  const existingIdeaPlans = existingForProduct.reduce<Partial<Record<VideoIdeaIndex, VideoAdPlan>>>(
    (acc, item) => ({ ...acc, ...(item.ideaPlans ?? {}) }),
    {}
  );
  const hasNewIdeaPlans = Boolean(newEntry.ideaPlans && Object.keys(newEntry.ideaPlans).length > 0);

  if (hasNewIdeaPlans) {
    const mergedIdeaPlans: Partial<Record<VideoIdeaIndex, VideoAdPlan>> = {
      ...existingIdeaPlans,
      ...(newEntry.ideaPlans ?? {}),
    };
    const legacyPlan = existingForProduct.find((item) => Boolean(item.plan?.style))?.plan ?? newEntry.plan;
    const primaryExisting = existingForProduct[0];
    const mergedEntry: SavedHistoryEntry = {
      id: primaryExisting?.id || newEntry.id || `prod_${newEntry.product.id}`,
      savedAt: newEntry.savedAt,
      product: newEntry.product,
      ...(legacyPlan ? { plan: legacyPlan } : {}),
      ideaPlans: mergedIdeaPlans,
    };
    const filtered = current.filter((item) => item.product.id !== newEntry.product.id);
    const next = [mergedEntry, ...filtered].slice(0, 120);
    persistSavedHistory(next);
    return next;
  }

  const filtered = current.filter((item) => {
    if (item.product.id !== newEntry.product.id) return true;
    if (newEntry.plan) {
      if (!item.plan) return false;
      return item.plan.style !== newEntry.plan.style;
    }
    return Boolean(item.plan || (item.ideaPlans && Object.keys(item.ideaPlans).length > 0));
  });
  const entryWithMergedPlans: SavedHistoryEntry =
    Object.keys(existingIdeaPlans).length > 0
      ? { ...newEntry, ideaPlans: existingIdeaPlans }
      : newEntry;
  const next = [entryWithMergedPlans, ...filtered].slice(0, 120);
  persistSavedHistory(next);
  return next;
}

export function toggleSavedProduct(
  current: SavedHistoryEntry[],
  product: ProductItem
): { next: SavedHistoryEntry[]; saved: boolean } {
  const alreadySaved = current.some((item) => item.product.id === product.id);
  if (alreadySaved) {
    const next = current.filter((item) => item.product.id !== product.id);
    persistSavedHistory(next);
    return { next, saved: false };
  }
  const bookmarkEntry: SavedHistoryEntry = {
    id: `prod_${product.id}`,
    savedAt: new Date().toISOString(),
    product,
  };
  const next = [bookmarkEntry, ...current].slice(0, 120);
  persistSavedHistory(next);
  return { next, saved: true };
}

export function syncProductInSavedHistory(
  current: SavedHistoryEntry[],
  updatedProduct: ProductItem
): SavedHistoryEntry[] {
  if (!current.some((item) => item.product.id === updatedProduct.id)) {
    return current;
  }
  const next = current.map((item) =>
    item.product.id === updatedProduct.id ? { ...item, product: updatedProduct } : item
  );
  persistSavedHistory(next);
  return next;
}

export function removeHistoryEntry(
  current: SavedHistoryEntry[],
  entryId: string
): SavedHistoryEntry[] {
  const next = current.filter((item) => item.id !== entryId);
  persistSavedHistory(next);
  return next;
}

export interface RecentSearchTombstones {
  clearedAt: string | null;
  deletedIds: Record<string, string>;
}

export function isValidRecentSearchEntry(value: unknown): value is RecentSearchEntry {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    typeof obj.searchedAt === 'string' &&
    typeof obj.query === 'string' &&
    Array.isArray(obj.cateIds) &&
    Array.isArray(obj.products)
  );
}

/**
 * Strips heavy, deterministically recomputable V2 derived fields (validatedMetrics,
 * commercialScoreV2, strategyIntelligenceV2, aiAnalysis, deepInsights) from products
 * so a 100-product search entry shrinks from ~2-4MB down to ~50-80KB and never triggers
 * mobile browser localStorage QuotaExceededError.
 * On load, hydrateProductsFromStorage() recomputes all V2 fields & re-attaches saved caches.
 */
export function compactProductForStorage(p: ProductItem, ultraCompact = false): ProductItem {
  return {
    id: p.id,
    thaiTitle: p.thaiTitle,
    clearTitle: p.clearTitle,
    whatItIs: ultraCompact ? { my: '', en: '' } : p.whatItIs,
    whySilentWorks: ultraCompact ? { my: '', en: '' } : p.whySilentWorks,
    category: p.category,
    categoryLabel: p.categoryLabel,
    ...(p.kalodataCategoryId ? { kalodataCategoryId: p.kalodataCategoryId } : {}),
    shopName: p.shopName,
    priceThb: p.priceThb,
    commissionRate: p.commissionRate,
    commissionThb: p.commissionThb,
    visualTags: ultraCompact ? p.visualTags.slice(0, 2) : p.visualTags,
    ...(p.imageUrl ? { imageUrl: p.imageUrl } : {}),
    ...(!ultraCompact && p.imageUrls && p.imageUrls.length > 0
      ? { imageUrls: p.imageUrls.slice(0, 3) }
      : {}),
    ...(p.productUrl ? { productUrl: p.productUrl } : {}),
    ...(p.kalodataMetrics ? { kalodataMetrics: p.kalodataMetrics } : {}),
    ...(p.aiEnriched ? { aiEnriched: true } : {}),
  };
}

export function compactRecentSearchEntryForStorage(
  entry: RecentSearchEntry,
  ultraCompact = false
): RecentSearchEntry {
  return {
    ...entry,
    products: entry.products.map((p) => compactProductForStorage(p, ultraCompact)),
  };
}

function openRecentSearchesIdb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(RECENT_SEARCHES_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(RECENT_SEARCHES_IDB_STORE)) {
          db.createObjectStore(RECENT_SEARCHES_IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeRecentSearchesIdbValue(key: string, value: unknown): Promise<void> {
  const db = await openRecentSearchesIdb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(RECENT_SEARCHES_IDB_STORE, 'readwrite');
      tx.objectStore(RECENT_SEARCHES_IDB_STORE).put(value, key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

async function readRecentSearchesIdbValue<T>(key: string): Promise<T | null> {
  const db = await openRecentSearchesIdb();
  if (!db) return null;
  return new Promise<T | null>((resolve) => {
    try {
      const tx = db.transaction(RECENT_SEARCHES_IDB_STORE, 'readonly');
      const req = tx.objectStore(RECENT_SEARCHES_IDB_STORE).get(key);
      req.onsuccess = () => {
        const val = req.result as T | undefined;
        db.close();
        resolve(val ?? null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export function loadRecentSearchTombstones(): RecentSearchTombstones {
  try {
    const raw = localStorage.getItem(RECENT_SEARCH_TOMBSTONES_KEY);
    if (!raw) return { clearedAt: null, deletedIds: {} };
    const parsed = JSON.parse(raw) as Partial<RecentSearchTombstones>;
    return {
      clearedAt: typeof parsed?.clearedAt === 'string' ? parsed.clearedAt : null,
      deletedIds:
        parsed?.deletedIds && typeof parsed.deletedIds === 'object' && !Array.isArray(parsed.deletedIds)
          ? (parsed.deletedIds as Record<string, string>)
          : {},
    };
  } catch {
    return { clearedAt: null, deletedIds: {} };
  }
}

function persistRecentSearchTombstones(tombstones: RecentSearchTombstones): void {
  try {
    localStorage.setItem(RECENT_SEARCH_TOMBSTONES_KEY, JSON.stringify(tombstones));
  } catch {
    // ignore
  }
  void writeRecentSearchesIdbValue('tombstones', tombstones);
}

export function isRecentSearchTombstoned(
  entry: RecentSearchEntry,
  tombstones?: RecentSearchTombstones
): boolean {
  if (!tombstones) return false;
  if (tombstones.deletedIds[entry.id]) return true;
  if (tombstones.clearedAt) {
    const clearedMs = Date.parse(tombstones.clearedAt);
    const searchedMs = Date.parse(entry.searchedAt);
    if (Number.isFinite(clearedMs) && Number.isFinite(searchedMs) && searchedMs <= clearedMs) {
      return true;
    }
  }
  return false;
}

export function mergeRecentSearchLists(
  primary: RecentSearchEntry[],
  secondary: RecentSearchEntry[],
  tombstones?: RecentSearchTombstones
): RecentSearchEntry[] {
  const map = new Map<string, RecentSearchEntry>();
  for (const item of primary) {
    if (!isValidRecentSearchEntry(item)) continue;
    if (isRecentSearchTombstoned(item, tombstones)) continue;
    map.set(item.id, compactRecentSearchEntryForStorage(item, false));
  }
  for (const item of secondary) {
    if (!isValidRecentSearchEntry(item)) continue;
    if (isRecentSearchTombstoned(item, tombstones)) continue;
    if (!map.has(item.id)) {
      map.set(item.id, compactRecentSearchEntryForStorage(item, false));
    }
  }
  return Array.from(map.values())
    .sort((a, b) => Date.parse(b.searchedAt) - Date.parse(a.searchedAt))
    .slice(0, MAX_RECENT_SEARCHES);
}

export function loadRecentSearches(): RecentSearchEntry[] {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidRecentSearchEntry).slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

export async function loadRecentSearchesFromIdb(): Promise<{
  entries: RecentSearchEntry[];
  discoverRecentId: string | null;
  tombstones: RecentSearchTombstones;
}> {
  const [rawEntries, rawDiscoverId, rawTombstones] = await Promise.all([
    readRecentSearchesIdbValue<unknown>('entries'),
    readRecentSearchesIdbValue<unknown>('discoverRecentId'),
    readRecentSearchesIdbValue<Partial<RecentSearchTombstones>>('tombstones'),
  ]);
  const entries = Array.isArray(rawEntries)
    ? rawEntries.filter(isValidRecentSearchEntry).slice(0, MAX_RECENT_SEARCHES)
    : [];
  const discoverRecentId =
    typeof rawDiscoverId === 'string' && rawDiscoverId.trim().length > 0
      ? rawDiscoverId.trim()
      : null;
  const tombstones: RecentSearchTombstones = {
    clearedAt: typeof rawTombstones?.clearedAt === 'string' ? rawTombstones.clearedAt : null,
    deletedIds:
      rawTombstones?.deletedIds &&
      typeof rawTombstones.deletedIds === 'object' &&
      !Array.isArray(rawTombstones.deletedIds)
        ? (rawTombstones.deletedIds as Record<string, string>)
        : {},
  };
  return { entries, discoverRecentId, tombstones };
}

export function persistRecentSearches(entries: RecentSearchEntry[]): void {
  const compacted = entries
    .slice(0, MAX_RECENT_SEARCHES)
    .map((entry) => compactRecentSearchEntryForStorage(entry, false));

  // Always mirror full compacted history asynchronously to high-quota IndexedDB
  void writeRecentSearchesIdbValue('entries', compacted);

  if (compacted.length === 0) {
    try {
      localStorage.removeItem(RECENT_SEARCHES_KEY);
    } catch {
      // Ignore storage errors
    }
    return;
  }

  // Quota-safe localStorage persistence: try compacted first, then prune oldest, then ultra-compact latest
  for (let count = compacted.length; count >= 1; count -= 1) {
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(compacted.slice(0, count)));
      return;
    } catch {
      // Retry with fewer entries
    }
  }

  // Final fallback for tightly constrained localStorage: ultra-compact the newest entries
  const ultra = entries
    .slice(0, Math.min(entries.length, 5))
    .map((entry) => compactRecentSearchEntryForStorage(entry, true));
  for (let count = ultra.length; count >= 1; count -= 1) {
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(ultra.slice(0, count)));
      return;
    } catch {
      // Retry with fewer entries
    }
  }
}

export function upsertRecentSearch(
  current: RecentSearchEntry[],
  nextEntry: RecentSearchEntry
): RecentSearchEntry[] {
  const compactEntry = compactRecentSearchEntryForStorage(nextEntry, false);
  const filtered = current.filter((item) => item.id !== compactEntry.id);
  const next = [compactEntry, ...filtered].slice(0, MAX_RECENT_SEARCHES);
  persistRecentSearches(next);
  return next;
}

export function removeRecentSearch(
  current: RecentSearchEntry[],
  searchId: string
): RecentSearchEntry[] {
  const tombstones = loadRecentSearchTombstones();
  tombstones.deletedIds[searchId] = new Date().toISOString();
  persistRecentSearchTombstones(tombstones);
  const next = current.filter((item) => item.id !== searchId);
  persistRecentSearches(next);
  return next;
}

export function clearAllRecentSearches(): RecentSearchEntry[] {
  persistRecentSearchTombstones({
    clearedAt: new Date().toISOString(),
    deletedIds: {},
  });
  persistRecentSearches([]);
  saveDiscoverRecentSearchId(null);
  return [];
}

export function loadDiscoverRecentSearchId(): string | null {
  try {
    const raw = localStorage.getItem(DISCOVER_RECENT_SEARCH_ID_KEY);
    if (!raw || typeof raw !== 'string') return null;
    const trimmed = raw.trim();
    return trimmed.length > 0 ? trimmed : null;
  } catch {
    return null;
  }
}

export function saveDiscoverRecentSearchId(searchId: string | null): void {
  void writeRecentSearchesIdbValue('discoverRecentId', searchId);
  try {
    if (!searchId) {
      localStorage.removeItem(DISCOVER_RECENT_SEARCH_ID_KEY);
      return;
    }
    localStorage.setItem(DISCOVER_RECENT_SEARCH_ID_KEY, searchId);
  } catch {
    // ignore storage errors
  }
}

export function resolveDiscoverRecentEntry(
  entries: RecentSearchEntry[],
  preferredId: string | null
): RecentSearchEntry | null {
  if (entries.length === 0) return null;
  if (preferredId) {
    const matched = entries.find((entry) => entry.id === preferredId);
    if (matched) return matched;
  }
  return entries[0] ?? null;
}

// Permanent Browser Storage for Kalodata Deep Data (keyed by product.id)
export function loadDeepInsightsCache(): Record<string, SavedDeepInsightRecord> {
  try {
    const raw = localStorage.getItem(DEEP_INSIGHTS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, SavedDeepInsightRecord>;
  } catch {
    return {};
  }
}

export function persistDeepInsightsCache(
  cache: Record<string, SavedDeepInsightRecord>
): void {
  try {
    localStorage.setItem(DEEP_INSIGHTS_KEY, JSON.stringify(cache));
  } catch {
    // Prune oldest records if storage quota is tight
    const sorted = Object.entries(cache)
      .sort((a, b) => new Date(b[1].savedAt).getTime() - new Date(a[1].savedAt).getTime())
      .slice(0, 60);
    try {
      localStorage.setItem(DEEP_INSIGHTS_KEY, JSON.stringify(Object.fromEntries(sorted)));
    } catch {
      // Ignore gracefully
    }
  }
}

function parseTimestampMs(iso?: string | null): number | null {
  if (!iso) return null;
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : null;
}

const COHERENT_SNAPSHOT_MERGE_WINDOW_MS = 6 * 3_600_000;

function isMetricAbsentForComplementaryMerge(
  metric: ProductValidatedMetrics['revenueGrowthRate'] | undefined
): boolean {
  if (!metric) return true;
  if (metric.state === 'MISSING') return true;
  if (
    metric.state === 'UNAVAILABLE' &&
    (metric.rawInput === null || metric.rawInput === undefined || metric.rawInput === '')
  ) {
    return true;
  }
  return false;
}

function canComplementAcrossSnapshots(
  aFetchedAt: string | null | undefined,
  bFetchedAt: string | null | undefined,
  aDateRange: string | null | undefined,
  bDateRange: string | null | undefined
): boolean {
  const aMs = parseTimestampMs(aFetchedAt);
  const bMs = parseTimestampMs(bFetchedAt);
  if (aMs === null || bMs === null) return false;
  if (Math.abs(aMs - bMs) > COHERENT_SNAPSHOT_MERGE_WINDOW_MS) return false;
  const normA = (aDateRange || 'last7Day').trim();
  const normB = (bDateRange || 'last7Day').trim();
  return normA === normB;
}

type NumericKalodataMetricKey =
  | 'salesVolume7d'
  | 'revenueThb7d'
  | 'videoRevenueThb7d'
  | 'liveRevenueThb7d'
  | 'shoppingMallRevenueThb7d'
  | 'revenueGrowthRate'
  | 'creatorCount'
  | 'rating'
  | 'reviewCount';

function pickKalodataFieldWithTimestamp(
  fieldKey: NumericKalodataMetricKey,
  newer: ProductKalodataMetrics,
  older: ProductKalodataMetrics
): { value: number | null; fetchedAt: string | null } {
  const newerVal = newer[fieldKey];
  if (newerVal !== undefined && newerVal !== null) {
    const ts =
      newer.metricTimestamps?.[fieldKey] !== undefined
        ? newer.metricTimestamps[fieldKey] ?? null
        : newer.fetchedAt ?? null;
    return { value: newerVal, fetchedAt: ts };
  }
  const olderVal = older[fieldKey];
  if (olderVal !== undefined && olderVal !== null) {
    const ts =
      older.metricTimestamps?.[fieldKey] !== undefined
        ? older.metricTimestamps[fieldKey] ?? null
        : older.fetchedAt ?? null;
    return { value: olderVal, fetchedAt: ts };
  }
  return { value: null, fetchedAt: null };
}

function buildMergedKalodataObject(
  newer: ProductKalodataMetrics,
  older: ProductKalodataMetrics
): ProductKalodataMetrics {
  const salesVolume7d = pickKalodataFieldWithTimestamp('salesVolume7d', newer, older);
  const revenueThb7d = pickKalodataFieldWithTimestamp('revenueThb7d', newer, older);
  const videoRevenueThb7d = pickKalodataFieldWithTimestamp('videoRevenueThb7d', newer, older);
  const liveRevenueThb7d = pickKalodataFieldWithTimestamp('liveRevenueThb7d', newer, older);
  const shoppingMallRevenueThb7d = pickKalodataFieldWithTimestamp(
    'shoppingMallRevenueThb7d',
    newer,
    older
  );
  const revenueGrowthRate = pickKalodataFieldWithTimestamp('revenueGrowthRate', newer, older);
  const creatorCount = pickKalodataFieldWithTimestamp('creatorCount', newer, older);
  const rating = pickKalodataFieldWithTimestamp('rating', newer, older);
  const reviewCount = pickKalodataFieldWithTimestamp('reviewCount', newer, older);

  const metricTimestamps: Partial<Record<string, string | null>> = {
    ...(salesVolume7d.value !== null ? { salesVolume7d: salesVolume7d.fetchedAt } : {}),
    ...(revenueThb7d.value !== null ? { revenueThb7d: revenueThb7d.fetchedAt } : {}),
    ...(videoRevenueThb7d.value !== null ? { videoRevenueThb7d: videoRevenueThb7d.fetchedAt } : {}),
    ...(liveRevenueThb7d.value !== null ? { liveRevenueThb7d: liveRevenueThb7d.fetchedAt } : {}),
    ...(shoppingMallRevenueThb7d.value !== null
      ? { shoppingMallRevenueThb7d: shoppingMallRevenueThb7d.fetchedAt }
      : {}),
    ...(revenueGrowthRate.value !== null ? { revenueGrowthRate: revenueGrowthRate.fetchedAt } : {}),
    ...(creatorCount.value !== null ? { creatorCount: creatorCount.fetchedAt } : {}),
    ...(rating.value !== null ? { rating: rating.fetchedAt } : {}),
    ...(reviewCount.value !== null ? { reviewCount: reviewCount.fetchedAt } : {}),
  };

  const revenueTrendThb =
    Array.isArray(newer.revenueTrendThb) && newer.revenueTrendThb.length > 0
      ? newer.revenueTrendThb
      : Array.isArray(older.revenueTrendThb) && older.revenueTrendThb.length > 0
        ? older.revenueTrendThb
        : undefined;
  const videoCount =
    typeof newer.videoCount === 'number'
      ? newer.videoCount
      : typeof older.videoCount === 'number'
        ? older.videoCount
        : undefined;
  const liveCount =
    typeof newer.liveCount === 'number'
      ? newer.liveCount
      : typeof older.liveCount === 'number'
        ? older.liveCount
        : undefined;
  const launchDate = newer.launchDate || older.launchDate || undefined;
  const deliveryType = newer.deliveryType || older.deliveryType || undefined;

  return {
    salesVolume7d: salesVolume7d.value,
    revenueThb7d: revenueThb7d.value,
    videoRevenueThb7d: videoRevenueThb7d.value,
    liveRevenueThb7d: liveRevenueThb7d.value,
    shoppingMallRevenueThb7d: shoppingMallRevenueThb7d.value,
    revenueGrowthRate: revenueGrowthRate.value,
    creatorCount: creatorCount.value,
    rating: rating.value,
    reviewCount: reviewCount.value,
    ...(revenueTrendThb ? { revenueTrendThb } : {}),
    ...(videoCount !== undefined ? { videoCount } : {}),
    ...(liveCount !== undefined ? { liveCount } : {}),
    ...(launchDate ? { launchDate } : {}),
    ...(deliveryType ? { deliveryType } : {}),
    dateRange: newer.dateRange || older.dateRange || 'last7Day',
    fetchedAt: newer.fetchedAt || older.fetchedAt,
    ...(Object.keys(metricTimestamps).length > 0 ? { metricTimestamps } : {}),
  };
}

export function mergeKalodataMetrics(
  primary?: ProductKalodataMetrics,
  fallback?: ProductKalodataMetrics
): ProductKalodataMetrics | undefined {
  if (!primary && !fallback) return undefined;
  if (!primary) return fallback;
  if (!fallback) return primary;

  // Prefer a coherent snapshot when timestamps differ beyond the 6h coherent window or across periods
  const primaryMs = parseTimestampMs(primary.fetchedAt);
  const fallbackMs = parseTimestampMs(fallback.fetchedAt);
  if (primaryMs !== null && fallbackMs !== null && primaryMs !== fallbackMs) {
    const newer = primaryMs >= fallbackMs ? primary : fallback;
    const older = primaryMs >= fallbackMs ? fallback : primary;
    if (
      !canComplementAcrossSnapshots(
        newer.fetchedAt,
        older.fetchedAt,
        newer.dateRange,
        older.dateRange
      )
    ) {
      return newer;
    }
    return buildMergedKalodataObject(newer, older);
  }
  if (primaryMs !== null && fallbackMs === null) {
    return primary;
  }
  if (fallbackMs !== null && primaryMs === null) {
    return fallback;
  }

  return buildMergedKalodataObject(primary, fallback);
}

export function mergeValidatedMetricsSnapshots(
  primary?: ProductValidatedMetrics,
  fallback?: ProductValidatedMetrics
): ProductValidatedMetrics | undefined {
  if (!primary && !fallback) return undefined;
  if (!primary) return fallback;
  if (!fallback) return primary;

  const primaryMs = parseTimestampMs(primary.fetchedAt);
  const fallbackMs = parseTimestampMs(fallback.fetchedAt);
  let newer = primary;
  let older = fallback;
  if (primaryMs !== null && fallbackMs !== null) {
    if (fallbackMs > primaryMs) {
      newer = fallback;
      older = primary;
    }
  } else if (fallbackMs !== null && primaryMs === null) {
    return fallback;
  } else if (primaryMs !== null && fallbackMs === null) {
    return primary;
  }

  // Only fill endpoint-exclusive absent fields (e.g. /rank growth + /detail creator/review)
  // when both snapshots share the same dateRange and are within the 6h coherent window.
  // Each complemented ValidatedMetric retains its OWN fetchedAt, dateRange, and sourceEndpoint.
  if (
    !canComplementAcrossSnapshots(
      newer.fetchedAt,
      older.fetchedAt,
      newer.dateRange,
      older.dateRange
    )
  ) {
    return newer;
  }

  const pickComplementary = <T extends ProductValidatedMetrics['revenueGrowthRate']>(
    a: T,
    b: T
  ): T => (isMetricAbsentForComplementaryMerge(a) && !isMetricAbsentForComplementaryMerge(b) ? b : a);

  const priceThb = pickComplementary(newer.priceThb, older.priceThb);
  const commissionRate = pickComplementary(newer.commissionRate, older.commissionRate);
  const commissionThb =
    priceThb !== newer.priceThb || commissionRate !== newer.commissionRate
      ? computeSyntheticCommissionThb(priceThb, commissionRate)
      : newer.commissionThb;

  const mergedShoppingMall =
    newer.shoppingMallRevenueThb7d &&
    !isMetricAbsentForComplementaryMerge(newer.shoppingMallRevenueThb7d)
      ? newer.shoppingMallRevenueThb7d
      : older.shoppingMallRevenueThb7d ?? newer.shoppingMallRevenueThb7d;

  const merged: ProductValidatedMetrics = {
    ...newer,
    priceThb,
    commissionRate,
    commissionThb,
    salesVolume7d: pickComplementary(newer.salesVolume7d, older.salesVolume7d),
    revenueThb7d: pickComplementary(newer.revenueThb7d, older.revenueThb7d),
    videoRevenueThb7d: pickComplementary(newer.videoRevenueThb7d, older.videoRevenueThb7d),
    liveRevenueThb7d: pickComplementary(newer.liveRevenueThb7d, older.liveRevenueThb7d),
    revenueGrowthRate: pickComplementary(newer.revenueGrowthRate, older.revenueGrowthRate),
    creatorCount: pickComplementary(newer.creatorCount, older.creatorCount),
    reviewCount: pickComplementary(newer.reviewCount, older.reviewCount),
    rating: pickComplementary(newer.rating, older.rating),
    ...(mergedShoppingMall ? { shoppingMallRevenueThb7d: mergedShoppingMall } : {}),
  };

  const unresolvedSet = new Set<string>();
  const fields: Array<[string, ProductValidatedMetrics['revenueGrowthRate'] | undefined]> = [
    ['priceThb', merged.priceThb],
    ['commissionRate', merged.commissionRate],
    ['commissionThb', merged.commissionThb],
    ['salesVolume7d', merged.salesVolume7d],
    ['revenueThb7d', merged.revenueThb7d],
    ['videoRevenueThb7d', merged.videoRevenueThb7d],
    ['liveRevenueThb7d', merged.liveRevenueThb7d],
    ['shoppingMallRevenueThb7d', merged.shoppingMallRevenueThb7d],
    ['revenueGrowthRate', merged.revenueGrowthRate],
    ['creatorCount', merged.creatorCount],
    ['rating', merged.rating],
    ['reviewCount', merged.reviewCount],
  ];
  for (const [name, m] of fields) {
    if (!m) continue;
    if (
      m.unit === 'UNVERIFIED' ||
      m.state === 'UNAVAILABLE' ||
      Boolean(m.note && /UNVERIFIED_COMPARISON_PERIOD/i.test(m.note))
    ) {
      unresolvedSet.add(name);
    }
  }
  merged.unresolvedFields = Array.from(unresolvedSet);

  return merged;
}

export function saveDeepInsightForProduct(
  productId: string,
  incoming: {
    deepInsights: ProductDeepInsights;
    kalodataMetrics?: ProductKalodataMetrics;
    validatedMetrics?: ProductValidatedMetrics;
    shopName?: string;
    imageUrl?: string;
    imageUrls?: string[];
  }
): SavedDeepInsightRecord {
  const cache = loadDeepInsightsCache();
  const prev = cache[productId];
  const mergedImageUrls = mergeProductImageUrlLists(
    incoming.imageUrl ?? prev?.imageUrl,
    incoming.imageUrls,
    prev?.imageUrls,
    prev?.imageUrl ? [prev.imageUrl] : undefined
  );
  const mergedDeep: ProductDeepInsights = {
    description: incoming.deepInsights.description ?? prev?.deepInsights.description,
    highlights: incoming.deepInsights.highlights ?? prev?.deepInsights.highlights,
    painPoints: incoming.deepInsights.painPoints ?? prev?.deepInsights.painPoints,
    usageScenarios: incoming.deepInsights.usageScenarios ?? prev?.deepInsights.usageScenarios,
    fetchedDetails: Boolean(
      incoming.deepInsights.fetchedDetails ||
        prev?.deepInsights.fetchedDetails ||
        incoming.deepInsights.description ||
        prev?.deepInsights.description
    ),
    fetchedSpecs: Boolean(
      incoming.deepInsights.fetchedSpecs ||
        prev?.deepInsights.fetchedSpecs ||
        (incoming.deepInsights.highlights && incoming.deepInsights.highlights.length > 0) ||
        (prev?.deepInsights.highlights && prev.deepInsights.highlights.length > 0)
    ),
    fetchedComments: Boolean(
      incoming.deepInsights.fetchedComments ||
        prev?.deepInsights.fetchedComments ||
        (incoming.deepInsights.painPoints && incoming.deepInsights.painPoints.length > 0) ||
        (incoming.deepInsights.usageScenarios && incoming.deepInsights.usageScenarios.length > 0) ||
        (prev?.deepInsights.painPoints && prev.deepInsights.painPoints.length > 0) ||
        (prev?.deepInsights.usageScenarios && prev.deepInsights.usageScenarios.length > 0)
    ),
    fetchedAt: incoming.deepInsights.fetchedAt || new Date().toISOString(),
  };
  const record: SavedDeepInsightRecord = {
    deepInsights: mergedDeep,
    kalodataMetrics: mergeKalodataMetrics(incoming.kalodataMetrics, prev?.kalodataMetrics),
    validatedMetrics: mergeValidatedMetricsSnapshots(
      incoming.validatedMetrics,
      prev?.validatedMetrics
    ),
    shopName: incoming.shopName || prev?.shopName,
    imageUrl: incoming.imageUrl || prev?.imageUrl || mergedImageUrls[0],
    ...(mergedImageUrls.length > 0 ? { imageUrls: mergedImageUrls } : {}),
    savedAt: new Date().toISOString(),
  };
  cache[productId] = record;
  persistDeepInsightsCache(cache);
  return record;
}

export function mergeProductImageUrlLists(
  primary?: string,
  ...lists: Array<string[] | undefined>
): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  const add = (candidate?: string) => {
    if (typeof candidate !== 'string') return;
    const trimmed = candidate.trim();
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    out.push(trimmed);
  };
  add(primary);
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      add(item);
    }
  }
  return out.slice(0, 24);
}

// Permanent Browser Storage for AI Product Deep Analyses (keyed by product.id)
export function loadProductAnalysisCache(): Record<string, ProductAiAnalysis> {
  try {
    const raw = localStorage.getItem(PRODUCT_ANALYSIS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, ProductAiAnalysis>;
  } catch {
    return {};
  }
}

export function persistProductAnalysisCache(
  cache: Record<string, ProductAiAnalysis>
): void {
  void writeStudioPromptsIdb('product_analysis', cache);
  try {
    localStorage.setItem(PRODUCT_ANALYSIS_KEY, JSON.stringify(cache));
  } catch {
    const sorted = Object.entries(cache)
      .sort((a, b) => new Date(b[1].analyzedAt).getTime() - new Date(a[1].analyzedAt).getTime())
      .slice(0, 60);
    try {
      localStorage.setItem(PRODUCT_ANALYSIS_KEY, JSON.stringify(Object.fromEntries(sorted)));
    } catch {
      // Ignore gracefully — IndexedDB mirror still holds the full cache
    }
  }
}

export function saveProductAnalysisForProduct(
  productId: string,
  analysis: ProductAiAnalysis
): void {
  const cache = loadProductAnalysisCache();
  cache[productId] = analysis;
  persistProductAnalysisCache(cache);
}

// Permanent Browser Storage for Per-Idea Video Plans (keyed by product.id -> 0 | 1 | 2)
export function loadIdeaPlansCache(): Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>> {
  try {
    const raw = localStorage.getItem(IDEA_PLANS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>;
  } catch {
    return {};
  }
}

export function persistIdeaPlansCache(
  cache: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>
): void {
  void writeStudioPromptsIdb('idea_plans', cache);
  try {
    localStorage.setItem(IDEA_PLANS_KEY, JSON.stringify(cache));
  } catch {
    const sorted = Object.entries(cache).slice(-60);
    try {
      localStorage.setItem(IDEA_PLANS_KEY, JSON.stringify(Object.fromEntries(sorted)));
    } catch {
      // Ignore gracefully — IndexedDB mirror still holds the full cache
    }
  }
}

export function getIdeaPlansForProduct(
  productId: string
): Partial<Record<VideoIdeaIndex, VideoAdPlan>> {
  const cache = loadIdeaPlansCache();
  return cache[productId] ?? {};
}

export function saveIdeaPlanForProduct(
  productId: string,
  ideaIndex: VideoIdeaIndex,
  plan: VideoAdPlan
): Partial<Record<VideoIdeaIndex, VideoAdPlan>> {
  const cache = loadIdeaPlansCache();
  const nextForProduct: Partial<Record<VideoIdeaIndex, VideoAdPlan>> = {
    ...(cache[productId] ?? {}),
    [ideaIndex]: plan,
  };
  cache[productId] = nextForProduct;
  persistIdeaPlansCache(cache);
  return nextForProduct;
}

// Permanent Browser Storage for Manual AI Explanations (keyed by product.id)
interface SavedAiExplanationRecord {
  clearTitle: ProductItem['clearTitle'];
  whatItIs: ProductItem['whatItIs'];
  whySilentWorks: ProductItem['whySilentWorks'];
  category: ProductItem['category'];
  categoryLabel: ProductItem['categoryLabel'];
  visualTags: string[];
  scoreBreakdown?: ProductItem['scoreBreakdown'];
  savedAt: string;
}

export function loadAiExplanationsCache(): Record<string, SavedAiExplanationRecord> {
  try {
    const raw = localStorage.getItem(AI_EXPLANATIONS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, SavedAiExplanationRecord>;
  } catch {
    return {};
  }
}

export function saveAiExplanationsForProducts(products: ProductItem[]): void {
  const cache = loadAiExplanationsCache();
  let changed = false;
  for (const p of products) {
    if (!p.aiEnriched) continue;
    cache[p.id] = {
      clearTitle: p.clearTitle,
      whatItIs: p.whatItIs,
      whySilentWorks: p.whySilentWorks,
      category: p.category,
      categoryLabel: p.categoryLabel,
      visualTags: p.visualTags,
      scoreBreakdown: p.scoreBreakdown,
      savedAt: new Date().toISOString(),
    };
    changed = true;
  }
  if (!changed) return;
  try {
    localStorage.setItem(AI_EXPLANATIONS_KEY, JSON.stringify(cache));
  } catch {
    const trimmed = Object.entries(cache)
      .sort((a, b) => new Date(b[1].savedAt).getTime() - new Date(a[1].savedAt).getTime())
      .slice(0, 120);
    try {
      localStorage.setItem(AI_EXPLANATIONS_KEY, JSON.stringify(Object.fromEntries(trimmed)));
    } catch {
      // Ignore gracefully
    }
  }
}

export function hydrateProductFromStorage(
  product: ProductItem,
  options?: { nowMs?: number }
): ProductItem {
  const deepCache = loadDeepInsightsCache();
  const aiCache = loadAiExplanationsCache();
  const analysisCache = loadProductAnalysisCache();
  const nowMs = options?.nowMs;
  const scoringOpts = nowMs !== undefined ? { nowMs } : undefined;
  const strategyOpts =
    nowMs !== undefined ? { scoringConfig: { nowMs } } : undefined;

  let hydrated = product;

  const savedDeep = deepCache[product.id];
  if (savedDeep) {
    const mergedDeep: ProductDeepInsights = {
      description: product.deepInsights?.description ?? savedDeep.deepInsights.description,
      highlights: product.deepInsights?.highlights ?? savedDeep.deepInsights.highlights,
      painPoints: product.deepInsights?.painPoints ?? savedDeep.deepInsights.painPoints,
      usageScenarios: product.deepInsights?.usageScenarios ?? savedDeep.deepInsights.usageScenarios,
      fetchedDetails: Boolean(
        product.deepInsights?.fetchedDetails ||
          savedDeep.deepInsights.fetchedDetails ||
          product.deepInsights?.description ||
          savedDeep.deepInsights.description
      ),
      fetchedSpecs: Boolean(
        product.deepInsights?.fetchedSpecs ||
          savedDeep.deepInsights.fetchedSpecs ||
          (product.deepInsights?.highlights && product.deepInsights.highlights.length > 0) ||
          (savedDeep.deepInsights.highlights && savedDeep.deepInsights.highlights.length > 0)
      ),
      fetchedComments: Boolean(
        product.deepInsights?.fetchedComments ||
          savedDeep.deepInsights.fetchedComments ||
          (product.deepInsights?.painPoints && product.deepInsights.painPoints.length > 0) ||
          (product.deepInsights?.usageScenarios && product.deepInsights.usageScenarios.length > 0) ||
          (savedDeep.deepInsights.painPoints && savedDeep.deepInsights.painPoints.length > 0) ||
          (savedDeep.deepInsights.usageScenarios && savedDeep.deepInsights.usageScenarios.length > 0)
      ),
      fetchedAt: product.deepInsights?.fetchedAt || savedDeep.deepInsights.fetchedAt,
    };
    const selectedValidated = mergeValidatedMetricsSnapshots(
      hydrated.validatedMetrics,
      savedDeep.validatedMetrics
    );
    const nextValidated =
      selectedValidated && nowMs !== undefined
        ? refreshProductValidatedMetricsFreshness(selectedValidated, { nowMs })
        : selectedValidated;
    const nextCommercialV2 = nextValidated
      ? evaluateProductCommercialV2(nextValidated, scoringOpts)
      : hydrated.commercialScoreV2;
    const hydratedImageUrls = mergeProductImageUrlLists(
      savedDeep.imageUrl || hydrated.imageUrl,
      savedDeep.imageUrls,
      hydrated.imageUrls,
      hydrated.imageUrl ? [hydrated.imageUrl] : undefined
    );
    hydrated = {
      ...hydrated,
      shopName: savedDeep.shopName || hydrated.shopName,
      imageUrl: savedDeep.imageUrl || hydrated.imageUrl || hydratedImageUrls[0],
      ...(hydratedImageUrls.length > 0 ? { imageUrls: hydratedImageUrls } : {}),
      kalodataMetrics: mergeKalodataMetrics(hydrated.kalodataMetrics, savedDeep.kalodataMetrics),
      validatedMetrics: nextValidated,
      commercialScoreV2: nextCommercialV2,
      strategyIntelligenceV2: nextValidated
        ? evaluateProductStrategiesV2(nextValidated, nextCommercialV2, strategyOpts)
        : hydrated.strategyIntelligenceV2,
      deepInsights: mergedDeep,
    };
  }

  const savedAi = aiCache[product.id];
  if (savedAi && !hydrated.aiEnriched) {
    hydrated = {
      ...hydrated,
      clearTitle: savedAi.clearTitle,
      whatItIs: savedAi.whatItIs,
      whySilentWorks: savedAi.whySilentWorks,
      category: savedAi.category,
      categoryLabel: savedAi.categoryLabel,
      visualTags: savedAi.visualTags,
      scoreBreakdown: hydrated.scoreBreakdown ?? savedAi.scoreBreakdown,
      aiEnriched: true,
    };
  }

  const savedAnalysis = analysisCache[product.id];
  if (savedAnalysis) {
    hydrated = {
      ...hydrated,
      aiAnalysis: savedAnalysis,
    };
  }

  // Auto-repair stale legacy "Home & Kitchen" labels on older locally saved search results (0 cr)
  if (!hydrated.kalodataCategoryId && isLegacyDefaultHomeLabel(hydrated.categoryLabel)) {
    const inferred = inferSpecificProductCategory({
      thaiTitle: hydrated.thaiTitle,
      englishTitle: hydrated.aiAnalysis?.cleanName?.en || hydrated.clearTitle?.en,
      shopName: hydrated.shopName,
    });
    hydrated = {
      ...hydrated,
      category: inferred.visualGroup,
      categoryLabel: inferred.label,
    };
  }

  // Ensure legacy products saved before V2 seamlessly upgrade with validated metrics, V2 scores, and strategy evaluations
  const baseValidated =
    hydrated.validatedMetrics ?? adaptProductItemToValidatedMetrics(hydrated, scoringOpts);
  const refreshedValidated =
    nowMs !== undefined
      ? refreshProductValidatedMetricsFreshness(baseValidated, { nowMs })
      : baseValidated;
  const freshnessChanged = refreshedValidated !== hydrated.validatedMetrics;

  if (
    freshnessChanged ||
    !hydrated.validatedMetrics ||
    !hydrated.commercialScoreV2 ||
    !hydrated.strategyIntelligenceV2
  ) {
    const nextCommercialV2 =
      !freshnessChanged && hydrated.commercialScoreV2
        ? hydrated.commercialScoreV2
        : evaluateProductCommercialV2(refreshedValidated, scoringOpts);
    const nextStrategyV2 =
      !freshnessChanged && hydrated.strategyIntelligenceV2
        ? hydrated.strategyIntelligenceV2
        : evaluateProductStrategiesV2(refreshedValidated, nextCommercialV2, strategyOpts);
    hydrated = {
      ...hydrated,
      validatedMetrics: refreshedValidated,
      commercialScoreV2: nextCommercialV2,
      strategyIntelligenceV2: nextStrategyV2,
    };
  }

  return hydrated;
}

export function hydrateProductsFromStorage(
  products: ProductItem[],
  options?: { nowMs?: number }
): ProductItem[] {
  return products.map((product) => hydrateProductFromStorage(product, options));
}

function pickRecordForIds<T>(
  source: Record<string, T>,
  allowedIds: Set<string>
): Record<string, T> {
  const result: Record<string, T> = {};
  for (const [id, value] of Object.entries(source)) {
    if (allowedIds.has(id)) {
      result[id] = value;
    }
  }
  return result;
}

export function buildBackupPayload(params: {
  entries: SavedHistoryEntry[];
  savedCreators?: SavedCreatorEntry[];
  deepInsightsCache?: Record<string, SavedDeepInsightRecord>;
  productAnalysisCache?: Record<string, ProductAiAnalysis>;
  ideaPlansCache?: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>;
  stylePromptsCache?: Record<string, ProductStylePromptsMap>;
  voiceoverScriptsCache?: Record<string, ProductVoiceoverScriptsMap>;
  onScreenTextsCache?: Record<string, ProductOnScreenTextsMap>;
  productSnapshots?: Record<string, ProductObservationSnapshot[]>;
  exportedAt?: string;
}): BackupPayload {
  const savedProductIds = new Set(params.entries.map((entry) => entry.product.id));
  const deepInsightsCache =
    params.deepInsightsCache ?? pickRecordForIds(loadDeepInsightsCache(), savedProductIds);
  const productAnalysisCache =
    params.productAnalysisCache ?? pickRecordForIds(loadProductAnalysisCache(), savedProductIds);
  const ideaPlansCache =
    params.ideaPlansCache ?? pickRecordForIds(loadIdeaPlansCache(), savedProductIds);
  const stylePromptsCache =
    params.stylePromptsCache ?? pickRecordForIds(loadStylePromptsCache(), savedProductIds);
  const voiceoverScriptsCache =
    params.voiceoverScriptsCache ?? pickRecordForIds(loadVoiceoverScriptsCache(), savedProductIds);
  const onScreenTextsCache =
    params.onScreenTextsCache ?? pickRecordForIds(loadOnScreenTextsCache(), savedProductIds);
  const productSnapshots =
    params.productSnapshots ?? pickRecordForIds(loadProductSnapshotsFromStorage(), savedProductIds);
  const savedCreators = params.savedCreators ?? loadSavedCreators();

  return {
    app: 'SiamVisual',
    version: 5,
    exportedAt: params.exportedAt ?? new Date().toISOString(),
    entries: params.entries,
    ...(savedCreators.length > 0 ? { savedCreators } : {}),
    deepInsightsCache,
    productAnalysisCache,
    ideaPlansCache,
    ...(Object.keys(stylePromptsCache).length > 0 ? { stylePromptsCache } : {}),
    ...(Object.keys(voiceoverScriptsCache).length > 0 ? { voiceoverScriptsCache } : {}),
    ...(Object.keys(onScreenTextsCache).length > 0 ? { onScreenTextsCache } : {}),
    productSnapshots,
  };
}

export function exportHistoryBackup(
  entries: SavedHistoryEntry[],
  savedCreators?: SavedCreatorEntry[]
): void {
  const payload = buildBackupPayload({ entries, savedCreators });
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `siamvisual-saved-products-${dateStamp}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export interface ParsedBackupResult {
  entries: SavedHistoryEntry[];
  savedCreators?: SavedCreatorEntry[];
  deepInsightsCache?: Record<string, SavedDeepInsightRecord>;
  productAnalysisCache?: Record<string, ProductAiAnalysis>;
  ideaPlansCache?: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>;
  stylePromptsCache?: Record<string, ProductStylePromptsMap>;
  voiceoverScriptsCache?: Record<string, ProductVoiceoverScriptsMap>;
  onScreenTextsCache?: Record<string, ProductOnScreenTextsMap>;
  productSnapshots?: Record<string, ProductObservationSnapshot[]>;
}

export function parseBackupFile(
  text: string,
  options?: { nowMs?: number; importedAt?: string }
): ParsedBackupResult | null {
  try {
    if (text.length > 8_000_000) return null;
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object') return null;

    let rawEntries: unknown[] = [];
    let savedCreators: SavedCreatorEntry[] | undefined;
    let deepInsightsCache: Record<string, SavedDeepInsightRecord> | undefined;
    let productAnalysisCache: Record<string, ProductAiAnalysis> | undefined;
    let ideaPlansCache: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>> | undefined;
    let stylePromptsCache: Record<string, ProductStylePromptsMap> | undefined;
    let voiceoverScriptsCache: Record<string, ProductVoiceoverScriptsMap> | undefined;
    let onScreenTextsCache: Record<string, ProductOnScreenTextsMap> | undefined;
    let productSnapshots: Record<string, ProductObservationSnapshot[]> | undefined;

    if ('entries' in parsed && Array.isArray((parsed as BackupPayload).entries)) {
      const payload = parsed as BackupPayload;
      rawEntries = payload.entries;
      if (Array.isArray(payload.savedCreators)) {
        const validCreators = payload.savedCreators.filter(isValidSavedCreatorEntry);
        if (validCreators.length > 0) {
          savedCreators = validCreators;
        }
      }
      if (
        payload.deepInsightsCache &&
        typeof payload.deepInsightsCache === 'object' &&
        !Array.isArray(payload.deepInsightsCache)
      ) {
        deepInsightsCache = payload.deepInsightsCache;
      }
      if (
        payload.productAnalysisCache &&
        typeof payload.productAnalysisCache === 'object' &&
        !Array.isArray(payload.productAnalysisCache)
      ) {
        productAnalysisCache = payload.productAnalysisCache;
      }
      if (
        payload.ideaPlansCache &&
        typeof payload.ideaPlansCache === 'object' &&
        !Array.isArray(payload.ideaPlansCache)
      ) {
        ideaPlansCache = payload.ideaPlansCache;
      }
      if (
        payload.stylePromptsCache &&
        typeof payload.stylePromptsCache === 'object' &&
        !Array.isArray(payload.stylePromptsCache)
      ) {
        stylePromptsCache = sanitizeStylePromptsCache(payload.stylePromptsCache);
      }
      if (
        payload.voiceoverScriptsCache &&
        typeof payload.voiceoverScriptsCache === 'object' &&
        !Array.isArray(payload.voiceoverScriptsCache)
      ) {
        voiceoverScriptsCache = sanitizeVoiceoverScriptsCache(payload.voiceoverScriptsCache);
      }
      if (
        payload.onScreenTextsCache &&
        typeof payload.onScreenTextsCache === 'object' &&
        !Array.isArray(payload.onScreenTextsCache)
      ) {
        onScreenTextsCache = sanitizeOnScreenTextsCache(payload.onScreenTextsCache);
      }
      if (
        payload.productSnapshots &&
        typeof payload.productSnapshots === 'object' &&
        !Array.isArray(payload.productSnapshots)
      ) {
        // Untrusted import boundary: ALWAYS sanitize imported snapshots as IMPORTED_UNVERIFIED
        const sanitized = sanitizeImportedProductSnapshotsMap(payload.productSnapshots, {
          nowMs: options?.nowMs,
          importedAt: options?.importedAt,
        });
        if (Object.keys(sanitized).length > 0) {
          productSnapshots = sanitized;
        }
      }
    } else if (Array.isArray(parsed)) {
      rawEntries = parsed;
    } else {
      return null;
    }

    return {
      entries: rawEntries.filter(isValidHistoryEntry),
      savedCreators,
      deepInsightsCache,
      productAnalysisCache,
      ideaPlansCache,
      stylePromptsCache,
      voiceoverScriptsCache,
      onScreenTextsCache,
      productSnapshots,
    };
  } catch {
    return null;
  }
}

export function mergeRestoredHistory(
  current: SavedHistoryEntry[],
  imported: SavedHistoryEntry[]
): { merged: SavedHistoryEntry[]; addedCount: number } {
  const existingIds = new Set(current.map((item) => item.id));
  let addedCount = 0;
  const map = new Map<string, SavedHistoryEntry>();
  for (const item of imported) {
    if (!existingIds.has(item.id)) addedCount += 1;
    map.set(item.id, item);
  }
  for (const item of current) {
    if (!map.has(item.id)) {
      map.set(item.id, item);
    }
  }
  const merged = Array.from(map.values()).sort(
    (a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()
  );
  persistSavedHistory(merged);
  return { merged, addedCount };
}

export function mergeRestoredRecentSearches(
  current: RecentSearchEntry[],
  imported: RecentSearchEntry[]
): { merged: RecentSearchEntry[]; addedCount: number } {
  const existingIds = new Set(current.map((item) => item.id));
  let addedCount = 0;
  const map = new Map<string, RecentSearchEntry>();
  for (const item of imported) {
    if (!existingIds.has(item.id)) addedCount += 1;
    map.set(item.id, item);
  }
  for (const item of current) {
    if (!map.has(item.id)) {
      map.set(item.id, item);
    }
  }
  const merged = Array.from(map.values())
    .sort((a, b) => new Date(b.searchedAt).getTime() - new Date(a.searchedAt).getTime())
    .slice(0, MAX_RECENT_SEARCHES);
  persistRecentSearches(merged);
  return { merged, addedCount };
}

function isValidHistoryEntry(value: unknown): value is SavedHistoryEntry {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  if (typeof obj.id !== 'string' || typeof obj.savedAt !== 'string') return false;
  if (!obj.product || typeof obj.product !== 'object') return false;
  const product = obj.product as Record<string, unknown>;
  if (typeof product.id !== 'string' || typeof product.thaiTitle !== 'string') return false;
  if (obj.ideaPlans !== undefined && obj.ideaPlans !== null) {
    if (typeof obj.ideaPlans !== 'object' || Array.isArray(obj.ideaPlans)) return false;
  }
  if (obj.plan === undefined || obj.plan === null) {
    return true;
  }
  if (typeof obj.plan !== 'object') return false;
  const plan = obj.plan as Record<string, unknown>;
  return (
    typeof plan.id === 'string' &&
    Array.isArray(plan.hooks) &&
    Array.isArray(plan.storyboard)
  );
}

export function loadThemePreference(): Theme {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // fallback
  }
  return 'light';
}

export function saveThemePreference(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export function loadLanguagePreference(): Language {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === 'my' || stored === 'en') return stored;
  } catch {
    // fallback
  }
  return 'my';
}

export function saveLanguagePreference(lang: Language): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // ignore
  }
}

export function loadResultViewMode(): ResultViewMode {
  try {
    const stored = localStorage.getItem(RESULT_VIEW_KEY);
    if (stored === 'list' || stored === 'grid') return stored;
  } catch {
    // fallback
  }
  return 'grid';
}

export function saveResultViewMode(mode: ResultViewMode): void {
  try {
    localStorage.setItem(RESULT_VIEW_KEY, mode);
  } catch {
    // ignore
  }
}

export function loadResultGridCols(): ResultGridCols | null {
  try {
    const raw = localStorage.getItem(RESULT_GRID_COLS_KEY);
    if (!raw) return null;
    const parsed = Number(raw);
    if (parsed === 1 || parsed === 2 || parsed === 3 || parsed === 4 || parsed === 5) {
      return parsed;
    }
  } catch {
    // fallback
  }
  return null;
}

export function saveResultGridCols(cols: ResultGridCols): void {
  try {
    localStorage.setItem(RESULT_GRID_COLS_KEY, String(cols));
  } catch {
    // ignore
  }
}

export function loadResultListZoom(): ResultListZoom {
  try {
    const raw = localStorage.getItem(RESULT_LIST_ZOOM_KEY);
    if (raw === '0') return 0;
    if (raw === '1') return 1;
    if (raw === '2') return 2;
  } catch {
    // fallback
  }
  return 2;
}

export function saveResultListZoom(level: ResultListZoom): void {
  try {
    localStorage.setItem(RESULT_LIST_ZOOM_KEY, String(level));
  } catch {
    // ignore
  }
}

const RANK_BOARD_IDB_NAME = 'siamvisual_rank_board_db_v1';
const RANK_BOARD_IDB_STORE = 'snapshots';

export function isValidRankBoardSnapshot(value: unknown): value is RankBoardSnapshot {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.syncedAt === 'string' &&
    Array.isArray(obj.products) &&
    Array.isArray(obj.categoryMarket) &&
    Boolean(obj.marketSummary) &&
    typeof obj.marketSummary === 'object'
  );
}

/**
 * Strips heavy, deterministically recomputable V2 derived fields (validatedMetrics,
 * commercialScoreV2, strategyIntelligenceV2, aiAnalysis, deepInsights) from a 100-product
 * RankBoardSnapshot so it shrinks from ~2-4MB down to ~50-80KB and never triggers
 * mobile browser localStorage QuotaExceededError.
 * On load, hydrateProductsFromStorage() recomputes all V2 fields & re-attaches saved caches.
 */
export function compactRankBoardSnapshotForStorage(
  snapshot: RankBoardSnapshot,
  ultraCompact = false
): RankBoardSnapshot {
  return {
    ...snapshot,
    products: snapshot.products.map((p) => compactProductForStorage(p, ultraCompact)),
  };
}

function openRankBoardIdb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(RANK_BOARD_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(RANK_BOARD_IDB_STORE)) {
          db.createObjectStore(RANK_BOARD_IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeRankBoardIdbEntries(
  entries: Array<{ key: string; snapshot: RankBoardSnapshot }>
): Promise<void> {
  if (entries.length === 0) return;
  const db = await openRankBoardIdb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(RANK_BOARD_IDB_STORE, 'readwrite');
      const store = tx.objectStore(RANK_BOARD_IDB_STORE);
      for (const entry of entries) {
        store.put(entry.snapshot, entry.key);
      }
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
      tx.onabort = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

async function readRankBoardIdb(key: string): Promise<RankBoardSnapshot | null> {
  const db = await openRankBoardIdb();
  if (!db) return null;
  return new Promise<RankBoardSnapshot | null>((resolve) => {
    try {
      const tx = db.transaction(RANK_BOARD_IDB_STORE, 'readonly');
      const req = tx.objectStore(RANK_BOARD_IDB_STORE).get(key);
      req.onsuccess = () => {
        const val = req.result;
        db.close();
        resolve(isValidRankBoardSnapshot(val) ? val : null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

function getRankBoardRangeKey(dateRange: 'last7Day' | 'last30Day'): string {
  return `${RANK_BOARD_SNAPSHOT_KEY}_${dateRange}`;
}

function parseStoredRankBoardSnapshot(raw: string | null): RankBoardSnapshot | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isValidRankBoardSnapshot(parsed)) return null;
    const normalizedRange: 'last7Day' | 'last30Day' =
      parsed.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
    return parsed.dateRange === normalizedRange
      ? parsed
      : { ...parsed, dateRange: normalizedRange };
  } catch {
    return null;
  }
}

function pickNewerRankBoardSnapshot(
  a: RankBoardSnapshot | null,
  b: RankBoardSnapshot | null
): RankBoardSnapshot | null {
  if (a && b) {
    const msA = Date.parse(a.syncedAt);
    const msB = Date.parse(b.syncedAt);
    if (Number.isFinite(msA) && Number.isFinite(msB)) {
      return msA >= msB ? a : b;
    }
    return a;
  }
  return a ?? b ?? null;
}

export function loadRankBoardSnapshot(
  preferredRange?: 'last7Day' | 'last30Day'
): RankBoardSnapshot | null {
  try {
    if (preferredRange) {
      const rangeSnap = parseStoredRankBoardSnapshot(
        localStorage.getItem(getRankBoardRangeKey(preferredRange))
      );
      if (rangeSnap && rangeSnap.dateRange === preferredRange) {
        return rangeSnap;
      }
      const legacy = parseStoredRankBoardSnapshot(localStorage.getItem(RANK_BOARD_SNAPSHOT_KEY));
      if (legacy && legacy.dateRange === preferredRange) {
        return legacy;
      }
      return null;
    }

    const latestRangeRaw = localStorage.getItem(RANK_BOARD_LATEST_RANGE_KEY);
    if (latestRangeRaw === 'last7Day' || latestRangeRaw === 'last30Day') {
      const pointerSnap = parseStoredRankBoardSnapshot(
        localStorage.getItem(getRankBoardRangeKey(latestRangeRaw))
      );
      if (pointerSnap && pointerSnap.dateRange === latestRangeRaw) {
        return pointerSnap;
      }
    }

    const legacy = parseStoredRankBoardSnapshot(localStorage.getItem(RANK_BOARD_SNAPSHOT_KEY));
    const snap7d = parseStoredRankBoardSnapshot(
      localStorage.getItem(getRankBoardRangeKey('last7Day'))
    );
    const snap30d = parseStoredRankBoardSnapshot(
      localStorage.getItem(getRankBoardRangeKey('last30Day'))
    );
    return pickNewerRankBoardSnapshot(legacy, pickNewerRankBoardSnapshot(snap7d, snap30d));
  } catch {
    return null;
  }
}

export function loadAllRankBoardSnapshots(): {
  last7Day: RankBoardSnapshot | null;
  last30Day: RankBoardSnapshot | null;
} {
  return {
    last7Day: loadRankBoardSnapshot('last7Day'),
    last30Day: loadRankBoardSnapshot('last30Day'),
  };
}

export async function loadRankBoardSnapshotFromIdb(
  preferredRange?: 'last7Day' | 'last30Day'
): Promise<RankBoardSnapshot | null> {
  if (preferredRange) {
    const byRange = await readRankBoardIdb(preferredRange);
    if (byRange && byRange.dateRange === preferredRange) return byRange;
    const latest = await readRankBoardIdb('latest');
    if (latest && latest.dateRange === preferredRange) return latest;
    return null;
  }
  const latest = await readRankBoardIdb('latest');
  if (latest) return latest;
  const [r7, r30] = await Promise.all([
    readRankBoardIdb('last7Day'),
    readRankBoardIdb('last30Day'),
  ]);
  return pickNewerRankBoardSnapshot(r7, r30);
}

export async function loadAllRankBoardSnapshotsFromIdb(): Promise<{
  last7Day: RankBoardSnapshot | null;
  last30Day: RankBoardSnapshot | null;
  latest: RankBoardSnapshot | null;
}> {
  const [raw7d, raw30d, latest] = await Promise.all([
    readRankBoardIdb('last7Day'),
    readRankBoardIdb('last30Day'),
    readRankBoardIdb('latest'),
  ]);
  let last7Day = raw7d && raw7d.dateRange === 'last7Day' ? raw7d : null;
  let last30Day = raw30d && raw30d.dateRange === 'last30Day' ? raw30d : null;
  if (!last7Day && latest && latest.dateRange === 'last7Day') {
    last7Day = latest;
  }
  if (!last30Day && latest && latest.dateRange === 'last30Day') {
    last30Day = latest;
  }
  return { last7Day, last30Day, latest };
}

export function saveRankBoardSnapshot(snapshot: RankBoardSnapshot): void {
  const normalizedRange: 'last7Day' | 'last30Day' =
    snapshot.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
  const normalizedSnapshot: RankBoardSnapshot =
    snapshot.dateRange === normalizedRange
      ? snapshot
      : { ...snapshot, dateRange: normalizedRange };
  const compact = compactRankBoardSnapshotForStorage(normalizedSnapshot, false);
  const serialized = JSON.stringify(compact);
  const rangeKey = getRankBoardRangeKey(normalizedRange);

  // Migrate legacy single-key blob if it holds the opposite timeframe, then remove legacy key
  // to avoid wasting ~170KB of mobile browser localStorage quota on a duplicate third copy.
  try {
    const legacyRaw = localStorage.getItem(RANK_BOARD_SNAPSHOT_KEY);
    if (legacyRaw) {
      const legacy = parseStoredRankBoardSnapshot(legacyRaw);
      if (legacy && legacy.dateRange !== normalizedRange) {
        const oppositeKey = getRankBoardRangeKey(legacy.dateRange);
        if (!localStorage.getItem(oppositeKey)) {
          try {
            localStorage.setItem(oppositeKey, legacyRaw);
          } catch {
            // ignore if opposite migration fails quota; IDB & server still retain it
          }
        }
      }
      localStorage.removeItem(RANK_BOARD_SNAPSHOT_KEY);
    }
  } catch {
    // ignore migration cleanup errors
  }

  try {
    localStorage.setItem(rangeKey, serialized);
  } catch {
    // Fallback 1: ultra-compact payload if localStorage is tightly constrained
    try {
      const ultra = compactRankBoardSnapshotForStorage(normalizedSnapshot, true);
      localStorage.setItem(rangeKey, JSON.stringify(ultra));
    } catch {
      // Fallback 2: IndexedDB mirror below still persists full snapshot for both ranges
    }
  }

  try {
    localStorage.setItem(RANK_BOARD_LATEST_RANGE_KEY, normalizedRange);
  } catch {
    // ignore pointer write errors
  }

  // Always mirror asynchronously to IndexedDB (high-quota durable browser storage) in one atomic tx
  void writeRankBoardIdbEntries([
    { key: normalizedRange, snapshot: compact },
    { key: 'latest', snapshot: compact },
  ]);
}

export function clearRankBoardSnapshot(): void {
  try {
    localStorage.removeItem(RANK_BOARD_SNAPSHOT_KEY);
    localStorage.removeItem(RANK_BOARD_LATEST_RANGE_KEY);
    localStorage.removeItem(getRankBoardRangeKey('last7Day'));
    localStorage.removeItem(getRankBoardRangeKey('last30Day'));
  } catch {
    // ignore
  }
}

export function loadPinchHintSeen(): boolean {
  try {
    return localStorage.getItem(PINCH_HINT_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function savePinchHintSeen(): void {
  try {
    localStorage.setItem(PINCH_HINT_SEEN_KEY, '1');
  } catch {
    // ignore
  }
}

function isValidCreatorRankBoardSnapshot(value: unknown): value is CreatorRankBoardSnapshot {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.syncedAt === 'string' &&
    Array.isArray(obj.creators) &&
    Boolean(obj.summary) &&
    typeof obj.summary === 'object'
  );
}

function getCreatorRankBoardRangeKey(dateRange: 'last7Day' | 'last30Day'): string {
  return `${CREATOR_RANK_BOARD_SNAPSHOT_KEY}_${dateRange}`;
}

function parseStoredCreatorRankBoardSnapshot(raw: string | null): CreatorRankBoardSnapshot | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isValidCreatorRankBoardSnapshot(parsed)) return null;
    const normalizedRange: 'last7Day' | 'last30Day' =
      parsed.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
    return {
      ...parsed,
      dateRange: normalizedRange,
      query: typeof parsed.query === 'string' ? parsed.query : '',
    };
  } catch {
    return null;
  }
}

export function loadCreatorRankBoardSnapshot(
  preferredRange?: 'last7Day' | 'last30Day'
): CreatorRankBoardSnapshot | null {
  try {
    if (preferredRange) {
      return parseStoredCreatorRankBoardSnapshot(
        localStorage.getItem(getCreatorRankBoardRangeKey(preferredRange))
      );
    }
    const latestRangeRaw = localStorage.getItem(CREATOR_RANK_BOARD_LATEST_RANGE_KEY);
    if (latestRangeRaw === 'last7Day' || latestRangeRaw === 'last30Day') {
      const snap = parseStoredCreatorRankBoardSnapshot(
        localStorage.getItem(getCreatorRankBoardRangeKey(latestRangeRaw))
      );
      if (snap) return snap;
    }
    const s7 = parseStoredCreatorRankBoardSnapshot(
      localStorage.getItem(getCreatorRankBoardRangeKey('last7Day'))
    );
    const s30 = parseStoredCreatorRankBoardSnapshot(
      localStorage.getItem(getCreatorRankBoardRangeKey('last30Day'))
    );
    if (s7 && s30) {
      return Date.parse(s7.syncedAt) >= Date.parse(s30.syncedAt) ? s7 : s30;
    }
    return s7 ?? s30 ?? null;
  } catch {
    return null;
  }
}

export function loadAllCreatorRankBoardSnapshots(): {
  last7Day: CreatorRankBoardSnapshot | null;
  last30Day: CreatorRankBoardSnapshot | null;
} {
  return {
    last7Day: loadCreatorRankBoardSnapshot('last7Day'),
    last30Day: loadCreatorRankBoardSnapshot('last30Day'),
  };
}

export function saveCreatorRankBoardSnapshot(snapshot: CreatorRankBoardSnapshot): void {
  const normalizedRange: 'last7Day' | 'last30Day' =
    snapshot.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
  const compact: CreatorRankBoardSnapshot = {
    ...snapshot,
    dateRange: normalizedRange,
    query: '',
    creators: snapshot.creators.slice(0, 100),
  };
  try {
    localStorage.setItem(getCreatorRankBoardRangeKey(normalizedRange), JSON.stringify(compact));
    localStorage.setItem(CREATOR_RANK_BOARD_LATEST_RANGE_KEY, normalizedRange);
  } catch {
    // ignore storage quota errors; server cache still persists it
  }
}

export function getCreatorDetailCacheKey(
  creatorId: string,
  dateRange: 'last7Day' | 'last30Day'
): string {
  return `${creatorId.trim()}_${dateRange === 'last30Day' ? 'last30Day' : 'last7Day'}`;
}

export function loadCreatorDetailsCache(): Record<string, CreatorDetailRecord> {
  try {
    const raw = localStorage.getItem(CREATOR_DETAILS_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};
    const clean: Record<string, CreatorDetailRecord> = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (
        val &&
        typeof val === 'object' &&
        typeof (val as CreatorDetailRecord).creatorId === 'string' &&
        typeof (val as CreatorDetailRecord).fetchedAt === 'string'
      ) {
        clean[key] = val as CreatorDetailRecord;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveCreatorDetailRecord(
  record: CreatorDetailRecord
): Record<string, CreatorDetailRecord> {
  const existing = loadCreatorDetailsCache();
  const key = getCreatorDetailCacheKey(record.creatorId, record.dateRange);
  const next: Record<string, CreatorDetailRecord> = {
    ...existing,
    [key]: record,
  };
  const entries = Object.entries(next)
    .sort((a, b) => Date.parse(b[1].fetchedAt) - Date.parse(a[1].fetchedAt))
    .slice(0, 60);
  const trimmed = Object.fromEntries(entries);
  try {
    localStorage.setItem(CREATOR_DETAILS_CACHE_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore storage quota errors
  }
  return trimmed;
}

// ===== Saved Creators (Manual Bookmarks — Separate from Search History) =====

function isValidRankBoardCreatorItem(value: unknown): value is RankBoardCreatorItem {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    obj.id.trim().length > 0 &&
    typeof obj.handle === 'string' &&
    typeof obj.nickname === 'string' &&
    typeof obj.revenueThb === 'number' &&
    Number.isFinite(obj.revenueThb)
  );
}

export function isValidSavedCreatorEntry(value: unknown): value is SavedCreatorEntry {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    typeof obj.savedAt === 'string' &&
    isValidRankBoardCreatorItem(obj.creator)
  );
}

export function loadSavedCreators(): SavedCreatorEntry[] {
  try {
    const raw = localStorage.getItem(SAVED_CREATORS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(isValidSavedCreatorEntry)
      .map((entry): SavedCreatorEntry => ({
        ...entry,
        dateRange: entry.dateRange === 'last30Day' ? 'last30Day' : 'last7Day',
      }))
      .slice(0, MAX_SAVED_CREATORS);
  } catch {
    return [];
  }
}

export function persistSavedCreators(entries: SavedCreatorEntry[]): void {
  const trimmed = entries.slice(0, MAX_SAVED_CREATORS);
  try {
    localStorage.setItem(SAVED_CREATORS_KEY, JSON.stringify(trimmed));
  } catch {
    // Fallback without heavy detail payloads if storage quota is tight
    try {
      const compact = trimmed.map((item) => ({ ...item, detail: undefined }));
      localStorage.setItem(SAVED_CREATORS_KEY, JSON.stringify(compact));
    } catch {
      // ignore gracefully
    }
  }
}

export function toggleSavedCreator(
  current: SavedCreatorEntry[],
  creator: RankBoardCreatorItem,
  dateRange: SearchDateRange,
  detail?: CreatorDetailRecord | null
): { next: SavedCreatorEntry[]; saved: boolean } {
  const alreadySaved = current.some((item) => item.creator.id === creator.id);
  if (alreadySaved) {
    const next = current.filter((item) => item.creator.id !== creator.id);
    persistSavedCreators(next);
    return { next, saved: false };
  }
  const entry: SavedCreatorEntry = {
    id: `creator_${creator.id}`,
    savedAt: new Date().toISOString(),
    dateRange: dateRange === 'last30Day' ? 'last30Day' : 'last7Day',
    creator,
    ...(detail ? { detail } : {}),
  };
  const next = [entry, ...current].slice(0, MAX_SAVED_CREATORS);
  persistSavedCreators(next);
  return { next, saved: true };
}

export function removeSavedCreator(
  current: SavedCreatorEntry[],
  entryId: string
): SavedCreatorEntry[] {
  const next = current.filter((item) => item.id !== entryId && item.creator.id !== entryId);
  persistSavedCreators(next);
  return next;
}

export function syncSavedCreatorDetail(
  current: SavedCreatorEntry[],
  creatorId: string,
  detail: CreatorDetailRecord
): SavedCreatorEntry[] {
  if (!current.some((item) => item.creator.id === creatorId)) return current;
  const next = current.map((item) =>
    item.creator.id === creatorId
      ? {
          ...item,
          dateRange: detail.dateRange,
          detail,
          creator: {
            ...item.creator,
            nickname: detail.nickname || item.creator.nickname,
            handle: detail.handle || item.creator.handle,
            avatarUrl: detail.avatarUrl || item.creator.avatarUrl,
            profileUrl: detail.profileUrl || item.creator.profileUrl,
            followerCount: detail.followerCount ?? item.creator.followerCount,
            revenueThb: detail.revenueThb ?? item.creator.revenueThb,
            salesVolume: detail.salesVolume ?? item.creator.salesVolume,
            videoRevenueThb: detail.videoRevenueThb ?? item.creator.videoRevenueThb,
            liveRevenueThb: detail.liveRevenueThb ?? item.creator.liveRevenueThb,
            shopRevenueThb: detail.shopRevenueThb ?? item.creator.shopRevenueThb,
          },
        }
      : item
  );
  persistSavedCreators(next);
  return next;
}

export function mergeRestoredSavedCreators(
  current: SavedCreatorEntry[],
  imported: SavedCreatorEntry[]
): { merged: SavedCreatorEntry[]; addedCount: number } {
  const existingIds = new Set(current.map((item) => item.creator.id));
  let addedCount = 0;
  const map = new Map<string, SavedCreatorEntry>();
  for (const item of imported) {
    if (!isValidSavedCreatorEntry(item)) continue;
    if (!existingIds.has(item.creator.id)) addedCount += 1;
    map.set(item.creator.id, item);
  }
  for (const item of current) {
    if (!map.has(item.creator.id)) {
      map.set(item.creator.id, item);
    }
  }
  const merged = Array.from(map.values())
    .sort((a, b) => Date.parse(b.savedAt) - Date.parse(a.savedAt))
    .slice(0, MAX_SAVED_CREATORS);
  persistSavedCreators(merged);
  return { merged, addedCount };
}

// ===== Creator Search History (Auto-Logged By-Name Lookups — Separate from Saved) =====

export function isValidCreatorSearchHistoryEntry(
  value: unknown
): value is CreatorSearchHistoryEntry {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    typeof obj.searchedAt === 'string' &&
    typeof obj.query === 'string' &&
    obj.query.trim().length > 0 &&
    Array.isArray(obj.creators)
  );
}

export function loadCreatorSearchHistory(): CreatorSearchHistoryEntry[] {
  try {
    const raw = localStorage.getItem(CREATOR_SEARCH_HISTORY_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(isValidCreatorSearchHistoryEntry)
      .map((entry): CreatorSearchHistoryEntry => ({
        ...entry,
        dateRange: entry.dateRange === 'last30Day' ? 'last30Day' : 'last7Day',
        creators: entry.creators.filter(isValidRankBoardCreatorItem),
      }))
      .slice(0, MAX_CREATOR_SEARCH_HISTORY);
  } catch {
    return [];
  }
}

export function persistCreatorSearchHistory(entries: CreatorSearchHistoryEntry[]): void {
  const trimmed = entries.slice(0, MAX_CREATOR_SEARCH_HISTORY).map((entry) => ({
    ...entry,
    creators: entry.creators.slice(0, 50),
  }));
  if (trimmed.length === 0) {
    try {
      localStorage.removeItem(CREATOR_SEARCH_HISTORY_KEY);
    } catch {
      // ignore
    }
    return;
  }
  for (let count = trimmed.length; count >= 1; count -= 1) {
    try {
      localStorage.setItem(CREATOR_SEARCH_HISTORY_KEY, JSON.stringify(trimmed.slice(0, count)));
      return;
    } catch {
      // retry with fewer entries
    }
  }
}

export function upsertCreatorSearchHistory(
  current: CreatorSearchHistoryEntry[],
  nextEntry: CreatorSearchHistoryEntry
): CreatorSearchHistoryEntry[] {
  const cleanQuery = nextEntry.query.trim();
  if (!cleanQuery) return current;
  const normalizedKey = `${cleanQuery.toLowerCase()}__${nextEntry.dateRange}`;
  const compacted: CreatorSearchHistoryEntry = {
    ...nextEntry,
    query: cleanQuery,
    dateRange: nextEntry.dateRange === 'last30Day' ? 'last30Day' : 'last7Day',
    creators: nextEntry.creators.slice(0, 50),
  };
  const filtered = current.filter(
    (item) =>
      item.id !== compacted.id &&
      `${item.query.trim().toLowerCase()}__${item.dateRange}` !== normalizedKey
  );
  const next = [compacted, ...filtered].slice(0, MAX_CREATOR_SEARCH_HISTORY);
  persistCreatorSearchHistory(next);
  return next;
}

export function removeCreatorSearchHistory(
  current: CreatorSearchHistoryEntry[],
  entryId: string
): CreatorSearchHistoryEntry[] {
  const next = current.filter((item) => item.id !== entryId);
  persistCreatorSearchHistory(next);
  return next;
}

export function clearAllCreatorSearchHistory(): CreatorSearchHistoryEntry[] {
  persistCreatorSearchHistory([]);
  return [];
}

export interface CreatorRankUpdatePatch {
  thailandRank: number | null;
  thailandRankSource: RankBoardCreatorItem['thailandRankSource'];
  thailandRankScope?: 'affiliate' | 'all';
  thailandRankFloor?: number | null;
  thailandRankCutoffGmvThb?: number | null;
}

export function applyCreatorRankPatch(
  creator: RankBoardCreatorItem,
  patch: CreatorRankUpdatePatch
): RankBoardCreatorItem {
  return {
    ...creator,
    thailandRank: patch.thailandRank,
    thailandRankSource: patch.thailandRankSource,
    ...(patch.thailandRankScope ? { thailandRankScope: patch.thailandRankScope } : {}),
    thailandRankFloor: patch.thailandRankFloor ?? null,
    thailandRankCutoffGmvThb: patch.thailandRankCutoffGmvThb ?? null,
  };
}

export function syncSavedCreatorRank(
  current: SavedCreatorEntry[],
  creatorId: string,
  dateRange: SearchDateRange,
  patch: CreatorRankUpdatePatch
): SavedCreatorEntry[] {
  let changed = false;
  const next = current.map((entry) => {
    if (entry.creator.id !== creatorId || entry.dateRange !== dateRange) {
      return entry;
    }
    changed = true;
    return {
      ...entry,
      creator: applyCreatorRankPatch(entry.creator, patch),
    };
  });
  if (!changed) return current;
  persistSavedCreators(next);
  return next;
}

export function syncCreatorSearchHistoryRank(
  current: CreatorSearchHistoryEntry[],
  creatorId: string,
  dateRange: SearchDateRange,
  patch: CreatorRankUpdatePatch
): CreatorSearchHistoryEntry[] {
  let changed = false;
  const next = current.map((entry) => {
    if (entry.dateRange !== dateRange) return entry;
    if (!entry.creators.some((c) => c.id === creatorId)) return entry;
    changed = true;
    return {
      ...entry,
      creators: entry.creators.map((c) =>
        c.id === creatorId ? applyCreatorRankPatch(c, patch) : c
      ),
    };
  });
  if (!changed) return current;
  persistCreatorSearchHistory(next);
  return next;
}

// ---------------------------------------------------------------------------
// Resilient 3-layer Product Studio Prompt Persistence
// (localStorage + IndexedDB + Server Disk Cache merge helpers)
// Covers: Prompt Generator AI Custom prompts, Video Ideas, Visual Production
// Sheets, TikTok SEO Packs, Legacy Idea Plans, and Active Studio Session.
// ---------------------------------------------------------------------------

function parseIsoMs(value?: string | null): number {
  if (!value || typeof value !== 'string') return 0;
  const ms = Date.parse(value);
  return Number.isFinite(ms) ? ms : 0;
}

function openStudioPromptsIdb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(STUDIO_PROMPTS_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STUDIO_PROMPTS_IDB_STORE)) {
          db.createObjectStore(STUDIO_PROMPTS_IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeStudioPromptsIdb(
  key: 'product_analysis' | 'idea_plans' | 'style_prompts' | 'voiceover_scripts' | 'on_screen_texts',
  value: unknown
): Promise<void> {
  const db = await openStudioPromptsIdb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STUDIO_PROMPTS_IDB_STORE, 'readwrite');
      tx.objectStore(STUDIO_PROMPTS_IDB_STORE).put(value, key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
      tx.onabort = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export interface StudioPromptsIdbPayload {
  productAnalysisCache: Record<string, ProductAiAnalysis>;
  ideaPlansCache: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>;
  stylePromptsCache: Record<string, ProductStylePromptsMap>;
  voiceoverScriptsCache: Record<string, ProductVoiceoverScriptsMap>;
}

export async function loadStudioPromptsFromIdb(): Promise<StudioPromptsIdbPayload> {
  const empty: StudioPromptsIdbPayload = {
    productAnalysisCache: {},
    ideaPlansCache: {},
    stylePromptsCache: {},
    voiceoverScriptsCache: {},
  };
  const db = await openStudioPromptsIdb();
  if (!db) return empty;
  return new Promise<StudioPromptsIdbPayload>((resolve) => {
    try {
      const tx = db.transaction(STUDIO_PROMPTS_IDB_STORE, 'readonly');
      const store = tx.objectStore(STUDIO_PROMPTS_IDB_STORE);
      const reqAnalysis = store.get('product_analysis');
      const reqPlans = store.get('idea_plans');
      const reqStyles = store.get('style_prompts');
      const reqVoiceovers = store.get('voiceover_scripts');
      tx.oncomplete = () => {
        db.close();
        resolve({
          productAnalysisCache:
            reqAnalysis.result &&
            typeof reqAnalysis.result === 'object' &&
            !Array.isArray(reqAnalysis.result)
              ? (reqAnalysis.result as Record<string, ProductAiAnalysis>)
              : {},
          ideaPlansCache:
            reqPlans.result &&
            typeof reqPlans.result === 'object' &&
            !Array.isArray(reqPlans.result)
              ? (reqPlans.result as Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>)
              : {},
          stylePromptsCache: sanitizeStylePromptsCache(reqStyles.result),
          voiceoverScriptsCache: sanitizeVoiceoverScriptsCache(reqVoiceovers.result),
        });
      };
      tx.onerror = () => {
        db.close();
        resolve(empty);
      };
      tx.onabort = () => {
        db.close();
        resolve(empty);
      };
    } catch {
      db.close();
      resolve(empty);
    }
  });
}

const MAX_SAVED_VERSIONS_PER_ITEM = 30;

function makeStableVersionId(prefix: string, generatedAt: string, content: string): string {
  let hash = 2166136261;
  const sample = `${generatedAt}|${content.slice(0, 160)}`;
  for (let i = 0; i < sample.length; i++) {
    hash ^= sample.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `${prefix}_${(hash >>> 0).toString(36)}`;
}

function isValidSavedStylePromptBase(value: unknown): value is SavedStylePromptEntry {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.prompt === 'string' &&
    obj.prompt.trim().length > 0 &&
    typeof obj.fitNoteMy === 'string' &&
    typeof obj.angleLabel === 'string' &&
    typeof obj.generatedAt === 'string'
  );
}

function toStylePromptVersion(entry: SavedStylePromptEntry | SavedStylePromptVersion): SavedStylePromptVersion {
  const prompt = entry.prompt.trim();
  const generatedAt = entry.generatedAt || new Date().toISOString();
  const id =
    typeof entry.id === 'string' && entry.id.trim()
      ? entry.id.trim().slice(0, 96)
      : makeStableVersionId('sp', generatedAt, prompt);
  return {
    id,
    prompt,
    fitNoteMy: entry.fitNoteMy,
    angleLabel: entry.angleLabel,
    generatedAt,
    ...(typeof entry.customNote === 'string' && entry.customNote.trim()
      ? { customNote: entry.customNote.trim().slice(0, 240) }
      : {}),
  };
}

export function getStylePromptVersions(
  entry?: SavedStylePromptEntry | null
): SavedStylePromptVersion[] {
  if (!entry || !isValidSavedStylePromptBase(entry)) return [];
  const rawList: SavedStylePromptVersion[] = [toStylePromptVersion(entry)];
  if (Array.isArray(entry.previousVersions)) {
    for (const item of entry.previousVersions) {
      if (isValidSavedStylePromptBase(item)) {
        rawList.push(toStylePromptVersion(item));
      }
    }
  }
  const byKey = new Map<string, SavedStylePromptVersion>();
  for (const v of rawList) {
    const contentKey = `${v.prompt}::${v.generatedAt}`;
    if (!byKey.has(v.id) && !byKey.has(contentKey)) {
      byKey.set(v.id, v);
      byKey.set(contentKey, v);
    }
  }
  const unique = Array.from(new Set(byKey.values()));
  unique.sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt));
  return unique.slice(0, MAX_SAVED_VERSIONS_PER_ITEM);
}

function buildStylePromptEntryFromVersions(
  versions: SavedStylePromptVersion[]
): SavedStylePromptEntry | null {
  if (versions.length === 0) return null;
  const [latest, ...rest] = versions;
  return {
    id: latest.id,
    prompt: latest.prompt,
    fitNoteMy: latest.fitNoteMy,
    angleLabel: latest.angleLabel,
    generatedAt: latest.generatedAt,
    ...(latest.customNote ? { customNote: latest.customNote } : {}),
    ...(rest.length > 0 ? { previousVersions: rest } : {}),
  };
}

export function mergeStylePromptEntries(
  existing: SavedStylePromptEntry | undefined,
  incoming: SavedStylePromptEntry | undefined
): SavedStylePromptEntry | undefined {
  if (!existing && !incoming) return undefined;
  const combined = [
    ...(incoming ? getStylePromptVersions(incoming) : []),
    ...(existing ? getStylePromptVersions(existing) : []),
  ];
  const deduped: SavedStylePromptVersion[] = [];
  const seenIds = new Set<string>();
  const seenContent = new Set<string>();
  for (const item of combined) {
    const contentKey = `${item.prompt}::${item.generatedAt}`;
    if (seenIds.has(item.id) || seenContent.has(contentKey)) continue;
    seenIds.add(item.id);
    seenContent.add(contentKey);
    deduped.push(item);
  }
  deduped.sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt));
  return buildStylePromptEntryFromVersions(deduped.slice(0, MAX_SAVED_VERSIONS_PER_ITEM)) ?? undefined;
}

export function sanitizeStylePromptsCache(
  raw: unknown
): Record<string, ProductStylePromptsMap> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, ProductStylePromptsMap> = {};
  for (const [productId, styleMap] of Object.entries(raw as Record<string, unknown>)) {
    if (!productId || !styleMap || typeof styleMap !== 'object' || Array.isArray(styleMap)) {
      continue;
    }
    const cleanStyles: ProductStylePromptsMap = {};
    for (const [styleId, entry] of Object.entries(styleMap as Record<string, unknown>)) {
      if (!styleId || !isValidSavedStylePromptBase(entry)) continue;
      const built = buildStylePromptEntryFromVersions(getStylePromptVersions(entry));
      if (built) {
        cleanStyles[styleId] = built;
      }
    }
    if (Object.keys(cleanStyles).length > 0) {
      result[productId] = cleanStyles;
    }
  }
  return result;
}

export function loadStylePromptsCache(): Record<string, ProductStylePromptsMap> {
  try {
    const raw = localStorage.getItem(STYLE_PROMPTS_KEY);
    if (!raw) return {};
    return sanitizeStylePromptsCache(JSON.parse(raw));
  } catch {
    return {};
  }
}

export function persistStylePromptsCache(
  cache: Record<string, ProductStylePromptsMap>
): void {
  const clean = sanitizeStylePromptsCache(cache);
  void writeStudioPromptsIdb('style_prompts', clean);
  try {
    localStorage.setItem(STYLE_PROMPTS_KEY, JSON.stringify(clean));
  } catch {
    const entries = Object.entries(clean)
      .sort((a, b) => {
        const latestA = Math.max(0, ...Object.values(a[1]).map((e) => parseIsoMs(e.generatedAt)));
        const latestB = Math.max(0, ...Object.values(b[1]).map((e) => parseIsoMs(e.generatedAt)));
        return latestB - latestA;
      })
      .slice(0, 120);
    try {
      localStorage.setItem(STYLE_PROMPTS_KEY, JSON.stringify(Object.fromEntries(entries)));
    } catch {
      // Ignore gracefully — IndexedDB mirror still holds the full cache
    }
  }
}

export function getStylePromptsForProduct(productId: string): ProductStylePromptsMap {
  if (!productId) return {};
  const cache = loadStylePromptsCache();
  return cache[productId] ?? {};
}

export function saveStylePromptForProduct(
  productId: string,
  styleId: string,
  entry: SavedStylePromptEntry
): ProductStylePromptsMap {
  const cache = loadStylePromptsCache();
  const currentForProduct = cache[productId] ?? {};
  const mergedEntry = mergeStylePromptEntries(currentForProduct[styleId], entry) ?? entry;
  const nextForProduct: ProductStylePromptsMap = {
    ...currentForProduct,
    [styleId]: mergedEntry,
  };
  cache[productId] = nextForProduct;
  persistStylePromptsCache(cache);
  return nextForProduct;
}

export function deleteStylePromptVersionForProduct(
  productId: string,
  styleId: string,
  versionId: string
): ProductStylePromptsMap {
  const cache = loadStylePromptsCache();
  const currentForProduct = { ...(cache[productId] ?? {}) };
  const existing = currentForProduct[styleId];
  if (!existing) return currentForProduct;
  const remaining = getStylePromptVersions(existing).filter((v) => v.id !== versionId);
  const rebuilt = buildStylePromptEntryFromVersions(remaining);
  if (rebuilt) {
    currentForProduct[styleId] = rebuilt;
  } else {
    delete currentForProduct[styleId];
  }
  if (Object.keys(currentForProduct).length > 0) {
    cache[productId] = currentForProduct;
  } else {
    delete cache[productId];
  }
  persistStylePromptsCache(cache);
  return currentForProduct;
}

export function getVisualProductionSheetVersions(
  idea?: DeepVideoIdeaBlueprint | null
): AiVisualProductionSheet[] {
  if (!idea) return [];
  const list: AiVisualProductionSheet[] = [];
  if (idea.visualProductionSheet?.id) {
    list.push(idea.visualProductionSheet);
  }
  if (Array.isArray(idea.visualProductionSheetHistory)) {
    for (const sheet of idea.visualProductionSheetHistory) {
      if (sheet?.id) {
        list.push(sheet);
      }
    }
  }
  const byId = new Map<string, AiVisualProductionSheet>();
  for (const sheet of list) {
    const prev = byId.get(sheet.id);
    if (!prev || parseIsoMs(sheet.generatedAt) >= parseIsoMs(prev.generatedAt)) {
      byId.set(sheet.id, sheet);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt))
    .slice(0, MAX_SAVED_VERSIONS_PER_ITEM);
}

export function getSavedSeoPacks(
  analysis?: ProductAiAnalysis | null
): ProductTikTokSeoPack[] {
  if (!analysis) return [];
  const list: ProductTikTokSeoPack[] = [];
  if (analysis.tiktokSeoPack?.id) {
    list.push(analysis.tiktokSeoPack);
  }
  if (Array.isArray(analysis.savedSeoPacks)) {
    for (const pack of analysis.savedSeoPacks) {
      if (pack?.id) {
        list.push(pack);
      }
    }
  }
  const byId = new Map<string, ProductTikTokSeoPack>();
  for (const pack of list) {
    const prev = byId.get(pack.id);
    if (!prev || parseIsoMs(pack.generatedAt) >= parseIsoMs(prev.generatedAt)) {
      byId.set(pack.id, pack);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt))
    .slice(0, MAX_SAVED_VERSIONS_PER_ITEM);
}

function mergeSingleDeepIdea(
  a?: DeepVideoIdeaBlueprint,
  b?: DeepVideoIdeaBlueprint
): DeepVideoIdeaBlueprint | undefined {
  if (!a) return b;
  if (!b) return a;
  if (a.id === b.id) {
    const mergedSheets = getVisualProductionSheetVersions({
      ...a,
      visualProductionSheet: a.visualProductionSheet ?? b.visualProductionSheet,
      visualProductionSheetHistory: [
        ...getVisualProductionSheetVersions(a),
        ...getVisualProductionSheetVersions(b),
      ],
    });
    const bestSheet = mergedSheets[0];
    const base = parseIsoMs(b.createdAt) > parseIsoMs(a.createdAt) ? b : a;
    return bestSheet
      ? {
          ...base,
          visualProductionSheet: bestSheet,
          ...(mergedSheets.length > 0 ? { visualProductionSheetHistory: mergedSheets } : {}),
        }
      : base;
  }
  const msA = Math.max(parseIsoMs(a.createdAt), parseIsoMs(a.visualProductionSheet?.generatedAt));
  const msB = Math.max(parseIsoMs(b.createdAt), parseIsoMs(b.visualProductionSheet?.generatedAt));
  return msB > msA ? b : a;
}

export function mergeSingleProductAnalysis(
  local: ProductAiAnalysis | undefined,
  incoming: ProductAiAnalysis | undefined
): ProductAiAnalysis | undefined {
  if (!local) return incoming;
  if (!incoming) return local;

  const base =
    parseIsoMs(incoming.analyzedAt) > parseIsoMs(local.analyzedAt) ? incoming : local;

  const currentIdea = mergeSingleDeepIdea(local.currentIdea, incoming.currentIdea);

  const savedById = new Map<string, DeepVideoIdeaBlueprint>();
  const allSavedCandidates: DeepVideoIdeaBlueprint[] = [
    ...(local.savedIdeas ?? []),
    ...(incoming.savedIdeas ?? []),
    ...(local.currentIdea ? [local.currentIdea] : []),
    ...(incoming.currentIdea ? [incoming.currentIdea] : []),
  ];
  for (const idea of allSavedCandidates) {
    if (!idea?.id) continue;
    const existing = savedById.get(idea.id);
    savedById.set(idea.id, mergeSingleDeepIdea(existing, idea) ?? idea);
  }
  const mergedSavedIdeas = Array.from(savedById.values()).sort(
    (x, y) => parseIsoMs(y.createdAt) - parseIsoMs(x.createdAt)
  );

  const mergedSeoPacks = getSavedSeoPacks({
    ...base,
    tiktokSeoPack: local.tiktokSeoPack ?? incoming.tiktokSeoPack,
    savedSeoPacks: [...getSavedSeoPacks(local), ...getSavedSeoPacks(incoming)],
  });
  const tiktokSeoPack = mergedSeoPacks[0];

  return {
    ...base,
    ...(currentIdea ? { currentIdea } : {}),
    ...(mergedSavedIdeas.length > 0 ? { savedIdeas: mergedSavedIdeas } : {}),
    ...(tiktokSeoPack ? { tiktokSeoPack } : {}),
    ...(mergedSeoPacks.length > 0 ? { savedSeoPacks: mergedSeoPacks } : {}),
  };
}

export function mergeProductAnalysisRecords(
  local: Record<string, ProductAiAnalysis>,
  incoming: Record<string, ProductAiAnalysis>
): Record<string, ProductAiAnalysis> {
  const merged: Record<string, ProductAiAnalysis> = { ...local };
  for (const [productId, inc] of Object.entries(incoming)) {
    if (!productId || !inc) continue;
    const combined = mergeSingleProductAnalysis(merged[productId], inc);
    if (combined) {
      merged[productId] = combined;
    }
  }
  return merged;
}

export function mergeIdeaPlansCaches(
  local: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>,
  incoming: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>
): Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>> {
  const merged: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>> = { ...local };
  for (const [productId, incPlans] of Object.entries(incoming)) {
    if (!productId || !incPlans) continue;
    const curPlans = { ...(merged[productId] ?? {}) };
    for (const idx of [0, 1, 2] as const) {
      const a = curPlans[idx];
      const b = incPlans[idx];
      if (!b) continue;
      if (!a || parseIsoMs(b.createdAt) > parseIsoMs(a.createdAt)) {
        curPlans[idx] = b;
      }
    }
    if (Object.keys(curPlans).length > 0) {
      merged[productId] = curPlans;
    }
  }
  return merged;
}

export function mergeStylePromptsCaches(
  local: Record<string, ProductStylePromptsMap>,
  incoming: Record<string, ProductStylePromptsMap>
): Record<string, ProductStylePromptsMap> {
  const cleanLocal = sanitizeStylePromptsCache(local);
  const cleanIncoming = sanitizeStylePromptsCache(incoming);
  const merged: Record<string, ProductStylePromptsMap> = { ...cleanLocal };
  for (const [productId, incStyles] of Object.entries(cleanIncoming)) {
    const curStyles = { ...(merged[productId] ?? {}) };
    for (const [styleId, incEntry] of Object.entries(incStyles)) {
      const combined = mergeStylePromptEntries(curStyles[styleId], incEntry);
      if (combined) {
        curStyles[styleId] = combined;
      }
    }
    if (Object.keys(curStyles).length > 0) {
      merged[productId] = curStyles;
    }
  }
  return merged;
}

// Active Product Studio Session Persistence (survives browser reloads right inside Studio)
export type PersistedStudioSubpage =
  | 'data'
  | 'ideas'
  | 'seo'
  | 'prompt_generator'
  | 'voiceover'
  | 'on_screen_text';

export interface PersistedStudioSession {
  product: ProductItem;
  subpage: PersistedStudioSubpage;
  returnTab: 'discover' | 'rank_board' | 'history';
  cameFromHistory: boolean;
  updatedAt: string;
}

export function loadStudioSession(): PersistedStudioSession | null {
  try {
    const raw = localStorage.getItem(STUDIO_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedStudioSession>;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !parsed.product ||
      typeof parsed.product !== 'object' ||
      typeof parsed.product.id !== 'string' ||
      !parsed.product.id.trim()
    ) {
      return null;
    }
    const validSubpages: PersistedStudioSubpage[] = [
      'data',
      'ideas',
      'seo',
      'prompt_generator',
      'voiceover',
      'on_screen_text',
    ];
    const validReturns: Array<'discover' | 'rank_board' | 'history'> = [
      'discover',
      'rank_board',
      'history',
    ];
    return {
      product: parsed.product as ProductItem,
      subpage: validSubpages.includes(parsed.subpage as PersistedStudioSubpage)
        ? (parsed.subpage as PersistedStudioSubpage)
        : 'data',
      returnTab: validReturns.includes(parsed.returnTab as 'discover' | 'rank_board' | 'history')
        ? (parsed.returnTab as 'discover' | 'rank_board' | 'history')
        : 'discover',
      cameFromHistory: Boolean(parsed.cameFromHistory),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveStudioSession(session: PersistedStudioSession): void {
  try {
    // Store compact product copy (hydrated live from caches on restore)
    const compactProduct: ProductItem = {
      ...session.product,
      ...(session.product.imageUrls && session.product.imageUrls.length > 6
        ? { imageUrls: session.product.imageUrls.slice(0, 6) }
        : {}),
    };
    localStorage.setItem(
      STUDIO_SESSION_KEY,
      JSON.stringify({
        ...session,
        product: compactProduct,
        updatedAt: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearStudioSession(): void {
  try {
    localStorage.removeItem(STUDIO_SESSION_KEY);
  } catch {
    // Ignore gracefully
  }
}

// Per-product Prompt Generator UI state (selected style + optional note + chosen reference image index)
export interface PersistedPromptGeneratorUiState {
  selectedStyleId?: string;
  customNote?: string;
  selectedProductImageIdx?: number;
}

export function loadPromptGeneratorUiState(
  productId: string
): PersistedPromptGeneratorUiState | null {
  if (!productId) return null;
  try {
    const raw = localStorage.getItem(PROMPT_GEN_UI_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, PersistedPromptGeneratorUiState>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const entry = parsed[productId];
    return entry && typeof entry === 'object' ? entry : null;
  } catch {
    return null;
  }
}

export function savePromptGeneratorUiState(
  productId: string,
  state: PersistedPromptGeneratorUiState
): void {
  if (!productId) return;
  try {
    const raw = localStorage.getItem(PROMPT_GEN_UI_KEY);
    const current: Record<string, PersistedPromptGeneratorUiState> =
      raw && typeof JSON.parse(raw) === 'object' ? JSON.parse(raw) : {};
    current[productId] = state;
    const entries = Object.entries(current).slice(-80);
    localStorage.setItem(PROMPT_GEN_UI_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore gracefully
  }
}

// Per-product Voiceover Scripts & UI State persistence (3-layer + non-destructive version history)
function isValidSavedVoiceoverBase(value: unknown): value is SavedVoiceoverScriptEntry {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.styleId === 'string' &&
    typeof obj.scriptMy === 'string' &&
    obj.scriptMy.trim().length > 0 &&
    typeof obj.ttsStyleInstruction === 'string' &&
    typeof obj.suggestedVoiceName === 'string' &&
    typeof obj.generatedAt === 'string'
  );
}

function toVoiceoverScriptVersion(
  entry: SavedVoiceoverScriptEntry | SavedVoiceoverScriptVersion
): SavedVoiceoverScriptVersion {
  const scriptMy = entry.scriptMy.trim();
  const generatedAt = entry.generatedAt || new Date().toISOString();
  const id =
    typeof entry.id === 'string' && entry.id.trim()
      ? entry.id.trim().slice(0, 96)
      : makeStableVersionId('vo', generatedAt, scriptMy);
  return {
    id,
    styleId: entry.styleId,
    styleName: entry.styleName || entry.styleId,
    duration:
      entry.duration === 'short_10s' || entry.duration === 'full_30s'
        ? entry.duration
        : 'standard_15s',
    scriptMy,
    ttsStyleInstruction: entry.ttsStyleInstruction.trim(),
    suggestedVoiceName: entry.suggestedVoiceName.trim(),
    suggestedVoiceCharacterEn: entry.suggestedVoiceCharacterEn || '',
    suggestedVoiceReasonMy: entry.suggestedVoiceReasonMy || '',
    alternativeVoiceName: entry.alternativeVoiceName || '',
    alternativeVoiceCharacterEn: entry.alternativeVoiceCharacterEn || '',
    suggestedTemperature:
      typeof entry.suggestedTemperature === 'number' && Number.isFinite(entry.suggestedTemperature)
        ? entry.suggestedTemperature
        : 1.0,
    expressionNotesMy: entry.expressionNotesMy || '',
    estimatedSeconds:
      typeof entry.estimatedSeconds === 'number' && Number.isFinite(entry.estimatedSeconds)
        ? entry.estimatedSeconds
        : 15,
    generatedAt,
    ...(typeof entry.customNote === 'string' && entry.customNote.trim()
      ? { customNote: entry.customNote.trim().slice(0, 240) }
      : {}),
  };
}

export function getVoiceoverScriptVersions(
  entry?: SavedVoiceoverScriptEntry | null
): SavedVoiceoverScriptVersion[] {
  if (!entry || !isValidSavedVoiceoverBase(entry)) return [];
  const rawList: SavedVoiceoverScriptVersion[] = [toVoiceoverScriptVersion(entry)];
  if (Array.isArray(entry.previousVersions)) {
    for (const item of entry.previousVersions) {
      if (isValidSavedVoiceoverBase(item)) {
        rawList.push(toVoiceoverScriptVersion(item));
      }
    }
  }
  const deduped: SavedVoiceoverScriptVersion[] = [];
  const seenIds = new Set<string>();
  const seenContent = new Set<string>();
  for (const v of rawList) {
    const contentKey = `${v.scriptMy}::${v.generatedAt}`;
    if (seenIds.has(v.id) || seenContent.has(contentKey)) continue;
    seenIds.add(v.id);
    seenContent.add(contentKey);
    deduped.push(v);
  }
  deduped.sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt));
  return deduped.slice(0, MAX_SAVED_VERSIONS_PER_ITEM);
}

function buildVoiceoverEntryFromVersions(
  versions: SavedVoiceoverScriptVersion[]
): SavedVoiceoverScriptEntry | null {
  if (versions.length === 0) return null;
  const [latest, ...rest] = versions;
  return {
    ...latest,
    ...(rest.length > 0 ? { previousVersions: rest } : {}),
  };
}

export function mergeVoiceoverScriptEntries(
  existing: SavedVoiceoverScriptEntry | undefined,
  incoming: SavedVoiceoverScriptEntry | undefined
): SavedVoiceoverScriptEntry | undefined {
  if (!existing && !incoming) return undefined;
  const combined = [
    ...(incoming ? getVoiceoverScriptVersions(incoming) : []),
    ...(existing ? getVoiceoverScriptVersions(existing) : []),
  ];
  const deduped: SavedVoiceoverScriptVersion[] = [];
  const seenIds = new Set<string>();
  const seenContent = new Set<string>();
  for (const v of combined) {
    const contentKey = `${v.scriptMy}::${v.generatedAt}`;
    if (seenIds.has(v.id) || seenContent.has(contentKey)) continue;
    seenIds.add(v.id);
    seenContent.add(contentKey);
    deduped.push(v);
  }
  deduped.sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt));
  return buildVoiceoverEntryFromVersions(deduped.slice(0, MAX_SAVED_VERSIONS_PER_ITEM)) ?? undefined;
}

export function sanitizeVoiceoverScriptsCache(
  raw: unknown
): Record<string, ProductVoiceoverScriptsMap> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, ProductVoiceoverScriptsMap> = {};
  for (const [productId, styleMap] of Object.entries(raw as Record<string, unknown>)) {
    if (!productId || !styleMap || typeof styleMap !== 'object' || Array.isArray(styleMap)) {
      continue;
    }
    const cleanStyles: ProductVoiceoverScriptsMap = {};
    for (const [styleId, entry] of Object.entries(styleMap as Record<string, unknown>)) {
      if (!styleId || !isValidSavedVoiceoverBase(entry)) continue;
      const built = buildVoiceoverEntryFromVersions(getVoiceoverScriptVersions(entry));
      if (built) {
        cleanStyles[styleId] = built;
      }
    }
    if (Object.keys(cleanStyles).length > 0) {
      result[productId] = cleanStyles;
    }
  }
  return result;
}

export function loadVoiceoverScriptsCache(): Record<string, ProductVoiceoverScriptsMap> {
  try {
    const raw = localStorage.getItem(VOICEOVER_SCRIPTS_KEY);
    if (!raw) return {};
    return sanitizeVoiceoverScriptsCache(JSON.parse(raw));
  } catch {
    return {};
  }
}

export function persistVoiceoverScriptsCache(
  cache: Record<string, ProductVoiceoverScriptsMap>
): void {
  const clean = sanitizeVoiceoverScriptsCache(cache);
  void writeStudioPromptsIdb('voiceover_scripts', clean);
  try {
    localStorage.setItem(VOICEOVER_SCRIPTS_KEY, JSON.stringify(clean));
  } catch {
    const entries = Object.entries(clean)
      .sort((a, b) => {
        const latestA = Math.max(0, ...Object.values(a[1]).map((e) => parseIsoMs(e.generatedAt)));
        const latestB = Math.max(0, ...Object.values(b[1]).map((e) => parseIsoMs(e.generatedAt)));
        return latestB - latestA;
      })
      .slice(0, 120);
    try {
      localStorage.setItem(VOICEOVER_SCRIPTS_KEY, JSON.stringify(Object.fromEntries(entries)));
    } catch {
      // Ignore gracefully — IndexedDB mirror still holds the full cache
    }
  }
}

export function mergeVoiceoverScriptsCaches(
  local: Record<string, ProductVoiceoverScriptsMap>,
  incoming: Record<string, ProductVoiceoverScriptsMap>
): Record<string, ProductVoiceoverScriptsMap> {
  const cleanLocal = sanitizeVoiceoverScriptsCache(local);
  const cleanIncoming = sanitizeVoiceoverScriptsCache(incoming);
  const merged: Record<string, ProductVoiceoverScriptsMap> = { ...cleanLocal };
  for (const [productId, incStyles] of Object.entries(cleanIncoming)) {
    const curStyles = { ...(merged[productId] ?? {}) };
    for (const [styleId, incEntry] of Object.entries(incStyles)) {
      const combined = mergeVoiceoverScriptEntries(curStyles[styleId], incEntry);
      if (combined) {
        curStyles[styleId] = combined;
      }
    }
    if (Object.keys(curStyles).length > 0) {
      merged[productId] = curStyles;
    }
  }
  return merged;
}

export function getVoiceoverScriptsForProduct(productId: string): ProductVoiceoverScriptsMap {
  if (!productId) return {};
  const cache = loadVoiceoverScriptsCache();
  return cache[productId] ?? {};
}

export function saveVoiceoverScriptForProduct(
  productId: string,
  styleId: string,
  entry: SavedVoiceoverScriptEntry
): ProductVoiceoverScriptsMap {
  if (!productId || !styleId) return {};
  const cache = loadVoiceoverScriptsCache();
  const currentForProduct = cache[productId] ?? {};
  const mergedEntry = mergeVoiceoverScriptEntries(currentForProduct[styleId], entry) ?? entry;
  const nextForProduct: ProductVoiceoverScriptsMap = {
    ...currentForProduct,
    [styleId]: mergedEntry,
  };
  cache[productId] = nextForProduct;
  persistVoiceoverScriptsCache(cache);
  return nextForProduct;
}

export function deleteVoiceoverScriptVersionForProduct(
  productId: string,
  styleId: string,
  versionId: string
): ProductVoiceoverScriptsMap {
  if (!productId || !styleId) return {};
  const cache = loadVoiceoverScriptsCache();
  const currentForProduct = { ...(cache[productId] ?? {}) };
  const existing = currentForProduct[styleId];
  if (!existing) return currentForProduct;
  const remaining = getVoiceoverScriptVersions(existing).filter((v) => v.id !== versionId);
  const rebuilt = buildVoiceoverEntryFromVersions(remaining);
  if (rebuilt) {
    currentForProduct[styleId] = rebuilt;
  } else {
    delete currentForProduct[styleId];
  }
  if (Object.keys(currentForProduct).length > 0) {
    cache[productId] = currentForProduct;
  } else {
    delete cache[productId];
  }
  persistVoiceoverScriptsCache(cache);
  return currentForProduct;
}

export interface PersistedVoiceoverUiState {
  selectedStyleId?: string;
  duration?: 'short_10s' | 'standard_15s' | 'full_30s';
  includePrice?: boolean;
  customNote?: string;
}

export function loadVoiceoverUiState(productId: string): PersistedVoiceoverUiState | null {
  if (!productId) return null;
  try {
    const raw = localStorage.getItem(VOICEOVER_UI_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, PersistedVoiceoverUiState>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const entry = parsed[productId];
    return entry && typeof entry === 'object' ? entry : null;
  } catch {
    return null;
  }
}

export function saveVoiceoverUiState(
  productId: string,
  state: PersistedVoiceoverUiState
): void {
  if (!productId) return;
  try {
    const raw = localStorage.getItem(VOICEOVER_UI_KEY);
    const current: Record<string, PersistedVoiceoverUiState> =
      raw && typeof JSON.parse(raw) === 'object' ? JSON.parse(raw) : {};
    current[productId] = state;
    const entries = Object.entries(current).slice(-80);
    localStorage.setItem(VOICEOVER_UI_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore gracefully
  }
}

// Per-product On-Screen Text Sequences & UI State persistence (non-destructive version history)
function isValidSavedOnScreenTextBase(value: unknown): value is SavedOnScreenTextEntry {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.styleId === 'string' &&
    Array.isArray(obj.lines) &&
    obj.lines.length > 0 &&
    typeof obj.generatedAt === 'string'
  );
}

function toOnScreenTextVersion(
  entry: SavedOnScreenTextEntry | SavedOnScreenTextVersion
): SavedOnScreenTextVersion {
  const generatedAt = entry.generatedAt || new Date().toISOString();
  const cleanLines = entry.lines
    .filter((item) => item && typeof item.textMy === 'string' && item.textMy.trim().length > 0)
    .map((item, idx) => ({
      lineNumber: idx + 1,
      textMy: item.textMy.trim(),
      timeRange: typeof item.timeRange === 'string' && item.timeRange.trim() ? item.timeRange.trim() : `${(idx * 1.8).toFixed(1)}s–${((idx + 1) * 1.8).toFixed(1)}s`,
      ...(typeof item.sceneCueMy === 'string' && item.sceneCueMy.trim()
        ? { sceneCueMy: item.sceneCueMy.trim().slice(0, 140) }
        : {}),
    }));
  const joinedText = cleanLines.map((l) => l.textMy).join('|');
  const id =
    typeof entry.id === 'string' && entry.id.trim()
      ? entry.id.trim().slice(0, 96)
      : makeStableVersionId('ost', generatedAt, joinedText);
  return {
    id,
    styleId: entry.styleId,
    styleName: entry.styleName || entry.styleId,
    lineCount:
      entry.lineCount === 'lines_4' || entry.lineCount === 'lines_6'
        ? entry.lineCount
        : 'lines_5',
    animationMode:
      entry.animationMode === 'replace_in_place' ? 'replace_in_place' : 'stack_down',
    vibeTitleMy: typeof entry.vibeTitleMy === 'string' ? entry.vibeTitleMy.trim() : '',
    lines: cleanLines,
    typingTipMy: typeof entry.typingTipMy === 'string' ? entry.typingTipMy.trim() : '',
    estimatedSeconds:
      typeof entry.estimatedSeconds === 'number' && Number.isFinite(entry.estimatedSeconds)
        ? entry.estimatedSeconds
        : Math.round(cleanLines.length * 1.8),
    generatedAt,
    ...(typeof entry.customNote === 'string' && entry.customNote.trim()
      ? { customNote: entry.customNote.trim().slice(0, 260) }
      : {}),
  };
}

export function getOnScreenTextVersions(
  entry?: SavedOnScreenTextEntry | null
): SavedOnScreenTextVersion[] {
  if (!entry || !isValidSavedOnScreenTextBase(entry)) return [];
  const rawList: SavedOnScreenTextVersion[] = [toOnScreenTextVersion(entry)];
  if (Array.isArray(entry.previousVersions)) {
    for (const item of entry.previousVersions) {
      if (isValidSavedOnScreenTextBase(item)) {
        rawList.push(toOnScreenTextVersion(item));
      }
    }
  }
  const deduped: SavedOnScreenTextVersion[] = [];
  const seenIds = new Set<string>();
  const seenContent = new Set<string>();
  for (const v of rawList) {
    if (v.lines.length === 0) continue;
    const contentKey = `${v.lines.map((l) => l.textMy).join('|')}::${v.generatedAt}`;
    if (seenIds.has(v.id) || seenContent.has(contentKey)) continue;
    seenIds.add(v.id);
    seenContent.add(contentKey);
    deduped.push(v);
  }
  deduped.sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt));
  return deduped.slice(0, MAX_SAVED_VERSIONS_PER_ITEM);
}

function buildOnScreenTextEntryFromVersions(
  versions: SavedOnScreenTextVersion[]
): SavedOnScreenTextEntry | null {
  if (versions.length === 0) return null;
  const [latest, ...rest] = versions;
  return {
    ...latest,
    ...(rest.length > 0 ? { previousVersions: rest } : {}),
  };
}

export function mergeOnScreenTextEntries(
  existing: SavedOnScreenTextEntry | undefined,
  incoming: SavedOnScreenTextEntry | undefined
): SavedOnScreenTextEntry | undefined {
  if (!existing && !incoming) return undefined;
  const combined = [
    ...(incoming ? getOnScreenTextVersions(incoming) : []),
    ...(existing ? getOnScreenTextVersions(existing) : []),
  ];
  const deduped: SavedOnScreenTextVersion[] = [];
  const seenIds = new Set<string>();
  const seenContent = new Set<string>();
  for (const v of combined) {
    const contentKey = `${v.lines.map((l) => l.textMy).join('|')}::${v.generatedAt}`;
    if (seenIds.has(v.id) || seenContent.has(contentKey)) continue;
    seenIds.add(v.id);
    seenContent.add(contentKey);
    deduped.push(v);
  }
  deduped.sort((a, b) => parseIsoMs(b.generatedAt) - parseIsoMs(a.generatedAt));
  return buildOnScreenTextEntryFromVersions(deduped.slice(0, MAX_SAVED_VERSIONS_PER_ITEM)) ?? undefined;
}

export function sanitizeOnScreenTextsCache(
  raw: unknown
): Record<string, ProductOnScreenTextsMap> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, ProductOnScreenTextsMap> = {};
  for (const [productId, styleMap] of Object.entries(raw as Record<string, unknown>)) {
    if (!productId || !styleMap || typeof styleMap !== 'object' || Array.isArray(styleMap)) {
      continue;
    }
    const cleanStyles: ProductOnScreenTextsMap = {};
    for (const [styleId, entry] of Object.entries(styleMap as Record<string, unknown>)) {
      if (!styleId || !isValidSavedOnScreenTextBase(entry)) continue;
      const built = buildOnScreenTextEntryFromVersions(getOnScreenTextVersions(entry));
      if (built) {
        cleanStyles[styleId] = built;
      }
    }
    if (Object.keys(cleanStyles).length > 0) {
      result[productId] = cleanStyles;
    }
  }
  return result;
}

export function loadOnScreenTextsCache(): Record<string, ProductOnScreenTextsMap> {
  try {
    const raw = localStorage.getItem(ON_SCREEN_TEXTS_KEY);
    if (!raw) return {};
    return sanitizeOnScreenTextsCache(JSON.parse(raw));
  } catch {
    return {};
  }
}

export function persistOnScreenTextsCache(
  cache: Record<string, ProductOnScreenTextsMap>
): void {
  const clean = sanitizeOnScreenTextsCache(cache);
  void writeStudioPromptsIdb('on_screen_texts', clean);
  try {
    localStorage.setItem(ON_SCREEN_TEXTS_KEY, JSON.stringify(clean));
  } catch {
    const entries = Object.entries(clean)
      .sort((a, b) => {
        const latestA = Math.max(0, ...Object.values(a[1]).map((e) => parseIsoMs(e.generatedAt)));
        const latestB = Math.max(0, ...Object.values(b[1]).map((e) => parseIsoMs(e.generatedAt)));
        return latestB - latestA;
      })
      .slice(0, 120);
    try {
      localStorage.setItem(ON_SCREEN_TEXTS_KEY, JSON.stringify(Object.fromEntries(entries)));
    } catch {
      // Ignore gracefully — IndexedDB mirror still holds the full cache
    }
  }
}

export function mergeOnScreenTextsCaches(
  base: Record<string, ProductOnScreenTextsMap>,
  incoming: Record<string, ProductOnScreenTextsMap>
): Record<string, ProductOnScreenTextsMap> {
  const merged: Record<string, ProductOnScreenTextsMap> = { ...base };
  for (const [productId, incomingStyles] of Object.entries(incoming)) {
    const existingStyles = merged[productId] ?? {};
    const nextStyles: ProductOnScreenTextsMap = { ...existingStyles };
    for (const [styleId, incomingEntry] of Object.entries(incomingStyles)) {
      const mergedEntry = mergeOnScreenTextEntries(existingStyles[styleId], incomingEntry);
      if (mergedEntry) {
        nextStyles[styleId] = mergedEntry;
      }
    }
    if (Object.keys(nextStyles).length > 0) {
      merged[productId] = nextStyles;
    }
  }
  return merged;
}

export function getOnScreenTextsForProduct(productId: string): ProductOnScreenTextsMap {
  if (!productId) return {};
  const cache = loadOnScreenTextsCache();
  return cache[productId] ?? {};
}

export function saveOnScreenTextForProduct(
  productId: string,
  styleId: string,
  entry: SavedOnScreenTextEntry
): ProductOnScreenTextsMap {
  if (!productId || !styleId) return {};
  const cache = loadOnScreenTextsCache();
  const currentForProduct = cache[productId] ?? {};
  const mergedEntry = mergeOnScreenTextEntries(currentForProduct[styleId], entry) ?? entry;
  const nextForProduct: ProductOnScreenTextsMap = {
    ...currentForProduct,
    [styleId]: mergedEntry,
  };
  cache[productId] = nextForProduct;
  persistOnScreenTextsCache(cache);
  return nextForProduct;
}

export function deleteOnScreenTextVersionForProduct(
  productId: string,
  styleId: string,
  versionId: string
): ProductOnScreenTextsMap {
  if (!productId || !styleId) return {};
  const cache = loadOnScreenTextsCache();
  const currentForProduct = { ...(cache[productId] ?? {}) };
  const existing = currentForProduct[styleId];
  if (!existing) return currentForProduct;
  const remaining = getOnScreenTextVersions(existing).filter((v) => v.id !== versionId);
  const rebuilt = buildOnScreenTextEntryFromVersions(remaining);
  if (rebuilt) {
    currentForProduct[styleId] = rebuilt;
  } else {
    delete currentForProduct[styleId];
  }
  if (Object.keys(currentForProduct).length > 0) {
    cache[productId] = currentForProduct;
  } else {
    delete cache[productId];
  }
  persistOnScreenTextsCache(cache);
  return currentForProduct;
}

export interface PersistedOnScreenTextUiState {
  selectedStyleId?: string;
  lineCount?: 'lines_4' | 'lines_5' | 'lines_6';
  animationMode?: 'stack_down' | 'replace_in_place';
  customNote?: string;
}

export function loadOnScreenTextUiState(productId: string): PersistedOnScreenTextUiState | null {
  if (!productId) return null;
  try {
    const raw = localStorage.getItem(ON_SCREEN_TEXT_UI_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, PersistedOnScreenTextUiState>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const entry = parsed[productId];
    return entry && typeof entry === 'object' ? entry : null;
  } catch {
    return null;
  }
}

export function saveOnScreenTextUiState(
  productId: string,
  state: PersistedOnScreenTextUiState
): void {
  if (!productId) return;
  try {
    const raw = localStorage.getItem(ON_SCREEN_TEXT_UI_KEY);
    const current: Record<string, PersistedOnScreenTextUiState> =
      raw && typeof JSON.parse(raw) === 'object' ? JSON.parse(raw) : {};
    current[productId] = state;
    const entries = Object.entries(current).slice(-80);
    localStorage.setItem(ON_SCREEN_TEXT_UI_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore gracefully
  }
}







