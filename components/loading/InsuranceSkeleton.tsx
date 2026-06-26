"use client";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function InsuranceSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      <Bar className="h-7 w-36" />
      <Bar className="h-4 w-56 mb-6" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <div className="flex items-center gap-3">
              <Bar className="h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-1">
                <Bar className="h-6 w-8" />
                <Bar className="h-3 w-20" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <Bar className="h-5 w-36 mb-1" />
            <Bar className="h-3 w-32 mb-4" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-xl border border-[#eef2f6] p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Bar className="h-11 w-11 rounded-xl" />
                      <div className="space-y-1">
                        <Bar className="h-4 w-24" />
                        <Bar className="h-3 w-16" />
                      </div>
                    </div>
                    <Bar className="h-5 w-16 rounded-full" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Bar className="h-3 w-16" />
                    <Bar className="h-3 w-16" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <Bar className="h-5 w-40 mb-1" />
            <Bar className="h-3 w-28 mb-4" />
            <div className="space-y-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between p-3">
                  <Bar className="h-3 w-24" />
                  <Bar className="h-3 w-12" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
