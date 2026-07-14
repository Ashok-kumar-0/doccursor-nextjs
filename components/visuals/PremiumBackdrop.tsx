"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { GradientMesh } from "./GradientMesh";
import { FloatingBlobs } from "./FloatingBlobs";

interface PremiumBackdropProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "hero" | "soft" | "emergency" | "wellness";
  withBlobs?: boolean;
  withMesh?: boolean;
  withGlass?: boolean;
  intensity?: "subtle" | "default" | "strong";
}

export function PremiumBackdrop({
  variant = "primary",
  withBlobs = true,
  withMesh = true,
  withGlass = false,
  intensity = "default",
  className,
  children,
  ...props
}: PremiumBackdropProps) {
  const intensityOpacity = {
    subtle: 0.5,
    default: 1,
    strong: 1.2,
  };

  return (
    <div className={cn("relative overflow-hidden", className)} {...props}>
      {withMesh && <GradientMesh variant={variant} opacity={intensityOpacity[intensity]} />}
      {withBlobs && <FloatingBlobs variant={intensity === "subtle" ? "soft" : "default"} count={intensity === "subtle" ? 2 : 3} />}
      {withGlass && <div className="pointer-events-none absolute inset-0 bg-glass-overlay backdrop-blur-[14px]" aria-hidden="true" />}
      {children ? <div className="relative">{children}</div> : null}
    </div>
  );
}
