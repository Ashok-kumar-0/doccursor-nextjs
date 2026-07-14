"use client";

import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  status?: "normal" | "warning" | "critical";
  trend?: "up" | "down" | "stable";
  trendLabel?: string;
  icon?: React.ReactNode;
  loading?: boolean;
}

const statusTone: Record<string, string> = {
  normal: "bg-success",
  warning: "bg-warning",
  critical: "bg-danger",
};

const trendIcon = {
  up: TrendingUp,
  down: TrendingDown,
  stable: Minus,
};

export default function MetricCard({ label, value, unit, status = "normal", trend, trendLabel, icon, loading }: MetricCardProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="h-3 w-20 rounded bg-border animate-pulse" />
        <div className="mt-3 h-7 w-16 rounded bg-border animate-pulse" />
        <div className="mt-3 h-3 w-24 rounded bg-border animate-pulse" />
      </div>
    );
  }

  const TrendIcon = trend ? trendIcon[trend] : null;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-level-1 transition-all duration-200 hover:shadow-level-2 hover:-translate-y-0.5 motion-gpu">
      {/* Accent strip */}
      <div className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${status === "critical" ? "from-danger to-warning" : status === "warning" ? "from-warning to-amber-300" : "from-primary/80 to-accent/60"} opacity-80`} />

      <div className="flex items-center justify-between">
        <span className="ds-label text-[0.6875rem] tracking-[0.08em]">{label}</span>
        <div className="flex items-center gap-2">
          {icon ? <span className="text-text-muted [&_svg]:h-4 [&_svg]:w-4">{icon}</span> : null}
          {status ? <span className={`flex h-2.5 w-2.5 rounded-full ${statusTone[status]}`} aria-label={`Status: ${status}`} /> : null}
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="text-[1.75rem] font-bold leading-none tracking-tight text-text-primary">{value}</span>
        {unit ? <span className="text-sm font-medium text-text-muted">{unit}</span> : null}
      </div>

      {trend || trendLabel ? (
        <div className="mt-3 flex items-center gap-2">
          {trend && TrendIcon ? (
            <Badge
              variant={trend === "up" ? "success" : trend === "down" ? "danger" : "neutral"}
              size="sm"
              className="gap-1 px-2"
            >
              <TrendIcon className="h-3 w-3" />
              {trend === "up" ? "Up" : trend === "down" ? "Down" : "Stable"}
            </Badge>
          ) : null}
          {trendLabel ? <span className="text-xs text-text-muted">{trendLabel}</span> : null}
        </div>
      ) : null}
    </div>
  );
}
