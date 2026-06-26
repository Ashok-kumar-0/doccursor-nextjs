import { cn } from "../../../../utils/cn";

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-slate-200/80", className)} />;
}

export function PatientListSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="rounded-xl border border-[#E2E8F0] bg-white p-3">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="h-11 w-11 rounded-xl" />
            <div className="flex-1 space-y-2">
              <SkeletonBlock className="h-4 w-40" />
              <SkeletonBlock className="h-3 w-60 max-w-full" />
            </div>
            <SkeletonBlock className="h-7 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
        <div className="flex gap-4">
          <SkeletonBlock className="h-16 w-16 rounded-xl" />
          <div className="flex-1 space-y-2">
            <SkeletonBlock className="h-5 w-52" />
            <SkeletonBlock className="h-4 w-full max-w-xl" />
            <SkeletonBlock className="h-8 w-72" />
          </div>
        </div>
      </div>
      <div className="grid gap-3 lg:grid-cols-3">
        {[0, 1, 2].map((item) => <SkeletonBlock key={item} className="h-28" />)}
      </div>
    </div>
  );
}

export function TimelineSkeleton() {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
      <SkeletonBlock className="h-5 w-40" />
      <div className="mt-4 space-y-3">
        {[0, 1, 2, 3].map((item) => <SkeletonBlock key={item} className="h-16 w-full" />)}
      </div>
    </div>
  );
}

export function InsightsSkeleton() {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {[0, 1, 2, 3, 4, 5].map((item) => <SkeletonBlock key={item} className="h-24" />)}
    </div>
  );
}