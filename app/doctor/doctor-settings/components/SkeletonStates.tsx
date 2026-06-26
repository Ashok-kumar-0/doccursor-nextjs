import { cn } from "../../../../utils/cn";

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-slate-200/80", className)} />;
}

export function SettingsSkeleton() {
  return <div className="rounded-xl border border-[#E2E8F0] bg-white p-5"><SkeletonBlock className="h-6 w-64" /><SkeletonBlock className="mt-4 h-28" /><div className="mt-4 grid gap-3 md:grid-cols-2">{[0,1,2,3].map((item) => <SkeletonBlock key={item} className="h-20" />)}</div></div>;
}