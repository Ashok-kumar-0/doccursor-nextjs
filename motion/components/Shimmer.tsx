"use client";

import type { HTMLAttributes } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface ShimmerProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular" | "card";
  lines?: number;
  className?: string;
}

export function Shimmer({ variant = "rectangular", lines = 1, className = "", ...rest }: ShimmerProps) {
  const prefersReduced = useReducedMotion();

  if (variant === "text") {
    return (
      <div className={`space-y-2 ${className}`} {...rest}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={`h-3 rounded-lg bg-border ${!prefersReduced ? "motion-skeleton" : ""}`}
            style={{ width: i === lines - 1 && lines > 1 ? "72%" : "100%" }}
          />
        ))}
      </div>
    );
  }

  if (variant === "circular") {
    return <div className={`rounded-full bg-border ${!prefersReduced ? "motion-skeleton" : ""} ${className}`} {...rest} />;
  }

  if (variant === "card") {
    return (
      <div className={`rounded-2xl border border-border bg-card p-5 ${!prefersReduced ? "motion-skeleton" : ""} ${className}`} {...rest}>
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-xl bg-border" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-3/5 rounded bg-border" />
            <div className="h-3 w-2/5 rounded bg-border" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full rounded bg-border" />
          <div className="h-3 w-4/5 rounded bg-border" />
        </div>
      </div>
    );
  }

  return <div className={`rounded-lg bg-border ${!prefersReduced ? "motion-skeleton" : ""} ${className}`} {...rest} />;
}

export function SkeletonText({ lines = 3, className = "" }: { lines?: number; className?: string }) {
  return <Shimmer variant="text" lines={lines} className={className} />;
}

export function SkeletonAvatar({ size = 40, className = "" }: { size?: number; className?: string }) {
  return <Shimmer variant="circular" className={className} style={{ width: size, height: size } as any} />;
}

export function SkeletonCard({ className = "" }: { className?: string }) {
  return <Shimmer variant="card" className={className} />;
}
