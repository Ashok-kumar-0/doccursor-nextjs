"use client";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function JourneySkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-[#eef2f6] to-[#f6f8fc] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1 space-y-2">
            <Bar className="h-4 w-20" />
            <Bar className="h-7 w-48" />
            <Bar className="h-4 w-72" />
          </div>
          <Bar className="h-24 w-24 rounded-full flex-shrink-0" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl bg-white/30 p-3">
              <Bar className="h-3 w-16 mb-1" />
              <Bar className="h-4 w-24" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="space-y-1">
                <Bar className="h-5 w-40" />
                <Bar className="h-3 w-36" />
              </div>
              <Bar className="h-6 w-10" />
            </div>
            <Bar className="h-2 w-full rounded-full mb-6" />
            <div className="space-y-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-start gap-4">
                  <Bar className="h-7 w-7 rounded-full flex-shrink-0" />
                  <div className="flex-1 space-y-1">
                    <Bar className="h-4 w-32" />
                    <Bar className="h-3 w-20" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
          <Bar className="h-5 w-40 mb-1" />
          <Bar className="h-3 w-28 mb-4" />
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-start gap-3">
                <Bar className="h-8 w-8 rounded-lg" />
                <div className="flex-1 space-y-1">
                  <Bar className="h-4 w-36" />
                  <Bar className="h-3 w-24" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
