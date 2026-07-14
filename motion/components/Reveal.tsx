"use client";

import type { ReactNode, HTMLAttributes, CSSProperties } from "react";
import { Motion } from "./Motion";
import { durations, easings } from "../tokens";

interface RevealProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section";
  style?: CSSProperties;
}

export function Reveal({ children, delay = 0, duration = durations.slower, className = "", as = "div", style }: RevealProps) {
  return (
    <Motion
      as={as}
      className={className}
      initial={{ opacity: 0, transform: "translate3d(0, 16px, 0) scale(0.98)" }}
      animate={{ opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }}
      delay={delay}
      duration={duration}
      easing={easings.out}
      style={style}
    >
      {children}
    </Motion>
  );
}
