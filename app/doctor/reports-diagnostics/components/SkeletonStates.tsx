import { cn } from "../../../../utils/cn";

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-slate-200/80", className)} />;
}

export function ReportsSkeleton() {
  return (
    <div className="space-y-2">
      {[0, 1, 2, 3, 4].map((item) => (
        <div key={item} className="rounded-xl border border-[#E2E8F0] bg-white p-3">
          <SkeletonBlock className="h-4 w-44" />
          <SkeletonBlock className="mt-2 h-3 w-full" />
          <SkeletonBlock className="mt-3 h-7 w-32" />
        </div>
      ))}
    </div>
  );
}

export function ViewerSkeleton() {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
      <SkeletonBlock className="h-6 w-72" />
      <SkeletonBlock className="mt-4 h-20 w-full" />
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {[0, 1, 2, 3].map((item) => <SkeletonBlock key={item} className="h-24" />)}
      </div>
    </div>
  );
}

export function InsightsSkeleton() {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
      <SkeletonBlock className="h-5 w-44" />
      <div className="mt-4 space-y-3">
        {[0, 1, 2, 3, 4].map((item) => <SkeletonBlock key={item} className="h-16" />)}
      </div>
    </div>
  );
}