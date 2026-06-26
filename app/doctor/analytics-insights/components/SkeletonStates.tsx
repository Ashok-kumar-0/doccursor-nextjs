import { cn } from "../../../../utils/cn";

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-slate-200/80", className)} />;
}

export function MetricsSkeleton() {
  return <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">{[0,1,2,3,4,5].map((item) => <SkeletonBlock key={item} className="h-32" />)}</div>;
}

export function WorkspaceSkeleton() {
  return <div className="rounded-xl border border-[#E2E8F0] bg-white p-5"><SkeletonBlock className="h-6 w-72" /><SkeletonBlock className="mt-4 h-48" /><div className="mt-4 grid gap-3 md:grid-cols-3">{[0,1,2].map((item) => <SkeletonBlock key={item} className="h-28" />)}</div></div>;
}

export function RecommendationsSkeleton() {
  return <div className="rounded-xl border border-[#E2E8F0] bg-white p-4"><SkeletonBlock className="h-5 w-48" /><div className="mt-4 space-y-3">{[0,1,2,3].map((item) => <SkeletonBlock key={item} className="h-20" />)}</div></div>;
}