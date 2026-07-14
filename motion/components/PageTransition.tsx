"use client";

import { useEffect, useState, type ReactNode, type HTMLAttributes } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { durations, easings } from "../tokens";

type Direction = "forward" | "back" | "up" | "down" | "none";

interface PageTransitionProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  direction?: Direction;
  className?: string;
  disabled?: boolean;
}

export function PageTransition({ children, direction = "forward", className = "", disabled = false, ...rest }: PageTransitionProps) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(disabled || prefersReduced);

  useEffect(() => {
    if (disabled || prefersReduced) return;
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, [disabled, prefersReduced]);

  if (disabled || prefersReduced) {
    return <div className={className} {...rest}>{children}</div>;
  }

  const getInitialTransform = () => {
    switch (direction) {
      case "forward": return "translate3d(12px, 0, 0)";
      case "back": return "translate3d(-12px, 0, 0)";
      case "up": return "translate3d(0, 12px, 0)";
      case "down": return "translate3d(0, -12px, 0)";
      default: return "translate3d(0, 4px, 0)";
    }
  };

  return (
    <div
      className={`motion-gpu ${className}`}
      style={{
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translate3d(0, 0, 0)" : getInitialTransform(),
        transition: `opacity ${durations.slower}ms ${easings.out}, transform ${durations.slower}ms ${easings.out}`,
        willChange: "transform, opacity",
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
