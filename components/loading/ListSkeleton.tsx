"use client";

interface ListSkeletonProps {
  rows?: number;
  className?: string;
}

function SkeletonBar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function ListSkeleton({ rows = 4, className = "" }: ListSkeletonProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 rounded-xl border border-[#eef2f6] bg-white p-4">
          <SkeletonBar className="h-10 w-10 rounded-xl flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <SkeletonBar className="h-4 w-2/3" />
            <SkeletonBar className="h-3 w-1/2" />
          </div>
          <SkeletonBar className="h-6 w-16 rounded-lg flex-shrink-0" />
        </div>
      ))}
    </div>
  );
}
