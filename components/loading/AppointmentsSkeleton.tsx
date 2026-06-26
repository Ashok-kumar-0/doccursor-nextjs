"use client";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function AppointmentsSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      <Bar className="h-7 w-48" />
      <Bar className="h-4 w-64 mb-6" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <div className="flex items-center gap-3">
              <Bar className="h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-1.5">
                <Bar className="h-5 w-12" />
                <Bar className="h-3 w-20" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Bar key={i} className="h-8 w-24 rounded-full" />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-[#eef2f6] bg-white p-5">
              <div className="flex items-start gap-4">
                <Bar className="h-12 w-12 rounded-full flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <Bar className="h-4 w-1/3" />
                  <Bar className="h-3 w-1/4" />
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <Bar className="h-3 w-16" />
                    <Bar className="h-3 w-16" />
                    <Bar className="h-3 w-16" />
                    <Bar className="h-3 w-16" />
                  </div>
                </div>
                <Bar className="h-6 w-20 rounded-full" />
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <Bar className="h-5 w-24 mb-1" />
            <Bar className="h-3 w-32 mb-4" />
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 28 }).map((_, i) => (
                <Bar key={i} className="h-7 rounded-lg" />
              ))}
            </div>
          </div>
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-[#eef2f6] bg-white p-4">
              <div className="flex items-center gap-3">
                <Bar className="h-9 w-9 rounded-lg" />
                <div className="flex-1 space-y-1.5">
                  <Bar className="h-4 w-32" />
                  <Bar className="h-3 w-20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
