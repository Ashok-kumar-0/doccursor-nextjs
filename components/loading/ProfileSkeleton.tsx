"use client";

import CardSkeleton from "./CardSkeleton";

function SkeletonBar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function ProfileSkeleton() {
  return (
    <div className="space-y-6">
      {/* Hero skeleton */}
      <div className="rounded-3xl bg-gradient-to-br from-[#eef2f6] to-[#f6f8fc] p-8">
        <div className="flex items-center gap-6">
          <SkeletonBar className="h-20 w-20 rounded-2xl" />
          <div className="flex-1 space-y-3">
            <SkeletonBar className="h-4 w-1/4" />
            <SkeletonBar className="h-7 w-1/2" />
            <SkeletonBar className="h-4 w-1/3" />
          </div>
        </div>
      </div>
      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <CardSkeleton lines={4} />
          <CardSkeleton lines={3} />
        </div>
        <div className="space-y-4">
          <CardSkeleton lines={5} />
          <CardSkeleton lines={2} />
        </div>
      </div>
    </div>
  );
}
