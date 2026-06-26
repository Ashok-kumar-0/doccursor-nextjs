"use client";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function MedicationsSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      <Bar className="h-7 w-44" />
      <Bar className="h-4 w-64 mb-6" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <div className="flex items-center gap-3">
              <Bar className="h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-1.5">
                <Bar className="h-6 w-12" />
                <Bar className="h-3 w-20" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 mb-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <Bar key={i} className="h-9 w-36 rounded-full" />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <Bar className="h-5 w-44 mb-1" />
            <Bar className="h-3 w-32 mb-4" />
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex gap-4">
                  <Bar className="h-8 w-8 rounded-full flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Bar className="h-4 w-24 mb-2" />
                    <div className="rounded-xl border border-[#eef2f6] p-3 flex items-center gap-3">
                      <Bar className="h-7 w-7 rounded-lg" />
                      <div className="flex-1 space-y-1">
                        <Bar className="h-3 w-20" />
                        <Bar className="h-2 w-12" />
                      </div>
                      <Bar className="h-6 w-14 rounded-md" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <Bar className="h-5 w-24 mb-1" />
            <Bar className="h-3 w-36 mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 rounded-xl border border-[#eef2f6] p-3">
                  <Bar className="h-16 w-16 rounded-full" />
                  <div className="flex-1 space-y-1">
                    <Bar className="h-4 w-24" />
                    <Bar className="h-3 w-20" />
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
