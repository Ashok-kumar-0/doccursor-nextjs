"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { GradientMesh } from "./GradientMesh";
import { FloatingBlobs } from "./FloatingBlobs";
import { GlassReflection } from "./GlassReflection";
import { MedicalShield3D } from "./MedicalShield3D";
import { HeartGlow } from "./HeartGlow";

interface HeroVisualProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "dashboard" | "doctors" | "emergency" | "wellness" | "membership";
  withShield?: boolean;
  withHeart?: boolean;
}

export function HeroVisual({ variant = "dashboard", withShield = true, withHeart = false, className, children, ...props }: HeroVisualProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-[1.75rem]", className)} {...props}>
      <GradientMesh variant={variant === "emergency" ? "emergency" : variant === "wellness" ? "wellness" : "hero"} />
      <FloatingBlobs count={3} />
      <GlassReflection />

      {/* Floating 3D accents */}
      {withShield && (
        <div className="absolute -right-2 -top-2 hidden sm:block opacity-80">
          <MedicalShield3D size={64} variant={variant === "wellness" ? "heart" : "shield"} />
        </div>
      )}
      {withHeart && (
        <div className="absolute bottom-4 right-6 hidden sm:block opacity-70">
          <HeartGlow size={48} />
        </div>
      )}

      <div className="relative">{children}</div>
    </div>
  );
}

export function SectionVisualAnchor({ icon, accent = "primary", className, ...props }: React.HTMLAttributes<HTMLDivElement> & { icon: React.ReactNode; accent?: "primary" | "success" | "warning" | "danger" }) {
  const accentMap = {
    primary: "from-primary/15 to-accent/10 text-primary ring-primary/10",
    success: "from-emerald-500/15 to-emerald-300/10 text-emerald-600 ring-emerald-500/10",
    warning: "from-amber-400/15 to-amber-200/10 text-amber-600 ring-amber-400/10",
    danger: "from-rose-500/15 to-rose-300/10 text-rose-600 ring-rose-500/10",
  };

  return (
    <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ring-1", accentMap[accent], className)} {...props}>
      <span className="[&_svg]:h-5 [&_svg]:w-5">{icon}</span>
    </div>
  );
}
