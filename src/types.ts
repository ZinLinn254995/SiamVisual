import type { ProductValidatedMetrics } from './types/metrics';
import type { CommercialScoreV2Result } from './types/scoringV2';
import type { ProductStrategyReportV2 } from './types/strategyV2';

export * from './types/metrics';
export * from './types/scoringV2';
export * from './types/strategyV2';

export type Language = 'my' | 'en';
export type Theme = 'light' | 'dark';
/** @deprecated Legacy silent-visual style kept optional only for old saved backups. */
export type VisualStyle = 'cinematic' | 'asmr' | 'before_after' | 'problem_fix';
export type SearchDateRange = 'last7Day' | 'last30Day';
export type SearchSortBy = 'revenue' | 'growth';
export type ResultViewMode = 'grid' | 'list';
export type ResultGridCols = 1 | 2 | 3 | 4 | 5;
export type ResultListZoom = 0 | 1 | 2;
export type CardDensity = 'spacious' | 'standard' | 'compact' | 'micro';

export type CategoryKey =
  | 'all'
  | 'beauty'
  | 'home'
  | 'gadget'
  | 'fashion'
  | 'wellness'
  | 'pet';

export interface BilingualText {
  my: string;
  en: string;
}

export interface KalodataCategoryItem {
  id: string; // '' for All, or official TikTok Shop Thailand L1 Category ID (e.g. '601450')
  label: BilingualText;
  visualGroup: Exclude<CategoryKey, 'all'>;
  source: 'official' | 'kalodata_live';
}

export interface ProductDeepInsights {
  description?: string;
  highlights?: string[];
  painPoints?: string[];
  usageScenarios?: string[];
  fetchedDetails?: boolean;
  fetchedSpecs?: boolean;
  fetchedComments?: boolean;
  fetchedAt: string;
}

export interface ProductKalodataMetrics {
  salesVolume7d?: number | null;
  revenueThb7d?: number | null;
  videoRevenueThb7d?: number | null;
  liveRevenueThb7d?: number | null;
  shoppingMallRevenueThb7d?: number | null;
  revenueGrowthRate?: number | null;
  creatorCount?: number | null;
  rating?: number | null;
  reviewCount?: number | null;
  /** Verified daily THB revenue values (chronological oldest -> newest) from POST /tiktok/product/detail. */
  revenueTrendThb?: number[] | null;
  videoCount?: number | null;
  liveCount?: number | null;
  launchDate?: string | null;
  deliveryType?: string | null;
  dateRange?: string;
  fetchedAt?: string;
  /** Per-metric observation timestamps preserved when combining /rank and /detail responses (null = unknown). */
  metricTimestamps?: Partial<Record<string, string | null>>;
}

export type ProductAnalysisDecision = 'strong_go' | 'test_carefully' | 'need_more_data';

export type VideoIdeasPlaybookCategory =
  | 'problem_solving'
  | 'impulse_trendy'
  | 'aesthetic_lifestyle'
  | 'high_ticket_trust'
  | 'food_beverage';

export type VideoIdeasAwarenessLevel =
  | 'unaware'
  | 'problem_aware'
  | 'solution_aware'
  | 'product_aware'
  | 'most_aware';

export type VideoIdeasFramework = 'PAS' | 'BAB' | 'AIDA' | '3_REASONS_WHY';

export interface VideoIdeaHook3Layer {
  hookType: BilingualText;
  visualHook: BilingualText;
  verbalHook: BilingualText;
  textHook: BilingualText;
}

export interface VideoIdeaConceptSeo {
  titleTh: string;
  titleMeaning: BilingualText;
  descriptionTh: string;
  descriptionMeaning: BilingualText;
  hashtags: string[];
  keywords: string[];
}

export interface VideoIdeaConcept {
  title: BilingualText;
  /** Freeform open text area written freely by AI using its 13-lesson ad training (no forced template). */
  freeformText?: BilingualText;
  targetSegment: BilingualText;
  awarenessLevel: VideoIdeasAwarenessLevel;
  framework: VideoIdeasFramework;
  creativeAngle: BilingualText;
  ugcFormat: BilingualText;
  recommendedDuration: string;
  kalodataBasis?: BilingualText;
  visualShootingTips?: BilingualText;
  hook3Layer: VideoIdeaHook3Layer;
  bridgeHold: BilingualText;
  bodyPlan: BilingualText;
  ctaAction: BilingualText;
  muteTestVisual: BilingualText;
  extraHookVariations: {
    my: string[];
    en: string[];
  };
  seo?: VideoIdeaConceptSeo;
}

export interface VideoIdeasSummaryStrategies {
  executiveSummary: BilingualText;
  kalodataDataPlay: BilingualText;
  creativeExecutionStrategy: BilingualText;
  testingAndFunnelStrategy: BilingualText;
}

export interface VideoIdeasSeoPack {
  titlesTh: string[];
  titlesMeaning: BilingualText;
  descriptionTh: string;
  descriptionMeaning: BilingualText;
  hashtags: string[];
  keywords: string[];
  postingTip: BilingualText;
}

export interface VideoIdeasStrategyPack {
  playbookCategory: VideoIdeasPlaybookCategory;
  playbookReason: BilingualText;
  kalodataEvidenceSummary?: BilingualText;
  summaryStrategies?: VideoIdeasSummaryStrategies;
  seoPack?: VideoIdeasSeoPack;
  productAnalysis: {
    coreFeature: BilingualText;
    functionalBenefit: BilingualText;
    emotionalBenefit: BilingualText;
    coreUsp: BilingualText;
    visualProofIdea: BilingualText;
  };
  targetAudience: {
    primaryBuyer: BilingualText;
    painPointLadder: BilingualText;
    buyerVoiceInsight: BilingualText;
  };
  concepts: VideoIdeaConcept[];
  scalingPlan: {
    commentMiningIdeas: {
      my: string[];
      en: string[];
    };
    iterationRoadmap: BilingualText;
    watchOuts: {
      my: string[];
      en: string[];
    };
  };
}

export interface ExcludedVideoIdeaSummary {
  title: string;
  creativeAngle?: string;
  targetAudience?: string;
}

export type VideoProductionMode = 'human_filming' | 'ai_production';
export type VisualReferenceImageMode = 'product_reference_attached' | 'pure_concept';

export interface VisualProductionAnchorSheet {
  productAnchor: string;
  subjectAndHandAnchor: string;
  wardrobeAnchor: string;
  environmentAndSurfaceAnchor: string;
  globalLightingAndColorLock: string;
  visualAssumptionsNote?: string;
}

export interface VisualProductionShot {
  shotNumber: number;
  timeRange: string;
  beatName: string;
  syncedScriptBeat: string;
  cameraAndSensoryDirection: string;
  keyframeImagePrompt: string;
  referenceProductLock?: string;
  i2vMotionPrompt: string;
  transitionAndSfxCue: string;
  stabilityGuardrail?: string;
}

export interface AiVisualProductionSheet {
  id: string;
  generatedAt: string;
  ideaId: string;
  referenceImageMode: VisualReferenceImageMode;
  projectOverview: {
    productSummary: string;
    targetDurationAndFormat: string;
    visualVibe: string;
    referenceImageModeLabel: string;
  };
  anchorSheet: VisualProductionAnchorSheet;
  shots: VisualProductionShot[];
  qaStatus: string;
}

export interface DeepVideoIdeaBlueprint {
  id: string;
  createdAt: string;
  /** Whether this idea was engineered for live-action human filming (Part 1) or AI video creation (Part 1 + Part 2). */
  productionMode?: VideoProductionMode;
  title: BilingualText;
  creativeAngle: BilingualText;
  targetMyanmarAudience: BilingualText;
  awarenessLevel: VideoIdeasAwarenessLevel;
  framework: VideoIdeasFramework;
  ugcFormat: BilingualText;
  recommendedDuration: string;
  blueprint: {
    conceptAndStrategy: BilingualText;
    audiencePsychology: BilingualText;
    hookStrategy: {
      hookType: BilingualText;
      visualHook: BilingualText;
      verbalHook: BilingualText;
      textHook: BilingualText;
      extraHooks: {
        my: string[];
        en: string[];
      };
    };
    videoFlow: {
      bridgeHold: BilingualText;
      bodyAndVisualProof: BilingualText;
      objectionHandling: BilingualText;
      closingCta: BilingualText;
      muteTestNote: BilingualText;
    };
    fullSpokenScript: BilingualText;
    productionAndTesting: BilingualText;
  };
  /** Generated 11-Lesson AI Visual Artist Master Production Sheet (Keyframe Image + I2V Motion Prompts). */
  visualProductionSheet?: AiVisualProductionSheet;
  /** Auto-saved history of all generated AI Visual Production Sheets for this idea (newest first). */
  visualProductionSheetHistory?: AiVisualProductionSheet[];
}

export type SeoLanguagePreference = 'auto' | 'my' | 'th' | 'en' | 'mix';

export interface ProductTikTokSeoPack {
  id: string;
  generatedAt: string;
  requestedLanguage: SeoLanguagePreference;
  chosenLanguageLabel: BilingualText;
  strategyRationale: BilingualText;
  /** Short, high-CTR product display names (<= 30 chars) for attaching the TikTok Shop Affiliate yellow basket. */
  basketProductNames?: string[];
  basketProductNamesMeaning?: BilingualText;
  titles: string[];
  titlesMeaning: BilingualText;
  caption: string;
  captionMeaning: BilingualText;
  hashtags: {
    broad: string[];
    niche: string[];
    buyerIntent: string[];
  };
  searchKeywords: {
    primary: string[];
    longTailQueries: string[];
  };
  algorithmSignals: {
    coverTextOptions: string[];
    spokenKeywords: string[];
    pinnedComment: string;
    postingTip: BilingualText;
  };
}

export interface ProductAiAnalysis {
  analyzedAt: string;
  dataSnapshot: {
    hasSalesMetrics: boolean;
    hasDetails: boolean;
    hasSpecs: boolean;
    hasComments: boolean;
  };
  cleanName: BilingualText;
  /** Latest generated single deep Myanmar-audience Video Idea (13-lesson blueprint). */
  currentIdea?: DeepVideoIdeaBlueprint;
  /** User-saved favorite Video Ideas for this product (persisted in storage & backups). */
  savedIdeas?: DeepVideoIdeaBlueprint[];
  /** Dedicated generated TikTok Shop SEO Pack (latest, persisted across sessions & backups). */
  tiktokSeoPack?: ProductTikTokSeoPack;
  /** Auto-saved history of all generated TikTok Shop SEO Packs for this product (newest first). */
  savedSeoPacks?: ProductTikTokSeoPack[];
  /** Legacy 3-concept strategy pack kept optional for backup & external AI prompt compatibility. */
  videoIdeasPack?: VideoIdeasStrategyPack;
  /** Legacy fields kept optional/populated for backup & prompt backward compatibility. */
  productOverview: BilingualText;
  salesAndPricingAudit: BilingualText;
  profitCalculation: BilingualText;
  silentVideoVerdict: BilingualText;
  visualAngles: {
    my: string[];
    en: string[];
  };
  deepDataSpecsAudit: BilingualText;
  deepDataBuyerAudit: BilingualText;
  risks: {
    my: string[];
    en: string[];
  };
  missingDataNotes: {
    my: string[];
    en: string[];
  };
  decision: ProductAnalysisDecision;
  bottomLine: BilingualText;
}

export type ScoreGrade = 'top' | 'strong' | 'fair' | 'low';

export interface ProductScoreBreakdown {
  total: number;          // 0-100 rounded silent-visual composite score
  grade: ScoreGrade;      // top (>=85), strong (70-84), fair (55-69), low (<55)
  visualDemo: number;     // 0-100 (42% weight)
  aiSuitability: number;  // 0-100 (26% weight)
  salesDemand: number;    // 0-100 (18% weight)
  commissionValue: number;// 0-100 (14% weight)
  speechPenalty: number;  // 0-20 deducted points for verbal-explanation reliance
}

export interface ProductItem {
  id: string;
  thaiTitle: string;
  clearTitle: BilingualText;
  whatItIs: BilingualText;
  whySilentWorks: BilingualText;
  category: Exclude<CategoryKey, 'all'>;
  categoryLabel: BilingualText;
  kalodataCategoryId?: string;
  shopName: string;
  priceThb: number | null;
  commissionRate: number | null;
  commissionThb: number | null;
  imageUrl?: string;
  imageUrls?: string[];
  productUrl?: string;
  visualTags: string[];
  aiEnriched?: boolean;
  scoreBreakdown?: ProductScoreBreakdown;
  kalodataMetrics?: ProductKalodataMetrics;
  validatedMetrics?: ProductValidatedMetrics;
  commercialScoreV2?: CommercialScoreV2Result;
  strategyIntelligenceV2?: ProductStrategyReportV2;
  deepInsights?: ProductDeepInsights;
  aiAnalysis?: ProductAiAnalysis;
}

export interface VisualHook {
  title: BilingualText;
  visualAction: BilingualText;
  onScreenTextTh: string;
  onScreenTextMeaning: BilingualText;
}

export interface StoryboardShot {
  timeRange: string;
  sceneVisual: BilingualText;
  cameraMove: BilingualText;
  soundDesign: BilingualText;
  onScreenTextTh: string;
  onScreenTextMeaning: BilingualText;
}

export interface AiPromptItem {
  label: BilingualText;
  prompt: string;
}

export interface TikTokSeoPack {
  titlesTh?: string[];
  titlesMeaning?: BilingualText;
  captionTh: string;
  captionMeaning: BilingualText;
  hashtags: string[];
  keywords: string[];
  postingTip: BilingualText;
}

export type VideoIdeaIndex = 0 | 1 | 2;

export interface VideoAdPlan {
  id: string;
  productId: string;
  ideaIndex?: number;
  ideaTitle?: BilingualText;
  ideaFramework?: VideoIdeasFramework;
  /** @deprecated Legacy style retained optional for old saved backups. */
  style?: VisualStyle;
  createdAt: string;
  conceptTitle: BilingualText;
  conceptSummary: BilingualText;
  visualDirection: BilingualText;
  productionStrategy?: BilingualText;
  hooks: VisualHook[];
  storyboard: StoryboardShot[];
  aiVideoPrompts: AiPromptItem[];
  aiImagePrompts: AiPromptItem[];
  seo: TikTokSeoPack;
  masterVideoPrompt?: BilingualText;
  usedDeepInsights?: boolean;
}

export interface SavedHistoryEntry {
  id: string;
  savedAt: string;
  product: ProductItem;
  plan?: VideoAdPlan;
  ideaPlans?: Partial<Record<VideoIdeaIndex, VideoAdPlan>>;
}

export interface KalodataCreditBalance {
  available: number | null;
  mainRemain?: number | null;
  subRemain?: number | null;
  accountType?: 'main' | 'sub';
  unit: string;
  checkedAt: string;
}

export interface KalodataStatus {
  connected: boolean;
  keySource: 'env' | 'ui' | 'none';
  maskedKey: string | null;
  balance: KalodataCreditBalance | null;
}

export interface ProductEnrichOptions {
  includeDetails: boolean;
  includeSpecs: boolean;
  includeComments: boolean;
  dateRange?: SearchDateRange;
}

export interface KalodataLimitSettings {
  maxSpendCredits: number | null;
  minBalanceReserve: number | null;
  trackedSpentCredits: number;
}

export interface RecentSearchEntry {
  id: string;
  searchedAt: string;
  query: string;
  cateIds: string[];
  cateLabels: BilingualText[];
  mode: 'rank' | 'single_link';
  products: ProductItem[];
  creditsUsed: number | null;
}

export interface SavedDeepInsightRecord {
  deepInsights: ProductDeepInsights;
  kalodataMetrics?: ProductKalodataMetrics;
  validatedMetrics?: ProductValidatedMetrics;
  shopName?: string;
  imageUrl?: string;
  imageUrls?: string[];
  savedAt: string;
}

export interface RankBoardCategoryMarketItem {
  id: string;
  label: BilingualText;
  visualGroup: Exclude<CategoryKey, 'all'>;
  revenueThb: number | null;
  salesVolume: number | null;
  productCountInTop100: number;
  marketSharePct: number;
  source: 'kalodata_category_rank' | 'top100_aggregate';
}

export interface RankBoardMarketSummary {
  totalRevenueThb: number;
  totalSalesVolume: number;
  videoRevenueThb: number;
  liveRevenueThb: number;
  shopRevenueThb: number;
  videoSharePct: number;
  liveSharePct: number;
  shopSharePct: number;
  avgCommissionRate: number | null;
  avgPayoutThb: number | null;
  monetizableCount: number;
  videoProvenCount: number;
  sweetSpotCount: number;
}

export interface RankBoardSnapshot {
  syncedAt: string;
  dateRange: SearchDateRange;
  products: ProductItem[];
  categoryMarket: RankBoardCategoryMarketItem[];
  marketSummary: RankBoardMarketSummary;
  totalMarketRevenueThb?: number | null;
  creditsUsed: number | null;
  categorySource: 'kalodata_category_rank' | 'top100_aggregate';
}

export type RankBoardEntityMode = 'products' | 'creators';

export type CreatorAffiliateScope = 'affiliate_only' | 'all';

export type CreatorDominantChannel = 'video' | 'live' | 'shop' | 'balanced';

export type CreatorRankSource =
  | 'leaderboard'
  | 'kalodata_api'
  | 'outside_top100'
  | 'outside_scan'
  | 'search_result';

export interface RankBoardCreatorItem {
  id: string;
  rank: number;
  /** Exact verified Thailand TikTok Shop rank (#1, #247, etc.) when known; null when unverified or outside scanned range. */
  thailandRank?: number | null;
  thailandRankSource?: CreatorRankSource;
  thailandRankScope?: 'affiliate' | 'all';
  /** Verified rank floor when confirmed outside a scanned leaderboard (e.g. 100 => > #100, 1000 => > #1,000). */
  thailandRankFloor?: number | null;
  /** GMV threshold of the last ranked creator in the scanned leaderboard (e.g. #100 or #1,000 creator GMV). */
  thailandRankCutoffGmvThb?: number | null;
  handle: string;
  nickname: string;
  avatarUrl?: string;
  profileUrl?: string;
  followerCount: number | null;
  followerGrowth?: number | null;
  revenueThb: number;
  salesVolume: number;
  videoRevenueThb: number;
  liveRevenueThb: number;
  shopRevenueThb: number;
  videoCount: number | null;
  liveCount: number | null;
  productCount: number | null;
  avgViews: number | null;
  revenueGrowthRate: number | null;
  primaryCategory?: string;
  categoryId?: string;
  creatorType?: string;
  isAffiliate?: boolean;
  dominantChannel: CreatorDominantChannel;
}

export interface CreatorRankBoardSummary {
  totalRevenueThb: number;
  totalSalesVolume: number;
  videoRevenueThb: number;
  liveRevenueThb: number;
  shopRevenueThb: number;
  videoSharePct: number;
  liveSharePct: number;
  avgFollowers: number | null;
  totalFollowers: number;
  videoLedCount: number;
  liveLedCount: number;
  topCategory: string | null;
}

export interface CreatorRankBoardSnapshot {
  syncedAt: string;
  dateRange: SearchDateRange;
  query: string;
  affiliateOnly?: boolean;
  creators: RankBoardCreatorItem[];
  summary: CreatorRankBoardSummary;
  creditsUsed: number | null;
  fromCache?: boolean;
}

export interface CreatorContactInfo {
  email?: string;
  line?: string;
  whatsapp?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
  phone?: string;
}

export interface CreatorTopProductItem {
  id: string;
  title: string;
  imageUrl?: string;
  productUrl?: string;
  priceThb: number | null;
  revenueThb: number | null;
  salesVolume: number | null;
}

export interface CreatorTopVideoItem {
  id: string;
  title: string;
  coverUrl?: string;
  videoUrl?: string;
  views: number | null;
  revenueThb: number | null;
  salesVolume: number | null;
}

export interface CreatorDetailRecord {
  creatorId: string;
  dateRange: SearchDateRange;
  fetchedAt: string;
  thailandRank?: number | null;
  handle?: string;
  nickname?: string;
  avatarUrl?: string;
  profileUrl?: string;
  bio?: string;
  linkedShopName?: string;
  creatorType?: string;
  primaryCategory?: string;
  categories?: string[];
  followerCount: number | null;
  followerGrowth: number | null;
  revenueThb: number | null;
  salesVolume: number | null;
  videoRevenueThb: number | null;
  liveRevenueThb: number | null;
  shopRevenueThb: number | null;
  avgUnitPriceThb: number | null;
  gpmThb: number | null;
  engagementRate: number | null;
  avgViews: number | null;
  avgLiveViews: number | null;
  revenueGrowthRate: number | null;
  videoCount: number | null;
  liveCount: number | null;
  productCount: number | null;
  revenueTrend?: number[];
  contacts?: CreatorContactInfo;
  topProducts?: CreatorTopProductItem[];
  topVideos?: CreatorTopVideoItem[];
}

export interface SavedCreatorEntry {
  id: string;
  savedAt: string;
  dateRange: SearchDateRange;
  creator: RankBoardCreatorItem;
  detail?: CreatorDetailRecord | null;
}

export interface CreatorSearchHistoryEntry {
  id: string;
  searchedAt: string;
  query: string;
  rawQuery?: string;
  dateRange: SearchDateRange;
  creators: RankBoardCreatorItem[];
  creditsUsed: number | null;
}

export interface SavedStylePromptVersion {
  id: string;
  prompt: string;
  fitNoteMy: string;
  angleLabel: string;
  generatedAt: string;
  customNote?: string;
}

export interface SavedStylePromptEntry {
  id?: string;
  prompt: string;
  fitNoteMy: string;
  angleLabel: string;
  generatedAt: string;
  customNote?: string;
  /** Auto-saved previous generations for this style (newest first, never deleted on regenerate). */
  previousVersions?: SavedStylePromptVersion[];
}

export type ProductStylePromptsMap = Record<string, SavedStylePromptEntry>;

export interface SavedVoiceoverScriptVersion {
  id: string;
  styleId: string;
  styleName: string;
  duration: 'short_10s' | 'standard_15s' | 'full_30s';
  scriptMy: string;
  ttsStyleInstruction: string;
  suggestedVoiceName: string;
  suggestedVoiceCharacterEn: string;
  suggestedVoiceReasonMy: string;
  alternativeVoiceName: string;
  alternativeVoiceCharacterEn: string;
  suggestedTemperature: number;
  expressionNotesMy: string;
  estimatedSeconds: number;
  generatedAt: string;
  customNote?: string;
}

export interface SavedVoiceoverScriptEntry extends Omit<SavedVoiceoverScriptVersion, 'id'> {
  id?: string;
  /** Auto-saved previous generations for this style (newest first, never deleted on regenerate). */
  previousVersions?: SavedVoiceoverScriptVersion[];
}

export type ProductVoiceoverScriptsMap = Record<string, SavedVoiceoverScriptEntry>;

export interface OnScreenTextLineItem {
  lineNumber: number;
  textMy: string;
  timeRange: string;
  sceneCueMy?: string;
}

export interface SavedOnScreenTextVersion {
  id: string;
  styleId: string;
  styleName: string;
  lineCount: 'lines_4' | 'lines_5' | 'lines_6';
  animationMode: 'stack_down' | 'replace_in_place';
  vibeTitleMy: string;
  lines: OnScreenTextLineItem[];
  typingTipMy: string;
  estimatedSeconds: number;
  generatedAt: string;
  customNote?: string;
}

export interface SavedOnScreenTextEntry extends Omit<SavedOnScreenTextVersion, 'id'> {
  id?: string;
  /** Auto-saved previous generations for this style (newest first, never deleted on regenerate). */
  previousVersions?: SavedOnScreenTextVersion[];
}

export type ProductOnScreenTextsMap = Record<string, SavedOnScreenTextEntry>;

export interface BackupPayload {
  app: 'SiamVisual';
  version: 1 | 2 | 3 | 4 | 5;
  exportedAt: string;
  entries: SavedHistoryEntry[];
  savedCreators?: SavedCreatorEntry[];
  limits?: KalodataLimitSettings;
  recentSearches?: RecentSearchEntry[];
  deepInsightsCache?: Record<string, SavedDeepInsightRecord>;
  productAnalysisCache?: Record<string, ProductAiAnalysis>;
  ideaPlansCache?: Record<string, Partial<Record<VideoIdeaIndex, VideoAdPlan>>>;
  stylePromptsCache?: Record<string, ProductStylePromptsMap>;
  voiceoverScriptsCache?: Record<string, ProductVoiceoverScriptsMap>;
  onScreenTextsCache?: Record<string, ProductOnScreenTextsMap>;
  productSnapshots?: Record<string, import('./types/metrics').ProductObservationSnapshot[]>;
  rankBoardSnapshot?: RankBoardSnapshot | null;
}




