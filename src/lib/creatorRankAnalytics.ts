import type {
  CreatorDetailRecord,
  CreatorDominantChannel,
  CreatorRankBoardSnapshot,
  CreatorRankBoardSummary,
  CreatorRankSource,
  RankBoardCreatorItem,
  RankBoardSnapshot,
  SearchDateRange,
} from '../types';

export type CreatorChannelFilter = 'all' | 'video' | 'live' | 'shop';
export type CreatorFollowerTier = 'all' | 'under_10k' | '10k_100k' | '100k_1m' | 'over_1m';
export type CreatorSortKey =
  | 'rank'
  | 'revenue'
  | 'sales'
  | 'followers'
  | 'videoRevenue'
  | 'liveRevenue';

export interface CreatorRankFilterOptions {
  searchQuery?: string;
  affiliateOnly?: boolean;
  prioritizeHandle?: string | null;
  channelFilter: CreatorChannelFilter;
  followerTier: CreatorFollowerTier;
  sortBy: CreatorSortKey;
}

export interface NormalizedCreatorQuery {
  raw: string;
  query: string;
  handleCandidate: string | null;
  isExactHandleQuery: boolean;
}

const VALID_TIKTOK_HANDLE_RE = /^[A-Za-z0-9._]{2,32}$/;

/**
 * Safely normalizes a creator username, @handle, TikTok profile URL, or search keyword
 * purely on the string without performing any network request.
 */
export function normalizeCreatorSearchQuery(rawInput: string): NormalizedCreatorQuery {
  const raw = (rawInput ?? '').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 200);
  if (!raw) {
    return { raw: '', query: '', handleCandidate: null, isExactHandleQuery: false };
  }

  // Extract @username from pasted TikTok profile/video URLs (e.g. https://www.tiktok.com/@xuan_and_billy?...)
  const maybeUrl = /^https?:\/\//i.test(raw)
    ? raw
    : /^(?:www\.|m\.)?tiktok\.com\/@/i.test(raw)
      ? `https://${raw}`
      : null;

  if (maybeUrl) {
    try {
      const parsed = new URL(maybeUrl);
      const host = parsed.hostname.toLowerCase();
      if (host === 'tiktok.com' || host.endsWith('.tiktok.com')) {
        const pathMatch = /^\/@([A-Za-z0-9._]{2,32})(?:\/|$)/.exec(parsed.pathname);
        if (pathMatch) {
          const handle = pathMatch[1];
          return {
            raw,
            query: handle,
            handleCandidate: handle,
            isExactHandleQuery: true,
          };
        }
      }
    } catch {
      // Fall through to plain query handling
    }
  }

  // Direct @handle input (e.g. @xuan_and_billy)
  if (raw.startsWith('@')) {
    const stripped = raw.replace(/^@+/, '').split(/[/?#\s]/)[0]?.trim() ?? '';
    if (stripped) {
      const isHandle = VALID_TIKTOK_HANDLE_RE.test(stripped);
      return {
        raw,
        query: stripped.slice(0, 64),
        handleCandidate: isHandle ? stripped : null,
        isExactHandleQuery: isHandle,
      };
    }
  }

  // Single token username (e.g. xuan_and_billy or brand.th)
  if (!/\s/.test(raw) && VALID_TIKTOK_HANDLE_RE.test(raw)) {
    const hasHandlePunctuationOrDigits = /[._0-9]/.test(raw);
    return {
      raw,
      query: raw,
      handleCandidate: raw,
      isExactHandleQuery: hasHandlePunctuationOrDigits,
    };
  }

  const compact = raw.replace(/\s+/g, ' ').slice(0, 64);
  return {
    raw,
    query: compact,
    handleCandidate: null,
    isExactHandleQuery: false,
  };
}

export function isExactCreatorHandleMatch(
  creator: Pick<RankBoardCreatorItem, 'handle'>,
  queryOrHandle: string | null | undefined
): boolean {
  if (!queryOrHandle) return false;
  const normalized = normalizeCreatorSearchQuery(queryOrHandle);
  const target = (normalized.handleCandidate ?? normalized.query).trim().toLowerCase();
  if (!target) return false;
  const creatorHandle = (creator.handle ?? '').trim().replace(/^@+/, '').toLowerCase();
  return Boolean(creatorHandle) && creatorHandle === target;
}

/**
 * Filters and ranks Kalodata creator search rows against the user's normalized query.
 * Floats exact @handle matches to #1 and strips unrelated fallback rows if upstream
 * returns generic top creators for an unmatched username.
 */
export function rankCreatorSearchMatches(
  creators: RankBoardCreatorItem[],
  rawQuery: string
): RankBoardCreatorItem[] {
  const normalized = normalizeCreatorSearchQuery(rawQuery);
  if (!normalized.query) {
    return creators;
  }

  const needle = normalized.query.toLowerCase();
  const handleNeedle = (normalized.handleCandidate ?? normalized.query).toLowerCase();
  const terms = needle.split(/\s+/).filter(Boolean);

  const scored: Array<{ creator: RankBoardCreatorItem; tier: number }> = [];

  for (const creator of creators) {
    const handle = (creator.handle ?? '').trim().replace(/^@+/, '').toLowerCase();
    const nickname = (creator.nickname ?? '').trim().toLowerCase();
    const category = (creator.primaryCategory ?? '').trim().toLowerCase();
    const creatorId = (creator.id ?? '').trim().toLowerCase();

    let tier = 0;
    if (handle && handle === handleNeedle) {
      tier = 4;
    } else if (creatorId && creatorId === needle) {
      tier = 4;
    } else if (handle && handle.startsWith(handleNeedle)) {
      tier = 3;
    } else if (nickname === needle) {
      tier = 3;
    } else if (
      (handle && handle.includes(handleNeedle)) ||
      (nickname && nickname.includes(needle))
    ) {
      tier = 2;
    } else {
      const haystack = `${handle} ${nickname} ${category} ${creatorId}`;
      if (terms.length > 0 && terms.every((term) => haystack.includes(term))) {
        tier = 1;
      }
    }

    if (tier > 0) {
      scored.push({ creator, tier });
    }
  }

  scored.sort(
    (a, b) =>
      b.tier - a.tier ||
      b.creator.revenueThb - a.creator.revenueThb ||
      b.creator.salesVolume - a.creator.salesVolume ||
      a.creator.rank - b.creator.rank
  );

  return scored.map((entry, idx) => ({
    ...entry.creator,
    rank: idx + 1,
    thailandRankSource:
      entry.creator.thailandRankSource ??
      (typeof entry.creator.thailandRank === 'number' && entry.creator.thailandRank >= 1
        ? 'kalodata_api'
        : 'search_result'),
  }));
}

const NON_AFFILIATE_TYPE_TOKENS = [
  'shop',
  'brand',
  'seller',
  'official',
  'store',
  'merchant',
  'belonged_to_seller',
  'self_operated',
];

export function isAffiliateCreator(creator: RankBoardCreatorItem): boolean {
  if (creator.isAffiliate === false) return false;
  const normalizedType = (creator.creatorType ?? '').trim().toLowerCase();
  if (
    normalizedType &&
    NON_AFFILIATE_TYPE_TOKENS.some((token) => normalizedType.includes(token))
  ) {
    return false;
  }
  return true;
}

export function resolveCreatorDominantChannel(params: {
  videoRevenueThb: number;
  liveRevenueThb: number;
  shopRevenueThb: number;
}): CreatorDominantChannel {
  const video = Math.max(0, params.videoRevenueThb || 0);
  const live = Math.max(0, params.liveRevenueThb || 0);
  const shop = Math.max(0, params.shopRevenueThb || 0);
  const total = video + live + shop;
  if (total <= 0) return 'balanced';
  if (video / total >= 0.5) return 'video';
  if (live / total >= 0.5) return 'live';
  if (shop / total >= 0.5) return 'shop';
  return 'balanced';
}

export function buildCreatorRankBoardSummary(
  creators: RankBoardCreatorItem[]
): CreatorRankBoardSummary {
  let totalRevenueThb = 0;
  let totalSalesVolume = 0;
  let videoRevenueThb = 0;
  let liveRevenueThb = 0;
  let shopRevenueThb = 0;
  let totalFollowers = 0;
  let followersCount = 0;
  let videoLedCount = 0;
  let liveLedCount = 0;
  const categoryCounts = new Map<string, number>();

  for (const c of creators) {
    totalRevenueThb += Math.max(0, c.revenueThb || 0);
    totalSalesVolume += Math.max(0, c.salesVolume || 0);
    videoRevenueThb += Math.max(0, c.videoRevenueThb || 0);
    liveRevenueThb += Math.max(0, c.liveRevenueThb || 0);
    shopRevenueThb += Math.max(0, c.shopRevenueThb || 0);

    if (typeof c.followerCount === 'number' && Number.isFinite(c.followerCount) && c.followerCount >= 0) {
      totalFollowers += c.followerCount;
      followersCount += 1;
    }

    if (c.dominantChannel === 'video') {
      videoLedCount += 1;
    } else if (c.dominantChannel === 'live') {
      liveLedCount += 1;
    }

    const cat = c.primaryCategory?.trim();
    if (cat) {
      categoryCounts.set(cat, (categoryCounts.get(cat) ?? 0) + 1);
    }
  }

  const channelBase = videoRevenueThb + liveRevenueThb + shopRevenueThb;
  const videoSharePct =
    channelBase > 0 ? Math.round((videoRevenueThb / channelBase) * 1000) / 10 : 0;
  const liveSharePct =
    channelBase > 0 ? Math.round((liveRevenueThb / channelBase) * 1000) / 10 : 0;

  let topCategory: string | null = null;
  let topCatCount = 0;
  for (const [cat, count] of categoryCounts.entries()) {
    if (count > topCatCount) {
      topCatCount = count;
      topCategory = cat;
    }
  }

  return {
    totalRevenueThb: Math.round(totalRevenueThb),
    totalSalesVolume: Math.round(totalSalesVolume),
    videoRevenueThb: Math.round(videoRevenueThb),
    liveRevenueThb: Math.round(liveRevenueThb),
    shopRevenueThb: Math.round(shopRevenueThb),
    videoSharePct,
    liveSharePct,
    avgFollowers: followersCount > 0 ? Math.round(totalFollowers / followersCount) : null,
    totalFollowers: Math.round(totalFollowers),
    videoLedCount,
    liveLedCount,
    topCategory,
  };
}

export function buildCreatorRankBoardSnapshot(params: {
  creators: RankBoardCreatorItem[];
  dateRange: SearchDateRange;
  query?: string;
  affiliateOnly?: boolean;
  syncedAt?: string;
  creditsUsed?: number | null;
  fromCache?: boolean;
}): CreatorRankBoardSnapshot {
  const normalizedQuery = normalizeCreatorSearchQuery(params.query ?? '').query;
  const scopedCreators = params.affiliateOnly
    ? params.creators.filter(isAffiliateCreator)
    : params.creators;

  const orderedCreators = normalizedQuery
    ? rankCreatorSearchMatches(scopedCreators, normalizedQuery)
    : [...scopedCreators].sort(
        (a, b) =>
          b.revenueThb - a.revenueThb ||
          b.salesVolume - a.salesVolume ||
          a.rank - b.rank
      );

  const normalizedCreators = orderedCreators.slice(0, 100).map((c, idx) => ({
    ...c,
    rank: idx + 1,
    ...(params.affiliateOnly
      ? { isAffiliate: true, creatorType: c.creatorType || 'Affiliate' }
      : {}),
  }));

  return {
    syncedAt: params.syncedAt ?? new Date().toISOString(),
    dateRange: params.dateRange === 'last30Day' ? 'last30Day' : 'last7Day',
    query: normalizedQuery,
    ...(typeof params.affiliateOnly === 'boolean'
      ? { affiliateOnly: params.affiliateOnly }
      : {}),
    creators: normalizedCreators,
    summary: buildCreatorRankBoardSummary(normalizedCreators),
    creditsUsed: params.creditsUsed ?? null,
    ...(params.fromCache ? { fromCache: true } : {}),
  };
}

export function matchesCreatorFollowerTier(
  followers: number | null,
  tier: CreatorFollowerTier
): boolean {
  if (tier === 'all') return true;
  if (followers === null || !Number.isFinite(followers)) return false;
  if (tier === 'under_10k') return followers < 10_000;
  if (tier === '10k_100k') return followers >= 10_000 && followers < 100_000;
  if (tier === '100k_1m') return followers >= 100_000 && followers < 1_000_000;
  return followers >= 1_000_000;
}

export function filterAndSortCreatorRankRows(
  creators: RankBoardCreatorItem[],
  options: CreatorRankFilterOptions
): RankBoardCreatorItem[] {
  const normalizedSearch = normalizeCreatorSearchQuery(options.searchQuery ?? '');
  const needle = normalizedSearch.query.toLowerCase();
  const priorityHandle = options.prioritizeHandle
    ? normalizeCreatorSearchQuery(options.prioritizeHandle).query.toLowerCase()
    : normalizedSearch.handleCandidate
      ? normalizedSearch.handleCandidate.toLowerCase()
      : null;

  const filtered = creators.filter((c) => {
    if (options.affiliateOnly && !isAffiliateCreator(c)) {
      return false;
    }

    if (needle) {
      const cleanHandle = (c.handle ?? '').replace(/^@+/, '');
      const haystack = `${cleanHandle} ${c.nickname} ${c.primaryCategory ?? ''} ${c.creatorType ?? ''} ${c.id}`.toLowerCase();
      if (!haystack.includes(needle)) return false;
    }

    if (options.channelFilter !== 'all' && c.dominantChannel !== options.channelFilter) {
      return false;
    }

    if (!matchesCreatorFollowerTier(c.followerCount, options.followerTier)) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (priorityHandle) {
      const aExact = (a.handle ?? '').replace(/^@+/, '').toLowerCase() === priorityHandle ? 1 : 0;
      const bExact = (b.handle ?? '').replace(/^@+/, '').toLowerCase() === priorityHandle ? 1 : 0;
      if (aExact !== bExact) return bExact - aExact;
    }
    switch (options.sortBy) {
      case 'revenue':
        return (
          b.revenueThb - a.revenueThb ||
          b.salesVolume - a.salesVolume ||
          a.rank - b.rank
        );
      case 'sales':
        return b.salesVolume - a.salesVolume || b.revenueThb - a.revenueThb || a.rank - b.rank;
      case 'followers':
        return (b.followerCount ?? -1) - (a.followerCount ?? -1) || b.revenueThb - a.revenueThb;
      case 'videoRevenue':
        return b.videoRevenueThb - a.videoRevenueThb || b.revenueThb - a.revenueThb;
      case 'liveRevenue':
        return b.liveRevenueThb - a.liveRevenueThb || b.revenueThb - a.revenueThb;
      case 'rank':
      default:
        return a.rank - b.rank || b.revenueThb - a.revenueThb;
    }
  });

  return sorted;
}

export interface CreatorSalesShareResult {
  creatorGmvThb: number;
  totalShopGmvThb: number;
  creatorSharePct: number;
  remainingSharePct: number;
  remainingGmvThb: number;
  isExceedingBase: boolean;
}

/**
 * Extracts total Thailand TikTok Shop market GMV (THB) from a synced RankBoardSnapshot's
 * live Kalodata L1 Category Market Rank. Returns null when only Top-100 product aggregate exists.
 */
export function getTikTokShopTotalMarketGmvThb(
  productSnapshot: RankBoardSnapshot | null | undefined
): number | null {
  if (!productSnapshot) return null;
  if (
    typeof productSnapshot.totalMarketRevenueThb === 'number' &&
    Number.isFinite(productSnapshot.totalMarketRevenueThb) &&
    productSnapshot.totalMarketRevenueThb > 0
  ) {
    return Math.round(productSnapshot.totalMarketRevenueThb);
  }
  if (
    productSnapshot.categorySource === 'kalodata_category_rank' &&
    Array.isArray(productSnapshot.categoryMarket) &&
    productSnapshot.categoryMarket.length > 0
  ) {
    const sum = productSnapshot.categoryMarket.reduce(
      (acc, item) =>
        acc + (typeof item.revenueThb === 'number' && item.revenueThb > 0 ? item.revenueThb : 0),
      0
    );
    return sum > 0 ? Math.round(sum) : null;
  }
  return null;
}

/**
 * Calculates what percentage of a TikTok Shop's total sales (or entire TikTok Shop market GMV)
 * is driven by a creator or group of creators.
 */
export function calculateCreatorSalesShare(params: {
  creatorGmvThb: number | null | undefined;
  totalShopGmvThb: number | null | undefined;
}): CreatorSalesShareResult | null {
  const creatorGmv =
    typeof params.creatorGmvThb === 'number' &&
    Number.isFinite(params.creatorGmvThb) &&
    params.creatorGmvThb >= 0
      ? params.creatorGmvThb
      : null;
  const totalShopGmv =
    typeof params.totalShopGmvThb === 'number' &&
    Number.isFinite(params.totalShopGmvThb) &&
    params.totalShopGmvThb > 0
      ? params.totalShopGmvThb
      : null;

  if (creatorGmv === null || totalShopGmv === null) return null;

  const rawPct = (creatorGmv / totalShopGmv) * 100;
  const isExceedingBase = rawPct > 100;
  const creatorSharePct = rawPct;
  const clampedPct = Math.min(100, Math.max(0, rawPct));
  const remainingSharePct = Math.max(0, 100 - clampedPct);
  const remainingGmvThb = Math.max(0, Math.round(totalShopGmv - creatorGmv));

  return {
    creatorGmvThb: Math.round(creatorGmv),
    totalShopGmvThb: Math.round(totalShopGmv),
    creatorSharePct,
    remainingSharePct,
    remainingGmvThb,
    isExceedingBase,
  };
}

export function formatSharePercentage(pct: number | null | undefined): string {
  if (pct === null || pct === undefined || !Number.isFinite(pct) || pct < 0) return '—';
  if (pct === 0) return '0%';
  if (pct < 0.01) {
    const leadingZeros = Math.max(0, Math.floor(-Math.log10(pct)));
    const decimals = Math.min(15, Math.max(4, leadingZeros + 3));
    const trimmed = pct.toFixed(decimals).replace(/\.?0+$/, '');
    return `${trimmed}%`;
  }
  if (pct < 0.1) {
    const raw = pct.toFixed(4);
    const trimmed = raw.replace(/0+$/, '');
    const decPart = trimmed.split('.')[1] ?? '';
    return `${decPart.length < 2 ? pct.toFixed(2) : trimmed}%`;
  }
  if (pct < 10) return `${pct.toFixed(2)}%`;
  if (pct > 99.9 && pct < 100) {
    const gap = 100 - pct;
    const leadingZeros = Math.max(0, Math.floor(-Math.log10(gap)));
    const decimals = Math.min(12, Math.max(2, leadingZeros + 3));
    const trimmed = pct.toFixed(decimals).replace(/\.?0+$/, '');
    return `${trimmed}%`;
  }
  return `${pct.toFixed(1)}%`;
}

/**
 * Parses user-entered THB GMV strings like "50000000", "50,000,000", "50M", "1.2B", or "850K".
 */
export function parseFlexibleThbInput(raw: string): number | null {
  const cleaned = raw.trim().replace(/[฿,\s_]/g, '').toUpperCase();
  if (!cleaned) return null;
  const match = /^(\d+(?:\.\d+)?)([KMB])?$/.exec(cleaned);
  if (!match) return null;
  const base = Number.parseFloat(match[1]);
  if (!Number.isFinite(base) || base <= 0) return null;
  const unit = match[2];
  const multiplier =
    unit === 'B' ? 1_000_000_000 : unit === 'M' ? 1_000_000 : unit === 'K' ? 1_000 : 1;
  const result = base * multiplier;
  return Number.isFinite(result) && result > 0 ? result : null;
}

export interface ResolvedCreatorExactRank {
  thailandRank: number | null;
  source: CreatorRankSource;
  scope: 'affiliate' | 'all' | null;
  floor: number | null;
  cutoffGmvThb: number | null;
  isExact: boolean;
}

function normalizeHandleKey(handle: string | null | undefined): string {
  return (handle ?? '').trim().replace(/^@+/, '').toLowerCase();
}

/**
 * Resolves the exact verified Thailand TikTok Shop rank for a creator without ever faking #1
 * for username search results. Cross-checks against any synced Thailand leaderboard at 0 cr.
 */
export function resolveCreatorExactRank(
  creator: RankBoardCreatorItem,
  options?: {
    leaderboardCreators?: RankBoardCreatorItem[] | null;
    leaderboardScope?: 'affiliate' | 'all';
    detail?: CreatorDetailRecord | null;
    isFromLeaderboard?: boolean;
  }
): ResolvedCreatorExactRank {
  const leaderboard = options?.leaderboardCreators ?? null;
  const leaderboardScope: 'affiliate' | 'all' = options?.leaderboardScope ?? 'affiliate';

  // 1. Already verified exact Thailand rank on the creator object
  if (
    typeof creator.thailandRank === 'number' &&
    Number.isFinite(creator.thailandRank) &&
    creator.thailandRank >= 1 &&
    (creator.thailandRankSource === 'leaderboard' ||
      creator.thailandRankSource === 'kalodata_api')
  ) {
    return {
      thailandRank: Math.floor(creator.thailandRank),
      source: creator.thailandRankSource,
      scope: creator.thailandRankScope ?? null,
      floor: null,
      cutoffGmvThb: null,
      isExact: true,
    };
  }

  // 2. Official rank returned by Kalodata /tiktok/creator/detail
  if (
    typeof options?.detail?.thailandRank === 'number' &&
    Number.isFinite(options.detail.thailandRank) &&
    options.detail.thailandRank >= 1
  ) {
    return {
      thailandRank: Math.floor(options.detail.thailandRank),
      source: 'kalodata_api',
      scope: creator.thailandRankScope ?? null,
      floor: null,
      cutoffGmvThb: null,
      isExact: true,
    };
  }

  // 3. Direct leaderboard row (not from keyword search)
  if (
    options?.isFromLeaderboard &&
    creator.thailandRankSource !== 'search_result' &&
    creator.thailandRankSource !== 'outside_top100' &&
    creator.thailandRankSource !== 'outside_scan' &&
    Number.isFinite(creator.rank) &&
    creator.rank >= 1
  ) {
    return {
      thailandRank: Math.floor(creator.rank),
      source: 'leaderboard',
      scope: creator.thailandRankScope ?? leaderboardScope,
      floor: null,
      cutoffGmvThb: null,
      isExact: true,
    };
  }

  // 4. Exact zero-credit cross-match against synced Thailand leaderboard (by ID or normalized @handle)
  if (leaderboard && leaderboard.length > 0) {
    const targetId = (creator.id ?? '').trim();
    const targetHandle = normalizeHandleKey(creator.handle);
    const matchIndex = leaderboard.findIndex((row) => {
      if (targetId && row.id === targetId) return true;
      const rowHandle = normalizeHandleKey(row.handle);
      return Boolean(targetHandle) && rowHandle === targetHandle;
    });
    if (matchIndex >= 0) {
      const matchedRow = leaderboard[matchIndex];
      const exactRank =
        typeof matchedRow.thailandRank === 'number' && matchedRow.thailandRank >= 1
          ? Math.floor(matchedRow.thailandRank)
          : matchedRow.rank >= 1
            ? Math.floor(matchedRow.rank)
            : matchIndex + 1;
      return {
        thailandRank: exactRank,
        source: 'leaderboard',
        scope: leaderboardScope,
        floor: null,
        cutoffGmvThb: null,
        isExact: true,
      };
    }
  }

  // 5. Existing verified scan floor (e.g. scanned Top 500 or Top 1,000 and confirmed outside)
  if (
    (creator.thailandRankSource === 'outside_scan' ||
      creator.thailandRankSource === 'outside_top100') &&
    typeof creator.thailandRankFloor === 'number' &&
    creator.thailandRankFloor >= 1
  ) {
    return {
      thailandRank: null,
      source: creator.thailandRankSource,
      scope: creator.thailandRankScope ?? null,
      floor: Math.floor(creator.thailandRankFloor),
      cutoffGmvThb: creator.thailandRankCutoffGmvThb ?? null,
      isExact: false,
    };
  }

  // 6. Infer verified "Outside Top N" if leaderboard is full (>= 50 items) and creator GMV < last ranked creator
  if (leaderboard && leaderboard.length >= 50) {
    const scopeCompatible =
      leaderboardScope === 'all' || isAffiliateCreator(creator);
    if (scopeCompatible) {
      const lastRow = leaderboard[leaderboard.length - 1];
      if (
        lastRow &&
        Number.isFinite(lastRow.revenueThb) &&
        lastRow.revenueThb > 0 &&
        creator.revenueThb < lastRow.revenueThb
      ) {
        return {
          thailandRank: null,
          source: 'outside_top100',
          scope: leaderboardScope,
          floor: leaderboard.length,
          cutoffGmvThb: lastRow.revenueThb,
          isExact: false,
        };
      }
    }
  }

  return {
    thailandRank: null,
    source: 'search_result',
    scope: null,
    floor: null,
    cutoffGmvThb: null,
    isExact: false,
  };
}

/**
 * Enriches a list of searched creators with verified Thailand ranks by cross-checking
 * against a cached Thailand leaderboard (0 extra credits).
 */
export function applyLeaderboardRankCrossCheck(
  creators: RankBoardCreatorItem[],
  leaderboardCreators: RankBoardCreatorItem[] | null | undefined,
  leaderboardScope: 'affiliate' | 'all' = 'affiliate'
): RankBoardCreatorItem[] {
  if (!leaderboardCreators || leaderboardCreators.length === 0) return creators;
  return creators.map((creator) => {
    const resolved = resolveCreatorExactRank(creator, {
      leaderboardCreators,
      leaderboardScope,
      isFromLeaderboard: false,
    });
    return {
      ...creator,
      thailandRank: resolved.thailandRank,
      thailandRankSource: resolved.source,
      ...(resolved.scope ? { thailandRankScope: resolved.scope } : {}),
      thailandRankFloor: resolved.floor,
      thailandRankCutoffGmvThb: resolved.cutoffGmvThb,
    };
  });
}

export function formatCreatorRankBadge(resolved: ResolvedCreatorExactRank): {
  compact: string;
  label: string;
  isExact: boolean;
} {
  if (resolved.isExact && resolved.thailandRank !== null) {
    const formatted = resolved.thailandRank.toLocaleString();
    const scopeTag =
      resolved.scope === 'affiliate'
        ? 'TH Affiliate'
        : resolved.scope === 'all'
          ? 'TH Overall'
          : 'TH';
    return {
      compact: `#${formatted}`,
      label: `${scopeTag} Rank #${formatted}`,
      isExact: true,
    };
  }
  if (resolved.floor !== null && resolved.floor >= 1) {
    const compactFloor =
      resolved.floor >= 1000
        ? `${Math.floor(resolved.floor / 1000)}K+`
        : `${resolved.floor}+`;
    const scopeTag = resolved.scope === 'affiliate' ? 'TH Affiliate ' : 'TH ';
    return {
      compact: compactFloor,
      label: `Outside ${scopeTag}Top ${resolved.floor.toLocaleString()}`,
      isExact: false,
    };
  }
  return {
    compact: '—',
    label: 'TH Rank unverified',
    isExact: false,
  };
}

