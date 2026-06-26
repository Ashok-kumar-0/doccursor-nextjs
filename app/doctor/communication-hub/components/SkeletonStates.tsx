import { cn } from "../../../../utils/cn";

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-slate-200/80", className)} />;
}

export function InboxSkeleton() {
  return <div className="space-y-2">{[0, 1, 2, 3].map((item) => <div key={item} className="rounded-xl border border-[#E2E8F0] bg-white p-3"><div className="flex gap-3"><SkeletonBlock className="h-11 w-11 rounded-xl" /><div className="flex-1 space-y-2"><SkeletonBlock className="h-4 w-40" /><SkeletonBlock className="h-3 w-full" /><SkeletonBlock className="h-3 w-24" /></div></div></div>)}</div>;
}

export function MessagesSkeleton() {
  return <div className="rounded-xl border border-[#E2E8F0] bg-white p-4"><SkeletonBlock className="h-12 w-full" /><div className="mt-4 space-y-3">{[0, 1, 2, 3, 4].map((item) => <SkeletonBlock key={item} className={item % 2 ? "ml-auto h-16 w-2/3" : "h-16 w-3/4"} />)}</div></div>;
}

export function ContextSkeleton() {
  return <div className="rounded-xl border border-[#E2E8F0] bg-white p-4"><div className="flex gap-3"><SkeletonBlock className="h-14 w-14 rounded-xl" /><div className="flex-1 space-y-2"><SkeletonBlock className="h-5 w-44" /><SkeletonBlock className="h-4 w-full" /></div></div><div className="mt-4 space-y-3">{[0, 1, 2, 3].map((item) => <SkeletonBlock key={item} className="h-16" />)}</div></div>;
}