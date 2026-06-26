import { cn } from "../../../../utils/cn";

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-slate-200/80", className)} />;
}

export function MetricsSkeleton() {
  return <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">{[0,1,2,3,4,5].map((item) => <SkeletonBlock key={item} className="h-28" />)}</div>;
}

export function FollowUpsSkeleton() {
  return <div className="space-y-2">{[0,1,2,3].map((item) => <div key={item} className="rounded-xl border border-[#E2E8F0] bg-white p-3"><div className="flex gap-3"><SkeletonBlock className="h-11 w-11 rounded-xl" /><div className="flex-1 space-y-2"><SkeletonBlock className="h-4 w-44" /><SkeletonBlock className="h-3 w-full" /><SkeletonBlock className="h-3 w-28" /></div></div></div>)}</div>;
}

export function CareSkeleton() {
  return <div className="rounded-xl border border-[#E2E8F0] bg-white p-5"><SkeletonBlock className="h-6 w-72" /><SkeletonBlock className="mt-4 h-24" /><div className="mt-4 grid gap-3 md:grid-cols-2">{[0,1,2,3].map((item) => <SkeletonBlock key={item} className="h-24" />)}</div></div>;
}

export function ProgressSkeleton() {
  return <div className="rounded-xl border border-[#E2E8F0] bg-white p-4"><SkeletonBlock className="h-5 w-44" /><div className="mt-4 space-y-3">{[0,1,2,3].map((item) => <SkeletonBlock key={item} className="h-16" />)}</div></div>;
}