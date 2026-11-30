import type { ReactNode } from 'react';

export interface EmptyStateProps {
  icon: ReactNode;
  actionLabel: string;
  onAction: () => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export function EmptyState({
  icon,
  actionLabel,
  onAction,
  disabled = false,
  loading = false,
  className = '',
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center py-20 sm:py-28 px-4 gap-5 ${className}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)]">
        {icon}
      </div>
      <button
        type="button"
        onClick={onAction}
        disabled={disabled || loading}
        className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-[var(--radius-control)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)]"
      >
        {actionLabel}
      </button>
    </div>
  );
}
