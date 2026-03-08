const Skeleton = ({ className = '' }) => (
  <div className={`animate-pulse bg-surface-200 rounded-lg ${className}`} />
);

export const CardSkeleton = () => (
  <div className="card space-y-3">
    <Skeleton className="h-5 w-2/3" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-5/6" />
    <div className="flex gap-2 mt-4">
      <Skeleton className="h-6 w-16 rounded-full" />
      <Skeleton className="h-6 w-20 rounded-full" />
    </div>
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="space-y-3">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex gap-4 items-center">
        <Skeleton className="h-9 w-9 rounded-full flex-shrink-0" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-24 flex-shrink-0" />
      </div>
    ))}
  </div>
);

export default Skeleton;
