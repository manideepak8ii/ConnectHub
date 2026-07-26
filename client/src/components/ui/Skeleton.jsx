function Skeleton({ className = "" }) {
  return (
    <span
      className={[
        "block animate-pulse rounded-xl bg-gradient-to-r from-white/6 via-white/12 to-white/6",
        "bg-[length:200%_100%]",
        className,
      ].join(" ")}
    />
  );
}

export function PostSkeleton() {
  return (
    <div className="glass-surface rounded-3xl p-5">
      <div className="flex gap-3">
        <Skeleton className="h-11 w-11 rounded-full" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-3 w-24" />
          <div className="space-y-2 pt-3">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-5/6" />
            <Skeleton className="h-3 w-2/3" />
          </div>
          <Skeleton className="h-40 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function RailSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-14 w-full rounded-2xl" />
      <Skeleton className="h-14 w-full rounded-2xl" />
      <Skeleton className="h-14 w-4/5 rounded-2xl" />
    </div>
  );
}

export default Skeleton;
