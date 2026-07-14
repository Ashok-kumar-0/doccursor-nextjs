"use client";

import type { HTMLAttributes } from "react";
import { useProgressAnimation } from "../hooks/useProgressAnimation";
import { durations } from "../tokens";

interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  value: number; // 0-100
  variant?: "bar" | "circular" | "ring";
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  className?: string;
  barClassName?: string;
}

export function Progress({ value, variant = "bar", size = "md", showValue = false, className = "", barClassName = "", ...rest }: ProgressProps) {
  const progress = useProgressAnimation({ value, duration: durations.slower, startOnMount: true });

  if (variant === "bar") {
    const heights = { sm: "h-1.5", md: "h-2", lg: "h-2.5" };
    return (
      <div className={`w-full rounded-full bg-border overflow-hidden ${heights[size]} ${className}`} {...rest}>
        <div
          className={`h-full rounded-full bg-primary transition-none ${barClassName}`}
          style={{ width: `${progress}%`, transform: "translateZ(0)" }}
        />
      </div>
    );
  }

  if (variant === "circular" || variant === "ring") {
    const sizes = { sm: 32, md: 48, lg: 72 };
    const strokeWidths = { sm: 3, md: 4, lg: 5 };
    const px = sizes[size];
    const r = (px - strokeWidths[size]) / 2;
    const circumference = 2 * Math.PI * r;
    const offset = circumference - (progress / 100) * circumference;

    return (
      <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: px, height: px }} {...rest}>
        <svg width={px} height={px} viewBox={`0 0 ${px} ${px}`} className="-rotate-90">
          <circle cx={px / 2} cy={px / 2} r={r} fill="none" stroke="var(--color-border)" strokeWidth={strokeWidths[size]} />
          <circle
            cx={px / 2}
            cy={px / 2}
            r={r}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth={strokeWidths[size]}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: `stroke-dashoffset ${durations.normal}ms var(--motion-ease-out)` }}
          />
        </svg>
        {showValue && (
          <span className="absolute text-xs font-bold text-primary" style={{ fontSize: size === "sm" ? "10px" : size === "lg" ? "14px" : "12px" }}>
            {Math.round(progress)}%
          </span>
        )}
      </div>
    );
  }

  return null;
}
