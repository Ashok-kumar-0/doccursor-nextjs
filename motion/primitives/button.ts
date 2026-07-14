/**
 * Button Motion Primitives — reusable interaction states
 */

import { durations, easings } from "../tokens";

export const buttonStates = {
  idle: {
    transform: "scale(1)",
    transition: `transform ${durations.fast}ms ${easings.out}`,
  },
  hover: {
    transform: "scale(1.01)",
  },
  pressed: {
    transform: "scale(0.985)",
    transition: `transform ${durations.fast}ms ${easings.out}`,
  },
  disabled: {
    opacity: 0.5,
    transform: "scale(1)",
    pointerEvents: "none" as const,
  },
  loading: {
    opacity: 0.8,
    pointerEvents: "none" as const,
  },
  focus: {
    outline: "2px solid var(--color-primary)",
    outlineOffset: "3px",
    boxShadow: "0 0 0 6px rgba(11, 59, 92, 0.08)",
  },
  success: {
    background: "var(--color-success)",
    color: "#fff",
  },
  error: {
    animation: `motion-shake ${durations.normal}ms ${easings.standard}`,
  },
} as const;

export const buttonClasses = {
  base: "motion-pressable motion-focus-ring motion-gpu ds-button",
  primary: "ds-button-primary",
  secondary: "ds-button-secondary",
  ghost: "bg-transparent text-text-secondary hover:bg-surface-subtle",
  loading: "relative overflow-hidden pointer-events-none",
} as const;
