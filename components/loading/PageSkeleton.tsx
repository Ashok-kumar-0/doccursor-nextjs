"use client";

import type { ReactNode } from "react";

function SkeletonBar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

interface PageSkeletonProps {
  children?: ReactNode;
}

export default function PageSkeleton({ children }: PageSkeletonProps) {
  if (children) {
    return <div className="animate-pulse">{children}</div>;
  }

  return (
    <div className="space-y-6 animate-pulse">
      {/* Page header */}
      <div className="flex items-start justify-between mb-8">
        <div className="space-y-2">
          <SkeletonBar className="h-7 w-48" />
          <SkeletonBar className="h-4 w-72" />
        </div>
        <SkeletonBar className="h-10 w-32 rounded-xl" />
      </div>
      {/* Content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <SkeletonBar className="h-5 w-1/3 mb-1" />
            <SkeletonBar className="h-3 w-1/4 mb-4" />
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonBar key={i} className={`h-3 mb-3 ${i === 3 ? "w-2/3" : "w-full"}`} />
            ))}
          </div>
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <SkeletonBar className="h-5 w-1/4 mb-1" />
            <SkeletonBar className="h-3 w-1/5 mb-4" />
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-xl border border-[#eef2f6] p-4">
                  <SkeletonBar className="h-4 w-1/2 mb-2" />
                  <SkeletonBar className="h-6 w-2/3" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <SkeletonBar className="h-5 w-1/2 mb-1" />
            <SkeletonBar className="h-3 w-1/3 mb-4" />
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 mb-3">
                <SkeletonBar className="h-8 w-8 rounded-full flex-shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <SkeletonBar className="h-3 w-3/4" />
                  <SkeletonBar className="h-2 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
