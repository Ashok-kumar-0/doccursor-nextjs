/**
 * Card Motion Primitives — entrance, hover, press, selection, expansion
 */

import { durations, easings } from "../tokens";

export const cardEntrance = {
  initial: { opacity: 0, transform: "translate3d(0, 12px, 0)" },
  animate: (index = 0, stagger = 60) => ({
    opacity: 1,
    transform: "translate3d(0, 0, 0)",
    transition: `opacity ${durations.slow}ms ${easings.out} ${index * stagger}ms, transform ${durations.slow}ms ${easings.out} ${index * stagger}ms`,
  }),
} as const;

export const cardInteraction = {
  base: "motion-card-interactive motion-gpu ds-card",
  hover: {
    transform: "translate3d(0, -2px, 0)",
    boxShadow: "var(--shadow-hover)",
  },
  press: {
    transform: "scale(0.99) translate3d(0, 0, 0)",
    boxShadow: "var(--shadow-level-1)",
  },
  selected: {
    borderColor: "var(--color-primary)",
    boxShadow: "0 0 0 3px rgba(11, 59, 92, 0.12)",
  },
  elevated: {
    boxShadow: "var(--shadow-level-2)",
  },
  glow: {
    animation: `motion-glow 2s ${easings.smooth} infinite`,
  },
} as const;

export const cardExpansion = {
  collapsed: {
    opacity: 0,
    transform: "translate3d(0, -8px, 0) scale(0.98)",
    maxHeight: "0px",
    overflow: "hidden" as const,
  },
  expanded: {
    opacity: 1,
    transform: "translate3d(0, 0, 0) scale(1)",
    maxHeight: "1000px",
  },
  transition: `opacity ${durations.normal}ms ${easings.out}, transform ${durations.normal}ms ${easings.out}, max-height ${durations.slower}ms ${easings.out}`,
} as const;
