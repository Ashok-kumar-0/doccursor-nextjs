"use client";

interface TableSkeletonProps {
  rows?: number;
  cols?: number;
  className?: string;
}

function SkeletonBar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function TableSkeleton({ rows = 5, cols = 4, className = "" }: TableSkeletonProps) {
  return (
    <div className={`rounded-2xl border border-[#eef2f6] bg-white overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex gap-4 border-b border-[#eef2f6] px-4 py-3">
        {Array.from({ length: cols }).map((_, i) => (
          <SkeletonBar key={i} className="h-4 flex-1" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex gap-4 border-b border-[#f0f4f9] px-4 py-3.5">
          {Array.from({ length: cols }).map((_, c) => (
            <SkeletonBar key={c} className={`h-3 flex-1 ${c === 0 ? "w-1/4 flex-[2]" : ""}`} />
          ))}
        </div>
      ))}
    </div>
  );
}
