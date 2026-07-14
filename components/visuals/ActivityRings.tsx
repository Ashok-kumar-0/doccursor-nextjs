"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

interface ActivityRingsProps extends React.HTMLAttributes<HTMLDivElement> {
  rings: Array<{ value: number; color: string; label?: string }>;
  size?: number;
  strokeWidth?: number;
  animated?: boolean;
  showLabels?: boolean;
}

export function ActivityRings({ rings, size = 120, strokeWidth = 8, animated = true, showLabels = false, className, ...props }: ActivityRingsProps) {
  const center = size / 2;
  const gap = 4;
  // Each ring radius decreases
  const baseRadius = center - strokeWidth - 4;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }} {...props}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        {rings.map((ring, i) => {
          const radius = baseRadius - i * (strokeWidth + gap);
          const circumference = 2 * Math.PI * radius;
          const offset = circumference - (Math.min(ring.value, 100) / 100) * circumference;
          return (
            <g key={i}>
              <circle cx={center} cy={center} r={radius} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth={strokeWidth} strokeLinecap="round" />
              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={ring.color}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={animated ? offset : 0}
                strokeLinecap="round"
                style={{ transition: animated ? `stroke-dashoffset 1.2s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s` : undefined }}
              />
            </g>
          );
        })}
      </svg>
      {showLabels && (
        <div className="absolute flex flex-col items-center">
          <span className="text-lg font-bold tracking-tight text-text-primary">{Math.round(rings[0]?.value || 0)}%</span>
          <span className="text-[9px] uppercase tracking-widest text-text-muted">{rings[0]?.label || "Activity"}</span>
        </div>
      )}
    </div>
  );
}

export function HealthRings({ score = 87, size = 128 }: { score?: number; size?: number }) {
  return (
    <ActivityRings
      size={size}
      strokeWidth={8}
      rings={[
        { value: score, color: "var(--color-primary)", label: "Health" },
        { value: Math.max(score - 12, 20), color: "var(--color-accent)", label: "Move" },
        { value: Math.max(score - 24, 10), color: "#10b981", label: "Mind" },
      ]}
      animated
    />
  );
}
