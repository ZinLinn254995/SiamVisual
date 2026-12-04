import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Calculator,
  Check,
  Copy,
  Film,
  Mail,
  MessageCircle,
  PieChart,
  Radio,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Store,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { copyTextToClipboard } from '../lib/clipboard';
import {
  calculateCreatorSalesShare,
  formatCreatorRankBadge,
  formatSharePercentage,
  parseFlexibleThbInput,
  resolveCreatorExactRank,
} from '../lib/creatorRankAnalytics';
import type {
  CreatorDetailRecord,
  KalodataStatus,
  RankBoardCreatorItem,
  SearchDateRange,
} from '../types';

export const CREATOR_DETAIL_FETCH_COST = 0.2;
const COMMISSION_PRESET_RATES = [5, 10, 15, 20, 25] as const;

export interface EstimatedCommissionResult {
  commissionPct: number;
  estimatedEarningsThb: number;
  dailyAvgThb: number;
  projected30dThb: number;
  perUnitThb: number | null;
}

export function calculateEstimatedCommission(params: {
  gmvThb: number | null | undefined;
  commissionPct: number;
  dateRange: SearchDateRange;
  salesVolume?: number | null;
}): EstimatedCommissionResult {
  const safeGmv =
    typeof params.gmvThb === 'number' && Number.isFinite(params.gmvThb) && params.gmvThb > 0
      ? params.gmvThb
      : 0;
  const safePct =
    typeof params.commissionPct === 'number' && Number.isFinite(params.commissionPct)
      ? Math.max(0, Math.min(100, params.commissionPct))
      : 0;
  const periodDays = params.dateRange === 'last30Day' ? 30 : 7;
  const estimatedEarningsThb = (safeGmv * safePct) / 100;
  const dailyAvgThb = estimatedEarningsThb / periodDays;
  const projected30dThb =
    params.dateRange === 'last30Day' ? estimatedEarningsThb : dailyAvgThb * 30;
  const safeUnits =
    typeof params.salesVolume === 'number' &&
    Number.isFinite(params.salesVolume) &&
    params.salesVolume > 0
      ? params.salesVolume
      : null;
  const perUnitThb = safeUnits !== null ? estimatedEarningsThb / safeUnits : null;

  return {
    commissionPct: safePct,
    estimatedEarningsThb,
    dailyAvgThb,
    projected30dThb,
    perUnitThb,
  };
}

interface CreatorDetailModalProps {
  creator: RankBoardCreatorItem | null;
  detail: CreatorDetailRecord | null;
  dateRange: SearchDateRange;
  isLoading: boolean;
  error: string | null;
  kalodataStatus: KalodataStatus;
  totalMarketGmvThb?: number | null;
  top100AffiliateGmvThb?: number | null;
  leaderboardCreators?: RankBoardCreatorItem[] | null;
  isLocatingRank?: boolean;
  onLocateExactRank?: (creator: RankBoardCreatorItem, maxPages?: number) => void;
  isSaved?: boolean;
  onToggleSave?: (creator: RankBoardCreatorItem) => void;
  onSyncMarketGmv?: () => void;
  onClose: () => void;
  onLoadDetail: (creator: RankBoardCreatorItem, forceRefresh?: boolean) => void;
  onOpenConnectPanel: () => void;
}

function getSafeHttpUrl(raw?: string): string | null {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function formatCompactThb(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) return '—';
  const abs = Math.abs(amount);
  if (abs >= 1_000_000_000) return `฿${(amount / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `฿${(amount / 1_000_000).toFixed(1)}M`;
  if (abs >= 10_000) return `฿${(amount / 1_000).toFixed(1)}K`;
  return `฿${Math.round(amount).toLocaleString()}`;
}

function formatExactThb(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) return '—';
  return `฿${Math.round(amount).toLocaleString()}`;
}

function formatCompactCount(count: number | null | undefined): string {
  if (count === null || count === undefined || !Number.isFinite(count)) return '—';
  const abs = Math.abs(count);
  if (abs >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (abs >= 10_000) return `${(count / 1_000).toFixed(1)}K`;
  return Math.round(count).toLocaleString();
}

function formatRelativeTime(iso: string): string {
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return '';
  const diffMin = Math.max(0, Math.round((Date.now() - ms) / 60_000));
  if (diffMin < 1) return 'just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return `${Math.round(diffHr / 24)}d ago`;
}

function RevenueSparkline({ values }: { values: number[] }) {
  if (values.length < 2) return null;
  const width = 460;
  const height = 84;
  const padX = 6;
  const padY = 8;
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const span = maxVal - minVal || 1;
  const points = values.map((v, idx) => {
    const x = padX + (idx / (values.length - 1)) * (width - padX * 2);
    const y = height - padY - ((v - minVal) / span) * (height - padY * 2);
    return { x, y };
  });
  const polylinePoints = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPoints = `${points[0].x.toFixed(1)},${height - padY} ${polylinePoints} ${points[points.length - 1].x.toFixed(1)},${height - padY}`;
  const avgVal = values.reduce((acc, v) => acc + v, 0) / values.length;

  return (
    <div className="space-y-2">
      <div className="w-full overflow-hidden rounded-lg bg-slate-50/80 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/80 p-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-20"
          role="img"
          aria-label="Daily revenue trend"
        >
          <polygon
            points={areaPoints}
            className="fill-teal-500/12 dark:fill-teal-400/15"
          />
          <polyline
            fill="none"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
            className="stroke-teal-600 dark:stroke-teal-400"
          />
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-semibold">Low</span>
          <span className="font-mono-num tabular-nums font-semibold text-slate-700 dark:text-slate-200">
            {formatCompactThb(minVal)}
          </span>
        </div>
        <div className="text-center">
          <span className="text-slate-400 block text-[10px] uppercase font-semibold">Daily Avg</span>
          <span className="font-mono-num tabular-nums font-semibold text-slate-700 dark:text-slate-200">
            {formatCompactThb(avgVal)}
          </span>
        </div>
        <div className="text-right">
          <span className="text-slate-400 block text-[10px] uppercase font-semibold">Peak</span>
          <span className="font-mono-num tabular-nums font-semibold text-teal-700 dark:text-teal-400">
            {formatCompactThb(maxVal)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CreatorDetailModal({
  creator,
  detail,
  dateRange,
  isLoading,
  error,
  kalodataStatus,
  totalMarketGmvThb = null,
  top100AffiliateGmvThb = null,
  leaderboardCreators = null,
  isLocatingRank = false,
  onLocateExactRank,
  isSaved = false,
  onToggleSave,
  onSyncMarketGmv,
  onClose,
  onLoadDetail,
  onOpenConnectPanel,
}: CreatorDetailModalProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [commissionPct, setCommissionPct] = useState<number>(10);
  const [commissionInput, setCommissionInput] = useState<string>('10');
  const [shareSourceMode, setShareSourceMode] = useState<'market' | 'custom'>('market');
  const [customShopGmvInput, setCustomShopGmvInput] = useState<string>('');

  useEffect(() => {
    setImgFailed(false);
    setCopiedKey(null);
  }, [creator?.id]);

  useEffect(() => {
    if (!creator) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [creator, onClose]);

  if (!creator) return null;

  const periodTag = dateRange === 'last30Day' ? '30d' : '7d';
  const periodUpper = dateRange === 'last30Day' ? '30D' : '7D';

  const nickname = detail?.nickname || creator.nickname;
  const handle = detail?.handle || creator.handle;
  const safeAvatar = getSafeHttpUrl(detail?.avatarUrl || creator.avatarUrl);
  const safeProfileUrl = getSafeHttpUrl(detail?.profileUrl || creator.profileUrl);
  const initial = (nickname || handle || 'C').replace(/^@/, '').slice(0, 1).toUpperCase();

  const revenueThb = detail?.revenueThb ?? creator.revenueThb;
  const salesVolume = detail?.salesVolume ?? creator.salesVolume;
  const followerCount = detail?.followerCount ?? creator.followerCount;
  const followerGrowth = detail?.followerGrowth ?? creator.followerGrowth ?? null;
  const videoRevenueThb = detail?.videoRevenueThb ?? creator.videoRevenueThb;
  const liveRevenueThb = detail?.liveRevenueThb ?? creator.liveRevenueThb;
  const shopRevenueThb = detail?.shopRevenueThb ?? creator.shopRevenueThb;
  const videoCount = detail?.videoCount ?? creator.videoCount;
  const liveCount = detail?.liveCount ?? creator.liveCount;
  const productCount = detail?.productCount ?? creator.productCount;
  const avgViews = detail?.avgViews ?? creator.avgViews;
  const revenueGrowthRate = detail?.revenueGrowthRate ?? creator.revenueGrowthRate;
  const primaryCategory = detail?.primaryCategory || creator.primaryCategory;
  const creatorType = detail?.creatorType || creator.creatorType;
  const resolvedRank = resolveCreatorExactRank(creator, {
    leaderboardCreators,
    leaderboardScope: 'affiliate',
    detail,
    isFromLeaderboard: creator.thailandRankSource === 'leaderboard',
  });
  const rankBadge = formatCreatorRankBadge(resolvedRank);

  const commissionEstimate = calculateEstimatedCommission({
    gmvThb: revenueThb,
    commissionPct,
    dateRange,
    salesVolume,
  });

  function handleSelectCommissionRate(rate: number) {
    const clamped = Math.max(0, Math.min(100, Math.round(rate * 10) / 10));
    setCommissionPct(clamped);
    setCommissionInput(String(clamped));
  }

  function handleCommissionInputChange(raw: string) {
    const cleaned = raw.replace(/[^0-9.]/g, '');
    const dotParts = cleaned.split('.');
    const normalized =
      dotParts.length > 2 ? `${dotParts[0]}.${dotParts.slice(1).join('')}` : cleaned;
    setCommissionInput(normalized);
    if (normalized === '' || normalized === '.') {
      setCommissionPct(0);
      return;
    }
    const parsed = Number.parseFloat(normalized);
    if (Number.isFinite(parsed)) {
      const clamped = Math.max(0, Math.min(100, parsed));
      setCommissionPct(clamped);
      if (parsed > 100) {
        setCommissionInput('100');
      }
    }
  }

  function handleCommissionInputBlur() {
    setCommissionInput(String(Math.round(commissionPct * 10) / 10));
  }

  const parsedCustomShopGmv = parseFlexibleThbInput(customShopGmvInput);
  const activeShopTotalGmvThb =
    shareSourceMode === 'custom' ? parsedCustomShopGmv : totalMarketGmvThb;
  const shopSalesShare = calculateCreatorSalesShare({
    creatorGmvThb: revenueThb,
    totalShopGmvThb: activeShopTotalGmvThb,
  });
  const top100AffiliateShare = calculateCreatorSalesShare({
    creatorGmvThb: revenueThb,
    totalShopGmvThb: top100AffiliateGmvThb,
  });

  const channelTotal =
    Math.max(0, videoRevenueThb) + Math.max(0, liveRevenueThb) + Math.max(0, shopRevenueThb);
  const videoPct = channelTotal > 0 ? Math.round((videoRevenueThb / channelTotal) * 100) : 0;
  const livePct = channelTotal > 0 ? Math.round((liveRevenueThb / channelTotal) * 100) : 0;
  const shopPct = channelTotal > 0 ? Math.max(0, 100 - videoPct - livePct) : 0;

  const contactEntries: Array<{ key: string; label: string; value: string }> = [];
  if (detail?.contacts) {
    if (detail.contacts.line) contactEntries.push({ key: 'line', label: 'LINE', value: detail.contacts.line });
    if (detail.contacts.email) contactEntries.push({ key: 'email', label: 'Email', value: detail.contacts.email });
    if (detail.contacts.whatsapp) contactEntries.push({ key: 'whatsapp', label: 'WhatsApp', value: detail.contacts.whatsapp });
    if (detail.contacts.instagram) contactEntries.push({ key: 'instagram', label: 'Instagram', value: detail.contacts.instagram });
    if (detail.contacts.facebook) contactEntries.push({ key: 'facebook', label: 'Facebook', value: detail.contacts.facebook });
    if (detail.contacts.youtube) contactEntries.push({ key: 'youtube', label: 'YouTube', value: detail.contacts.youtube });
    if (detail.contacts.phone) contactEntries.push({ key: 'phone', label: 'Phone', value: detail.contacts.phone });
  }

  async function handleCopyContact(key: string, value: string) {
    const ok = await copyTextToClipboard(value);
    if (!ok) return;
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1600);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="creator-detail-title"
      className="fixed inset-0 z-[45] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-2xl max-h-[90dvh] sm:max-h-[86vh] flex flex-col rounded-t-2xl sm:rounded-2xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        {/* Sticky Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200/80 dark:border-slate-800 flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {safeAvatar && !imgFailed ? (
              <img
                src={safeAvatar}
                alt={nickname}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-12 h-12 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0 bg-slate-100 dark:bg-slate-800"
              />
            ) : (
              <div
                aria-hidden="true"
                className="w-12 h-12 rounded-full shrink-0 bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800/70 flex items-center justify-center text-base font-bold text-teal-700 dark:text-teal-300"
              >
                {initial}
              </div>
            )}

            <div className="min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  title={rankBadge.label}
                  className={`px-1.5 py-0.5 rounded-md border text-[11px] font-mono-num tabular-nums font-bold shrink-0 whitespace-nowrap ${
                    resolvedRank.isExact
                      ? 'bg-teal-50 dark:bg-teal-950/50 border-teal-200/80 dark:border-teal-800/70 text-teal-700 dark:text-teal-300'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {resolvedRank.isExact
                    ? `TH ${rankBadge.compact}`
                    : resolvedRank.floor
                      ? `> #${resolvedRank.floor.toLocaleString()}`
                      : 'Rank —'}
                </span>
                <h2
                  id="creator-detail-title"
                  className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate"
                >
                  {nickname}
                </h2>
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                <span className="truncate">@{handle}</span>
                {primaryCategory && (
                  <>
                    <span>·</span>
                    <span className="truncate">{primaryCategory}</span>
                  </>
                )}
                {creatorType && (
                  <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                    {creatorType}
                  </span>
                )}
                {!resolvedRank.isExact &&
                  (resolvedRank.floor ?? 0) < 1000 &&
                  onLocateExactRank && (
                    <button
                      type="button"
                      disabled={isLocatingRank}
                      onClick={() =>
                        onLocateExactRank(
                          creator,
                          (resolvedRank.floor ?? 0) >= 500 ? 10 : 5
                        )
                      }
                      className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/70 text-[10px] font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100/80 dark:hover:bg-amber-950/70 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {isLocatingRank
                        ? 'Checking TH Rank...'
                        : (resolvedRank.floor ?? 0) >= 500
                          ? 'Scan Top 1,000'
                          : 'Find Exact TH Rank'}
                    </button>
                  )}
                {!resolvedRank.isExact &&
                  resolvedRank.floor !== null &&
                  resolvedRank.cutoffGmvThb !== null && (
                    <span className="text-[10px] font-mono-num tabular-nums text-slate-400 dark:text-slate-500">
                      {`(#${resolvedRank.floor.toLocaleString()} GMV: ${formatCompactThb(
                        resolvedRank.cutoffGmvThb
                      )})`}
                    </span>
                  )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onToggleSave && (
              <button
                type="button"
                onClick={() => onToggleSave(creator)}
                aria-pressed={isSaved}
                aria-label={isSaved ? `Remove @${handle} from Saved` : `Save @${handle}`}
                title={isSaved ? 'Saved Creator' : 'Save Creator'}
                className={`h-9 px-2.5 sm:px-3 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isSaved
                    ? 'border-teal-600/80 dark:border-teal-500/80 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Bookmark
                  className="w-3.5 h-3.5 shrink-0"
                  fill={isSaved ? 'currentColor' : 'none'}
                />
                <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
              </button>
            )}
            {safeProfileUrl && (
              <a
                href={safeProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1 transition-colors"
              >
                <span>TikTok</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close creator details"
              className="w-9 h-9 rounded-lg border border-slate-200/80 dark:border-slate-700/80 inline-flex items-center justify-center text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div
          data-sheet-scroll
          className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
        >
          {/* Deep Details Sync Bar */}
          <div className="rounded-xl bg-slate-50/90 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="text-xs text-slate-600 dark:text-slate-300 min-w-0">
              {detail ? (
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>
                    Deep creator metrics loaded ({periodTag})
                    {detail.fetchedAt ? ` · ${formatRelativeTime(detail.fetchedAt)}` : ''}
                  </span>
                </span>
              ) : (
                <span>
                  Fetch Kalodata deep profile ({periodTag}) for bio, daily GMV trend, GPM, engagement &amp; contacts.
                </span>
              )}
            </div>

            {!kalodataStatus.connected ? (
              <button
                type="button"
                onClick={onOpenConnectPanel}
                className="h-9 px-3.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Connect API
              </button>
            ) : (
              <button
                type="button"
                disabled={isLoading}
                onClick={() => onLoadDetail(creator, Boolean(detail))}
                className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-all cursor-pointer disabled:opacity-60 ${
                  detail
                    ? 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131B24] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                    : 'bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950'
                }`}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                <span>
                  {isLoading
                    ? 'Loading...'
                    : detail
                      ? `Refresh ${periodTag}`
                      : `Load Deep Details (${periodTag})`}
                </span>
              </button>
            )}
          </div>

          {error && !isLoading && (
            <div className="px-3.5 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300">
              {error}
            </div>
          )}

          {/* Core KPI Grid */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {`GMV · ${periodUpper}`}
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-lg font-bold text-slate-900 dark:text-white">
                {formatCompactThb(revenueThb)}
              </div>
              {revenueGrowthRate !== null && (
                <div
                  className={`mt-0.5 text-[11px] font-mono-num tabular-nums font-semibold ${
                    revenueGrowthRate >= 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {revenueGrowthRate >= 0 ? '+' : ''}
                  {revenueGrowthRate.toFixed(1)}%
                </div>
              )}
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {`Units · ${periodUpper}`}
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-lg font-bold text-slate-900 dark:text-white">
                {formatCompactCount(salesVolume)}
              </div>
              {detail?.avgUnitPriceThb !== null && detail?.avgUnitPriceThb !== undefined && (
                <div className="mt-0.5 text-[11px] font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                  Avg {formatCompactThb(detail.avgUnitPriceThb)}
                </div>
              )}
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Followers
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-lg font-bold text-slate-900 dark:text-white">
                {formatCompactCount(followerCount)}
              </div>
              {followerGrowth !== null && followerGrowth !== 0 && (
                <div
                  className={`mt-0.5 text-[11px] font-mono-num tabular-nums font-semibold ${
                    followerGrowth > 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {followerGrowth > 0 ? '+' : ''}
                  {formatCompactCount(followerGrowth)}
                </div>
              )}
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Avg Views
              </div>
              <div className="mt-1 font-mono-num tabular-nums text-lg font-bold text-slate-900 dark:text-white">
                {formatCompactCount(avgViews)}
              </div>
              {detail?.gpmThb !== null && detail?.gpmThb !== undefined && (
                <div className="mt-0.5 text-[11px] font-mono-num tabular-nums text-teal-700 dark:text-teal-400 font-semibold">
                  GPM {formatCompactThb(detail.gpmThb)}
                </div>
              )}
            </div>

            {/* Interactive GMV Commission Earnings Estimator */}
            <div className="col-span-2 sm:col-span-4 rounded-xl bg-teal-50/55 dark:bg-teal-950/20 border border-teal-200/80 dark:border-teal-800/60 p-3.5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                    <Calculator className="w-3.5 h-3.5 shrink-0" />
                    <span>{`Est. Commission Earnings · ${periodUpper}`}</span>
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 font-mono-num tabular-nums">
                    {`GMV ${formatCompactThb(revenueThb)} × ${commissionEstimate.commissionPct}%`}
                  </div>
                </div>

                <div className="sm:text-right">
                  <div className="font-mono-num tabular-nums text-xl sm:text-2xl font-bold tracking-tight text-teal-700 dark:text-teal-300">
                    {formatCompactThb(commissionEstimate.estimatedEarningsThb)}
                  </div>
                  {commissionEstimate.estimatedEarningsThb >= 10_000 && (
                    <div className="text-[11px] font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                      {formatExactThb(commissionEstimate.estimatedEarningsThb)}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  role="group"
                  aria-label="Quick commission rate presets"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {COMMISSION_PRESET_RATES.map((rate) => {
                    const isActive = Math.abs(commissionPct - rate) < 0.01;
                    return (
                      <button
                        key={rate}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleSelectCommissionRate(rate)}
                        className={`h-8 px-2.5 rounded-lg border text-xs font-mono-num tabular-nums font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-teal-600 dark:bg-teal-500 border-teal-600 dark:border-teal-500 text-white dark:text-slate-950 shadow-xs'
                            : 'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-400 dark:hover:border-teal-600'
                        }`}
                      >
                        {rate}%
                      </button>
                    );
                  })}
                </div>

                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span>Custom</span>
                  <div className="relative">
                    <input
                      type="text"
                      inputMode="decimal"
                      aria-label="Custom commission percentage"
                      value={commissionInput}
                      onChange={(e) => handleCommissionInputChange(e.target.value)}
                      onBlur={handleCommissionInputBlur}
                      className="w-20 h-8 pl-2.5 pr-6 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-right text-xs font-mono-num tabular-nums font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500"
                    />
                    <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                      %
                    </span>
                  </div>
                </label>
              </div>

              <div className="space-y-1">
                <input
                  type="range"
                  min={1}
                  max={50}
                  step={0.5}
                  aria-label="Commission percentage slider"
                  value={Math.min(50, Math.max(1, commissionPct || 1))}
                  onChange={(e) => handleSelectCommissionRate(Number(e.target.value))}
                  className="w-full h-1.5 rounded-lg appearance-none bg-teal-200/80 dark:bg-teal-900/70 accent-teal-600 dark:accent-teal-400 cursor-pointer"
                />
                <div className="flex items-center justify-between text-[10px] font-mono-num tabular-nums text-slate-400">
                  <span>1%</span>
                  <span>15%</span>
                  <span>30%</span>
                  <span>50%</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-teal-200/60 dark:border-teal-800/50 text-xs">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Daily Avg
                  </div>
                  <div className="mt-0.5 font-mono-num tabular-nums font-bold text-slate-900 dark:text-white">
                    {formatCompactThb(commissionEstimate.dailyAvgThb)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {dateRange === 'last7Day' ? '30d Est. Pace' : '30d Total'}
                  </div>
                  <div className="mt-0.5 font-mono-num tabular-nums font-bold text-slate-900 dark:text-white">
                    {formatCompactThb(commissionEstimate.projected30dThb)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Est. / Unit
                  </div>
                  <div className="mt-0.5 font-mono-num tabular-nums font-bold text-slate-900 dark:text-white">
                    {commissionEstimate.perUnitThb !== null
                      ? formatCompactThb(commissionEstimate.perUnitThb)
                      : '—'}
                  </div>
                </div>
              </div>
            </div>

            {/* Creator Share of Total TikTok Shop Sales Calculator */}
            <div className="col-span-2 sm:col-span-4 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/90 dark:border-slate-800 p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <PieChart className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>{`Creator Share of TikTok Shop Sales · ${periodUpper}`}</span>
                </div>

                <div
                  role="group"
                  aria-label="Total TikTok Shop GMV source"
                  className="inline-flex items-center p-0.5 rounded-lg bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80"
                >
                  <button
                    type="button"
                    aria-pressed={shareSourceMode === 'market'}
                    onClick={() => setShareSourceMode('market')}
                    className={`h-7 px-2.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      shareSourceMode === 'market'
                        ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    TikTok Shop TH
                  </button>
                  <button
                    type="button"
                    aria-pressed={shareSourceMode === 'custom'}
                    onClick={() => setShareSourceMode('custom')}
                    className={`h-7 px-2.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      shareSourceMode === 'custom'
                        ? 'bg-white dark:bg-[#131B24] text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    Custom Shop GMV
                  </button>
                </div>
              </div>

              {shareSourceMode === 'custom' && (
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    Total Shop GMV (THB)
                  </label>
                  <div className="relative flex-1 min-w-0">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                      ฿
                    </span>
                    <input
                      type="text"
                      inputMode="text"
                      aria-label="Enter total TikTok Shop GMV in THB"
                      value={customShopGmvInput}
                      onChange={(e) => setCustomShopGmvInput(e.target.value)}
                      placeholder="e.g. 50M, 120,000,000, or 1.5B"
                      className="w-full h-9 pl-7 pr-3 rounded-lg bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-xs font-mono-num tabular-nums text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500"
                    />
                  </div>
                </div>
              )}

              {shopSalesShare ? (
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-num tabular-nums">
                      {`${formatCompactThb(shopSalesShare.creatorGmvThb)} / ${formatCompactThb(
                        shopSalesShare.totalShopGmvThb
                      )}`}
                    </div>
                    <div className="font-mono-num tabular-nums text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {formatSharePercentage(shopSalesShare.creatorSharePct)}
                    </div>
                  </div>

                  <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      style={{
                        width: `${Math.min(100, Math.max(shopSalesShare.creatorSharePct > 0 ? 1.5 : 0, shopSalesShare.creatorSharePct))}%`,
                      }}
                      className="h-full rounded-full bg-teal-600 dark:bg-teal-400 transition-all duration-200"
                    />
                  </div>

                  {shopSalesShare.isExceedingBase && (
                    <p className="text-[11px] text-amber-600 dark:text-amber-400">
                      Creator GMV exceeds the entered Shop GMV (100%+). Check that both use the same {periodTag} timeframe.
                    </p>
                  )}

                  <div className="grid grid-cols-3 gap-2 pt-1.5 border-t border-slate-100 dark:border-slate-800/90 text-xs">
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Creator Share
                      </div>
                      <div className="mt-0.5 font-mono-num tabular-nums font-bold text-teal-700 dark:text-teal-400">
                        {formatSharePercentage(shopSalesShare.creatorSharePct)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Other Sales
                      </div>
                      <div className="mt-0.5 font-mono-num tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                        {`${formatSharePercentage(shopSalesShare.remainingSharePct)} (${formatCompactThb(
                          shopSalesShare.remainingGmvThb
                        )})`}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Of Top 100 Aff.
                      </div>
                      <div className="mt-0.5 font-mono-num tabular-nums font-bold text-slate-900 dark:text-white">
                        {top100AffiliateShare
                          ? formatSharePercentage(top100AffiliateShare.creatorSharePct)
                          : '—'}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg bg-slate-50/90 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/80 p-2.5 text-xs">
                  <div className="text-slate-600 dark:text-slate-300 space-y-0.5">
                    {shareSourceMode === 'market' ? (
                      <>
                        <div>
                          {`Sync Product Rank Board (${periodTag}) to load Total TikTok Shop TH GMV automatically, or switch to Custom Shop GMV.`}
                        </div>
                        {top100AffiliateShare && (
                          <div className="font-mono-num tabular-nums text-[11px] text-teal-700 dark:text-teal-400 font-semibold">
                            {`Share of Top 100 Affiliate Creators: ${formatSharePercentage(
                              top100AffiliateShare.creatorSharePct
                            )}`}
                          </div>
                        )}
                      </>
                    ) : (
                      <span>
                        Enter a shop&apos;s total {periodTag} GMV (e.g. 50M or 120,000,000) to calculate this creator&apos;s sales share %.
                      </span>
                    )}
                  </div>

                  {shareSourceMode === 'market' && onSyncMarketGmv && kalodataStatus.connected && (
                    <button
                      type="button"
                      onClick={onSyncMarketGmv}
                      className="h-8 px-3 rounded-lg bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {`Sync Market GMV (${periodTag})`}
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Revenue Channel Breakdown */}
          <section className="rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Revenue Channel Breakdown
              </h3>
              <div className="flex items-center gap-3 text-xs font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                {videoCount !== null && (
                  <span className="inline-flex items-center gap-1" title="Videos">
                    <Film className="w-3.5 h-3.5" />
                    {videoCount}
                  </span>
                )}
                {liveCount !== null && (
                  <span className="inline-flex items-center gap-1" title="Lives">
                    <Radio className="w-3.5 h-3.5" />
                    {liveCount}
                  </span>
                )}
                {productCount !== null && (
                  <span className="inline-flex items-center gap-1" title="Products">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    {productCount}
                  </span>
                )}
              </div>
            </div>

            {channelTotal > 0 ? (
              <>
                <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
                  {videoPct > 0 && (
                    <div
                      style={{ width: `${videoPct}%` }}
                      className="bg-teal-500 dark:bg-teal-400 h-full"
                    />
                  )}
                  {livePct > 0 && (
                    <div
                      style={{ width: `${livePct}%` }}
                      className="bg-amber-500 dark:bg-amber-400 h-full"
                    />
                  )}
                  {shopPct > 0 && (
                    <div
                      style={{ width: `${shopPct}%` }}
                      className="bg-slate-400 dark:bg-slate-500 h-full"
                    />
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-lg bg-slate-50/90 dark:bg-slate-800/50 p-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="w-2 h-2 rounded-full bg-teal-500 dark:bg-teal-400" />
                      <span>Short Video</span>
                    </div>
                    <div className="mt-1 font-mono-num tabular-nums font-bold text-slate-900 dark:text-white">
                      {formatCompactThb(videoRevenueThb)}
                    </div>
                    <div className="text-[11px] font-mono-num tabular-nums text-slate-400">
                      {videoPct}%
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-50/90 dark:bg-slate-800/50 p-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="w-2 h-2 rounded-full bg-amber-500 dark:bg-amber-400" />
                      <span>Livestream</span>
                    </div>
                    <div className="mt-1 font-mono-num tabular-nums font-bold text-slate-900 dark:text-white">
                      {formatCompactThb(liveRevenueThb)}
                    </div>
                    <div className="text-[11px] font-mono-num tabular-nums text-slate-400">
                      {livePct}%
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-50/90 dark:bg-slate-800/50 p-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-500" />
                      <span>Showcase</span>
                    </div>
                    <div className="mt-1 font-mono-num tabular-nums font-bold text-slate-900 dark:text-white">
                      {formatCompactThb(shopRevenueThb)}
                    </div>
                    <div className="text-[11px] font-mono-num tabular-nums text-slate-400">
                      {shopPct}%
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Channel breakdown unavailable for this timeframe.
              </p>
            )}
          </section>

          {/* Deep Detail Loading Placeholder */}
          {isLoading && !detail && (
            <div className="space-y-3" aria-busy="true">
              <div className="h-24 rounded-xl bg-slate-100 dark:bg-slate-800/60 animate-pulse" />
              <div className="h-28 rounded-xl bg-slate-100 dark:bg-slate-800/60 animate-pulse" />
            </div>
          )}

          {/* Deep Details: Bio, Linked Shop & Categories */}
          {detail && (detail.bio || detail.linkedShopName || (detail.categories && detail.categories.length > 0)) && (
            <section className="rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Creator Profile
              </h3>
              {detail.bio && (
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {detail.bio}
                </p>
              )}
              {detail.linkedShopName && (
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <Store className="w-3.5 h-3.5 text-slate-400" />
                  <span>Linked Shop:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {detail.linkedShopName}
                  </span>
                </div>
              )}
              {detail.categories && detail.categories.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {detail.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Deep Details: Daily Revenue Trend */}
          {detail?.revenueTrend && detail.revenueTrend.length >= 2 && (
            <section className="rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2.5">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {`Daily GMV Trend (${periodTag})`}
                </h3>
              </div>
              <RevenueSparkline values={detail.revenueTrend} />
            </section>
          )}

          {/* Deep Details: Engagement & Live Efficiency */}
          {detail &&
            (detail.engagementRate !== null ||
              detail.avgLiveViews !== null ||
              detail.gpmThb !== null ||
              detail.avgUnitPriceThb !== null) && (
              <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="rounded-xl bg-slate-50/90 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800 p-2.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Engagement
                  </div>
                  <div className="mt-0.5 font-mono-num tabular-nums text-sm font-bold text-slate-900 dark:text-white">
                    {detail.engagementRate !== null ? `${detail.engagementRate.toFixed(1)}%` : '—'}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50/90 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800 p-2.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    GPM (1K Views)
                  </div>
                  <div className="mt-0.5 font-mono-num tabular-nums text-sm font-bold text-slate-900 dark:text-white">
                    {formatCompactThb(detail.gpmThb)}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50/90 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800 p-2.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Avg Live Views
                  </div>
                  <div className="mt-0.5 font-mono-num tabular-nums text-sm font-bold text-slate-900 dark:text-white">
                    {formatCompactCount(detail.avgLiveViews)}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50/90 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800 p-2.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Avg Item Price
                  </div>
                  <div className="mt-0.5 font-mono-num tabular-nums text-sm font-bold text-slate-900 dark:text-white">
                    {formatCompactThb(detail.avgUnitPriceThb)}
                  </div>
                </div>
              </section>
            )}

          {/* Deep Details: Contact & Social Info */}
          {contactEntries.length > 0 && (
            <section className="rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2.5">
              <div className="flex items-center gap-1.5">
                <MessageCircle className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Contact &amp; Social Channels
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {contactEntries.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50/90 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
                  >
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                        {item.key === 'email' ? (
                          <Mail className="w-3 h-3" />
                        ) : (
                          <Users className="w-3 h-3" />
                        )}
                        <span>{item.label}</span>
                      </div>
                      <div className="text-xs font-medium text-slate-800 dark:text-slate-100 truncate">
                        {item.value}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyContact(item.key, item.value)}
                      className="h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      {copiedKey === item.key ? (
                        <>
                          <Check className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Deep Details: Top Promoted Products */}
          {detail?.topProducts && detail.topProducts.length > 0 && (
            <section className="rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2.5">
              <div className="flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Top Promoted Products
                </h3>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {detail.topProducts.map((prod) => {
                  const safeImg = getSafeHttpUrl(prod.imageUrl);
                  const safeUrl = getSafeHttpUrl(prod.productUrl);
                  return (
                    <div key={prod.id} className="py-2.5 first:pt-0 last:pb-0 flex items-center gap-3">
                      {safeImg ? (
                        <img
                          src={safeImg}
                          alt={prod.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-lg object-cover border border-slate-200/80 dark:border-slate-700 shrink-0 bg-slate-100 dark:bg-slate-800"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shrink-0">
                          <ShoppingBag className="w-4 h-4 text-slate-400" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 line-clamp-1">
                          {prod.title}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                          {prod.priceThb !== null && <span>{formatCompactThb(prod.priceThb)}</span>}
                          {prod.revenueThb !== null && (
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              GMV {formatCompactThb(prod.revenueThb)}
                            </span>
                          )}
                          {prod.salesVolume !== null && (
                            <span>{formatCompactCount(prod.salesVolume)} sold</span>
                          )}
                        </div>
                      </div>
                      {safeUrl && (
                        <a
                          href={safeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1 shrink-0"
                        >
                          <span>View</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Deep Details: Top Videos */}
          {detail?.topVideos && detail.topVideos.length > 0 && (
            <section className="rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2.5">
              <div className="flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Top Shoppable Videos
                </h3>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {detail.topVideos.map((vid) => {
                  const safeCover = getSafeHttpUrl(vid.coverUrl);
                  const safeUrl = getSafeHttpUrl(vid.videoUrl);
                  return (
                    <div key={vid.id} className="py-2.5 first:pt-0 last:pb-0 flex items-center gap-3">
                      {safeCover ? (
                        <img
                          src={safeCover}
                          alt={vid.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-11 h-14 rounded-lg object-cover border border-slate-200/80 dark:border-slate-700 shrink-0 bg-slate-100 dark:bg-slate-800"
                        />
                      ) : (
                        <div className="w-11 h-14 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shrink-0">
                          <Film className="w-4 h-4 text-slate-400" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 line-clamp-2">
                          {vid.title}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] font-mono-num tabular-nums text-slate-500 dark:text-slate-400">
                          {vid.views !== null && <span>{formatCompactCount(vid.views)} views</span>}
                          {vid.revenueThb !== null && (
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              GMV {formatCompactThb(vid.revenueThb)}
                            </span>
                          )}
                          {vid.salesVolume !== null && (
                            <span>{formatCompactCount(vid.salesVolume)} sold</span>
                          )}
                        </div>
                      </div>
                      {safeUrl && (
                        <a
                          href={safeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1 shrink-0"
                        >
                          <span>Watch</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
