import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  Check,
  RefreshCw,
  WifiOff,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CompactFilterBar } from './components/CompactFilterBar';
import {
  CREATOR_DETAIL_FETCH_COST,
  CreatorDetailModal,
} from './components/CreatorDetailModal';
import { CreditConfirmDialog, type CreditConfirmRequest } from './components/CreditConfirmDialog';
import { DiscoveryFilterBar } from './components/DiscoveryFilterBar';
import { HistoryView } from './components/HistoryView';
import { KalodataBar } from './components/KalodataBar';
import { PAGE_SHELL_CLASS } from './components/PageHeaderBar';
import { ProductCard } from './components/ProductCard';
import {
  CREATOR_RANK_BOARD_SYNC_COST,
  ProductRankBoardView,
  RANK_BOARD_SYNC_COST,
} from './components/ProductRankBoardView';
import { ScoreDetailDialog } from './components/ScoreDetailDialog';
import { SearchConfigDrawer } from './components/SearchConfigDrawer';
import { SearchHistoryView } from './components/SearchHistoryView';
import { type ActiveTab, TopBar } from './components/TopBar';
import { type StudioSubpage, VideoStudioView } from './components/VideoStudioView';
import { TRANSLATIONS } from './i18n';
import {
  doesProductMatchCategory,
  doesProductMatchSelectedCategories,
  localizeCategories,
} from './lib/categoryTranslations';
import {
  applyLeaderboardRankCrossCheck,
  buildCreatorRankBoardSummary,
  getTikTokShopTotalMarketGmvThb,
  isAffiliateCreator,
  normalizeCreatorSearchQuery,
} from './lib/creatorRankAnalytics';
import {
  applyDiscoveryFiltersAndSort,
  DEFAULT_DISCOVERY_FILTER_STATE,
  DEFAULT_SEARCH_DATE_RANGE,
  DEFAULT_SEARCH_PAGE_SIZE,
  type DiscoveryFilterState,
  RECOMMENDED_DISCOVERY_FILTER_STATE,
  resolveAppliedDiscoveryFilterAfterSearch,
  type SearchConfigDraft,
  type SearchDateRangeOption,
  type SearchPageSizeOption,
} from './lib/discoveryFilterEngine';
import { inspectQueryLink } from './lib/productLinkInspector';
import { useBackHistoryLayer } from './lib/backHistory';
import {
  buildProductIntelligenceView,
  sortProductsByV2Overall,
} from './lib/productIntelligenceView';
import { evaluateProductCommercialV2 } from './lib/scoringEngineV2';
import {
  buildStrategySnapshotsMap,
  loadProductSnapshotsFromStorage,
  mergeRestoredProductSnapshots,
  recordProductSnapshotsInStorage,
} from './lib/snapshotStore';
import { evaluateProductStrategiesV2 } from './lib/strategyEngineV2';
import {
  applyCreatorRankPatch,
  clearAllRecentSearches,
  clearStudioSession,
  compactRankBoardSnapshotForStorage,
  compactRecentSearchEntryForStorage,
  type CreatorRankUpdatePatch,
  deleteStylePromptVersionForProduct,
  deleteVoiceoverScriptVersionForProduct,
  exportHistoryBackup,
  getCreatorDetailCacheKey,
  getIdeaPlansForProduct,
  getSavedSeoPacks,
  getVisualProductionSheetVersions,
  hydrateProductFromStorage,
  hydrateProductsFromStorage,
  loadAllCreatorRankBoardSnapshots,
  loadAllRankBoardSnapshots,
  loadAllRankBoardSnapshotsFromIdb,
  loadCachedCategories,
  loadCachedCategoriesFromIdb,
  loadCachedCategoriesRecord,
  loadCreatorDetailsCache,
  loadCreatorRankBoardSnapshot,
  loadCreatorSearchHistory,
  loadDeepInsightsCache,
  loadDiscoverRecentSearchId,
  loadIdeaPlansCache,
  loadKalodataLimits,
  loadPinchHintSeen,
  loadProductAnalysisCache,
  loadRankBoardSnapshot,
  loadRankBoardSnapshotFromIdb,
  loadRecentSearches,
  loadRecentSearchesFromIdb,
  loadRecentSearchTombstones,
  loadResultGridCols,
  loadSavedCreators,
  loadSavedHistory,
  loadStudioPromptsFromIdb,
  loadStudioSession,
  loadStylePromptsCache,
  loadOnScreenTextsCache,
  loadThemePreference,
  loadVoiceoverScriptsCache,
  mergeIdeaPlansCaches,
  mergeKalodataMetrics,
  mergeOnScreenTextsCaches,
  mergeProductAnalysisRecords,
  mergeRecentSearchLists,
  mergeRestoredHistory,
  mergeRestoredSavedCreators,
  mergeStylePromptsCaches,
  mergeValidatedMetricsSnapshots,
  mergeVoiceoverScriptsCaches,
  parseBackupFile,
  persistDeepInsightsCache,
  persistIdeaPlansCache,
  persistOnScreenTextsCache,
  persistProductAnalysisCache,
  persistRecentSearches,
  persistStylePromptsCache,
  persistVoiceoverScriptsCache,
  type RecentSearchTombstones,
  removeCreatorSearchHistory,
  removeHistoryEntry,
  removeRecentSearch,
  removeSavedCreator,
  resolveDiscoverRecentEntry,
  saveCachedCategories,
  saveCreatorDetailRecord,
  saveCreatorRankBoardSnapshot,
  saveDeepInsightForProduct,
  saveDiscoverRecentSearchId,
  saveIdeaPlanForProduct,
  saveKalodataLimits,
  savePinchHintSeen,
  saveProductAnalysisForProduct,
  saveRankBoardSnapshot,
  saveResultGridCols,
  saveStudioSession,
  saveStylePromptForProduct,
  saveThemePreference,
  saveVoiceoverScriptForProduct,
  syncCreatorSearchHistoryRank,
  syncProductInSavedHistory,
  syncSavedCreatorDetail,
  syncSavedCreatorRank,
  toggleSavedCreator,
  toggleSavedProduct,
  upsertCreatorSearchHistory,
  upsertHistoryEntry,
  upsertRecentSearch,
} from './lib/storage';
import type { PromptStyleId } from './lib/promptStyleLibrary';
import type {
  AiVisualProductionSheet,
  BilingualText,
  CardDensity,
  CreatorDetailRecord,
  CreatorRankBoardSnapshot,
  CreatorSearchHistoryEntry,
  DeepVideoIdeaBlueprint,
  KalodataCategoryItem,
  KalodataCreditBalance,
  KalodataLimitSettings,
  KalodataStatus,
  Language,
  ProductAiAnalysis,
  ProductDeepInsights,
  ProductEnrichOptions,
  ProductItem,
  ProductKalodataMetrics,
  ProductObservationSnapshot,
  ProductStylePromptsMap,
  ProductTikTokSeoPack,
  ProductValidatedMetrics,
  ProductVoiceoverScriptsMap,
  RankBoardCreatorItem,
  RankBoardEntityMode,
  RankBoardSnapshot,
  RecentSearchEntry,
  ResultGridCols,
  SavedCreatorEntry,
  SavedHistoryEntry,
  SavedStylePromptEntry,
  SavedVoiceoverScriptEntry,
  SearchDateRange,
  SeoLanguagePreference,
  Theme,
  VideoAdPlan,
  VideoIdeaIndex,
  VisualReferenceImageMode,
} from './types';

const LEAN_SEARCH_COST = 0.2;

async function parseApiJson<T>(
  response: Response,
  language: Language
): Promise<T> {
  const rawText = await response.text();
  if (!rawText.trim()) {
    throw new Error(
      language === 'my'
        ? 'Server မှ အချက်အလက် မရရှိပါ — ခဏစောင့်ပြီး ထပ်မံကြိုးစားပါ။'
        : 'Empty response from server. Please try again in a moment.'
    );
  }
  try {
    return JSON.parse(rawText) as T;
  } catch {
    throw new Error(
      language === 'my'
        ? 'Server ခဏပြန်စနေသည် သို့မဟုတ် ချိတ်ဆက်မှု ကြာသွားပါသည် — ခဏစောင့်ပြီး ထပ်မံကြိုးစားပါ။'
        : 'Server is restarting or took too long to respond. Please try again in a moment.'
    );
  }
}

async function parseApiStreamOrJson<T>(
  response: Response,
  language: Language
): Promise<T> {
  const contentType = response.headers.get('content-type')?.toLowerCase() || '';
  if (!contentType.includes('application/x-ndjson')) {
    const parsed = await parseApiJson<T & { error?: string }>(response, language);
    if (!response.ok) {
      throw new Error(parsed.error || 'Unable to complete AI request right now.');
    }
    return parsed;
  }

  let finalData: T | null = null;
  let streamError: string | null = null;

  const processLine = (rawLine: string) => {
    const line = rawLine.trim();
    if (!line) return;
    let frame: { type?: string; data?: T; error?: string; code?: string };
    try {
      frame = JSON.parse(line) as { type?: string; data?: T; error?: string; code?: string };
    } catch {
      return;
    }
    if (frame.type === 'result' && frame.data !== undefined) {
      finalData = frame.data;
    } else if (frame.type === 'error') {
      if (frame.code === 'API_KEY_REQUIRED') {
        streamError =
          language === 'my'
            ? 'Gemini API Key မချိတ်ဆက်ရသေးပါ — AI Studio ၏ Settings > Secrets ထဲတွင် GEMINI_API_KEY ထည့်သွင်း (သို့မဟုတ် ရွေးချယ်) ပေးပါ။'
            : 'Gemini API key is not configured yet — please check or select GEMINI_API_KEY in Settings > Secrets.';
      } else if (frame.code === 'AI_BUSY') {
        streamError =
          language === 'my'
            ? 'AI Server ခဏအလုပ်များနေပါသည် — စက္ကန့်အနည်းငယ်စောင့်ပြီး ထပ်မံနှိပ်ပေးပါ။'
            : 'AI server is temporarily busy due to high demand. Please try again in a few seconds.';
      } else {
        streamError = frame.error || 'Unable to complete AI request right now.';
      }
    }
  };

  if (response.body) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';
      for (const line of lines) {
        processLine(line);
      }
    }
    if (buffer.trim()) {
      processLine(buffer);
    }
  } else {
    const text = await response.text();
    for (const line of text.split('\n')) {
      processLine(line);
    }
  }

  if (streamError) {
    throw new Error(streamError);
  }
  if (finalData === null) {
    throw new Error(
      language === 'my'
        ? 'AI ဖန်တီးမှု ပြတ်တောက်သွားပါသည် — ထပ်မံကြိုးစားပေးပါ။'
        : 'AI generation was interrupted. Please try again.'
    );
  }
  return finalData;
}

export default function App() {
  const uiLanguage: Language = 'en';
  const initialStudioSession = useMemo(() => loadStudioSession(), []);
  const [theme, setTheme] = useState<Theme>(() => loadThemePreference());
  const [activeTab, setActiveTab] = useState<ActiveTab>(() =>
    initialStudioSession ? 'studio' : 'discover'
  );
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  // Kalodata API connection, live credit balance, drawer toggle & limits
  const [kalodataStatus, setKalodataStatus] = useState<KalodataStatus>({
    connected: false,
    keySource: 'none',
    maskedKey: null,
    balance: null,
  });
  const [isKalodataPanelOpen, setIsKalodataPanelOpen] = useState(false);
  const [kalodataLimits, setKalodataLimits] = useState<KalodataLimitSettings>(() =>
    loadKalodataLimits()
  );
  const [isConnectingKalodata, setIsConnectingKalodata] = useState(false);
  const [isRefreshingBalance, setIsRefreshingBalance] = useState(false);
  const [kalodataConnectError, setKalodataConnectError] = useState<string | null>(null);

  // Official + optionally synced live Thailand TikTok Shop categories
  const [categories, setCategories] = useState<KalodataCategoryItem[]>(() =>
    loadCachedCategories()
  );
  const [isSyncingCategories, setIsSyncingCategories] = useState(false);
  const manualCategorySyncAtRef = useRef<number>(0);

  // Recent searches auto-saved in browser localStorage (parsed once on mount)
  const [recentSearches, setRecentSearches] = useState<RecentSearchEntry[]>(() =>
    loadRecentSearches()
  );
  const [discoverRecentId, setDiscoverRecentId] = useState<string | null>(() =>
    loadDiscoverRecentSearchId()
  );
  const initialDiscoverSearch = resolveDiscoverRecentEntry(recentSearches, discoverRecentId);

  const [activeRecentId, setActiveRecentId] = useState<string | null>(
    () => initialDiscoverSearch?.id ?? null
  );
  const [restoredFromBrowser, setRestoredFromBrowser] = useState<boolean>(
    () => Boolean(initialDiscoverSearch)
  );

  // Search controls start clean with recommended defaults (100 items · 7d · Monetizable)
  const [query, setQuery] = useState<string>('');
  const [isSearchDrawerOpen, setIsSearchDrawerOpen] = useState<boolean>(false);
  const [searchPageSize, setSearchPageSize] = useState<SearchPageSizeOption>(
    DEFAULT_SEARCH_PAGE_SIZE
  );
  const [searchDateRange, setSearchDateRange] = useState<SearchDateRangeOption>(() =>
    initialDiscoverSearch?.products[0]?.kalodataMetrics?.dateRange === 'last30Day'
      ? 'last30Day'
      : DEFAULT_SEARCH_DATE_RANGE
  );
  const headerRef = useRef<HTMLElement | null>(null);
  const searchSectionRef = useRef<HTMLElement | null>(null);
  const categoryChipsAnchorRef = useRef<HTMLDivElement | null>(null);
  const rankBoardHeaderAnchorRef = useRef<HTMLElement | null>(null);
  const [headerHeight, setHeaderHeight] = useState<number>(60);
  const [headerSafeTop, setHeaderSafeTop] = useState<number>(0);
  const [showCompactBar, setShowCompactBar] = useState<boolean>(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState<boolean>(false);
  const [isBottomNavHidden, setIsBottomNavHidden] = useState<boolean>(false);
  const compactActiveRef = useRef<boolean>(false);
  const headerHiddenRef = useRef<boolean>(false);
  const bottomNavHiddenRef = useRef<boolean>(false);
  const [selectedCateIds, setSelectedCateIds] = useState<string[]>([]);
  const [storedGridCols, setStoredGridCols] = useState<ResultGridCols | null>(() =>
    loadResultGridCols()
  );
  const [viewportTier, setViewportTier] = useState<'mobile' | 'tablet' | 'desktop'>(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth < 640) return 'mobile';
    if (window.innerWidth < 1024) return 'tablet';
    return 'desktop';
  });
  const resultsGridRef = useRef<HTMLDivElement | null>(null);
  const pendingScrollAnchorRef = useRef<{ productId: string; prevTop: number } | null>(null);
  const zoomHudTimerRef = useRef<number | null>(null);
  const lastPinchEndedAtRef = useRef<number>(0);
  const [zoomHudText, setZoomHudText] = useState<string | null>(null);
  const [showPinchHint, setShowPinchHint] = useState<boolean>(() => !loadPinchHintSeen());

  const [evaluationNowMs, setEvaluationNowMs] = useState<number>(() => Date.now());

  // Append-only daily observation snapshots stored locally for longitudinal strategies (0 extra API calls)
  const [productSnapshots, setProductSnapshots] = useState<
    Record<string, ProductObservationSnapshot[]>
  >(() => loadProductSnapshotsFromStorage());

  const historicalSnapshotsByProductId = useMemo(
    () => buildStrategySnapshotsMap(productSnapshots, { nowMs: evaluationNowMs }),
    [productSnapshots, evaluationNowMs]
  );

  // Home Search Results initialize with the user's chosen (or latest) Recent History (0 cr)
  const [hasSearched, setHasSearched] = useState<boolean>(() => Boolean(initialDiscoverSearch));
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [products, setProducts] = useState<ProductItem[]>(() =>
    sortProductsByV2Overall(
      hydrateProductsFromStorage(initialDiscoverSearch?.products ?? [], { nowMs: evaluationNowMs }),
      { nowMs: evaluationNowMs }
    )
  );
  const [discoveryFilter, setDiscoveryFilter] = useState<DiscoveryFilterState>(() =>
    initialDiscoverSearch?.mode === 'single_link'
      ? { ...DEFAULT_DISCOVERY_FILTER_STATE, sortMode: 'search_score_desc' }
      : RECOMMENDED_DISCOVERY_FILTER_STATE
  );
  const [currentSearchPage, setCurrentSearchPage] = useState<number>(1);
  const [hasMorePages, setHasMorePages] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [lastSearchMode, setLastSearchMode] = useState<'rank' | 'single_link'>(
    () => initialDiscoverSearch?.mode ?? 'rank'
  );
  const [scoreDialogProduct, setScoreDialogProduct] = useState<ProductItem | null>(null);

  const hasSearchedRef = useRef(hasSearched);
  hasSearchedRef.current = hasSearched;
  const isSearchingRef = useRef(isSearching);
  isSearchingRef.current = isSearching;
  const productsCountRef = useRef(products.length);
  productsCountRef.current = products.length;
  const recentSearchesRef = useRef(recentSearches);
  recentSearchesRef.current = recentSearches;
  const discoverRecentIdRef = useRef(discoverRecentId);
  discoverRecentIdRef.current = discoverRecentId;

  // Studio state (restored seamlessly on reload if user was inside Product Studio)
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(() =>
    initialStudioSession
      ? hydrateProductFromStorage(initialStudioSession.product, { nowMs: evaluationNowMs })
      : null
  );
  const selectedProductIdRef = useRef<string | null>(selectedProduct?.id ?? null);
  const [studioSubpage, setStudioSubpage] = useState<StudioSubpage | undefined>(
    () => initialStudioSession?.subpage
  );
  const [stylePromptsCache, setStylePromptsCache] = useState<
    Record<string, ProductStylePromptsMap>
  >(() => loadStylePromptsCache());
  const stylePromptsCacheRef = useRef(stylePromptsCache);
  stylePromptsCacheRef.current = stylePromptsCache;
  const [voiceoverScriptsCache, setVoiceoverScriptsCache] = useState<
    Record<string, ProductVoiceoverScriptsMap>
  >(() => loadVoiceoverScriptsCache());
  const [activeIdeaPlans, setActiveIdeaPlans] = useState<Partial<Record<VideoIdeaIndex, VideoAdPlan>>>(
    () => (initialStudioSession ? getIdeaPlansForProduct(initialStudioSession.product.id) : {})
  );
  const [generatingIdeaIndex, setGeneratingIdeaIndex] = useState<VideoIdeaIndex | null>(null);
  const [planErrorByIdea, setPlanErrorByIdea] = useState<
    Partial<Record<VideoIdeaIndex, string | null>>
  >({});
  const [isEnrichingProduct, setIsEnrichingProduct] = useState(false);
  const [isAnalyzingProduct, setIsAnalyzingProduct] = useState(false);
  const [isGeneratingSeoPack, setIsGeneratingSeoPack] = useState(false);
  const [isGeneratingVisualPrompts, setIsGeneratingVisualPrompts] = useState(false);
  const [enrichError, setEnrichError] = useState<string | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [seoPackError, setSeoPackError] = useState<string | null>(null);
  const [visualPromptsError, setVisualPromptsError] = useState<string | null>(null);
  const [cameFromHistory, setCameFromHistory] = useState(
    () => initialStudioSession?.cameFromHistory ?? false
  );
  const [studioReturnTab, setStudioReturnTab] = useState<'discover' | 'rank_board' | 'history'>(
    () => initialStudioSession?.returnTab ?? 'discover'
  );

  // Per-tab scroll position memory (Phase 3 Item 15) + credit-safe Pull-to-Refresh state (Item 20)
  type ScrollableTab = 'discover' | 'rank_board' | 'search_history' | 'history';
  const tabScrollPositionsRef = useRef<Record<ScrollableTab, number>>({
    discover: 0,
    rank_board: 0,
    search_history: 0,
    history: 0,
  });
  const pendingTabScrollRestoreRef = useRef<ScrollableTab | null>(null);
  const [ptrPullDistance, setPtrPullDistance] = useState<number>(0);
  const [creditConfirmRequest, setCreditConfirmRequest] = useState<CreditConfirmRequest | null>(
    null
  );

  function saveTabScrollPosition(tab: ActiveTab) {
    if (tab === 'studio' || typeof window === 'undefined') return;
    tabScrollPositionsRef.current[tab] = Math.max(0, window.scrollY);
  }

  function restoreScrollForTab(tab: ScrollableTab) {
    if (pendingTabScrollRestoreRef.current !== tab || typeof window === 'undefined') return;
    pendingTabScrollRestoreRef.current = null;
    const targetY = tabScrollPositionsRef.current[tab] ?? 0;
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
    });
  }

  // Executive Thailand TikTok Shop Product Rank Board state (holds 7d & 30d simultaneously at 0 cr)
  const [rankBoardSnapshots, setRankBoardSnapshots] = useState<{
    last7Day: RankBoardSnapshot | null;
    last30Day: RankBoardSnapshot | null;
  }>(() => {
    const stored = loadAllRankBoardSnapshots();
    return {
      last7Day: stored.last7Day
        ? {
            ...stored.last7Day,
            products: hydrateProductsFromStorage(stored.last7Day.products, {
              nowMs: evaluationNowMs,
            }),
          }
        : null,
      last30Day: stored.last30Day
        ? {
            ...stored.last30Day,
            products: hydrateProductsFromStorage(stored.last30Day.products, {
              nowMs: evaluationNowMs,
            }),
          }
        : null,
    };
  });
  const rankBoardSnapshotsRef = useRef(rankBoardSnapshots);
  rankBoardSnapshotsRef.current = rankBoardSnapshots;

  const [rankBoardDateRange, setRankBoardDateRange] = useState<SearchDateRange>(() => {
    const latest = loadRankBoardSnapshot();
    if (latest?.dateRange === 'last30Day' || latest?.dateRange === 'last7Day') {
      return latest.dateRange;
    }
    if (rankBoardSnapshots.last30Day && !rankBoardSnapshots.last7Day) {
      return 'last30Day';
    }
    return 'last7Day';
  });
  const rankBoardDateRangeRef = useRef<SearchDateRange>(rankBoardDateRange);
  rankBoardDateRangeRef.current = rankBoardDateRange;
  const userSwitchedRankBoardRangeRef = useRef(false);
  const [rankBoardRemoteRanges, setRankBoardRemoteRanges] = useState<{
    last7Day: boolean;
    last30Day: boolean;
  }>({ last7Day: false, last30Day: false });
  const rankBoardSnapshot = rankBoardSnapshots[rankBoardDateRange] ?? null;
  const rankBoardCachedRanges = useMemo(
    () => ({
      last7Day: Boolean(rankBoardSnapshots.last7Day) || rankBoardRemoteRanges.last7Day,
      last30Day: Boolean(rankBoardSnapshots.last30Day) || rankBoardRemoteRanges.last30Day,
    }),
    [rankBoardSnapshots, rankBoardRemoteRanges]
  );
  const [isSyncingRankBoard, setIsSyncingRankBoard] = useState(false);
  const [rankBoardError, setRankBoardError] = useState<string | null>(null);

  // Thailand TikTok Shop Creator Rank Board & Live Creator Search state (7d + 30d at 0 cr after sync)
  const [rankBoardEntityMode, setRankBoardEntityMode] =
    useState<RankBoardEntityMode>('products');
  const [creatorRankSnapshots, setCreatorRankSnapshots] = useState<{
    last7Day: CreatorRankBoardSnapshot | null;
    last30Day: CreatorRankBoardSnapshot | null;
  }>(() => loadAllCreatorRankBoardSnapshots());
  const creatorRankSnapshotsRef = useRef(creatorRankSnapshots);
  creatorRankSnapshotsRef.current = creatorRankSnapshots;
  const [creatorLiveSearchSnapshot, setCreatorLiveSearchSnapshot] =
    useState<CreatorRankBoardSnapshot | null>(null);
  const [creatorRankRemoteRanges, setCreatorRankRemoteRanges] = useState<{
    last7Day: boolean;
    last30Day: boolean;
  }>({ last7Day: false, last30Day: false });
  const creatorRankSnapshot = creatorRankSnapshots[rankBoardDateRange] ?? null;
  const creatorRankCachedRanges = useMemo(
    () => ({
      last7Day: Boolean(creatorRankSnapshots.last7Day) || creatorRankRemoteRanges.last7Day,
      last30Day: Boolean(creatorRankSnapshots.last30Day) || creatorRankRemoteRanges.last30Day,
    }),
    [creatorRankSnapshots, creatorRankRemoteRanges]
  );
  const [isSyncingCreatorRank, setIsSyncingCreatorRank] = useState(false);
  const [creatorRankError, setCreatorRankError] = useState<string | null>(null);
  const [selectedCreator, setSelectedCreator] = useState<RankBoardCreatorItem | null>(null);
  const [selectedCreatorDateRange, setSelectedCreatorDateRange] =
    useState<SearchDateRange>('last7Day');
  const [creatorDetailsCache, setCreatorDetailsCache] = useState<
    Record<string, CreatorDetailRecord>
  >(() => loadCreatorDetailsCache());
  const [savedCreators, setSavedCreators] = useState<SavedCreatorEntry[]>(() =>
    loadSavedCreators()
  );
  const savedCreatorIds = useMemo(
    () => new Set(savedCreators.map((entry) => entry.creator.id)),
    [savedCreators]
  );
  const [creatorSearchHistory, setCreatorSearchHistory] = useState<
    CreatorSearchHistoryEntry[]
  >(() => loadCreatorSearchHistory());
  const [locatingRankCreatorId, setLocatingRankCreatorId] = useState<string | null>(null);
  const [isLoadingCreatorDetail, setIsLoadingCreatorDetail] = useState(false);
  const [creatorDetailError, setCreatorDetailError] = useState<string | null>(null);

  useBackHistoryLayer(
    Boolean(selectedCreator),
    () => {
      setSelectedCreator(null);
      setCreatorDetailError(null);
    },
    'creator_detail_modal'
  );

  // Resilient 3-layer restore on startup (0 cr): restores BOTH 7d & 30d snapshots across
  // localStorage, IndexedDB, and the server's persisted Rank Board disk cache without overwriting either.
  useEffect(() => {
    let cancelled = false;
    const parseSyncedTime = (snap: RankBoardSnapshot | null | undefined): number => {
      if (!snap?.syncedAt) return 0;
      const ms = Date.parse(snap.syncedAt);
      return Number.isFinite(ms) ? ms : 0;
    };

    const mergeCandidatesIntoState = (
      candidates: Array<RankBoardSnapshot | null | undefined>,
      preferredRange?: SearchDateRange | null
    ) => {
      if (cancelled) return;
      const valid = candidates.filter(
        (c): c is RankBoardSnapshot => Boolean(c && Array.isArray(c.products))
      );
      if (valid.length === 0) return;

      const nowMs = Date.now();
      const updatedSnapshots: RankBoardSnapshot[] = [];

      setRankBoardSnapshots((prev) => {
        let changed = false;
        const next = { ...prev };
        for (const candidate of valid) {
          const range: SearchDateRange =
            candidate.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
          const existing = next[range];
          if (existing && parseSyncedTime(existing) >= parseSyncedTime(candidate)) {
            continue;
          }
          const hydrated: RankBoardSnapshot = {
            ...candidate,
            dateRange: range,
            products: hydrateProductsFromStorage(candidate.products, { nowMs }),
          };
          next[range] = hydrated;
          updatedSnapshots.push(hydrated);
          changed = true;
        }
        return changed ? next : prev;
      });

      if (updatedSnapshots.length > 0) {
        // Persist oldest first and preferred/newest last so the latest-range pointer tracks the newest
        const sortedForSave = [...updatedSnapshots].sort(
          (a, b) => parseSyncedTime(a) - parseSyncedTime(b)
        );
        for (const snap of sortedForSave) {
          saveRankBoardSnapshot(snap);
        }
      }

      if (!userSwitchedRankBoardRangeRef.current) {
        const latestSnapshot = [...valid].sort(
          (a, b) => parseSyncedTime(b) - parseSyncedTime(a)
        )[0];
        const targetRange =
          preferredRange === 'last7Day' || preferredRange === 'last30Day'
            ? preferredRange
            : latestSnapshot?.dateRange;
        if (targetRange) {
          const currentActive = rankBoardSnapshotsRef.current[rankBoardDateRangeRef.current];
          if (
            !currentActive ||
            (latestSnapshot && parseSyncedTime(latestSnapshot) > parseSyncedTime(currentActive))
          ) {
            rankBoardDateRangeRef.current = targetRange;
            setRankBoardDateRange(targetRange);
          }
        }
      }
    };

    void (async () => {
      let idb7d: RankBoardSnapshot | null = null;
      let idb30d: RankBoardSnapshot | null = null;
      let idbLatest: RankBoardSnapshot | null = null;
      try {
        const idbResult = await loadAllRankBoardSnapshotsFromIdb();
        idb7d = idbResult.last7Day;
        idb30d = idbResult.last30Day;
        idbLatest = idbResult.latest;
        mergeCandidatesIntoState([idb7d, idb30d, idbLatest], idbLatest?.dateRange ?? null);
      } catch {
        // ignore IndexedDB fallback errors
      }

      try {
        const res = await fetch('/api/rank-board/latest');
        if (!res.ok) return;
        const data = (await res.json()) as {
          snapshot?: RankBoardSnapshot | null;
          snapshots?: {
            last7Day?: RankBoardSnapshot | null;
            last30Day?: RankBoardSnapshot | null;
          };
          latestDateRange?: SearchDateRange | null;
          availableRanges?: { last7Day?: boolean; last30Day?: boolean };
        };
        if (!cancelled && data?.availableRanges) {
          setRankBoardRemoteRanges((prev) => ({
            last7Day: prev.last7Day || Boolean(data.availableRanges?.last7Day),
            last30Day: prev.last30Day || Boolean(data.availableRanges?.last30Day),
          }));
        }

        const server7d = data?.snapshots?.last7Day ?? null;
        const server30d = data?.snapshots?.last30Day ?? null;
        mergeCandidatesIntoState(
          [server7d, server30d, data?.snapshot],
          data?.latestDateRange ?? data?.snapshot?.dateRange ?? null
        );

        // Push any locally cached 7d/30d snapshots that are missing or newer than the server disk cache
        const local7d = rankBoardSnapshotsRef.current.last7Day ?? idb7d;
        const local30d = rankBoardSnapshotsRef.current.last30Day ?? idb30d;
        const toUpload: RankBoardSnapshot[] = [];
        if (local7d && (!server7d || parseSyncedTime(local7d) > parseSyncedTime(server7d))) {
          toUpload.push(compactRankBoardSnapshotForStorage(local7d, false));
        }
        if (local30d && (!server30d || parseSyncedTime(local30d) > parseSyncedTime(server30d))) {
          toUpload.push(compactRankBoardSnapshotForStorage(local30d, false));
        }
        if (toUpload.length > 0 && !cancelled) {
          void fetch('/api/rank-board/sync-cache', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ snapshots: toUpload }),
            keepalive: true,
          }).catch(() => {});
        }
      } catch {
        // offline or server unavailable; local cache already active
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Resilient 3-layer Search History restore on startup (0 cr):
  // Recovers Search History from IndexedDB and server disk cache if localStorage was wiped or quota-limited.
  useEffect(() => {
    let cancelled = false;

    const pickLatestIso = (a?: string | null, b?: string | null): string | null => {
      const msA = a ? Date.parse(a) : NaN;
      const msB = b ? Date.parse(b) : NaN;
      if (Number.isFinite(msA) && Number.isFinite(msB)) return msA >= msB ? a! : b!;
      if (Number.isFinite(msA)) return a!;
      if (Number.isFinite(msB)) return b!;
      return null;
    };

    void (async () => {
      const localTombstones = loadRecentSearchTombstones();
      let idbEntries: RecentSearchEntry[] = [];
      let idbDiscoverId: string | null = null;
      let idbTombstones: RecentSearchTombstones = { clearedAt: null, deletedIds: {} };

      try {
        const idbResult = await loadRecentSearchesFromIdb();
        idbEntries = idbResult.entries;
        idbDiscoverId = idbResult.discoverRecentId;
        idbTombstones = idbResult.tombstones;
      } catch {
        // ignore IndexedDB fallback errors
      }

      let serverEntries: RecentSearchEntry[] = [];
      let serverDiscoverId: string | null = null;
      let serverReachable = false;

      try {
        const res = await fetch('/api/search-history');
        if (res.ok) {
          serverReachable = true;
          const data = (await res.json()) as {
            entries?: RecentSearchEntry[];
            discoverRecentId?: string | null;
          };
          if (Array.isArray(data?.entries)) {
            serverEntries = data.entries;
          }
          if (typeof data?.discoverRecentId === 'string' && data.discoverRecentId.trim()) {
            serverDiscoverId = data.discoverRecentId.trim();
          }
        }
      } catch {
        // offline or server unavailable; local + IndexedDB caches still active
      }

      if (cancelled) return;

      const combinedTombstones: RecentSearchTombstones = {
        clearedAt: pickLatestIso(localTombstones.clearedAt, idbTombstones.clearedAt),
        deletedIds: {
          ...idbTombstones.deletedIds,
          ...localTombstones.deletedIds,
        },
      };

      const currentLocal = recentSearchesRef.current;
      const localAndIdb = mergeRecentSearchLists(currentLocal, idbEntries, combinedTombstones);
      const merged = mergeRecentSearchLists(localAndIdb, serverEntries, combinedTombstones);

      const localIds = currentLocal.map((e) => e.id).join(',');
      const mergedIds = merged.map((e) => e.id).join(',');
      if (mergedIds !== localIds) {
        persistRecentSearches(merged);
        setRecentSearches(merged);
      }

      const preferredIdCandidate =
        [discoverRecentIdRef.current, idbDiscoverId, serverDiscoverId].find(
          (id): id is string => Boolean(id && merged.some((entry) => entry.id === id))
        ) ??
        merged[0]?.id ??
        null;

      if (preferredIdCandidate !== discoverRecentIdRef.current) {
        setDiscoverRecentId(preferredIdCandidate);
        saveDiscoverRecentSearchId(preferredIdCandidate);
      }

      if (
        merged.length > 0 &&
        !hasSearchedRef.current &&
        productsCountRef.current === 0 &&
        !isSearchingRef.current
      ) {
        const entryToRestore = resolveDiscoverRecentEntry(merged, preferredIdCandidate);
        if (entryToRestore) {
          loadRecentEntryIntoHome(entryToRestore);
        }
      }

      // If browser/IDB has searches missing from server disk cache, sync them up cleanly
      if (serverReachable && merged.length > 0) {
        const serverIdSet = new Set(serverEntries.map((e) => e.id));
        const hasUnsyncedLocal = merged.some((e) => !serverIdSet.has(e.id));
        if (hasUnsyncedLocal) {
          void fetch('/api/search-history/sync', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              entries: merged,
              discoverRecentId: preferredIdCandidate,
            }),
          }).catch(() => {});
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Zero-credit startup hydration & cross-layer backup for synced live Thailand categories
  useEffect(() => {
    let cancelled = false;
    const hasLiveSource = (items: KalodataCategoryItem[]): boolean =>
      items.some((c) => c.source === 'kalodata_live');

    void (async () => {
      const localRecord = loadCachedCategoriesRecord();
      let idbRecord: { items: KalodataCategoryItem[]; savedAt: number } | null = null;
      try {
        idbRecord = await loadCachedCategoriesFromIdb();
      } catch {
        // ignore IndexedDB fallback errors
      }

      let serverRecord: { items: KalodataCategoryItem[]; savedAt: number } | null = null;
      let serverReachable = false;
      try {
        const res = await fetch('/api/kalodata/categories');
        if (res.ok) {
          serverReachable = true;
          const data = (await res.json()) as {
            categories?: KalodataCategoryItem[] | null;
            syncedAt?: number | null;
          };
          if (Array.isArray(data?.categories) && data.categories.length > 1) {
            serverRecord = {
              items: localizeCategories(data.categories),
              savedAt:
                typeof data.syncedAt === 'number' && Number.isFinite(data.syncedAt)
                  ? data.syncedAt
                  : 0,
            };
          }
        }
      } catch {
        // offline or server unavailable; local + IndexedDB caches still active
      }

      if (cancelled) return;

      const liveCandidates = [localRecord, idbRecord, serverRecord].filter(
        (rec): rec is { items: KalodataCategoryItem[]; savedAt: number } =>
          Boolean(rec && rec.items.length > 1 && hasLiveSource(rec.items))
      );

      if (liveCandidates.length === 0) return;

      let winner = liveCandidates[0];
      for (let i = 1; i < liveCandidates.length; i += 1) {
        if (liveCandidates[i].savedAt > winner.savedAt) {
          winner = liveCandidates[i];
        }
      }

      const winnerSavedAt = winner.savedAt > 0 ? winner.savedAt : Date.now();
      const localizedWinner = localizeCategories(winner.items);

      // Avoid overwriting a fresher manual sync performed during startup fetch
      if (manualCategorySyncAtRef.current <= winnerSavedAt) {
        const localHasLive = Boolean(localRecord && hasLiveSource(localRecord.items));
        const idbHasLive = Boolean(idbRecord && hasLiveSource(idbRecord.items));
        const needsLocalUpdate =
          !localHasLive ||
          winner.savedAt > (localRecord?.savedAt ?? 0) ||
          localizedWinner.length !== (localRecord?.items.length ?? 0);
        const needsIdbMirror = !idbHasLive || winner.savedAt > (idbRecord?.savedAt ?? 0);

        if (needsLocalUpdate) {
          setCategories(localizedWinner);
          saveCachedCategories(localizedWinner, winnerSavedAt);
        } else if (needsIdbMirror) {
          saveCachedCategories(localizedWinner, winnerSavedAt);
        }
      }

      if (
        serverReachable &&
        (!serverRecord ||
          !hasLiveSource(serverRecord.items) ||
          winnerSavedAt > serverRecord.savedAt)
      ) {
        void fetch('/api/kalodata/categories/sync-cache', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            categories: localizedWinner,
            syncedAt: winnerSavedAt,
          }),
        }).catch(() => {});
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Zero-credit startup hydration for Creator Rank Board 7d & 30d snapshots
  useEffect(() => {
    let cancelled = false;
    const parseSynced = (snap: CreatorRankBoardSnapshot | null | undefined): number => {
      if (!snap?.syncedAt) return 0;
      const ms = Date.parse(snap.syncedAt);
      return Number.isFinite(ms) ? ms : 0;
    };

    void (async () => {
      try {
        const res = await fetch('/api/rank-board/creators/latest');
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as {
          snapshots?: {
            last7Day?: CreatorRankBoardSnapshot | null;
            last30Day?: CreatorRankBoardSnapshot | null;
          };
          availableRanges?: { last7Day?: boolean; last30Day?: boolean };
        };
        if (cancelled) return;
        if (data?.availableRanges) {
          setCreatorRankRemoteRanges((prev) => ({
            last7Day: prev.last7Day || Boolean(data.availableRanges?.last7Day),
            last30Day: prev.last30Day || Boolean(data.availableRanges?.last30Day),
          }));
        }

        const server7d = data?.snapshots?.last7Day ?? null;
        const server30d = data?.snapshots?.last30Day ?? null;
        const localNow = creatorRankSnapshotsRef.current;
        const unsyncedToServer: CreatorRankBoardSnapshot[] = [];

        setCreatorRankSnapshots((prev) => {
          let changed = false;
          const next = { ...prev };
          for (const candidate of [server7d, server30d]) {
            if (!candidate || !Array.isArray(candidate.creators)) continue;
            const range: SearchDateRange =
              candidate.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
            const existing = next[range];
            if (!existing || parseSynced(candidate) > parseSynced(existing)) {
              next[range] = { ...candidate, dateRange: range };
              saveCreatorRankBoardSnapshot({ ...candidate, dateRange: range });
              changed = true;
            }
          }
          return changed ? next : prev;
        });

        for (const range of ['last7Day', 'last30Day'] as const) {
          const localSnap = localNow[range];
          const remoteSnap = range === 'last7Day' ? server7d : server30d;
          if (localSnap && (!remoteSnap || parseSynced(localSnap) > parseSynced(remoteSnap))) {
            unsyncedToServer.push(localSnap);
          }
        }
        if (unsyncedToServer.length > 0) {
          void fetch('/api/rank-board/creators/sync-cache', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ snapshots: unsyncedToServer }),
          }).catch(() => {});
        }
      } catch {
        // offline or server unavailable; localStorage cache still active
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Resilient 3-layer Product Studio Prompts restore on startup (0 cr):
  // Merges localStorage, IndexedDB, and server disk cache so NO generated Video Idea,
  // Visual Production Sheet prompt, TikTok SEO Pack, Legacy Plan, or Prompt Generator
  // AI Custom prompt is ever lost across browser reloads or quota limits.
  useEffect(() => {
    let cancelled = false;

    void (async () => {
      const localAnalysis = loadProductAnalysisCache();
      const localPlans = loadIdeaPlansCache();
      const localStyles = loadStylePromptsCache();
      const localVoiceovers = loadVoiceoverScriptsCache();

      let idbData = {
        productAnalysisCache: {} as Record<string, ProductAiAnalysis>,
        ideaPlansCache: {} as Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>,
        stylePromptsCache: {} as Record<string, ProductStylePromptsMap>,
        voiceoverScriptsCache: {} as Record<string, ProductVoiceoverScriptsMap>,
      };
      try {
        idbData = await loadStudioPromptsFromIdb();
      } catch {
        // ignore IndexedDB fallback errors
      }

      let serverAnalysis: Record<string, ProductAiAnalysis> = {};
      let serverPlans: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>> = {};
      let serverStyles: Record<string, ProductStylePromptsMap> = {};
      let serverVoiceovers: Record<string, ProductVoiceoverScriptsMap> = {};
      let serverReachable = false;

      try {
        const res = await fetch('/api/studio-prompts');
        if (res.ok) {
          serverReachable = true;
          const data = (await res.json()) as {
            productAnalysisCache?: Record<string, ProductAiAnalysis>;
            ideaPlansCache?: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>;
            stylePromptsCache?: Record<string, ProductStylePromptsMap>;
            voiceoverScriptsCache?: Record<string, ProductVoiceoverScriptsMap>;
          };
          if (data?.productAnalysisCache && typeof data.productAnalysisCache === 'object') {
            serverAnalysis = data.productAnalysisCache;
          }
          if (data?.ideaPlansCache && typeof data.ideaPlansCache === 'object') {
            serverPlans = data.ideaPlansCache;
          }
          if (data?.stylePromptsCache && typeof data.stylePromptsCache === 'object') {
            serverStyles = data.stylePromptsCache;
          }
          if (data?.voiceoverScriptsCache && typeof data.voiceoverScriptsCache === 'object') {
            serverVoiceovers = data.voiceoverScriptsCache;
          }
        }
      } catch {
        // offline or server unavailable; local + IndexedDB caches still active
      }

      if (cancelled) return;

      const mergedAnalysis = mergeProductAnalysisRecords(
        mergeProductAnalysisRecords(localAnalysis, idbData.productAnalysisCache),
        serverAnalysis
      );
      const mergedPlans = mergeIdeaPlansCaches(
        mergeIdeaPlansCaches(localPlans, idbData.ideaPlansCache),
        serverPlans
      );
      const mergedStyles = mergeStylePromptsCaches(
        mergeStylePromptsCaches(localStyles, idbData.stylePromptsCache),
        serverStyles
      );
      const mergedVoiceovers = mergeVoiceoverScriptsCaches(
        mergeVoiceoverScriptsCaches(localVoiceovers, idbData.voiceoverScriptsCache),
        serverVoiceovers
      );

      if (Object.keys(mergedAnalysis).length > 0) {
        persistProductAnalysisCache(mergedAnalysis);
      }
      if (Object.keys(mergedPlans).length > 0) {
        persistIdeaPlansCache(mergedPlans);
      }
      if (Object.keys(mergedStyles).length > 0) {
        persistStylePromptsCache(mergedStyles);
        setStylePromptsCache(mergedStyles);
      }
      if (Object.keys(mergedVoiceovers).length > 0) {
        persistVoiceoverScriptsCache(mergedVoiceovers);
        setVoiceoverScriptsCache(mergedVoiceovers);
      }

      // Immediately refresh active Studio product, lists & Rank Board with recovered prompts
      const nowMs = Date.now();
      if (Object.keys(mergedAnalysis).length > 0) {
        setSelectedProduct((prev) =>
          prev && mergedAnalysis[prev.id] ? hydrateProductFromStorage(prev, { nowMs }) : prev
        );
        setProducts((prev) =>
          prev.some((p) => Boolean(mergedAnalysis[p.id]))
            ? prev.map((p) =>
                mergedAnalysis[p.id] ? hydrateProductFromStorage(p, { nowMs }) : p
              )
            : prev
        );
        setHistory((prev) =>
          prev.some((entry) => Boolean(mergedAnalysis[entry.product.id]))
            ? prev.map((entry) =>
                mergedAnalysis[entry.product.id]
                  ? { ...entry, product: hydrateProductFromStorage(entry.product, { nowMs }) }
                  : entry
              )
            : prev
        );
        setRankBoardSnapshots((prev) => ({
          last7Day: prev.last7Day
            ? {
                ...prev.last7Day,
                products: prev.last7Day.products.map((p) =>
                  mergedAnalysis[p.id] ? hydrateProductFromStorage(p, { nowMs }) : p
                ),
              }
            : null,
          last30Day: prev.last30Day
            ? {
                ...prev.last30Day,
                products: prev.last30Day.products.map((p) =>
                  mergedAnalysis[p.id] ? hydrateProductFromStorage(p, { nowMs }) : p
                ),
              }
            : null,
        }));
      }

      if (
        selectedProductIdRef.current &&
        mergedPlans[selectedProductIdRef.current]
      ) {
        setActiveIdeaPlans((prev) => ({
          ...mergedPlans[selectedProductIdRef.current!],
          ...prev,
        }));
      }

      // Push any locally cached prompts missing from server disk cache up to the server
      const hasAnyData =
        Object.keys(mergedAnalysis).length > 0 ||
        Object.keys(mergedPlans).length > 0 ||
        Object.keys(mergedStyles).length > 0 ||
        Object.keys(mergedVoiceovers).length > 0;
      if (serverReachable && hasAnyData) {
        const needsUpload =
          Object.keys(mergedAnalysis).length > Object.keys(serverAnalysis).length ||
          Object.keys(mergedPlans).length > Object.keys(serverPlans).length ||
          Object.keys(mergedStyles).length > Object.keys(serverStyles).length ||
          Object.keys(mergedVoiceovers).length > Object.keys(serverVoiceovers).length ||
          JSON.stringify(mergedAnalysis) !== JSON.stringify(serverAnalysis) ||
          JSON.stringify(mergedStyles) !== JSON.stringify(serverStyles) ||
          JSON.stringify(mergedVoiceovers) !== JSON.stringify(serverVoiceovers);
        if (needsUpload) {
          void fetch('/api/studio-prompts/sync', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              productAnalysisCache: mergedAnalysis,
              ideaPlansCache: mergedPlans,
              stylePromptsCache: mergedStyles,
              voiceoverScriptsCache: mergedVoiceovers,
            }),
            keepalive: true,
          }).catch(() => {});
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Keep active Product Studio session persisted while inside Studio (so reloads return right here)
  useEffect(() => {
    if (activeTab === 'studio' && selectedProduct) {
      saveStudioSession({
        product: selectedProduct,
        subpage:
          studioSubpage ??
          (selectedProduct.aiAnalysis?.currentIdea ||
          (selectedProduct.aiAnalysis?.savedIdeas?.length ?? 0) > 0
            ? 'ideas'
            : 'data'),
        returnTab: studioReturnTab,
        cameFromHistory,
        updatedAt: new Date().toISOString(),
      });
    } else if (activeTab !== 'studio') {
      clearStudioSession();
    }
  }, [activeTab, selectedProduct, studioSubpage, studioReturnTab, cameFromHistory]);

  function handleChangeRankBoardDateRange(nextRange: SearchDateRange) {
    userSwitchedRankBoardRangeRef.current = true;
    rankBoardDateRangeRef.current = nextRange;
    setRankBoardDateRange(nextRange);
    setRankBoardError(null);
    setCreatorRankError(null);

    if (!creatorRankSnapshotsRef.current[nextRange]) {
      const localCreatorMatch = loadCreatorRankBoardSnapshot(nextRange);
      if (localCreatorMatch && localCreatorMatch.dateRange === nextRange) {
        setCreatorRankSnapshots((prev) => ({ ...prev, [nextRange]: localCreatorMatch }));
      } else {
        void (async () => {
          try {
            const res = await fetch(
              `/api/rank-board/creators/latest?dateRange=${encodeURIComponent(nextRange)}`
            );
            if (!res.ok) return;
            const data = (await res.json()) as {
              snapshot?: CreatorRankBoardSnapshot | null;
              availableRanges?: { last7Day?: boolean; last30Day?: boolean };
            };
            if (data?.availableRanges) {
              setCreatorRankRemoteRanges((prev) => ({
                last7Day: prev.last7Day || Boolean(data.availableRanges?.last7Day),
                last30Day: prev.last30Day || Boolean(data.availableRanges?.last30Day),
              }));
            }
            if (data?.snapshot && data.snapshot.dateRange === nextRange) {
              setCreatorRankSnapshots((prev) => ({ ...prev, [nextRange]: data.snapshot! }));
              saveCreatorRankBoardSnapshot(data.snapshot);
            }
          } catch {
            // ignore offline fallback
          }
        })();
      }
    }

    if (rankBoardSnapshotsRef.current[nextRange]) {
      return;
    }

    const localMatch = loadRankBoardSnapshot(nextRange);
    if (localMatch && localMatch.dateRange === nextRange) {
      const nowMs = Date.now();
      const hydrated: RankBoardSnapshot = {
        ...localMatch,
        products: hydrateProductsFromStorage(localMatch.products, { nowMs }),
      };
      setRankBoardSnapshots((prev) => ({ ...prev, [nextRange]: hydrated }));
      return;
    }

    void (async () => {
      try {
        const idbMatch = await loadRankBoardSnapshotFromIdb(nextRange);
        if (idbMatch && idbMatch.dateRange === nextRange) {
          const nowMs = Date.now();
          const hydrated: RankBoardSnapshot = {
            ...idbMatch,
            products: hydrateProductsFromStorage(idbMatch.products, { nowMs }),
          };
          setRankBoardSnapshots((prev) => ({ ...prev, [nextRange]: hydrated }));
          saveRankBoardSnapshot(hydrated);
          return;
        }
      } catch {
        // continue to server cache fallback
      }
      try {
        const res = await fetch(`/api/rank-board/latest?dateRange=${encodeURIComponent(nextRange)}`);
        if (!res.ok) return;
        const data = (await res.json()) as {
          snapshot?: RankBoardSnapshot | null;
          availableRanges?: { last7Day?: boolean; last30Day?: boolean };
        };
        if (data?.availableRanges) {
          setRankBoardRemoteRanges((prev) => ({
            last7Day: prev.last7Day || Boolean(data.availableRanges?.last7Day),
            last30Day: prev.last30Day || Boolean(data.availableRanges?.last30Day),
          }));
        }
        if (data?.snapshot && data.snapshot.dateRange === nextRange) {
          const nowMs = Date.now();
          const hydrated: RankBoardSnapshot = {
            ...data.snapshot,
            products: hydrateProductsFromStorage(data.snapshot.products, { nowMs }),
          };
          setRankBoardSnapshots((prev) => ({ ...prev, [nextRange]: hydrated }));
          saveRankBoardSnapshot(hydrated);
        }
      } catch {
        // offline or server unavailable; unsynced timeframe prompt remains cleanly shown
      }
    })();
  }

  // Local history state
  const [history, setHistory] = useState<SavedHistoryEntry[]>(() => loadSavedHistory());
  const [toastMessage, setToastMessage] = useState<{
    text: string;
    tone: 'neutral' | 'error';
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const studioReturnTabRef = useRef(studioReturnTab);
  studioReturnTabRef.current = studioReturnTab;

  useBackHistoryLayer(
    activeTab === 'studio' && Boolean(selectedProduct),
    () => {
      pendingTabScrollRestoreRef.current = studioReturnTabRef.current;
      setActiveTab(studioReturnTabRef.current);
      headerHiddenRef.current = false;
      bottomNavHiddenRef.current = false;
      setIsHeaderHidden(false);
      setIsBottomNavHidden(false);
    },
    'studio_view'
  );

  useEffect(() => {
    if (activeTab !== 'studio') {
      restoreScrollForTab(activeTab);
    }
  }, [activeTab]);

  useEffect(() => {
    selectedProductIdRef.current = selectedProduct?.id ?? null;
  }, [selectedProduct?.id]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const t = TRANSLATIONS.en;

  const linkInfo = useMemo(() => inspectQueryLink(query), [query]);

  const savedProductIds = useMemo(
    () => new Set(history.map((entry) => entry.product.id)),
    [history]
  );

  const maxSpendRemaining = useMemo(() => {
    if (kalodataLimits.maxSpendCredits === null) return null;
    return Math.max(
      0,
      Math.round((kalodataLimits.maxSpendCredits - kalodataLimits.trackedSpentCredits) * 100) / 100
    );
  }, [kalodataLimits]);

  const searchLimitWarning = useMemo(() => {
    if (!kalodataStatus.connected) return null;
    const avail = kalodataStatus.balance?.available;
    if (avail !== null && avail !== undefined && avail + 0.0001 < LEAN_SEARCH_COST) {
      return t.kalodata.insufficientBalanceWarning(avail, LEAN_SEARCH_COST);
    }
    if (
      kalodataLimits.maxSpendCredits !== null &&
      kalodataLimits.trackedSpentCredits + LEAN_SEARCH_COST >
        kalodataLimits.maxSpendCredits + 0.0001
    ) {
      return t.kalodata.limitExceededMaxSpend(
        kalodataLimits.trackedSpentCredits,
        LEAN_SEARCH_COST,
        kalodataLimits.maxSpendCredits
      );
    }
    if (
      kalodataLimits.minBalanceReserve !== null &&
      avail !== null &&
      avail !== undefined &&
      avail - LEAN_SEARCH_COST < kalodataLimits.minBalanceReserve - 0.0001
    ) {
      return t.kalodata.limitExceededReserve(
        avail,
        LEAN_SEARCH_COST,
        kalodataLimits.minBalanceReserve
      );
    }
    return null;
  }, [kalodataStatus, kalodataLimits, t]);

  const rankBoardLimitWarning = useMemo(() => {
    if (!kalodataStatus.connected) return null;
    const avail = kalodataStatus.balance?.available;
    if (avail !== null && avail !== undefined && avail + 0.0001 < RANK_BOARD_SYNC_COST) {
      return t.kalodata.insufficientBalanceWarning(avail, RANK_BOARD_SYNC_COST);
    }
    if (
      kalodataLimits.maxSpendCredits !== null &&
      kalodataLimits.trackedSpentCredits + RANK_BOARD_SYNC_COST >
        kalodataLimits.maxSpendCredits + 0.0001
    ) {
      return t.kalodata.limitExceededMaxSpend(
        kalodataLimits.trackedSpentCredits,
        RANK_BOARD_SYNC_COST,
        kalodataLimits.maxSpendCredits
      );
    }
    if (
      kalodataLimits.minBalanceReserve !== null &&
      avail !== null &&
      avail !== undefined &&
      avail - RANK_BOARD_SYNC_COST < kalodataLimits.minBalanceReserve - 0.0001
    ) {
      return t.kalodata.limitExceededReserve(
        avail,
        RANK_BOARD_SYNC_COST,
        kalodataLimits.minBalanceReserve
      );
    }
    return null;
  }, [kalodataStatus, kalodataLimits, t]);

  const creatorRankLimitWarning = useMemo(() => {
    if (!kalodataStatus.connected) return null;
    const avail = kalodataStatus.balance?.available;
    if (avail !== null && avail !== undefined && avail + 0.0001 < CREATOR_RANK_BOARD_SYNC_COST) {
      return t.kalodata.insufficientBalanceWarning(avail, CREATOR_RANK_BOARD_SYNC_COST);
    }
    if (
      kalodataLimits.maxSpendCredits !== null &&
      kalodataLimits.trackedSpentCredits + CREATOR_RANK_BOARD_SYNC_COST >
        kalodataLimits.maxSpendCredits + 0.0001
    ) {
      return t.kalodata.limitExceededMaxSpend(
        kalodataLimits.trackedSpentCredits,
        CREATOR_RANK_BOARD_SYNC_COST,
        kalodataLimits.maxSpendCredits
      );
    }
    if (
      kalodataLimits.minBalanceReserve !== null &&
      avail !== null &&
      avail !== undefined &&
      avail - CREATOR_RANK_BOARD_SYNC_COST < kalodataLimits.minBalanceReserve - 0.0001
    ) {
      return t.kalodata.limitExceededReserve(
        avail,
        CREATOR_RANK_BOARD_SYNC_COST,
        kalodataLimits.minBalanceReserve
      );
    }
    return null;
  }, [kalodataStatus, kalodataLimits, t]);

  useEffect(() => {
    let active = true;
    fetch('/api/kalodata/status')
      .then(async (res) => {
        if (!res.ok) return null;
        const text = await res.text();
        try {
          return JSON.parse(text) as KalodataStatus;
        } catch {
          return null;
        }
      })
      .then((data: KalodataStatus | null) => {
        if (!active || !data || typeof data.connected !== 'boolean') return;
        setKalodataStatus({
          connected: data.connected,
          keySource: data.keySource,
          maskedKey: data.maskedKey,
          balance: data.balance,
        });
      })
      .catch(() => {
        // Ignore initial network error gracefully
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    let dynamicThemeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"][data-dynamic="true"]');
    if (!dynamicThemeMeta) {
      dynamicThemeMeta = document.createElement('meta');
      dynamicThemeMeta.name = 'theme-color';
      dynamicThemeMeta.setAttribute('data-dynamic', 'true');
      document.head.appendChild(dynamicThemeMeta);
    }
    dynamicThemeMeta.content = theme === 'dark' ? '#0B1117' : '#F8FAFC';
    saveThemePreference(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-lang', 'en');
    document.documentElement.lang = 'en';
  }, []);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Suppress native browser long-press menus, text-selection popups, and image/link drag previews
  // across the entire app while preserving typing, paste, and explicit .select-text opt-in blocks.
  useEffect(() => {
    const isEditableTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest('input, textarea, [contenteditable="true"], .select-text, [data-selectable="true"]')
      );
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const handleSelectStart = (e: Event) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const handleDragStart = (e: DragEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('selectstart', handleSelectStart);
    document.addEventListener('dragstart', handleDragStart);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('selectstart', handleSelectStart);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  // Measure live TopBar height + safe-area top padding so CompactFilterBar docks edge-to-edge on every viewport
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const updateMetrics = () => {
      const nextHeight = Math.round(el.getBoundingClientRect().height);
      const nextSafeTop = Math.round(parseFloat(window.getComputedStyle(el).paddingTop) || 0);
      if (nextHeight > 0) setHeaderHeight(nextHeight);
      setHeaderSafeTop(nextSafeTop);
    };
    updateMetrics();
    const vv = window.visualViewport;
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateMetrics);
      observer.observe(el);
    }
    window.addEventListener('resize', updateMetrics, { passive: true });
    window.addEventListener('orientationchange', updateMetrics, { passive: true });
    vv?.addEventListener('resize', updateMetrics, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateMetrics);
      window.removeEventListener('orientationchange', updateMetrics);
      vv?.removeEventListener('resize', updateMetrics);
    };
  }, []);

  useEffect(() => {
    const updateTier = () => {
      const width = window.innerWidth;
      const next: 'mobile' | 'tablet' | 'desktop' =
        width < 640 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop';
      setViewportTier((prev) => (prev === next ? prev : next));
    };
    updateTier();
    window.addEventListener('resize', updateTier, { passive: true });
    return () => window.removeEventListener('resize', updateTier);
  }, []);

  useEffect(() => {
    const syncClock = () => {
      if (document.visibilityState && document.visibilityState !== 'visible') return;
      const now = Date.now();
      setEvaluationNowMs((prev) => (now - prev >= 60_000 ? now : prev));
    };
    window.addEventListener('focus', syncClock);
    document.addEventListener('visibilitychange', syncClock);
    return () => {
      window.removeEventListener('focus', syncClock);
      document.removeEventListener('visibilitychange', syncClock);
    };
  }, []);

  // Scroll-driven handoff on Discover results & Rank Board + mobile/tablet bottom nav scroll-hide:
  // - Discover results & Rank Board: scrolling down pushes out TopBar -> Compact Bar & hides Bottom Nav (<1024px).
  // - Other tabs (<1024px): scrolling down hides Bottom Nav for cleaner viewport, scroll up reveals it.
  useEffect(() => {
    const canShowDiscoverCompact =
      activeTab === 'discover' && hasSearched && products.length > 0 && !isKalodataPanelOpen;
    const canShowRankBoardCompact =
      activeTab === 'rank_board' &&
      Boolean(rankBoardSnapshot && rankBoardSnapshot.dateRange === rankBoardDateRange) &&
      !isKalodataPanelOpen;
    const canShowCompact = canShowDiscoverCompact || canShowRankBoardCompact;
    const isSmallViewport = viewportTier !== 'desktop';
    const hasOpenModal =
      isKalodataPanelOpen ||
      isSearchDrawerOpen ||
      Boolean(scoreDialogProduct) ||
      Boolean(creditConfirmRequest);

    if (!canShowCompact) {
      compactActiveRef.current = false;
      headerHiddenRef.current = false;
      setShowCompactBar(false);
      setIsHeaderHidden(false);
    }

    if (hasOpenModal || !isSmallViewport) {
      bottomNavHiddenRef.current = false;
      setIsBottomNavHidden(false);
    }

    if (!canShowCompact && (!isSmallViewport || hasOpenModal)) {
      return;
    }

    let lastY = Math.max(0, window.scrollY);
    let downAccum = 0;
    let upAccum = 0;
    let rafId = 0;

    const evaluate = (isScrollEvent: boolean) => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const currentY = Math.min(Math.max(0, window.scrollY), maxScroll);
      const diff = isScrollEvent ? currentY - lastY : 0;
      lastY = currentY;

      if (canShowCompact) {
        // Anchor handoff to the active tab's in-flow bar so the sticky compact bar NEVER duplicates it.
        const anchorEl = canShowRankBoardCompact
          ? rankBoardHeaderAnchorRef.current
          : (categoryChipsAnchorRef.current ?? searchSectionRef.current);
        const rectBottom = anchorEl ? anchorEl.getBoundingClientRect().bottom : 999;
        const liveHeaderH = headerRef.current?.getBoundingClientRect().height ?? headerHeight;
        // Enter right as the in-flow anchor finishes tucking behind TopBar; exit with generous hysteresis so scrolling up never flickers.
        const enterThreshold = Math.max(12, Math.round(liveHeaderH * 0.55));
        const exitThreshold = Math.max(liveHeaderH + 20, enterThreshold + 44);
        const minEnterScrollY = Math.max(48, Math.round(liveHeaderH * 0.85));

        if (!compactActiveRef.current && rectBottom <= enterThreshold && currentY >= minEnterScrollY) {
          compactActiveRef.current = true;
          setShowCompactBar(true);
          if (!isScrollEvent || diff >= 0) {
            headerHiddenRef.current = true;
            setIsHeaderHidden(true);
            if (isSmallViewport && !hasOpenModal) {
              bottomNavHiddenRef.current = true;
              setIsBottomNavHidden(true);
            }
            downAccum = 0;
            upAccum = 0;
          }
          return;
        }

        if (compactActiveRef.current && (rectBottom >= exitThreshold || currentY <= 24)) {
          compactActiveRef.current = false;
          headerHiddenRef.current = false;
          bottomNavHiddenRef.current = false;
          downAccum = 0;
          upAccum = 0;
          setShowCompactBar(false);
          setIsHeaderHidden(false);
          setIsBottomNavHidden(false);
          return;
        }

        if (!compactActiveRef.current || !isScrollEvent || Math.abs(diff) < 1) return;

        if (diff > 0) {
          downAccum += diff;
          upAccum = 0;
          if (!headerHiddenRef.current && downAccum >= 28) {
            headerHiddenRef.current = true;
            downAccum = 0;
            setIsHeaderHidden(true);
            if (isSmallViewport && !hasOpenModal) {
              bottomNavHiddenRef.current = true;
              setIsBottomNavHidden(true);
            }
          }
        } else {
          upAccum += Math.abs(diff);
          downAccum = 0;
          if (headerHiddenRef.current && upAccum >= 36) {
            headerHiddenRef.current = false;
            bottomNavHiddenRef.current = false;
            upAccum = 0;
            setIsHeaderHidden(false);
            setIsBottomNavHidden(false);
          }
        }
        return;
      }

      // Non-discover / pre-search mobile & tablet bottom nav scroll-hide
      if (!isSmallViewport || hasOpenModal) return;

      if (currentY <= 24) {
        if (bottomNavHiddenRef.current) {
          bottomNavHiddenRef.current = false;
          setIsBottomNavHidden(false);
        }
        downAccum = 0;
        upAccum = 0;
        return;
      }

      if (!isScrollEvent || Math.abs(diff) < 1) return;

      if (diff > 0) {
        downAccum += diff;
        upAccum = 0;
        if (!bottomNavHiddenRef.current && currentY > 72 && downAccum >= 28) {
          bottomNavHiddenRef.current = true;
          downAccum = 0;
          setIsBottomNavHidden(true);
        }
      } else {
        upAccum += Math.abs(diff);
        downAccum = 0;
        if (bottomNavHiddenRef.current && upAccum >= 32) {
          bottomNavHiddenRef.current = false;
          upAccum = 0;
          setIsBottomNavHidden(false);
        }
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        evaluate(true);
      });
    };

    const onResize = () => evaluate(false);

    evaluate(false);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [
    activeTab,
    hasSearched,
    products.length,
    rankBoardSnapshot,
    rankBoardDateRange,
    isKalodataPanelOpen,
    isSearchDrawerOpen,
    scoreDialogProduct,
    creditConfirmRequest,
    viewportTier,
  ]);

  // If filtering shrinks the viewport content enough that the inline bar comes back into view, exit compact mode cleanly
  useEffect(() => {
    if (!compactActiveRef.current) return;
    const raf = window.requestAnimationFrame(() => {
      const anchorEl =
        activeTab === 'rank_board'
          ? rankBoardHeaderAnchorRef.current
          : (categoryChipsAnchorRef.current ?? searchSectionRef.current);
      const rectBottom = anchorEl ? anchorEl.getBoundingClientRect().bottom : 999;
      const liveHeaderH = headerRef.current?.getBoundingClientRect().height ?? headerHeight;
      const enterThreshold = Math.max(12, Math.round(liveHeaderH * 0.55));
      const exitThreshold = Math.max(liveHeaderH + 20, enterThreshold + 44);
      if (rectBottom >= exitThreshold || window.scrollY <= 24) {
        compactActiveRef.current = false;
        headerHiddenRef.current = false;
        bottomNavHiddenRef.current = false;
        setShowCompactBar(false);
        setIsHeaderHidden(false);
        setIsBottomNavHidden(false);
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeTab, selectedCateIds, products.length, discoveryFilter, rankBoardSnapshot, rankBoardDateRange, headerHeight]);

  function showToast(text: string, tone: 'neutral' | 'error' = 'neutral') {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage({ text, tone });
    toastTimerRef.current = window.setTimeout(() => {
      toastTimerRef.current = null;
      setToastMessage((prev) => (prev?.text === text ? null : prev));
    }, 3400);
  }

  function recordSpentCredits(spentDelta: number) {
    if (spentDelta <= 0) return;
    setKalodataLimits((prev) => {
      const updated: KalodataLimitSettings = {
        ...prev,
        trackedSpentCredits:
          Math.round((prev.trackedSpentCredits + spentDelta) * 100) / 100,
      };
      saveKalodataLimits(updated);
      return updated;
    });
  }

  function handleSaveLimits(next: KalodataLimitSettings) {
    setKalodataLimits(next);
    saveKalodataLimits(next);
    showToast(t.kalodata.limitSavedToast, 'neutral');
  }

  function handleToggleCategory(cateId: string) {
    if (!cateId) {
      // "All" clears individual multi-category selections
      setSelectedCateIds([]);
      return;
    }
    setSelectedCateIds((prev) =>
      prev.includes(cateId) ? prev.filter((id) => id !== cateId) : [...prev, cateId]
    );
  }

  function resolveCategoryLabels(cateIds: string[]): BilingualText[] {
    return cateIds
      .map((id) => categories.find((c) => c.id === id)?.label)
      .filter((lbl): lbl is BilingualText => Boolean(lbl));
  }

  function saveSearchToBrowserHistory(params: {
    searchQuery: string;
    cateIds: string[];
    mode: 'rank' | 'single_link';
    foundProducts: ProductItem[];
    creditsUsed: number | null;
  }) {
    if (params.foundProducts.length === 0) return;
    const entry = compactRecentSearchEntryForStorage({
      id: `srch_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      searchedAt: new Date().toISOString(),
      query: params.searchQuery,
      cateIds: params.cateIds,
      cateLabels: resolveCategoryLabels(params.cateIds),
      mode: params.mode,
      products: params.foundProducts,
      creditsUsed: params.creditsUsed,
    });
    setRecentSearches((prev) => upsertRecentSearch(prev, entry));
    setDiscoverRecentId(entry.id);
    saveDiscoverRecentSearchId(entry.id);
    setActiveRecentId(entry.id);
    setRestoredFromBrowser(false);
    void fetch('/api/search-history/upsert', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ entry, discoverRecentId: entry.id }),
      keepalive: true,
    }).catch(() => {});
  }

  function formatRecentEntryShortTitle(entry: RecentSearchEntry): string {
    const cateNames = entry.cateLabels.map((lbl) => lbl.en || lbl.my).filter(Boolean);
    if (entry.mode === 'single_link') {
      return entry.products[0]?.clearTitle.en || entry.products[0]?.clearTitle.my || entry.query;
    }
    if (entry.query.trim()) {
      return cateNames.length > 0
        ? `${entry.query.trim()} · ${cateNames.join(', ')}`
        : entry.query.trim();
    }
    if (cateNames.length > 0) {
      return cateNames.join(', ');
    }
    return t.recent.defaultBestLabel;
  }

  function loadRecentEntryIntoHome(entry: RecentSearchEntry) {
    const nowMs = Date.now();
    setEvaluationNowMs(nowMs);
    const hydrated = sortProductsByV2Overall(
      hydrateProductsFromStorage(entry.products, { nowMs }),
      { nowMs }
    );
    setProducts(hydrated);
    setSelectedCateIds([]);
    setDiscoveryFilter(
      resolveAppliedDiscoveryFilterAfterSearch(entry.mode, RECOMMENDED_DISCOVERY_FILTER_STATE)
    );
    setLastSearchMode(entry.mode);
    const entryRange =
      entry.products[0]?.kalodataMetrics?.dateRange === 'last30Day' ||
      entry.products[0]?.validatedMetrics?.dateRange === 'last30Day'
        ? 'last30Day'
        : 'last7Day';
    setSearchDateRange(entryRange);
    setRestoredFromBrowser(true);
    setHasSearched(true);
    setSearchError(null);
    setActiveRecentId(entry.id);
  }

  function handleSelectDiscoverRecent(entry: RecentSearchEntry) {
    setDiscoverRecentId(entry.id);
    saveDiscoverRecentSearchId(entry.id);
    tabScrollPositionsRef.current.discover = 0;
    loadRecentEntryIntoHome(entry);
    showToast(t.searchHistoryPage.selectedForDiscoverToast(formatRecentEntryShortTitle(entry)), 'neutral');
    void fetch('/api/search-history/discover-pin', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ discoverRecentId: entry.id }),
      keepalive: true,
    }).catch(() => {});
  }

  function handleOpenSearchHistoryEntry(entry: RecentSearchEntry) {
    saveTabScrollPosition('search_history');
    tabScrollPositionsRef.current.discover = 0;
    pendingTabScrollRestoreRef.current = 'discover';
    loadRecentEntryIntoHome(entry);
    setActiveTab('discover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleRemoveRecentSearch(searchId: string) {
    const nowMs = Date.now();
    setEvaluationNowMs(nowMs);
    setRecentSearches((prev) => {
      const next = removeRecentSearch(prev, searchId);
      const nextDiscoverId =
        discoverRecentId === searchId ? (next[0]?.id ?? null) : discoverRecentId;
      if (discoverRecentId === searchId) {
        setDiscoverRecentId(nextDiscoverId);
        saveDiscoverRecentSearchId(nextDiscoverId);
      }
      if (activeRecentId === searchId) {
        const nextFallback = resolveDiscoverRecentEntry(next, nextDiscoverId);
        if (nextFallback) {
          setProducts(
            sortProductsByV2Overall(
              hydrateProductsFromStorage(nextFallback.products, { nowMs }),
              { nowMs }
            )
          );
          setLastSearchMode(nextFallback.mode);
          setRestoredFromBrowser(true);
          setHasSearched(true);
          setActiveRecentId(nextFallback.id);
        } else {
          setProducts([]);
          setHasSearched(false);
          setRestoredFromBrowser(false);
          setActiveRecentId(null);
        }
      }
      return next;
    });
    void fetch(`/api/search-history/${encodeURIComponent(searchId)}`, {
      method: 'DELETE',
      keepalive: true,
    }).catch(() => {});
  }

  function handleClearRecentSearches() {
    setRecentSearches(clearAllRecentSearches());
    setDiscoverRecentId(null);
    saveDiscoverRecentSearchId(null);
    setActiveRecentId(null);
    setRestoredFromBrowser(false);
    setProducts([]);
    setSelectedCateIds([]);
    setSearchError(null);
    setHasSearched(false);
    void fetch('/api/search-history', {
      method: 'DELETE',
      keepalive: true,
    }).catch(() => {});
  }

  function syncUpdatedProductsToActiveRecent(updatedProducts: ProductItem[]) {
    if (!activeRecentId) return;
    const targetId = activeRecentId;
    let updatedEntryForSync: RecentSearchEntry | null = null;
    setRecentSearches((prev) => {
      const next = prev.map((entry) => {
        if (entry.id !== targetId) return entry;
        const compacted = compactRecentSearchEntryForStorage({
          ...entry,
          products: updatedProducts,
        });
        updatedEntryForSync = compacted;
        return compacted;
      });
      persistRecentSearches(next);
      return next;
    });
    if (updatedEntryForSync) {
      void fetch('/api/search-history/upsert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entry: updatedEntryForSync }),
        keepalive: true,
      }).catch(() => {});
    }
  }

  async function handleConnectKalodata(apiKey: string): Promise<boolean> {
    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      setKalodataConnectError(t.kalodata.offlineNotice);
      showToast(t.kalodata.offlineNotice, 'error');
      return false;
    }
    setIsConnectingKalodata(true);
    setKalodataConnectError(null);
    setSearchError(null);
    try {
      const response = await fetch('/api/kalodata/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey }),
      });
      const data = await parseApiJson<KalodataStatus & { error?: string }>(response, uiLanguage);
      if (!response.ok) {
        setKalodataConnectError(data.error || 'Could not verify Kalodata API key.');
        return false;
      }
      setKalodataStatus(data);
      setIsKalodataPanelOpen(false);
      showToast(t.kalodata.connectedToast, 'neutral');
      return true;
    } catch (err) {
      setKalodataConnectError(
        err instanceof Error ? err.message : 'Unable to reach server. Please try again.'
      );
      return false;
    } finally {
      setIsConnectingKalodata(false);
    }
  }

  async function handleDisconnectKalodata(): Promise<void> {
    try {
      const response = await fetch('/api/kalodata/connect', { method: 'DELETE' });
      const data = await parseApiJson<KalodataStatus>(response, uiLanguage);
      setKalodataStatus(data);
      showToast(t.kalodata.disconnectedToast, 'neutral');
    } catch {
      // Ignore error
    }
  }

  async function handleRefreshBalance(): Promise<void> {
    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }
    setIsRefreshingBalance(true);
    try {
      const response = await fetch('/api/kalodata/balance');
      const data = await parseApiJson<{
        balance?: KalodataCreditBalance;
        error?: string;
      }>(response, uiLanguage);
      if (!response.ok) {
        showToast(data.error || 'Could not refresh balance.', 'error');
        return;
      }
      if (data.balance) {
        setKalodataStatus((prev) => ({
          ...prev,
          balance: data.balance ?? prev.balance,
        }));
        showToast(t.kalodata.refreshedToast, 'neutral');
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not refresh balance.', 'error');
    } finally {
      setIsRefreshingBalance(false);
    }
  }

  async function handleSyncLiveCategories(): Promise<void> {
    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }
    if (!kalodataStatus.connected) {
      setIsKalodataPanelOpen(true);
      showToast(t.kalodata.connectRequiredError, 'error');
      return;
    }
    if (searchLimitWarning) {
      showToast(searchLimitWarning, 'error');
      return;
    }

    setIsSyncingCategories(true);
    try {
      const response = await fetch('/api/kalodata/categories/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          minBalanceReserve: kalodataLimits.minBalanceReserve,
          maxSpendRemaining,
        }),
      });
      const data = await parseApiJson<{
        categories?: KalodataCategoryItem[];
        syncedAt?: number;
        creditsUsed?: number | null;
        balance?: KalodataCreditBalance | null;
        error?: string;
      }>(response, uiLanguage);
      if (!response.ok) {
        throw new Error(data.error || 'Could not sync live categories.');
      }
      if (Array.isArray(data.categories) && data.categories.length > 1) {
        const localized = localizeCategories(data.categories);
        const syncedAt =
          typeof data.syncedAt === 'number' && Number.isFinite(data.syncedAt)
            ? data.syncedAt
            : Date.now();
        manualCategorySyncAtRef.current = syncedAt;
        setCategories(localized);
        saveCachedCategories(localized, syncedAt);
      }
      if (data.balance) {
        setKalodataStatus((prev) => ({ ...prev, balance: data.balance ?? prev.balance }));
      }
      const spent = typeof data.creditsUsed === 'number' ? data.creditsUsed : LEAN_SEARCH_COST;
      recordSpentCredits(spent);
      showToast(t.kalodata.categoriesSyncedToast, 'neutral');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not sync categories.', 'error');
    } finally {
      setIsSyncingCategories(false);
    }
  }

  // Manual Update Sync (~0.4 cr) for the Thailand TikTok Shop Executive Product Rank Board
  async function handleSyncRankBoard(targetDateRange?: SearchDateRange): Promise<void> {
    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      setRankBoardError(t.kalodata.offlineNotice);
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }
    const effectiveRange: SearchDateRange =
      targetDateRange ?? rankBoardDateRange ?? 'last7Day';

    if (!kalodataStatus.connected) {
      setIsKalodataPanelOpen(true);
      setRankBoardError(t.kalodata.connectRequiredError);
      showToast(t.kalodata.connectRequiredError, 'error');
      return;
    }

    if (rankBoardLimitWarning) {
      setRankBoardError(rankBoardLimitWarning);
      showToast(rankBoardLimitWarning, 'error');
      return;
    }

    setIsSyncingRankBoard(true);
    setRankBoardError(null);
    try {
      const response = await fetch('/api/rank-board/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dateRange: effectiveRange,
          minBalanceReserve: kalodataLimits.minBalanceReserve,
          maxSpendRemaining,
        }),
      });
      const data = await parseApiJson<{
        snapshot?: RankBoardSnapshot;
        creditsUsed?: number | null;
        balance?: KalodataCreditBalance | null;
        code?: string;
        error?: string;
      }>(response, uiLanguage);

      if (!response.ok || !data.snapshot) {
        if (data.code === 'KALODATA_NOT_CONNECTED') {
          setKalodataStatus((prev) => ({ ...prev, connected: false, balance: null }));
          setIsKalodataPanelOpen(true);
          throw new Error(t.kalodata.connectRequiredError);
        }
        throw new Error(data.error || 'Could not sync Thailand TikTok Shop Rank Board.');
      }

      const nowMs = Date.now();
      setEvaluationNowMs(nowMs);
      const hydratedProducts = hydrateProductsFromStorage(data.snapshot.products, { nowMs });

      if (hydratedProducts.length > 0) {
        const snapshotUpdate = recordProductSnapshotsInStorage(hydratedProducts, { nowMs });
        if (snapshotUpdate.addedCount > 0 || snapshotUpdate.updatedCount > 0) {
          setProductSnapshots(snapshotUpdate.snapshotsByProductId);
        }
      }

      const syncedRange: SearchDateRange =
        data.snapshot.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
      const nextSnapshot: RankBoardSnapshot = {
        ...data.snapshot,
        dateRange: syncedRange,
        products: hydratedProducts,
      };
      setRankBoardSnapshots((prev) => ({
        ...prev,
        [syncedRange]: nextSnapshot,
      }));
      rankBoardDateRangeRef.current = syncedRange;
      setRankBoardDateRange(syncedRange);
      setRankBoardRemoteRanges((prev) => ({ ...prev, [syncedRange]: true }));
      saveRankBoardSnapshot(nextSnapshot);

      if (data.balance) {
        setKalodataStatus((prev) => ({ ...prev, balance: data.balance ?? prev.balance }));
      }
      const spent =
        typeof data.creditsUsed === 'number' ? data.creditsUsed : RANK_BOARD_SYNC_COST;
      recordSpentCredits(spent);

      showToast(
        t.rankBoard.syncedToast(
          nextSnapshot.products.length,
          nextSnapshot.categoryMarket.length
        ),
        'neutral'
      );
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Could not sync Thailand TikTok Shop Rank Board.';
      setRankBoardError(msg);
      showToast(msg, 'error');
    } finally {
      setIsSyncingRankBoard(false);
    }
  }

  // Manual Affiliate Creator Rank Sync or Live Affiliate Creator Search (~0.2 cr via Kalodata /tiktok/creator/rank)
  async function handleSyncCreatorRankBoard(options?: {
    dateRange?: SearchDateRange;
    query?: string;
  }): Promise<void> {
    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      setCreatorRankError(t.kalodata.offlineNotice);
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }

    const effectiveRange: SearchDateRange =
      options?.dateRange ?? rankBoardDateRange ?? 'last7Day';
    const cleanQuery = normalizeCreatorSearchQuery(options?.query ?? '').query;

    if (!kalodataStatus.connected) {
      setIsKalodataPanelOpen(true);
      setCreatorRankError(t.kalodata.connectRequiredError);
      showToast(t.kalodata.connectRequiredError, 'error');
      return;
    }

    if (creatorRankLimitWarning) {
      setCreatorRankError(creatorRankLimitWarning);
      showToast(creatorRankLimitWarning, 'error');
      return;
    }

    setIsSyncingCreatorRank(true);
    setCreatorRankError(null);
    try {
      const response = await fetch('/api/rank-board/creators/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dateRange: effectiveRange,
          query: cleanQuery,
          affiliateOnly: !cleanQuery,
          forceRefresh: !cleanQuery,
          minBalanceReserve: kalodataLimits.minBalanceReserve,
          maxSpendRemaining,
        }),
      });
      const data = await parseApiJson<{
        snapshot?: CreatorRankBoardSnapshot;
        creditsUsed?: number | null;
        balance?: KalodataCreditBalance | null;
        fromCache?: boolean;
        code?: string;
        error?: string;
      }>(response, uiLanguage);

      if (!response.ok || !data.snapshot) {
        if (data.code === 'KALODATA_NOT_CONNECTED') {
          setKalodataStatus((prev) => ({ ...prev, connected: false, balance: null }));
          setIsKalodataPanelOpen(true);
          throw new Error(t.kalodata.connectRequiredError);
        }
        throw new Error(data.error || 'Could not load Thailand TikTok Shop Creator Rankings.');
      }

      const syncedRange: SearchDateRange =
        data.snapshot.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
      const normalizedSnapshot: CreatorRankBoardSnapshot = {
        ...data.snapshot,
        dateRange: syncedRange,
        affiliateOnly: cleanQuery ? Boolean(data.snapshot.affiliateOnly) : true,
      };

      rankBoardDateRangeRef.current = syncedRange;
      setRankBoardDateRange(syncedRange);

      if (cleanQuery) {
        // Cross-check against client's synced Top 100 Affiliate leaderboard at 0 cr
        const cachedLeaderboard = creatorRankSnapshotsRef.current[syncedRange]?.creators;
        const enrichedCreators =
          cachedLeaderboard && cachedLeaderboard.length > 0
            ? applyLeaderboardRankCrossCheck(
                normalizedSnapshot.creators,
                cachedLeaderboard,
                'affiliate'
              )
            : normalizedSnapshot.creators;
        const enrichedSnapshot: CreatorRankBoardSnapshot = {
          ...normalizedSnapshot,
          creators: enrichedCreators,
        };
        setCreatorLiveSearchSnapshot(enrichedSnapshot);
        // Automatically record every by-name/username creator lookup into Creator Search History (separate from Saved Creators)
        setCreatorSearchHistory((prev) =>
          upsertCreatorSearchHistory(prev, {
            id: `creator_search_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            searchedAt: enrichedSnapshot.syncedAt,
            query: cleanQuery,
            rawQuery: options?.query?.trim() || cleanQuery,
            dateRange: syncedRange,
            creators: enrichedSnapshot.creators,
            creditsUsed: data.creditsUsed ?? null,
          })
        );
      } else {
        setCreatorLiveSearchSnapshot(null);
        setCreatorRankSnapshots((prev) => ({
          ...prev,
          [syncedRange]: normalizedSnapshot,
        }));
        setCreatorRankRemoteRanges((prev) => ({ ...prev, [syncedRange]: true }));
        saveCreatorRankBoardSnapshot(normalizedSnapshot);
      }

      if (data.balance) {
        setKalodataStatus((prev) => ({ ...prev, balance: data.balance ?? prev.balance }));
      }
      const spent =
        typeof data.creditsUsed === 'number'
          ? data.creditsUsed
          : data.fromCache
            ? 0
            : CREATOR_RANK_BOARD_SYNC_COST;
      if (spent > 0) {
        recordSpentCredits(spent);
      }

      const count = normalizedSnapshot.creators.length;
      showToast(
        cleanQuery
          ? `Found ${count} Thailand affiliate creators for "${cleanQuery}" (ranked by revenue).`
          : `Synced ${count} Top Thailand Affiliate Creators by revenue (${syncedRange === 'last30Day' ? '30d' : '7d'}).`,
        'neutral'
      );
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Could not load Thailand TikTok Shop Creator Rankings.';
      setCreatorRankError(msg);
      showToast(msg, 'error');
    } finally {
      setIsSyncingCreatorRank(false);
    }
  }

  // Kalodata API Search (reuses 10-min server cache unless forceRefresh=true; supports pageSize & dateRange)
  async function runProductSearch(options?: {
    pageNumber?: number;
    append?: boolean;
    forceRefresh?: boolean;
    queryOverride?: string;
    cateIdsOverride?: string[];
    pageSizeOverride?: SearchPageSizeOption;
    dateRangeOverride?: SearchDateRangeOption;
    filterStateOverride?: DiscoveryFilterState;
  }) {
    const targetPage = Math.max(1, Math.min(10, Math.floor(options?.pageNumber ?? 1)));
    const isAppend = options?.append === true && targetPage > 1;
    const effectiveQuery = (options?.queryOverride ?? query).trim();
    const effectiveLinkInfo = inspectQueryLink(effectiveQuery);
    const effectiveCateIds = effectiveLinkInfo.isLinkOrId
      ? []
      : options?.cateIdsOverride ?? selectedCateIds;
    const effectivePageSize = options?.pageSizeOverride ?? searchPageSize;
    const effectiveDateRange = options?.dateRangeOverride ?? searchDateRange;
    const effectiveFilterState = options?.filterStateOverride ?? discoveryFilter;

    if (options?.queryOverride !== undefined) setQuery(effectiveQuery);
    if (options?.cateIdsOverride !== undefined) setSelectedCateIds(effectiveCateIds);
    if (options?.pageSizeOverride !== undefined) setSearchPageSize(effectivePageSize);
    if (options?.dateRangeOverride !== undefined) setSearchDateRange(effectiveDateRange);

    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      if (!isAppend) {
        setHasSearched(true);
        setSearchError(t.kalodata.offlineNotice);
      }
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }

    if (!kalodataStatus.connected) {
      setIsKalodataPanelOpen(true);
      if (!isAppend) {
        setHasSearched(true);
        setProducts([]);
        setSearchError(t.kalodata.connectRequiredError);
      } else {
        showToast(t.kalodata.connectRequiredError, 'error');
      }
      return;
    }

    if (
      effectiveLinkInfo.isLinkOrId &&
      !effectiveLinkInfo.productId &&
      !effectiveLinkInfo.isShortLink
    ) {
      setHasSearched(true);
      setProducts([]);
      setSearchError(t.search.invalidLinkNotice);
      return;
    }

    if (searchLimitWarning) {
      if (!isAppend) {
        setHasSearched(true);
        setSearchError(searchLimitWarning);
      } else {
        showToast(searchLimitWarning, 'error');
      }
      return;
    }

    if (isAppend) {
      setIsLoadingMore(true);
    } else {
      tabScrollPositionsRef.current.discover = 0;
      setIsSearching(true);
      setHasSearched(true);
      setSearchError(null);
    }

    try {
      const singleSelectedCat =
        !effectiveLinkInfo.isLinkOrId && effectiveCateIds.length === 1
          ? categories.find((c) => c.id === effectiveCateIds[0])
          : undefined;
      const response = await fetch('/api/products/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: effectiveQuery,
          cateIds: effectiveLinkInfo.isLinkOrId ? [] : effectiveCateIds,
          selectedCategoryMeta: singleSelectedCat
            ? {
                id: singleSelectedCat.id,
                my: singleSelectedCat.label.my,
                en: singleSelectedCat.label.en,
              }
            : null,
          pageNumber: targetPage,
          pageSize: effectivePageSize,
          dateRange: effectiveDateRange,
          forceRefresh: options?.forceRefresh === true,
          minBalanceReserve: kalodataLimits.minBalanceReserve,
          maxSpendRemaining,
        }),
      });

      const data = await parseApiJson<{
        products?: ProductItem[];
        balance?: KalodataCreditBalance | null;
        creditsUsed?: number | null;
        fromCache?: boolean;
        mode?: 'rank' | 'single_link';
        pageNumber?: number;
        pageSize?: number;
        hasMore?: boolean;
        code?: string;
        error?: string;
      }>(response, uiLanguage);

      if (!response.ok) {
        if (data.code === 'KALODATA_NOT_CONNECTED') {
          setKalodataStatus((prev) => ({ ...prev, connected: false, balance: null }));
          setIsKalodataPanelOpen(true);
          throw new Error(t.kalodata.connectRequiredError);
        }
        throw new Error(data.error || 'Kalodata API search failed');
      }

      const nowMs = Date.now();
      setEvaluationNowMs(nowMs);
      const rawFetched = Array.isArray(data.products) ? data.products : [];
      // Persist any single-link /detail layer (even if description is empty) into permanent Deep Insights cache
      for (const item of rawFetched) {
        if (item.deepInsights?.fetchedDetails || item.deepInsights?.description) {
          saveDeepInsightForProduct(item.id, {
            deepInsights: item.deepInsights,
            kalodataMetrics: item.kalodataMetrics,
            validatedMetrics: item.validatedMetrics,
            shopName: item.shopName,
            imageUrl: item.imageUrl,
            imageUrls: item.imageUrls,
          });
        }
      }
      const hydratedIncoming = hydrateProductsFromStorage(rawFetched, { nowMs });

      // Append genuine Kalodata source observations into local daily snapshot history (0 extra API calls)
      if (hydratedIncoming.length > 0) {
        const snapshotUpdate = recordProductSnapshotsInStorage(hydratedIncoming, { nowMs });
        if (snapshotUpdate.addedCount > 0 || snapshotUpdate.updatedCount > 0) {
          setProductSnapshots(snapshotUpdate.snapshotsByProductId);
        }
      }

      const resolvedMode: 'rank' | 'single_link' =
        data.mode === 'single_link' ? 'single_link' : 'rank';
      const used = typeof data.creditsUsed === 'number' ? data.creditsUsed : null;
      const fromCache = data.fromCache === true;
      const resolvedPage = typeof data.pageNumber === 'number' ? data.pageNumber : targetPage;
      const resolvedPageSize =
        typeof data.pageSize === 'number' && data.pageSize > 0
          ? data.pageSize
          : effectivePageSize;
      const nextHasMore =
        resolvedMode === 'rank' &&
        (typeof data.hasMore === 'boolean'
          ? data.hasMore
          : rawFetched.length >= resolvedPageSize && resolvedPage < 10);

      let finalProducts: ProductItem[];
      let newlyAddedCount = hydratedIncoming.length;

      if (isAppend) {
        const existingById = new Map(products.map((p) => [p.id, p]));
        let added = 0;
        for (const item of hydratedIncoming) {
          if (!existingById.has(item.id)) {
            added += 1;
          }
          existingById.set(item.id, item);
        }
        newlyAddedCount = added;
        finalProducts = sortProductsByV2Overall(Array.from(existingById.values()), {
          nowMs,
          historicalSnapshotsByProductId,
        });
      } else {
        finalProducts = sortProductsByV2Overall(hydratedIncoming, {
          nowMs,
          historicalSnapshotsByProductId,
        });
        setDiscoveryFilter(
          resolveAppliedDiscoveryFilterAfterSearch(resolvedMode, effectiveFilterState)
        );
      }

      setProducts(finalProducts);
      setCurrentSearchPage(resolvedPage);
      setHasMorePages(nextHasMore);
      setLastSearchMode(resolvedMode);
      setRestoredFromBrowser(false);

      if (finalProducts.length > 0) {
        saveSearchToBrowserHistory({
          searchQuery: effectiveQuery,
          cateIds: effectiveLinkInfo.isLinkOrId ? [] : effectiveCateIds,
          mode: resolvedMode,
          foundProducts: finalProducts,
          creditsUsed: fromCache ? 0 : used,
        });
      }

      if (data.balance) {
        setKalodataStatus((prev) => ({
          ...prev,
          balance: data.balance ?? prev.balance,
        }));
      }

      if (!fromCache) {
        const spentDelta = used !== null ? used : LEAN_SEARCH_COST;
        recordSpentCredits(spentDelta);
      } else if (!isAppend) {
        showToast(t.v2.discoveryFilter.cachedSearchToast, 'neutral');
      }

      if (isAppend) {
        showToast(
          t.v2.discoveryFilter.loadedMoreToast(newlyAddedCount, resolvedPage, fromCache),
          'neutral'
        );
      }
    } catch (err) {
      if (isAppend) {
        showToast(err instanceof Error ? err.message : 'Unable to load next page right now.', 'error');
      } else {
        setProducts([]);
        setHasMorePages(false);
        setSearchError(err instanceof Error ? err.message : 'Unable to search right now.');
      }
    } finally {
      if (isAppend) {
        setIsLoadingMore(false);
      } else {
        setIsSearching(false);
      }
    }
  }

  function handleDrawerSearchSubmit(config: SearchConfigDraft) {
    const draftLink = inspectQueryLink(config.query);
    const isLink = draftLink.isLinkOrId;
    const windowTag = config.dateRange === 'last30Day' ? '30d' : '7d';
    const detail = isLink
      ? draftLink.productId
        ? `Product ID ${draftLink.productId}`
        : 'TikTok Short Link'
      : config.query.trim()
        ? `“${config.query.trim()}” · ${config.pageSize} items · ${windowTag}`
        : `${config.pageSize} items · ${windowTag}`;

    setCreditConfirmRequest({
      title: isLink ? 'Check Product Link' : 'Run Live Search',
      actionLabel: 'Search',
      estimatedCost: LEAN_SEARCH_COST,
      detail,
      onConfirm: () => {
        setIsSearchDrawerOpen(false);
        void runProductSearch({
          pageNumber: 1,
          append: false,
          forceRefresh: false,
          queryOverride: config.query,
          cateIdsOverride: config.cateIds,
          pageSizeOverride: config.pageSize,
          dateRangeOverride: config.dateRange,
          filterStateOverride: config.filterState,
        });
      },
    });
  }

  function requestSyncLiveCategories() {
    setCreditConfirmRequest({
      title: 'Sync Live Categories',
      actionLabel: 'Sync',
      estimatedCost: LEAN_SEARCH_COST,
      detail: 'Thailand TikTok Shop categories',
      onConfirm: () => handleSyncLiveCategories(),
    });
  }

  function requestSyncRankBoard(targetDateRange?: SearchDateRange) {
    const effectiveRange: SearchDateRange =
      targetDateRange ?? rankBoardDateRange ?? 'last7Day';
    setCreditConfirmRequest({
      title: 'Sync Rank Board',
      actionLabel: 'Sync',
      estimatedCost: RANK_BOARD_SYNC_COST,
      detail: `${effectiveRange === 'last30Day' ? '30d' : '7d'} · Top 100`,
      onConfirm: () => handleSyncRankBoard(effectiveRange),
    });
  }

  function requestSyncCreatorRankBoard(targetDateRange?: SearchDateRange) {
    const effectiveRange: SearchDateRange =
      targetDateRange ?? rankBoardDateRange ?? 'last7Day';
    setCreditConfirmRequest({
      title: 'Sync Affiliate Creator Rankings',
      actionLabel: 'Sync',
      estimatedCost: CREATOR_RANK_BOARD_SYNC_COST,
      detail: `${effectiveRange === 'last30Day' ? '30d' : '7d'} · Top 100 Affiliate Creators (by Revenue)`,
      onConfirm: () => handleSyncCreatorRankBoard({ dateRange: effectiveRange }),
    });
  }

  function requestSearchLiveCreators(keyword: string, targetDateRange?: SearchDateRange) {
    const normalized = normalizeCreatorSearchQuery(keyword);
    if (!normalized.query) return;
    const effectiveRange: SearchDateRange =
      targetDateRange ?? rankBoardDateRange ?? 'last7Day';
    const label = normalized.handleCandidate
      ? `@${normalized.handleCandidate}`
      : `"${normalized.query}"`;
    setCreditConfirmRequest({
      title: normalized.handleCandidate ? 'Find Creator by Username' : 'Search Live Creators',
      actionLabel: 'Search',
      estimatedCost: CREATOR_RANK_BOARD_SYNC_COST,
      detail: `${label} · TikTok Shop TH · ${effectiveRange === 'last30Day' ? '30d' : '7d'}`,
      onConfirm: () =>
        handleSyncCreatorRankBoard({
          dateRange: effectiveRange,
          query: normalized.query,
        }),
    });
  }

  async function handleLoadCreatorDetail(
    creator: RankBoardCreatorItem,
    forceRefresh = false
  ): Promise<void> {
    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      setCreatorDetailError(t.kalodata.offlineNotice);
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }
    if (!kalodataStatus.connected) {
      setIsKalodataPanelOpen(true);
      setCreatorDetailError(t.kalodata.connectRequiredError);
      showToast(t.kalodata.connectRequiredError, 'error');
      return;
    }
    if (creatorRankLimitWarning) {
      setCreatorDetailError(creatorRankLimitWarning);
      showToast(creatorRankLimitWarning, 'error');
      return;
    }

    const effectiveRange: SearchDateRange =
      selectedCreatorDateRange ?? rankBoardDateRange ?? 'last7Day';
    setIsLoadingCreatorDetail(true);
    setCreatorDetailError(null);
    try {
      const response = await fetch('/api/rank-board/creators/detail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creatorId: creator.id,
          dateRange: effectiveRange,
          forceRefresh,
          minBalanceReserve: kalodataLimits.minBalanceReserve,
          maxSpendRemaining,
        }),
      });
      const data = await parseApiJson<{
        detail?: CreatorDetailRecord;
        creditsUsed?: number | null;
        balance?: KalodataCreditBalance | null;
        fromCache?: boolean;
        code?: string;
        error?: string;
      }>(response, uiLanguage);

      if (!response.ok || !data.detail) {
        if (data.code === 'KALODATA_NOT_CONNECTED') {
          setKalodataStatus((prev) => ({ ...prev, connected: false, balance: null }));
          setIsKalodataPanelOpen(true);
          throw new Error(t.kalodata.connectRequiredError);
        }
        throw new Error(data.error || 'Could not load Creator Details.');
      }

      const updatedCache = saveCreatorDetailRecord(data.detail);
      setCreatorDetailsCache(updatedCache);
      setSavedCreators((prev) => syncSavedCreatorDetail(prev, creator.id, data.detail!));

      if (
        typeof data.detail.thailandRank === 'number' &&
        data.detail.thailandRank >= 1
      ) {
        propagateCreatorRankPatch(creator.id, effectiveRange, {
          thailandRank: Math.floor(data.detail.thailandRank),
          thailandRankSource: 'kalodata_api',
          thailandRankScope: isAffiliateCreator(creator) ? 'affiliate' : 'all',
          thailandRankFloor: null,
          thailandRankCutoffGmvThb: null,
        });
      }

      if (data.balance) {
        setKalodataStatus((prev) => ({ ...prev, balance: data.balance ?? prev.balance }));
      }
      const spent =
        typeof data.creditsUsed === 'number'
          ? data.creditsUsed
          : data.fromCache
            ? 0
            : CREATOR_DETAIL_FETCH_COST;
      if (spent > 0) {
        recordSpentCredits(spent);
      }

      showToast(
        `Loaded deep creator details for ${creator.nickname} (${effectiveRange === 'last30Day' ? '30d' : '7d'}).`,
        'neutral'
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not load Creator Details.';
      setCreatorDetailError(msg);
      showToast(msg, 'error');
    } finally {
      setIsLoadingCreatorDetail(false);
    }
  }

  function propagateCreatorRankPatch(
    creatorId: string,
    dateRange: SearchDateRange,
    patch: CreatorRankUpdatePatch
  ) {
    setCreatorLiveSearchSnapshot((prev) => {
      if (!prev || prev.dateRange !== dateRange) return prev;
      if (!prev.creators.some((c) => c.id === creatorId)) return prev;
      return {
        ...prev,
        creators: prev.creators.map((c) =>
          c.id === creatorId ? applyCreatorRankPatch(c, patch) : c
        ),
      };
    });
    setSelectedCreator((prev) =>
      prev && prev.id === creatorId ? applyCreatorRankPatch(prev, patch) : prev
    );
    setSavedCreators((prev) => syncSavedCreatorRank(prev, creatorId, dateRange, patch));
    setCreatorSearchHistory((prev) =>
      syncCreatorSearchHistoryRank(prev, creatorId, dateRange, patch)
    );
  }

  async function handleLocateCreatorExactRank(
    creator: RankBoardCreatorItem,
    dateRange: SearchDateRange,
    maxPages = 5
  ): Promise<void> {
    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }
    if (!kalodataStatus.connected) {
      setIsKalodataPanelOpen(true);
      showToast(t.kalodata.connectRequiredError, 'error');
      return;
    }
    if (creatorRankLimitWarning) {
      showToast(creatorRankLimitWarning, 'error');
      return;
    }

    const affiliateOnly = isAffiliateCreator(creator);
    setLocatingRankCreatorId(creator.id);
    try {
      const response = await fetch('/api/rank-board/creators/locate-rank', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creatorId: creator.id,
          handle: creator.handle,
          revenueThb: creator.revenueThb,
          dateRange,
          affiliateOnly,
          maxPages,
          minBalanceReserve: kalodataLimits.minBalanceReserve,
          maxSpendRemaining,
        }),
      });
      const data = await parseApiJson<{
        found?: boolean;
        thailandRank?: number | null;
        thailandRankSource?: 'leaderboard' | 'outside_scan';
        thailandRankScope?: 'affiliate' | 'all';
        scannedCount?: number;
        thailandRankFloor?: number | null;
        cutoffGmvThb?: number | null;
        creditsUsed?: number | null;
        balance?: KalodataCreditBalance | null;
        code?: string;
        error?: string;
      }>(response, uiLanguage);

      if (!response.ok) {
        if (data.code === 'KALODATA_NOT_CONNECTED') {
          setKalodataStatus((prev) => ({ ...prev, connected: false, balance: null }));
          setIsKalodataPanelOpen(true);
          throw new Error(t.kalodata.connectRequiredError);
        }
        throw new Error(data.error || 'Could not locate creator exact Thailand rank.');
      }

      if (data.balance) {
        setKalodataStatus((prev) => ({ ...prev, balance: data.balance ?? prev.balance }));
      }
      if (typeof data.creditsUsed === 'number' && data.creditsUsed > 0) {
        recordSpentCredits(data.creditsUsed);
      }

      const periodTag = dateRange === 'last30Day' ? '30d' : '7d';
      const scopeLabel =
        (data.thailandRankScope ?? (affiliateOnly ? 'affiliate' : 'all')) === 'affiliate'
          ? 'TH Affiliate'
          : 'TH Overall';

      if (data.found && typeof data.thailandRank === 'number' && data.thailandRank >= 1) {
        propagateCreatorRankPatch(creator.id, dateRange, {
          thailandRank: Math.floor(data.thailandRank),
          thailandRankSource: 'leaderboard',
          thailandRankScope: data.thailandRankScope ?? (affiliateOnly ? 'affiliate' : 'all'),
          thailandRankFloor: null,
          thailandRankCutoffGmvThb: null,
        });
        showToast(
          `Exact rank found: @${creator.handle} is #${data.thailandRank.toLocaleString()} (${scopeLabel} · ${periodTag}).`,
          'neutral'
        );
      } else {
        const floor = data.thailandRankFloor ?? data.scannedCount ?? maxPages * 100;
        propagateCreatorRankPatch(creator.id, dateRange, {
          thailandRank: null,
          thailandRankSource: 'outside_scan',
          thailandRankScope: data.thailandRankScope ?? (affiliateOnly ? 'affiliate' : 'all'),
          thailandRankFloor: floor,
          thailandRankCutoffGmvThb: data.cutoffGmvThb ?? null,
        });
        showToast(
          `@${creator.handle} is outside ${scopeLabel} Top ${floor.toLocaleString()} (${periodTag}).`,
          'neutral'
        );
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Could not locate creator exact Thailand rank.';
      showToast(msg, 'error');
    } finally {
      setLocatingRankCreatorId((prev) => (prev === creator.id ? null : prev));
    }
  }

  function requestLocateCreatorExactRank(
    creator: RankBoardCreatorItem,
    dateRange: SearchDateRange,
    maxPages = 5
  ) {
    const clampedPages = Math.max(1, Math.min(10, Math.floor(maxPages)));
    const affiliateOnly = isAffiliateCreator(creator);
    const hasCachedPage1 =
      affiliateOnly && Boolean(creatorRankSnapshotsRef.current[dateRange]?.creators?.length);
    const maxUncachedPages = Math.max(1, clampedPages - (hasCachedPage1 ? 1 : 0));
    const maxEstCost = Math.round(maxUncachedPages * CREATOR_RANK_BOARD_SYNC_COST * 10) / 10;
    const periodTag = dateRange === 'last30Day' ? '30d' : '7d';
    const topTarget = (clampedPages * 100).toLocaleString();
    setCreditConfirmRequest({
      title: `Find Exact TH Rank (Top ${topTarget})`,
      actionLabel: `Scan Top ${topTarget}`,
      estimatedCost: maxEstCost,
      detail: `@${creator.handle} · ${periodTag} · Stops immediately when found (cached pages 0 cr)`,
      onConfirm: () => handleLocateCreatorExactRank(creator, dateRange, clampedPages),
    });
  }

  function requestLoadCreatorDetail(
    creator: RankBoardCreatorItem,
    forceRefresh = false
  ) {
    const effectiveRange: SearchDateRange =
      selectedCreatorDateRange ?? rankBoardDateRange ?? 'last7Day';
    setCreditConfirmRequest({
      title: forceRefresh ? 'Refresh Creator Details' : 'Load Creator Details',
      actionLabel: forceRefresh ? 'Refresh' : 'Load Details',
      estimatedCost: CREATOR_DETAIL_FETCH_COST,
      detail: `@${creator.handle} · ${effectiveRange === 'last30Day' ? '30d' : '7d'}`,
      onConfirm: () => handleLoadCreatorDetail(creator, forceRefresh),
    });
  }

  function requestLoadMorePage() {
    const nextPage = currentSearchPage + 1;
    setCreditConfirmRequest({
      title: 'Load More Products',
      actionLabel: 'Load More',
      estimatedCost: LEAN_SEARCH_COST,
      detail: `Page ${nextPage} · ${searchPageSize} items`,
      onConfirm: () =>
        runProductSearch({
          pageNumber: nextPage,
          append: true,
          forceRefresh: false,
        }),
    });
  }

  function requestRefreshLiveDiscover() {
    setCreditConfirmRequest({
      title: 'Refresh Live Results',
      actionLabel: 'Refresh',
      estimatedCost: LEAN_SEARCH_COST,
      detail: `${searchPageSize} items · ${searchDateRange === 'last30Day' ? '30d' : '7d'}`,
      onConfirm: () =>
        runProductSearch({
          pageNumber: 1,
          append: false,
          forceRefresh: true,
        }),
    });
  }

  async function requestFetchProductDeepInsights(options: ProductEnrichOptions): Promise<void> {
    const layers: string[] = [];
    let est = 0;
    if (options.includeDetails) {
      layers.push(`Details (${options.dateRange === 'last30Day' ? '30d' : '7d'})`);
      est += 0.2;
    }
    if (options.includeSpecs) {
      layers.push('Specs');
      est += 0.5;
    }
    if (options.includeComments) {
      layers.push('Reviews');
      est += 1.0;
    }
    if (est <= 0) return;

    setCreditConfirmRequest({
      title: 'Fetch Deep Data',
      actionLabel: 'Fetch',
      estimatedCost: Math.round(est * 100) / 100,
      detail: layers.join(' + '),
      onConfirm: () => handleFetchProductDeepInsights(options),
    });
  }

  async function requestIdeaVideoPlan(
    product: ProductItem,
    ideaIndex: VideoIdeaIndex,
    forceFresh = false
  ) {
    const targetProductId = product.id;
    const concept = product.aiAnalysis?.videoIdeasPack?.concepts?.[ideaIndex];
    if (!concept) {
      const missingErr = `Video Idea ${ideaIndex + 1} is not ready yet. Please generate Video Ideas first.`;
      setPlanErrorByIdea((prev) => ({ ...prev, [ideaIndex]: missingErr }));
      return;
    }

    if (!forceFresh) {
      const cachedPlan =
        activeIdeaPlans[ideaIndex] ??
        getIdeaPlansForProduct(targetProductId)[ideaIndex] ??
        history.find((entry) => entry.product.id === targetProductId && entry.ideaPlans?.[ideaIndex])
          ?.ideaPlans?.[ideaIndex];
      if (cachedPlan) {
        if (selectedProductIdRef.current === targetProductId) {
          setActiveIdeaPlans((prev) => ({ ...prev, [ideaIndex]: cachedPlan }));
          setPlanErrorByIdea((prev) => ({ ...prev, [ideaIndex]: null }));
          setGeneratingIdeaIndex((prev) => (prev === ideaIndex ? null : prev));
        }
        return;
      }
    }

    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      setPlanErrorByIdea((prev) => ({ ...prev, [ideaIndex]: t.kalodata.offlineNotice }));
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }

    setGeneratingIdeaIndex(ideaIndex);
    setPlanErrorByIdea((prev) => ({ ...prev, [ideaIndex]: null }));

    const controller = new AbortController();
    const clientTimer = window.setTimeout(() => controller.abort(), 90000);
    try {
      const response = await fetch('/api/video/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product,
          ideaIndex,
          concept,
          videoIdeasPack: product.aiAnalysis?.videoIdeasPack,
        }),
        signal: controller.signal,
      });

      const data = await parseApiStreamOrJson<{ plan?: VideoAdPlan }>(response, uiLanguage);
      if (!data.plan) {
        throw new Error('Unable to generate video plan right now.');
      }

      const generatedPlan: VideoAdPlan = {
        ...data.plan,
        ideaIndex,
      };
      const nextForProduct = saveIdeaPlanForProduct(targetProductId, ideaIndex, generatedPlan);
      syncStudioPromptToServer({
        productId: targetProductId,
        ideaIndex,
        plan: generatedPlan,
      });

      const newEntry: SavedHistoryEntry = {
        id: `prod_${targetProductId}`,
        savedAt: generatedPlan.createdAt,
        product,
        ideaPlans: nextForProduct,
      };
      setHistory((prev) => upsertHistoryEntry(prev, newEntry));

      if (selectedProductIdRef.current === targetProductId) {
        setActiveIdeaPlans(nextForProduct);
      }
    } catch (err) {
      if (selectedProductIdRef.current === targetProductId) {
        if (err instanceof Error && err.name === 'AbortError') {
          setPlanErrorByIdea((prev) => ({
            ...prev,
            [ideaIndex]: 'AI video generation timed out. Please try again.',
          }));
        } else {
          setPlanErrorByIdea((prev) => ({
            ...prev,
            [ideaIndex]:
              err instanceof Error ? err.message : 'Unable to generate video plan right now.',
          }));
        }
      }
    } finally {
      window.clearTimeout(clientTimer);
      if (selectedProductIdRef.current === targetProductId) {
        setGeneratingIdeaIndex((prev) => (prev === ideaIndex ? null : prev));
      }
    }
  }

  async function handleFetchProductDeepInsights(options: ProductEnrichOptions) {
    if (!selectedProduct) return;
    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      setEnrichError(t.kalodata.offlineNotice);
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }
    const targetProduct = selectedProduct;
    const targetProductId = targetProduct.id;
    setIsEnrichingProduct(true);
    setEnrichError(null);
    try {
      const response = await fetch('/api/products/enrich', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: targetProductId,
          options,
          minBalanceReserve: kalodataLimits.minBalanceReserve,
          maxSpendRemaining,
        }),
      });
      const data = await parseApiJson<{
        deepInsights?: ProductDeepInsights;
        kalodataMetrics?: ProductKalodataMetrics;
        validatedMetrics?: ProductValidatedMetrics;
        shopName?: string;
        imageUrl?: string;
        imageUrls?: string[];
        failedLayers?: Array<'details' | 'specs' | 'comments'>;
        creditsUsed?: number | null;
        balance?: KalodataCreditBalance | null;
        error?: string;
      }>(response, uiLanguage);
      if (!response.ok || !data.deepInsights) {
        throw new Error(data.error || 'Could not fetch Kalodata deep data.');
      }

      if (data.balance) {
        setKalodataStatus((prev) => ({
          ...prev,
          balance: data.balance ?? prev.balance,
        }));
      }

      const est =
        (options.includeDetails ? 0.2 : 0) +
        (options.includeSpecs ? 0.5 : 0) +
        (options.includeComments ? 1.0 : 0);
      const spent = typeof data.creditsUsed === 'number' ? data.creditsUsed : est;
      recordSpentCredits(spent);

      const nowMs = Date.now();
      setEvaluationNowMs(nowMs);

      const mergedIncomingKalodata = mergeKalodataMetrics(
        data.kalodataMetrics,
        targetProduct.kalodataMetrics
      );
      const mergedIncomingValidated = mergeValidatedMetricsSnapshots(
        data.validatedMetrics,
        targetProduct.validatedMetrics
      );

      // Permanently save fetched Kalodata Deep Data & Metrics into browser localStorage (never auto-generates Video Ideas!)
      const savedRecord = saveDeepInsightForProduct(targetProductId, {
        deepInsights: data.deepInsights,
        kalodataMetrics: mergedIncomingKalodata,
        validatedMetrics: mergedIncomingValidated,
        shopName: data.shopName,
        imageUrl: data.imageUrl,
        imageUrls: Array.from(
          new Set([
            ...(data.imageUrl ? [data.imageUrl] : []),
            ...(Array.isArray(data.imageUrls) ? data.imageUrls : []),
            ...(targetProduct.imageUrl ? [targetProduct.imageUrl] : []),
            ...(Array.isArray(targetProduct.imageUrls) ? targetProduct.imageUrls : []),
          ])
        ),
      });

      const nextValidated = savedRecord.validatedMetrics ?? targetProduct.validatedMetrics;
      const nextCommercialV2 = nextValidated
        ? evaluateProductCommercialV2(nextValidated, { nowMs })
        : targetProduct.commercialScoreV2;
      const upgradedProduct: ProductItem = {
        ...targetProduct,
        shopName: savedRecord.shopName || targetProduct.shopName,
        imageUrl: savedRecord.imageUrl || targetProduct.imageUrl,
        ...(savedRecord.imageUrls && savedRecord.imageUrls.length > 0
          ? { imageUrls: savedRecord.imageUrls }
          : {}),
        kalodataMetrics: savedRecord.kalodataMetrics ?? targetProduct.kalodataMetrics,
        validatedMetrics: nextValidated,
        commercialScoreV2: nextCommercialV2,
        strategyIntelligenceV2: nextValidated
          ? evaluateProductStrategiesV2(nextValidated, nextCommercialV2, {
              scoringConfig: { nowMs },
            })
          : targetProduct.strategyIntelligenceV2,
        deepInsights: savedRecord.deepInsights,
      };

      const snapshotUpdate = recordProductSnapshotsInStorage([upgradedProduct], { nowMs });
      if (snapshotUpdate.addedCount > 0 || snapshotUpdate.updatedCount > 0) {
        setProductSnapshots(snapshotUpdate.snapshotsByProductId);
      }

      setHistory((prev) => syncProductInSavedHistory(prev, upgradedProduct));
      setProducts((prev) => {
        const nextList = prev.map((item) =>
          item.id === upgradedProduct.id ? upgradedProduct : item
        );
        syncUpdatedProductsToActiveRecent(nextList);
        return nextList;
      });

      if (selectedProductIdRef.current === targetProductId) {
        setSelectedProduct(upgradedProduct);
      }

      if (Array.isArray(data.failedLayers) && data.failedLayers.length > 0) {
        const partialMsg = t.studio.deepPartialWarning(data.failedLayers);
        if (selectedProductIdRef.current === targetProductId) {
          setEnrichError(partialMsg);
        }
        showToast(partialMsg, 'error');
      } else {
        showToast(t.studio.deepUpgradedToast, 'neutral');
      }
    } catch (err) {
      if (selectedProductIdRef.current === targetProductId) {
        setEnrichError(err instanceof Error ? err.message : 'Unable to enrich product.');
      }
    } finally {
      if (selectedProductIdRef.current === targetProductId) {
        setIsEnrichingProduct(false);
      }
    }
  }

  // Build ONE deeply engineered Myanmar-audience Product-Selling Video Idea (excludes previous & saved angles)
  async function handleAnalyzeProduct(userHint?: string) {
    if (!selectedProduct || isAnalyzingProduct) return;
    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      setAnalysisError(t.kalodata.offlineNotice);
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }
    const targetProduct = selectedProduct;
    const targetProductId = targetProduct.id;
    const cleanUserHint = typeof userHint === 'string' ? userHint.trim().slice(0, 800) : '';
    const existingSavedIdeas = Array.isArray(targetProduct.aiAnalysis?.savedIdeas)
      ? targetProduct.aiAnalysis.savedIdeas
      : [];
    const previousIdeas = [
      ...(targetProduct.aiAnalysis?.currentIdea ? [targetProduct.aiAnalysis.currentIdea] : []),
      ...existingSavedIdeas,
    ];
    const seenIds = new Set<string>();
    const excludeIdeas = previousIdeas
      .filter((item) => {
        if (!item?.id || seenIds.has(item.id)) return false;
        seenIds.add(item.id);
        return true;
      })
      .map((item) => ({
        title: item.title.en || item.title.my,
        creativeAngle: item.creativeAngle.en || item.creativeAngle.my,
        targetAudience: item.targetMyanmarAudience.en || item.targetMyanmarAudience.my,
      }))
      .filter((item) => item.title.trim().length > 0);

    setIsAnalyzingProduct(true);
    setAnalysisError(null);
    setVisualPromptsError(null);
    const controller = new AbortController();
    const clientTimer = window.setTimeout(() => controller.abort(), 105000);
    try {
      const response = await fetch('/api/products/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product: targetProduct,
          excludeIdeas,
          ...(cleanUserHint ? { userHint: cleanUserHint } : {}),
        }),
        signal: controller.signal,
      });
      const data = await parseApiStreamOrJson<{ analysis?: ProductAiAnalysis }>(
        response,
        uiLanguage
      );
      if (!data.analysis) {
        throw new Error('Unable to generate video idea right now.');
      }

      const autoSavedCandidates: DeepVideoIdeaBlueprint[] = [
        ...(data.analysis.currentIdea ? [data.analysis.currentIdea] : []),
        ...(targetProduct.aiAnalysis?.currentIdea ? [targetProduct.aiAnalysis.currentIdea] : []),
        ...existingSavedIdeas,
      ];
      const seenAutoIds = new Set<string>();
      const nextSavedIdeas = autoSavedCandidates
        .filter((item) => {
          if (!item?.id || seenAutoIds.has(item.id)) return false;
          seenAutoIds.add(item.id);
          return true;
        })
        .slice(0, 30);
      const existingSeoPacks = getSavedSeoPacks(targetProduct.aiAnalysis);

      const mergedAnalysis: ProductAiAnalysis = {
        ...data.analysis,
        savedIdeas: nextSavedIdeas,
        ...(existingSeoPacks.length > 0
          ? {
              tiktokSeoPack: existingSeoPacks[0],
              savedSeoPacks: existingSeoPacks,
            }
          : {}),
      };

      saveProductAnalysisForProduct(targetProductId, mergedAnalysis);
      syncStudioPromptToServer({ productId: targetProductId, analysis: mergedAnalysis });

      const analyzedProduct: ProductItem = {
        ...targetProduct,
        aiAnalysis: mergedAnalysis,
      };
      syncAnalyzedProductAcrossLists(analyzedProduct);

      if (selectedProductIdRef.current === targetProductId) {
        setSelectedProduct(analyzedProduct);
      }
    } catch (err) {
      if (selectedProductIdRef.current === targetProductId) {
        if (err instanceof Error && err.name === 'AbortError') {
          setAnalysisError('AI Video Idea generation timed out. Please try again.');
        } else {
          setAnalysisError(
            err instanceof Error ? err.message : 'Unable to generate video idea right now.'
          );
        }
      }
    } finally {
      window.clearTimeout(clientTimer);
      if (selectedProductIdRef.current === targetProductId) {
        setIsAnalyzingProduct(false);
      }
    }
  }

  // Generate Part 2 (11-Lesson AI Visual Artist) copy-paste-ready Master Production Sheet from a Video Idea
  async function handleGenerateVisualPrompts(
    idea: DeepVideoIdeaBlueprint,
    options?: { referenceImageMode?: VisualReferenceImageMode; userHint?: string }
  ) {
    if (!selectedProduct || isGeneratingVisualPrompts) return;
    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      setVisualPromptsError(t.kalodata.offlineNotice);
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }

    const targetProduct = selectedProduct;
    const targetProductId = targetProduct.id;
    const referenceImageMode: VisualReferenceImageMode =
      options?.referenceImageMode === 'pure_concept'
        ? 'pure_concept'
        : 'product_reference_attached';
    const cleanUserHint =
      typeof options?.userHint === 'string' ? options.userHint.trim().slice(0, 600) : '';

    setIsGeneratingVisualPrompts(true);
    setVisualPromptsError(null);
    const controller = new AbortController();
    const clientTimer = window.setTimeout(() => controller.abort(), 115000);

    try {
      const response = await fetch('/api/products/visual-prompts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product: targetProduct,
          idea,
          referenceImageMode,
          ...(cleanUserHint ? { userHint: cleanUserHint } : {}),
        }),
        signal: controller.signal,
      });

      const data = await parseApiStreamOrJson<{ productionSheet?: AiVisualProductionSheet }>(
        response,
        uiLanguage
      );
      if (!data.productionSheet) {
        throw new Error('Unable to generate AI visual prompts right now.');
      }

      const sheet = data.productionSheet;
      const attachSheet = (item: DeepVideoIdeaBlueprint): DeepVideoIdeaBlueprint => {
        if (item.id !== idea.id) return item;
        const mergedSheets = [
          sheet,
          ...getVisualProductionSheetVersions(item).filter((existing) => existing.id !== sheet.id),
        ].slice(0, 30);
        return {
          ...item,
          visualProductionSheet: mergedSheets[0],
          visualProductionSheetHistory: mergedSheets,
        };
      };

      const existingAnalysis = targetProduct.aiAnalysis;
      if (!existingAnalysis) {
        return;
      }

      const existingSaved = Array.isArray(existingAnalysis.savedIdeas)
        ? existingAnalysis.savedIdeas
        : [];
      const updatedSaved = existingSaved.some((item) => item.id === idea.id)
        ? existingSaved.map(attachSheet)
        : [attachSheet(idea), ...existingSaved].slice(0, 30);

      const nextAnalysis: ProductAiAnalysis = {
        ...existingAnalysis,
        ...(existingAnalysis.currentIdea
          ? { currentIdea: attachSheet(existingAnalysis.currentIdea) }
          : {}),
        savedIdeas: updatedSaved,
      };

      saveProductAnalysisForProduct(targetProductId, nextAnalysis);
      syncStudioPromptToServer({ productId: targetProductId, analysis: nextAnalysis });

      const updatedProduct: ProductItem = {
        ...targetProduct,
        aiAnalysis: nextAnalysis,
      };
      syncAnalyzedProductAcrossLists(updatedProduct);

      if (selectedProductIdRef.current === targetProductId) {
        setSelectedProduct(updatedProduct);
      }
    } catch (err) {
      if (selectedProductIdRef.current === targetProductId) {
        if (err instanceof Error && err.name === 'AbortError') {
          setVisualPromptsError('AI visual prompt generation timed out. Please try again.');
        } else {
          setVisualPromptsError(
            err instanceof Error ? err.message : 'Unable to generate AI visual prompts right now.'
          );
        }
      }
    } finally {
      window.clearTimeout(clientTimer);
      if (selectedProductIdRef.current === targetProductId) {
        setIsGeneratingVisualPrompts(false);
      }
    }
  }

  function syncStudioPromptToServer(payload: {
    productId: string;
    analysis?: ProductAiAnalysis;
    replaceAnalysis?: boolean;
    ideaIndex?: VideoIdeaIndex;
    plan?: VideoAdPlan;
    styleId?: string;
    stylePrompt?: SavedStylePromptEntry;
    productStylePrompts?: ProductStylePromptsMap;
    replaceProductStylePrompts?: boolean;
    voiceoverStyleId?: string;
    voiceoverScript?: SavedVoiceoverScriptEntry;
    productVoiceoverScripts?: ProductVoiceoverScriptsMap;
    replaceProductVoiceoverScripts?: boolean;
  }) {
    if (!payload.productId) return;
    void fetch('/api/studio-prompts/upsert', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  }

  function syncAnalyzedProductAcrossLists(updatedProduct: ProductItem) {
    setHistory((prev) => syncProductInSavedHistory(prev, updatedProduct));
    setProducts((prev) => {
      const nextList = prev.map((item) =>
        item.id === updatedProduct.id ? updatedProduct : item
      );
      syncUpdatedProductsToActiveRecent(nextList);
      return nextList;
    });
    setRankBoardSnapshots((prev) => ({
      last7Day: prev.last7Day
        ? {
            ...prev.last7Day,
            products: prev.last7Day.products.map((item) =>
              item.id === updatedProduct.id ? updatedProduct : item
            ),
          }
        : null,
      last30Day: prev.last30Day
        ? {
            ...prev.last30Day,
            products: prev.last30Day.products.map((item) =>
              item.id === updatedProduct.id ? updatedProduct : item
            ),
          }
        : null,
    }));
  }

  function handleSaveStylePrompt(styleId: string, entry: SavedStylePromptEntry) {
    const targetProductId = selectedProductIdRef.current;
    if (!targetProductId) return;
    const nextForProduct = saveStylePromptForProduct(targetProductId, styleId, entry);
    setStylePromptsCache((prev) => ({
      ...prev,
      [targetProductId]: nextForProduct,
    }));
    syncStudioPromptToServer({
      productId: targetProductId,
      styleId,
      stylePrompt: nextForProduct[styleId] ?? entry,
    });
  }

  function handleDeleteStylePromptVersion(styleId: string, versionId: string) {
    const targetProductId = selectedProductIdRef.current;
    if (!targetProductId) return;
    const nextForProduct = deleteStylePromptVersionForProduct(targetProductId, styleId, versionId);
    setStylePromptsCache((prev) => {
      const next = { ...prev };
      if (Object.keys(nextForProduct).length === 0) {
        delete next[targetProductId];
      } else {
        next[targetProductId] = nextForProduct;
      }
      return next;
    });
    syncStudioPromptToServer({
      productId: targetProductId,
      productStylePrompts: nextForProduct,
      replaceProductStylePrompts: true,
    });
  }

  function handleSaveVoiceoverScript(styleId: string, entry: SavedVoiceoverScriptEntry) {
    const targetProductId = selectedProductIdRef.current;
    if (!targetProductId) return;
    const nextForProduct = saveVoiceoverScriptForProduct(targetProductId, styleId, entry);
    setVoiceoverScriptsCache((prev) => ({
      ...prev,
      [targetProductId]: nextForProduct,
    }));
    syncStudioPromptToServer({
      productId: targetProductId,
      voiceoverStyleId: styleId,
      voiceoverScript: nextForProduct[styleId] ?? entry,
    });
  }

  function handleDeleteVoiceoverScriptVersion(styleId: string, versionId: string) {
    const targetProductId = selectedProductIdRef.current;
    if (!targetProductId) return;
    const nextForProduct = deleteVoiceoverScriptVersionForProduct(
      targetProductId,
      styleId,
      versionId
    );
    setVoiceoverScriptsCache((prev) => {
      const next = { ...prev };
      if (Object.keys(nextForProduct).length === 0) {
        delete next[targetProductId];
      } else {
        next[targetProductId] = nextForProduct;
      }
      return next;
    });
    syncStudioPromptToServer({
      productId: targetProductId,
      productVoiceoverScripts: nextForProduct,
      replaceProductVoiceoverScripts: true,
    });
  }

  function persistUpdatedAnalysis(
    targetProduct: ProductItem,
    nextAnalysis: ProductAiAnalysis,
    replaceAnalysis = true
  ) {
    saveProductAnalysisForProduct(targetProduct.id, nextAnalysis);
    syncStudioPromptToServer({
      productId: targetProduct.id,
      analysis: nextAnalysis,
      replaceAnalysis,
    });
    const updatedProduct: ProductItem = {
      ...targetProduct,
      aiAnalysis: nextAnalysis,
    };
    syncAnalyzedProductAcrossLists(updatedProduct);
    if (selectedProductIdRef.current === updatedProduct.id) {
      setSelectedProduct(updatedProduct);
    }
  }

  function handleToggleSaveVideoIdea(idea: NonNullable<ProductAiAnalysis['currentIdea']>) {
    if (!selectedProduct || !selectedProduct.aiAnalysis) return;
    const existing = Array.isArray(selectedProduct.aiAnalysis.savedIdeas)
      ? selectedProduct.aiAnalysis.savedIdeas
      : [];
    const alreadySaved = existing.some((item) => item.id === idea.id);
    const nextSaved = alreadySaved
      ? existing.filter((item) => item.id !== idea.id)
      : [idea, ...existing].slice(0, 30);
    const nextCurrent =
      alreadySaved && selectedProduct.aiAnalysis.currentIdea?.id === idea.id
        ? nextSaved[0]
        : selectedProduct.aiAnalysis.currentIdea;
    const nextAnalysis: ProductAiAnalysis = {
      ...selectedProduct.aiAnalysis,
      savedIdeas: nextSaved,
      ...(nextCurrent ? { currentIdea: nextCurrent } : {}),
    };
    if (!nextCurrent) {
      delete nextAnalysis.currentIdea;
    }
    persistUpdatedAnalysis(selectedProduct, nextAnalysis, true);
    showToast(
      alreadySaved ? t.studio.videoIdeas.ideaRemovedToast : t.studio.videoIdeas.ideaSavedToast
    );
  }

  function handleDeleteSavedVideoIdea(ideaId: string) {
    if (!selectedProduct || !selectedProduct.aiAnalysis) return;
    const existing = Array.isArray(selectedProduct.aiAnalysis.savedIdeas)
      ? selectedProduct.aiAnalysis.savedIdeas
      : [];
    const nextSaved = existing.filter((item) => item.id !== ideaId);
    const nextCurrent =
      selectedProduct.aiAnalysis.currentIdea?.id === ideaId
        ? nextSaved[0]
        : selectedProduct.aiAnalysis.currentIdea;
    const nextAnalysis: ProductAiAnalysis = {
      ...selectedProduct.aiAnalysis,
      savedIdeas: nextSaved,
      ...(nextCurrent ? { currentIdea: nextCurrent } : {}),
    };
    if (!nextCurrent) {
      delete nextAnalysis.currentIdea;
    }
    persistUpdatedAnalysis(selectedProduct, nextAnalysis, true);
    showToast(t.studio.videoIdeas.ideaRemovedToast);
  }

  function handleDeleteVisualProductionSheetVersion(ideaId: string, sheetId: string) {
    if (!selectedProduct || !selectedProduct.aiAnalysis) return;
    const removeSheet = (item: DeepVideoIdeaBlueprint): DeepVideoIdeaBlueprint => {
      if (item.id !== ideaId) return item;
      const remaining = getVisualProductionSheetVersions(item).filter((s) => s.id !== sheetId);
      const nextItem: DeepVideoIdeaBlueprint = { ...item };
      if (remaining.length > 0) {
        nextItem.visualProductionSheet = remaining[0];
        nextItem.visualProductionSheetHistory = remaining;
      } else {
        delete nextItem.visualProductionSheet;
        delete nextItem.visualProductionSheetHistory;
      }
      return nextItem;
    };
    const nextAnalysis: ProductAiAnalysis = {
      ...selectedProduct.aiAnalysis,
      ...(selectedProduct.aiAnalysis.currentIdea
        ? { currentIdea: removeSheet(selectedProduct.aiAnalysis.currentIdea) }
        : {}),
      ...(Array.isArray(selectedProduct.aiAnalysis.savedIdeas)
        ? { savedIdeas: selectedProduct.aiAnalysis.savedIdeas.map(removeSheet) }
        : {}),
    };
    persistUpdatedAnalysis(selectedProduct, nextAnalysis, true);
  }

  function handleDeleteSavedSeoPack(packId: string) {
    if (!selectedProduct || !selectedProduct.aiAnalysis) return;
    const remaining = getSavedSeoPacks(selectedProduct.aiAnalysis).filter((p) => p.id !== packId);
    const nextAnalysis: ProductAiAnalysis = { ...selectedProduct.aiAnalysis };
    if (remaining.length > 0) {
      nextAnalysis.tiktokSeoPack = remaining[0];
      nextAnalysis.savedSeoPacks = remaining;
    } else {
      delete nextAnalysis.tiktokSeoPack;
      delete nextAnalysis.savedSeoPacks;
    }
    persistUpdatedAnalysis(selectedProduct, nextAnalysis, true);
  }

  async function handleGenerateSeoPack(options?: {
    languagePreference?: SeoLanguagePreference;
    userHint?: string;
  }) {
    if (!selectedProduct || isGeneratingSeoPack) return;
    if (!isOnline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      setSeoPackError(t.kalodata.offlineNotice);
      showToast(t.kalodata.offlineNotice, 'error');
      return;
    }
    const targetProduct = selectedProduct;
    const targetProductId = targetProduct.id;
    const languagePreference: SeoLanguagePreference = options?.languagePreference ?? 'auto';
    const cleanUserHint =
      typeof options?.userHint === 'string' ? options.userHint.trim().slice(0, 800) : '';

    setIsGeneratingSeoPack(true);
    setSeoPackError(null);
    const controller = new AbortController();
    const clientTimer = window.setTimeout(() => controller.abort(), 95000);
    try {
      const response = await fetch('/api/products/seo-pack', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product: targetProduct,
          languagePreference,
          ...(cleanUserHint ? { userHint: cleanUserHint } : {}),
        }),
        signal: controller.signal,
      });
      const data = await parseApiStreamOrJson<{ seoPack?: ProductTikTokSeoPack }>(
        response,
        uiLanguage
      );
      if (!data.seoPack) {
        throw new Error('Unable to generate TikTok SEO Pack right now.');
      }

      const emptyBilingual = { my: '', en: '' };
      const emptyList = { my: [] as string[], en: [] as string[] };
      const baseAnalysis: ProductAiAnalysis = targetProduct.aiAnalysis ?? {
        analyzedAt: data.seoPack.generatedAt,
        dataSnapshot: {
          hasSalesMetrics: Boolean(
            targetProduct.kalodataMetrics?.salesVolume7d !== undefined ||
              targetProduct.kalodataMetrics?.revenueThb7d !== undefined
          ),
          hasDetails: Boolean(targetProduct.deepInsights?.description),
          hasSpecs: Boolean(targetProduct.deepInsights?.highlights?.length),
          hasComments: Boolean(targetProduct.deepInsights?.painPoints?.length),
        },
        cleanName: {
          my: targetProduct.thaiTitle,
          en: targetProduct.thaiTitle,
        },
        productOverview: emptyBilingual,
        salesAndPricingAudit: emptyBilingual,
        profitCalculation: emptyBilingual,
        silentVideoVerdict: emptyBilingual,
        visualAngles: emptyList,
        deepDataSpecsAudit: emptyBilingual,
        deepDataBuyerAudit: emptyBilingual,
        risks: emptyList,
        missingDataNotes: emptyList,
        decision: 'strong_go',
        bottomLine: emptyBilingual,
      };

      const mergedSeoPacks = [
        data.seoPack,
        ...getSavedSeoPacks(baseAnalysis).filter((existing) => existing.id !== data.seoPack!.id),
      ].slice(0, 30);

      const nextAnalysis: ProductAiAnalysis = {
        ...baseAnalysis,
        tiktokSeoPack: data.seoPack,
        savedSeoPacks: mergedSeoPacks,
      };

      saveProductAnalysisForProduct(targetProductId, nextAnalysis);
      syncStudioPromptToServer({ productId: targetProductId, analysis: nextAnalysis });

      const updatedProduct: ProductItem = {
        ...targetProduct,
        aiAnalysis: nextAnalysis,
      };
      syncAnalyzedProductAcrossLists(updatedProduct);

      if (selectedProductIdRef.current === targetProductId) {
        setSelectedProduct(updatedProduct);
      }
    } catch (err) {
      if (selectedProductIdRef.current === targetProductId) {
        if (err instanceof Error && err.name === 'AbortError') {
          setSeoPackError('TikTok SEO Pack generation timed out. Please try again.');
        } else {
          setSeoPackError(
            err instanceof Error ? err.message : 'Unable to generate TikTok SEO Pack right now.'
          );
        }
      }
    } finally {
      window.clearTimeout(clientTimer);
      if (selectedProductIdRef.current === targetProductId) {
        setIsGeneratingSeoPack(false);
      }
    }
  }

  function loadMergedIdeaPlansForEntry(
    productId: string,
    entry?: SavedHistoryEntry
  ): Partial<Record<VideoIdeaIndex, VideoAdPlan>> {
    const cached = getIdeaPlansForProduct(productId);
    const matchingHistory = history.filter((item) => item.product.id === productId);
    const fromHistory = matchingHistory.reduce<Partial<Record<VideoIdeaIndex, VideoAdPlan>>>(
      (acc, item) => ({ ...acc, ...(item.ideaPlans ?? {}) }),
      {}
    );
    const merged: Partial<Record<VideoIdeaIndex, VideoAdPlan>> = {
      ...cached,
      ...fromHistory,
      ...(entry?.ideaPlans ?? {}),
    };
    const legacyPlan = entry?.plan ?? matchingHistory.find((item) => item.plan)?.plan;
    if (
      legacyPlan &&
      (legacyPlan.ideaIndex === 0 || legacyPlan.ideaIndex === 1 || legacyPlan.ideaIndex === 2) &&
      !merged[legacyPlan.ideaIndex]
    ) {
      merged[legacyPlan.ideaIndex] = legacyPlan;
    }
    return merged;
  }

  function handleToggleSaveProduct(product: ProductItem) {
    const hydrated = hydrateProductFromStorage(product, { nowMs: evaluationNowMs });
    const { next, saved } = toggleSavedProduct(history, hydrated);
    setHistory(next);
    showToast(saved ? t.card.savedProductToast : t.card.removedProductToast, 'neutral');
  }

  // Opens Video Studio cleanly — NEVER auto-generates Video Ideas!
  function handleSelectProduct(
    product: ProductItem,
    sourceTab: 'discover' | 'rank_board' = 'discover'
  ) {
    // Ignore stray click synthesized right after lifting two fingers from a pinch gesture
    if (sourceTab === 'discover' && Date.now() - lastPinchEndedAtRef.current < 280) return;
    const hydrated = hydrateProductFromStorage(product, { nowMs: evaluationNowMs });
    const savedIdeaPlans = loadMergedIdeaPlansForEntry(hydrated.id);

    saveTabScrollPosition(sourceTab);
    selectedProductIdRef.current = hydrated.id;
    setSelectedProduct(hydrated);
    setStudioSubpage(undefined);
    setActiveIdeaPlans(savedIdeaPlans);
    setGeneratingIdeaIndex(null);
    setPlanErrorByIdea({});
    setEnrichError(null);
    setAnalysisError(null);
    setSeoPackError(null);
    setVisualPromptsError(null);
    setIsEnrichingProduct(false);
    setIsAnalyzingProduct(false);
    setIsGeneratingSeoPack(false);
    setIsGeneratingVisualPrompts(false);
    setCameFromHistory(false);
    setStudioReturnTab(sourceTab);
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenHistoryEntry(entry: SavedHistoryEntry) {
    const hydrated = hydrateProductFromStorage(entry.product, { nowMs: evaluationNowMs });
    const savedIdeaPlans = loadMergedIdeaPlansForEntry(hydrated.id, entry);

    saveTabScrollPosition('history');
    selectedProductIdRef.current = hydrated.id;
    setSelectedProduct(hydrated);
    setStudioSubpage(undefined);
    setActiveIdeaPlans(savedIdeaPlans);
    setGeneratingIdeaIndex(null);
    setPlanErrorByIdea({});
    setEnrichError(null);
    setAnalysisError(null);
    setSeoPackError(null);
    setVisualPromptsError(null);
    setIsEnrichingProduct(false);
    setIsAnalyzingProduct(false);
    setIsGeneratingSeoPack(false);
    setIsGeneratingVisualPrompts(false);
    setCameFromHistory(true);
    setStudioReturnTab('history');
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleToggleSaveCreator(
    creator: RankBoardCreatorItem,
    targetRange?: SearchDateRange
  ) {
    const effectiveRange: SearchDateRange =
      targetRange ?? rankBoardDateRange ?? 'last7Day';
    const cachedDetail =
      creatorDetailsCache[getCreatorDetailCacheKey(creator.id, effectiveRange)] ?? null;
    const { next, saved } = toggleSavedCreator(
      savedCreators,
      creator,
      effectiveRange,
      cachedDetail
    );
    setSavedCreators(next);
    showToast(
      saved
        ? `Saved @${creator.handle} to Saved Creators.`
        : `Removed @${creator.handle} from Saved Creators.`,
      'neutral'
    );
  }

  function handleOpenSavedCreator(entry: SavedCreatorEntry) {
    if (entry.detail) {
      const cacheKey = getCreatorDetailCacheKey(entry.creator.id, entry.dateRange);
      if (!creatorDetailsCache[cacheKey]) {
        const updatedCache = saveCreatorDetailRecord(entry.detail);
        setCreatorDetailsCache(updatedCache);
      }
    }
    setCreatorDetailError(null);
    setSelectedCreatorDateRange(entry.dateRange);
    setSelectedCreator(entry.creator);
  }

  function handleOpenCreatorSearchHistoryEntry(entry: CreatorSearchHistoryEntry) {
    const restoredSnapshot: CreatorRankBoardSnapshot = {
      creators: entry.creators,
      summary: buildCreatorRankBoardSummary(entry.creators),
      dateRange: entry.dateRange,
      query: entry.query,
      syncedAt: entry.searchedAt,
      creditsUsed: entry.creditsUsed,
      fromCache: true,
      affiliateOnly: false,
    };
    saveTabScrollPosition('search_history');
    rankBoardDateRangeRef.current = entry.dateRange;
    setRankBoardDateRange(entry.dateRange);
    setRankBoardEntityMode('creators');
    setCreatorLiveSearchSnapshot(restoredSnapshot);
    setActiveTab('rank_board');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleExportBackup() {
    exportHistoryBackup(history, savedCreators);
    showToast(t.history.backupSuccess, 'neutral');
  }

  async function handleImportBackup(file: File) {
    try {
      const text = await file.text();
      const parsed = parseBackupFile(text);
      if (!parsed) {
        showToast(t.history.restoreError, 'error');
        return;
      }
      const importedIds = new Set(parsed.entries.map((entry) => entry.product.id));
      const { merged, addedCount } = mergeRestoredHistory(history, parsed.entries);
      setHistory(merged);

      let addedCreatorsCount = 0;
      if (parsed.savedCreators && parsed.savedCreators.length > 0) {
        const { merged: mergedCreators, addedCount: addedCreators } =
          mergeRestoredSavedCreators(savedCreators, parsed.savedCreators);
        setSavedCreators(mergedCreators);
        addedCreatorsCount = addedCreators;
      }

      let cachesRestored = false;
      if (parsed.deepInsightsCache) {
        const filteredDeep: typeof parsed.deepInsightsCache = {};
        for (const [id, rec] of Object.entries(parsed.deepInsightsCache)) {
          if (importedIds.has(id)) filteredDeep[id] = rec;
        }
        if (Object.keys(filteredDeep).length > 0) {
          persistDeepInsightsCache({
            ...loadDeepInsightsCache(),
            ...filteredDeep,
          });
          cachesRestored = true;
        }
      }
      if (parsed.productAnalysisCache) {
        const filteredAnalysis: typeof parsed.productAnalysisCache = {};
        for (const [id, rec] of Object.entries(parsed.productAnalysisCache)) {
          if (importedIds.has(id)) filteredAnalysis[id] = rec;
        }
        if (Object.keys(filteredAnalysis).length > 0) {
          persistProductAnalysisCache(
            mergeProductAnalysisRecords(loadProductAnalysisCache(), filteredAnalysis)
          );
          cachesRestored = true;
        }
      }
      if (parsed.ideaPlansCache) {
        const currentIdeaCache = loadIdeaPlansCache();
        const mergedIdeaCache = { ...currentIdeaCache };
        let hasIdeaUpdates = false;
        for (const [productId, plans] of Object.entries(parsed.ideaPlansCache)) {
          if (!importedIds.has(productId)) continue;
          mergedIdeaCache[productId] = {
            ...(currentIdeaCache[productId] ?? {}),
            ...plans,
          };
          hasIdeaUpdates = true;
        }
        if (hasIdeaUpdates) {
          persistIdeaPlansCache(mergedIdeaCache);
          if (selectedProductIdRef.current && importedIds.has(selectedProductIdRef.current)) {
            setActiveIdeaPlans((prev) => ({
              ...prev,
              ...(mergedIdeaCache[selectedProductIdRef.current!] ?? {}),
            }));
          }
          cachesRestored = true;
        }
      }
      if (parsed.stylePromptsCache) {
        const filteredStyles: Record<string, ProductStylePromptsMap> = {};
        for (const [productId, styleMap] of Object.entries(parsed.stylePromptsCache)) {
          if (!importedIds.has(productId)) continue;
          filteredStyles[productId] = styleMap;
        }
        if (Object.keys(filteredStyles).length > 0) {
          const mergedStyles = mergeStylePromptsCaches(
            loadStylePromptsCache(),
            filteredStyles
          );
          persistStylePromptsCache(mergedStyles);
          setStylePromptsCache(mergedStyles);
          cachesRestored = true;
        }
      }
      if (parsed.voiceoverScriptsCache) {
        const filteredVoiceovers: Record<string, ProductVoiceoverScriptsMap> = {};
        for (const [productId, voiceMap] of Object.entries(parsed.voiceoverScriptsCache)) {
          if (!importedIds.has(productId)) continue;
          filteredVoiceovers[productId] = voiceMap;
        }
        if (Object.keys(filteredVoiceovers).length > 0) {
          const mergedVoiceovers = mergeVoiceoverScriptsCaches(
            loadVoiceoverScriptsCache(),
            filteredVoiceovers
          );
          persistVoiceoverScriptsCache(mergedVoiceovers);
          setVoiceoverScriptsCache(mergedVoiceovers);
          cachesRestored = true;
        }
      }
      if (parsed.onScreenTextsCache) {
        const filteredOnScreenTexts: typeof parsed.onScreenTextsCache = {};
        for (const [productId, textMap] of Object.entries(parsed.onScreenTextsCache)) {
          if (!importedIds.has(productId)) continue;
          filteredOnScreenTexts[productId] = textMap;
        }
        if (Object.keys(filteredOnScreenTexts).length > 0) {
          const mergedOnScreenTexts = mergeOnScreenTextsCaches(
            loadOnScreenTextsCache(),
            filteredOnScreenTexts
          );
          persistOnScreenTextsCache(mergedOnScreenTexts);
          cachesRestored = true;
        }
      }
      if (cachesRestored) {
        void fetch('/api/studio-prompts/sync', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            productAnalysisCache: loadProductAnalysisCache(),
            ideaPlansCache: loadIdeaPlansCache(),
            stylePromptsCache: loadStylePromptsCache(),
            voiceoverScriptsCache: loadVoiceoverScriptsCache(),
          }),
          keepalive: true,
        }).catch(() => {});
      }
      if (parsed.productSnapshots) {
        const filteredSnapshots: typeof parsed.productSnapshots = {};
        for (const [id, snaps] of Object.entries(parsed.productSnapshots)) {
          if (importedIds.has(id)) filteredSnapshots[id] = snaps;
        }
        if (Object.keys(filteredSnapshots).length > 0) {
          const { merged: mergedSnapshots } = mergeRestoredProductSnapshots(
            productSnapshots,
            filteredSnapshots
          );
          setProductSnapshots(mergedSnapshots);
          cachesRestored = true;
        }
      }
      if (cachesRestored) {
        const nowMs = Date.now();
        setEvaluationNowMs(nowMs);
        setSelectedProduct((prev) =>
          prev && importedIds.has(prev.id) ? hydrateProductFromStorage(prev, { nowMs }) : prev
        );
      }
      showToast(
        addedCreatorsCount > 0
          ? `${t.history.restoreSuccessCount(addedCount, merged.length)} (+${addedCreatorsCount} creators)`
          : t.history.restoreSuccessCount(addedCount, merged.length),
        'neutral'
      );
    } catch {
      showToast(t.history.restoreError, 'error');
    }
  }

  const hasLiveSyncedCategories = categories.some((c) => c.source === 'kalodata_live');
  const isSingleLinkValid =
    linkInfo.isLinkOrId && (Boolean(linkInfo.productId) || linkInfo.isShortLink);
  const isLinkBroken = linkInfo.isLinkOrId && !linkInfo.productId && !linkInfo.isShortLink;
  const preferredDiscoverEntry = useMemo(
    () => resolveDiscoverRecentEntry(recentSearches, discoverRecentId),
    [recentSearches, discoverRecentId]
  );
  const activeRecentEntry = useMemo(
    () => recentSearches.find((entry) => entry.id === activeRecentId) ?? null,
    [recentSearches, activeRecentId]
  );
  const isViewingOlderHistory = Boolean(
    activeRecentEntry &&
      preferredDiscoverEntry &&
      activeRecentEntry.id !== preferredDiscoverEntry.id
  );

  // Dual-purpose Category Chips:
  // 1) Selecting categories immediately filters currently displayed results (0 cr),
  //    UNLESS selected categories already match the exact live category search that produced these results.
  // 2) Clicking the primary Search button uses the exact same selectedCateIds for a fresh live Kalodata search (~0.2 cr).
  const isSameAsActiveSearchScope = useMemo(() => {
    if (selectedCateIds.length === 0 || !activeRecentEntry || activeRecentEntry.cateIds.length === 0) {
      return false;
    }
    if (selectedCateIds.length !== activeRecentEntry.cateIds.length) {
      return false;
    }
    const activeSet = new Set(activeRecentEntry.cateIds);
    return selectedCateIds.every((id) => activeSet.has(id));
  }, [selectedCateIds, activeRecentEntry]);

  const isCategoryFilterActive = Boolean(
    products.length > 0 &&
      lastSearchMode !== 'single_link' &&
      !linkInfo.isLinkOrId &&
      selectedCateIds.length > 0 &&
      !isSameAsActiveSearchScope
  );

  const filteredProducts = useMemo(() => {
    if (!isCategoryFilterActive) return products;
    return products.filter((product) =>
      doesProductMatchSelectedCategories(product, selectedCateIds, categories)
    );
  }, [products, isCategoryFilterActive, selectedCateIds, categories]);

  const intelligenceView = useMemo(
    () =>
      buildProductIntelligenceView(filteredProducts, 'overall', {
        nowMs: evaluationNowMs,
        historicalSnapshotsByProductId,
        observationSnapshotsByProductId: productSnapshots,
      }),
    [
      filteredProducts,
      evaluationNowMs,
      historicalSnapshotsByProductId,
      productSnapshots,
    ]
  );

  const discoveryFilterResult = useMemo(
    () => applyDiscoveryFiltersAndSort(intelligenceView.rankedEntries, discoveryFilter),
    [intelligenceView.rankedEntries, discoveryFilter]
  );

  const displayedRankedEntries = discoveryFilterResult.entries;

  const isRestoredDataStale = useMemo(() => {
    if (!restoredFromBrowser || !activeRecentEntry) return false;
    const searchedMs = Date.parse(activeRecentEntry.searchedAt);
    const isSearchOlderThan24h =
      Number.isFinite(searchedMs) && evaluationNowMs - searchedMs > 24 * 3_600_000;
    const hasStaleRiskTag = intelligenceView.rankedEntries.some((entry) =>
      entry.riskTags.includes('STALE_DATA')
    );
    return isSearchOlderThan24h || hasStaleRiskTag;
  }, [restoredFromBrowser, activeRecentEntry, evaluationNowMs, intelligenceView.rankedEntries]);

  const categoryMatchCounts = useMemo(() => {
    const counts = new Map<string, number>();
    if (products.length === 0 || lastSearchMode === 'single_link') {
      return counts;
    }
    counts.set('', products.length);
    const activeScopeSet =
      activeRecentEntry && activeRecentEntry.cateIds.length === 1
        ? new Set(activeRecentEntry.cateIds)
        : null;

    for (const cat of categories) {
      if (!cat.id) continue;
      if (activeScopeSet?.has(cat.id)) {
        counts.set(cat.id, products.length);
        continue;
      }
      let matchCount = 0;
      for (const product of products) {
        if (doesProductMatchCategory(product, cat)) {
          matchCount += 1;
        }
      }
      counts.set(cat.id, matchCount);
    }
    return counts;
  }, [products, lastSearchMode, categories, activeRecentEntry]);

  // Discover page Category Chips: show ONLY categories that actually have data in the loaded results
  const populatedDiscoverCategories = useMemo(() => {
    if (products.length === 0 || lastSearchMode === 'single_link') {
      return [];
    }
    const matchingNonAll = categories.filter(
      (cat) =>
        Boolean(cat.id) &&
        ((categoryMatchCounts.get(cat.id) ?? 0) > 0 || selectedCateIds.includes(cat.id))
    );
    if (matchingNonAll.length === 0) {
      return [];
    }
    const allCat = categories.find((cat) => !cat.id);
    return allCat ? [allCat, ...matchingNonAll] : matchingNonAll;
  }, [categories, categoryMatchCounts, products.length, lastSearchMode, selectedCateIds]);

  // Gallery zoom sequence ordered from smallest card (most cols = micro grid) to largest card (fewest cols)
  // Mobile: 3 / 1, Tablet: 4 / 2, Desktop: 5 / 3
  const zoomColsSequence: ResultGridCols[] = useMemo(
    () =>
      viewportTier === 'mobile'
        ? [3, 1]
        : viewportTier === 'tablet'
          ? [4, 2]
          : [5, 3],
    [viewportTier]
  );

  const defaultGridCols: ResultGridCols =
    viewportTier === 'mobile' ? 1 : viewportTier === 'tablet' ? 2 : 3;

  const effectiveGridCols: ResultGridCols = (() => {
    if (storedGridCols !== null && zoomColsSequence.includes(storedGridCols)) {
      return storedGridCols;
    }
    return defaultGridCols;
  })();

  const zoomIndex = Math.max(0, zoomColsSequence.indexOf(effectiveGridCols));

  const cardDensity: CardDensity = (() => {
    if (zoomIndex === 0) return 'micro';
    if (viewportTier === 'mobile' && effectiveGridCols === 1) return 'spacious';
    return 'standard';
  })();

  const activeGridLayoutClass = (() => {
    if (effectiveGridCols === 1) return 'grid grid-cols-1 gap-4';
    if (effectiveGridCols === 2) return 'grid grid-cols-2 gap-4';
    if (effectiveGridCols === 3) {
      return cardDensity === 'micro' ? 'grid grid-cols-3 gap-2' : 'grid grid-cols-3 gap-5';
    }
    if (effectiveGridCols === 4) return 'grid grid-cols-4 gap-2.5';
    return 'grid grid-cols-5 gap-2.5';
  })();

  // Keep latest zoom state in refs so Android Gallery two-finger pinch never tears down mid-gesture
  const zoomGestureStateRef = useRef({
    zoomIndex,
    sequence: zoomColsSequence,
    microLabel: t.discover.microViewTag,
  });
  zoomGestureStateRef.current = {
    zoomIndex,
    sequence: zoomColsSequence,
    microLabel: t.discover.microViewTag,
  };

  const canPinchResults =
    activeTab === 'discover' &&
    !isSearching &&
    !isSearchDrawerOpen &&
    !scoreDialogProduct &&
    !creditConfirmRequest &&
    displayedRankedEntries.length > 1;

  const dismissPinchHint = () => {
    setShowPinchHint(false);
    savePinchHintSeen();
  };

  const captureResultsScrollAnchor = () => {
    const containerEl = resultsGridRef.current;
    if (!containerEl || window.scrollY <= 120) {
      pendingScrollAnchorRef.current = null;
      return;
    }
    const minVisibleTop = compactActiveRef.current ? 64 : headerHeight;
    const cards = containerEl.querySelectorAll<HTMLElement>('[data-product-id]');
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      if (rect.bottom > minVisibleTop && rect.top < window.innerHeight) {
        const productId = card.dataset.productId;
        if (productId) {
          pendingScrollAnchorRef.current = { productId, prevTop: rect.top };
        }
        return;
      }
    }
  };

  const scrollAnchorActionRef = useRef(captureResultsScrollAnchor);
  scrollAnchorActionRef.current = captureResultsScrollAnchor;
  const dismissPinchHintRef = useRef(dismissPinchHint);
  dismissPinchHintRef.current = dismissPinchHint;

  // Compensate scroll offset synchronously when grid density changes so visible product stays anchored
  useLayoutEffect(() => {
    const anchor = pendingScrollAnchorRef.current;
    if (!anchor) return;
    pendingScrollAnchorRef.current = null;
    const containerEl = resultsGridRef.current;
    if (!containerEl) return;
    const cards = containerEl.querySelectorAll<HTMLElement>('[data-product-id]');
    for (const card of cards) {
      if (card.dataset.productId === anchor.productId) {
        const nextTop = card.getBoundingClientRect().top;
        const delta = nextTop - anchor.prevTop;
        if (Math.abs(delta) > 1) {
          window.scrollBy({ top: delta, behavior: 'instant' as ScrollBehavior });
        }
        break;
      }
    }
  }, [effectiveGridCols]);

  // Show one-time pinch gesture hint on mobile/tablet and persist dismissal in localStorage
  useEffect(() => {
    if (!showPinchHint || !canPinchResults || viewportTier === 'desktop') return;
    const timer = window.setTimeout(() => {
      dismissPinchHintRef.current();
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [showPinchHint, canPinchResults, viewportTier]);

  // Android Gallery-style two-finger pinch-to-zoom + iOS Safari gesture + desktop trackpad pinch (Ctrl+Wheel)
  // Attached at window level with touch-action: pan-y lock so Android Chrome / tablets never hijack
  // two-finger pinches into native browser page zoom or drop listeners across conditional mounts.
  useEffect(() => {
    if (!canPinchResults) return;

    const rootEl = document.documentElement;
    const bodyEl = document.body;
    rootEl.classList.add('pinch-zoom-surface');
    bodyEl.classList.add('pinch-zoom-surface');

    let pinchActive = false;
    let anchorDistance = 0;
    let lastStepAt = 0;
    let wheelAccum = 0;
    let safariAnchorScale = 1;

    const getTouchDistance = (touches: TouchList) => {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.hypot(dx, dy);
    };

    const isTargetInsideHeaderOrOverlay = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest('header, [role="dialog"], input, textarea'));
    };

    const isPinchOverResultsArea = (e: TouchEvent): boolean => {
      const containerEl = resultsGridRef.current;
      if (!containerEl) return false;
      if (isTargetInsideHeaderOrOverlay(e.target)) return false;
      if (containerEl.contains(e.target as Node)) return true;

      // Also capture pinches where fingers rest in tablet/desktop side gutters next to the grid
      const rect = containerEl.getBoundingClientRect();
      if (rect.height <= 0) return false;
      const t0 = e.touches[0];
      const t1 = e.touches[1];
      if (!t0 || !t1) return false;
      const midY = (t0.clientY + t1.clientY) / 2;
      return midY >= Math.max(0, rect.top - 120) && midY <= rect.bottom + 120;
    };

    const triggerHapticAndHud = (label: string) => {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate(10);
        } catch {
          // ignore unsupported vibrate
        }
      }
      setZoomHudText(label);
      if (zoomHudTimerRef.current !== null) {
        window.clearTimeout(zoomHudTimerRef.current);
      }
      zoomHudTimerRef.current = window.setTimeout(() => {
        setZoomHudText(null);
        zoomHudTimerRef.current = null;
      }, 900);
    };

    const pulseContainerFeedback = (direction: 1 | -1) => {
      const containerEl = resultsGridRef.current;
      if (!containerEl) return;
      containerEl.style.transition = 'none';
      containerEl.style.transform = direction === 1 ? 'scale(0.965)' : 'scale(1.035)';
      requestAnimationFrame(() => {
        if (!resultsGridRef.current) return;
        resultsGridRef.current.style.transition =
          'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)';
        resultsGridRef.current.style.transform = 'scale(1)';
      });
    };

    const stepZoomFromGesture = (direction: 1 | -1) => {
      const now = Date.now();
      if (now - lastStepAt < 130) return false;

      const state = zoomGestureStateRef.current;
      const nextIdx = Math.max(
        0,
        Math.min(state.sequence.length - 1, state.zoomIndex + direction)
      );
      if (nextIdx === state.zoomIndex) return false;
      lastStepAt = now;
      scrollAnchorActionRef.current();
      dismissPinchHintRef.current();
      const nextCols = state.sequence[nextIdx];
      state.zoomIndex = nextIdx;
      setStoredGridCols(nextCols);
      saveResultGridCols(nextCols);
      const label = nextIdx === 0 ? `${nextCols}× · ${state.microLabel}` : `${nextCols}×`;
      triggerHapticAndHud(label);
      pulseContainerFeedback(direction);
      return true;
    };

    const resetContainerTransform = () => {
      const containerEl = resultsGridRef.current;
      if (!containerEl) return;
      containerEl.style.transition = 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)';
      containerEl.style.transform = '';
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2 && isPinchOverResultsArea(e)) {
        pinchActive = true;
        anchorDistance = Math.max(getTouchDistance(e.touches), 20);
        if (e.cancelable) e.preventDefault();
        const containerEl = resultsGridRef.current;
        if (containerEl) {
          containerEl.style.transition = 'none';
        }
      } else if (e.touches.length !== 2 && pinchActive) {
        pinchActive = false;
        lastPinchEndedAtRef.current = Date.now();
        resetContainerTransform();
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 2) return;

      // Auto-initialize pinch if the 2nd finger landed mid-scroll or after touchstart
      if (!pinchActive) {
        if (!isPinchOverResultsArea(e)) return;
        pinchActive = true;
        anchorDistance = Math.max(getTouchDistance(e.touches), 20);
      }

      if (e.cancelable) e.preventDefault();

      const dist = getTouchDistance(e.touches);
      const delta = dist - anchorDistance;
      const ratio = dist / Math.max(anchorDistance, 20);

      // Subtle tactile elastic scale feedback during pinch
      const containerEl = resultsGridRef.current;
      if (containerEl) {
        const previewScale = Math.max(0.94, Math.min(1.06, 1 + (ratio - 1) * 0.18));
        containerEl.style.transition = 'none';
        containerEl.style.transform = `scale(${previewScale.toFixed(3)})`;
      }

      if (ratio >= 1.14 || delta >= 34) {
        if (stepZoomFromGesture(1)) {
          anchorDistance = Math.max(dist, 20);
        }
      } else if (ratio <= 0.88 || delta <= -34) {
        if (stepZoomFromGesture(-1)) {
          anchorDistance = Math.max(dist, 20);
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (pinchActive && e.touches.length < 2) {
        pinchActive = false;
        lastPinchEndedAtRef.current = Date.now();
        resetContainerTransform();
      }
    };

    // Safari / iPadOS gesture events fallback
    const onGestureStart = (e: Event) => {
      if (isTargetInsideHeaderOrOverlay(e.target)) return;
      e.preventDefault();
      const ge = e as Event & { scale?: number };
      safariAnchorScale = typeof ge.scale === 'number' && ge.scale > 0 ? ge.scale : 1;
    };

    const onGestureChange = (e: Event) => {
      if (isTargetInsideHeaderOrOverlay(e.target)) return;
      e.preventDefault();
      const ge = e as Event & { scale?: number };
      const scale = typeof ge.scale === 'number' && ge.scale > 0 ? ge.scale : 1;
      const rel = scale / safariAnchorScale;
      if (rel >= 1.14) {
        if (stepZoomFromGesture(1)) {
          safariAnchorScale = scale;
        }
      } else if (rel <= 0.88) {
        if (stepZoomFromGesture(-1)) {
          safariAnchorScale = scale;
        }
      }
    };

    const onGestureEnd = () => {
      safariAnchorScale = 1;
      lastPinchEndedAtRef.current = Date.now();
      resetContainerTransform();
    };

    // Desktop trackpad pinch (Ctrl/Cmd + Wheel)
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      if (isTargetInsideHeaderOrOverlay(e.target)) return;
      e.preventDefault();
      wheelAccum += e.deltaY;
      if (wheelAccum <= -30) {
        stepZoomFromGesture(1);
        wheelAccum = 0;
      } else if (wheelAccum >= 30) {
        stepZoomFromGesture(-1);
        wheelAccum = 0;
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: false });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('gesturestart', onGestureStart, { passive: false });
    window.addEventListener('gesturechange', onGestureChange, { passive: false });
    window.addEventListener('gestureend', onGestureEnd, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      rootEl.classList.remove('pinch-zoom-surface');
      bodyEl.classList.remove('pinch-zoom-surface');
      resetContainerTransform();
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('gesturestart', onGestureStart);
      window.removeEventListener('gesturechange', onGestureChange);
      window.removeEventListener('gestureend', onGestureEnd);
      window.removeEventListener('wheel', onWheel);
    };
  }, [canPinchResults]);

  // Credit-safe custom Pull-to-Refresh listener for mobile/tablet when overscroll-behavior-y: contain disables native PTR.
  // Never auto-spends Kalodata credits on pull release: opens a confirmation BottomSheet instead.
  useEffect(() => {
    const canTrackPtr =
      viewportTier !== 'desktop' &&
      (activeTab === 'discover' || activeTab === 'rank_board') &&
      !isSearchDrawerOpen &&
      !isKalodataPanelOpen &&
      !scoreDialogProduct &&
      !creditConfirmRequest &&
      !isSearching &&
      !isSyncingRankBoard;

    if (!canTrackPtr) {
      setPtrPullDistance(0);
      return;
    }

    let tracking = false;
    let startX = 0;
    let startY = 0;
    let lastPull = 0;

    const isExcludedTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          'header, [role="dialog"], input, textarea, select, [data-sheet-scroll], .overflow-x-auto, .touch-none'
        )
      );
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1 || window.scrollY > 1 || isExcludedTarget(e.target)) {
        tracking = false;
        return;
      }
      tracking = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      lastPull = 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!tracking) return;
      if (e.touches.length !== 1 || window.scrollY > 1) {
        tracking = false;
        lastPull = 0;
        setPtrPullDistance(0);
        return;
      }
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      if (dy <= 0) {
        if (lastPull > 0) {
          lastPull = 0;
          setPtrPullDistance(0);
        }
        return;
      }
      if (dy < 16 && Math.abs(dx) > Math.abs(dy)) {
        tracking = false;
        lastPull = 0;
        setPtrPullDistance(0);
        return;
      }
      if (dy > 8) {
        const damped = Math.min(96, Math.round(dy * 0.48));
        lastPull = damped;
        setPtrPullDistance(damped);
      }
    };

    const onTouchEnd = () => {
      if (!tracking) return;
      tracking = false;
      const committedPull = lastPull;
      lastPull = 0;
      setPtrPullDistance(0);
      if (committedPull >= 64) {
        if (activeTab === 'rank_board') {
          if (rankBoardEntityMode === 'creators') {
            requestSyncCreatorRankBoard(rankBoardDateRange);
          } else {
            requestSyncRankBoard(rankBoardDateRange);
          }
        } else {
          requestRefreshLiveDiscover();
        }
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [
    viewportTier,
    activeTab,
    rankBoardEntityMode,
    rankBoardDateRange,
    isSearchDrawerOpen,
    isKalodataPanelOpen,
    scoreDialogProduct,
    creditConfirmRequest,
    isSearching,
    isSyncingRankBoard,
    isSyncingCreatorRank,
  ]);

  useEffect(() => {
    return () => {
      if (zoomHudTimerRef.current !== null) {
        window.clearTimeout(zoomHudTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1117] text-[#0F172A] dark:text-[#F1F5F9] transition-colors duration-200">
      <TopBar
        activeTab={activeTab}
        onNavigate={(tab) => {
          if (tab === activeTab) {
            headerHiddenRef.current = false;
            bottomNavHiddenRef.current = false;
            setIsHeaderHidden(false);
            setIsBottomNavHidden(false);
            tabScrollPositionsRef.current[tab] = 0;
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }

          saveTabScrollPosition(activeTab);

          if (tab === 'discover' && preferredDiscoverEntry && !isSearching) {
            // Home defaults to the user's chosen (or latest) recent search
            if (activeRecentId !== preferredDiscoverEntry.id) {
              loadRecentEntryIntoHome(preferredDiscoverEntry);
              tabScrollPositionsRef.current.discover = 0;
            }
          }

          pendingTabScrollRestoreRef.current = tab;
          setActiveTab(tab);
          headerHiddenRef.current = false;
          bottomNavHiddenRef.current = false;
          setIsHeaderHidden(false);
          setIsBottomNavHidden(false);
        }}
        onOpenNewSearch={() => setIsSearchDrawerOpen(true)}
        isSearching={isSearching}
        language={uiLanguage}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        searchHistoryCount={recentSearches.length + creatorSearchHistory.length}
        savedCount={history.length + savedCreators.length}
        kalodataStatus={kalodataStatus}
        kalodataLimits={kalodataLimits}
        isKalodataPanelOpen={isKalodataPanelOpen}
        onToggleKalodataPanel={() => {
          setIsKalodataPanelOpen((prev) => {
            const next = !prev;
            if (next && window.scrollY > 120) {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            return next;
          });
        }}
        headerRef={headerRef}
        isHidden={isHeaderHidden}
        isBottomNavHidden={isBottomNavHidden}
        onRevealHeader={() => {
          headerHiddenRef.current = false;
          bottomNavHiddenRef.current = false;
          setIsHeaderHidden(false);
          setIsBottomNavHidden(false);
        }}
        studioReturnTab={studioReturnTab}
        t={t}
      />

      {/* Scroll-Driven Compact Category Filters & Bottom Search Drawer Trigger */}
      {activeTab === 'discover' && (
        <CompactFilterBar
          isVisible={showCompactBar && !isKalodataPanelOpen && !isSearchDrawerOpen}
          isHeaderHidden={isHeaderHidden}
          headerHeight={headerHeight}
          headerSafeTop={headerSafeTop}
          categories={populatedDiscoverCategories}
          selectedCateIds={selectedCateIds}
          categoryMatchCounts={categoryMatchCounts}
          language={uiLanguage}
          query={query}
          searchPageSize={searchPageSize}
          isSearching={isSearching}
          isSingleLinkValid={isSingleLinkValid}
          isLinkOrId={linkInfo.isLinkOrId}
          leanSearchCost={LEAN_SEARCH_COST}
          isOffline={!isOnline}
          t={t}
          onToggleCategory={handleToggleCategory}
          onOpenSearchDrawer={() => setIsSearchDrawerOpen(true)}
        />
      )}

      {!isOnline && (
        <div
          role="status"
          className="border-b border-amber-200/80 dark:border-amber-900/60 bg-amber-50/90 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 px-4 py-2 text-xs font-medium flex items-center justify-center gap-2"
        >
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>{t.kalodata.offlineNotice}</span>
        </div>
      )}

      {/* Collapsible Kalodata Connection, Live Credit Balance & Credit Limit Drawer */}
      <AnimatePresence>
        {isKalodataPanelOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0E151D]"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
              <KalodataBar
                status={kalodataStatus}
                limits={kalodataLimits}
                isConnecting={isConnectingKalodata}
                isRefreshingBalance={isRefreshingBalance}
                connectError={kalodataConnectError}
                t={t}
                onConnect={handleConnectKalodata}
                onDisconnect={handleDisconnectKalodata}
                onRefreshBalance={handleRefreshBalance}
                onSaveLimits={handleSaveLimits}
                onClose={() => setIsKalodataPanelOpen(false)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Credit-Safe Pull-to-Refresh Visual Indicator (Mobile/Tablet) */}
      <AnimatePresence>
        {ptrPullDistance > 12 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.14 }}
            role="status"
            aria-live="polite"
            className="lg:hidden fixed top-[calc(4rem+env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-30 pointer-events-none px-3.5 py-2 rounded-full bg-slate-900/95 dark:bg-slate-100/95 text-white dark:text-slate-950 shadow-lg border border-slate-700/60 dark:border-slate-300/60 backdrop-blur-md text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <ArrowDown
              className={`w-3.5 h-3.5 text-teal-400 dark:text-teal-600 transition-transform duration-150 ${
                ptrPullDistance >= 64 ? 'rotate-180' : ''
              }`}
            />
            <span>
              {ptrPullDistance >= 64 ? t.discover.pullToRefreshRelease : t.discover.pullToRefreshHint}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Viewport */}
      <main className="flex-1 pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-24 mobile-landscape-main">
        <AnimatePresence mode="wait">
          {activeTab === 'discover' && (
            <motion.div
              key="discover"
              ref={(el) => {
                if (el) restoreScrollForTab('discover');
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className={PAGE_SHELL_CLASS}
            >
              {/* Inline Connect Prompt ONLY when disconnected & drawer closed */}
              {!kalodataStatus.connected && !isKalodataPanelOpen && (
                <div className="mb-3">
                  <KalodataBar
                    status={kalodataStatus}
                    limits={kalodataLimits}
                    isConnecting={isConnectingKalodata}
                    isRefreshingBalance={isRefreshingBalance}
                    connectError={kalodataConnectError}
                    t={t}
                    onConnect={handleConnectKalodata}
                    onDisconnect={handleDisconnectKalodata}
                    onRefreshBalance={handleRefreshBalance}
                    onSaveLimits={handleSaveLimits}
                  />
                </div>
              )}

              {/* Scroll Anchor for CompactFilterBar */}
              <section ref={searchSectionRef} aria-hidden="true" className="h-0" />

              {/* Results / Loading / Error Area */}
              <section>
                {isSearching ? (
                  <div>
                    <div
                      className={
                        isSingleLinkValid
                          ? 'grid grid-cols-1 max-w-md mx-auto gap-6'
                          : activeGridLayoutClass
                      }
                    >
                      {(isSingleLinkValid ? [1] : [1, 2, 3, 4, 5, 6]).map((slot) => (
                        <div
                          key={slot}
                          className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/80 dark:border-slate-800 overflow-hidden"
                        >
                          <div
                            className={`${
                              cardDensity === 'micro' ? 'aspect-square' : 'aspect-[4/3]'
                            } bg-slate-200/70 dark:bg-slate-800/70 animate-pulse`}
                          />
                          <div className={cardDensity === 'micro' ? 'p-2.5 space-y-2' : 'p-5 space-y-3'}>
                            <div className="h-3 w-24 rounded bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
                            <div className="h-4 w-4/5 rounded bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
                            <div className="h-3 w-2/3 rounded bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
                            {cardDensity !== 'micro' && (
                              <>
                                <div className="h-10 w-full rounded bg-slate-200/60 dark:bg-slate-800/60 animate-pulse" />
                                <div className="h-9 w-full rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse mt-3" />
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : searchError ? (
                  <div className="max-w-lg mx-auto p-6 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 text-center">
                    <p className="text-sm text-red-700 dark:text-red-300 leading-relaxed">
                      {searchError}
                    </p>
                    {kalodataStatus.connected && !isLinkBroken && (
                      <button
                        type="button"
                        onClick={requestRefreshLiveDiscover}
                        className="mt-4 h-10 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                      >
                        {t.discover.retry}
                      </button>
                    )}
                  </div>
                ) : hasSearched ? (
                  products.length > 0 ? (
                    <div>
                      {/* Secondary Contextual Controls — rendered ONLY when active (zero empty spacer bar) */}
                      {(isCategoryFilterActive ||
                        (restoredFromBrowser && isRestoredDataStale && kalodataStatus.connected) ||
                        (restoredFromBrowser && isViewingOlderHistory && preferredDiscoverEntry)) && (
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          {isCategoryFilterActive && (
                            <span className="text-xs font-mono-num font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                              {`${filteredProducts.length} / ${products.length}`}
                            </span>
                          )}

                          {isCategoryFilterActive && (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedCateIds([]);
                              }}
                              className="h-7 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                            >
                              {t.search.clearCategories}
                            </button>
                          )}

                          {restoredFromBrowser && isRestoredDataStale && kalodataStatus.connected && (
                            <button
                              type="button"
                              disabled={isSearching}
                              onClick={requestRefreshLiveDiscover}
                              className="h-7 px-2.5 rounded-lg border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 text-xs font-semibold text-amber-800 dark:text-amber-300 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                            >
                              <RefreshCw className="w-3 h-3 shrink-0" />
                              <span>{t.discover.refreshLiveBtn}</span>
                            </button>
                          )}

                          {restoredFromBrowser && isViewingOlderHistory && preferredDiscoverEntry && (
                            <button
                              type="button"
                              onClick={() => loadRecentEntryIntoHome(preferredDiscoverEntry)}
                              className="h-7 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                            >
                              {t.recent.backToLatestBtn}
                            </button>
                          )}
                        </div>
                      )}

                      {filteredProducts.length > 0 ? (
                        <div>
                          {intelligenceView.rankedEntries.length > 0 && (
                            <DiscoveryFilterBar
                              state={discoveryFilter}
                              counts={discoveryFilterResult.counts}
                              dateRange={
                                products[0]?.kalodataMetrics?.dateRange === 'last30Day' ||
                                products[0]?.validatedMetrics?.dateRange === 'last30Day'
                                  ? 'last30Day'
                                  : 'last7Day'
                              }
                              t={t}
                              onChange={(next) => {
                                setDiscoveryFilter(next);
                              }}
                              rightSlot={
                                <span className="text-xs font-mono-num tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                  {`${
                                    isCategoryFilterActive
                                      ? `${filteredProducts.length} / ${products.length}`
                                      : `${products.length}`
                                  } · ${
                                    products[0]?.kalodataMetrics?.dateRange === 'last30Day' ||
                                    products[0]?.validatedMetrics?.dateRange === 'last30Day'
                                      ? '30D'
                                      : '7D'
                                  }`}
                                </span>
                              }
                            />
                          )}

                          {/* Data-Only Category Chips Positioned Directly Above Result Products (0 cr local filter) */}
                          {populatedDiscoverCategories.length > 0 && (
                            <div
                              ref={categoryChipsAnchorRef}
                              className="mb-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x overscroll-x-contain flex-nowrap sm:flex-wrap pl-0.5 pr-4 sm:pr-0"
                            >
                              {populatedDiscoverCategories.map((cat) => {
                                const isAll = !cat.id;
                                const isSelected = isAll
                                  ? selectedCateIds.length === 0
                                  : selectedCateIds.includes(cat.id);
                                const matchCount = categoryMatchCounts.get(cat.id) ?? 0;

                                return (
                                  <button
                                    key={cat.id || 'all'}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => handleToggleCategory(cat.id)}
                                    className={`h-8 px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-all active:scale-[0.97] duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                                      isSelected
                                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 font-semibold'
                                        : 'bg-white dark:bg-[#131B24] text-slate-700 dark:text-slate-300 border border-slate-200/85 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                                    }`}
                                  >
                                    {!isAll && isSelected && <Check className="w-3 h-3 shrink-0" />}
                                    <span>{cat.label.en}</span>
                                    {matchCount > 0 && (
                                      <span
                                        className={`font-mono-num tabular-nums text-[11px] ${
                                          isSelected
                                            ? 'text-white/75 dark:text-slate-950/70'
                                            : 'text-slate-500 dark:text-slate-400'
                                        }`}
                                      >
                                        {matchCount}
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                              {selectedCateIds.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedCateIds([]);
                                  }}
                                  className="h-8 px-2 text-xs font-medium text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
                                >
                                  {t.search.clearCategories}
                                </button>
                              )}
                            </div>
                          )}

                          {displayedRankedEntries.length > 0 ? (
                            <div
                              ref={resultsGridRef}
                              style={
                                canPinchResults
                                  ? { touchAction: 'pan-y', transformOrigin: 'center top' }
                                  : undefined
                              }
                            >
                              <div
                                className={
                                  displayedRankedEntries.length === 1
                                    ? 'grid grid-cols-1 max-w-md mx-auto gap-6'
                                    : activeGridLayoutClass
                                }
                              >
                                {displayedRankedEntries.map((entry, index) => (
                                  <ProductCard
                                    key={entry.product.id}
                                    product={entry.product}
                                    intelligenceItem={entry}
                                    index={index}
                                    language={uiLanguage}
                                    isSaved={savedProductIds.has(entry.product.id)}
                                    viewMode="grid"
                                    density={cardDensity}
                                    nowMs={evaluationNowMs}
                                    t={t}
                                    onSelect={handleSelectProduct}
                                    onToggleSave={handleToggleSaveProduct}
                                    onOpenScoreDetails={setScoreDialogProduct}
                                  />
                                ))}
                              </div>

                              {/* Multi-Page Kalodata Rank Exploration Control */}
                              {lastSearchMode === 'rank' && hasMorePages && (
                                <div className="mt-7 flex justify-center">
                                  <button
                                    type="button"
                                    disabled={isLoadingMore || isSearching}
                                    onClick={requestLoadMorePage}
                                    className="h-10 px-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] hover:border-teal-400 dark:hover:border-teal-500 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 inline-flex items-center gap-2 transition-colors disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                                  >
                                    <RefreshCw
                                      className={`w-3.5 h-3.5 shrink-0 ${
                                        isLoadingMore ? 'animate-spin' : ''
                                      }`}
                                    />
                                    <span>
                                      {isLoadingMore
                                        ? t.v2.discoveryFilter.loadingMoreBtn
                                        : t.v2.discoveryFilter.loadMoreBtn(
                                            currentSearchPage + 1,
                                            searchPageSize
                                          )}
                                    </span>
                                  </button>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="py-10 flex flex-col items-center justify-center gap-3 text-center">
                              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                                {t.v2.discoveryFilter.emptyTitle}
                              </p>
                              <button
                                type="button"
                                onClick={() => {
                                  setDiscoveryFilter({
                                    ...DEFAULT_DISCOVERY_FILTER_STATE,
                                    sortMode: 'search_score_desc',
                                  });
                                }}
                                className="h-10 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                              >
                                {t.v2.discoveryFilter.resetBtn}
                              </button>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="py-10 flex flex-col items-center justify-center gap-3 text-center">
                          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            {t.discover.filteredEmptyTitle}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCateIds([]);
                            }}
                            className="h-10 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                          >
                            {t.discover.clearFilterBtn}
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/85 dark:border-slate-800 px-6 py-12 max-w-md mx-auto text-center mt-4">
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        {t.discover.noResultsTitle}
                      </p>
                    </div>
                  )
                ) : (
                  <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/85 dark:border-slate-800 px-6 py-12 max-w-md mx-auto text-center mt-4">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      No products loaded yet.
                    </p>
                  </div>
                )}
              </section>
            </motion.div>
          )}

          {activeTab === 'rank_board' && (
            <motion.div
              key="rank_board"
              ref={(el) => {
                if (el) restoreScrollForTab('rank_board');
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <ProductRankBoardView
                snapshot={rankBoardSnapshot}
                dateRange={rankBoardDateRange}
                cachedRanges={rankBoardCachedRanges}
                isSyncing={isSyncingRankBoard}
                syncError={rankBoardError}
                limitWarning={
                  rankBoardEntityMode === 'creators'
                    ? creatorRankLimitWarning
                    : rankBoardLimitWarning
                }
                kalodataStatus={kalodataStatus}
                savedProductIds={savedProductIds}
                language={uiLanguage}
                nowMs={evaluationNowMs}
                boardMode={rankBoardEntityMode}
                onChangeBoardMode={setRankBoardEntityMode}
                creatorSnapshot={creatorRankSnapshot}
                creatorLiveSearchSnapshot={creatorLiveSearchSnapshot}
                creatorCachedRanges={creatorRankCachedRanges}
                isSyncingCreators={isSyncingCreatorRank}
                creatorSyncError={creatorRankError}
                onSyncCreators={requestSyncCreatorRankBoard}
                onSearchLiveCreators={requestSearchLiveCreators}
                onClearCreatorLiveSearch={() => setCreatorLiveSearchSnapshot(null)}
                savedCreatorIds={savedCreatorIds}
                onToggleSaveCreator={(creator) =>
                  handleToggleSaveCreator(creator, rankBoardDateRange)
                }
                onSelectCreator={(creator) => {
                  setCreatorDetailError(null);
                  setSelectedCreatorDateRange(rankBoardDateRange);
                  setSelectedCreator(creator);
                }}
                locatingRankCreatorId={locatingRankCreatorId}
                onLocateCreatorRank={(creator, maxPages) =>
                  requestLocateCreatorExactRank(creator, rankBoardDateRange, maxPages)
                }
                headerAnchorRef={rankBoardHeaderAnchorRef}
                showCompactBar={
                  activeTab === 'rank_board' && showCompactBar && !isKalodataPanelOpen
                }
                isHeaderHidden={isHeaderHidden}
                headerHeight={headerHeight}
                headerSafeTop={headerSafeTop}
                t={t}
                onChangeDateRange={handleChangeRankBoardDateRange}
                onSync={requestSyncRankBoard}
                onOpenConnectPanel={() => setIsKalodataPanelOpen(true)}
                onSelectProduct={(p) => handleSelectProduct(p, 'rank_board')}
                onToggleSaveProduct={handleToggleSaveProduct}
              />
            </motion.div>
          )}

          {activeTab === 'search_history' && (
            <motion.div
              key="search_history"
              ref={(el) => {
                if (el) restoreScrollForTab('search_history');
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <SearchHistoryView
                entries={recentSearches}
                creatorEntries={creatorSearchHistory}
                savedCreatorIds={savedCreatorIds}
                activeRecentId={activeRecentId}
                discoverRecentId={preferredDiscoverEntry?.id ?? null}
                language={uiLanguage}
                t={t}
                onOpenEntry={handleOpenSearchHistoryEntry}
                onSelectDiscoverRecent={handleSelectDiscoverRecent}
                onDeleteEntry={handleRemoveRecentSearch}
                onOpenCreatorSearchEntry={handleOpenCreatorSearchHistoryEntry}
                onSelectCreatorFromHistory={(creator, range) => {
                  setCreatorDetailError(null);
                  setSelectedCreatorDateRange(range);
                  setSelectedCreator(creator);
                }}
                onToggleSaveCreator={handleToggleSaveCreator}
                onDeleteCreatorSearchEntry={(entryId) =>
                  setCreatorSearchHistory((prev) =>
                    removeCreatorSearchHistory(prev, entryId)
                  )
                }
                onClearAll={handleClearRecentSearches}
                onGoDiscover={() => {
                  saveTabScrollPosition('search_history');
                  pendingTabScrollRestoreRef.current = 'discover';
                  if (preferredDiscoverEntry && activeRecentId !== preferredDiscoverEntry.id) {
                    loadRecentEntryIntoHome(preferredDiscoverEntry);
                  }
                  setActiveTab('discover');
                }}
              />
            </motion.div>
          )}

          {activeTab === 'studio' && selectedProduct && (
            <motion.div
              key="studio"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <VideoStudioView
                product={selectedProduct}
                isSaved={savedProductIds.has(selectedProduct.id)}
                ideaPlans={activeIdeaPlans}
                generatingIdeaIndex={generatingIdeaIndex}
                planErrorByIdea={planErrorByIdea}
                isEnrichingProduct={isEnrichingProduct}
                isAnalyzingProduct={isAnalyzingProduct}
                isGeneratingSeoPack={isGeneratingSeoPack}
                isGeneratingVisualPrompts={isGeneratingVisualPrompts}
                enrichError={enrichError}
                analysisError={analysisError}
                seoPackError={seoPackError}
                visualPromptsError={visualPromptsError}
                cameFromHistory={cameFromHistory}
                returnTab={studioReturnTab}
                nowMs={evaluationNowMs}
                kalodataStatus={kalodataStatus}
                kalodataLimits={kalodataLimits}
                isOffline={!isOnline}
                isBottomNavHidden={isBottomNavHidden}
                initialSubpage={studioSubpage}
                savedStylePrompts={stylePromptsCache[selectedProduct.id]}
                savedVoiceoverScripts={voiceoverScriptsCache[selectedProduct.id]}
                t={t}
                onSubpageChange={setStudioSubpage}
                onSaveStylePrompt={handleSaveStylePrompt}
                onDeleteStylePromptVersion={handleDeleteStylePromptVersion}
                onSaveVoiceoverScript={handleSaveVoiceoverScript}
                onDeleteVoiceoverScriptVersion={handleDeleteVoiceoverScriptVersion}
                onBack={() => {
                  clearStudioSession();
                  pendingTabScrollRestoreRef.current = studioReturnTab;
                  setActiveTab(studioReturnTab);
                  headerHiddenRef.current = false;
                  bottomNavHiddenRef.current = false;
                  setIsHeaderHidden(false);
                  setIsBottomNavHidden(false);
                }}
                onToggleSave={handleToggleSaveProduct}
                onGenerateIdeaPlan={(ideaIndex, forceFresh) => {
                  if (selectedProduct) {
                    void requestIdeaVideoPlan(selectedProduct, ideaIndex, forceFresh);
                  }
                }}
                onFetchDeepInsights={requestFetchProductDeepInsights}
                onAnalyzeProduct={handleAnalyzeProduct}
                onGenerateVisualPrompts={handleGenerateVisualPrompts}
                onDeleteVisualProductionSheetVersion={handleDeleteVisualProductionSheetVersion}
                onGenerateSeoPack={handleGenerateSeoPack}
                onDeleteSavedSeoPack={handleDeleteSavedSeoPack}
                onToggleSaveIdea={handleToggleSaveVideoIdea}
                onDeleteSavedIdea={handleDeleteSavedVideoIdea}
                onOpenScoreDetails={setScoreDialogProduct}
                onNotifyToast={showToast}
              />
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              ref={(el) => {
                if (el) restoreScrollForTab('history');
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <HistoryView
                entries={history}
                savedCreators={savedCreators}
                recentSearchesCount={recentSearches.length + creatorSearchHistory.length}
                language={uiLanguage}
                nowMs={evaluationNowMs}
                t={t}
                onOpenEntry={handleOpenHistoryEntry}
                onDeleteEntry={(entryId) => setHistory((prev) => removeHistoryEntry(prev, entryId))}
                onOpenSavedCreator={handleOpenSavedCreator}
                onDeleteSavedCreator={(entryId) =>
                  setSavedCreators((prev) => removeSavedCreator(prev, entryId))
                }
                onExportBackup={handleExportBackup}
                onImportBackupFile={handleImportBackup}
                onGoDiscover={() => {
                  saveTabScrollPosition('history');
                  pendingTabScrollRestoreRef.current = 'discover';
                  setActiveTab('discover');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Search & Filter Configuration Drawer */}
      <SearchConfigDrawer
        isOpen={isSearchDrawerOpen}
        initialConfig={{
          query,
          cateIds: selectedCateIds,
          pageSize: searchPageSize,
          dateRange: searchDateRange,
          filterState: discoveryFilter,
        }}
        categories={categories}
        categoryMatchCounts={categoryMatchCounts}
        language={uiLanguage}
        isConnected={kalodataStatus.connected}
        isSearching={isSearching}
        isSyncingCategories={isSyncingCategories}
        hasLiveSyncedCategories={hasLiveSyncedCategories}
        searchLimitWarning={searchLimitWarning}
        isOffline={!isOnline}
        leanSearchCost={LEAN_SEARCH_COST}
        t={t}
        onClose={() => setIsSearchDrawerOpen(false)}
        onSyncCategories={requestSyncLiveCategories}
        onSubmit={handleDrawerSearchSubmit}
      />

      {/* Minimalist Score Details Dialog */}
      <ScoreDetailDialog
        product={scoreDialogProduct}
        snapshots={scoreDialogProduct ? productSnapshots[scoreDialogProduct.id] : undefined}
        language={uiLanguage}
        nowMs={evaluationNowMs}
        t={t}
        onClose={() => setScoreDialogProduct(null)}
      />

      {/* Creator Detail Modal (0 cr overview + credit-confirmed Kalodata deep profile) */}
      <CreatorDetailModal
        creator={selectedCreator}
        detail={
          selectedCreator
            ? creatorDetailsCache[
                getCreatorDetailCacheKey(selectedCreator.id, selectedCreatorDateRange)
              ] ?? null
            : null
        }
        dateRange={selectedCreatorDateRange}
        isLoading={isLoadingCreatorDetail}
        error={creatorDetailError}
        kalodataStatus={kalodataStatus}
        isSaved={selectedCreator ? savedCreatorIds.has(selectedCreator.id) : false}
        onToggleSave={(creator) =>
          handleToggleSaveCreator(creator, selectedCreatorDateRange)
        }
        totalMarketGmvThb={getTikTokShopTotalMarketGmvThb(
          rankBoardSnapshots[selectedCreatorDateRange] ?? rankBoardSnapshot
        )}
        top100AffiliateGmvThb={
          (creatorRankSnapshots[selectedCreatorDateRange] ?? creatorRankSnapshot)
            ?.summary.totalRevenueThb ?? null
        }
        leaderboardCreators={
          (creatorRankSnapshots[selectedCreatorDateRange] ?? creatorRankSnapshot)
            ?.creators ?? null
        }
        isLocatingRank={
          Boolean(selectedCreator) && locatingRankCreatorId === selectedCreator?.id
        }
        onLocateExactRank={(creator, maxPages) =>
          requestLocateCreatorExactRank(creator, selectedCreatorDateRange, maxPages)
        }
        onSyncMarketGmv={() => requestSyncRankBoard(selectedCreatorDateRange)}
        onClose={() => {
          setSelectedCreator(null);
          setCreatorDetailError(null);
        }}
        onLoadDetail={(creator, forceRefresh) =>
          requestLoadCreatorDetail(creator, forceRefresh)
        }
        onOpenConnectPanel={() => setIsKalodataPanelOpen(true)}
      />

      {/* Ephemeral Gallery Zoom HUD (shown briefly only while pinching / zooming grid) */}
      <AnimatePresence>
        {zoomHudText && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            aria-live="polite"
            className={`fixed ${
              isBottomNavHidden
                ? 'bottom-[calc(1rem+env(safe-area-inset-bottom))]'
                : 'bottom-[calc(5.75rem+env(safe-area-inset-bottom))]'
            } lg:bottom-24 left-1/2 -translate-x-1/2 z-40 pointer-events-none px-3.5 py-1.5 rounded-xl bg-slate-900/90 dark:bg-slate-100/95 text-white dark:text-slate-950 text-xs font-mono-num font-semibold shadow-sm backdrop-blur-sm whitespace-nowrap transition-[bottom] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]`}
          >
            {zoomHudText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Credit Confirmation Modal (shown on click before any credit-spending API call) */}
      <CreditConfirmDialog
        request={creditConfirmRequest}
        kalodataStatus={kalodataStatus}
        kalodataLimits={kalodataLimits}
        isOnline={isOnline}
        onOpenConnect={() => setIsKalodataPanelOpen(true)}
        onClose={() => setCreditConfirmRequest(null)}
      />

      {/* Minimalist Non-Intrusive Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            role="status"
            className={`fixed ${
              isBottomNavHidden
                ? 'bottom-[calc(1rem+env(safe-area-inset-bottom))]'
                : 'bottom-[calc(4.75rem+env(safe-area-inset-bottom))]'
            } inset-x-3 sm:inset-x-auto sm:right-5 lg:bottom-5 sm:max-w-sm z-50 px-4 py-3 rounded-xl text-sm font-medium border shadow-sm transition-[bottom] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              toastMessage.tone === 'error'
                ? 'bg-red-600 text-white border-red-700'
                : 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 border-slate-800 dark:border-slate-200'
            }`}
          >
            {toastMessage.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
