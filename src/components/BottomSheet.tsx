import {
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useBackHistoryLayer } from '../lib/backHistory';

export interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  historyKey: string;
  variant?: 'sheet' | 'dialog';
  maxWidthClass?: string;
  zIndexClass?: string;
  backdropClassName?: string;
  panelClassName?: string;
  ariaLabel?: string;
  labelledBy?: string;
  showHandleOnDesktop?: boolean;
  showMobileHandle?: boolean;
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

let bodyScrollLockCount = 0;
let previousBodyOverflow = '';
const activeSheetStack: symbol[] = [];

function getFocusableElements(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null || el.getClientRects().length > 0
  );
}

export function BottomSheet({
  isOpen,
  onClose,
  historyKey,
  variant = 'sheet',
  maxWidthClass = 'max-w-lg',
  zIndexClass = 'z-50',
  backdropClassName = 'bg-slate-950/50 backdrop-blur-[2px]',
  panelClassName = '',
  ariaLabel,
  labelledBy,
  showHandleOnDesktop = false,
  showMobileHandle = true,
  children,
}: BottomSheetProps) {
  const prefersReducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [keyboardInset, setKeyboardInset] = useState(0);
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartYRef = useRef<number | null>(null);
  const dragStartTimeRef = useRef<number>(0);

  useBackHistoryLayer(isOpen, onClose, historyKey);

  useEffect(() => {
    if (!isOpen) {
      setDragOffsetY(0);
      setIsDragging(false);
      dragStartYRef.current = null;
      return;
    }

    const token = Symbol(historyKey);
    activeSheetStack.push(token);

    if (bodyScrollLockCount === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    bodyScrollLockCount += 1;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const raf = window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel || panel.contains(document.activeElement)) return;
      const focusables = getFocusableElements(panel);
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true });
      } else {
        panel.focus({ preventScroll: true });
      }
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeSheetStack[activeSheetStack.length - 1] !== token) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const focusables = getFocusableElements(panel);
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
    vv?.addEventListener('scroll', syncViewport, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('resize', syncViewport);
      vv?.removeEventListener('resize', syncViewport);
      vv?.removeEventListener('scroll', syncViewport);

      const idx = activeSheetStack.lastIndexOf(token);
      if (idx !== -1) activeSheetStack.splice(idx, 1);

      bodyScrollLockCount = Math.max(0, bodyScrollLockCount - 1);
      if (bodyScrollLockCount === 0) {
        document.body.style.overflow = previousBodyOverflow;
      }

      const prevEl = previousFocusRef.current;
      previousFocusRef.current = null;
      if (prevEl && prevEl.isConnected) {
        window.requestAnimationFrame(() => prevEl.focus({ preventScroll: true }));
      }
    };
  }, [isOpen, historyKey]);

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    const isOnHandle = Boolean(target?.closest('[data-sheet-handle]'));
    const scrollHost = target?.closest('[data-sheet-scroll]') as HTMLElement | null;
    if (!isOnHandle && scrollHost && scrollHost.scrollTop > 0) {
      dragStartYRef.current = null;
      return;
    }
    if (!isOnHandle && variant === 'dialog') {
      dragStartYRef.current = null;
      return;
    }
    dragStartYRef.current = e.touches[0].clientY;
    dragStartTimeRef.current = Date.now();
  };

  const handleTouchMove = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null || e.touches.length !== 1) return;
    const dy = e.touches[0].clientY - dragStartYRef.current;
    if (dy <= 0) {
      setDragOffsetY(0);
      return;
    }
    setIsDragging(true);
    setDragOffsetY(Math.min(320, dy));
  };

  const handleTouchEnd = () => {
    if (dragStartYRef.current === null) return;
    const elapsed = Math.max(1, Date.now() - dragStartTimeRef.current);
    const velocity = dragOffsetY / elapsed;
    const shouldDismiss = dragOffsetY > 96 || (dragOffsetY > 40 && velocity > 0.45);
    dragStartYRef.current = null;
    setIsDragging(false);
    setDragOffsetY(0);
    if (shouldDismiss) {
      onCloseRef.current();
    }
  };

  const wrapperLayoutClass =
    variant === 'dialog'
      ? 'items-end sm:items-center justify-center p-0 sm:p-6'
      : 'items-end justify-center p-0 sm:p-4';

  const panelShapeClass =
    variant === 'dialog'
      ? 'rounded-t-2xl sm:rounded-2xl border-t border-x sm:border max-h-[90dvh]'
      : 'rounded-t-2xl sm:rounded-2xl border-t border-x sm:border max-h-[92dvh]';

  const handleVisibilityClass = showHandleOnDesktop
    ? 'flex'
    : showMobileHandle
      ? 'flex sm:hidden'
      : 'hidden';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={`fixed inset-0 ${zIndexClass} flex ${wrapperLayoutClass}`}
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
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.18 }}
            onClick={onClose}
            className={`fixed inset-0 ${backdropClassName}`}
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            style={
              dragOffsetY > 0
                ? {
                    transform: `translateY(${dragOffsetY}px)`,
                    transition: isDragging ? 'none' : 'transform 180ms ease-out',
                  }
                : undefined
            }
            className={`relative z-10 w-full ${maxWidthClass} flex flex-col overflow-hidden bg-white dark:bg-[#131B24] border-slate-200 dark:border-slate-800 shadow-2xl focus:outline-none ${panelShapeClass} ${panelClassName}`}
          >
            <div
              data-sheet-handle="true"
              className={`${handleVisibilityClass} justify-center pt-2.5 pb-1 shrink-0 touch-none cursor-grab active:cursor-grabbing`}
            >
              <span
                aria-hidden="true"
                className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-600"
              />
            </div>
            <div data-sheet-scroll="true" className="overflow-y-auto flex-1 min-h-0 flex flex-col">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
