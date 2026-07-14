"use client";

import { useState, type ReactNode, type HTMLAttributes } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useRipple } from "../hooks/useRipple";
import { durations, easings } from "../tokens";

interface PressableProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  feedback?: "press" | "lift" | "none" | "ripple";
  disabled?: boolean;
  className?: string;
  as?: "div" | "button" | "span";
  scale?: number;
}

export function Pressable({ children, feedback = "press", disabled = false, className = "", as = "div", scale = 0.985, ...rest }: PressableProps) {
  const [pressed, setPressed] = useState(false);
  const prefersReduced = useReducedMotion();
  const { ripples, createRipple } = useRipple();

  const handlePointerDown = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (disabled || prefersReduced) return;
    setPressed(true);
    if (feedback === "ripple") {
      createRipple(e as any);
    }
  };

  const handlePointerUp = () => {
    setPressed(false);
  };

  const handlePointerLeave = () => {
    setPressed(false);
  };

  const getTransform = () => {
    if (disabled || prefersReduced) return "translateZ(0)";
    if (feedback === "none") return "translateZ(0)";
    if (pressed) {
      if (feedback === "lift") return "translate3d(0, 0, 0) scale(0.99)";
      return `scale(${scale}) translateZ(0)`;
    }
    return "scale(1) translateZ(0)";
  };

  const Tag = as as any;

  return (
    <Tag
      className={`motion-pressable ${feedback === "ripple" ? "motion-ripple-container" : ""} ${className}`}
      onMouseDown={handlePointerDown as any}
      onMouseUp={handlePointerUp}
      onMouseLeave={handlePointerLeave}
      onTouchStart={handlePointerDown as any}
      onTouchEnd={handlePointerUp}
      style={{
        transform: getTransform(),
        opacity: disabled ? 0.5 : 1,
        transition: `transform ${durations.fast}ms ${easings.out}, opacity ${durations.fast}ms ${easings.standard}`,
        pointerEvents: disabled ? "none" : undefined,
      }}
      data-pressed={pressed ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      {...rest}
    >
      {children}
      {feedback === "ripple" &&
        ripples.map((r) => (
          <span key={r.id} className="motion-ripple" style={{ left: r.x, top: r.y, width: r.size, height: r.size }} />
        ))}
    </Tag>
  );
}
