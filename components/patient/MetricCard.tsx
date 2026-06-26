"use client";

interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  status?: "normal" | "warning" | "critical";
  trend?: "up" | "down" | "stable";
  trendLabel?: string;
}

const statusColors: Record<string, string> = {
  normal: "bg-emerald-500",
  warning: "bg-amber-400",
  critical: "bg-rose-500",
};

export default function MetricCard({ label, value, unit, status = "normal", trend, trendLabel }: MetricCardProps) {
  return (
    <div className="rounded-xl bg-white border border-[#eef2f6] p-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-[#6b7f94] uppercase tracking-wider">{label}</span>
        {status && (
          <span className={`flex h-2.5 w-2.5 rounded-full ${statusColors[status]}`} aria-label={`Status: ${status}`} />
        )}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-[#1a2a3a]">{value}</span>
        {unit && <span className="text-sm text-[#6b7f94]">{unit}</span>}
      </div>
      {trend && (
        <div className="flex items-center gap-1 mt-2">
          <span
            className={`text-sm ${
              trend === "up"
                ? "text-emerald-500"
                : trend === "down"
                ? "text-rose-500"
                : "text-[#6b7f94]"
            }`}
          >
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}
          </span>
          {trendLabel && <span className="text-xs text-[#6b7f94]">{trendLabel}</span>}
        </div>
      )}
    </div>
  );
}
