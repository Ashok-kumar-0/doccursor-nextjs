"use client";

import type { ReactNode, HTMLAttributes, CSSProperties } from "react";
import { Motion } from "./Motion";
import { durations, easings } from "../tokens";
import type { MotionDirection } from "../types";

interface SlideProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  direction?: MotionDirection;
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "span" | "li";
  style?: CSSProperties;
}

const directionMap: Record<MotionDirection, string> = {
  up: "translate3d(0, 16px, 0)",
  down: "translate3d(0, -16px, 0)",
  left: "translate3d(16px, 0, 0)",
  right: "translate3d(-16px, 0, 0)",
};

export function Slide({ children, direction = "up", distance, delay = 0, duration = durations.slow, className = "", as = "div", style }: SlideProps) {
  const transform = distance
    ? direction === "up"
      ? `translate3d(0, ${distance}px, 0)`
      : direction === "down"
      ? `translate3d(0, -${distance}px, 0)`
      : direction === "left"
      ? `translate3d(${distance}px, 0, 0)`
      : `translate3d(-${distance}px, 0, 0)`
    : directionMap[direction];

  return (
    <Motion
      as={as}
      className={className}
      initial={{ opacity: 0, transform }}
      animate={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
      delay={delay}
      duration={duration}
      easing={easings.out}
      style={style}
    >
      {children}
    </Motion>
  );
}

export const SlideUp = (props: Omit<SlideProps, "direction">) => <Slide {...props} direction="up" />;
export const SlideDown = (props: Omit<SlideProps, "direction">) => <Slide {...props} direction="down" />;
export const SlideLeft = (props: Omit<SlideProps, "direction">) => <Slide {...props} direction="left" />;
export const SlideRight = (props: Omit<SlideProps, "direction">) => <Slide {...props} direction="right" />;
