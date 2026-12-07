import 'dotenv/config';
import express from 'express';
import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import type {
  AiVisualProductionSheet,
  CreatorRankBoardSnapshot,
  DeepVideoIdeaBlueprint,
  KalodataCategoryItem,
  ProductAiAnalysis,
  ProductItem,
  ProductStylePromptsMap,
  ProductTikTokSeoPack,
  ProductVoiceoverScriptsMap,
  RankBoardSnapshot,
  RecentSearchEntry,
  SavedStylePromptEntry,
  SavedStylePromptVersion,
  SavedVoiceoverScriptEntry,
  SavedVoiceoverScriptVersion,
  VideoAdPlan,
  VideoIdeaConcept,
  VideoIdeaIndex,
  VideoIdeasStrategyPack,
} from './src/types.ts';
import {
  clearSessionKalodataKey,
  enrichSingleKalodataProduct,
  fetchKalodataCreatorDetail,
  fetchKalodataCreditBalance,
  fetchKalodataLiveCategories,
  getCachedKalodataStatus,
  KalodataApiError,
  locateKalodataCreatorExactRank,
  OFFICIAL_TH_CATEGORIES,
  sanitizeKalodataErrorText,
  verifyAndConnectKalodataKey,
} from './server/kalodata.ts';
import {
  analyzeProductWithAi,
  explainExistingProducts,
  generateIdeaVideoPlan,
  generateTikTokSeoPackWithAi,
  generateVisualProductionSheetWithAi,
  searchSilentVisualProducts,
  syncThailandCreatorRankBoard,
  syncThailandRankBoard,
  translateProductTitle,
} from './server/productService.ts';
import { sanitizeProductPayloadForAi } from './server/productSanitizer.ts';
import {
  generateVoiceoverScriptWithAi,
  isValidVoiceoverDuration,
  isValidVoiceoverStyleId,
} from './server/voiceoverScriptService.ts';
import {
  generateOnScreenTextWithAi,
  isValidOnScreenTextAnimationMode,
  isValidOnScreenTextLineCountId,
  isValidOnScreenTextStyleId,
} from './server/onScreenTextService.ts';
import {
  generateCategoryRandomPromptWithAi,
  generateCustomStylePromptWithAi,
  isValidPromptStyleCategoryId,
  isValidPromptStyleId,
} from './server/stylePromptService.ts';
import {
  isValidStudioPatternId,
  isValidStudioPatternStageId,
} from './src/lib/studioPatternSuggestions.ts';
import {
  downloadAllowedProductImage,
  ImageDownloadError,
  sanitizeDownloadFilename,
} from './server/imageDownload.ts';
import {
  applyLeaderboardRankCrossCheck,
  normalizeCreatorSearchQuery,
} from './src/lib/creatorRankAnalytics.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ServerRankBoardCacheFile {
  latestDateRange?: 'last7Day' | 'last30Day';
  latest?: RankBoardSnapshot;
  last7Day?: RankBoardSnapshot;
  last30Day?: RankBoardSnapshot;
}

const RANK_BOARD_CACHE_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), '.siamvisual-cache')
  : path.resolve(__dirname, '.siamvisual-cache');
const RANK_BOARD_CACHE_FILE = path.join(RANK_BOARD_CACHE_DIR, 'rank-board-latest.json');
let rankBoardServerCache: ServerRankBoardCacheFile | null = null;

function isValidServerRankBoardSnapshot(value: unknown): value is RankBoardSnapshot {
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

function compactServerRankBoardSnapshot(snapshot: RankBoardSnapshot): RankBoardSnapshot {
  const normalizedRange: 'last7Day' | 'last30Day' =
    snapshot.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
  return {
    ...snapshot,
    dateRange: normalizedRange,
    products: snapshot.products.slice(0, 100).map((p) => ({
      id: p.id,
      thaiTitle: p.thaiTitle,
      clearTitle: p.clearTitle,
      whatItIs: p.whatItIs,
      whySilentWorks: p.whySilentWorks,
      category: p.category,
      categoryLabel: p.categoryLabel,
      ...(p.kalodataCategoryId ? { kalodataCategoryId: p.kalodataCategoryId } : {}),
      shopName: p.shopName,
      priceThb: p.priceThb,
      commissionRate: p.commissionRate,
      commissionThb: p.commissionThb,
      visualTags: p.visualTags,
      ...(p.imageUrl ? { imageUrl: p.imageUrl } : {}),
      ...(p.imageUrls && p.imageUrls.length > 0 ? { imageUrls: p.imageUrls.slice(0, 3) } : {}),
      ...(p.productUrl ? { productUrl: p.productUrl } : {}),
      ...(p.kalodataMetrics ? { kalodataMetrics: p.kalodataMetrics } : {}),
      ...(p.aiEnriched ? { aiEnriched: true } : {}),
    })),
  };
}

async function readServerRankBoardCache(): Promise<ServerRankBoardCacheFile> {
  if (rankBoardServerCache) return rankBoardServerCache;
  try {
    const raw = await fs.readFile(RANK_BOARD_CACHE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as ServerRankBoardCacheFile;
    if (parsed && typeof parsed === 'object') {
      const normalized: ServerRankBoardCacheFile = {
        ...(parsed.latestDateRange === 'last7Day' || parsed.latestDateRange === 'last30Day'
          ? { latestDateRange: parsed.latestDateRange }
          : {}),
        ...(isValidServerRankBoardSnapshot(parsed.last7Day)
          ? { last7Day: { ...parsed.last7Day, dateRange: 'last7Day' } }
          : {}),
        ...(isValidServerRankBoardSnapshot(parsed.last30Day)
          ? { last30Day: { ...parsed.last30Day, dateRange: 'last30Day' } }
          : {}),
      };
      if (isValidServerRankBoardSnapshot(parsed.latest)) {
        const legacyRange: 'last7Day' | 'last30Day' =
          parsed.latest.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
        if (!normalized[legacyRange]) {
          normalized[legacyRange] = { ...parsed.latest, dateRange: legacyRange };
        }
        if (!normalized.latestDateRange) {
          normalized.latestDateRange = legacyRange;
        }
      }
      rankBoardServerCache = normalized;
      return normalized;
    }
  } catch {
    // No disk cache yet
  }
  rankBoardServerCache = {};
  return rankBoardServerCache;
}

async function writeServerRankBoardSnapshot(
  snapshot: RankBoardSnapshot,
  options?: { onlyIfNewer?: boolean }
): Promise<ServerRankBoardCacheFile> {
  try {
    const current = await readServerRankBoardCache();
    const compactSnapshot = compactServerRankBoardSnapshot(snapshot);
    const range = compactSnapshot.dateRange;
    const existing = current[range];

    if (options?.onlyIfNewer && existing) {
      const incomingMs = Date.parse(compactSnapshot.syncedAt);
      const existingMs = Date.parse(existing.syncedAt);
      if (Number.isFinite(existingMs) && (!Number.isFinite(incomingMs) || incomingMs <= existingMs)) {
        return current;
      }
    }

    const next: ServerRankBoardCacheFile = {
      ...(current.last7Day ? { last7Day: current.last7Day } : {}),
      ...(current.last30Day ? { last30Day: current.last30Day } : {}),
      [range]: compactSnapshot,
      latestDateRange: options?.onlyIfNewer
        ? current.latestDateRange ?? range
        : range,
    };
    rankBoardServerCache = next;
    await fs.mkdir(RANK_BOARD_CACHE_DIR, { recursive: true });
    await fs.writeFile(RANK_BOARD_CACHE_FILE, JSON.stringify(next), 'utf8');
    return next;
  } catch (err) {
    console.warn('Could not persist Rank Board snapshot to disk cache:', err);
    return rankBoardServerCache ?? {};
  }
}

interface ServerCreatorRankBoardCacheFile {
  latestDateRange?: 'last7Day' | 'last30Day';
  last7Day?: CreatorRankBoardSnapshot;
  last30Day?: CreatorRankBoardSnapshot;
}

const CREATOR_RANK_BOARD_CACHE_FILE = path.join(
  RANK_BOARD_CACHE_DIR,
  'creator-rank-board-latest.json'
);
let creatorRankBoardServerCache: ServerCreatorRankBoardCacheFile | null = null;

function isValidServerCreatorRankBoardSnapshot(
  value: unknown
): value is CreatorRankBoardSnapshot {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.syncedAt === 'string' &&
    Array.isArray(obj.creators) &&
    Boolean(obj.summary) &&
    typeof obj.summary === 'object'
  );
}

function compactServerCreatorRankBoardSnapshot(
  snapshot: CreatorRankBoardSnapshot
): CreatorRankBoardSnapshot {
  const normalizedRange: 'last7Day' | 'last30Day' =
    snapshot.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
  return {
    ...snapshot,
    dateRange: normalizedRange,
    query: typeof snapshot.query === 'string' ? snapshot.query.trim().slice(0, 100) : '',
    creators: snapshot.creators.slice(0, 100),
  };
}

async function readServerCreatorRankBoardCache(): Promise<ServerCreatorRankBoardCacheFile> {
  if (creatorRankBoardServerCache) return creatorRankBoardServerCache;
  try {
    const raw = await fs.readFile(CREATOR_RANK_BOARD_CACHE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as ServerCreatorRankBoardCacheFile;
    if (parsed && typeof parsed === 'object') {
      const normalized: ServerCreatorRankBoardCacheFile = {
        ...(parsed.latestDateRange === 'last7Day' || parsed.latestDateRange === 'last30Day'
          ? { latestDateRange: parsed.latestDateRange }
          : {}),
        ...(isValidServerCreatorRankBoardSnapshot(parsed.last7Day)
          ? { last7Day: { ...parsed.last7Day, dateRange: 'last7Day' } }
          : {}),
        ...(isValidServerCreatorRankBoardSnapshot(parsed.last30Day)
          ? { last30Day: { ...parsed.last30Day, dateRange: 'last30Day' } }
          : {}),
      };
      creatorRankBoardServerCache = normalized;
      return normalized;
    }
  } catch {
    // No disk cache yet
  }
  creatorRankBoardServerCache = {};
  return creatorRankBoardServerCache;
}

async function writeServerCreatorRankBoardSnapshot(
  snapshot: CreatorRankBoardSnapshot,
  options?: { onlyIfNewer?: boolean }
): Promise<ServerCreatorRankBoardCacheFile> {
  try {
    const current = await readServerCreatorRankBoardCache();
    const compactSnapshot = compactServerCreatorRankBoardSnapshot(snapshot);
    const range = compactSnapshot.dateRange;
    const existing = current[range];

    if (options?.onlyIfNewer && existing) {
      const incomingMs = Date.parse(compactSnapshot.syncedAt);
      const existingMs = Date.parse(existing.syncedAt);
      if (Number.isFinite(existingMs) && (!Number.isFinite(incomingMs) || incomingMs <= existingMs)) {
        return current;
      }
    }

    const next: ServerCreatorRankBoardCacheFile = {
      ...(current.last7Day ? { last7Day: current.last7Day } : {}),
      ...(current.last30Day ? { last30Day: current.last30Day } : {}),
      [range]: compactSnapshot,
      latestDateRange: options?.onlyIfNewer
        ? current.latestDateRange ?? range
        : range,
    };
    creatorRankBoardServerCache = next;
    await fs.mkdir(RANK_BOARD_CACHE_DIR, { recursive: true });
    await fs.writeFile(CREATOR_RANK_BOARD_CACHE_FILE, JSON.stringify(next), 'utf8');
    return next;
  } catch (err) {
    console.warn('Could not persist Creator Rank Board snapshot to disk cache:', err);
    return creatorRankBoardServerCache ?? {};
  }
}

interface ServerSearchHistoryCacheFile {
  entries: RecentSearchEntry[];
  discoverRecentId: string | null;
  clearedAt: string | null;
  updatedAt: string;
}

const SEARCH_HISTORY_CACHE_FILE = path.join(RANK_BOARD_CACHE_DIR, 'search-history.json');
const MAX_SERVER_SEARCH_HISTORY = 30;
let searchHistoryServerCache: ServerSearchHistoryCacheFile | null = null;

function compactServerSearchHistoryProduct(p: ProductItem): ProductItem {
  return {
    id: p.id,
    thaiTitle: p.thaiTitle,
    clearTitle: p.clearTitle,
    whatItIs: p.whatItIs,
    whySilentWorks: p.whySilentWorks,
    category: p.category,
    categoryLabel: p.categoryLabel,
    ...(p.kalodataCategoryId ? { kalodataCategoryId: p.kalodataCategoryId } : {}),
    shopName: p.shopName,
    priceThb: p.priceThb,
    commissionRate: p.commissionRate,
    commissionThb: p.commissionThb,
    visualTags: Array.isArray(p.visualTags) ? p.visualTags : [],
    ...(p.imageUrl ? { imageUrl: p.imageUrl } : {}),
    ...(p.imageUrls && p.imageUrls.length > 0 ? { imageUrls: p.imageUrls.slice(0, 3) } : {}),
    ...(p.productUrl ? { productUrl: p.productUrl } : {}),
    ...(p.kalodataMetrics ? { kalodataMetrics: p.kalodataMetrics } : {}),
    ...(p.aiEnriched ? { aiEnriched: true } : {}),
  };
}

function isValidServerSearchHistoryEntry(value: unknown): value is RecentSearchEntry {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    obj.id.trim().length > 0 &&
    typeof obj.searchedAt === 'string' &&
    typeof obj.query === 'string' &&
    Array.isArray(obj.cateIds) &&
    Array.isArray(obj.products)
  );
}

function sanitizeServerSearchHistoryEntry(entry: RecentSearchEntry): RecentSearchEntry {
  return {
    id: entry.id.trim().slice(0, 80),
    searchedAt: entry.searchedAt,
    query: entry.query.slice(0, 2048),
    cateIds: entry.cateIds.filter((id): id is string => typeof id === 'string').slice(0, 20),
    cateLabels: Array.isArray(entry.cateLabels) ? entry.cateLabels.slice(0, 20) : [],
    mode: entry.mode === 'single_link' ? 'single_link' : 'rank',
    products: entry.products
      .filter((p) => p && typeof p === 'object' && typeof p.id === 'string')
      .slice(0, 250)
      .map(compactServerSearchHistoryProduct),
    creditsUsed: typeof entry.creditsUsed === 'number' ? entry.creditsUsed : null,
  };
}

async function readServerSearchHistoryCache(): Promise<ServerSearchHistoryCacheFile> {
  if (searchHistoryServerCache) return searchHistoryServerCache;
  try {
    const raw = await fs.readFile(SEARCH_HISTORY_CACHE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<ServerSearchHistoryCacheFile>;
    if (parsed && typeof parsed === 'object') {
      const entries = Array.isArray(parsed.entries)
        ? parsed.entries.filter(isValidServerSearchHistoryEntry).slice(0, MAX_SERVER_SEARCH_HISTORY)
        : [];
      searchHistoryServerCache = {
        entries,
        discoverRecentId:
          typeof parsed.discoverRecentId === 'string' && parsed.discoverRecentId.trim()
            ? parsed.discoverRecentId.trim()
            : null,
        clearedAt: typeof parsed.clearedAt === 'string' ? parsed.clearedAt : null,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
      return searchHistoryServerCache;
    }
  } catch {
    // No disk cache yet
  }
  searchHistoryServerCache = {
    entries: [],
    discoverRecentId: null,
    clearedAt: null,
    updatedAt: new Date(0).toISOString(),
  };
  return searchHistoryServerCache;
}

async function writeServerSearchHistoryCache(next: ServerSearchHistoryCacheFile): Promise<void> {
  searchHistoryServerCache = next;
  try {
    await fs.mkdir(RANK_BOARD_CACHE_DIR, { recursive: true });
    await fs.writeFile(SEARCH_HISTORY_CACHE_FILE, JSON.stringify(next), 'utf8');
  } catch (err) {
    console.warn('Could not persist Search History to disk cache:', err);
  }
}

interface ServerLiveCategoriesCacheFile {
  syncedAt: number;
  categories: KalodataCategoryItem[];
}

const LIVE_CATEGORIES_CACHE_FILE = path.join(RANK_BOARD_CACHE_DIR, 'live-categories.json');
let liveCategoriesServerCache: ServerLiveCategoriesCacheFile | null | undefined = undefined;
const VALID_SERVER_CATEGORY_GROUPS = new Set<KalodataCategoryItem['visualGroup']>([
  'beauty',
  'home',
  'gadget',
  'fashion',
  'wellness',
  'pet',
]);

function isValidServerCategoryItem(value: unknown): value is KalodataCategoryItem {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  if (typeof obj.id !== 'string') return false;
  if (!obj.label || typeof obj.label !== 'object') return false;
  const label = obj.label as Record<string, unknown>;
  if (typeof label.en !== 'string' || typeof label.my !== 'string') return false;
  if (
    typeof obj.visualGroup !== 'string' ||
    !VALID_SERVER_CATEGORY_GROUPS.has(obj.visualGroup as KalodataCategoryItem['visualGroup'])
  ) {
    return false;
  }
  return obj.source === 'official' || obj.source === 'kalodata_live';
}

function sanitizeServerLiveCategories(list: unknown): KalodataCategoryItem[] {
  if (!Array.isArray(list)) return [];
  const valid = list.filter(isValidServerCategoryItem);
  if (valid.length <= 1 || !valid.some((c) => c.source === 'kalodata_live')) {
    return [];
  }
  return valid;
}

async function readServerLiveCategoriesCache(): Promise<ServerLiveCategoriesCacheFile | null> {
  if (liveCategoriesServerCache !== undefined) return liveCategoriesServerCache;
  try {
    const raw = await fs.readFile(LIVE_CATEGORIES_CACHE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<ServerLiveCategoriesCacheFile>;
    if (parsed && typeof parsed === 'object') {
      const categories = sanitizeServerLiveCategories(parsed.categories);
      if (categories.length > 1) {
        liveCategoriesServerCache = {
          syncedAt:
            typeof parsed.syncedAt === 'number' && Number.isFinite(parsed.syncedAt)
              ? parsed.syncedAt
              : 0,
          categories,
        };
        return liveCategoriesServerCache;
      }
    }
  } catch {
    // No disk cache yet
  }
  liveCategoriesServerCache = null;
  return null;
}

async function writeServerLiveCategoriesCache(
  categories: KalodataCategoryItem[],
  options?: { syncedAt?: number; onlyIfNewer?: boolean }
): Promise<ServerLiveCategoriesCacheFile | null> {
  const valid = sanitizeServerLiveCategories(categories);
  if (valid.length <= 1) {
    return readServerLiveCategoriesCache();
  }
  const current = await readServerLiveCategoriesCache();
  const incomingSyncedAt =
    typeof options?.syncedAt === 'number' && Number.isFinite(options.syncedAt) && options.syncedAt > 0
      ? options.syncedAt
      : Date.now();

  if (options?.onlyIfNewer && current && incomingSyncedAt <= current.syncedAt) {
    return current;
  }

  const next: ServerLiveCategoriesCacheFile = {
    syncedAt: incomingSyncedAt,
    categories: valid,
  };
  liveCategoriesServerCache = next;
  try {
    await fs.mkdir(RANK_BOARD_CACHE_DIR, { recursive: true });
    await fs.writeFile(LIVE_CATEGORIES_CACHE_FILE, JSON.stringify(next), 'utf8');
  } catch (err) {
    console.warn('Could not persist live categories to disk cache:', err);
  }
  return next;
}

interface ServerStudioPromptsCacheFile {
  productAnalysisCache: Record<string, ProductAiAnalysis>;
  ideaPlansCache: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>;
  stylePromptsCache: Record<string, ProductStylePromptsMap>;
  voiceoverScriptsCache: Record<string, ProductVoiceoverScriptsMap>;
  updatedAt: string;
}

const STUDIO_PROMPTS_CACHE_FILE = path.join(RANK_BOARD_CACHE_DIR, 'studio-prompts.json');
const MAX_SERVER_SAVED_VERSIONS = 30;
let studioPromptsServerCache: ServerStudioPromptsCacheFile | null = null;

function parseServerIsoMs(value?: string | null): number {
  if (!value || typeof value !== 'string') return 0;
  const ms = Date.parse(value);
  return Number.isFinite(ms) ? ms : 0;
}

function buildServerStyleVersionId(version: {
  id?: string;
  generatedAt: string;
  prompt: string;
}): string {
  if (typeof version.id === 'string' && version.id.trim()) {
    return version.id.trim().slice(0, 80);
  }
  return `sp_${version.generatedAt}_${version.prompt.slice(0, 24)}`;
}

function sanitizeServerStylePromptVersion(raw: unknown): SavedStylePromptVersion | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  if (
    typeof obj.prompt !== 'string' ||
    !obj.prompt.trim() ||
    typeof obj.fitNoteMy !== 'string' ||
    typeof obj.angleLabel !== 'string' ||
    typeof obj.generatedAt !== 'string'
  ) {
    return null;
  }
  const prompt = obj.prompt.trim().slice(0, 1600);
  const generatedAt = obj.generatedAt.slice(0, 64);
  return {
    id: buildServerStyleVersionId({
      id: typeof obj.id === 'string' ? obj.id : undefined,
      generatedAt,
      prompt,
    }),
    prompt,
    fitNoteMy: obj.fitNoteMy.slice(0, 400),
    angleLabel: obj.angleLabel.slice(0, 120),
    generatedAt,
    ...(typeof obj.customNote === 'string' && obj.customNote.trim()
      ? { customNote: obj.customNote.trim().slice(0, 240) }
      : {}),
  };
}

function getServerStylePromptVersions(
  entry?: SavedStylePromptEntry | null
): SavedStylePromptVersion[] {
  if (!entry || !entry.prompt?.trim()) return [];
  const rawList: SavedStylePromptVersion[] = [
    {
      id: buildServerStyleVersionId(entry),
      prompt: entry.prompt,
      fitNoteMy: entry.fitNoteMy,
      angleLabel: entry.angleLabel,
      generatedAt: entry.generatedAt,
      ...(entry.customNote ? { customNote: entry.customNote } : {}),
    },
    ...(Array.isArray(entry.previousVersions) ? entry.previousVersions : []),
  ];
  const dedup = new Map<string, SavedStylePromptVersion>();
  for (const item of rawList) {
    if (!item?.prompt?.trim()) continue;
    const id = buildServerStyleVersionId(item);
    const dedupKey = `${item.generatedAt}::${item.prompt.trim()}`;
    if (!dedup.has(dedupKey)) {
      dedup.set(dedupKey, { ...item, id });
    }
  }
  return Array.from(dedup.values())
    .sort((a, b) => parseServerIsoMs(b.generatedAt) - parseServerIsoMs(a.generatedAt))
    .slice(0, MAX_SERVER_SAVED_VERSIONS);
}

function mergeServerStylePromptEntries(
  existing?: SavedStylePromptEntry | null,
  incoming?: SavedStylePromptEntry | null
): SavedStylePromptEntry | undefined {
  const combined = [
    ...getServerStylePromptVersions(existing),
    ...getServerStylePromptVersions(incoming),
  ];
  if (combined.length === 0) return undefined;
  const dedup = new Map<string, SavedStylePromptVersion>();
  for (const item of combined) {
    const dedupKey = `${item.generatedAt}::${item.prompt.trim()}`;
    if (!dedup.has(dedupKey)) {
      dedup.set(dedupKey, item);
    }
  }
  const sorted = Array.from(dedup.values())
    .sort((a, b) => parseServerIsoMs(b.generatedAt) - parseServerIsoMs(a.generatedAt))
    .slice(0, MAX_SERVER_SAVED_VERSIONS);
  const [latest, ...rest] = sorted;
  return {
    ...latest,
    ...(rest.length > 0 ? { previousVersions: rest } : {}),
  };
}

function sanitizeServerStylePromptsCache(
  raw: unknown
): Record<string, ProductStylePromptsMap> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, ProductStylePromptsMap> = {};
  for (const [productId, styleMap] of Object.entries(raw as Record<string, unknown>)) {
    const cleanProductId = typeof productId === 'string' ? productId.trim().slice(0, 120) : '';
    if (!cleanProductId || !styleMap || typeof styleMap !== 'object' || Array.isArray(styleMap)) {
      continue;
    }
    const cleanStyles: ProductStylePromptsMap = {};
    for (const [styleId, entry] of Object.entries(styleMap as Record<string, unknown>)) {
      const cleanStyleId = typeof styleId === 'string' ? styleId.trim().slice(0, 100) : '';
      if (!cleanStyleId || !entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      const latest = sanitizeServerStylePromptVersion(entry);
      if (!latest) continue;
      const obj = entry as Record<string, unknown>;
      const rawPrev = Array.isArray(obj.previousVersions) ? obj.previousVersions : [];
      const prev = rawPrev
        .map((item) => sanitizeServerStylePromptVersion(item))
        .filter((item): item is SavedStylePromptVersion => Boolean(item));
      const merged = mergeServerStylePromptEntries(
        { ...latest, ...(prev.length > 0 ? { previousVersions: prev } : {}) },
        undefined
      );
      if (merged) {
        cleanStyles[cleanStyleId] = merged;
      }
    }
    if (Object.keys(cleanStyles).length > 0) {
      result[cleanProductId] = cleanStyles;
    }
  }
  return result;
}

function buildServerVoiceoverVersionId(version: {
  id?: string;
  generatedAt: string;
  scriptMy: string;
}): string {
  if (typeof version.id === 'string' && version.id.trim()) {
    return version.id.trim().slice(0, 80);
  }
  return `vo_${version.generatedAt}_${version.scriptMy.slice(0, 24)}`;
}

function sanitizeServerVoiceoverVersion(raw: unknown): SavedVoiceoverScriptVersion | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  if (
    typeof obj.styleId !== 'string' ||
    !obj.styleId.trim() ||
    typeof obj.scriptMy !== 'string' ||
    !obj.scriptMy.trim() ||
    typeof obj.generatedAt !== 'string'
  ) {
    return null;
  }
  const duration: 'short_10s' | 'standard_15s' | 'full_30s' =
    obj.duration === 'short_10s' || obj.duration === 'full_30s' ? obj.duration : 'standard_15s';
  const scriptMy = obj.scriptMy.trim().slice(0, 3500);
  const generatedAt = obj.generatedAt.slice(0, 64);
  return {
    id: buildServerVoiceoverVersionId({
      id: typeof obj.id === 'string' ? obj.id : undefined,
      generatedAt,
      scriptMy,
    }),
    styleId: obj.styleId.trim().slice(0, 100),
    styleName: typeof obj.styleName === 'string' ? obj.styleName.slice(0, 160) : '',
    duration,
    scriptMy,
    ttsStyleInstruction:
      typeof obj.ttsStyleInstruction === 'string' ? obj.ttsStyleInstruction.slice(0, 1200) : '',
    suggestedVoiceName:
      typeof obj.suggestedVoiceName === 'string' ? obj.suggestedVoiceName.slice(0, 80) : 'Kore',
    suggestedVoiceCharacterEn:
      typeof obj.suggestedVoiceCharacterEn === 'string'
        ? obj.suggestedVoiceCharacterEn.slice(0, 120)
        : '',
    suggestedVoiceReasonMy:
      typeof obj.suggestedVoiceReasonMy === 'string'
        ? obj.suggestedVoiceReasonMy.slice(0, 400)
        : '',
    alternativeVoiceName:
      typeof obj.alternativeVoiceName === 'string'
        ? obj.alternativeVoiceName.slice(0, 80)
        : 'Aoede',
    alternativeVoiceCharacterEn:
      typeof obj.alternativeVoiceCharacterEn === 'string'
        ? obj.alternativeVoiceCharacterEn.slice(0, 120)
        : '',
    suggestedTemperature:
      typeof obj.suggestedTemperature === 'number' && Number.isFinite(obj.suggestedTemperature)
        ? obj.suggestedTemperature
        : 1.0,
    expressionNotesMy:
      typeof obj.expressionNotesMy === 'string' ? obj.expressionNotesMy.slice(0, 600) : '',
    estimatedSeconds:
      typeof obj.estimatedSeconds === 'number' && Number.isFinite(obj.estimatedSeconds)
        ? Math.max(5, Math.min(90, Math.round(obj.estimatedSeconds)))
        : 15,
    generatedAt,
    ...(typeof obj.customNote === 'string' && obj.customNote.trim()
      ? { customNote: obj.customNote.trim().slice(0, 240) }
      : {}),
  };
}

function getServerVoiceoverScriptVersions(
  entry?: SavedVoiceoverScriptEntry | null
): SavedVoiceoverScriptVersion[] {
  if (!entry || !entry.scriptMy?.trim()) return [];
  const rawList: SavedVoiceoverScriptVersion[] = [
    {
      id: buildServerVoiceoverVersionId(entry),
      styleId: entry.styleId,
      styleName: entry.styleName,
      duration: entry.duration,
      scriptMy: entry.scriptMy,
      ttsStyleInstruction: entry.ttsStyleInstruction,
      suggestedVoiceName: entry.suggestedVoiceName,
      suggestedVoiceCharacterEn: entry.suggestedVoiceCharacterEn,
      suggestedVoiceReasonMy: entry.suggestedVoiceReasonMy,
      alternativeVoiceName: entry.alternativeVoiceName,
      alternativeVoiceCharacterEn: entry.alternativeVoiceCharacterEn,
      suggestedTemperature: entry.suggestedTemperature,
      expressionNotesMy: entry.expressionNotesMy,
      estimatedSeconds: entry.estimatedSeconds,
      generatedAt: entry.generatedAt,
      ...(entry.customNote ? { customNote: entry.customNote } : {}),
    },
    ...(Array.isArray(entry.previousVersions) ? entry.previousVersions : []),
  ];
  const dedup = new Map<string, SavedVoiceoverScriptVersion>();
  for (const item of rawList) {
    if (!item?.scriptMy?.trim()) continue;
    const id = buildServerVoiceoverVersionId(item);
    const dedupKey = `${item.generatedAt}::${item.scriptMy.trim()}`;
    if (!dedup.has(dedupKey)) {
      dedup.set(dedupKey, { ...item, id });
    }
  }
  return Array.from(dedup.values())
    .sort((a, b) => parseServerIsoMs(b.generatedAt) - parseServerIsoMs(a.generatedAt))
    .slice(0, MAX_SERVER_SAVED_VERSIONS);
}

function mergeServerVoiceoverScriptEntries(
  existing?: SavedVoiceoverScriptEntry | null,
  incoming?: SavedVoiceoverScriptEntry | null
): SavedVoiceoverScriptEntry | undefined {
  const combined = [
    ...getServerVoiceoverScriptVersions(existing),
    ...getServerVoiceoverScriptVersions(incoming),
  ];
  if (combined.length === 0) return undefined;
  const dedup = new Map<string, SavedVoiceoverScriptVersion>();
  for (const item of combined) {
    const dedupKey = `${item.generatedAt}::${item.scriptMy.trim()}`;
    if (!dedup.has(dedupKey)) {
      dedup.set(dedupKey, item);
    }
  }
  const sorted = Array.from(dedup.values())
    .sort((a, b) => parseServerIsoMs(b.generatedAt) - parseServerIsoMs(a.generatedAt))
    .slice(0, MAX_SERVER_SAVED_VERSIONS);
  const [latest, ...rest] = sorted;
  return {
    ...latest,
    ...(rest.length > 0 ? { previousVersions: rest } : {}),
  };
}

function sanitizeServerVoiceoverScriptsCache(
  raw: unknown
): Record<string, ProductVoiceoverScriptsMap> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, ProductVoiceoverScriptsMap> = {};
  for (const [productId, styleMap] of Object.entries(raw as Record<string, unknown>)) {
    const cleanProductId = typeof productId === 'string' ? productId.trim().slice(0, 120) : '';
    if (!cleanProductId || !styleMap || typeof styleMap !== 'object' || Array.isArray(styleMap)) {
      continue;
    }
    const cleanStyles: ProductVoiceoverScriptsMap = {};
    for (const [styleId, entry] of Object.entries(styleMap as Record<string, unknown>)) {
      const cleanStyleId = typeof styleId === 'string' ? styleId.trim().slice(0, 100) : '';
      if (!cleanStyleId || !entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      const latest = sanitizeServerVoiceoverVersion(entry);
      if (!latest) continue;
      const obj = entry as Record<string, unknown>;
      const rawPrev = Array.isArray(obj.previousVersions) ? obj.previousVersions : [];
      const prev = rawPrev
        .map((item) => sanitizeServerVoiceoverVersion(item))
        .filter((item): item is SavedVoiceoverScriptVersion => Boolean(item));
      const merged = mergeServerVoiceoverScriptEntries(
        { ...latest, ...(prev.length > 0 ? { previousVersions: prev } : {}) },
        undefined
      );
      if (merged) {
        cleanStyles[cleanStyleId] = merged;
      }
    }
    if (Object.keys(cleanStyles).length > 0) {
      result[cleanProductId] = cleanStyles;
    }
  }
  return result;
}

function getServerVisualSheetVersions(
  idea?: DeepVideoIdeaBlueprint | null
): AiVisualProductionSheet[] {
  if (!idea) return [];
  const rawList: AiVisualProductionSheet[] = [
    ...(idea.visualProductionSheet ? [idea.visualProductionSheet] : []),
    ...(Array.isArray(idea.visualProductionSheetHistory)
      ? idea.visualProductionSheetHistory
      : []),
  ];
  const byId = new Map<string, AiVisualProductionSheet>();
  for (const sheet of rawList) {
    if (!sheet?.id) continue;
    if (!byId.has(sheet.id)) {
      byId.set(sheet.id, sheet);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => parseServerIsoMs(b.generatedAt) - parseServerIsoMs(a.generatedAt))
    .slice(0, MAX_SERVER_SAVED_VERSIONS);
}

function getServerSavedSeoPacks(analysis?: ProductAiAnalysis | null): ProductTikTokSeoPack[] {
  if (!analysis) return [];
  const rawList: ProductTikTokSeoPack[] = [
    ...(analysis.tiktokSeoPack ? [analysis.tiktokSeoPack] : []),
    ...(Array.isArray(analysis.savedSeoPacks) ? analysis.savedSeoPacks : []),
  ];
  const byId = new Map<string, ProductTikTokSeoPack>();
  for (const pack of rawList) {
    if (!pack?.id) continue;
    if (!byId.has(pack.id)) {
      byId.set(pack.id, pack);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => parseServerIsoMs(b.generatedAt) - parseServerIsoMs(a.generatedAt))
    .slice(0, MAX_SERVER_SAVED_VERSIONS);
}

function mergeServerDeepIdea(
  a?: DeepVideoIdeaBlueprint,
  b?: DeepVideoIdeaBlueprint
): DeepVideoIdeaBlueprint | undefined {
  if (!a) return b;
  if (!b) return a;
  if (a.id === b.id) {
    const sheetsById = new Map<string, AiVisualProductionSheet>();
    for (const sheet of [
      ...getServerVisualSheetVersions(a),
      ...getServerVisualSheetVersions(b),
    ]) {
      if (!sheet?.id) continue;
      if (!sheetsById.has(sheet.id)) {
        sheetsById.set(sheet.id, sheet);
      }
    }
    const mergedSheets = Array.from(sheetsById.values())
      .sort((x, y) => parseServerIsoMs(y.generatedAt) - parseServerIsoMs(x.generatedAt))
      .slice(0, MAX_SERVER_SAVED_VERSIONS);
    const base = parseServerIsoMs(b.createdAt) > parseServerIsoMs(a.createdAt) ? b : a;
    if (mergedSheets.length === 0) return base;
    return {
      ...base,
      visualProductionSheet: mergedSheets[0],
      visualProductionSheetHistory: mergedSheets,
    };
  }
  const msA = Math.max(
    parseServerIsoMs(a.createdAt),
    parseServerIsoMs(a.visualProductionSheet?.generatedAt)
  );
  const msB = Math.max(
    parseServerIsoMs(b.createdAt),
    parseServerIsoMs(b.visualProductionSheet?.generatedAt)
  );
  return msB > msA ? b : a;
}

function mergeServerSingleAnalysis(
  local: ProductAiAnalysis | undefined,
  incoming: ProductAiAnalysis | undefined
): ProductAiAnalysis | undefined {
  if (!local) return incoming;
  if (!incoming) return local;

  const base =
    parseServerIsoMs(incoming.analyzedAt) > parseServerIsoMs(local.analyzedAt)
      ? incoming
      : local;
  const currentIdea = mergeServerDeepIdea(local.currentIdea, incoming.currentIdea);

  const savedById = new Map<string, DeepVideoIdeaBlueprint>();
  const allIdeaCandidates = [
    ...(local.currentIdea ? [local.currentIdea] : []),
    ...(incoming.currentIdea ? [incoming.currentIdea] : []),
    ...(local.savedIdeas ?? []),
    ...(incoming.savedIdeas ?? []),
  ];
  for (const idea of allIdeaCandidates) {
    if (!idea?.id) continue;
    const existing = savedById.get(idea.id);
    savedById.set(idea.id, mergeServerDeepIdea(existing, idea) ?? idea);
  }
  const mergedSavedIdeas = Array.from(savedById.values())
    .sort((x, y) => parseServerIsoMs(y.createdAt) - parseServerIsoMs(x.createdAt))
    .slice(0, MAX_SERVER_SAVED_VERSIONS);

  const seoById = new Map<string, ProductTikTokSeoPack>();
  for (const pack of [...getServerSavedSeoPacks(local), ...getServerSavedSeoPacks(incoming)]) {
    if (!pack?.id) continue;
    if (!seoById.has(pack.id)) {
      seoById.set(pack.id, pack);
    }
  }
  const mergedSeoPacks = Array.from(seoById.values())
    .sort((x, y) => parseServerIsoMs(y.generatedAt) - parseServerIsoMs(x.generatedAt))
    .slice(0, MAX_SERVER_SAVED_VERSIONS);
  const tiktokSeoPack = mergedSeoPacks[0];

  return {
    ...base,
    ...(currentIdea ? { currentIdea } : {}),
    ...(mergedSavedIdeas.length > 0 ? { savedIdeas: mergedSavedIdeas } : {}),
    ...(tiktokSeoPack ? { tiktokSeoPack } : {}),
    ...(mergedSeoPacks.length > 0 ? { savedSeoPacks: mergedSeoPacks } : {}),
  };
}

async function readServerStudioPromptsCache(): Promise<ServerStudioPromptsCacheFile> {
  if (studioPromptsServerCache) return studioPromptsServerCache;
  try {
    const raw = await fs.readFile(STUDIO_PROMPTS_CACHE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<ServerStudioPromptsCacheFile>;
    if (parsed && typeof parsed === 'object') {
      studioPromptsServerCache = {
        productAnalysisCache:
          parsed.productAnalysisCache &&
          typeof parsed.productAnalysisCache === 'object' &&
          !Array.isArray(parsed.productAnalysisCache)
            ? parsed.productAnalysisCache
            : {},
        ideaPlansCache:
          parsed.ideaPlansCache &&
          typeof parsed.ideaPlansCache === 'object' &&
          !Array.isArray(parsed.ideaPlansCache)
            ? parsed.ideaPlansCache
            : {},
        stylePromptsCache: sanitizeServerStylePromptsCache(parsed.stylePromptsCache),
        voiceoverScriptsCache: sanitizeServerVoiceoverScriptsCache(parsed.voiceoverScriptsCache),
        updatedAt:
          typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
      return studioPromptsServerCache;
    }
  } catch {
    // No disk cache yet
  }
  studioPromptsServerCache = {
    productAnalysisCache: {},
    ideaPlansCache: {},
    stylePromptsCache: {},
    voiceoverScriptsCache: {},
    updatedAt: new Date(0).toISOString(),
  };
  return studioPromptsServerCache;
}

async function writeServerStudioPromptsCache(
  next: ServerStudioPromptsCacheFile
): Promise<void> {
  studioPromptsServerCache = next;
  try {
    await fs.mkdir(RANK_BOARD_CACHE_DIR, { recursive: true });
    await fs.writeFile(STUDIO_PROMPTS_CACHE_FILE, JSON.stringify(next), 'utf8');
  } catch (err) {
    console.warn('Could not persist Studio prompts to disk cache:', err);
  }
}

function mergeServerStudioPromptsData(
  current: ServerStudioPromptsCacheFile,
  incoming: Partial<{
    productAnalysisCache: Record<string, ProductAiAnalysis>;
    ideaPlansCache: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>;
    stylePromptsCache: Record<string, ProductStylePromptsMap>;
    voiceoverScriptsCache: Record<string, ProductVoiceoverScriptsMap>;
  }>
): ServerStudioPromptsCacheFile {
  const nextAnalysis: Record<string, ProductAiAnalysis> = { ...current.productAnalysisCache };
  if (
    incoming.productAnalysisCache &&
    typeof incoming.productAnalysisCache === 'object' &&
    !Array.isArray(incoming.productAnalysisCache)
  ) {
    for (const [productId, rec] of Object.entries(incoming.productAnalysisCache)) {
      if (!productId || !rec || typeof rec !== 'object') continue;
      const merged = mergeServerSingleAnalysis(nextAnalysis[productId], rec);
      if (merged) {
        nextAnalysis[productId] = merged;
      }
    }
  }

  const nextPlans: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>> = {
    ...current.ideaPlansCache,
  };
  if (
    incoming.ideaPlansCache &&
    typeof incoming.ideaPlansCache === 'object' &&
    !Array.isArray(incoming.ideaPlansCache)
  ) {
    for (const [productId, plans] of Object.entries(incoming.ideaPlansCache)) {
      if (!productId || !plans || typeof plans !== 'object') continue;
      const cur = { ...(nextPlans[productId] ?? {}) };
      for (const idx of [0, 1, 2] as const) {
        const inc = plans[idx];
        if (!inc) continue;
        const existing = cur[idx];
        if (!existing || parseServerIsoMs(inc.createdAt) > parseServerIsoMs(existing.createdAt)) {
          cur[idx] = inc;
        }
      }
      if (Object.keys(cur).length > 0) {
        nextPlans[productId] = cur;
      }
    }
  }

  const nextStyles: Record<string, ProductStylePromptsMap> = { ...current.stylePromptsCache };
  const cleanIncomingStyles = sanitizeServerStylePromptsCache(incoming.stylePromptsCache);
  for (const [productId, styles] of Object.entries(cleanIncomingStyles)) {
    const cur = { ...(nextStyles[productId] ?? {}) };
    for (const [styleId, entry] of Object.entries(styles)) {
      const merged = mergeServerStylePromptEntries(cur[styleId], entry);
      if (merged) {
        cur[styleId] = merged;
      }
    }
    if (Object.keys(cur).length > 0) {
      nextStyles[productId] = cur;
    }
  }

  const nextVoiceovers: Record<string, ProductVoiceoverScriptsMap> = {
    ...current.voiceoverScriptsCache,
  };
  const cleanIncomingVoiceovers = sanitizeServerVoiceoverScriptsCache(
    incoming.voiceoverScriptsCache
  );
  for (const [productId, scripts] of Object.entries(cleanIncomingVoiceovers)) {
    const cur = { ...(nextVoiceovers[productId] ?? {}) };
    for (const [styleId, entry] of Object.entries(scripts)) {
      const merged = mergeServerVoiceoverScriptEntries(cur[styleId], entry);
      if (merged) {
        cur[styleId] = merged;
      }
    }
    if (Object.keys(cur).length > 0) {
      nextVoiceovers[productId] = cur;
    }
  }

  return {
    productAnalysisCache: nextAnalysis,
    ideaPlansCache: nextPlans,
    stylePromptsCache: nextStyles,
    voiceoverScriptsCache: nextVoiceovers,
    updatedAt: new Date().toISOString(),
  };
}

function parseOptionalNumber(val: unknown): number | null {
  if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
    return val;
  }
  return null;
}

function mapApiError(err: unknown): { status: number; code: string; message: string } {
  if (err instanceof KalodataApiError) {
    return {
      status: err.httpStatus,
      code: err.code,
      message: err.message,
    };
  }
  const raw = err instanceof Error ? err.message : String(err);
  if (
    raw.includes('GEMINI_API_KEY_MISSING') ||
    raw.includes('API_KEY_INVALID') ||
    raw.includes('PERMISSION_DENIED') ||
    raw.includes('403')
  ) {
    return {
      status: 503,
      code: 'API_KEY_REQUIRED',
      message: 'Please check that your Gemini API key is configured in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      code: 'QUOTA_EXCEEDED',
      message: 'Rate limit reached. Please wait a moment and try again.',
    };
  }
  if (raw.includes('NOT_FOUND') || raw.includes('404')) {
    return {
      status: 502,
      code: 'MODEL_UNAVAILABLE',
      message: 'AI model is temporarily unavailable. Please try again shortly.',
    };
  }
  if (
    raw.includes('503') ||
    raw.includes('UNAVAILABLE') ||
    raw.includes('high demand') ||
    raw.includes('overloaded')
  ) {
    return {
      status: 503,
      code: 'AI_BUSY',
      message: 'AI server is temporarily busy due to high demand. Please try again in a few seconds.',
    };
  }
  if (raw.includes('TIMEOUT')) {
    return {
      status: 504,
      code: 'AI_TIMEOUT',
      message: 'AI generation took longer than expected. Please try again.',
    };
  }
  return {
    status: 500,
    code: 'REQUEST_FAILED',
    message: 'Unable to complete the request right now. Please try again in a moment.',
  };
}

/**
 * Streams NDJSON keep-alive heartbeats every 2.5s while an async AI task runs so
 * reverse proxies (Cloud Run / Preview Gateway) never drop the connection with a 504 HTML page.
 */
async function streamNdjsonAction<T>(
  _req: express.Request,
  res: express.Response,
  work: (onProgress: () => void) => Promise<T>
): Promise<void> {
  res.status(200);
  res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders();

  let closed = false;
  res.on('close', () => {
    if (!res.writableFinished) {
      closed = true;
    }
  });

  const safeWrite = (payload: Record<string, unknown>) => {
    if (closed || res.writableEnded || res.destroyed) return;
    try {
      res.write(`${JSON.stringify(payload)}\n`);
    } catch {
      closed = true;
    }
  };

  // Emit an immediate keep-alive frame so the proxy sees live upstream bytes at t=0
  safeWrite({ type: 'ping' });

  let lastPingAt = Date.now();
  const heartbeat = setInterval(() => {
    if (closed || res.writableEnded || res.destroyed) {
      clearInterval(heartbeat);
      return;
    }
    safeWrite({ type: 'ping' });
    lastPingAt = Date.now();
  }, 2500);

  const onProgress = () => {
    const now = Date.now();
    if (now - lastPingAt >= 2000) {
      lastPingAt = now;
      safeWrite({ type: 'ping' });
    }
  };

  try {
    const data = await work(onProgress);
    clearInterval(heartbeat);
    safeWrite({ type: 'result', data });
    if (!closed && !res.writableEnded && !res.destroyed) {
      res.end();
    }
  } catch (err) {
    clearInterval(heartbeat);
    const mapped = mapApiError(err);
    if (mapped.code === 'API_KEY_REQUIRED') {
      console.warn('[SiamVisual AI] GEMINI_API_KEY is not configured in Settings > Secrets.');
    } else if (
      mapped.code === 'AI_BUSY' ||
      mapped.code === 'QUOTA_EXCEEDED' ||
      mapped.code === 'AI_TIMEOUT'
    ) {
      console.warn(
        `[SiamVisual AI Stream Notice] code=${mapped.code} status=${mapped.status} msg=${sanitizeKalodataErrorText(mapped.message)}`
      );
    } else {
      console.error(
        `[SiamVisual AI Stream Error] code=${mapped.code} status=${mapped.status} msg=${sanitizeKalodataErrorText(mapped.message)}`
      );
    }
    safeWrite({
      type: 'error',
      error: mapped.message,
      code: mapped.code,
      status: mapped.status,
    });
    if (!closed && !res.writableEnded && !res.destroyed) {
      res.end();
    }
  }
}

export function createApiApp(): express.Express {
  const app = express();

  app.use(express.json({ limit: '4mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Kalodata Open Center connection status + live credit balance + official TH categories
  app.get('/api/kalodata/status', async (_req, res) => {
    const status = getCachedKalodataStatus();
    if (status.connected && !status.balance) {
      try {
        status.balance = await fetchKalodataCreditBalance();
      } catch {
        // Keep connected status cleanly; user can manually refresh
      }
    }
    res.json({
      ...status,
      officialCategories: OFFICIAL_TH_CATEGORIES,
    });
  });

  app.post('/api/kalodata/connect', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const apiKey = typeof body?.apiKey === 'string' ? body.apiKey.trim() : '';
      if (!apiKey) {
        res.status(400).json({
          code: 'KALODATA_INVALID_KEY',
          error: 'Please paste your Kalodata API key.',
        });
        return;
      }

      const status = await verifyAndConnectKalodataKey(apiKey);
      res.json(status);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  app.delete('/api/kalodata/connect', (_req, res) => {
    clearSessionKalodataKey();
    res.json(getCachedKalodataStatus());
  });

  app.get('/api/kalodata/balance', async (_req, res) => {
    try {
      const balance = await fetchKalodataCreditBalance();
      res.json({ balance });
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Zero-credit restore of the latest persisted live Thailand TikTok Shop categories
  app.get('/api/kalodata/categories', async (_req, res) => {
    try {
      const cache = await readServerLiveCategoriesCache();
      res.json({
        categories: cache?.categories ?? null,
        syncedAt: cache?.syncedAt ?? null,
      });
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Zero-credit mirror upload from browser localStorage/IndexedDB to server disk cache
  app.put('/api/kalodata/categories/sync-cache', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const categories = sanitizeServerLiveCategories(body?.categories);
      if (categories.length <= 1) {
        const existing = await readServerLiveCategoriesCache();
        res.json({
          categories: existing?.categories ?? null,
          syncedAt: existing?.syncedAt ?? null,
        });
        return;
      }
      const syncedAt =
        typeof body?.syncedAt === 'number' && Number.isFinite(body.syncedAt) && body.syncedAt > 0
          ? body.syncedAt
          : Date.now();
      const saved = await writeServerLiveCategoriesCache(categories, {
        syncedAt,
        onlyIfNewer: true,
      });
      res.json({
        categories: saved?.categories ?? null,
        syncedAt: saved?.syncedAt ?? null,
      });
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Explicit user-triggered sync of live Thailand L1 TikTok Shop categories from Kalodata (~0.2 cr)
  app.post('/api/kalodata/categories/sync', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const minBalanceReserve = parseOptionalNumber(body?.minBalanceReserve);
      const maxSpendRemaining = parseOptionalNumber(body?.maxSpendRemaining);

      const result = await fetchKalodataLiveCategories({
        minBalanceReserve,
        maxSpendRemaining,
      });
      const syncedAt = Date.now();
      if (result.categories.some((c) => c.source === 'kalodata_live')) {
        await writeServerLiveCategoriesCache(result.categories, { syncedAt });
      }
      res.json({
        ...result,
        syncedAt,
      });
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Zero-credit restore of the latest persisted Thailand TikTok Shop Rank Board snapshots (7d + 30d)
  app.get('/api/rank-board/latest', async (req, res) => {
    try {
      const cache = await readServerRankBoardCache();
      const rawRange = typeof req.query?.dateRange === 'string' ? req.query.dateRange : '';
      const requestedRange: 'last7Day' | 'last30Day' | null =
        rawRange === 'last7Day' || rawRange === 'last30Day' ? rawRange : null;
      const preferredLatest =
        cache.latestDateRange === 'last30Day'
          ? cache.last30Day ?? cache.last7Day ?? null
          : cache.last7Day ?? cache.last30Day ?? null;
      const snapshot = requestedRange
        ? cache[requestedRange] ?? null
        : preferredLatest;
      res.json({
        snapshot,
        snapshots: {
          last7Day: cache.last7Day ?? null,
          last30Day: cache.last30Day ?? null,
        },
        latestDateRange: cache.latestDateRange ?? snapshot?.dateRange ?? null,
        availableRanges: {
          last7Day: Boolean(cache.last7Day),
          last30Day: Boolean(cache.last30Day),
        },
      });
    } catch {
      res.json({
        snapshot: null,
        snapshots: { last7Day: null, last30Day: null },
        latestDateRange: null,
        availableRanges: { last7Day: false, last30Day: false },
      });
    }
  });

  // Zero-credit client -> server cache sync so locally cached 7d/30d snapshots survive container resets
  app.put('/api/rank-board/sync-cache', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const rawList = Array.isArray(body?.snapshots) ? body.snapshots : [];
      let current = await readServerRankBoardCache();
      for (const item of rawList) {
        if (isValidServerRankBoardSnapshot(item)) {
          current = await writeServerRankBoardSnapshot(item, { onlyIfNewer: true });
        }
      }
      res.json({
        snapshots: {
          last7Day: current.last7Day ?? null,
          last30Day: current.last30Day ?? null,
        },
        availableRanges: {
          last7Day: Boolean(current.last7Day),
          last30Day: Boolean(current.last30Day),
        },
      });
    } catch {
      res.status(500).json({ error: 'Could not sync Rank Board cache.' });
    }
  });

  // Explicit user-triggered Thailand TikTok Shop Product Rank Board sync (~0.4 cr: Top 100 Products + L1 Category Market)
  app.post('/api/rank-board/sync', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const dateRange: 'last7Day' | 'last30Day' =
        body?.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
      const minBalanceReserve = parseOptionalNumber(body?.minBalanceReserve);
      const maxSpendRemaining = parseOptionalNumber(body?.maxSpendRemaining);

      const result = await syncThailandRankBoard({
        dateRange,
        guardrails: {
          minBalanceReserve,
          maxSpendRemaining,
          estimatedCost: 0.4,
        },
      });
      if (result.snapshot) {
        await writeServerRankBoardSnapshot(result.snapshot);
      }
      res.json(result);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Zero-credit restore of persisted Thailand TikTok Shop Creator Rank Board snapshots (7d + 30d)
  app.get('/api/rank-board/creators/latest', async (req, res) => {
    try {
      const cache = await readServerCreatorRankBoardCache();
      const rawRange = typeof req.query?.dateRange === 'string' ? req.query.dateRange : '';
      const requestedRange: 'last7Day' | 'last30Day' | null =
        rawRange === 'last7Day' || rawRange === 'last30Day' ? rawRange : null;
      const preferredLatest =
        cache.latestDateRange === 'last30Day'
          ? cache.last30Day ?? cache.last7Day ?? null
          : cache.last7Day ?? cache.last30Day ?? null;
      const snapshot = requestedRange ? cache[requestedRange] ?? null : preferredLatest;
      res.json({
        snapshot,
        snapshots: {
          last7Day: cache.last7Day ?? null,
          last30Day: cache.last30Day ?? null,
        },
        latestDateRange: cache.latestDateRange ?? snapshot?.dateRange ?? null,
        availableRanges: {
          last7Day: Boolean(cache.last7Day),
          last30Day: Boolean(cache.last30Day),
        },
      });
    } catch {
      res.json({
        snapshot: null,
        snapshots: { last7Day: null, last30Day: null },
        latestDateRange: null,
        availableRanges: { last7Day: false, last30Day: false },
      });
    }
  });

  // Zero-credit client -> server cache sync for Creator Rank Board 7d/30d snapshots
  app.put('/api/rank-board/creators/sync-cache', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const rawList = Array.isArray(body?.snapshots) ? body.snapshots : [];
      let current = await readServerCreatorRankBoardCache();
      for (const item of rawList) {
        if (
          isValidServerCreatorRankBoardSnapshot(item) &&
          (!item.query || !item.query.trim())
        ) {
          current = await writeServerCreatorRankBoardSnapshot(item, { onlyIfNewer: true });
        }
      }
      res.json({
        snapshots: {
          last7Day: current.last7Day ?? null,
          last30Day: current.last30Day ?? null,
        },
        availableRanges: {
          last7Day: Boolean(current.last7Day),
          last30Day: Boolean(current.last30Day),
        },
      });
    } catch {
      res.status(500).json({ error: 'Could not sync Creator Rank Board cache.' });
    }
  });

  // Explicit user-triggered Thailand TikTok Shop Creator Rank Board sync or live keyword search (~0.2 cr)
  app.post('/api/rank-board/creators/sync', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const dateRange: 'last7Day' | 'last30Day' =
        body?.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
      const rawQuery =
        typeof body?.query === 'string' ? body.query.trim().slice(0, 200) : '';
      const query = normalizeCreatorSearchQuery(rawQuery).query;
      const rawCateIds = Array.isArray(body?.cateIds) ? body.cateIds : [];
      const cateIds = rawCateIds
        .filter((id): id is string => typeof id === 'string')
        .map((id) => id.trim())
        .filter((id) => /^\d{3,15}$/.test(id))
        .slice(0, 10);
      const forceRefresh =
        typeof body?.forceRefresh === 'boolean' ? body.forceRefresh : !query;
      const minBalanceReserve = parseOptionalNumber(body?.minBalanceReserve);
      const maxSpendRemaining = parseOptionalNumber(body?.maxSpendRemaining);

      const result = await syncThailandCreatorRankBoard({
        dateRange,
        query,
        cateIds,
        affiliateOnly: !query,
        forceRefresh,
        guardrails: {
          minBalanceReserve,
          maxSpendRemaining,
          estimatedCost: 0.2,
        },
      });
      // Only overwrite persistent default Top 100 cache when unfiltered
      if (result.snapshot && !query && cateIds.length === 0) {
        await writeServerCreatorRankBoardSnapshot(result.snapshot);
      } else if (result.snapshot && query) {
        // Zero-credit exact rank cross-check against cached Thailand Top 100 leaderboard
        const cachedBoard = await readServerCreatorRankBoardCache();
        const cachedForRange = cachedBoard[dateRange];
        if (cachedForRange && cachedForRange.creators.length > 0) {
          result.snapshot = {
            ...result.snapshot,
            creators: applyLeaderboardRankCrossCheck(
              result.snapshot.creators,
              cachedForRange.creators,
              cachedForRange.affiliateOnly === false ? 'all' : 'affiliate'
            ),
          };
        }
      }
      res.json(result);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Explicit user-triggered Exact Thailand Rank Locator (scans TH leaderboard pages 1..N, stops immediately when found)
  app.post('/api/rank-board/creators/locate-rank', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const creatorId =
        typeof body?.creatorId === 'string' ? body.creatorId.trim().slice(0, 64) : '';
      const rawHandle =
        typeof body?.handle === 'string' ? body.handle.trim().slice(0, 80) : '';
      const cleanHandle = normalizeCreatorSearchQuery(rawHandle).query;
      if (!creatorId && !cleanHandle) {
        res.status(400).json({ error: 'Valid creatorId or handle is required.' });
        return;
      }
      if (creatorId && !/^[A-Za-z0-9._-]{1,64}$/.test(creatorId)) {
        res.status(400).json({ error: 'Invalid creatorId format.' });
        return;
      }

      const dateRange: 'last7Day' | 'last30Day' =
        body?.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
      const affiliateOnly = body?.affiliateOnly !== false;
      const requestedMaxPages = parseOptionalNumber(body?.maxPages);
      const maxPages =
        requestedMaxPages !== null
          ? Math.max(1, Math.min(10, Math.floor(requestedMaxPages)))
          : 5;
      const revenueThb = parseOptionalNumber(body?.revenueThb);
      const minBalanceReserve = parseOptionalNumber(body?.minBalanceReserve);
      const maxSpendRemaining = parseOptionalNumber(body?.maxSpendRemaining);

      const cachedBoard = await readServerCreatorRankBoardCache();
      const cachedPage1Creators =
        affiliateOnly && cachedBoard[dateRange]?.creators?.length
          ? cachedBoard[dateRange]!.creators
          : null;

      const result = await locateKalodataCreatorExactRank({
        creatorId: creatorId || undefined,
        handle: cleanHandle || undefined,
        revenueThb,
        dateRange,
        affiliateOnly,
        maxPages,
        cachedPage1Creators,
        guardrails: {
          minBalanceReserve,
          maxSpendRemaining,
          estimatedCost: 0.2,
        },
      });
      res.json(result);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Explicit user-triggered Kalodata Creator Detail fetch (~0.2 cr; 30-min server cache)
  app.post('/api/rank-board/creators/detail', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const creatorId = typeof body?.creatorId === 'string' ? body.creatorId.trim() : '';
      if (!creatorId || !/^[A-Za-z0-9._-]{1,64}$/.test(creatorId)) {
        res.status(400).json({ error: 'Valid creatorId is required.' });
        return;
      }
      const dateRange: 'last7Day' | 'last30Day' =
        body?.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
      const forceRefresh = body?.forceRefresh === true;
      const minBalanceReserve = parseOptionalNumber(body?.minBalanceReserve);
      const maxSpendRemaining = parseOptionalNumber(body?.maxSpendRemaining);

      const result = await fetchKalodataCreatorDetail({
        creatorId,
        dateRange,
        forceRefresh,
        guardrails: {
          minBalanceReserve,
          maxSpendRemaining,
          estimatedCost: 0.2,
        },
      });
      res.json(result);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Zero-credit persistent Search History endpoints (survives reloads, cache clears & localStorage quota limits)
  app.get('/api/search-history', async (_req, res) => {
    try {
      const cache = await readServerSearchHistoryCache();
      res.json(cache);
    } catch {
      res.json({
        entries: [],
        discoverRecentId: null,
        clearedAt: null,
        updatedAt: new Date(0).toISOString(),
      });
    }
  });

  app.post('/api/search-history/upsert', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const rawEntry = body?.entry;
      if (!isValidServerSearchHistoryEntry(rawEntry)) {
        res.status(400).json({ error: 'Valid search history entry is required.' });
        return;
      }
      const sanitized = sanitizeServerSearchHistoryEntry(rawEntry);
      const current = await readServerSearchHistoryCache();
      const merged = [
        sanitized,
        ...current.entries.filter((item) => item.id !== sanitized.id),
      ]
        .sort((a, b) => Date.parse(b.searchedAt) - Date.parse(a.searchedAt))
        .slice(0, MAX_SERVER_SEARCH_HISTORY);

      const requestedDiscoverId =
        typeof body?.discoverRecentId === 'string' && body.discoverRecentId.trim()
          ? body.discoverRecentId.trim()
          : current.discoverRecentId;

      const next: ServerSearchHistoryCacheFile = {
        entries: merged,
        discoverRecentId: requestedDiscoverId ?? merged[0]?.id ?? null,
        clearedAt: current.clearedAt,
        updatedAt: new Date().toISOString(),
      };
      await writeServerSearchHistoryCache(next);
      res.json({ ok: true, count: merged.length });
    } catch {
      res.status(500).json({ error: 'Failed to save search history.' });
    }
  });

  app.put('/api/search-history/sync', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const rawEntries = Array.isArray(body?.entries) ? body.entries : [];
      const current = await readServerSearchHistoryCache();
      const map = new Map<string, RecentSearchEntry>();
      for (const item of rawEntries) {
        if (!isValidServerSearchHistoryEntry(item)) continue;
        const clean = sanitizeServerSearchHistoryEntry(item);
        map.set(clean.id, clean);
      }
      for (const item of current.entries) {
        if (!map.has(item.id)) {
          map.set(item.id, item);
        }
      }
      const merged = Array.from(map.values())
        .sort((a, b) => Date.parse(b.searchedAt) - Date.parse(a.searchedAt))
        .slice(0, MAX_SERVER_SEARCH_HISTORY);

      const requestedDiscoverId =
        typeof body?.discoverRecentId === 'string' && body.discoverRecentId.trim()
          ? body.discoverRecentId.trim()
          : current.discoverRecentId;

      const next: ServerSearchHistoryCacheFile = {
        entries: merged,
        discoverRecentId:
          requestedDiscoverId && merged.some((e) => e.id === requestedDiscoverId)
            ? requestedDiscoverId
            : merged[0]?.id ?? null,
        clearedAt: current.clearedAt,
        updatedAt: new Date().toISOString(),
      };
      await writeServerSearchHistoryCache(next);
      res.json(next);
    } catch {
      res.status(500).json({ error: 'Failed to sync search history.' });
    }
  });

  app.patch('/api/search-history/discover-pin', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const discoverRecentId =
        typeof body?.discoverRecentId === 'string' && body.discoverRecentId.trim()
          ? body.discoverRecentId.trim()
          : null;
      const current = await readServerSearchHistoryCache();
      const next: ServerSearchHistoryCacheFile = {
        ...current,
        discoverRecentId,
        updatedAt: new Date().toISOString(),
      };
      await writeServerSearchHistoryCache(next);
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: 'Failed to update pinned search.' });
    }
  });

  app.delete('/api/search-history/:id', async (req, res) => {
    try {
      const searchId = typeof req.params.id === 'string' ? req.params.id.trim() : '';
      const current = await readServerSearchHistoryCache();
      const remaining = current.entries.filter((item) => item.id !== searchId);
      const nextDiscoverId =
        current.discoverRecentId === searchId
          ? remaining[0]?.id ?? null
          : current.discoverRecentId;
      const next: ServerSearchHistoryCacheFile = {
        entries: remaining,
        discoverRecentId: nextDiscoverId,
        clearedAt: current.clearedAt,
        updatedAt: new Date().toISOString(),
      };
      await writeServerSearchHistoryCache(next);
      res.json({ ok: true, count: remaining.length });
    } catch {
      res.status(500).json({ error: 'Failed to delete search history item.' });
    }
  });

  app.delete('/api/search-history', async (_req, res) => {
    try {
      const next: ServerSearchHistoryCacheFile = {
        entries: [],
        discoverRecentId: null,
        clearedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      await writeServerSearchHistoryCache(next);
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: 'Failed to clear search history.' });
    }
  });

  // Persistent Product Studio Generated Prompts endpoints (survives reloads, cache clears & quota caps)
  app.get('/api/studio-prompts', async (_req, res) => {
    try {
      const cache = await readServerStudioPromptsCache();
      res.json(cache);
    } catch {
      res.json({
        productAnalysisCache: {},
        ideaPlansCache: {},
        stylePromptsCache: {},
        voiceoverScriptsCache: {},
        updatedAt: new Date(0).toISOString(),
      });
    }
  });

  app.put('/api/studio-prompts/sync', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const current = await readServerStudioPromptsCache();
      const merged = mergeServerStudioPromptsData(current, {
        productAnalysisCache:
          body?.productAnalysisCache && typeof body.productAnalysisCache === 'object'
            ? (body.productAnalysisCache as Record<string, ProductAiAnalysis>)
            : undefined,
        ideaPlansCache:
          body?.ideaPlansCache && typeof body.ideaPlansCache === 'object'
            ? (body.ideaPlansCache as Record<
                string,
                Partial<Record<VideoIdeaIndex, VideoAdPlan>>
              >)
            : undefined,
        stylePromptsCache:
          body?.stylePromptsCache && typeof body.stylePromptsCache === 'object'
            ? (body.stylePromptsCache as Record<string, ProductStylePromptsMap>)
            : undefined,
        voiceoverScriptsCache:
          body?.voiceoverScriptsCache && typeof body.voiceoverScriptsCache === 'object'
            ? (body.voiceoverScriptsCache as Record<string, ProductVoiceoverScriptsMap>)
            : undefined,
      });
      await writeServerStudioPromptsCache(merged);
      res.json(merged);
    } catch {
      res.status(500).json({ error: 'Failed to sync Product Studio prompts.' });
    }
  });

  app.post('/api/studio-prompts/upsert', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const productId = typeof body?.productId === 'string' ? body.productId.trim().slice(0, 120) : '';
      if (!productId) {
        res.status(400).json({ error: 'Valid productId is required.' });
        return;
      }

      const current = await readServerStudioPromptsCache();
      const next: ServerStudioPromptsCacheFile = {
        productAnalysisCache: { ...current.productAnalysisCache },
        ideaPlansCache: { ...current.ideaPlansCache },
        stylePromptsCache: { ...current.stylePromptsCache },
        voiceoverScriptsCache: { ...current.voiceoverScriptsCache },
        updatedAt: new Date().toISOString(),
      };

      if (body?.analysis && typeof body.analysis === 'object' && !Array.isArray(body.analysis)) {
        // Explicit replace when client explicitly deletes saved items, or non-destructive merge otherwise
        if (body.replaceAnalysis === true) {
          next.productAnalysisCache[productId] = body.analysis as ProductAiAnalysis;
        } else {
          const merged = mergeServerSingleAnalysis(
            next.productAnalysisCache[productId],
            body.analysis as ProductAiAnalysis
          );
          if (merged) {
            next.productAnalysisCache[productId] = merged;
          }
        }
      }

      const rawIdeaIdx = body?.ideaIndex;
      if (
        (rawIdeaIdx === 0 || rawIdeaIdx === 1 || rawIdeaIdx === 2) &&
        body?.plan &&
        typeof body.plan === 'object'
      ) {
        next.ideaPlansCache[productId] = {
          ...(next.ideaPlansCache[productId] ?? {}),
          [rawIdeaIdx]: body.plan as VideoAdPlan,
        };
      }

      if (
        body?.replaceProductStylePrompts === true &&
        body?.productStylePrompts &&
        typeof body.productStylePrompts === 'object' &&
        !Array.isArray(body.productStylePrompts)
      ) {
        const cleanStyleMap = sanitizeServerStylePromptsCache({
          [productId]: body.productStylePrompts,
        });
        if (cleanStyleMap[productId] && Object.keys(cleanStyleMap[productId]).length > 0) {
          next.stylePromptsCache[productId] = cleanStyleMap[productId];
        } else {
          delete next.stylePromptsCache[productId];
        }
      } else if (
        typeof body?.styleId === 'string' &&
        body.styleId.trim() &&
        body?.stylePrompt &&
        typeof body.stylePrompt === 'object'
      ) {
        const cleanStyleId = body.styleId.trim().slice(0, 100);
        const cleanStyleMap = sanitizeServerStylePromptsCache({
          [productId]: { [cleanStyleId]: body.stylePrompt },
        });
        const incomingEntry = cleanStyleMap[productId]?.[cleanStyleId];
        if (incomingEntry) {
          const existingEntry = next.stylePromptsCache[productId]?.[cleanStyleId];
          const mergedEntry =
            mergeServerStylePromptEntries(existingEntry, incomingEntry) ?? incomingEntry;
          next.stylePromptsCache[productId] = {
            ...(next.stylePromptsCache[productId] ?? {}),
            [cleanStyleId]: mergedEntry,
          };
        }
      }

      if (
        body?.replaceProductVoiceoverScripts === true &&
        body?.productVoiceoverScripts &&
        typeof body.productVoiceoverScripts === 'object' &&
        !Array.isArray(body.productVoiceoverScripts)
      ) {
        const cleanVoiceMap = sanitizeServerVoiceoverScriptsCache({
          [productId]: body.productVoiceoverScripts,
        });
        if (cleanVoiceMap[productId] && Object.keys(cleanVoiceMap[productId]).length > 0) {
          next.voiceoverScriptsCache[productId] = cleanVoiceMap[productId];
        } else {
          delete next.voiceoverScriptsCache[productId];
        }
      } else if (
        typeof body?.voiceoverStyleId === 'string' &&
        body.voiceoverStyleId.trim() &&
        body?.voiceoverScript &&
        typeof body.voiceoverScript === 'object'
      ) {
        const cleanStyleId = body.voiceoverStyleId.trim().slice(0, 100);
        const cleanVoiceMap = sanitizeServerVoiceoverScriptsCache({
          [productId]: { [cleanStyleId]: body.voiceoverScript },
        });
        const incomingEntry = cleanVoiceMap[productId]?.[cleanStyleId];
        if (incomingEntry) {
          const existingEntry = next.voiceoverScriptsCache[productId]?.[cleanStyleId];
          const mergedEntry =
            mergeServerVoiceoverScriptEntries(existingEntry, incomingEntry) ?? incomingEntry;
          next.voiceoverScriptsCache[productId] = {
            ...(next.voiceoverScriptsCache[productId] ?? {}),
            [cleanStyleId]: mergedEntry,
          };
        }
      }

      await writeServerStudioPromptsCache(next);
      res.json({ ok: true, updatedAt: next.updatedAt });
    } catch {
      res.status(500).json({ error: 'Failed to save Product Studio prompt.' });
    }
  });

  // Ultra-lean (~0.2 cr) Kalodata-only Search (Default Best Matches, Keyword, Multi-Category, or Single Product Link)
  app.post('/api/products/search', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const rawQuery = typeof body?.query === 'string' ? body.query.trim().slice(0, 2048) : '';
      const rawCateIds = Array.isArray(body?.cateIds) ? body.cateIds : [];
      const cateIds = rawCateIds
        .filter((item): item is string => typeof item === 'string')
        .map((id) => id.trim())
        .filter((id) => /^\d{3,15}$/.test(id))
        .slice(0, 12);

      const forceRefresh = body?.forceRefresh === true;
      const rawPageNumber = parseOptionalNumber(body?.pageNumber);
      const pageNumber =
        rawPageNumber !== null ? Math.max(1, Math.min(10, Math.floor(rawPageNumber))) : 1;
      const rawPageSize = parseOptionalNumber(body?.pageSize);
      const pageSize =
        rawPageSize !== null && rawPageSize > 0
          ? Math.max(1, Math.min(100, Math.floor(rawPageSize)))
          : 20;
      const dateRange: 'last7Day' | 'last30Day' =
        body?.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
      const minBalanceReserve = parseOptionalNumber(body?.minBalanceReserve);
      const maxSpendRemaining = parseOptionalNumber(body?.maxSpendRemaining);

      const rawCateMeta =
        body?.selectedCategoryMeta && typeof body.selectedCategoryMeta === 'object'
          ? (body.selectedCategoryMeta as Record<string, unknown>)
          : null;
      const selectedCategoryMeta =
        rawCateMeta && typeof rawCateMeta.id === 'string' && /^\d{3,15}$/.test(rawCateMeta.id.trim())
          ? {
              id: rawCateMeta.id.trim(),
              my: typeof rawCateMeta.my === 'string' ? rawCateMeta.my.trim().slice(0, 80) : undefined,
              en: typeof rawCateMeta.en === 'string' ? rawCateMeta.en.trim().slice(0, 80) : undefined,
            }
          : null;

      const result = await searchSilentVisualProducts({
        query: rawQuery,
        cateIds,
        selectedCategoryMeta,
        pageNumber,
        pageSize,
        dateRange,
        forceRefresh,
        guardrails: {
          minBalanceReserve,
          maxSpendRemaining,
          estimatedCost: 0.2,
        },
      });
      res.json(result);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Retry AI Myanmar/English explanation on already-fetched Kalodata products (0 Kalodata credits)
  app.post('/api/products/explain', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const rawProducts = Array.isArray(body?.products) ? (body.products as ProductItem[]) : [];
      if (rawProducts.length === 0) {
        res.status(400).json({ error: 'No products provided to explain.' });
        return;
      }
      const explained = await explainExistingProducts(rawProducts);
      res.json({ products: explained });
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Fast on-demand product title & seller description translation (Burmese + English + Thai, 0 Kalodata credits)
  app.post('/api/products/translate-title', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const kind = body?.kind === 'description' ? 'description' : 'title';
      const maxLen = kind === 'description' ? 2500 : 400;
      const title = typeof body?.title === 'string' ? body.title.trim().slice(0, maxLen) : '';
      if (!title) {
        res.status(400).json({ error: 'Text to translate is required.' });
        return;
      }
      const translations = await translateProductTitle(title, kind);
      res.json(translations);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Choice (ခ): Single-Product Optional Deep Kalodata Enrichment inside Video Studio
  app.post('/api/products/enrich', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const productId = typeof body?.productId === 'string' ? body.productId.trim().slice(0, 64) : '';
      if (!productId) {
        res.status(400).json({ error: 'Valid productId is required.' });
        return;
      }

      const rawOptions =
        body?.options && typeof body.options === 'object'
          ? (body.options as Record<string, unknown>)
          : {};

      const options = {
        includeDetails: rawOptions.includeDetails === true,
        includeSpecs: rawOptions.includeSpecs === true,
        includeComments: rawOptions.includeComments === true,
        ...(rawOptions.dateRange === 'last30Day' || rawOptions.dateRange === 'last7Day'
          ? { dateRange: rawOptions.dateRange as 'last7Day' | 'last30Day' }
          : {}),
      };

      const minBalanceReserve = parseOptionalNumber(body?.minBalanceReserve);
      const maxSpendRemaining = parseOptionalNumber(body?.maxSpendRemaining);

      const result = await enrichSingleKalodataProduct(productId, options, {
        minBalanceReserve,
        maxSpendRemaining,
      });
      res.json(result);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // AI Deep Product Analysis strictly grounded in available Kalodata data (0 Kalodata credits)
  app.post('/api/products/analyze', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const product = body?.product as ProductItem | undefined;

      if (
        !product ||
        typeof product !== 'object' ||
        typeof product.thaiTitle !== 'string' ||
        !product.thaiTitle.trim()
      ) {
        res.status(400).json({ error: 'Valid product details are required.' });
        return;
      }

      const safeProduct = sanitizeProductPayloadForAi(product, { forVideoPlan: false });
      const rawExcluded = Array.isArray(body?.excludeIdeas) ? body.excludeIdeas : [];
      const excludeIdeas = rawExcluded
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
        .slice(0, 12)
        .map((item) => ({
          title: typeof item.title === 'string' ? item.title.trim().slice(0, 180) : '',
          creativeAngle:
            typeof item.creativeAngle === 'string'
              ? item.creativeAngle.trim().slice(0, 140)
              : undefined,
          targetAudience:
            typeof item.targetAudience === 'string'
              ? item.targetAudience.trim().slice(0, 140)
              : undefined,
        }))
        .filter((item) => item.title.length > 0);

      const userHint =
        typeof body?.userHint === 'string' ? body.userHint.trim().slice(0, 800) : '';

      await streamNdjsonAction(req, res, async (onProgress) => {
        const analysis = await analyzeProductWithAi(safeProduct, onProgress, {
          excludeIdeas,
          userHint: userHint || undefined,
        });
        return { analysis };
      });
    } catch (err) {
      if (res.headersSent) {
        res.end();
        return;
      }
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Part 2 (11-Lesson AI Visual Artist): Generate Copy-Paste-Ready 9:16 Keyframe Image & I2V Motion Prompts (0 Kalodata credits)
  app.post('/api/products/visual-prompts', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const product = body?.product as ProductItem | undefined;
      const idea = body?.idea as DeepVideoIdeaBlueprint | undefined;

      if (
        !product ||
        typeof product !== 'object' ||
        typeof product.thaiTitle !== 'string' ||
        !product.thaiTitle.trim()
      ) {
        res.status(400).json({ error: 'Valid product details are required.' });
        return;
      }

      if (
        !idea ||
        typeof idea !== 'object' ||
        typeof idea.id !== 'string' ||
        !idea.blueprint ||
        typeof idea.blueprint !== 'object'
      ) {
        res.status(400).json({ error: 'Valid video idea blueprint is required.' });
        return;
      }

      const safeProduct = sanitizeProductPayloadForAi(product, { forVideoPlan: true });
      const referenceImageMode =
        body?.referenceImageMode === 'pure_concept'
          ? 'pure_concept'
          : 'product_reference_attached';
      const userHint =
        typeof body?.userHint === 'string' ? body.userHint.trim().slice(0, 600) : '';

      await streamNdjsonAction(req, res, async (onProgress) => {
        const productionSheet = await generateVisualProductionSheetWithAi(
          safeProduct,
          idea,
          onProgress,
          {
            referenceImageMode,
            userHint: userHint || undefined,
          }
        );
        return { productionSheet };
      });
    } catch (err) {
      if (res.headersSent) {
        res.end();
        return;
      }
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Dedicated multi-language TikTok Shop SEO Pack generator (0 Kalodata credits)
  app.post('/api/products/seo-pack', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const product = body?.product as ProductItem | undefined;

      if (
        !product ||
        typeof product !== 'object' ||
        typeof product.thaiTitle !== 'string' ||
        !product.thaiTitle.trim()
      ) {
        res.status(400).json({ error: 'Valid product details are required.' });
        return;
      }

      const safeProduct = sanitizeProductPayloadForAi(product, { forVideoPlan: false });
      const rawLang = body?.languagePreference;
      const languagePreference =
        rawLang === 'my' || rawLang === 'th' || rawLang === 'en' || rawLang === 'mix'
          ? rawLang
          : 'auto';
      const userHint =
        typeof body?.userHint === 'string' ? body.userHint.trim().slice(0, 800) : '';

      await streamNdjsonAction(req, res, async (onProgress) => {
        const seoPack = await generateTikTokSeoPackWithAi(safeProduct, onProgress, {
          languagePreference,
          userHint: userHint || undefined,
        });
        return { seoPack };
      });
    } catch (err) {
      if (res.headersSent) {
        res.end();
        return;
      }
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // AI Custom One-Line Style Prompt generator (requires reference product image, 0 Kalodata credits)
  app.post('/api/products/style-prompt', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const product = body?.product as ProductItem | undefined;
      const styleId = body?.styleId;
      const hasReferenceImage = body?.hasReferenceImage === true;
      const customNote =
        typeof body?.customNote === 'string' ? body.customNote.trim().slice(0, 240) : undefined;
      const previousPrompt =
        typeof body?.previousPrompt === 'string'
          ? body.previousPrompt.trim().slice(0, 600)
          : undefined;
      const patternId = isValidStudioPatternId(body?.patternId) ? body.patternId : undefined;
      const stageId = isValidStudioPatternStageId(body?.stageId) ? body.stageId : undefined;

      if (!hasReferenceImage) {
        res.status(400).json({
          error: 'Reference product image is required before generating a prompt.',
          code: 'REFERENCE_IMAGE_REQUIRED',
        });
        return;
      }

      if (
        !product ||
        typeof product !== 'object' ||
        typeof product.thaiTitle !== 'string' ||
        !product.thaiTitle.trim()
      ) {
        res.status(400).json({ error: 'Valid product details are required.' });
        return;
      }

      if (!isValidPromptStyleId(styleId)) {
        res.status(400).json({ error: 'Valid ready-made prompt style ID is required.' });
        return;
      }

      const safeProduct = sanitizeProductPayloadForAi(product, { forVideoPlan: false });
      const result = await generateCustomStylePromptWithAi({
        product: safeProduct,
        styleId,
        hasReferenceImage: true,
        customNote,
        previousPrompt,
        patternId,
        stageId,
      });

      // Immediately persist generated AI Custom Prompt to server disk cache
      if (typeof product.id === 'string' && product.id.trim()) {
        try {
          const current = await readServerStudioPromptsCache();
          const savedEntry: SavedStylePromptEntry = {
            prompt: result.prompt,
            fitNoteMy: result.fitNoteMy,
            angleLabel: result.angleLabel,
            generatedAt: result.generatedAt,
            ...(customNote ? { customNote } : {}),
          };
          const merged = mergeServerStudioPromptsData(current, {
            stylePromptsCache: {
              [product.id.trim()]: {
                [styleId]: savedEntry,
              },
            },
          });
          await writeServerStudioPromptsCache(merged);
        } catch {
          // Non-fatal: client also persists to localStorage & IndexedDB
        }
      }

      res.json(result);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // AI Freestyle Random One-Line Category Prompt generator (category-driven, NOT tied to any ready-made style)
  app.post('/api/products/category-prompt', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const product = body?.product as ProductItem | undefined;
      const categoryId = body?.categoryId;
      const hasReferenceImage = body?.hasReferenceImage === true;
      const customNote =
        typeof body?.customNote === 'string' ? body.customNote.trim().slice(0, 240) : undefined;
      const previousPrompts = Array.isArray(body?.previousPrompts)
        ? body.previousPrompts
            .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
            .map((item) => item.trim().slice(0, 600))
            .slice(0, 6)
        : undefined;

      if (!hasReferenceImage) {
        res.status(400).json({
          error: 'Reference product image is required before generating a prompt.',
          code: 'REFERENCE_IMAGE_REQUIRED',
        });
        return;
      }

      if (
        !product ||
        typeof product !== 'object' ||
        typeof product.thaiTitle !== 'string' ||
        !product.thaiTitle.trim()
      ) {
        res.status(400).json({ error: 'Valid product details are required.' });
        return;
      }

      if (!isValidPromptStyleCategoryId(categoryId)) {
        res.status(400).json({ error: 'Valid prompt category ID is required.' });
        return;
      }

      const safeProduct = sanitizeProductPayloadForAi(product, { forVideoPlan: false });
      const result = await generateCategoryRandomPromptWithAi({
        product: safeProduct,
        categoryId,
        hasReferenceImage: true,
        customNote,
        previousPrompts,
      });

      // Immediately persist generated AI Category Random Prompt to server disk cache under cat:<categoryId>
      if (typeof product.id === 'string' && product.id.trim()) {
        try {
          const current = await readServerStudioPromptsCache();
          const savedEntry: SavedStylePromptEntry = {
            prompt: result.prompt,
            fitNoteMy: result.fitNoteMy,
            angleLabel: result.angleLabel,
            generatedAt: result.generatedAt,
            ...(customNote ? { customNote } : {}),
          };
          const merged = mergeServerStudioPromptsData(current, {
            stylePromptsCache: {
              [product.id.trim()]: {
                [`cat:${categoryId}`]: savedEntry,
              },
            },
          });
          await writeServerStudioPromptsCache(merged);
        } catch {
          // Non-fatal: client also persists to localStorage & IndexedDB
        }
      }

      res.json(result);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // AI Myanmar Voiceover Script + Google AI Studio TTS Expression & Voice Settings generator (0 Kalodata credits)
  app.post('/api/products/voiceover-script', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const product = body?.product as ProductItem | undefined;
      const styleId = body?.styleId;
      const duration = body?.duration ?? 'standard_15s';
      const includePrice = body?.includePrice !== false;
      const customNote =
        typeof body?.customNote === 'string' ? body.customNote.trim().slice(0, 240) : undefined;
      const previousScript =
        typeof body?.previousScript === 'string'
          ? body.previousScript.trim().slice(0, 1200)
          : undefined;
      const patternId = isValidStudioPatternId(body?.patternId) ? body.patternId : undefined;
      const stageId = isValidStudioPatternStageId(body?.stageId) ? body.stageId : undefined;

      if (
        !product ||
        typeof product !== 'object' ||
        typeof product.thaiTitle !== 'string' ||
        !product.thaiTitle.trim()
      ) {
        res.status(400).json({ error: 'Valid product details are required.' });
        return;
      }

      if (!isValidVoiceoverStyleId(styleId)) {
        res.status(400).json({ error: 'Valid voiceover script style ID is required.' });
        return;
      }

      if (!isValidVoiceoverDuration(duration)) {
        res.status(400).json({ error: 'Valid voiceover duration is required.' });
        return;
      }

      const safeProduct = sanitizeProductPayloadForAi(product, { forVideoPlan: true });
      const result = await generateVoiceoverScriptWithAi({
        product: safeProduct,
        styleId,
        duration,
        includePrice,
        customNote,
        previousScript,
        patternId,
        stageId,
      });

      res.json(result);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // AI Stealth UGC + Story-Driven On-Screen Typing Text sequence generator (0 Kalodata credits)
  app.post('/api/products/on-screen-text', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const product = body?.product as ProductItem | undefined;
      const rawStyleId = body?.styleId;
      const lineCount = body?.lineCount ?? 'lines_5';
      const animationMode = body?.animationMode ?? 'stack_down';
      const customNote =
        typeof body?.customNote === 'string' ? body.customNote.trim().slice(0, 1200) : undefined;
      const previousLines = Array.isArray(body?.previousLines)
        ? body.previousLines
            .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
            .map((item) => item.trim().slice(0, 180))
            .slice(0, 6)
        : undefined;
      const previousStyleIds = Array.isArray(body?.previousStyleIds)
        ? body.previousStyleIds
            .filter((item) => isValidOnScreenTextStyleId(item))
            .slice(0, 10)
        : undefined;

      if (
        !product ||
        typeof product !== 'object' ||
        typeof product.thaiTitle !== 'string' ||
        !product.thaiTitle.trim()
      ) {
        res.status(400).json({ error: 'Valid product details are required.' });
        return;
      }

      const resolvedStyleId =
        rawStyleId === undefined || rawStyleId === null || rawStyleId === '' || rawStyleId === 'auto'
          ? 'auto'
          : rawStyleId;

      if (resolvedStyleId !== 'auto' && !isValidOnScreenTextStyleId(resolvedStyleId)) {
        res.status(400).json({ error: 'Valid on-screen text style ID is required.' });
        return;
      }

      if (!isValidOnScreenTextLineCountId(lineCount)) {
        res.status(400).json({ error: 'Valid on-screen text line count is required.' });
        return;
      }

      if (!isValidOnScreenTextAnimationMode(animationMode)) {
        res.status(400).json({ error: 'Valid typing animation mode is required.' });
        return;
      }

      const safeProduct = sanitizeProductPayloadForAi(product, { forVideoPlan: true });
      const result = await generateOnScreenTextWithAi({
        product: safeProduct,
        styleId: resolvedStyleId,
        lineCount,
        animationMode,
        customNote,
        previousLines,
        previousStyleIds,
      });

      res.json(result);
    } catch (err) {
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  app.post('/api/video/generate', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const product = body?.product as ProductItem | undefined;
      const rawIdeaIndex = parseOptionalNumber(body?.ideaIndex);
      const ideaIndex =
        rawIdeaIndex === 1 || rawIdeaIndex === 2 ? rawIdeaIndex : 0;
      const concept =
        body?.concept && typeof body.concept === 'object'
          ? (body.concept as VideoIdeaConcept)
          : undefined;
      const videoIdeasPack =
        body?.videoIdeasPack && typeof body.videoIdeasPack === 'object'
          ? (body.videoIdeasPack as VideoIdeasStrategyPack)
          : undefined;

      if (
        !product ||
        typeof product !== 'object' ||
        typeof product.thaiTitle !== 'string' ||
        !product.thaiTitle.trim() ||
        !product.clearTitle ||
        typeof product.clearTitle.en !== 'string'
      ) {
        res.status(400).json({ error: 'Valid product details are required.' });
        return;
      }

      const safeProduct = sanitizeProductPayloadForAi(product, { forVideoPlan: true });

      await streamNdjsonAction(req, res, async (onProgress) => {
        const plan = await generateIdeaVideoPlan(
          {
            product: safeProduct,
            ideaIndex,
            concept,
            videoIdeasPack,
          },
          onProgress
        );
        return { plan };
      });
    } catch (err) {
      if (res.headersSent) {
        res.end();
        return;
      }
      const mapped = mapApiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  // Safe product image download proxy (strict HTTPS allowlisted TikTok/Kalodata CDNs only)
  app.get('/api/media/download', async (req, res) => {
    try {
      const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
      const rawFilename = typeof req.query.filename === 'string' ? req.query.filename : '';
      const { buffer, contentType } = await downloadAllowedProductImage(rawUrl);
      const safeName = sanitizeDownloadFilename(rawFilename, contentType);

      res.setHeader('Content-Type', contentType);
      res.setHeader('Content-Length', String(buffer.byteLength));
      res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'private, max-age=3600');
      res.status(200).send(buffer);
    } catch (err) {
      if (err instanceof ImageDownloadError) {
        res.status(err.status).json({ error: err.message, code: err.code });
        return;
      }
      res.status(502).json({
        error: 'Unable to download product image.',
        code: 'IMAGE_DOWNLOAD_FAILED',
      });
    }
  });

  // Ensure unknown /api/* paths always return JSON 404 instead of falling through to SPA HTML
  app.use('/api', (_req, res) => {
    res.status(404).json({
      error: 'API endpoint not found.',
      code: 'API_NOT_FOUND',
    });
  });

  // Ensure Express middleware errors on /api/* (e.g. malformed JSON, payload limit) always return JSON
  app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (!req.path.startsWith('/api')) {
      next(err);
      return;
    }
    if (res.headersSent) {
      next(err);
      return;
    }
    const status =
      typeof err === 'object' &&
      err !== null &&
      'status' in err &&
      typeof (err as { status?: unknown }).status === 'number'
        ? (err as { status: number }).status
        : 500;
    const isSyntaxError = err instanceof SyntaxError && status === 400;
    res.status(status >= 400 && status < 600 ? status : 500).json({
      error: isSyntaxError
        ? 'Invalid JSON request body.'
        : 'Server encountered an unexpected error. Please try again.',
      code: isSyntaxError ? 'INVALID_JSON' : 'SERVER_ERROR',
    });
  });

  return app;
}

async function startServer() {
  const app = createApiApp();
  const PORT = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SiamVisual server running on http://localhost:${PORT}`);
  });
}

const isDirectExecution =
  typeof process.argv[1] === 'string' &&
  path.resolve(process.argv[1]) === path.resolve(__filename);

if (!process.env.VERCEL && isDirectExecution) {
  startServer();
}
