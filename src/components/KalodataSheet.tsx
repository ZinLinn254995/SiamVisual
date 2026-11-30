import { useState, type FormEvent } from 'react';
import { AlertCircle, Coins, RefreshCw, Unplug, X } from 'lucide-react';
import { UI_STRINGS } from '../i18n';
import type { KalodataStatus, Language } from '../types';
import { BottomSheet } from './BottomSheet';
import { IconButton } from './IconButton';

export interface KalodataSheetProps {
  isOpen: boolean;
  onClose: () => void;
  status: KalodataStatus;
  language: Language;
  isConnecting: boolean;
  isRefreshing: boolean;
  error: string | null;
  onConnect: (apiKey: string) => Promise<void>;
  onRefresh: () => Promise<void>;
  onDisconnect: () => Promise<void>;
}

function formatCredits(value: number | null | undefined, unit: string): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—';
  const rounded = Math.round(value * 100) / 100;
  const num = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0$/, '');
  return `${num} ${unit}`;
}

export function KalodataSheet({
  isOpen,
  onClose,
  status,
  language,
  isConnecting,
  isRefreshing,
  error,
  onConnect,
  onRefresh,
  onDisconnect,
}: KalodataSheetProps) {
  const ui = UI_STRINGS[language];
  const [apiKeyInput, setApiKeyInput] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = apiKeyInput.trim();
    if (!trimmed) return;
    await onConnect(trimmed);
    setApiKeyInput('');
  }

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      historyKey="kalodata_sheet"
      mode="responsive"
      maxWidthClass="max-w-sm"
      ariaLabel="Kalodata"
    >
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[var(--text-primary)]">
            <Coins className="w-4 h-4 text-[var(--accent)]" />
            <span className="text-base font-semibold">Kalodata</span>
          </div>
          <IconButton
            icon={<X className="w-4 h-4" />}
            label={ui.actions.close}
            onClick={onClose}
          />
        </div>

        {status.connected ? (
          <div className="space-y-4">
            <div className="rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-subtle)]/60 divide-y divide-[var(--border-subtle)]">
              <div className="flex items-center justify-between px-4 py-3 text-sm">
                <span className="text-[var(--text-secondary)]">{ui.kalodata.balance}</span>
                <span className="font-mono-num tabular-nums font-semibold text-[var(--accent-text)]">
                  {formatCredits(status.balance?.available, ui.topBar.creditsUnit)}
                </span>
              </div>
              {status.maskedKey && (
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-[var(--text-secondary)]">{ui.kalodata.apiKey}</span>
                  <span className="font-mono-num text-xs text-[var(--text-primary)]">
                    {status.maskedKey}
                  </span>
                </div>
              )}
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-[var(--radius-control)] bg-[var(--danger-soft)] text-[var(--danger-text)] text-xs font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={isRefreshing}
                onClick={() => void onRefresh()}
                className="min-h-[44px] px-4 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] hover:bg-[var(--surface-hover)] text-sm font-medium text-[var(--text-primary)] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span>{ui.actions.refresh}</span>
              </button>

              {status.keySource === 'ui' && (
                <button
                  type="button"
                  onClick={() => void onDisconnect()}
                  className="min-h-[44px] px-4 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] hover:border-[var(--danger)]/40 text-sm font-medium text-[var(--danger-text)] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  <Unplug className="w-4 h-4" />
                  <span>{ui.actions.disconnect}</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder={ui.placeholders.apiKey}
              autoComplete="off"
              className="w-full h-11 px-3.5 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-teal-500/20"
            />

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-[var(--radius-control)] bg-[var(--danger-soft)] text-[var(--danger-text)] text-xs font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isConnecting || !apiKeyInput.trim()}
              className="w-full min-h-[44px] px-4 rounded-[var(--radius-control)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] text-sm font-medium transition-colors cursor-pointer disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {ui.actions.connect}
            </button>
          </form>
        )}
      </div>
    </BottomSheet>
  );
}
