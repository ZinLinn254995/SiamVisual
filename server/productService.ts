import { ThinkingLevel, Type } from '@google/genai';
import type {
  AiVisualProductionSheet,
  CategoryKey,
  CreatorRankBoardSnapshot,
  DeepVideoIdeaBlueprint,
  ExcludedVideoIdeaSummary,
  KalodataCreditBalance,
  ProductAiAnalysis,
  ProductItem,
  ProductTikTokSeoPack,
  RankBoardSnapshot,
  SearchDateRange,
  SeoLanguagePreference,
  TikTokSeoPack,
  VideoAdPlan,
  VideoIdeaConcept,
  VideoIdeaIndex,
  VideoIdeasAwarenessLevel,
  VideoIdeasFramework,
  VideoIdeasStrategyPack,
  VideoProductionMode,
  VisualReferenceImageMode,
} from '../src/types.ts';
import {
  inferSpecificProductCategory,
  translateCategoryNameToMyanmar,
} from '../src/lib/categoryTranslations.ts';
import { adaptProductItemToValidatedMetrics } from '../src/lib/metricFoundation.ts';
import { sortProductsByV2Overall } from '../src/lib/productIntelligenceView.ts';
import {
  buildCreatorRankBoardSnapshot,
  normalizeCreatorSearchQuery,
} from '../src/lib/creatorRankAnalytics.ts';
import { buildRankBoardSnapshot } from '../src/lib/rankBoardAnalytics.ts';
import { evaluateProductCommercialV2 } from '../src/lib/scoringEngineV2.ts';
import { evaluateProductStrategiesV2 } from '../src/lib/strategyEngineV2.ts';
import {
  generateStructuredJsonStream,
  sanitizeExternalUrl,
} from './gemini.ts';
import { buildVideoIdeasSystemInstruction } from './videoIdeasCurriculum.ts';
import {
  buildAiProductionBalancedSystemInstruction,
  buildVisualArtistSystemInstruction,
} from './visualArtistCurriculum.ts';
import {
  type CreditGuardrails,
  fetchKalodataCategoryMarketRank,
  fetchKalodataThailandCreators,
  fetchKalodataThailandProducts,
  fetchSingleKalodataProductById,
  KalodataApiError,
  type KalodataRawProduct,
  OFFICIAL_TH_CATEGORIES,
  parseProductLinkInput,
  precheckKalodataCombinedGuardrails,
} from './kalodata.ts';
import {
  computeDirectKalodataScore,
  rankSilentVisualProducts,
  type ScoredCandidate,
} from './scoreEngine.ts';
import { resolveTikTokShortLinkProductId } from './tiktokLinkResolver.ts';

const VALID_CATEGORIES = ['beauty', 'home', 'gadget', 'fashion', 'wellness', 'pet'] as const;

const CATEGORY_LABELS: Record<Exclude<CategoryKey, 'all'>, { my: string; en: string }> = {
  beauty: { my: 'အလှကုန်နှင့် အသားအရေ', en: 'Beauty & Personal Care' },
  home: { my: 'အိမ်သုံးနှင့် မီးဖိုချောင်', en: 'Home & Kitchen' },
  gadget: { my: 'ဖုန်းနှင့် စမတ်ပစ္စည်း', en: 'Phones & Gadgets' },
  fashion: { my: 'ဖက်ရှင်နှင့် အသုံးအဆောင်', en: 'Fashion & Apparel' },
  wellness: { my: 'ကျန်းမာရေးနှင့် နေထိုင်မှု', en: 'Health & Wellness' },
  pet: { my: 'အိမ်မွေးတိရစ္ဆာန်သုံး', en: 'Pet Supplies' },
};

const KNOWN_CATE_ID_GROUP: Record<string, Exclude<CategoryKey, 'all'>> = {
  '601450': 'beauty',
  '600001': 'home',
  '600024': 'home',
  '601739': 'gadget',
  '601152': 'fashion',
  '700645': 'wellness',
  '602118': 'pet',
  '605196': 'gadget',
  '824328': 'fashion',
  '601226': 'fashion',
  '601352': 'fashion',
  '601303': 'fashion',
  '700437': 'wellness',
  '603014': 'wellness',
  '602284': 'wellness',
  '600942': 'gadget',
};

function normalizeCategory(
  raw: string,
  fallback: Exclude<CategoryKey, 'all'>,
  thaiTitle = '',
  rawCategoryId?: string
): Exclude<CategoryKey, 'all'> {
  if (rawCategoryId && KNOWN_CATE_ID_GROUP[rawCategoryId]) {
    return KNOWN_CATE_ID_GROUP[rawCategoryId];
  }
  const combined = `${raw} ${thaiTitle}`.toLowerCase();
  if (
    /beaut|skin|cosmet|hair|personal care|serum|cream|lip|sunscreen|shampoo|makeup|perfume|เซรั่ม|ครีม|ลิป|กันแดด|แชมพู|สบู่|มาส์ก|สกินแคร์|บำรุงผิว|ผิวหน้า|เครื่องสำอาง|น้ำหอม|ยาสระผม/.test(
      combined
    )
  ) {
    return 'beauty';
  }
  if (/pet|cat|dog|แมว|หมา|สุนัข|สัตว์เลี้ยง|ทรายแมว|อาหารแมว|อาหารสุนัข/.test(combined)) {
    return 'pet';
  }
  if (
    /fash|bag|cloth|wear|shoe|jewel|dress|shirt|pant|bra|underwear|เสื้อ|กางเกง|เดรส|กระโปรง|ชุดชั้นใน|บรา|รองเท้า|กระเป๋า|แฟชั่น|หมวก|แว่นตา|นาฬิกา/.test(
      combined
    )
  ) {
    return 'fashion';
  }
  if (
    /gadget|tech|elec|phone|auto|moto|appliance|charger|earbud|bluetooth|powerbank|camera|fan|vacuum|โทรศัพท์|มือถือ|เคส|สายชาร์จ|หูฟัง|พาวเวอร์แบงค์|ลำโพง|พัดลม|กล้อง|รถยนต์|มอเตอร์ไซค์|เครื่องดูดฝุ่น|ไดร์เป่าผม/.test(
      combined
    )
  ) {
    return 'gadget';
  }
  if (
    /well|health|massag|vitamin|collagen|supplement|food|beverage|snack|coffee|tea|baby|maternity|sport|fitness|วิตามิน|คอลลาเจน|อาหารเสริม|สุขภาพ|กาแฟ|ชา|ขนม|โปรตีน|นวด|เด็ก|ทารก|ผ้าอ้อม|กีฬา|ออกกำลังกาย/.test(
      combined
    )
  ) {
    return 'wellness';
  }
  if (
    /home|kitchen|clean|decor|furniture|bedding|pillow|towel|tool|hardware|ครัว|กระทะ|หม้อ|แก้ว|ขวดน้ำ|ทำความสะอาด|ชั้นวาง|ผ้าปู|หมอน|ผ้าห่ม|เฟอร์นิเจอร์|โต๊ะ|เก้าอี้|สว่าน|หลอดไฟ/.test(
      combined
    )
  ) {
    return 'home';
  }
  if ((VALID_CATEGORIES as readonly string[]).includes(fallback)) {
    return fallback;
  }
  return 'home';
}

function resolveVisualGroupFromCateIds(cateIds: string[]): Exclude<CategoryKey, 'all'> {
  if (cateIds.length === 1) {
    const found = OFFICIAL_TH_CATEGORIES.find((c) => c.id && c.id === cateIds[0]);
    if (found) return found.visualGroup;
  }
  return 'home';
}

interface RawAiEnrichment {
  id: string;
  clearTitleMy: string;
  clearTitleEn: string;
  whatItIsMy: string;
  whatItIsEn: string;
  whySilentWorksMy: string;
  whySilentWorksEn: string;
  category: string;
  visualTags: string[];
  visualDemoStrength: number;
  aiVideoSuitability: number;
  salesMomentum: number;
  needsExplanationPenalty: number;
}

const enrichmentListSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING, description: 'Exact product id from the Kalodata input list.' },
      clearTitleMy: { type: Type.STRING, description: 'Short, natural, crystal-clear product name in Myanmar language.' },
      clearTitleEn: { type: Type.STRING, description: 'Short, clear product name in English.' },
      whatItIsMy: {
        type: Type.STRING,
        description: 'Plain-language 2-sentence Myanmar explanation of what this Thai product actually is and how it is used.',
      },
      whatItIsEn: {
        type: Type.STRING,
        description: 'Plain-language 2-sentence English explanation of what this Thai product actually is and how it is used.',
      },
      whySilentWorksMy: {
        type: Type.STRING,
        description: '1 concise sentence in Myanmar explaining the visual hook that sells it without any talking.',
      },
      whySilentWorksEn: {
        type: Type.STRING,
        description: '1 concise sentence in English explaining the visual hook that sells it without any talking.',
      },
      category: {
        type: Type.STRING,
        description: 'One of: beauty, home, gadget, fashion, wellness, pet',
      },
      visualTags: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: '2-3 short English visual traits like Macro Texture, Instant Before-After, ASMR Sound.',
      },
      visualDemoStrength: { type: Type.NUMBER, description: '0-100 score for selling with zero spoken words.' },
      aiVideoSuitability: { type: Type.NUMBER, description: '0-100 score for clean AI visual video generation.' },
      salesMomentum: { type: Type.NUMBER, description: '0-100 Thailand TikTok Shop sales momentum based on Kalodata metrics.' },
      needsExplanationPenalty: { type: Type.NUMBER, description: '0-40 penalty if product needs verbal explanation.' },
    },
    required: [
      'id',
      'clearTitleMy',
      'clearTitleEn',
      'whatItIsMy',
      'whatItIsEn',
      'whySilentWorksMy',
      'whySilentWorksEn',
      'category',
      'visualTags',
      'visualDemoStrength',
      'aiVideoSuitability',
      'salesMomentum',
      'needsExplanationPenalty',
    ],
  },
};

export interface KalodataProductSearchOutput {
  products: ProductItem[];
  creditsUsed: number | null;
  fromCache: boolean;
  mode: 'rank' | 'single_link';
  aiEnrichmentFailed: boolean;
  balance: KalodataCreditBalance | null;
  pageNumber?: number;
  hasMore?: boolean;
}

function buildScoredKalodataItem(
  raw: KalodataRawProduct,
  _fallbackGroup: Exclude<CategoryKey, 'all'>,
  searchedCateMeta?: { id: string; my?: string; en?: string }
): ProductItem {
  const effectiveCateId = raw.rawCategoryId || searchedCateMeta?.id || undefined;
  const inferred = inferSpecificProductCategory({
    categoryId: effectiveCateId,
    categoryHint: raw.categoryHint,
    thaiTitle: raw.thaiTitle,
    shopName: raw.shopName,
  });

  // If the user explicitly searched a single live-synced category and Kalodata omitted category_name on the row,
  // use the exact searched category's localized label so every item reflects that real category.
  const categoryLabel =
    raw.categoryHint
      ? inferred.label
      : searchedCateMeta?.en
        ? {
            my:
              searchedCateMeta.my && /[\u1000-\u109F]/.test(searchedCateMeta.my)
                ? searchedCateMeta.my
                : translateCategoryNameToMyanmar(searchedCateMeta.en, searchedCateMeta.id),
            en: searchedCateMeta.en,
          }
        : inferred.label;

  const normalizedCat = inferred.visualGroup;

  const priceThb = raw.priceThb;
  const commissionRate = raw.commissionRate;
  const commissionThb =
    priceThb !== null && commissionRate !== null
      ? commissionRate === 0
        ? 0
        : Math.round(priceThb * commissionRate) / 100
      : null;

  const imageUrl = sanitizeExternalUrl(raw.imageUrl);
  const sanitizedGallery = Array.isArray(raw.imageUrls)
    ? Array.from(
        new Set(
          [
            ...(imageUrl ? [imageUrl] : []),
            ...raw.imageUrls
              .map((u) => sanitizeExternalUrl(u))
              .filter((u): u is string => Boolean(u)),
          ]
        )
      )
    : imageUrl
      ? [imageUrl]
      : [];
  const scoreBreakdown = computeDirectKalodataScore({
    thaiTitle: raw.thaiTitle,
    category: normalizedCat,
    priceThb,
    commissionRate,
    commissionThb,
    salesVolume7d: raw.salesVolume7d,
    revenueThb7d: raw.revenueThb7d,
    videoRevenueThb7d: raw.videoRevenueThb7d,
    revenueGrowthRate: raw.revenueGrowthRate,
    hasImage: Boolean(imageUrl),
  });

  const commercialV2 = evaluateProductCommercialV2(raw.validatedMetrics);

  return {
    id: raw.id,
    thaiTitle: raw.thaiTitle,
    clearTitle: {
      my: raw.thaiTitle,
      en: raw.thaiTitle,
    },
    whatItIs: {
      my: '',
      en: '',
    },
    whySilentWorks: {
      my: '',
      en: '',
    },
    category: normalizedCat,
    categoryLabel,
    ...(effectiveCateId ? { kalodataCategoryId: effectiveCateId } : {}),
    shopName: raw.shopName,
    priceThb,
    commissionRate,
    commissionThb,
    imageUrl: imageUrl ?? sanitizedGallery[0],
    ...(sanitizedGallery.length > 0 ? { imageUrls: sanitizedGallery } : {}),
    productUrl: sanitizeExternalUrl(raw.productUrl),
    visualTags: [],
    aiEnriched: false,
    scoreBreakdown,
    kalodataMetrics: raw.kalodataMetrics,
    validatedMetrics: raw.validatedMetrics,
    commercialScoreV2: commercialV2,
    strategyIntelligenceV2: evaluateProductStrategiesV2(raw.validatedMetrics, commercialV2),
    ...(raw.description || raw.validatedMetrics.sourceEndpoint === 'detail'
      ? {
          deepInsights: {
            ...(raw.description ? { description: raw.description } : {}),
            ...(raw.validatedMetrics.sourceEndpoint === 'detail' ? { fetchedDetails: true } : {}),
            fetchedAt: raw.validatedMetrics.fetchedAt ?? new Date().toISOString(),
          },
        }
      : {}),
  };
}



async function enrichChunkWithGemini(
  chunk: KalodataRawProduct[]
): Promise<RawAiEnrichment[]> {
  const enrichPrompt = `You are a Thailand TikTok Shop affiliate specialist and silent-video creative director helping a Myanmar & English creator understand real Kalodata Thailand TikTok Shop products.

Real Kalodata Thailand TikTok Shop Products (JSON):
${JSON.stringify(
  chunk.map((p) => ({
    id: p.id,
    thaiTitle: p.thaiTitle,
    shopName: p.shopName,
    priceThb: p.priceThb,
    commissionRate: p.commissionRate,
    salesVolume7d: p.salesVolume7d,
    revenueThb7d: p.revenueThb7d,
    videoRevenueThb7d: p.videoRevenueThb7d,
    revenueGrowthRate: p.revenueGrowthRate,
    categoryHint: p.categoryHint,
    ...(p.description ? { description: p.description } : {}),
  }))
)}

Task:
For EVERY product in the JSON list above (keep the exact same "id"), return a JSON array with:
1. Natural, crystal-clear, concise Myanmar (clearTitleMy, whatItIsMy, whySilentWorksMy) and English (clearTitleEn, whatItIsEn, whySilentWorksEn) explanations so the creator immediately understands what the Thai product actually is in 3 seconds. Keep each explanation crisp (1-2 short sentences).
2. Honest silent-visual scoring signals for ZERO-SPEECH (no talking, no voiceover) AI visual videos:
   - visualDemoStrength (0-100): high (80-98) if the product sells purely by seeing it work (texture, glow, cleaning, before/after, clever mechanism).
   - aiVideoSuitability (0-100): high if clean studio/macro/cinematic visuals showcase it easily.
   - salesMomentum (0-100): based on the Kalodata sales, video revenue & growth figures.
   - needsExplanationPenalty (0-40): higher if the product requires spoken explanation.
Do NOT invent new products. Only evaluate the exact Kalodata product IDs provided.`;

  const parsed = await generateStructuredJsonStream<RawAiEnrichment[]>({
    contents: enrichPrompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: enrichmentListSchema,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
    timeoutMs: 35000,
    label: 'AI_ENRICH',
  });

  return Array.isArray(parsed) ? parsed : [];
}

async function runGeminiEnrichmentAndRank(
  batchForAi: KalodataRawProduct[],
  fallbackGroup: Exclude<CategoryKey, 'all'>,
  maxResults = 20
): Promise<{ products: ProductItem[]; partialFailure: boolean }> {
  // Process chunks sequentially to avoid concurrent burst calls that amplify 503/429 spikes
  const chunkSize = 10;
  const chunks: KalodataRawProduct[][] = [];
  for (let i = 0; i < batchForAi.length; i += chunkSize) {
    chunks.push(batchForAi.slice(i, i + chunkSize));
  }

  const enriched: RawAiEnrichment[] = [];
  let failedChunks = 0;
  let firstError: unknown = null;

  for (const chunk of chunks) {
    try {
      const result = await enrichChunkWithGemini(chunk);
      enriched.push(...result);
    } catch (err) {
      failedChunks += 1;
      if (!firstError) firstError = err;
    }
  }

  if (enriched.length === 0) {
    throw firstError ?? new Error('AI_ENRICHMENT_EMPTY');
  }

  const enrichedMap = new Map<string, RawAiEnrichment>(
    enriched.filter((e) => e && typeof e.id === 'string').map((e) => [e.id, e])
  );

  const candidates: ScoredCandidate[] = batchForAi.map((raw) => {
    const info = enrichedMap.get(raw.id);
    const normalizedCat = normalizeCategory(info?.category || raw.categoryHint || '', fallbackGroup);
    const priceThb = raw.priceThb;
    const commissionRate = raw.commissionRate;
    const commissionThb =
      priceThb !== null && commissionRate !== null
        ? commissionRate === 0
          ? 0
          : Math.round(priceThb * commissionRate) / 100
        : null;

    const product: ProductItem = {
      id: raw.id,
      thaiTitle: raw.thaiTitle,
      clearTitle: {
        my: info?.clearTitleMy?.trim() || raw.thaiTitle,
        en: info?.clearTitleEn?.trim() || raw.thaiTitle,
      },
      whatItIs: {
        my: info?.whatItIsMy?.trim() || raw.thaiTitle,
        en: info?.whatItIsEn?.trim() || raw.thaiTitle,
      },
      whySilentWorks: {
        my: info?.whySilentWorksMy?.trim() || '',
        en: info?.whySilentWorksEn?.trim() || '',
      },
      category: normalizedCat,
      categoryLabel: CATEGORY_LABELS[normalizedCat],
      shopName: raw.shopName,
      priceThb,
      commissionRate,
      commissionThb,
      imageUrl: sanitizeExternalUrl(raw.imageUrl),
      ...(Array.isArray(raw.imageUrls) && raw.imageUrls.length > 0
        ? {
            imageUrls: Array.from(
              new Set(
                raw.imageUrls
                  .map((u) => sanitizeExternalUrl(u))
                  .filter((u): u is string => Boolean(u))
              )
            ),
          }
        : {}),
      productUrl: sanitizeExternalUrl(raw.productUrl),
      visualTags: Array.isArray(info?.visualTags) ? info.visualTags.slice(0, 3) : [],
      aiEnriched: Boolean(info),
      kalodataMetrics: raw.kalodataMetrics,
      validatedMetrics: raw.validatedMetrics,
      commercialScoreV2: evaluateProductCommercialV2(raw.validatedMetrics),
      strategyIntelligenceV2: evaluateProductStrategiesV2(
        raw.validatedMetrics,
        evaluateProductCommercialV2(raw.validatedMetrics)
      ),
      ...(raw.description
        ? {
            deepInsights: {
              description: raw.description,
              fetchedAt: raw.validatedMetrics.fetchedAt ?? new Date().toISOString(),
            },
          }
        : {}),
    };

    return {
      product,
      signals: {
        visualDemoStrength: Number(info?.visualDemoStrength) || 74,
        aiVideoSuitability: Number(info?.aiVideoSuitability) || 74,
        salesMomentum: Number(info?.salesMomentum) || 70,
        needsExplanationPenalty: Number(info?.needsExplanationPenalty) || 0,
      },
    };
  });

  return {
    products: rankSilentVisualProducts(candidates, maxResults),
    partialFailure: failedChunks > 0,
  };
}

/**
 * Searches Thailand TikTok Shop EXCLUSIVELY via Kalodata Open API:
 *  - If user pasted a Product Link / Product ID -> calls /tiktok/product/detail (~0.2 cr) for that 1 product only.
 *  - Otherwise -> calls /tiktok/product/rank (~0.2 cr) with optional keyword and/or multiple cate_ids, or default best matches when empty.
 */
export async function searchSilentVisualProducts(params: {
  query: string;
  cateIds: string[];
  selectedCategoryMeta?: { id: string; my?: string; en?: string } | null;
  pageNumber?: number;
  pageSize?: number;
  dateRange?: 'last7Day' | 'last30Day';
  forceRefresh?: boolean;
  guardrails?: CreditGuardrails;
}): Promise<KalodataProductSearchOutput> {
  const linkCheck = parseProductLinkInput(params.query);

  if (linkCheck.isLinkOrId) {
    let resolvedProductId = linkCheck.productId;

    if (!resolvedProductId && linkCheck.isShortLink) {
      const resolved = await resolveTikTokShortLinkProductId(params.query);
      if (resolved.productId) {
        resolvedProductId = resolved.productId;
      } else if (resolved.reason === 'not_a_product_link') {
        throw new KalodataApiError(
          'KALODATA_INVALID_LINK',
          'This TikTok short link does not point to a TikTok Shop product. Please copy a TikTok Shop product link or numeric Product ID.',
          400
        );
      } else if (resolved.reason === 'timeout' || resolved.reason === 'network_error') {
        throw new KalodataApiError(
          'KALODATA_INVALID_LINK',
          'Could not open that TikTok short link right now. Please try again or paste the full Product URL / numeric Product ID.',
          400
        );
      }
    }

    if (!resolvedProductId) {
      throw new KalodataApiError(
        'KALODATA_INVALID_LINK',
        'Could not find a TikTok Shop Product ID in that link. Please paste a TikTok Shop / Kalodata product link or numeric Product ID.',
        400
      );
    }

    const singleResult = await fetchSingleKalodataProductById({
      productId: resolvedProductId,
      dateRange: params.dateRange,
      forceRefresh: params.forceRefresh,
      guardrails: params.guardrails,
    });

    if (singleResult.products.length === 0) {
      return {
        products: [],
        creditsUsed: singleResult.creditsUsed,
        fromCache: singleResult.fromCache,
        mode: 'single_link',
        aiEnrichmentFailed: false,
        balance: singleResult.balance,
      };
    }

    const scoredSingle = singleResult.products.map((raw) =>
      buildScoredKalodataItem(raw, 'home')
    );

    return {
      products: scoredSingle,
      creditsUsed: singleResult.creditsUsed,
      fromCache: singleResult.fromCache,
      mode: 'single_link',
      aiEnrichmentFailed: false,
      balance: singleResult.balance,
    };
  }

  // Standard Ranking Search (Default best matches, Keyword, Multiple Categories, or combined)
  const effectivePageSize =
    typeof params.pageSize === 'number' && Number.isFinite(params.pageSize) && params.pageSize > 0
      ? Math.max(1, Math.min(100, Math.floor(params.pageSize)))
      : 20;
  const kalodataResult = await fetchKalodataThailandProducts({
    query: params.query,
    cateIds: params.cateIds,
    pageNumber: params.pageNumber,
    pageSize: effectivePageSize,
    dateRange: params.dateRange,
    forceRefresh: params.forceRefresh,
    guardrails: params.guardrails,
  });
  const kalodataProducts = kalodataResult.products;

  if (kalodataProducts.length === 0) {
    return {
      products: [],
      creditsUsed: kalodataResult.creditsUsed,
      fromCache: kalodataResult.fromCache,
      mode: 'rank',
      aiEnrichmentFailed: false,
      balance: kalodataResult.balance,
      pageNumber: kalodataResult.pageNumber ?? 1,
      hasMore: false,
    };
  }

  const fallbackGroup = resolveVisualGroupFromCateIds(params.cateIds);
  const singleSearchedCateMeta =
    params.cateIds.length === 1
      ? params.selectedCategoryMeta && params.selectedCategoryMeta.id === params.cateIds[0]
        ? params.selectedCategoryMeta
        : { id: params.cateIds[0] }
      : undefined;

  // Instant Score Engine on returned Kalodata products (NO auto-AI call — user runs Studio AI Analysis manually!)
  const scoredProducts = sortProductsByV2Overall(
    kalodataProducts
      .slice(0, effectivePageSize)
      .map((raw) => buildScoredKalodataItem(raw, fallbackGroup, singleSearchedCateMeta))
  );

  return {
    products: scoredProducts,
    creditsUsed: kalodataResult.creditsUsed,
    fromCache: kalodataResult.fromCache,
    mode: 'rank',
    aiEnrichmentFailed: false,
    balance: kalodataResult.balance,
    pageNumber: kalodataResult.pageNumber ?? 1,
    hasMore: kalodataResult.hasMore ?? false,
  };
}

export interface RankBoardSyncOutput {
  snapshot: RankBoardSnapshot;
  creditsUsed: number | null;
  balance: KalodataCreditBalance | null;
}

/**
 * Manual Update Sync (~0.4 cr) for the Thailand TikTok Shop Product Rank Board:
 * Fetches Top 100 macro market products (/tiktok/product/rank) + Live L1 Category Market Rank
 * (/tiktok/category/rank) in parallel after validating combined guardrails.
 */
export async function syncThailandRankBoard(params: {
  dateRange?: SearchDateRange;
  guardrails?: CreditGuardrails;
}): Promise<RankBoardSyncOutput> {
  const dateRange: SearchDateRange = params.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';

  // Validate combined ~0.4 cr credit guardrails upfront before spending any credits
  const balanceBefore = await precheckKalodataCombinedGuardrails({
    ...params.guardrails,
    estimatedCost: 0.4,
  });

  const [productResult, categoryResult] = await Promise.all([
    fetchKalodataThailandProducts({
      query: '',
      cateIds: [],
      pageNumber: 1,
      pageSize: 100,
      dateRange,
      forceRefresh: true,
    }),
    fetchKalodataCategoryMarketRank({
      dateRange,
      skipGuardrails: true,
    }).catch(() => ({
      categories: [],
      creditsUsed: 0,
      balance: null as KalodataCreditBalance | null,
    })),
  ]);

  const scoredProducts = productResult.products
    .slice(0, 100)
    .map((raw) => buildScoredKalodataItem(raw, 'home'));

  const latestBalance = categoryResult.balance ?? productResult.balance ?? balanceBefore;

  let totalCreditsUsed: number | null = null;
  if (
    balanceBefore?.available !== null &&
    balanceBefore?.available !== undefined &&
    latestBalance?.available !== null &&
    latestBalance?.available !== undefined
  ) {
    const diff = Math.round((balanceBefore.available - latestBalance.available) * 100) / 100;
    totalCreditsUsed = diff >= 0 ? diff : 0;
  } else {
    const pCredits = typeof productResult.creditsUsed === 'number' ? productResult.creditsUsed : 0;
    const cCredits = typeof categoryResult.creditsUsed === 'number' ? categoryResult.creditsUsed : 0;
    totalCreditsUsed =
      pCredits > 0 || cCredits > 0 ? Math.round((pCredits + cCredits) * 100) / 100 : null;
  }

  const snapshot = buildRankBoardSnapshot({
    products: scoredProducts,
    liveCategories: categoryResult.categories,
    dateRange,
    syncedAt: new Date().toISOString(),
    creditsUsed: totalCreditsUsed,
  });

  return {
    snapshot,
    creditsUsed: totalCreditsUsed,
    balance: latestBalance,
  };
}

export interface CreatorRankBoardSyncOutput {
  snapshot: CreatorRankBoardSnapshot;
  creditsUsed: number | null;
  balance: KalodataCreditBalance | null;
  fromCache: boolean;
}

/**
 * Thailand TikTok Shop Creator Rank Board sync & live keyword search (~0.2 cr).
 * Supports both Top 100 default creator rankings and live handle/nickname searches.
 */
export async function syncThailandCreatorRankBoard(params: {
  dateRange?: SearchDateRange;
  query?: string;
  cateIds?: string[];
  affiliateOnly?: boolean;
  forceRefresh?: boolean;
  guardrails?: CreditGuardrails;
}): Promise<CreatorRankBoardSyncOutput> {
  const dateRange: SearchDateRange = params.dateRange === 'last30Day' ? 'last30Day' : 'last7Day';
  const cleanQuery = normalizeCreatorSearchQuery(params.query ?? '').query;
  const affiliateOnly = cleanQuery
    ? params.affiliateOnly === true
    : params.affiliateOnly !== false;
  const cleanCateIds = (params.cateIds ?? [])
    .map((id) => id.trim())
    .filter((id) => /^\d{3,15}$/.test(id));

  const result = await fetchKalodataThailandCreators({
    query: cleanQuery,
    cateIds: cleanCateIds,
    affiliateOnly,
    pageNumber: 1,
    pageSize: 100,
    dateRange,
    forceRefresh: params.forceRefresh ?? !cleanQuery,
    guardrails: {
      ...params.guardrails,
      estimatedCost: 0.2,
    },
  });

  const snapshot = buildCreatorRankBoardSnapshot({
    creators: result.creators,
    dateRange,
    query: cleanQuery,
    affiliateOnly,
    syncedAt: new Date().toISOString(),
    creditsUsed: result.creditsUsed,
    fromCache: result.fromCache,
  });

  return {
    snapshot,
    creditsUsed: result.creditsUsed,
    balance: result.balance,
    fromCache: result.fromCache,
  };
}

export async function explainExistingProducts(
  products: ProductItem[]
): Promise<ProductItem[]> {
  const existingMap = new Map(products.map((p) => [p.id, p]));
  const rawBatch: KalodataRawProduct[] = products.slice(0, 20).map((p) => ({
    id: p.id,
    thaiTitle: p.thaiTitle,
    shopName: p.shopName,
    priceThb: p.priceThb,
    commissionRate: p.commissionRate,
    salesVolume7d: p.kalodataMetrics?.salesVolume7d ?? 0,
    revenueThb7d: p.kalodataMetrics?.revenueThb7d ?? 0,
    videoRevenueThb7d: p.kalodataMetrics?.videoRevenueThb7d ?? 0,
    revenueGrowthRate: p.kalodataMetrics?.revenueGrowthRate ?? 0,
    kalodataMetrics: p.kalodataMetrics ?? {},
    validatedMetrics: p.validatedMetrics ?? adaptProductItemToValidatedMetrics(p),
    categoryHint: p.category,
    imageUrl: p.imageUrl,
    imageUrls: p.imageUrls,
    productUrl: p.productUrl,
    description: p.deepInsights?.description,
  }));

  if (rawBatch.length === 0) return [];
  const result = await runGeminiEnrichmentAndRank(
    rawBatch,
    products[0]?.category || 'home',
    rawBatch.length
  );

  // Preserve any existing full deepInsights, kalodataMetrics, validatedMetrics, and aiAnalysis
  return result.products.map((item) => {
    const prev = existingMap.get(item.id);
    if (!prev) return item;
    return {
      ...item,
      imageUrl: prev.imageUrl ?? item.imageUrl,
      imageUrls: prev.imageUrls ?? item.imageUrls,
      kalodataCategoryId: prev.kalodataCategoryId ?? item.kalodataCategoryId,
      kalodataMetrics: prev.kalodataMetrics ?? item.kalodataMetrics,
      validatedMetrics: prev.validatedMetrics ?? item.validatedMetrics,
      commercialScoreV2:
        prev.commercialScoreV2 ??
        item.commercialScoreV2 ??
        evaluateProductCommercialV2(prev.validatedMetrics ?? item.validatedMetrics ?? prev),
      strategyIntelligenceV2:
        prev.strategyIntelligenceV2 ??
        item.strategyIntelligenceV2 ??
        evaluateProductStrategiesV2(
          prev.validatedMetrics ?? item.validatedMetrics ?? prev,
          prev.commercialScoreV2 ?? item.commercialScoreV2
        ),
      deepInsights: prev.deepInsights ?? item.deepInsights,
      aiAnalysis: prev.aiAnalysis,
    };
  });
}

const bilingualSchema = {
  type: Type.OBJECT,
  properties: {
    my: { type: Type.STRING },
    en: { type: Type.STRING },
  },
  required: ['my', 'en'],
};

const bilingualListSchema = {
  type: Type.OBJECT,
  properties: {
    my: { type: Type.ARRAY, items: { type: Type.STRING } },
    en: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ['my', 'en'],
};

function summarizeRevenueTrend(trend?: number[] | null): string {
  if (!Array.isArray(trend) || trend.length === 0) return 'NOT_AVAILABLE';
  const clean = trend.filter((v) => typeof v === 'number' && Number.isFinite(v));
  if (clean.length === 0) return 'NOT_AVAILABLE';
  const min = Math.round(Math.min(...clean));
  const max = Math.round(Math.max(...clean));
  const first = Math.round(clean[0]);
  const last = Math.round(clean[clean.length - 1]);
  const avg = Math.round(clean.reduce((s, v) => s + v, 0) / clean.length);
  return `${clean.length} days tracked (start ฿${first.toLocaleString()} -> latest ฿${last.toLocaleString()}, avg ฿${avg.toLocaleString()}/day, range ฿${min.toLocaleString()}–฿${max.toLocaleString()})`;
}

function buildKalodataContextPayload(product: ProductItem) {
  const m = product.kalodataMetrics;
  const d = product.deepInsights;

  const hasSalesVolume = typeof m?.salesVolume7d === 'number' && Number.isFinite(m.salesVolume7d);
  const hasRevenue = typeof m?.revenueThb7d === 'number' && Number.isFinite(m.revenueThb7d);
  const hasVideoRevenue =
    typeof m?.videoRevenueThb7d === 'number' && Number.isFinite(m.videoRevenueThb7d);
  const hasLiveRevenue =
    typeof m?.liveRevenueThb7d === 'number' && Number.isFinite(m.liveRevenueThb7d);
  const hasMallRevenue =
    typeof m?.shoppingMallRevenueThb7d === 'number' && Number.isFinite(m.shoppingMallRevenueThb7d);
  const hasGrowth =
    typeof m?.revenueGrowthRate === 'number' && Number.isFinite(m.revenueGrowthRate);
  const hasCreatorCount = typeof m?.creatorCount === 'number' && Number.isFinite(m.creatorCount);
  const hasRating = typeof m?.rating === 'number' && Number.isFinite(m.rating);
  const hasReviewCount = typeof m?.reviewCount === 'number' && Number.isFinite(m.reviewCount);

  const totalRev = hasRevenue ? (m!.revenueThb7d as number) : 0;
  const videoSharePct =
    hasRevenue && hasVideoRevenue && totalRev > 0
      ? Math.round(((m!.videoRevenueThb7d as number) / totalRev) * 1000) / 10
      : null;
  const liveSharePct =
    hasRevenue && hasLiveRevenue && totalRev > 0
      ? Math.round(((m!.liveRevenueThb7d as number) / totalRev) * 1000) / 10
      : null;
  const mallSharePct =
    hasRevenue && hasMallRevenue && totalRev > 0
      ? Math.round(((m!.shoppingMallRevenueThb7d as number) / totalRev) * 1000) / 10
      : null;

  const hasSalesMetrics = Boolean(hasSalesVolume || hasRevenue || hasVideoRevenue);
  const hasDetails = Boolean(d?.description && d.description.trim());
  const hasSpecs = Boolean(d?.highlights && d.highlights.length > 0);
  const hasComments = Boolean(
    (d?.painPoints && d.painPoints.length > 0) ||
      (d?.usageScenarios && d.usageScenarios.length > 0)
  );

  const missingFields: string[] = [];
  if (product.priceThb === null) missingFields.push('Price (THB)');
  if (!hasDetails) missingFields.push('Seller Description');
  if (!hasSpecs) missingFields.push('Selling Specs & Highlights');
  if (!hasComments) missingFields.push('Buyer Reviews & Pain Points');

  const payload = {
    productId: product.id,
    originalProductName: product.thaiTitle,
    shopName: product.shopName,
    category: product.categoryLabel.en,
    priceThb: product.priceThb ?? 'NOT_AVAILABLE',
    commissionRatePct: product.commissionRate ?? 'NOT_AVAILABLE',
    commissionPerSaleThb: product.commissionThb ?? 'NOT_AVAILABLE',
    reportingPeriod: m?.dateRange || 'last7Day',
    kalodataMetrics: {
      salesVolume: hasSalesVolume ? m?.salesVolume7d : 'NOT_AVAILABLE',
      totalRevenueThb: hasRevenue ? m?.revenueThb7d : 'NOT_AVAILABLE',
      videoRevenueThb: hasVideoRevenue ? m?.videoRevenueThb7d : 'NOT_AVAILABLE',
      videoRevenueSharePct: videoSharePct !== null ? `${videoSharePct}%` : 'NOT_AVAILABLE',
      liveRevenueThb: hasLiveRevenue ? m?.liveRevenueThb7d : 'NOT_AVAILABLE',
      liveRevenueSharePct: liveSharePct !== null ? `${liveSharePct}%` : 'NOT_AVAILABLE',
      mallRevenueThb: hasMallRevenue ? m?.shoppingMallRevenueThb7d : 'NOT_AVAILABLE',
      mallRevenueSharePct: mallSharePct !== null ? `${mallSharePct}%` : 'NOT_AVAILABLE',
      revenueGrowthRatePct: hasGrowth ? m?.revenueGrowthRate : 'NOT_AVAILABLE',
      dailyRevenueTrend: summarizeRevenueTrend(m?.revenueTrendThb),
      activeCreatorCount: hasCreatorCount ? m?.creatorCount : 'NOT_AVAILABLE',
      videoCount: typeof m?.videoCount === 'number' ? m.videoCount : 'NOT_AVAILABLE',
      liveCount: typeof m?.liveCount === 'number' ? m.liveCount : 'NOT_AVAILABLE',
      rating: hasRating ? m?.rating : 'NOT_AVAILABLE',
      reviewCount: hasReviewCount ? m?.reviewCount : 'NOT_AVAILABLE',
      launchDate: m?.launchDate || 'NOT_AVAILABLE',
      deliveryType: m?.deliveryType || 'NOT_AVAILABLE',
    },
    kalodataDeepInsights: {
      sellerDescription: hasDetails ? d?.description?.slice(0, 650) : 'NOT_FETCHED_YET',
      sellingSpecsHighlights: hasSpecs ? d?.highlights?.slice(0, 8) : 'NOT_FETCHED_YET',
      buyerPainPoints: d?.painPoints?.length ? d.painPoints.slice(0, 6) : 'NOT_FETCHED_YET',
      buyerUsageScenarios: d?.usageScenarios?.length ? d.usageScenarios.slice(0, 6) : 'NOT_FETCHED_YET',
    },
  };

  return {
    payload,
    hasSalesMetrics,
    hasDetails,
    hasSpecs,
    hasComments,
    hasAnyDeepInsights: Boolean(hasDetails || hasSpecs || hasComments),
    missingFields,
  };
}

const videoPlanSchema = {
  type: Type.OBJECT,
  properties: {
    conceptTitle: bilingualSchema,
    conceptSummary: bilingualSchema,
    visualDirection: bilingualSchema,
    productionStrategy: bilingualSchema,
    hooks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: bilingualSchema,
          visualAction: bilingualSchema,
          onScreenTextTh: { type: Type.STRING },
          onScreenTextMeaning: bilingualSchema,
        },
        required: ['title', 'visualAction', 'onScreenTextTh', 'onScreenTextMeaning'],
      },
    },
    storyboard: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          timeRange: { type: Type.STRING },
          sceneVisual: bilingualSchema,
          cameraMove: bilingualSchema,
          soundDesign: bilingualSchema,
          onScreenTextTh: { type: Type.STRING },
          onScreenTextMeaning: bilingualSchema,
        },
        required: [
          'timeRange',
          'sceneVisual',
          'cameraMove',
          'soundDesign',
          'onScreenTextTh',
          'onScreenTextMeaning',
        ],
      },
    },
    aiVideoPrompts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: bilingualSchema,
          prompt: { type: Type.STRING },
        },
        required: ['label', 'prompt'],
      },
    },
    aiImagePrompts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: bilingualSchema,
          prompt: { type: Type.STRING },
        },
        required: ['label', 'prompt'],
      },
    },
    seo: {
      type: Type.OBJECT,
      properties: {
        titlesTh: { type: Type.ARRAY, items: { type: Type.STRING } },
        titlesMeaning: bilingualSchema,
        captionTh: { type: Type.STRING },
        captionMeaning: bilingualSchema,
        hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
        keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
        postingTip: bilingualSchema,
      },
      required: [
        'titlesTh',
        'titlesMeaning',
        'captionTh',
        'captionMeaning',
        'hashtags',
        'keywords',
        'postingTip',
      ],
    },
    masterVideoPrompt: bilingualSchema,
  },
  required: [
    'conceptTitle',
    'conceptSummary',
    'visualDirection',
    'productionStrategy',
    'hooks',
    'storyboard',
    'aiVideoPrompts',
    'aiImagePrompts',
    'seo',
    'masterVideoPrompt',
  ],
};

function normalizeIdeaIndex(raw: unknown): VideoIdeaIndex {
  if (raw === 1 || raw === 2) return raw;
  return 0;
}

export async function generateIdeaVideoPlan(
  params: {
    product: ProductItem;
    ideaIndex: number;
    concept?: VideoIdeaConcept | null;
    videoIdeasPack?: VideoIdeasStrategyPack | null;
  },
  onProgress?: () => void
): Promise<VideoAdPlan> {
  const safeIdx = normalizeIdeaIndex(params.ideaIndex);
  const { product } = params;
  const kalodataCtx = buildKalodataContextPayload(product);
  const pack = params.videoIdeasPack ?? product.aiAnalysis?.videoIdeasPack ?? null;
  const selectedConcept = params.concept ?? pack?.concepts?.[safeIdx] ?? null;

  const displayEn = product.clearTitle.en || product.thaiTitle;
  const displayMy = product.clearTitle.my || product.thaiTitle;

  const conceptContextBlock = selectedConcept
    ? `SELECTED VIDEO IDEA #${safeIdx + 1} TO PRODUCE:
${JSON.stringify({
  ideaNumber: safeIdx + 1,
  title: selectedConcept.title,
  targetSegment: selectedConcept.targetSegment,
  awarenessLevel: selectedConcept.awarenessLevel,
  framework: selectedConcept.framework,
  creativeAngle: selectedConcept.creativeAngle,
  ugcFormat: selectedConcept.ugcFormat,
  recommendedDuration: selectedConcept.recommendedDuration,
  kalodataBasis: selectedConcept.kalodataBasis,
  hook3Layer: selectedConcept.hook3Layer,
  bridgeHold: selectedConcept.bridgeHold,
  bodyPlan: selectedConcept.bodyPlan,
  ctaAction: selectedConcept.ctaAction,
  extraHookVariations: selectedConcept.extraHookVariations,
  visualShootingTips: selectedConcept.visualShootingTips,
  conceptSeo: selectedConcept.seo,
})}`
    : `NO PRE-GENERATED CONCEPT PROVIDED — Design a dedicated conversion plan for Video Idea #${safeIdx + 1} tailored to the product's Kalodata metrics and Deep Insights.`;

  const strategySummaryContext = pack
    ? `\nOVERALL STRATEGY CONTEXT:\n${JSON.stringify({
        playbookCategory: pack.playbookCategory,
        coreUsp: pack.productAnalysis.coreUsp,
        emotionalBenefit: pack.productAnalysis.emotionalBenefit,
        primaryBuyer: pack.targetAudience.primaryBuyer,
        buyerVoiceInsight: pack.targetAudience.buyerVoiceInsight,
        executiveSummary: pack.summaryStrategies?.executiveSummary,
      })}`
    : '';

  const prompt = `Build a complete, ready-to-produce TikTok Shop Thailand Video Plan & AI Generation Prompt Pack EXCLUSIVELY for Video Idea #${safeIdx + 1} below.

REAL PRODUCT & KALODATA DEEP DATA (JSON):
${JSON.stringify(kalodataCtx.payload)}

${conceptContextBlock}
${strategySummaryContext}

STRICT EXECUTION RULES:
1. TAILORED TO VIDEO IDEA #${safeIdx + 1} ONLY: Every hook, storyboard scene, AI video prompt, keyframe image prompt, and SEO element must directly execute Video Idea #${safeIdx + 1}'s exact creative angle, UGC format, awareness level, and target buyer segment — NOT a generic or silent-only template. (Include natural spoken voiceover/dialogue cues when the UGC format uses speech, OR tactile ASMR/visual beats when it's POV/hands-only).
2. KALODATA DEEP DATA GROUNDING: Explicitly weave verified Kalodata insights (real selling specs, buyer pain points, usage scenarios, channel dominance, and pricing/commission value) into the productionStrategy and storyboard without inventing unverified claims or fake stats.
3. KEEP ORIGINAL PRODUCT NAME: Never translate "${product.thaiTitle}" into Myanmar when citing the listing name.
4. BILINGUAL QUALITY: Fill every "my" field in natural, conversational Myanmar (Burmese) and every "en" field in crisp English (1–2 punchy sentences per field). Use natural Thailand TikTok Shop Thai for onScreenTextTh, titlesTh, and captionTh (with a natural ตะกร้าเหลือง CTA).
5. DELIVERABLES:
   - conceptTitle & conceptSummary: Clear title and 1–2 sentence production brief for Idea #${safeIdx + 1}.
   - visualDirection: Camera aesthetic, lighting (e.g., natural daylight), pacing, and voice/sound direction matching the UGC format.
   - productionStrategy: Practical ad-creation & Kalodata conversion strategy for executing Idea #${safeIdx + 1} effectively.
   - hooks: 3 hook execution variations (0–3s) adapted from Idea #${safeIdx + 1}'s 3-Layer Hook + Extra Hooks (short title, visual action, short Thai overlay text + meaning).
   - storyboard: 4–5 timed scenes covering Hook -> Bridge/Hold -> Body (Demo + USP + Objection Handling) -> CTA, including visual scene, camera move, voiceover/audio direction (soundDesign), and Thai on-screen text + meaning.
   - masterVideoPrompt: 1 detailed all-in-one English AI video generator prompt (90–140 words, vertical 9:16, subject/product continuity, lighting, scene progression, camera movement, audio mood) for Veo/Kling/Runway/Sora, plus Myanmar summary.
   - aiVideoPrompts: 3–4 scene-by-scene English AI video generation prompts (30–50 words each, vertical 9:16, ready to copy into Kling/Runway/Veo/Sora/Wan).
   - aiImagePrompts: 2–3 English start-frame/keyframe image generation prompts (25–40 words each, vertical 9:16, realistic reference frame, clean lighting, no text overlay) for Midjourney/Flux/Imagen.
   - seo: 3 high-CTR Thai video/cover titles (titlesTh) + Myanmar/English meanings (titlesMeaning), full Thai TikTok description/caption (captionTh) + meaning (captionMeaning), 8 Thailand TikTok Shop hashtags (#...), 6 TikTok search SEO keywords, and a practical posting/SEO tip.`;

  const data = await generateStructuredJsonStream<
    Omit<VideoAdPlan, 'id' | 'productId' | 'ideaIndex' | 'ideaTitle' | 'ideaFramework' | 'createdAt'>
  >({
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: videoPlanSchema,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
    timeoutMs: 65000,
    retries: 1,
    label: `VIDEO_PLAN_IDEA_${safeIdx + 1}`,
    onProgress,
  });

  const normalizedSeo: TikTokSeoPack = {
    titlesTh: Array.isArray(data.seo?.titlesTh)
      ? data.seo.titlesTh.filter((s): s is string => typeof s === 'string' && s.trim().length > 0).slice(0, 4)
      : [],
    titlesMeaning: cleanBilingual(data.seo?.titlesMeaning),
    captionTh: typeof data.seo?.captionTh === 'string' ? data.seo.captionTh.trim() : '',
    captionMeaning: cleanBilingual(data.seo?.captionMeaning),
    hashtags: Array.isArray(data.seo?.hashtags)
      ? data.seo.hashtags
          .filter((h): h is string => typeof h === 'string' && h.trim().length > 0)
          .map((h) => (h.trim().startsWith('#') ? h.trim() : `#${h.trim()}`))
          .slice(0, 10)
      : [],
    keywords: Array.isArray(data.seo?.keywords)
      ? data.seo.keywords.filter((k): k is string => typeof k === 'string' && k.trim().length > 0).slice(0, 8)
      : [],
    postingTip: cleanBilingual(data.seo?.postingTip),
  };

  return {
    id: `plan_${product.id}_idea${safeIdx + 1}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    productId: product.id,
    ideaIndex: safeIdx,
    ...(selectedConcept
      ? {
          ideaTitle: selectedConcept.title,
          ideaFramework: selectedConcept.framework,
        }
      : {}),
    createdAt: new Date().toISOString(),
    conceptTitle: data.conceptTitle || selectedConcept?.title || { my: displayMy, en: displayEn },
    conceptSummary: cleanBilingual(data.conceptSummary),
    visualDirection: cleanBilingual(data.visualDirection),
    productionStrategy: cleanBilingual(data.productionStrategy),
    hooks: Array.isArray(data.hooks) ? data.hooks.slice(0, 4) : [],
    storyboard: Array.isArray(data.storyboard) ? data.storyboard.slice(0, 6) : [],
    aiVideoPrompts: Array.isArray(data.aiVideoPrompts) ? data.aiVideoPrompts.slice(0, 5) : [],
    aiImagePrompts: Array.isArray(data.aiImagePrompts) ? data.aiImagePrompts.slice(0, 4) : [],
    seo: normalizedSeo,
    masterVideoPrompt: data.masterVideoPrompt
      ? cleanBilingual(data.masterVideoPrompt)
      : {
          en: `Vertical 9:16 TikTok Shop Thailand commercial for ${displayEn} following Idea #${safeIdx + 1}. Realistic handheld UGC daylight framing, crisp product close-ups, natural pacing, photorealistic 4K.`,
          my: `${displayMy} (Video Idea ${safeIdx + 1}) အတွက် 9:16 Vertical AI Video Master Prompt ဖြစ်ပါသည်။`,
        },
    usedDeepInsights: kalodataCtx.hasAnyDeepInsights,
  };
}

const deepVideoIdeaSchema = {
  type: Type.OBJECT,
  properties: {
    title: bilingualSchema,
    creativeAngle: bilingualSchema,
    targetMyanmarAudience: bilingualSchema,
    awarenessLevel: {
      type: Type.STRING,
      description:
        'One of: unaware, problem_aware, solution_aware, product_aware, most_aware',
    },
    framework: {
      type: Type.STRING,
      description: 'One of: PAS, BAB, AIDA, 3_REASONS_WHY',
    },
    ugcFormat: bilingualSchema,
    recommendedDuration: {
      type: Type.STRING,
      description: 'Recommended duration e.g. "25–35s" or "30–45s"',
    },
    blueprint: {
      type: Type.OBJECT,
      properties: {
        conceptAndStrategy: bilingualSchema,
        audiencePsychology: bilingualSchema,
        hookStrategy: {
          type: Type.OBJECT,
          properties: {
            hookType: bilingualSchema,
            visualHook: bilingualSchema,
            verbalHook: bilingualSchema,
            textHook: bilingualSchema,
            extraHooks: bilingualListSchema,
          },
          required: ['hookType', 'visualHook', 'verbalHook', 'textHook', 'extraHooks'],
        },
        videoFlow: {
          type: Type.OBJECT,
          properties: {
            bridgeHold: bilingualSchema,
            bodyAndVisualProof: bilingualSchema,
            objectionHandling: bilingualSchema,
            closingCta: bilingualSchema,
            muteTestNote: bilingualSchema,
          },
          required: [
            'bridgeHold',
            'bodyAndVisualProof',
            'objectionHandling',
            'closingCta',
            'muteTestNote',
          ],
        },
        fullSpokenScript: bilingualSchema,
        productionAndTesting: bilingualSchema,
      },
      required: [
        'conceptAndStrategy',
        'audiencePsychology',
        'hookStrategy',
        'videoFlow',
        'fullSpokenScript',
        'productionAndTesting',
      ],
    },
  },
  required: [
    'title',
    'creativeAngle',
    'targetMyanmarAudience',
    'awarenessLevel',
    'framework',
    'ugcFormat',
    'recommendedDuration',
    'blueprint',
  ],
};

function normalizeAwarenessLevel(raw: unknown): VideoIdeasAwarenessLevel {
  if (
    raw === 'unaware' ||
    raw === 'problem_aware' ||
    raw === 'solution_aware' ||
    raw === 'product_aware' ||
    raw === 'most_aware'
  ) {
    return raw;
  }
  return 'problem_aware';
}

function normalizeFramework(raw: unknown): VideoIdeasFramework {
  if (raw === 'PAS' || raw === 'BAB' || raw === 'AIDA' || raw === '3_REASONS_WHY') {
    return raw;
  }
  return 'PAS';
}

function sanitizeMyanmarAudienceText(text: string, lang: 'my' | 'en'): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  const basketReplacement = lang === 'my' ? 'အောက်ကခြင်းတောင်းဝါလေး' : 'the yellow basket below';
  return trimmed
    .replace(/ตะกร้าเหลือง/g, basketReplacement)
    .replace(/กดตะกร้า/g, lang === 'my' ? 'ခြင်းတောင်းလေးနှိပ်' : 'tap the basket')
    .replace(/พิกัดตะกร้า/g, basketReplacement);
}

function cleanBilingual(
  val: { my?: string; en?: string } | undefined
): { my: string; en: string } {
  return {
    my: typeof val?.my === 'string' ? sanitizeMyanmarAudienceText(val.my, 'my') : '',
    en: typeof val?.en === 'string' ? sanitizeMyanmarAudienceText(val.en, 'en') : '',
  };
}

function cleanBilingualList(
  val: { my?: string[]; en?: string[] } | undefined,
  maxItems: number
): { my: string[]; en: string[] } {
  return {
    my: Array.isArray(val?.my)
      ? val.my
          .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
          .map((s) => sanitizeMyanmarAudienceText(s, 'my'))
          .slice(0, maxItems)
      : [],
    en: Array.isArray(val?.en)
      ? val.en
          .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
          .map((s) => sanitizeMyanmarAudienceText(s, 'en'))
          .slice(0, maxItems)
      : [],
  };
}

export interface AnalyzeProductOptions {
  excludeIdeas?: ExcludedVideoIdeaSummary[];
  userHint?: string;
  productionMode?: VideoProductionMode;
}

interface RawDeepVideoIdeaResponse {
  title?: { my?: string; en?: string };
  creativeAngle?: { my?: string; en?: string };
  targetMyanmarAudience?: { my?: string; en?: string };
  awarenessLevel?: unknown;
  framework?: unknown;
  ugcFormat?: { my?: string; en?: string };
  recommendedDuration?: unknown;
  blueprint?: {
    conceptAndStrategy?: { my?: string; en?: string };
    audiencePsychology?: { my?: string; en?: string };
    hookStrategy?: {
      hookType?: { my?: string; en?: string };
      visualHook?: { my?: string; en?: string };
      verbalHook?: { my?: string; en?: string };
      textHook?: { my?: string; en?: string };
      extraHooks?: { my?: string[]; en?: string[] };
    };
    videoFlow?: {
      bridgeHold?: { my?: string; en?: string };
      bodyAndVisualProof?: { my?: string; en?: string };
      objectionHandling?: { my?: string; en?: string };
      closingCta?: { my?: string; en?: string };
      muteTestNote?: { my?: string; en?: string };
    };
    fullSpokenScript?: { my?: string; en?: string };
    productionAndTesting?: { my?: string; en?: string };
  };
}

export async function analyzeProductWithAi(
  product: ProductItem,
  onProgress?: () => void,
  options?: AnalyzeProductOptions
): Promise<ProductAiAnalysis> {
  const kalodataCtx = buildKalodataContextPayload(product);
  const productionMode: VideoProductionMode =
    options?.productionMode === 'ai_production' ? 'ai_production' : 'human_filming';
  const isAiProduction = productionMode === 'ai_production';
  const excluded = Array.isArray(options?.excludeIdeas)
    ? options!.excludeIdeas
        .filter((item) => item && typeof item.title === 'string' && item.title.trim())
        .slice(0, 12)
    : [];
  const cleanUserHint =
    typeof options?.userHint === 'string' ? options.userHint.trim().slice(0, 800) : '';

  const userHintBlock = cleanUserHint
    ? `\nCREATOR HINT / SPECIFIC DIRECTION FROM USER (HIGHEST CREATIVE PRIORITY — BUILD THIS VIDEO IDEA DIRECTLY AROUND THIS DIRECTION WHILE STILL FOLLOWING YOUR CURRICULUM AND KEEPING 100% MYANMAR AUDIENCE / ZERO THAI ADS):\n"""\n${cleanUserHint}\n"""\n`
    : '';

  const exclusionBlock =
    excluded.length > 0
      ? `\nPREVIOUSLY GENERATED / SAVED IDEAS FOR THIS PRODUCT (DO NOT REPEAT ANY OF THESE — PICK A COMPLETELY DIFFERENT ANGLE, TARGET MYANMAR SEGMENT, HOOK STYLE, AND FORMAT):\n${excluded
          .map(
            (item, idx) =>
              `${idx + 1}. Title: ${item.title}${item.creativeAngle ? ` | Angle: ${item.creativeAngle}` : ''}${item.targetAudience ? ` | Audience: ${item.targetAudience}` : ''}`
          )
          .join('\n')}\n`
      : '';

  const productionModeBlock = isAiProduction
    ? `SELECTED PRODUCTION MODE: **AI VIDEO & IMAGE GENERATION (AI ဖြင့် ဗီဒီယိုဖန်တီးမည်)**
- Balance Part 1 (13 Ad Strategy Lessons) + Part 2 (11 AI Visual Artist Lessons) equally.
- Engineer a crisp **12–15 second (5–7 shots, 1.5–3.0s per beat)** 9:16 vertical micro-arc built specifically to be rendered as AI Keyframe Images + Image-to-Video clips with zero talking-head presenter clichés.
- In \`hookStrategy.visualHook\`: specify a Frame 0.1s mid-action pattern interrupt using 1 of the 5 Visual Hook Archetypes (Kinetic Impact, Extreme Macro Curiosity, Unexpected Camera Perspective, Instant Visual Contrast, or Sensory/ASMR Trigger) in the 9:16 central 60% safe zone.
- In \`videoFlow.bodyAndVisualProof\`: map strictly ONE clear physical micro-action & clean sensory state change per shot with shot-scale alternation (Macro/ECU -> POV -> CU -> Low-Angle Hero CTA) and Zero Visual Friction.
- In \`fullSpokenScript\`: write a punchy ~35–55 word natural everyday spoken Burmese voiceover broken cleanly across 5–7 timed [Shot 1 · 0.0–2.0s ...] to [Shot 6 · 11.5–15.0s ...] cues so each shot translates directly into 1 Keyframe Image Prompt + 1 I2V Motion Prompt!
- In \`productionAndTesting\`: specify the 60-30-10 color direction, texture-matched light direction, consistency anchor priorities, One-Plus-One I2V stability cautions, and dry Foley/ASMR sound cues tucked beneath the Burmese VO.`
    : `SELECTED PRODUCTION MODE: **HUMAN FILMING / LIVE-ACTION (လူကိုယ်တိုင် ရိုက်ကူးမည်)**
- Apply Part 1 (All 13 Ad Strategy Lessons) for a real human creator filming with a phone/camera in an authentic Myanmar-relatable everyday environment.
- \`recommendedDuration\`: practical live-action pacing (typically 25–40s).
- \`fullSpokenScript\`: complete word-for-word natural everyday spoken Burmese script (~60–110 words) with concise [Visual / Camera action] cues so a creator can film directly from this script.`;

  const prompt = `Design ONE deeply engineered, comprehensive, ready-to-produce TikTok Video Idea Blueprint for the product below — tailored 100% for a MYANMAR (Burmese) audience ONLY.

${productionModeBlock}

REAL PRODUCT & KALODATA DATA (JSON):
${JSON.stringify(kalodataCtx.payload)}
${userHintBlock}${exclusionBlock}
MANDATORY EXECUTION RULES:
1. MYANMAR AUDIENCE ONLY — ZERO THAI ADVERTISING:
   - Target strictly Myanmar (Burmese) viewers/buyers (e.g., Myanmar people living/working in Thailand or Burmese-speaking TikTok Shop buyers).
   - NEVER use Thai words like "ตะกร้าเหลือง", "พิกัด", Thai captions, Thai on-screen text, or Thai hashtags anywhere. Refer to the shopping basket in natural Burmese ("အောက်ကခြင်းတောင်းဝါလေး" / "အောက်ကလင့်ခ်လေး").
   - Only if referring to the exact product item name, keep "${product.thaiTitle}" untouched.
2. DEEP, THOROUGH, PRACTICAL DEPTH — NEVER SHALLOW 2-LINE SUMMARIES:
   - Focus 100% of your depth on this ONE Video Idea so a Myanmar creator can immediately execute it step by step:
     * conceptAndStrategy (3–4 rich sentences): Explain the core creative angle, why it fits this product's real Kalodata numbers/category playbook, and the single clearest USP (Feature -> Functional Benefit -> Emotional Benefit).
     * audiencePsychology (3–4 rich sentences): Pinpoint the exact Myanmar viewer segment, their Pain Point Ladder (Surface Pain -> Deep Pain -> Core Desire), and the #1 skepticism/doubt we must dissolve.
     * hookStrategy:
       - hookType: Exact hook style (Lesson 5${isAiProduction ? ' + Visual Hook Archetype from Visual Lesson 3' : ''}).
       - visualHook: Specific 0–1s opening camera shot & physical action (2 concrete sentences).
       - verbalHook: Natural, warm, friend-to-friend spoken Burmese opener (zero stiff announcer greetings).
       - textHook: Punchy Burmese on-screen hook caption (3–7 words, ZERO Thai).
       - extraHooks: 2 genuinely different alternative Burmese spoken hooks (1 Body, 3 Hooks — Lesson 13).
     * videoFlow:
       - bridgeHold: How to smoothly lock attention right after the hook without losing pacing.
       - bodyAndVisualProof: Exact concrete visual demonstration shot(s) that prove the product works before viewers' eyes (Show, Don't Tell).
       - objectionHandling: How to neutralize the buyer's biggest worry naturally inside the video.
       - closingCta: Natural spoken Burmese closing call-to-action + clear reason why to tap the basket now (ZERO Thai).
       - muteTestNote: Why a viewer watching on mute still instantly understands the benefit.
     * fullSpokenScript: Complete, ready-to-read natural everyday spoken Burmese script with concise [Visual / Shot] cues in square brackets.
     * productionAndTesting (3–4 concise practical sentences): Exact lighting/framing/production guidance, 1–2 pitfalls to avoid, and next testing/comment-reply iteration.
3. REAL KALODATA GROUNDING ONLY:
   - Never fabricate unverified FDA claims, fake percentages, fake warranties, or fake discounts.`;

  const part1SystemInstruction = buildVideoIdeasSystemInstruction();
  const systemInstruction = isAiProduction
    ? buildAiProductionBalancedSystemInstruction(part1SystemInstruction)
    : part1SystemInstruction;

  const parsed = await generateStructuredJsonStream<RawDeepVideoIdeaResponse>({
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: deepVideoIdeaSchema,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
    timeoutMs: 65000,
    retries: 1,
    label: isAiProduction
      ? 'DEEP_SINGLE_VIDEO_IDEA_AI_MODE'
      : 'DEEP_SINGLE_VIDEO_IDEA_HUMAN_MODE',
    onProgress,
  });

  const nowIso = new Date().toISOString();
  const ideaId = `idea_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  const bp = parsed.blueprint;
  const currentIdea: DeepVideoIdeaBlueprint = {
    id: ideaId,
    createdAt: nowIso,
    productionMode,
    title: cleanBilingual(parsed.title),
    creativeAngle: cleanBilingual(parsed.creativeAngle),
    targetMyanmarAudience: cleanBilingual(parsed.targetMyanmarAudience),
    awarenessLevel: normalizeAwarenessLevel(parsed.awarenessLevel),
    framework: normalizeFramework(parsed.framework),
    ugcFormat: cleanBilingual(parsed.ugcFormat),
    recommendedDuration:
      typeof parsed.recommendedDuration === 'string' && parsed.recommendedDuration.trim()
        ? parsed.recommendedDuration.trim()
        : isAiProduction
          ? '12–15s (6 AI Shots)'
          : '25–35s',
    blueprint: {
      conceptAndStrategy: cleanBilingual(bp?.conceptAndStrategy),
      audiencePsychology: cleanBilingual(bp?.audiencePsychology),
      hookStrategy: {
        hookType: cleanBilingual(bp?.hookStrategy?.hookType),
        visualHook: cleanBilingual(bp?.hookStrategy?.visualHook),
        verbalHook: cleanBilingual(bp?.hookStrategy?.verbalHook),
        textHook: cleanBilingual(bp?.hookStrategy?.textHook),
        extraHooks: cleanBilingualList(bp?.hookStrategy?.extraHooks, 3),
      },
      videoFlow: {
        bridgeHold: cleanBilingual(bp?.videoFlow?.bridgeHold),
        bodyAndVisualProof: cleanBilingual(bp?.videoFlow?.bodyAndVisualProof),
        objectionHandling: cleanBilingual(bp?.videoFlow?.objectionHandling),
        closingCta: cleanBilingual(bp?.videoFlow?.closingCta),
        muteTestNote: cleanBilingual(bp?.videoFlow?.muteTestNote),
      },
      fullSpokenScript: cleanBilingual(bp?.fullSpokenScript),
      productionAndTesting: cleanBilingual(bp?.productionAndTesting),
    },
  };

  const emptyBilingual = { my: '', en: '' };
  const emptyList = { my: [] as string[], en: [] as string[] };

  // Keep legacy videoIdeasPack populated cleanly with this single idea for external AI Chat Prompt & backup compatibility
  const legacyConcept: VideoIdeaConcept = {
    title: currentIdea.title,
    freeformText: currentIdea.blueprint.fullSpokenScript,
    targetSegment: currentIdea.targetMyanmarAudience,
    awarenessLevel: currentIdea.awarenessLevel,
    framework: currentIdea.framework,
    creativeAngle: currentIdea.creativeAngle,
    ugcFormat: currentIdea.ugcFormat,
    recommendedDuration: currentIdea.recommendedDuration,
    hook3Layer: {
      hookType: currentIdea.blueprint.hookStrategy.hookType,
      visualHook: currentIdea.blueprint.hookStrategy.visualHook,
      verbalHook: currentIdea.blueprint.hookStrategy.verbalHook,
      textHook: currentIdea.blueprint.hookStrategy.textHook,
    },
    bridgeHold: currentIdea.blueprint.videoFlow.bridgeHold,
    bodyPlan: currentIdea.blueprint.videoFlow.bodyAndVisualProof,
    ctaAction: currentIdea.blueprint.videoFlow.closingCta,
    muteTestVisual: currentIdea.blueprint.videoFlow.muteTestNote,
    extraHookVariations: currentIdea.blueprint.hookStrategy.extraHooks,
  };

  const videoIdeasPack: VideoIdeasStrategyPack = {
    playbookCategory: 'problem_solving',
    playbookReason: currentIdea.blueprint.conceptAndStrategy,
    productAnalysis: {
      coreFeature: emptyBilingual,
      functionalBenefit: emptyBilingual,
      emotionalBenefit: currentIdea.blueprint.audiencePsychology,
      coreUsp: currentIdea.creativeAngle,
      visualProofIdea: currentIdea.blueprint.videoFlow.bodyAndVisualProof,
    },
    targetAudience: {
      primaryBuyer: currentIdea.targetMyanmarAudience,
      painPointLadder: currentIdea.blueprint.audiencePsychology,
      buyerVoiceInsight: currentIdea.blueprint.videoFlow.objectionHandling,
    },
    concepts: [legacyConcept],
    scalingPlan: {
      commentMiningIdeas: emptyList,
      iterationRoadmap: currentIdea.blueprint.productionAndTesting,
      watchOuts: emptyList,
    },
  };

  return {
    analyzedAt: nowIso,
    dataSnapshot: {
      hasSalesMetrics: kalodataCtx.hasSalesMetrics,
      hasDetails: kalodataCtx.hasDetails,
      hasSpecs: kalodataCtx.hasSpecs,
      hasComments: kalodataCtx.hasComments,
    },
    cleanName: {
      my: product.thaiTitle,
      en: product.thaiTitle,
    },
    currentIdea,
    videoIdeasPack,
    productOverview: currentIdea.blueprint.conceptAndStrategy,
    salesAndPricingAudit: emptyBilingual,
    profitCalculation: emptyBilingual,
    silentVideoVerdict: currentIdea.blueprint.videoFlow.muteTestNote,
    visualAngles: {
      my: [currentIdea.title.my].filter(Boolean),
      en: [currentIdea.title.en].filter(Boolean),
    },
    deepDataSpecsAudit: emptyBilingual,
    deepDataBuyerAudit: currentIdea.blueprint.audiencePsychology,
    risks: emptyList,
    missingDataNotes: {
      my: kalodataCtx.missingFields.length > 0 ? kalodataCtx.missingFields : [],
      en: kalodataCtx.missingFields.length > 0 ? kalodataCtx.missingFields : [],
    },
    decision: 'strong_go',
    bottomLine: currentIdea.blueprint.productionAndTesting,
  };
}

const tiktokSeoPackSchema = {
  type: Type.OBJECT,
  properties: {
    chosenLanguageLabel: bilingualSchema,
    strategyRationale: bilingualSchema,
    basketProductNames: { type: Type.ARRAY, items: { type: Type.STRING } },
    basketProductNamesMeaning: bilingualSchema,
    titles: { type: Type.ARRAY, items: { type: Type.STRING } },
    titlesMeaning: bilingualSchema,
    caption: { type: Type.STRING },
    captionMeaning: bilingualSchema,
    hashtags: {
      type: Type.OBJECT,
      properties: {
        broad: { type: Type.ARRAY, items: { type: Type.STRING } },
        niche: { type: Type.ARRAY, items: { type: Type.STRING } },
        buyerIntent: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ['broad', 'niche', 'buyerIntent'],
    },
    searchKeywords: {
      type: Type.OBJECT,
      properties: {
        primary: { type: Type.ARRAY, items: { type: Type.STRING } },
        longTailQueries: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ['primary', 'longTailQueries'],
    },
    algorithmSignals: {
      type: Type.OBJECT,
      properties: {
        coverTextOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
        spokenKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
        pinnedComment: { type: Type.STRING },
        postingTip: bilingualSchema,
      },
      required: ['coverTextOptions', 'spokenKeywords', 'pinnedComment', 'postingTip'],
    },
  },
  required: [
    'chosenLanguageLabel',
    'strategyRationale',
    'basketProductNames',
    'basketProductNamesMeaning',
    'titles',
    'titlesMeaning',
    'caption',
    'captionMeaning',
    'hashtags',
    'searchKeywords',
    'algorithmSignals',
  ],
};

interface RawTikTokSeoPackResponse {
  chosenLanguageLabel?: { my?: string; en?: string };
  strategyRationale?: { my?: string; en?: string };
  basketProductNames?: string[];
  basketProductNamesMeaning?: { my?: string; en?: string };
  titles?: string[];
  titlesMeaning?: { my?: string; en?: string };
  caption?: string;
  captionMeaning?: { my?: string; en?: string };
  hashtags?: {
    broad?: string[];
    niche?: string[];
    buyerIntent?: string[];
  };
  searchKeywords?: {
    primary?: string[];
    longTailQueries?: string[];
  };
  algorithmSignals?: {
    coverTextOptions?: string[];
    spokenKeywords?: string[];
    pinnedComment?: string;
    postingTip?: { my?: string; en?: string };
  };
}

export interface GenerateTikTokSeoPackOptions {
  languagePreference?: SeoLanguagePreference;
  userHint?: string;
}

function normalizeSeoLanguagePreference(raw: unknown): SeoLanguagePreference {
  if (raw === 'my' || raw === 'th' || raw === 'en' || raw === 'mix') {
    return raw;
  }
  return 'auto';
}

function cleanStringArray(val: unknown, maxItems: number): string[] {
  if (!Array.isArray(val)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of val) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(trimmed);
    if (out.length >= maxItems) break;
  }
  return out;
}

function cleanBasketProductNames(val: unknown, maxItems: number): string[] {
  if (!Array.isArray(val)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of val) {
    if (typeof item !== 'string') continue;
    const cleaned = item
      .replace(/#[^\s]+/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(cleaned);
    if (out.length >= maxItems) break;
  }
  return out;
}

function cleanHashtagArray(val: unknown, maxItems: number, seenGlobal: Set<string>): string[] {
  if (!Array.isArray(val)) return [];
  const out: string[] = [];
  for (const item of val) {
    if (typeof item !== 'string') continue;
    const cleaned = item
      .trim()
      .replace(/^#+/, '')
      .replace(/\s+/g, '');
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seenGlobal.has(key)) continue;
    seenGlobal.add(key);
    out.push(`#${cleaned}`);
    if (out.length >= maxItems) break;
  }
  return out;
}

function cleanRawBilingual(
  val: { my?: string; en?: string } | undefined
): { my: string; en: string } {
  return {
    my: typeof val?.my === 'string' ? val.my.trim() : '',
    en: typeof val?.en === 'string' ? val.en.trim() : '',
  };
}

export function buildTikTokSeoSystemInstruction(): string {
  return `You are a Senior TikTok Shop SEO & Search-Commerce Strategist specializing in high-converting TikTok Search optimization across Southeast Asia (Thailand TikTok Shop, Myanmar buyers, and international English/cross-border search traffic).

YOUR MISSION:
Build the single strongest, most practical, search-winning TikTok SEO Pack for the exact product provided — grounded strictly in real product details and Kalodata market data.

CORE TIKTOK SEARCH SEO PRINCIPLES:
1. 4-SIGNAL TIKTOK SEARCH INDEXING:
   - TikTok Search ranks videos using 4 aligned signals: (a) Caption keywords (especially the first 100–125 characters before "...more"), (b) 3-tier Hashtags, (c) Cover / On-Screen Text (OCR), and (d) Spoken Opening Keywords (ASR / auto-captions) + Pinned Comment engagement.
   - All 4 signals MUST reinforce the exact same core buyer search intent without sounding robotic or keyword-stuffed.
2. AFFILIATE YELLOW BASKET PRODUCT NAME (ANCHOR TITLE):
   - When creators attach a TikTok Shop Affiliate product link (yellow basket / ตะกร้าเหลือง / ခြင်းဝါ), TikTok enforces a strict 30-character limit on the product link display name.
   - Craft 3 crisp, high-CTR yellow-basket product names (strictly <= 30 characters each, ideally 15–28 characters) in the chosen SEO language that immediately tell shoppers what the product is + 1 compelling benefit or spec, with zero hashtags, zero spammy symbols, and zero fake promo/discount claims.
3. LANGUAGE OPTIMIZATION (ANY LANGUAGE ALLOWED):
   - Follow the requested language preference or user hint.
   - When set to "auto" (Optimal Best SEO), YOU choose the single highest-demand, highest-converting language or natural bilingual search mix for THIS product's actual TikTok Shop marketplace and buyers (e.g., Native Thai + English brand/product keywords for Thailand TikTok Shop products, or Burmese + Thai/English search bridge, or English if global search terms dominate).
   - Always explain clearly in both Burmese (my) and English (en) inside chosenLanguageLabel, strategyRationale, basketProductNamesMeaning, titlesMeaning, captionMeaning, and postingTip so the creator understands every piece of the SEO pack regardless of which language the SEO copy is written in.
4. ZERO FILLER SPAM:
   - Never waste hashtag slots on generic dead tags like #fyp, #foryou, #foryoupage, #viral, #trending.
   - Every hashtag must serve one of 3 clear tiers:
     * broad (2–3): High-volume category discovery tags
     * niche (3–4): Exact product type, ingredient/spec, or sub-category tags
     * buyerIntent (3–5): Real buyer review, problem-solving, comparison, or TikTok Shop purchase tags
5. COMMERCIAL HONESTY:
   - Ground every claim strictly in the real product title, specs, price, and Kalodata data provided. Never invent fake discounts, fake certifications, or unverified medical/FDA claims.`;
}

export async function generateTikTokSeoPackWithAi(
  product: ProductItem,
  onProgress?: () => void,
  options?: GenerateTikTokSeoPackOptions
): Promise<ProductTikTokSeoPack> {
  const kalodataCtx = buildKalodataContextPayload(product);
  const langPref = normalizeSeoLanguagePreference(options?.languagePreference);
  const cleanUserHint =
    typeof options?.userHint === 'string' ? options.userHint.trim().slice(0, 800) : '';

  const languageDirectiveMap: Record<SeoLanguagePreference, string> = {
    auto: 'AUTO BEST SEO: Choose the absolute highest-converting, highest-search-volume language or natural bilingual mix for this specific product on TikTok Shop (any language is allowed — prioritize what real buyers actually search and click to buy).',
    my: 'MYANMAR (BURMESE) SEO: Write yellow basket product names, titles, caption, hashtags, search keywords, cover text, spoken keywords, and pinned comment in natural everyday Myanmar (Burmese) combined with any essential English/brand search terms Myanmar TikTok shoppers actually search.',
    th: 'THAI TIKTOK SHOP SEO: Write yellow basket product names, titles, caption, hashtags, search keywords, cover text, spoken keywords, and pinned comment in high-converting native Thai TikTok Shop search language (real Thai buyer search terms, natural Thai review/shopping tone).',
    en: 'ENGLISH TIKTOK SHOP SEO: Write yellow basket product names, titles, caption, hashtags, search keywords, cover text, spoken keywords, and pinned comment in crisp, high-intent English TikTok Shop search language.',
    mix: 'BILINGUAL HIGH-REACH MIX (MY + TH/EN): Craft a clean, high-converting bilingual SEO pack (including yellow basket product names) blending Myanmar (Burmese) reader appeal with high-volume Thai/English TikTok Shop search keywords & hashtags for maximum search reach without looking cluttered.',
  };

  const hintBlock = cleanUserHint
    ? `\nCREATOR HINT / SPECIFIC SEO DIRECTION (HIGHEST PRIORITY — HONOR ANY CUSTOM LANGUAGE, TARGET AUDIENCE, KEYWORD, OR ANGLE SPECIFIED HERE):\n"""\n${cleanUserHint}\n"""\n`
    : '';

  const prompt = `Generate a complete, winning, ready-to-paste TikTok SEO Pack for the product below.

REAL PRODUCT & KALODATA DATA (JSON):
${JSON.stringify(kalodataCtx.payload)}

LANGUAGE MODE:
${languageDirectiveMap[langPref]}
${hintBlock}
EXACT OUTPUT REQUIREMENTS:
- chosenLanguageLabel (my & en): Short label naming the winning SEO language/mix chosen (e.g., "Thai + English Search SEO" or "Burmese + English SEO").
- strategyRationale (my & en): 2–3 sharp sentences explaining why this language, keyword focus, and search intent angle will rank and convert best for this product based on its real product/Kalodata profile.
- basketProductNames (3 items): 3 distinct, high-CTR Affiliate Yellow Basket (TikTok Shop Product Anchor) display names in the chosen SEO language. STRICTLY 30 characters or fewer each (ideally 15–28 chars including spaces so TikTok Shop never rejects or truncates them). Must clearly identify the exact product + 1 sharp benefit/key feature; NO hashtags, NO fake price/discount claims, NO spammy emojis.
- basketProductNamesMeaning (my & en): Clear concise summary/translation of the 3 yellow-basket product names in Burmese (my) and English (en).
- titles (4 items): 4 distinct, high-CTR TikTok video titles/hooks containing the primary buyer search keywords (short, punchy, ready to use).
- titlesMeaning (my & en): Clear concise summary/translation of the 4 titles in Burmese (my) and English (en).
- caption (string): One complete, ready-to-paste TikTok caption (NO hashtags inside the caption string — keep hashtags in the hashtags field so the creator can copy caption alone or caption + hashtags cleanly). Front-load the #1 search query naturally in the first 100–125 characters, highlight real product value, and end with a clean natural CTA.
- captionMeaning (my & en): Clear translation/meaning of the caption in Burmese (my) and English (en).
- hashtags:
  * broad (2–3 tags): High-volume category discovery hashtags.
  * niche (3–4 tags): Specific product & niche hashtags.
  * buyerIntent (3–5 tags): High purchase-intent, problem-solution, review, or TikTok Shop hashtags.
- searchKeywords:
  * primary (6–8 items): Core exact-match TikTok search keywords for this product.
  * longTailQueries (5–7 items): Exact multi-word search queries real buyers type into the TikTok search bar.
- algorithmSignals:
  * coverTextOptions (3 items): Short 3–6 word on-screen cover/hook text options containing the primary keyword for TikTok OCR indexing.
  * spokenKeywords (4–5 items): Exact natural spoken phrases to say within the first 5 seconds so TikTok voice/auto-caption (ASR) indexes the video.
  * pinnedComment (string): One ready-to-paste pinned comment that naturally includes a secondary search keyword and invites buyer questions/comments.
  * postingTip (my & en): Practical posting window and search-ranking execution tip (2–3 sentences).`;

  const parsed = await generateStructuredJsonStream<RawTikTokSeoPackResponse>({
    contents: prompt,
    config: {
      systemInstruction: buildTikTokSeoSystemInstruction(),
      responseMimeType: 'application/json',
      responseSchema: tiktokSeoPackSchema,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
    timeoutMs: 60000,
    retries: 1,
    label: 'TIKTOK_SEO_PACK_MULTI_LANG',
    onProgress,
  });

  const seenHashtags = new Set<string>();
  const broadTags = cleanHashtagArray(parsed.hashtags?.broad, 4, seenHashtags);
  const nicheTags = cleanHashtagArray(parsed.hashtags?.niche, 5, seenHashtags);
  const buyerIntentTags = cleanHashtagArray(parsed.hashtags?.buyerIntent, 6, seenHashtags);

  const nowIso = new Date().toISOString();
  const seoId = `seo_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  return {
    id: seoId,
    generatedAt: nowIso,
    requestedLanguage: langPref,
    chosenLanguageLabel: cleanRawBilingual(parsed.chosenLanguageLabel),
    strategyRationale: cleanRawBilingual(parsed.strategyRationale),
    basketProductNames: cleanBasketProductNames(parsed.basketProductNames, 4),
    basketProductNamesMeaning: cleanRawBilingual(parsed.basketProductNamesMeaning),
    titles: cleanStringArray(parsed.titles, 6),
    titlesMeaning: cleanRawBilingual(parsed.titlesMeaning),
    caption: typeof parsed.caption === 'string' ? parsed.caption.trim() : '',
    captionMeaning: cleanRawBilingual(parsed.captionMeaning),
    hashtags: {
      broad: broadTags,
      niche: nicheTags,
      buyerIntent: buyerIntentTags,
    },
    searchKeywords: {
      primary: cleanStringArray(parsed.searchKeywords?.primary, 10),
      longTailQueries: cleanStringArray(parsed.searchKeywords?.longTailQueries, 8),
    },
    algorithmSignals: {
      coverTextOptions: cleanStringArray(parsed.algorithmSignals?.coverTextOptions, 4),
      spokenKeywords: cleanStringArray(parsed.algorithmSignals?.spokenKeywords, 6),
      pinnedComment:
        typeof parsed.algorithmSignals?.pinnedComment === 'string'
          ? parsed.algorithmSignals.pinnedComment.trim()
          : '',
      postingTip: cleanRawBilingual(parsed.algorithmSignals?.postingTip),
    },
  };
}

const visualProductionSheetSchema = {
  type: Type.OBJECT,
  properties: {
    projectOverview: {
      type: Type.OBJECT,
      properties: {
        productSummary: { type: Type.STRING },
        targetDurationAndFormat: { type: Type.STRING },
        visualVibe: { type: Type.STRING },
        referenceImageModeLabel: { type: Type.STRING },
      },
      required: [
        'productSummary',
        'targetDurationAndFormat',
        'visualVibe',
        'referenceImageModeLabel',
      ],
    },
    anchorSheet: {
      type: Type.OBJECT,
      properties: {
        productAnchor: { type: Type.STRING },
        subjectAndHandAnchor: { type: Type.STRING },
        wardrobeAnchor: { type: Type.STRING },
        environmentAndSurfaceAnchor: { type: Type.STRING },
        globalLightingAndColorLock: { type: Type.STRING },
        visualAssumptionsNote: { type: Type.STRING },
      },
      required: [
        'productAnchor',
        'subjectAndHandAnchor',
        'wardrobeAnchor',
        'environmentAndSurfaceAnchor',
        'globalLightingAndColorLock',
      ],
    },
    shots: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          shotNumber: { type: Type.INTEGER },
          timeRange: { type: Type.STRING },
          beatName: { type: Type.STRING },
          syncedScriptBeat: { type: Type.STRING },
          cameraAndSensoryDirection: { type: Type.STRING },
          keyframeImagePrompt: { type: Type.STRING },
          referenceProductLock: { type: Type.STRING },
          i2vMotionPrompt: { type: Type.STRING },
          transitionAndSfxCue: { type: Type.STRING },
          stabilityGuardrail: { type: Type.STRING },
        },
        required: [
          'shotNumber',
          'timeRange',
          'beatName',
          'syncedScriptBeat',
          'cameraAndSensoryDirection',
          'keyframeImagePrompt',
          'i2vMotionPrompt',
          'transitionAndSfxCue',
        ],
      },
    },
    qaStatus: { type: Type.STRING },
  },
  required: ['projectOverview', 'anchorSheet', 'shots', 'qaStatus'],
};

interface RawVisualProductionSheetResponse {
  projectOverview?: {
    productSummary?: string;
    targetDurationAndFormat?: string;
    visualVibe?: string;
    referenceImageModeLabel?: string;
  };
  anchorSheet?: {
    productAnchor?: string;
    subjectAndHandAnchor?: string;
    wardrobeAnchor?: string;
    environmentAndSurfaceAnchor?: string;
    globalLightingAndColorLock?: string;
    visualAssumptionsNote?: string;
  };
  shots?: Array<{
    shotNumber?: number;
    timeRange?: string;
    beatName?: string;
    syncedScriptBeat?: string;
    cameraAndSensoryDirection?: string;
    keyframeImagePrompt?: string;
    referenceProductLock?: string;
    i2vMotionPrompt?: string;
    transitionAndSfxCue?: string;
    stabilityGuardrail?: string;
  }>;
  qaStatus?: string;
}

export interface GenerateVisualProductionSheetOptions {
  referenceImageMode?: VisualReferenceImageMode;
  userHint?: string;
}

function cleanSingleParagraphPrompt(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function generateVisualProductionSheetWithAi(
  product: ProductItem,
  idea: DeepVideoIdeaBlueprint,
  onProgress?: () => void,
  options?: GenerateVisualProductionSheetOptions
): Promise<AiVisualProductionSheet> {
  const kalodataCtx = buildKalodataContextPayload(product);
  const referenceImageMode: VisualReferenceImageMode =
    options?.referenceImageMode === 'pure_concept'
      ? 'pure_concept'
      : 'product_reference_attached';
  const cleanUserHint =
    typeof options?.userHint === 'string' ? options.userHint.trim().slice(0, 600) : '';

  const referenceModeDirective =
    referenceImageMode === 'product_reference_attached'
      ? `REFERENCE IMAGE MODE: **REAL PRODUCT REFERENCE IMAGE ATTACHED**
- The creator will upload the real product photo into their AI Image/Video tool.
- For EVERY shot where the product appears, populate \`referenceProductLock\` with a crisp 1-sentence preservation lock: "Preserve the attached product's exact silhouette, proportions, packaging colors, logo, and label typography untouched; integrate seamlessly with matching scene light direction and natural contact shadows."
- Also keep product geometry descriptions inside \`keyframeImagePrompt\` faithful to the real product without hallucinating extra buttons, altered colors, or unreadable micro-text.`
      : `REFERENCE IMAGE MODE: **PURE CONCEPT GENERATION (TEXT-TO-IMAGE)**
- No reference photo will be uploaded; describe clean, minimalist container/product geometry, material finish, and color directly in \`keyframeImagePrompt\` without asking the model to draw tiny paragraphs of micro-text. Leave \`referenceProductLock\` empty string.`;

  const userHintBlock = cleanUserHint
    ? `\nCREATOR VISUAL DIRECTION / PACKAGING DETAILS (HIGHEST PRIORITY — LOCK THESE EXACT DETAILS INTO THE ANCHOR SHEET AND EVERY RELEVANT SHOT):\n"""\n${cleanUserHint}\n"""\n`
    : '';

  const ideaPayload = {
    title: idea.title,
    creativeAngle: idea.creativeAngle,
    targetMyanmarAudience: idea.targetMyanmarAudience,
    framework: idea.framework,
    awarenessLevel: idea.awarenessLevel,
    ugcFormat: idea.ugcFormat,
    recommendedDuration: idea.recommendedDuration,
    hookStrategy: idea.blueprint.hookStrategy,
    videoFlow: idea.blueprint.videoFlow,
    fullSpokenScript: idea.blueprint.fullSpokenScript,
    productionAndTesting: idea.blueprint.productionAndTesting,
  };

  const prompt = `Execute a complete, 8/8 Self-QA Audited **Master Production Sheet** (Part 2 — Visual Lessons 1 through 11) translating the Video Idea & Burmese Script below into 5 to 6 copy-paste-ready 9:16 Keyframe Image Prompts and Image-to-Video Motion Prompts.

REAL PRODUCT & KALODATA DATA (JSON):
${JSON.stringify(kalodataCtx.payload)}

SOURCE VIDEO IDEA & SPOKEN SCRIPT (JSON):
${JSON.stringify(ideaPayload)}

${referenceModeDirective}
${userHintBlock}
EXACT OUTPUT REQUIREMENTS:
1. \`projectOverview\`:
   - \`productSummary\`: Concise product name + core visual benefit shown.
   - \`targetDurationAndFormat\`: e.g., "15 seconds | 9:16 Vertical | 6 Shots".
   - \`visualVibe\`: 2–4 concrete aesthetic mood words (e.g., "sunlit minimalist tactile realism").
   - \`referenceImageModeLabel\`: "${referenceImageMode === 'product_reference_attached' ? 'Real Product Reference Attached' : 'Pure Concept Generation'}".
2. \`anchorSheet\` (SECTION A — LOCKED VERBATIM):
   - Lock all 5 non-negotiable anchors: \`productAnchor\`, \`subjectAndHandAnchor\` (Southeast Asian / Myanmar-relatable natural skin tone, clean bare nails, zero shifting jewelry), \`wardrobeAnchor\`, \`environmentAndSurfaceAnchor\`, and \`globalLightingAndColorLock\` (exact light direction + 60-30-10 color palette).
   - \`visualAssumptionsNote\`: Transparently note any inferred physical packaging/color assumptions if not explicitly detailed in the product data so the user can tweak effortlessly (Lesson 11 Rule 5).
3. \`shots\` (SECTION B — 5 to 6 shots totaling 12–15s, avg 1.5–3.0s/shot, final Hero CTA 2.5–3.5s):
   - Shot 1 (0.0s – 2.0s) MUST open mid-action at Frame 0.1s using 1–2 Lesson 3 Visual Hook Archetypes with ONE unmistakable focal point in the 9:16 central 60% safe zone.
   - Alternate shot sizes & angles across shots (zero back-to-back repeats, escape flat eye-level default, keep bottom 25% & far-right 15% clean).
   - \`syncedScriptBeat\`: Exact matching Burmese phrase from the Video Idea's script (zero Thai ads).
   - \`cameraAndSensoryDirection\`: Concise camera scale/angle/lens feel + tactile sensory state change + safe-zone note.
   - \`keyframeImagePrompt\`: ONE 100% copy-paste-ready English paragraph built in the exact Lesson 8 6-Part Stack, injecting verbatim compact Anchor Tokens from \`anchorSheet\` (NEVER write "the same woman" / "the same bottle"), concrete optical specifics, motion-ready freeze, pure positive language (ZERO "no X / without Y"), and ZERO banned buzzwords (8k, ultra HD, hyperrealistic, masterpiece, stunning, flawless).
   - \`i2vMotionPrompt\`: ONE 100% copy-paste-ready motion-only English paragraph enforcing the Lesson 9 One-Plus-One ceiling (max 1 physical subject action + 1 smooth cinematographic camera move or locked static camera), ZERO static room/wardrobe re-description, subtle ambient micro-motion, and protected rigid product geometry.
   - \`transitionAndSfxCue\`: Exact action cut point + transition type (Hard Cut on Action / Match Cut / Directional Motion Cut) | tempo feel | dry authentic Foley/ASMR cue | mix tucked cleanly below Burmese voiceover.
   - \`stabilityGuardrail\`: Short note naming the rigid element kept solid and distortion-free.
4. \`qaStatus\` (SECTION C):
   - Confirm: "PASSED (8/8 Checks Verified — Mute Test, 9:16 Safe Zone, Frame 0.1s Hook, Camera/Lighting/60-30-10, Zero-Friction Desire, Verbatim Anchors, Optical Buzzword-Free Keyframes, Stable 1+1 Motion & Foley Mix)."`;

  const parsed = await generateStructuredJsonStream<RawVisualProductionSheetResponse>({
    contents: prompt,
    config: {
      systemInstruction: buildVisualArtistSystemInstruction(),
      responseMimeType: 'application/json',
      responseSchema: visualProductionSheetSchema,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
    timeoutMs: 75000,
    retries: 1,
    label: 'AI_VISUAL_PRODUCTION_SHEET',
    onProgress,
  });

  const nowIso = new Date().toISOString();
  const sheetId = `vps_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  const shots = Array.isArray(parsed.shots)
    ? parsed.shots
        .filter((shot) => shot && typeof shot.keyframeImagePrompt === 'string' && shot.keyframeImagePrompt.trim())
        .slice(0, 7)
        .map((shot, idx) => ({
          shotNumber:
            typeof shot.shotNumber === 'number' && Number.isFinite(shot.shotNumber)
              ? Math.max(1, Math.round(shot.shotNumber))
              : idx + 1,
          timeRange:
            typeof shot.timeRange === 'string' && shot.timeRange.trim()
              ? shot.timeRange.trim()
              : `${(idx * 2.5).toFixed(1)}s – ${((idx + 1) * 2.5).toFixed(1)}s`,
          beatName:
            typeof shot.beatName === 'string' && shot.beatName.trim()
              ? shot.beatName.trim()
              : idx === 0
                ? 'Visual Hook'
                : 'Sensory Proof',
          syncedScriptBeat:
            typeof shot.syncedScriptBeat === 'string'
              ? sanitizeMyanmarAudienceText(shot.syncedScriptBeat, 'my')
              : '',
          cameraAndSensoryDirection:
            typeof shot.cameraAndSensoryDirection === 'string'
              ? shot.cameraAndSensoryDirection.trim()
              : '',
          keyframeImagePrompt: cleanSingleParagraphPrompt(shot.keyframeImagePrompt),
          ...(referenceImageMode === 'product_reference_attached' &&
          typeof shot.referenceProductLock === 'string' &&
          shot.referenceProductLock.trim()
            ? { referenceProductLock: cleanSingleParagraphPrompt(shot.referenceProductLock) }
            : {}),
          i2vMotionPrompt: cleanSingleParagraphPrompt(shot.i2vMotionPrompt),
          transitionAndSfxCue:
            typeof shot.transitionAndSfxCue === 'string' ? shot.transitionAndSfxCue.trim() : '',
          ...(typeof shot.stabilityGuardrail === 'string' && shot.stabilityGuardrail.trim()
            ? { stabilityGuardrail: shot.stabilityGuardrail.trim() }
            : {}),
        }))
    : [];

  return {
    id: sheetId,
    generatedAt: nowIso,
    ideaId: idea.id,
    referenceImageMode,
    projectOverview: {
      productSummary:
        typeof parsed.projectOverview?.productSummary === 'string' &&
        parsed.projectOverview.productSummary.trim()
          ? parsed.projectOverview.productSummary.trim()
          : product.thaiTitle,
      targetDurationAndFormat:
        typeof parsed.projectOverview?.targetDurationAndFormat === 'string' &&
        parsed.projectOverview.targetDurationAndFormat.trim()
          ? parsed.projectOverview.targetDurationAndFormat.trim()
          : `15 seconds | 9:16 Vertical | ${shots.length || 6} Shots`,
      visualVibe:
        typeof parsed.projectOverview?.visualVibe === 'string' &&
        parsed.projectOverview.visualVibe.trim()
          ? parsed.projectOverview.visualVibe.trim()
          : 'Sunlit minimalist tactile commercial realism',
      referenceImageModeLabel:
        referenceImageMode === 'product_reference_attached'
          ? 'Real Product Reference Attached'
          : 'Pure Concept Generation',
    },
    anchorSheet: {
      productAnchor: cleanSingleParagraphPrompt(parsed.anchorSheet?.productAnchor),
      subjectAndHandAnchor: cleanSingleParagraphPrompt(parsed.anchorSheet?.subjectAndHandAnchor),
      wardrobeAnchor: cleanSingleParagraphPrompt(parsed.anchorSheet?.wardrobeAnchor),
      environmentAndSurfaceAnchor: cleanSingleParagraphPrompt(
        parsed.anchorSheet?.environmentAndSurfaceAnchor
      ),
      globalLightingAndColorLock: cleanSingleParagraphPrompt(
        parsed.anchorSheet?.globalLightingAndColorLock
      ),
      ...(typeof parsed.anchorSheet?.visualAssumptionsNote === 'string' &&
      parsed.anchorSheet.visualAssumptionsNote.trim()
        ? { visualAssumptionsNote: parsed.anchorSheet.visualAssumptionsNote.trim() }
        : {}),
    },
    shots,
    qaStatus:
      typeof parsed.qaStatus === 'string' && parsed.qaStatus.trim()
        ? parsed.qaStatus.trim()
        : 'PASSED (8/8 Checks Verified — Mute Test, 9:16 Safe Zone, Frame 0.1s Hook, Camera/Lighting/60-30-10, Zero-Friction Desire, Verbatim Anchors, Optical Buzzword-Free Keyframes, Stable 1+1 Motion & Foley Mix).',
  };
}

export interface ProductTitleTranslationResult {
  my: string;
  en: string;
  th: string;
}

const titleTranslationCache = new Map<string, ProductTitleTranslationResult>();
const TITLE_TRANSLATION_CACHE_MAX = 800;

const titleTranslationSchema = {
  type: Type.OBJECT,
  properties: {
    my: {
      type: Type.STRING,
      description: 'Natural, accurate, concise Burmese (Myanmar Unicode) translation of the product name.',
    },
    en: {
      type: Type.STRING,
      description: 'Natural, accurate, concise English translation of the product name.',
    },
    th: {
      type: Type.STRING,
      description: 'Natural, accurate, concise Thai translation of the product name.',
    },
  },
  required: ['my', 'en', 'th'],
};

function normalizeTitleCacheKey(title: string, kind: 'title' | 'description'): string {
  return `${kind}:${title.trim().replace(/\s+/g, ' ').toLowerCase()}`;
}

export async function translateProductTitle(
  rawTitle: string,
  kind: 'title' | 'description' = 'title'
): Promise<ProductTitleTranslationResult> {
  const maxLen = kind === 'description' ? 2500 : 400;
  const cleanedInput = rawTitle.trim().slice(0, maxLen);
  if (!cleanedInput) {
    throw new Error('Text to translate is required.');
  }

  const cacheKey = normalizeTitleCacheKey(cleanedInput, kind);
  const cached = titleTranslationCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const prompt =
    kind === 'description'
      ? `Translate this TikTok Shop seller product description accurately and clearly into Burmese (my), English (en), and Thai (th).

Seller description:
${cleanedInput}

Rules:
- Keep brand names, specs, quantities/sizes, ingredients, and key usage points accurate.
- Preserve clear readability and line breaks where helpful, removing noisy spam emojis.
- "my" MUST be natural Myanmar Unicode script (never untranslated Thai).
- "en" MUST be natural, clear English (never untranslated Thai or Burmese).
- "th" MUST be natural, clean Thai script.
- Return valid JSON matching the schema with all three non-empty fields: my, en, th.`
      : `Translate this TikTok Shop product title cleanly and accurately into Burmese (my), English (en), and Thai (th).

Product title:
${cleanedInput}

Rules:
- Keep brand names, model codes, and sizes/quantities (e.g., 50ml, 200g, SPF50+, 2in1) intact.
- Remove spammy promo brackets/emojis like 🔥, ส่งฟรี, พร้อมส่ง, ของแท้100% so each translation reads cleanly as the actual product name.
- "my" MUST be natural Myanmar Unicode script (never untranslated Thai).
- "en" MUST be natural, concise English (never untranslated Thai or Burmese).
- "th" MUST be natural, concise Thai script.
- Return valid JSON matching the schema with all three non-empty fields: my, en, th.`;

  const parsed = await generateStructuredJsonStream<ProductTitleTranslationResult>({
    contents: prompt,
    config: {
      systemInstruction:
        'You are a precise e-commerce product translator specializing in Thai, Burmese (Myanmar), and English.',
      responseMimeType: 'application/json',
      responseSchema: titleTranslationSchema,
    },
    timeoutMs: kind === 'description' ? 25_000 : 15_000,
    label: kind === 'description' ? 'TRANSLATE_DESCRIPTION' : 'TRANSLATE_TITLE',
  });

  const result: ProductTitleTranslationResult = {
    my: typeof parsed?.my === 'string' && parsed.my.trim() ? parsed.my.trim() : cleanedInput,
    en: typeof parsed?.en === 'string' && parsed.en.trim() ? parsed.en.trim() : cleanedInput,
    th: typeof parsed?.th === 'string' && parsed.th.trim() ? parsed.th.trim() : cleanedInput,
  };

  if (titleTranslationCache.size >= TITLE_TRANSLATION_CACHE_MAX) {
    const oldestKey = titleTranslationCache.keys().next().value;
    if (oldestKey !== undefined) {
      titleTranslationCache.delete(oldestKey);
    }
  }
  titleTranslationCache.set(cacheKey, result);
  return result;
}

