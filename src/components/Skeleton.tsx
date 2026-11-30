export interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-[var(--surface-subtle)] ${className}`}
    />
  );
}

export interface ProductCardSkeletonProps {
  variant?: 'grid' | 'list';
}

export function ProductCardSkeleton({ variant = 'grid' }: ProductCardSkeletonProps) {
  if (variant === 'list') {
    return (
      <div
        aria-hidden="true"
        className="flex items-center gap-3.5 p-3 rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-default)]"
      >
        <Skeleton className="w-20 h-20 rounded-xl shrink-0" />
        <div className="flex-1 min-w-0 space-y-2.5">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/3" />
          <div className="flex items-center gap-4 pt-1">
            <Skeleton className="h-3.5 w-14" />
            <Skeleton className="h-3.5 w-16" />
            <Skeleton className="h-3.5 w-14" />
          </div>
        </div>
        <Skeleton className="w-10 h-10 rounded-full shrink-0" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex flex-col rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-default)] overflow-hidden"
    >
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="p-3.5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <Skeleton className="w-9 h-9 rounded-full shrink-0" />
        </div>
        <Skeleton className="h-3 w-1/2" />
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border-subtle)]">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  );
}
