"use client";

import CardSkeleton from "./CardSkeleton";

function SkeletonBar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-br from-[#eef2f6] to-[#f6f8fc] p-6 sm:p-8">
        <div className="flex items-center gap-6">
          <SkeletonBar className="h-28 w-28 rounded-full flex-shrink-0" />
          <div className="flex-1 space-y-3">
            <SkeletonBar className="h-4 w-1/5" />
            <SkeletonBar className="h-7 w-2/5" />
            <SkeletonBar className="h-4 w-3/5" />
            <div className="flex gap-2 mt-2">
              <SkeletonBar className="h-6 w-24 rounded-full" />
              <SkeletonBar className="h-6 w-28 rounded-full" />
            </div>
          </div>
        </div>
      </div>
      {/* Quick actions */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <SkeletonBar className="h-10 w-10 rounded-lg mb-3" />
            <SkeletonBar className="h-4 w-4/5 mb-1" />
            <SkeletonBar className="h-3 w-3/5" />
          </div>
        ))}
      </div>
      {/* Metrics + content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <CardSkeleton lines={2} />
          <CardSkeleton lines={4} />
        </div>
        <div className="space-y-4">
          <CardSkeleton lines={3} />
          <CardSkeleton lines={3} />
        </div>
      </div>
    </div>
  );
}
