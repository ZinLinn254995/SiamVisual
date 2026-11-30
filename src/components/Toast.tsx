import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export interface ToastItem {
  id: number;
  message: string;
  tone: 'neutral' | 'error';
}

export interface ToastProps {
  toast: ToastItem | null;
  onDismiss: () => void;
  closeLabel?: string;
}

export function Toast({ toast, onDismiss, closeLabel = 'Close' }: ToastProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-live="polite"
      className="fixed z-50 left-4 right-4 bottom-[calc(4.75rem+var(--safe-bottom))] lg:left-auto lg:right-6 lg:bottom-6 lg:w-auto lg:max-w-sm pointer-events-none flex justify-center lg:justify-end"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.18, ease: [0.16, 1, 0.3, 1] }}
            role={toast.tone === 'error' ? 'alert' : 'status'}
            className={`pointer-events-auto inline-flex items-center gap-2.5 pl-3.5 pr-2 py-2 rounded-[var(--radius-control)] border text-sm font-medium ${
              toast.tone === 'error'
                ? 'bg-[var(--danger-soft)] border-[var(--danger)]/30 text-[var(--danger-text)]'
                : 'bg-[var(--surface-card)] border-[var(--border-default)] text-[var(--text-primary)]'
            }`}
          >
            {toast.tone === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 text-[var(--danger)]" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[var(--accent)]" />
            )}
            <span className="truncate">{toast.message}</span>
            <button
              type="button"
              onClick={onDismiss}
              aria-label={closeLabel}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
