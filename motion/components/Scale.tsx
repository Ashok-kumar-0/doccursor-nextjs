"use client";

import type { ReactNode, HTMLAttributes, CSSProperties } from "react";
import { Motion } from "./Motion";
import { durations, easings } from "../tokens";

interface ScaleProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  from?: number;
  to?: number;
  className?: string;
  as?: "div" | "span" | "section";
  style?: CSSProperties;
}

export function Scale({ children, delay = 0, duration = durations.normal, from = 0.96, to = 1, className = "", as = "div", style }: ScaleProps) {
  return (
    <Motion
      as={as}
      className={className}
      initial={{ opacity: 0, transform: `scale(${from}) translate3d(0, 4px, 0)` }}
      animate={{ opacity: 1, transform: `scale(${to}) translate3d(0, 0, 0)` }}
      delay={delay}
      duration={duration}
      easing={easings.out}
      style={style}
    >
      {children}
    </Motion>
  );
}

export function ScaleOut({ children, delay = 0, duration = durations.fast, className = "", as = "div" as const, style }: ScaleProps) {
  return (
    <Motion
      as={as}
      className={className}
      initial={{ opacity: 1, transform: "scale(1)" }}
      animate={{ opacity: 0, transform: "scale(0.96)" }}
      delay={delay}
      duration={duration}
      style={style}
    >
      {children}
    </Motion>
  );
}
