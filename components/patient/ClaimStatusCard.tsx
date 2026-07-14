"use client";

interface ClaimStatusCardProps {
  claimId: string;
  policy: string;
  amount: string;
  status: "submitted" | "processing" | "approved" | "rejected";
  date: string;
}

const statusStyles: Record<string, string> = {
  submitted: "bg-blue-100 text-blue-700 border-blue-200",
  processing: "bg-amber-100 text-amber-700 border-amber-200",
  approved: "bg-emerald-100 text-emerald-700 border-emerald-200",
  rejected: "bg-rose-100 text-rose-700 border-rose-200",
};
const dotStyles: Record<string, string> = {
  submitted: "bg-blue-500",
  processing: "bg-amber-400",
  approved: "bg-emerald-500",
  rejected: "bg-rose-500",
};

export default function ClaimStatusCard({ claimId, policy, amount, status, date }: ClaimStatusCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:shadow-md transition-all">
      <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${
        status === "approved" ? "bg-emerald-100" : status === "rejected" ? "bg-rose-100" : "bg-surface-subtle"
      } text-lg`}>
        {status === "approved" ? "✓" : status === "rejected" ? "✕" : "📄"}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-text-primary">{claimId}</p>
        <p className="text-xs text-text-muted">{policy} · {date}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-bold text-text-primary">{amount}</p>
        <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusStyles[status]}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${dotStyles[status]}`} />
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
    </div>
  );
}
