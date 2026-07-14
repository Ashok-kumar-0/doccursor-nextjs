"use client";

interface RefillCardProps {
  medication: string;
  refillsRemaining: number;
  lastFilled: string;
  nextRefillDate: string;
  status: "available" | "due" | "expired";
}

const statusStyles: Record<string, string> = {
  available: "bg-emerald-100 text-emerald-700 border-emerald-200",
  due: "bg-amber-100 text-amber-700 border-amber-200",
  expired: "bg-rose-100 text-rose-700 border-rose-200",
};

export default function RefillCard({
  medication,
  refillsRemaining,
  lastFilled,
  nextRefillDate,
  status,
}: RefillCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-start justify-between mb-2">
        <p className="text-sm font-semibold text-text-primary">{medication}</p>
        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusStyles[status]}`}>
          {status === "available" ? `${refillsRemaining} refills left` : status === "due" ? "Refill due" : "Expired"}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs text-text-muted">
        <div>
          <span className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Last filled</span>
          <p className="text-sm font-medium text-text-primary">{lastFilled}</p>
        </div>
        <div>
          <span className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Next refill</span>
          <p className="text-sm font-medium text-text-primary">{nextRefillDate}</p>
        </div>
      </div>
      {status === "due" && (
        <button className="mt-3 w-full rounded-lg bg-primary px-4 py-2 text-xs font-medium text-on-primary hover:bg-primary-hover transition-colors">
          Request Refill
        </button>
      )}
    </div>
  );
}
