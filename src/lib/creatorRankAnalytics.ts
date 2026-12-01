import type {
  CreatorDominantChannel,
  CreatorRankBoardSnapshot,
  CreatorRankBoardSummary,
  RankBoardCreatorItem,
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
  channelFilter: CreatorChannelFilter;
  followerTier: CreatorFollowerTier;
  sortBy: CreatorSortKey;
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
  const scopedCreators = params.affiliateOnly
    ? params.creators.filter(isAffiliateCreator)
    : params.creators;

  const sortedByRevenue = [...scopedCreators].sort(
    (a, b) =>
      b.revenueThb - a.revenueThb ||
      b.salesVolume - a.salesVolume ||
      a.rank - b.rank
  );

  const normalizedCreators = sortedByRevenue.slice(0, 100).map((c, idx) => ({
    ...c,
    rank: idx + 1,
    ...(params.affiliateOnly
      ? { isAffiliate: true, creatorType: c.creatorType || 'Affiliate' }
      : {}),
  }));

  return {
    syncedAt: params.syncedAt ?? new Date().toISOString(),
    dateRange: params.dateRange === 'last30Day' ? 'last30Day' : 'last7Day',
    query: (params.query ?? '').trim(),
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
  const needle = (options.searchQuery ?? '').trim().toLowerCase().replace(/^@/, '');

  const filtered = creators.filter((c) => {
    if (options.affiliateOnly && !isAffiliateCreator(c)) {
      return false;
    }

    if (needle) {
      const haystack = `${c.handle} ${c.nickname} ${c.primaryCategory ?? ''} ${c.creatorType ?? ''}`.toLowerCase();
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
