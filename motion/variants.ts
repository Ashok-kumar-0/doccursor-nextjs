/**
 * Centralized Motion Variants — CSS-driven, transform + opacity only
 * Designed for GPU acceleration, 60fps on mid-range Android
 */

import { durations, easings } from "./tokens";

export type VariantState = {
  opacity?: number;
  transform?: string;
  transition?: string;
};

export const fadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
} as const;

export const slideVariants = {
  up: {
    hidden: { opacity: 0, transform: "translate3d(0, 12px, 0)" },
    visible: { opacity: 1, transform: "translate3d(0, 0, 0)" },
    exit: { opacity: 0, transform: "translate3d(0, 8px, 0)" },
  },
  down: {
    hidden: { opacity: 0, transform: "translate3d(0, -12px, 0)" },
    visible: { opacity: 1, transform: "translate3d(0, 0, 0)" },
    exit: { opacity: 0, transform: "translate3d(0, -8px, 0)" },
  },
  left: {
    hidden: { opacity: 0, transform: "translate3d(12px, 0, 0)" },
    visible: { opacity: 1, transform: "translate3d(0, 0, 0)" },
    exit: { opacity: 0, transform: "translate3d(12px, 0, 0)" },
  },
  right: {
    hidden: { opacity: 0, transform: "translate3d(-12px, 0, 0)" },
    visible: { opacity: 1, transform: "translate3d(0, 0, 0)" },
    exit: { opacity: 0, transform: "translate3d(-12px, 0, 0)" },
  },
} as const;

export const scaleVariants = {
  in: {
    hidden: { opacity: 0, transform: "scale(0.96) translate3d(0, 0, 0)" },
    visible: { opacity: 1, transform: "scale(1) translate3d(0, 0, 0)" },
    exit: { opacity: 0, transform: "scale(0.96) translate3d(0, 0, 0)" },
  },
  out: {
    hidden: { opacity: 1, transform: "scale(1) translate3d(0, 0, 0)" },
    visible: { opacity: 0, transform: "scale(0.96) translate3d(0, 0, 0)" },
    exit: { opacity: 0, transform: "scale(0.96) translate3d(0, 0, 0)" },
  },
} as const;

export const revealVariants = {
  hidden: { opacity: 0, transform: "translate3d(0, 16px, 0) scale(0.98)" },
  visible: { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
} as const;

export const pageTransitions = {
  forward: {
    initial: { opacity: 0, transform: "translate3d(12px, 0, 0)" },
    enter: { opacity: 1, transform: "translate3d(0, 0, 0)" },
    exit: { opacity: 0, transform: "translate3d(-12px, 0, 0)" },
  },
  back: {
    initial: { opacity: 0, transform: "translate3d(-12px, 0, 0)" },
    enter: { opacity: 1, transform: "translate3d(0, 0, 0)" },
    exit: { opacity: 0, transform: "translate3d(12px, 0, 0)" },
  },
} as const;

export const modalTransitions = {
  backdrop: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  },
  content: {
    hidden: { opacity: 0, transform: "translate3d(0, 8px, 0) scale(0.98)" },
    visible: { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
    exit: { opacity: 0, transform: "translate3d(0, 8px, 0) scale(0.98)" },
  },
} as const;

export const bottomSheetTransitions = {
  hidden: { opacity: 0, transform: "translate3d(0, 100%, 0)" },
  visible: { opacity: 1, transform: "translate3d(0, 0, 0)" },
  exit: { opacity: 0, transform: "translate3d(0, 100%, 0)" },
} as const;

export const drawerTransitions = {
  hidden: { opacity: 0, transform: "translate3d(-100%, 0, 0)" },
  visible: { opacity: 1, transform: "translate3d(0, 0, 0)" },
  exit: { opacity: 0, transform: "translate3d(-100%, 0, 0)" },
} as const;

export const interactionVariants = {
  button: {
    idle: { transform: "scale(1)" },
    hover: { transform: "scale(1.01)" },
    pressed: { transform: "scale(0.985)" },
    disabled: { opacity: 0.5, transform: "scale(1)" },
  },
  card: {
    idle: { transform: "translate3d(0, 0, 0) scale(1)" },
    hover: { transform: "translate3d(0, -2px, 0) scale(1)" },
    pressed: { transform: "translate3d(0, 0, 0) scale(0.99)" },
    selected: { transform: "translate3d(0, 0, 0) scale(1)" },
  },
} as const;

export const feedbackVariants = {
  shake: {
    animation: `motion-shake ${durations.normal}ms ${easings.standard}`,
  },
  bounce: {
    animation: `motion-bounce ${durations.slow}ms ${easings.spring}`,
  },
  pulse: {
    animation: `motion-pulse 2s ${easings.smooth} infinite`,
  },
  glow: {
    animation: `motion-glow 2s ${easings.smooth} infinite`,
  },
  floating: {
    animation: `motion-float 3s ${easings.smooth} infinite`,
  },
  rotate: {
    animation: `motion-rotate 1s linear infinite`,
  },
} as const;

export const staggerPresets = {
  fast: 40,
  normal: 60,
  slow: 100,
} as const;
