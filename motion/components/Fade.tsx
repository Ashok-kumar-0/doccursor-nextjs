"use client";

import type { ReactNode, HTMLAttributes, CSSProperties } from "react";
import { Motion } from "./Motion";
import { durations, easings } from "../tokens";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface FadeProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  in?: boolean;
  className?: string;
  as?: "div" | "span" | "section";
  easing?: string;
  style?: CSSProperties;
}

export function Fade({ children, delay = 0, duration = durations.normal, easing = easings.out, className = "", as = "div", in: inProp = true, style }: FadeProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    const Tag = as as any;
    return <Tag className={className} style={style}>{children}</Tag>;
  }

  return (
    <Motion
      as={as}
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: inProp ? 1 : 0 }}
      delay={delay}
      duration={duration}
      easing={easing}
      style={style}
    >
      {children}
    </Motion>
  );
}

export function FadeOut({ children, delay = 0, duration = durations.fast, className = "", as = "div" as const, style }: FadeProps) {
  return (
    <Motion
      as={as}
      className={className}
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      delay={delay}
      duration={duration}
      style={style}
    >
      {children}
    </Motion>
  );
}
