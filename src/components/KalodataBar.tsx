import { useState } from 'react';
import {
  Check,
  ClipboardPaste,
  KeyRound,
  Loader2,
  RefreshCw,
  Shield,
  Unplug,
  X,
} from 'lucide-react';
import type { Translations } from '../i18n';
import type { KalodataLimitSettings, KalodataStatus } from '../types';

interface KalodataBarProps {
  status: KalodataStatus;
  limits: KalodataLimitSettings;
  isConnecting: boolean;
  isRefreshingBalance: boolean;
  connectError: string | null;
  t: Translations;
  onConnect: (apiKey: string) => Promise<boolean>;
  onDisconnect: () => Promise<void>;
  onRefreshBalance: () => Promise<void>;
  onSaveLimits: (next: KalodataLimitSettings) => void;
  onClose?: () => void;
}

export function KalodataBar({
  status,
  limits,
  isConnecting,
  isRefreshingBalance,
  connectError,
  t,
  onConnect,
  onDisconnect,
  onRefreshBalance,
  onSaveLimits,
  onClose,
}: KalodataBarProps) {
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [isEditingKey, setIsEditingKey] = useState(!status.connected);
  const [showLimits, setShowLimits] = useState(false);
  const [pasteNotice, setPasteNotice] = useState<string | null>(null);
  const [maxSpendDraft, setMaxSpendDraft] = useState(
    limits.maxSpendCredits !== null ? String(limits.maxSpendCredits) : ''
  );
  const [minReserveDraft, setMinReserveDraft] = useState(
    limits.minBalanceReserve !== null ? String(limits.minBalanceReserve) : ''
  );

  async function handlePasteKey() {
    setPasteNotice(null);
    try {
      const clip = await navigator.clipboard.readText();
      if (clip.trim()) {
        setApiKeyInput(clip.trim());
      }
    } catch {
      setPasteNotice(t.kalodata.pasteDeniedNote);
    }
  }

  async function handleSubmitConnect(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = apiKeyInput.trim();
    if (!trimmed) return;
    const ok = await onConnect(trimmed);
    if (ok) {
      setApiKeyInput('');
      setIsEditingKey(false);
    }
  }

  function handleSaveLimitDraft() {
    const parsedMax = maxSpendDraft.trim() ? Number(maxSpendDraft.trim()) : null;
    const parsedReserve = minReserveDraft.trim() ? Number(minReserveDraft.trim()) : null;
    onSaveLimits({
      ...limits,
      maxSpendCredits:
        parsedMax !== null && Number.isFinite(parsedMax) && parsedMax > 0 ? parsedMax : null,
      minBalanceReserve:
        parsedReserve !== null && Number.isFinite(parsedReserve) && parsedReserve >= 0
          ? parsedReserve
          : null,
    });
    setShowLimits(false);
  }

  const showKeyForm = !status.connected || isEditingKey;

  return (
    <div className="rounded-xl bg-white dark:bg-[#131B24] border border-slate-200/90 dark:border-slate-800 p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <KeyRound className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
            {t.kalodata.title}
          </span>
          {status.connected && status.balance?.available !== null && status.balance?.available !== undefined && (
            <span className="text-xs font-mono-num font-semibold text-teal-700 dark:text-teal-400">
              · {status.balance.available.toLocaleString()} {t.kalodata.creditsUnit}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {status.connected && (
            <>
              <button
                type="button"
                disabled={isRefreshingBalance}
                onClick={() => void onRefreshBalance()}
                className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500/70 inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingBalance ? 'animate-spin' : ''}`} />
                <span>{t.kalodata.refreshBalance}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowLimits((prev) => !prev)}
                className={`h-8 px-2.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  showLimits
                    ? 'border-teal-500/80 bg-teal-50/75 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500/70'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>{t.kalodata.limitBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsEditingKey((prev) => !prev)}
                className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer"
              >
                {isEditingKey ? t.kalodata.cancel : t.kalodata.changeKey}
              </button>

              <button
                type="button"
                onClick={() => void onDisconnect()}
                className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-rose-600 dark:text-rose-400 hover:border-rose-300 dark:hover:border-rose-800 inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Unplug className="w-3.5 h-3.5" />
                <span>{t.kalodata.disconnect}</span>
              </button>
            </>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={t.kalodata.closeBtn}
              className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {showKeyForm && (
        <form onSubmit={handleSubmitConnect} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1 min-w-0">
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder={t.kalodata.inputPlaceholder}
              autoComplete="off"
              className="w-full h-10 pl-3 pr-20 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D131A] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              type="button"
              onClick={() => void handlePasteKey()}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 h-7 px-2 rounded-md text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 inline-flex items-center gap-1 cursor-pointer"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              <span>{t.kalodata.pasteBtn}</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={isConnecting || !apiKeyInput.trim()}
            className="h-10 px-4 rounded-lg bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
          >
            {isConnecting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Check className="w-4 h-4" />
            )}
            <span>{isConnecting ? t.kalodata.connectingBtn : t.kalodata.connectBtn}</span>
          </button>
        </form>
      )}

      {(connectError || pasteNotice) && (
        <p className="text-xs text-rose-600 dark:text-rose-400">
          {connectError || pasteNotice}
        </p>
      )}

      {showLimits && (
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end">
          <label className="block">
            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
              {t.kalodata.maxSpendLabel}
            </span>
            <input
              type="number"
              min="0"
              step="0.5"
              value={maxSpendDraft}
              onChange={(e) => setMaxSpendDraft(e.target.value)}
              placeholder={t.kalodata.maxSpendPlaceholder}
              className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D131A] text-xs font-mono-num text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </label>

          <label className="block">
            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
              {t.kalodata.minReserveLabel}
            </span>
            <input
              type="number"
              min="0"
              step="1"
              value={minReserveDraft}
              onChange={(e) => setMinReserveDraft(e.target.value)}
              placeholder={t.kalodata.minReservePlaceholder}
              className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D131A] text-xs font-mono-num text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </label>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveLimitDraft}
              className="flex-1 h-9 px-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer"
            >
              {t.kalodata.saveLimitBtn}
            </button>
            <button
              type="button"
              onClick={() => {
                setMaxSpendDraft('');
                setMinReserveDraft('');
                onSaveLimits({
                  maxSpendCredits: null,
                  minBalanceReserve: null,
                  trackedSpentCredits: 0,
                });
              }}
              className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              {t.kalodata.clearLimitBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
