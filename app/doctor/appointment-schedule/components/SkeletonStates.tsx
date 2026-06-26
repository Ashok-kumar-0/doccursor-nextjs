import { cn } from "../../../../utils/cn";

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-slate-200/80", className)} />;
}

export function CalendarSkeleton() {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex items-center justify-between gap-3">
        <SkeletonBlock className="h-8 w-48" />
        <SkeletonBlock className="h-9 w-56" />
      </div>
      <div className="mt-4 space-y-3">
        {Array.from({ length: 7 }).map((_, index) => <SkeletonBlock key={index} className="h-20 w-full" />)}
      </div>
    </div>
  );
}

export function QueueSkeleton() {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SkeletonBlock className="h-5 w-40" />
      <div className="mt-4 space-y-2">
        {[0, 1, 2, 3].map((item) => <SkeletonBlock key={item} className="h-14 w-full" />)}
      </div>
    </div>
  );
}

export function DrawerSkeleton() {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex gap-3">
        <SkeletonBlock className="h-14 w-14 rounded-xl" />
        <div className="flex-1 space-y-2">
          <SkeletonBlock className="h-5 w-44" />
          <SkeletonBlock className="h-4 w-full" />
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {[0, 1, 2, 3].map((item) => <SkeletonBlock key={item} className="h-16 w-full" />)}
      </div>
    </div>
  );
}