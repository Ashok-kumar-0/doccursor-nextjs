"use client";

import React, { createContext, useContext, type ReactNode, type HTMLAttributes } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Motion } from "./Motion";
import { durations, easings, delays } from "../tokens";
import type { StaggerConfig } from "../types";

const StaggerContext = createContext<{ index: number; baseDelay: number; itemDelay: number }>({
  index: 0,
  baseDelay: delays.md,
  itemDelay: 60,
});

interface StaggerContainerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  staggerDelay?: number;
  baseDelay?: number;
  className?: string;
  as?: "div" | "ul" | "section";
}

interface StaggerItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  index?: number;
  className?: string;
  as?: "div" | "li" | "section";
  variant?: "fade" | "slide-up" | "scale";
}

export function StaggerContainer({ children, staggerDelay = 60, baseDelay = delays.md, className = "", as = "div", ...rest }: StaggerContainerProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    const Tag = as as any;
    return <Tag className={className} {...rest}>{children}</Tag>;
  }

  // Wrap children to provide index context
  const childrenArray = React.Children.toArray(children);

  return (
    <StaggerContext.Provider value={{ index: 0, baseDelay, itemDelay: staggerDelay }}>
      {React.createElement(
        as,
        { className, ...rest },
        childrenArray.map((child, i) => {
          if (!React.isValidElement(child)) return child;
          return (
            <StaggerContext.Provider key={i} value={{ index: i, baseDelay, itemDelay: staggerDelay }}>
              {child}
            </StaggerContext.Provider>
          );
        })
      )}
    </StaggerContext.Provider>
  );
}

export function StaggerItem({ children, className = "", as = "div", variant = "slide-up" }: StaggerItemProps) {
  const { index, baseDelay, itemDelay } = useContext(StaggerContext);
  const delay = baseDelay + index * itemDelay;

  const variants = {
    fade: {
      initial: { opacity: 0 } as const,
      animate: { opacity: 1 } as const,
    },
    "slide-up": {
      initial: { opacity: 0, transform: "translate3d(0, 12px, 0)" } as const,
      animate: { opacity: 1, transform: "translate3d(0, 0, 0)" } as const,
    },
    scale: {
      initial: { opacity: 0, transform: "scale(0.96) translate3d(0, 4px, 0)" } as const,
      animate: { opacity: 1, transform: "scale(1) translate3d(0, 0, 0)" } as const,
    },
  };

  const selected = variants[variant];

  return (
    <Motion
      as={as}
      className={className}
      initial={selected.initial}
      animate={selected.animate}
      delay={delay}
      duration={durations.slow}
      easing={easings.out}
    >
      {children}
    </Motion>
  );
}

export const Stagger = {
  Container: StaggerContainer,
  Item: StaggerItem,
};
