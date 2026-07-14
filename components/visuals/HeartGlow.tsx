"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Heart } from "lucide-react";

interface HeartGlowProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number;
  beating?: boolean;
}

export function HeartGlow({ size = 56, beating = true, className, ...props }: HeartGlowProps) {
  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }} {...props}>
      <div className="absolute inset-0 rounded-full bg-rose-500/10 blur-xl animate-[visual-pulse-soft_2s_ease-in-out_infinite]" aria-hidden="true" />
      <div className={cn("relative flex items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-600 text-white shadow-level-2", beating && "animate-[visual-heart-beat_1.6s_ease-in-out_infinite]")} style={{ width: size * 0.72, height: size * 0.72 }}>
        <Heart className="h-[55%] w-[55%] fill-white/90" />
      </div>
    </div>
  );
}
