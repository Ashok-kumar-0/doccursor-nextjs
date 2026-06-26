"use client";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function MessagesSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      <Bar className="h-7 w-36" />
      <Bar className="h-4 w-56 mb-6" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <div className="flex items-center gap-3">
              <Bar className="h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-1.5">
                <Bar className="h-6 w-10" />
                <Bar className="h-3 w-24" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Bar className="h-10 w-full rounded-xl" />
          <div className="flex flex-wrap gap-2 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Bar key={i} className="h-8 w-24 rounded-full" />
            ))}
          </div>
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-start gap-3 p-3">
                <Bar className="h-10 w-10 rounded-full flex-shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="flex justify-between">
                    <Bar className="h-4 w-28" />
                    <Bar className="h-3 w-10" />
                  </div>
                  <Bar className="h-3 w-20" />
                  <Bar className="h-3 w-full" />
                </div>
                <Bar className="h-2 w-2 rounded-full mt-2" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <Bar className="h-5 w-28 mb-1" />
            <Bar className="h-3 w-36 mb-4" />
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl border border-[#eef2f6] p-3">
                  <Bar className="h-9 w-9 rounded-full" />
                  <div className="flex-1 space-y-1">
                    <Bar className="h-4 w-24" />
                    <Bar className="h-3 w-16" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
