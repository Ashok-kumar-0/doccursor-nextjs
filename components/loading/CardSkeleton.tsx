"use client";

interface CardSkeletonProps {
  lines?: number;
  className?: string;
}

function SkeletonBar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function CardSkeleton({ lines = 3, className = "" }: CardSkeletonProps) {
  return (
    <div className={`rounded-2xl border border-[#eef2f6] bg-white p-5 ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <SkeletonBar className="h-10 w-10 rounded-xl" />
        <div className="flex-1 space-y-2">
          <SkeletonBar className="h-4 w-3/5" />
          <SkeletonBar className="h-3 w-2/5" />
        </div>
      </div>
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonBar key={i} className={`h-3 mb-2 ${i === lines - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}
