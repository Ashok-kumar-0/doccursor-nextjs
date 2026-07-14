"use client";

import type { ReactNode, HTMLAttributes } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { durations, easings } from "../tokens";

interface PulseProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children?: ReactNode;
  variant?: "subtle" | "strong" | "glow";
  duration?: number;
  infinite?: boolean;
  className?: string;
}

export function Pulse({ children, variant = "subtle", duration = 2000, infinite = true, className = "", ...rest }: PulseProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className} {...rest}>{children}</div>;
  }

  const animations = {
    subtle: `motion-pulse ${duration}ms ${easings.smooth} ${infinite ? "infinite" : ""}`,
    strong: `motion-pulse ${duration}ms ${easings.standard} ${infinite ? "infinite" : ""}`,
    glow: `motion-glow ${duration}ms ${easings.smooth} ${infinite ? "infinite" : ""}`,
  };

  return (
    <div className={`motion-gpu ${className}`} style={{ animation: animations[variant] }} {...rest}>
      {children}
    </div>
  );
}

export function Floating({ children, className = "", duration = 3000, ...rest }: Omit<PulseProps, "variant">) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className} {...rest}>{children}</div>;
  return (
    <div className={`motion-gpu ${className}`} style={{ animation: `motion-float ${duration}ms ${easings.smooth} infinite` }} {...rest}>
      {children}
    </div>
  );
}

export function Shake({ children, trigger = false, className = "", ...rest }: { children: ReactNode; trigger?: boolean; className?: string } & HTMLAttributes<HTMLDivElement>) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced || !trigger) return <div className={className} {...rest}>{children}</div>;
  return (
    <div className={className} style={{ animation: `motion-shake ${durations.normal}ms ${easings.standard}` }} {...rest}>
      {children}
    </div>
  );
}

export function Bounce({ children, trigger = false, className = "", ...rest }: { children: ReactNode; trigger?: boolean; className?: string } & HTMLAttributes<HTMLDivElement>) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className} {...rest}>{children}</div>;
  return (
    <div
      className={className}
      style={trigger ? { animation: `motion-bounce ${durations.slow}ms ${easings.spring}` } : undefined}
      {...rest}
    >
      {children}
    </div>
  );
}
