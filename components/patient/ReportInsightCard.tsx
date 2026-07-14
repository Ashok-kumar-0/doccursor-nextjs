"use client";

interface ReportInsightCardProps {
  label: string;
  value: string;
  range?: string;
  status: "normal" | "elevated" | "low" | "critical";
  unit?: string;
}

const statusColors: Record<string, string> = {
  normal: "bg-emerald-100 text-emerald-700 border-emerald-200",
  elevated: "bg-amber-100 text-amber-700 border-amber-200",
  low: "bg-blue-100 text-blue-700 border-blue-200",
  critical: "bg-rose-100 text-rose-700 border-rose-200",
};

const dotColors: Record<string, string> = {
  normal: "bg-emerald-500",
  elevated: "bg-amber-400",
  low: "bg-blue-500",
  critical: "bg-rose-500",
};

export default function ReportInsightCard({ label, value, range, status, unit }: ReportInsightCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-text-muted uppercase tracking-wider">{label}</span>
        <span className={`flex h-2 w-2 rounded-full ${dotColors[status]}`} />
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-xl font-bold text-text-primary">{value}</span>
        {unit && <span className="text-xs text-text-muted">{unit}</span>}
      </div>
      <div className="mt-2 flex items-center justify-between">
        {range && <span className="text-[10px] text-text-muted">Ref: {range}</span>}
        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ml-auto ${statusColors[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
    </div>
  );
}
