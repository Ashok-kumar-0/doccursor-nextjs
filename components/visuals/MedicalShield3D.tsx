"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { ShieldCheck, Heart, Cross } from "lucide-react";

interface MedicalShield3DProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number;
  variant?: "shield" | "heart" | "cross";
  glow?: boolean;
  animated?: boolean;
}

export function MedicalShield3D({ size = 72, variant = "shield", glow = true, animated = true, className, ...props }: MedicalShield3DProps) {
  const Icon = variant === "heart" ? Heart : variant === "cross" ? Cross : ShieldCheck;

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", animated && "animate-[visual-float-slow_6s_ease-in-out_infinite]", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      {/* Glow behind */}
      {glow && (
        <div
          className="absolute inset-0 rounded-[24%] blur-[14px] opacity-40"
          style={{ background: "radial-gradient(circle at 40% 30%, var(--color-primary), transparent 60%)" }}
          aria-hidden="true"
        />
      )}

      {/* 3D Shield layers - CSS only, no WebGL */}
      <div className="relative flex h-full w-full items-center justify-center" style={{ perspective: "400px" }}>
        {/* Shadow layer */}
        <div
          className="absolute inset-[8%] rounded-[22%] bg-primary/10 blur-[1px]"
          style={{ transform: "translateZ(-20px) translateY(4px)", transformStyle: "preserve-3d" }}
          aria-hidden="true"
        />
        {/* Main shield body - isometric feel */}
        <div
          className="relative flex h-[88%] w-[88%] items-center justify-center rounded-[24%] bg-gradient-to-br from-card to-surface-subtle ring-1 ring-border shadow-level-2"
          style={{ transform: "rotateY(-12deg) rotateX(8deg)", transformStyle: "preserve-3d" }}
        >
          {/* Highlight edge */}
          <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/60 via-transparent to-transparent opacity-60" aria-hidden="true" />
          {/* Inner depth */}
          <div className="absolute inset-[10%] rounded-[18%] bg-gradient-to-br from-primary/[0.08] to-accent/[0.06]" aria-hidden="true" />
          <Icon className="relative h-[42%] w-[42%] text-primary" strokeWidth={1.8} />
        </div>

        {/* Floating accent dot */}
        <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-success shadow-sm ring-2 ring-card animate-[visual-pulse-soft_2.8s_ease-in-out_infinite]" aria-hidden="true" />
      </div>
    </div>
  );
}

export function FloatingMedicalIcons({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative h-24 w-full", className)} {...props} aria-hidden="true">
      <div className="absolute left-[10%] top-2 animate-[visual-float_5s_ease-in-out_infinite]">
        <MedicalShield3D size={48} variant="shield" />
      </div>
      <div className="absolute left-[45%] top-8 animate-[visual-float-slow_7s_ease-in-out_infinite] [animation-delay:0.8s]">
        <MedicalShield3D size={36} variant="heart" />
      </div>
      <div className="absolute right-[15%] top-0 animate-[visual-float-reverse_6s_ease-in-out_infinite] [animation-delay:1.2s]">
        <MedicalShield3D size={42} variant="cross" />
      </div>
    </div>
  );
}
