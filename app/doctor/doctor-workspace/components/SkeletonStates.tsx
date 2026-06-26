import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileMedical } from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../../../utils/cn";

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-md bg-slate-200/80", className)} />;
}

export function PatientHeaderSkeleton() {
  return (
    <div className="rounded-b-xl border-b border-[#E2E8F0] bg-white/90 px-4 py-3 shadow-sm md:px-6">
      <div className="mx-auto flex max-w-[1800px] items-center gap-4">
        <SkeletonBlock className="h-14 w-14 rounded-xl" />
        <div className="min-w-0 flex-1 space-y-2">
          <SkeletonBlock className="h-5 w-56" />
          <SkeletonBlock className="h-4 w-full max-w-3xl" />
        </div>
        <SkeletonBlock className="hidden h-9 w-40 md:block" />
      </div>
    </div>
  );
}

export function TimelineSkeleton() {
  return (
    <div className="space-y-4 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SkeletonBlock className="h-5 w-36" />
      {[0, 1, 2, 3].map((item) => (
        <div key={item} className="flex gap-3">
          <SkeletonBlock className="mt-1 h-3 w-3 rounded-full" />
          <div className="flex-1 space-y-2">
            <SkeletonBlock className="h-4 w-32" />
            <SkeletonBlock className="h-4 w-full" />
            <SkeletonBlock className="h-3 w-3/4" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ConsultationSkeleton() {
  return (
    <div className="space-y-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex justify-between gap-4">
        <SkeletonBlock className="h-6 w-52" />
        <SkeletonBlock className="h-8 w-28" />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <SkeletonBlock key={item} className="h-20" />
        ))}
      </div>
      <SkeletonBlock className="h-44" />
      <SkeletonBlock className="h-24" />
    </div>
  );
}

export function PrescriptionSkeleton() {
  return (
    <div className="space-y-4 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex items-center justify-between">
        <SkeletonBlock className="h-5 w-44" />
        <SkeletonBlock className="h-8 w-24" />
      </div>
      {[0, 1, 2].map((item) => (
        <SkeletonBlock key={item} className="h-12 w-full" />
      ))}
      <SkeletonBlock className="h-28" />
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] px-4 py-5 text-center">
      <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]">
        <FontAwesomeIcon icon={faFileMedical} className="h-3.5 w-3.5" />
      </div>
      <p className="text-sm font-medium text-slate-700">{title}</p>
      <p className="mt-1 text-xs leading-5 text-[#64748B]">{description}</p>
    </div>
  );
}