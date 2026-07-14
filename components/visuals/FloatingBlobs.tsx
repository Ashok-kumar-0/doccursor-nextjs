"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

interface FloatingBlobsProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  variant?: "default" | "soft" | "colorful";
}

export function FloatingBlobs({ count = 3, variant = "default", className, ...props }: FloatingBlobsProps) {
  const blobs = [
    { size: "h-32 w-32", color: "bg-primary/8", pos: "-top-8 -left-8", anim: "animate-[visual-float-slow_8s_ease-in-out_infinite]" },
    { size: "h-24 w-24", color: "bg-accent/10", pos: "top-1/2 -right-6", anim: "animate-[visual-float_5s_ease-in-out_infinite]" },
    { size: "h-20 w-20", color: "bg-emerald-500/8", pos: "-bottom-6 left-1/3", anim: "animate-[visual-float-reverse_6.5s_ease-in-out_infinite]" },
    { size: "h-16 w-16", color: "bg-amber-400/8", pos: "top-[20%] right-[20%]", anim: "animate-[visual-float-slow_7s_ease-in-out_infinite]" },
  ];

  const variantBlobs =
    variant === "soft"
      ? [
          { size: "h-40 w-40", color: "bg-primary/[0.04]", pos: "-top-12 -left-12", anim: "animate-[visual-float-slow_9s_ease-in-out_infinite]" },
          { size: "h-28 w-28", color: "bg-accent/[0.06]", pos: "bottom-0 right-0", anim: "animate-[visual-float_6s_ease-in-out_infinite]" },
        ]
      : variant === "colorful"
      ? [
          { size: "h-36 w-36", color: "bg-primary/10", pos: "-top-8 -left-10", anim: "animate-[visual-float-slow_8s_ease-in-out_infinite]" },
          { size: "h-28 w-28", color: "bg-accent/12", pos: "top-1/3 -right-8", anim: "animate-[visual-float_5s_ease-in-out_infinite]" },
          { size: "h-24 w-24", color: "bg-emerald-500/10", pos: "bottom-10 left-1/4", anim: "animate-[visual-float-reverse_7s_ease-in-out_infinite]" },
        ]
      : blobs;

  const visibleBlobs = variantBlobs.slice(0, count);

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true" {...props}>
      {visibleBlobs.map((blob, i) => (
        <div
          key={i}
          className={cn("absolute rounded-full blur-[18px]", blob.size, blob.color, blob.pos, blob.anim)}
          style={{ willChange: "transform" }}
        />
      ))}
    </div>
  );
}
