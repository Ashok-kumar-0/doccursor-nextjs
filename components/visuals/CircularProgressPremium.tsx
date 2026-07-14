"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";


interface CircularProgressPremiumProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  showValue?: boolean;
  label?: string;
  glow?: boolean;
  animated?: boolean;
}

export function CircularProgressPremium({
  value,
  size = 120,
  strokeWidth = 8,
  color = "var(--color-primary)",
  trackColor = "rgba(0,0,0,0.06)",
  showValue = true,
  label,
  glow = false,
  animated = true,
  className,
  ...props
}: CircularProgressPremiumProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(value, 100) / 100) * circumference;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }} {...props}>
      {glow && (
        <div
          className="absolute inset-0 rounded-full blur-[12px] opacity-30"
          style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)` }}
          aria-hidden="true"
        />
      )}
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={trackColor} strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={animated ? offset : 0}
          strokeLinecap="round"
          style={{ transition: animated ? "stroke-dashoffset 1.2s cubic-bezier(0.16,1,0.3,1)" : undefined, filter: glow ? `drop-shadow(0 0 6px ${color})` : undefined }}
        />
      </svg>
      {showValue && (
        <div className="absolute flex flex-col items-center">
          <span className="text-2xl font-bold tracking-tight text-text-primary">{Math.round(value)}</span>
          {label && <span className="text-[9px] uppercase tracking-widest text-text-muted">{label}</span>}
        </div>
      )}
    </div>
  );
}

export function HealthScoreRing({ score, size = 128, trend }: { score: number; size?: number; trend?: "up" | "down" | "stable" }) {
  return (
    <div className="relative inline-flex items-center justify-center">
      <CircularProgressPremium value={score} size={size} strokeWidth={10} color="var(--color-primary)" glow animated />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold tracking-tight text-text-primary">{score}</span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-widest text-text-muted">Score</span>
        {trend && (
          <span
            className={cn(
              "mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium",
              trend === "up" ? "bg-emerald-50 text-emerald-700" : trend === "down" ? "bg-amber-50 text-amber-700" : "bg-surface-subtle text-text-muted"
            )}
          >
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {trend}
          </span>
        )}
      </div>
    </div>
  );
}


