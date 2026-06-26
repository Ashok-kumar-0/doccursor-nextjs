import DashboardSkeleton from "@/components/loading/DashboardSkeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <DashboardSkeleton />
    </div>
  );
}
