"use client";

import { useState, type ReactNode, type HTMLAttributes, type CSSProperties } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { durations, easings } from "../tokens";

type CardVariant = "default" | "elevated" | "interactive" | "selected";

interface CardMotionProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  variant?: CardVariant;
  hover?: boolean;
  press?: boolean;
  selected?: boolean;
  delay?: number;
  index?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "section" | "article" | "button";
  onPress?: () => void;
}

export function CardMotion({
  children,
  variant = "default",
  hover = true,
  press = true,
  selected = false,
  delay = 0,
  index = 0,
  className = "",
  style,
  as = "div",
  onPress,
  ...rest
}: CardMotionProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const prefersReduced = useReducedMotion();
  const Tag = as as any;

  const getTransform = () => {
    if (prefersReduced) return "translateZ(0)";
    if (isPressed && press) return "scale(0.99) translate3d(0, 0, 0)";
    if (isHovered && hover && variant === "interactive" || variant === "elevated") return "translate3d(0, -2px, 0) scale(1)";
    return "translate3d(0, 0, 0) scale(1)";
  };

  const getBoxShadow = () => {
    if (selected) return "var(--shadow-level-2)";
    if (isHovered && hover) return "var(--shadow-hover)";
    if (variant === "elevated") return "var(--shadow-level-2)";
    return "var(--shadow-level-1)";
  };

  return (
    <Tag
      className={`motion-card-interactive motion-gpu ${selected ? "ring-2 ring-primary/20" : ""} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onTouchStart={() => setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
      onClick={onPress}
      style={{
        transform: getTransform(),
        boxShadow: getBoxShadow(),
        transition: `transform ${durations.normal}ms ${easings.out}, box-shadow ${durations.normal}ms ${easings.out}, border-color ${durations.normal}ms ${easings.standard}`,
        transitionDelay: `${delay}ms`,
        ...style,
      } as CSSProperties}
      data-selected={selected ? "true" : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Specific card states as composable wrappers
export function CardEntrance({ children, index = 0, stagger = 60, className = "" }: { children: ReactNode; index?: number; stagger?: number; className?: string }) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <div
      className={`animate-slide-up motion-gpu ${className}`}
      style={{
        animationDelay: `${index * stagger}ms`,
        animationDuration: `${durations.slow}ms`,
        animationTimingFunction: easings.out,
        animationFillMode: "both",
      }}
    >
      {children}
    </div>
  );
}
