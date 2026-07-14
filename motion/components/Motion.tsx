"use client";

import { useEffect, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { durations, easings } from "../tokens";

type As = "div" | "span" | "section" | "article" | "header" | "footer" | "main" | "button" | "li" | "ul";

interface MotionProps extends Omit<HTMLAttributes<HTMLElement>, "style"> {
  as?: As;
  children: ReactNode;
  initial?: CSSProperties;
  animate?: CSSProperties;
  exit?: CSSProperties;
  delay?: number;
  duration?: number;
  easing?: string;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  willChange?: boolean;
}

export function Motion({
  as: Tag = "div",
  children,
  initial,
  animate,
  exit: _exit,
  delay = 0,
  duration = durations.normal,
  easing = easings.out,
  disabled = false,
  className = "",
  style,
  willChange = true,
  ...rest
}: MotionProps) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (prefersReduced || disabled) {
      setMounted(true);
      return;
    }
    const timeout = window.setTimeout(() => {
      // use rAF for smoothness
      requestAnimationFrame(() => setMounted(true));
    }, delay);
    return () => clearTimeout(timeout);
  }, [delay, prefersReduced, disabled]);

  if (prefersReduced || disabled) {
    // No motion — render final state directly
    const finalStyle: CSSProperties = { ...animate, ...style };
    const Component = Tag as any;
    return (
      <Component className={className} style={finalStyle} {...rest}>
        {children}
      </Component>
    );
  }

  const combinedStyle: CSSProperties = {
    ...initial,
    ...(mounted ? animate : {}),
    ...style,
    transition: `opacity ${duration}ms ${easing}, transform ${duration}ms ${easing}`,
    ...(willChange ? { willChange: "transform, opacity" } : {}),
  };

  const Component = Tag as any;

  return (
    <Component className={`motion-gpu ${className}`} style={combinedStyle} {...rest}>
      {children}
    </Component>
  );
}
