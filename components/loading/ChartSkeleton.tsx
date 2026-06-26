"use client";

interface ChartSkeletonProps {
  bars?: number;
  className?: string;
}

function SkeletonBar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function ChartSkeleton({ bars = 7, className = "" }: ChartSkeletonProps) {
  const heights = [40, 65, 30, 80, 55, 45, 70];
  return (
    <div className={`rounded-2xl border border-[#eef2f6] bg-white p-5 ${className}`}>
      <SkeletonBar className="h-4 w-1/3 mb-4" />
      <div className="flex items-end justify-between gap-2 h-32 pt-2">
        {Array.from({ length: bars }).map((_, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full rounded-t-lg bg-[#eef2f6] animate-pulse"
              style={{ height: `${heights[i % heights.length]}%` }}
            />
            <SkeletonBar className="h-3 w-4" />
          </div>
        ))}
      </div>
    </div>
  );
}
