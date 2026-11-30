import { type ReactNode, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useBackHistoryLayer } from '../lib/backHistory';

export interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  historyKey: string;
  mode?: 'responsive' | 'sheet' | 'dialog';
  maxWidthClass?: string;
  ariaLabel?: string;
  labelledBy?: string;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  '[href]',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

let lockCount = 0;
let prevOverflow = '';
const openStack: symbol[] = [];

function getFocusable(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null || el.getClientRects().length > 0
  );
}

export function BottomSheet({
  isOpen,
  onClose,
  historyKey,
  mode = 'responsive',
  maxWidthClass = 'max-w-md',
  ariaLabel,
  labelledBy,
  children,
}: BottomSheetProps) {
  const prefersReducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [keyboardInset, setKeyboardInset] = useState(0);

  useBackHistoryLayer(isOpen, onClose, historyKey);

  useEffect(() => {
    if (!isOpen) return;

    const token = Symbol(historyKey);
    openStack.push(token);

    if (lockCount === 0) {
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    lockCount += 1;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const raf = window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel || panel.contains(document.activeElement)) return;
      const focusables = getFocusable(panel);
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true });
      } else {
        panel.focus({ preventScroll: true });
      }
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (openStack[openStack.length - 1] !== token) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const focusables = getFocusable(panel);
        if (focusables.length === 0) {
          e.preventDefault();
          panel.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey) {
          if (!active || active === first || !panel.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !panel.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const syncViewport = () => {
      const vv = window.visualViewport;
      if (!vv) {
        setKeyboardInset(0);
        return;
      }
      const layoutH = window.innerHeight || document.documentElement.clientHeight;
      const inset = Math.max(0, Math.round(layoutH - vv.height - (vv.offsetTop || 0)));
      setKeyboardInset(inset > 60 ? inset : 0);
    };

    syncViewport();
    const vv = window.visualViewport;
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('resize', syncViewport, { passive: true });
    vv?.addEventListener('resize', syncViewport, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('resize', syncViewport);
      vv?.removeEventListener('resize', syncViewport);

      const idx = openStack.lastIndexOf(token);
      if (idx !== -1) openStack.splice(idx, 1);

      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        document.body.style.overflow = prevOverflow;
      }

      const prevEl = previousFocusRef.current;
      previousFocusRef.current = null;
      if (prevEl && prevEl.isConnected) {
        window.requestAnimationFrame(() => prevEl.focus({ preventScroll: true }));
      }
    };
  }, [isOpen, historyKey]);

  const wrapperClass =
    mode === 'sheet'
      ? 'items-end justify-center p-0'
      : mode === 'dialog'
        ? 'items-center justify-center p-4 sm:p-6'
        : 'items-end sm:items-center justify-center p-0 sm:p-6';

  const panelClass =
    mode === 'sheet'
      ? 'rounded-t-2xl border-t border-x pb-safe max-h-[88dvh]'
      : mode === 'dialog'
        ? 'rounded-2xl border max-h-[88dvh]'
        : 'rounded-t-2xl sm:rounded-2xl border-t border-x sm:border pb-safe sm:pb-0 max-h-[88dvh]';

  const showHandle = mode === 'sheet' || mode === 'responsive';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={`fixed inset-0 z-50 flex ${wrapperClass}`}
          style={keyboardInset > 0 ? { paddingBottom: `${keyboardInset}px` } : undefined}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          aria-label={!labelledBy ? ariaLabel : undefined}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full ${maxWidthClass} flex flex-col overflow-hidden bg-[var(--surface-card)] border-[var(--border-default)] focus:outline-none ${panelClass}`}
          >
            {showHandle && (
              <div
                className={`${
                  mode === 'sheet' ? 'flex' : 'flex sm:hidden'
                } justify-center pt-3 pb-1 shrink-0`}
              >
                <span
                  aria-hidden="true"
                  className="w-9 h-1 rounded-full bg-[var(--border-strong)]"
                />
              </div>
            )}
            <div className="overflow-y-auto flex-1">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Dialog(props: Omit<BottomSheetProps, 'mode'>) {
  return <BottomSheet {...props} mode="dialog" />;
}
