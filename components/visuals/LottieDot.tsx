"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

interface LottieDotProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "success" | "loading" | "heart" | "pulse";
  size?: number;
}

// Lightweight Lottie-like animation using pure CSS — no external library
export function LottieDot({ variant = "success", size = 64, className, ...props }: LottieDotProps) {
  if (variant === "success") {
    return (
      <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }} {...props}>
        <div className="absolute inset-0 rounded-full bg-success/15 animate-[visual-scale-in_0.5s_ease-out]" />
        <div className="relative flex h-[68%] w-[68%] items-center justify-center rounded-full bg-success text-white shadow-level-2 animate-[visual-bounce_0.6s_ease-out_0.2s_both]">
          <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="absolute inset-0 rounded-full border border-success/20 animate-[visual-pulse-soft_2s_ease-in-out_infinite]" />
      </div>
    );
  }

  if (variant === "loading") {
    return (
      <div className={cn("relative inline-flex items-center justify-center gap-1", className)} {...props} aria-label="Loading">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2.5 w-2.5 rounded-full bg-primary animate-[visual-bounce_1s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.16}s` }} />
        ))}
      </div>
    );
  }

  if (variant === "heart") {
    return (
      <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }} {...props}>
        <div className="absolute inset-0 rounded-full bg-rose-500/10 animate-[visual-pulse-soft_1.6s_ease-in-out_infinite]" />
        <div className="relative animate-[visual-heart-beat_1.6s_ease-in-out_infinite] text-rose-500">
          <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21s-6.5-4.35-8.5-7.5A5.5 5.5 0 0112 8a5.5 5.5 0 018.5 5.5C18.5 16.65 12 21 12 21z" />
          </svg>
        </div>
      </div>
    );
  }

  // pulse
  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }} {...props}>
      <div className="absolute inset-0 rounded-full bg-primary/10 animate-[visual-pulse-soft_2s_ease-in-out_infinite]" />
      <div className="absolute inset-[18%] rounded-full bg-primary/20 animate-[visual-pulse-soft_2s_ease-in-out_infinite] [animation-delay:0.4s]" />
      <div className="relative h-[32%] w-[32%] rounded-full bg-primary shadow-level-2" />
    </div>
  );
}

export function LottieCheck({ size = 72, className, ...props }: React.HTMLAttributes<HTMLDivElement> & { size?: number }) {
  return <LottieDot variant="success" size={size} className={className} {...props} />;
}
