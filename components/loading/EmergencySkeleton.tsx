"use client";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#eef2f6] ${className}`} />;
}

export default function EmergencySkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-rose-200 to-rose-100 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <Bar className="h-14 w-14 rounded-2xl" />
          <div className="flex-1 space-y-2">
            <Bar className="h-7 w-48" />
            <Bar className="h-4 w-64" />
            <div className="flex gap-3 mt-4">
              <Bar className="h-12 w-36 rounded-xl" />
              <Bar className="h-12 w-44 rounded-xl" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <Bar className="h-5 w-32 mb-1" />
            <Bar className="h-3 w-48 mb-4" />
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="rounded-xl border p-4 flex items-center gap-3">
                  <Bar className="h-10 w-10 rounded-xl" />
                  <div className="flex-1 space-y-1">
                    <Bar className="h-4 w-40" />
                    <Bar className="h-3 w-56" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#eef2f6] bg-white p-5">
            <Bar className="h-5 w-36 mb-1" />
            <Bar className="h-3 w-24 mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="rounded-xl border p-4 flex items-center gap-4">
                  <Bar className="h-12 w-12 rounded-full" />
                  <div className="flex-1 space-y-1">
                    <Bar className="h-4 w-24" />
                    <Bar className="h-3 w-16" />
                    <Bar className="h-4 w-28" />
                  </div>
                  <Bar className="h-10 w-20 rounded-xl" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
