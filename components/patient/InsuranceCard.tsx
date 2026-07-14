"use client";

interface InsuranceCardProps {
  provider: string;
  policyType: string;
  coverage: string;
  expiry: string;
  status: "active" | "expiring" | "expired";
  icon?: string;
}

const statusStyles: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  expiring: "bg-amber-100 text-amber-700 border-amber-200",
  expired: "bg-rose-100 text-rose-700 border-rose-200",
};

export default function InsuranceCard({ provider, policyType, coverage, expiry, status, icon = "🛡️" }: InsuranceCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-surface-subtle text-xl">{icon}</span>
          <div>
            <p className="text-sm font-semibold text-text-primary">{provider}</p>
            <p className="text-xs text-text-muted">{policyType}</p>
          </div>
        </div>
        <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${statusStyles[status]}`}>{status}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Coverage</p>
          <p className="text-sm font-semibold text-text-primary">{coverage}</p>
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Expiry</p>
          <p className="text-sm font-semibold text-text-primary">{expiry}</p>
        </div>
      </div>
    </div>
  );
}
