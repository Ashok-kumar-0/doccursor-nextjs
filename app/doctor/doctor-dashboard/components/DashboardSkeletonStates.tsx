import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboardList } from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../../../utils/cn";

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-slate-200/80", className)} />;
}

export function DashboardCardsSkeleton() {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {[0, 1, 2, 3, 4, 5].map((item) => (
        <div key={item} className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
          <SkeletonBlock className="h-8 w-8" />
          <SkeletonBlock className="mt-4 h-7 w-14" />
          <SkeletonBlock className="mt-2 h-4 w-32" />
          <SkeletonBlock className="mt-4 h-8 w-full" />
        </div>
      ))}
    </div>
  );
}

export function WidgetSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex items-center gap-3">
        <SkeletonBlock className="h-8 w-8" />
        <div className="flex-1 space-y-2">
          <SkeletonBlock className="h-4 w-40" />
          <SkeletonBlock className="h-3 w-64 max-w-full" />
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {Array.from({ length: rows }).map((_, index) => (
          <SkeletonBlock key={index} className="h-12 w-full" />
        ))}
      </div>
    </div>
  );
}

export function DashboardEmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] px-4 py-8 text-center">
      <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]">
        <FontAwesomeIcon icon={faClipboardList} className="h-4 w-4" />
      </div>
      <p className="text-sm font-semibold text-[#0F172A]">{title}</p>
      <p className="mt-1 text-xs leading-5 text-[#64748B]">{description}</p>
    </div>
  );
}