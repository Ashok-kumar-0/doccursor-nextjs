"use client";

interface RecoveryMetricCardProps {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "stable";
  icon: string;
}

export default function RecoveryMetricCard({ label, value, change, trend, icon }: RecoveryMetricCardProps) {
  const trendIcon = trend === "up" ? "↑" : trend === "down" ? "↓" : "→";
  const isPositive =
    (trend === "up" && !["Pain Level", "Blood Sugar", "HbA1c"].includes(label)) ||
    (trend === "down" && ["Pain Level", "Blood Sugar", "HbA1c"].includes(label)) ||
    trend === "stable";
  const colorClass = isPositive ? "text-emerald-600 bg-emerald-50" : "text-amber-600 bg-amber-50";

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <span className="text-[10px] font-medium uppercase tracking-wider text-text-muted">{label}</span>
      </div>
      <p className="text-xl font-bold text-text-primary">{value}</p>
      <div className="flex items-center gap-1.5 mt-2">
        <span className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-medium ${colorClass}`}>
          {trendIcon} {change}
        </span>
        <span className="text-[10px] text-text-muted">vs last month</span>
      </div>
    </div>
  );
}
