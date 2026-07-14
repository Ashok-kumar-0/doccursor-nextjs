"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

export function ShimmerMedical({ className, lines = 3, ...props }: React.HTMLAttributes<HTMLDivElement> & { lines?: number }) {
  return (
    <div className={cn("space-y-3", className)} {...props}>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="relative overflow-hidden rounded-xl bg-border">
          <div className="h-4 w-full" />
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent animate-[visual-shimmer_1.6s_ease-in-out_infinite]" />
        </div>
      ))}
    </div>
  );
}

export function ShimmerCard({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-border bg-card p-5", className)} {...props}>
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-[visual-shimmer_2s_ease-in-out_infinite]" aria-hidden="true" />
      <div className="relative space-y-3">
        <div className="flex gap-3">
          <div className="h-11 w-11 rounded-xl bg-border" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-3/5 rounded bg-border" />
            <div className="h-3 w-2/5 rounded bg-border" />
          </div>
        </div>
        <div className="h-3 w-full rounded bg-border" />
        <div className="h-3 w-4/5 rounded bg-border" />
      </div>
    </div>
  );
}
