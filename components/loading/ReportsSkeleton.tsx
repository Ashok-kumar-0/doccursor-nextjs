"use client";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function ReportsSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      <Bar className="h-7 w-48" />
      <Bar className="h-4 w-56 mb-6" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <Bar className="h-7 w-10 mb-1" />
            <Bar className="h-3 w-20" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
        <Bar className="h-5 w-36 mb-1" />
        <Bar className="h-3 w-48 mb-4" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-[#eef2f6] p-4">
              <div className="flex items-center justify-between mb-2">
                <Bar className="h-4 w-24" />
                <Bar className="h-2 w-2 rounded-full" />
              </div>
              <Bar className="h-7 w-16 mb-1" />
              <Bar className="h-3 w-20" />
            </div>
          ))}
        </div>
      </div>

      <Bar className="h-12 w-full rounded-2xl" />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-[#eef2f6] bg-white p-3">
            <Bar className="h-8 w-8 rounded-lg mb-2" />
            <Bar className="h-3 w-16 mb-1" />
            <Bar className="h-3 w-8" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
        <Bar className="h-5 w-32 mb-1" />
        <Bar className="h-3 w-24 mb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-[#eef2f6] p-4">
              <div className="flex items-start gap-3 mb-3">
                <Bar className="h-10 w-10 rounded-xl" />
                <div className="flex-1 space-y-1.5">
                  <Bar className="h-4 w-3/4" />
                  <Bar className="h-3 w-1/2" />
                </div>
                <Bar className="h-5 w-16 rounded-full" />
              </div>
              <div className="flex justify-between pt-2 border-t border-[#f0f4f9]">
                <Bar className="h-3 w-24" />
                <Bar className="h-3 w-16" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
