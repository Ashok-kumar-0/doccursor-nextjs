"use client";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function WellnessSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      <Bar className="h-7 w-44" />
      <Bar className="h-4 w-56 mb-6" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <div className="flex items-center justify-between mb-3">
              <Bar className="h-6 w-6" />
              <Bar className="h-3 w-20" />
            </div>
            <div className="flex items-center gap-4">
              <Bar className="h-20 w-20 rounded-full" />
              <div className="flex-1 space-y-1">
                <Bar className="h-6 w-20" />
                <Bar className="h-3 w-full rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <Bar className="h-5 w-40 mb-1" />
            <Bar className="h-3 w-48 mb-4" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-xl border p-4">
                  <Bar className="h-4 w-32 mb-1" />
                  <Bar className="h-3 w-48" />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <Bar className="h-5 w-36 mb-1" />
            <Bar className="h-3 w-24 mb-4" />
            <div className="flex items-end justify-between gap-2 h-32">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-t-lg bg-[#eef2f6]" style={{ height: `${[40, 65, 30, 80, 55, 45, 70][i]}%` }} />
                  <Bar className="h-3 w-6" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <Bar className="h-5 w-40 mb-1" />
            <Bar className="h-3 w-32 mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-xl border border-[#eef2f6] p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Bar className="h-6 w-6" />
                    <div className="flex-1 space-y-1">
                      <Bar className="h-4 w-28" />
                      <Bar className="h-3 w-16" />
                    </div>
                    <Bar className="h-4 w-8" />
                  </div>
                  <Bar className="h-2 w-full rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
