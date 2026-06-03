// Loading placeholders using the shimmer style from index.css.
export function Skeleton({ className = '' }) {
  return <div className={`skeleton ${className}`} />
}

export function MetricCardSkeleton() {
  return (
    <div className="soft-card p-5">
      <div className="flex items-center justify-between">
        <Skeleton className="h-10 w-10 rounded-xl" />
        <Skeleton className="h-5 w-12" />
      </div>
      <Skeleton className="mt-5 h-8 w-24" />
      <Skeleton className="mt-2 h-4 w-20" />
    </div>
  )
}

export function PanelSkeleton({ className = '', lines = 1 }) {
  return (
    <div className={`soft-card p-5 ${className}`}>
      <Skeleton className="h-5 w-40" />
      <Skeleton className="mt-4 h-[220px] w-full rounded-xl" />
      {lines > 1 &&
        Array.from({ length: lines - 1 }).map((_, i) => (
          <Skeleton key={i} className="mt-2 h-4 w-full" />
        ))}
    </div>
  )
}
