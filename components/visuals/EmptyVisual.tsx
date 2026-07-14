"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { PremiumIllustration } from "@/visuals/illustrations";
import type { IllustrationId } from "@/visuals/config";
import { GradientMesh } from "./GradientMesh";

interface EmptyVisualProps extends React.HTMLAttributes<HTMLDivElement> {
  illustration?: IllustrationId;
  title: string;
  description?: string;
  action?: React.ReactNode;
  variant?: "default" | "card";
}

export function EmptyVisual({ illustration = "empty", title, description, action, variant = "default", className, ...props }: EmptyVisualProps) {
  return (
    <div className={cn("relative flex flex-col items-center justify-center rounded-2xl px-6 py-12 text-center", variant === "card" ? "border border-border bg-card" : "bg-card/60 border border-dashed border-border", className)} {...props}>
      <GradientMesh variant="soft" opacity={0.6} />
      <div className="relative">
        <PremiumIllustration id={illustration} size="lg" animated />
      </div>
      <h3 className="relative mt-4 max-w-xs text-[1.0625rem] font-semibold tracking-tight text-text-primary">{title}</h3>
      {description && <p className="relative mt-2 max-w-sm text-sm leading-relaxed text-text-muted">{description}</p>}
      {action && <div className="relative mt-5">{action}</div>}
    </div>
  );
}

export function LoadingVisual({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative flex flex-col items-center justify-center rounded-2xl bg-card p-8", className)} {...props}>
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 rounded-full border-2 border-border border-t-primary animate-[visual-spin_1s_linear_infinite]" />
        <div className="absolute inset-2 rounded-full bg-surface-subtle animate-[visual-pulse-soft_2s_ease-in-out_infinite]" />
      </div>
      <p className="mt-4 text-sm font-medium text-text-muted">Loading your health data...</p>
    </div>
  );
}
