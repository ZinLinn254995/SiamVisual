import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

export type IconButtonVariant = 'ghost' | 'outline' | 'subtle' | 'accent';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  variant?: IconButtonVariant;
  active?: boolean;
}

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  ghost:
    'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]',
  outline:
    'border border-[var(--border-default)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]',
  subtle:
    'bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]',
  accent:
    'bg-[var(--accent)] text-[var(--accent-on)] hover:bg-[var(--accent-hover)]',
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    { icon, label, variant = 'ghost', active = false, className = '', type = 'button', ...rest },
    ref
  ) {
    const activeClass = active
      ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] border-[var(--accent-border)]'
      : VARIANT_CLASSES[variant];

    return (
      <button
        ref={ref}
        type={type}
        aria-label={label}
        className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[var(--radius-control)] transition-colors duration-150 cursor-pointer active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${activeClass} ${className}`}
        {...rest}
      >
        {icon}
      </button>
    );
  }
);
