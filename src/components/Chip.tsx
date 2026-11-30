import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  icon?: ReactNode;
  badge?: string | number;
  compact?: boolean;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  {
    selected = false,
    icon,
    badge,
    compact = false,
    className = '',
    children,
    type = 'button',
    ...rest
  },
  ref
) {
  const toneClass = selected
    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
    : 'border-[var(--border-default)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]';

  const sizeClass = compact
    ? 'h-9 px-3 text-xs before:content-[""] before:absolute before:-inset-y-1 before:inset-x-0'
    : 'min-h-[44px] sm:min-h-[38px] px-3.5 text-sm sm:text-xs';

  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      className={`relative inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-control)] border font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${sizeClass} ${toneClass} ${className}`}
      {...rest}
    >
      {icon && <span className="shrink-0 inline-flex items-center">{icon}</span>}
      <span>{children}</span>
      {badge !== undefined && (
        <span className="font-mono-num tabular-nums text-[11px] opacity-80">{badge}</span>
      )}
    </button>
  );
});
