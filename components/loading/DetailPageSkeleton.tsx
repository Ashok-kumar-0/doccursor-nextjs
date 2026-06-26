"use client";

import CardSkeleton from "./CardSkeleton";

function SkeletonBar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function DetailPageSkeleton() {
  return (
    <div className="space-y-6">
      {/* Back link */}
      <SkeletonBar className="h-4 w-32" />
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-br from-[#eef2f6] to-[#f6f8fc] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <SkeletonBar className="h-14 w-14 rounded-2xl flex-shrink-0" />
          <div className="flex-1 space-y-3">
            <SkeletonBar className="h-4 w-1/6" />
            <SkeletonBar className="h-6 w-1/2" />
            <SkeletonBar className="h-4 w-1/3" />
          </div>
          <SkeletonBar className="h-20 w-20 rounded-full flex-shrink-0" />
        </div>
      </div>
      {/* Content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <CardSkeleton lines={5} />
          <CardSkeleton lines={4} />
          <CardSkeleton lines={3} />
        </div>
        <div className="space-y-4">
          <CardSkeleton lines={4} />
          <CardSkeleton lines={3} />
        </div>
      </div>
    </div>
  );
}
