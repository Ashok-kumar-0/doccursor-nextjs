"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

export function CapsuleFloat({ size = 48, className, ...props }: React.HTMLAttributes<HTMLDivElement> & { size?: number }) {
  return (
    <div className={cn("relative inline-flex items-center justify-center animate-[visual-float-slow_6.5s_ease-in-out_infinite]", className)} style={{ width: size, height: size }} {...props} aria-hidden="true">
      <div className="relative h-[70%] w-[34%] rounded-full bg-gradient-to-b from-primary to-accent shadow-level-2" style={{ transform: "rotateZ( -18deg)" }}>
        <div className="absolute left-1/2 top-[48%] h-[2px] w-[90%] -translate-x-1/2 bg-white/40" />
        <div className="absolute inset-x-0 top-0 h-1/2 rounded-t-full bg-white/20" />
        <div className="absolute -bottom-1 left-1/2 h-2 w-[140%] -translate-x-1/2 rounded-full bg-primary/20 blur-[3px]" />
      </div>
    </div>
  );
}

export function FloatingCapsules({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative h-32 w-full overflow-hidden", className)} {...props} aria-hidden="true">
      <div className="absolute left-[15%] top-4 animate-[visual-float_5s_ease-in-out_infinite]"><CapsuleFloat size={36} /></div>
      <div className="absolute left-[45%] top-2 animate-[visual-float-slow_7s_ease-in-out_infinite] [animation-delay:0.5s]"><CapsuleFloat size={28} /></div>
      <div className="absolute right-[20%] top-6 animate-[visual-float-reverse_6s_ease-in-out_infinite] [animation-delay:1s]"><CapsuleFloat size={32} /></div>
    </div>
  );
}
