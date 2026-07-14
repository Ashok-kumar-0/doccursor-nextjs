"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

interface GradientMeshProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "hero" | "soft" | "emergency" | "wellness";
  opacity?: number;
}

export function GradientMesh({ variant = "primary", opacity = 1, className, style, ...props }: GradientMeshProps) {
  const variants = {
    primary:
      "bg-[radial-gradient(at_20%_20%,rgba(11,59,92,0.14),transparent_42%),radial-gradient(at_80%_30%,rgba(42,122,170,0.18),transparent_36%),radial-gradient(at_50%_80%,rgba(16,185,129,0.10),transparent_40%)]",
    hero: "bg-[radial-gradient(at_15%_15%,rgba(42,122,170,0.20),transparent_38%),radial-gradient(at_85%_20%,rgba(11,59,92,0.12),transparent_32%),radial-gradient(at_50%_85%,rgba(16,185,129,0.08),transparent_28%)]",
    soft: "bg-[radial-gradient(at_30%_20%,rgba(11,59,92,0.08),transparent_30%),radial-gradient(at_70%_80%,rgba(42,122,170,0.10),transparent_30%)]",
    emergency:
      "bg-[radial-gradient(at_20%_20%,rgba(239,68,68,0.10),transparent_42%),radial-gradient(at_80%_80%,rgba(245,158,11,0.08),transparent_36%)]",
    wellness:
      "bg-[radial-gradient(at_25%_25%,rgba(16,185,129,0.12),transparent_40%),radial-gradient(at_75%_60%,rgba(42,122,170,0.10),transparent_35%),radial-gradient(at_50%_10%,rgba(11,59,92,0.06),transparent_30%)]",
  };

  return (
    <div
      className={cn("pointer-events-none absolute inset-0", variants[variant], className)}
      style={{ opacity, ...style }}
      aria-hidden="true"
      {...props}
    />
  );
}
