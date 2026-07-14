"use client";

interface FindingsCardProps {
  title: string;
  findings: string;
  status: "normal" | "abnormal" | "critical";
}

export default function FindingsCard({ title, findings, status }: FindingsCardProps) {
  const statusStyles: Record<string, string> = {
    normal: "border-l-emerald-500",
    abnormal: "border-l-amber-400",
    critical: "border-l-rose-500",
  };

  return (
    <div className={`rounded-xl border border-border border-l-4 bg-card p-4 ${statusStyles[status]}`}>
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm font-semibold text-text-primary">{title}</p>
        <span className={`text-[10px] font-medium uppercase tracking-wider ${
          status === "normal" ? "text-emerald-600" : status === "abnormal" ? "text-amber-600" : "text-rose-600"
        }`}>
          {status}
        </span>
      </div>
      <p className="text-sm text-text-secondary leading-relaxed">{findings}</p>
    </div>
  );
}
