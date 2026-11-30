import { AlertTriangle, Coins, KeyRound, X } from 'lucide-react';
import type { KalodataLimitSettings, KalodataStatus } from '../types';
import { BottomSheet } from './BottomSheet';

export interface CreditConfirmRequest {
  title: string;
  actionLabel: string;
  estimatedCost: number;
  detail?: string | null;
  onConfirm: () => void | Promise<void>;
}

interface CreditConfirmDialogProps {
  request: CreditConfirmRequest | null;
  kalodataStatus: KalodataStatus;
  kalodataLimits: KalodataLimitSettings;
  isOnline: boolean;
  onOpenConnect: () => void;
  onClose: () => void;
}

function formatCredits(val: number): string {
  const rounded = Math.round(val * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0$/, '');
}

export function CreditConfirmDialog({
  request,
  kalodataStatus,
  kalodataLimits,
  isOnline,
  onOpenConnect,
  onClose,
}: CreditConfirmDialogProps) {
  const est = request ? Math.max(0, Math.round(request.estimatedCost * 100) / 100) : 0;
  const isConnected = kalodataStatus.connected;
  const available =
    isConnected && kalodataStatus.balance && typeof kalodataStatus.balance.available === 'number'
      ? kalodataStatus.balance.available
      : null;
  const afterBalance = available !== null ? Math.max(0, Math.round((available - est) * 100) / 100) : null;

  let blockReason: string | null = null;
  if (!isOnline) {
    blockReason = 'You are offline. Reconnect to run this action.';
  } else if (!isConnected) {
    blockReason = 'Connect your Kalodata API key first.';
  } else if (
    kalodataLimits.maxSpendCredits !== null &&
    kalodataLimits.trackedSpentCredits + est > kalodataLimits.maxSpendCredits + 0.0001
  ) {
    blockReason = `Exceeds max spend limit (${formatCredits(kalodataLimits.maxSpendCredits)} cr).`;
  } else if (available !== null && available < est) {
    blockReason = `Insufficient balance (${formatCredits(available)} cr available).`;
  } else if (
    available !== null &&
    kalodataLimits.minBalanceReserve !== null &&
    kalodataLimits.minBalanceReserve > 0 &&
    available - est < kalodataLimits.minBalanceReserve - 0.0001
  ) {
    blockReason = `Would drop below ${formatCredits(kalodataLimits.minBalanceReserve)} cr reserve.`;
  }

  const handleConfirm = () => {
    if (!request) return;
    if (!isConnected) {
      onClose();
      onOpenConnect();
      return;
    }
    if (blockReason) return;
    const action = request.onConfirm;
    onClose();
    void action();
  };

  return (
    <BottomSheet
      isOpen={Boolean(request)}
      onClose={onClose}
      historyKey="credit-confirm"
      variant="dialog"
      maxWidthClass="max-w-sm"
      zIndexClass="z-[70]"
      labelledBy="credit-confirm-title"
    >
      {request && (
        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200/80 dark:border-teal-800/70 text-teal-700 dark:text-teal-300 inline-flex items-center justify-center shrink-0">
                <Coins className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <h2
                  id="credit-confirm-title"
                  className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug"
                >
                  {request.title}
                </h2>
                {request.detail && (
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                    {request.detail}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="h-9 w-9 -mr-1.5 -mt-1 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Credit Summary */}
          <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-900/50 divide-y divide-slate-200/75 dark:divide-slate-800/80">
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Estimated Cost
              </span>
              <span className="font-mono-num tabular-nums text-sm font-bold text-teal-700 dark:text-teal-300">
                ~{formatCredits(est)} cr
              </span>
            </div>

            {available !== null && (
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Balance
                </span>
                <span className="font-mono-num tabular-nums text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {formatCredits(available)} cr
                  {afterBalance !== null && (
                    <span className="text-slate-400 dark:text-slate-500 font-normal">
                      {' '}
                      → {formatCredits(afterBalance)} cr
                    </span>
                  )}
                </span>
              </div>
            )}
          </div>

          {/* Warning / Disconnected Banner */}
          {blockReason && (
            <div className="rounded-xl border border-amber-200/90 dark:border-amber-800/60 bg-amber-50/80 dark:bg-amber-950/30 px-3 py-2.5 flex items-start gap-2 text-xs font-medium text-amber-800 dark:text-amber-300">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{blockReason}</span>
            </div>
          )}

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2.5 pt-0.5">
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-xl border border-slate-200/95 dark:border-slate-700 bg-white dark:bg-[#131B24] text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              Cancel
            </button>

            {!isConnected && isOnline ? (
              <button
                type="button"
                onClick={handleConfirm}
                className="h-11 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <KeyRound className="w-4 h-4 shrink-0" />
                <span>Connect API</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={Boolean(blockReason)}
                onClick={handleConfirm}
                className="h-11 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <span>{request.actionLabel}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </BottomSheet>
  );
}
