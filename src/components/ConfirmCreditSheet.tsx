import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AlertCircle, Coins } from 'lucide-react';
import { UI_STRINGS } from '../i18n';
import type { Language } from '../types';
import { BottomSheet } from './BottomSheet';

function formatCredits(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0$/, '');
}

export interface ConfirmCreditSheetProps {
  isOpen: boolean;
  actionLabel?: string;
  cost: number;
  balance: number | null;
  connected: boolean;
  language: Language;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmCreditSheet({
  isOpen,
  actionLabel,
  cost,
  balance,
  connected,
  language,
  onCancel,
  onConfirm,
}: ConfirmCreditSheetProps) {
  const ui = UI_STRINGS[language];
  const hasBalance = balance !== null && Number.isFinite(balance);
  const balanceAfter = hasBalance ? Math.round((balance - cost) * 100) / 100 : null;
  const isInsufficient = !connected || !hasBalance || (balanceAfter !== null && balanceAfter < -0.0001);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onCancel}
      historyKey="confirm_credit_sheet"
      mode="responsive"
      maxWidthClass="max-w-sm"
      ariaLabel={actionLabel || ui.creditConfirm.cost}
    >
      <div className="p-5 sm:p-6 space-y-5">
        {actionLabel && (
          <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
            <Coins className="w-4 h-4 text-[var(--accent)] shrink-0" />
            <span className="text-base font-semibold truncate">{actionLabel}</span>
          </div>
        )}

        <div className="rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-subtle)]/60 divide-y divide-[var(--border-subtle)]">
          <div className="flex items-center justify-between px-4 py-3 text-sm">
            <span className="text-[var(--text-secondary)]">{ui.creditConfirm.cost}</span>
            <span className="font-mono-num tabular-nums font-semibold text-[var(--text-primary)]">
              -{formatCredits(cost)} {ui.topBar.creditsUnit}
            </span>
          </div>

          <div className="flex items-center justify-between px-4 py-3 text-sm">
            <span className="text-[var(--text-secondary)]">{ui.creditConfirm.balance}</span>
            <span className="font-mono-num tabular-nums text-[var(--text-primary)]">
              {hasBalance ? `${formatCredits(balance)} ${ui.topBar.creditsUnit}` : '—'}
            </span>
          </div>

          <div className="flex items-center justify-between px-4 py-3 text-sm">
            <span className="text-[var(--text-secondary)]">{ui.creditConfirm.after}</span>
            <span
              className={`font-mono-num tabular-nums font-semibold ${
                isInsufficient ? 'text-[var(--danger)]' : 'text-[var(--accent-text)]'
              }`}
            >
              {balanceAfter !== null
                ? `${formatCredits(Math.max(0, balanceAfter))} ${ui.topBar.creditsUnit}`
                : '—'}
            </span>
          </div>
        </div>

        {isInsufficient && (
          <div
            role="alert"
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-[var(--radius-control)] bg-[var(--danger-soft)] text-[var(--danger-text)] text-xs font-medium"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>
              {!connected ? ui.creditConfirm.notConnected : ui.creditConfirm.insufficient}
            </span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-4 rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--surface-card)] hover:bg-[var(--surface-hover)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {ui.actions.cancel}
          </button>
          <button
            type="button"
            disabled={isInsufficient}
            onClick={onConfirm}
            className="min-h-[44px] px-4 rounded-[var(--radius-control)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] text-sm font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {ui.actions.confirm}
          </button>
        </div>
      </div>
    </BottomSheet>
  );
}

interface PendingCreditAction {
  cost: number;
  label?: string;
  run: () => void | Promise<void>;
}

interface CreditActionContextValue {
  requestCreditAction: (action: PendingCreditAction) => void;
}

const CreditActionContext = createContext<CreditActionContextValue | null>(null);

export interface CreditActionProviderProps {
  balance: number | null;
  connected: boolean;
  language: Language;
  children: ReactNode;
}

export function CreditActionProvider({
  balance,
  connected,
  language,
  children,
}: CreditActionProviderProps) {
  const [pending, setPending] = useState<PendingCreditAction | null>(null);

  const requestCreditAction = useCallback((action: PendingCreditAction) => {
    if (action.cost <= 0) {
      void action.run();
      return;
    }
    setPending(action);
  }, []);

  const handleCancel = useCallback(() => {
    setPending(null);
  }, []);

  const handleConfirm = useCallback(() => {
    if (!pending) return;
    const fn = pending.run;
    setPending(null);
    void fn();
  }, [pending]);

  return (
    <CreditActionContext.Provider value={{ requestCreditAction }}>
      {children}
      <ConfirmCreditSheet
        isOpen={pending !== null}
        actionLabel={pending?.label}
        cost={pending?.cost ?? 0}
        balance={balance}
        connected={connected}
        language={language}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
      />
    </CreditActionContext.Provider>
  );
}

/**
 * Wraps any action with a credit confirmation gate.
 * Zero-cost actions execute immediately; positive-cost actions open ConfirmCreditSheet first.
 */
export function useCreditAction<TArgs extends unknown[]>(
  cost: number,
  fn: (...args: TArgs) => void | Promise<void>,
  label?: string
): (...args: TArgs) => void {
  const ctx = useContext(CreditActionContext);
  const fnRef = useRef(fn);
  fnRef.current = fn;

  return useCallback(
    (...args: TArgs) => {
      if (cost <= 0 || !ctx) {
        void fnRef.current(...args);
        return;
      }
      ctx.requestCreditAction({
        cost,
        label,
        run: () => fnRef.current(...args),
      });
    },
    [cost, ctx, label]
  );
}
