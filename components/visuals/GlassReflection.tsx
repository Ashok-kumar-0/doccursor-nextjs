"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

export function GlassReflection({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]",
        className
      )}
      aria-hidden="true"
      {...props}
    >
      {/* Top highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      {/* Soft inner glow */}
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-[20px]" />
      <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-white/[0.06] blur-[16px]" />
      {/* Shine sweep */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent" />
    </div>
  );
}

export function MembershipShine({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]", className)} aria-hidden="true" {...props}>
      <div className="absolute -top-1/2 -left-1/2 h-[200%] w-[50%] rotate-[25deg] bg-gradient-to-r from-transparent via-white/15 to-transparent animate-[visual-shine_3.5s_ease-in-out_infinite]" />
    </div>
  );
}
