/** A soft shape, shown where something is still loading. */
export function Skeleton({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`block animate-pulse rounded-md bg-current/15 ${className}`} />;
}

/** A row of cards that are still loading. */
export function CardsSkeleton({ count }: { count: 3 | 4 }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`grid gap-6 text-forest-900 sm:grid-cols-2 ${count === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
    >
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className={`overflow-hidden rounded-xl border border-cream-200 bg-white ${i ? "max-sm:hidden" : ""} ${i > 1 ? "max-lg:hidden" : ""}`}
        >
          <Skeleton className={`aspect-[16/10] rounded-none lg:w-full ${count === 4 ? "lg:max-h-[24svh]" : "lg:max-h-[34svh]"}`} />
          <div className="space-y-3 p-4">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-2/5" />
          </div>
        </div>
      ))}
    </div>
  );
}
