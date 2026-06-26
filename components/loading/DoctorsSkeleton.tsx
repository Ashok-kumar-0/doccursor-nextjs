"use client";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function DoctorsSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      <Bar className="h-7 w-36" />
      <Bar className="h-4 w-48 mb-6" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <div className="flex items-center gap-3">
              <Bar className="h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-1.5">
                <Bar className="h-6 w-8" />
                <Bar className="h-3 w-24" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
        <Bar className="h-5 w-36 mb-1" />
        <Bar className="h-3 w-40 mb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-[#eef2f6] p-4">
              <div className="flex items-start gap-3 mb-3">
                <Bar className="h-14 w-14 rounded-2xl" />
                <div className="flex-1 space-y-1.5">
                  <Bar className="h-4 w-28" />
                  <Bar className="h-3 w-20" />
                  <Bar className="h-2 w-16" />
                </div>
              </div>
              <div className="flex gap-2">
                {Array.from({ length: 3 }).map((_, j) => (
                  <Bar key={j} className="flex-1 h-7 rounded-lg" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <Bar className="h-4 w-32 mb-1" />
            <Bar className="h-3 w-24 mb-3" />
            <div className="flex items-center gap-3">
              <Bar className="h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-1">
                <Bar className="h-4 w-20" />
                <Bar className="h-3 w-16" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
        <Bar className="h-5 w-40 mb-1" />
        <Bar className="h-3 w-48 mb-4" />
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <Bar className="flex-1 h-10 rounded-xl" />
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Bar key={i} className="h-8 w-20 rounded-full" />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-[#eef2f6] p-4">
              <Bar className="h-4 w-28 mb-2" />
              <Bar className="h-3 w-20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
