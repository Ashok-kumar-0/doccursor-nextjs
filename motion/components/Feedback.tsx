"use client";

import { useEffect, useState, type ReactNode, type HTMLAttributes } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { durations, easings } from "../tokens";

type FeedbackType = "success" | "warning" | "error" | "info" | "empty";

interface FeedbackProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  type?: FeedbackType;
  children: ReactNode;
  show?: boolean;
  animate?: boolean;
  className?: string;
}

const typeIcons: Record<FeedbackType, string> = {
  success: "✓",
  warning: "!",
  error: "✕",
  info: "i",
  empty: "∅",
};

const typeStyles: Record<FeedbackType, string> = {
  success: "bg-success-surface border-success-soft text-success",
  warning: "bg-warning-surface border-warning-soft text-warning",
  error: "bg-danger-surface border-danger-soft text-danger",
  info: "bg-info-surface border-info-soft text-info",
  empty: "bg-card-muted border-border text-text-muted",
};

export function Feedback({ type = "info", children, show = true, animate = true, className = "", ...rest }: FeedbackProps) {
  const [visible, setVisible] = useState(show);
  const [animationState, setAnimationState] = useState<"hidden" | "visible">("hidden");
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (show) {
      setVisible(true);
      if (!prefersReduced && animate) {
        requestAnimationFrame(() => setAnimationState("visible"));
      } else {
        setAnimationState("visible");
      }
    } else {
      setAnimationState("hidden");
      if (!prefersReduced && animate) {
        const t = setTimeout(() => setVisible(false), durations.normal);
        return () => clearTimeout(t);
      } else {
        setVisible(false);
      }
    }
  }, [show, animate, prefersReduced]);

  if (!visible) return null;

  const getAnimation = () => {
    if (!animate || prefersReduced) return {};
    if (type === "error") {
      return {
        animation: `motion-shake ${durations.normal}ms ${easings.standard}`,
      } as any;
    }
    if (type === "success") {
      return {
        animation: `motion-bounce ${durations.slow}ms ${easings.spring}`,
      } as any;
    }
    return {};
  };

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${typeStyles[type]} ${className}`}
      style={{
        opacity: animationState === "visible" ? 1 : 0,
        transform: animationState === "visible" ? "translate3d(0, 0, 0) scale(1)" : "translate3d(0, 8px, 0) scale(0.98)",
        transition: `opacity ${durations.normal}ms ${easings.out}, transform ${durations.normal}ms ${easings.out}`,
        ...getAnimation(),
      }}
      role={type === "error" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
      {...rest}
    >
      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-card text-xs font-bold">
        {typeIcons[type]}
      </span>
      <span className="flex-1">{children}</span>
    </div>
  );
}

export function SuccessFeedback(props: Omit<FeedbackProps, "type">) {
  return <Feedback {...props} type="success" />;
}
export function ErrorFeedback(props: Omit<FeedbackProps, "type">) {
  return <Feedback {...props} type="error" />;
}
export function WarningFeedback(props: Omit<FeedbackProps, "type">) {
  return <Feedback {...props} type="warning" />;
}
