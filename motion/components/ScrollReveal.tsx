"use client";

import type { ReactNode, HTMLAttributes, CSSProperties } from "react";
import { useInView } from "../hooks/useInView";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { durations, easings } from "../tokens";
import type { MotionDirection } from "../types";

interface ScrollRevealProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  variant?: "fade" | "slide-up" | "slide-down" | "slide-left" | "slide-right" | "scale" | "reveal";
  direction?: MotionDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
  threshold?: number;
  className?: string;
  as?: "div" | "section" | "article" | "span";
  style?: CSSProperties;
}

export function ScrollReveal({
  children,
  variant = "slide-up",
  delay = 0,
  duration = durations.slow,
  once = true,
  threshold = 0.15,
  className = "",
  as = "div",
  style,
  ...rest
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold, once });

  if (prefersReduced) {
    const Tag = as as any;
    return (
      <Tag className={className} style={style} {...rest}>
        {children}
      </Tag>
    );
  }

  const variants: Record<string, { hidden: CSSProperties; visible: CSSProperties }> = {
    fade: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    "slide-up": {
      hidden: { opacity: 0, transform: "translate3d(0, 16px, 0)" },
      visible: { opacity: 1, transform: "translate3d(0, 0, 0)" },
    },
    "slide-down": {
      hidden: { opacity: 0, transform: "translate3d(0, -12px, 0)" },
      visible: { opacity: 1, transform: "translate3d(0, 0, 0)" },
    },
    "slide-left": {
      hidden: { opacity: 0, transform: "translate3d(12px, 0, 0)" },
      visible: { opacity: 1, transform: "translate3d(0, 0, 0)" },
    },
    "slide-right": {
      hidden: { opacity: 0, transform: "translate3d(-12px, 0, 0)" },
      visible: { opacity: 1, transform: "translate3d(0, 0, 0)" },
    },
    scale: {
      hidden: { opacity: 0, transform: "scale(0.96) translate3d(0, 4px, 0)" },
      visible: { opacity: 1, transform: "scale(1) translate3d(0, 0, 0)" },
    },
    reveal: {
      hidden: { opacity: 0, transform: "translate3d(0, 16px, 0) scale(0.98)" },
      visible: { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
    },
  };

  const selected = variants[variant] || variants["slide-up"];

  const Tag = as as any;

  return (
    <Tag
      ref={ref}
      className={`motion-gpu ${className}`}
      style={{
        ...(isInView ? selected.visible : selected.hidden),
        transition: `opacity ${duration}ms ${easings.out} ${delay}ms, transform ${duration}ms ${easings.out} ${delay}ms`,
        willChange: "transform, opacity",
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export const FadeOnScroll = (props: Omit<ScrollRevealProps, "variant">) => <ScrollReveal {...props} variant="fade" />;
export const SlideOnScroll = (props: Omit<ScrollRevealProps, "variant">) => <ScrollReveal {...props} variant="slide-up" />;
export const RevealOnScroll = (props: Omit<ScrollRevealProps, "variant">) => <ScrollReveal {...props} variant="reveal" />;
