/**
 * Feedback Motion Primitives — Success, Warning, Error, Empty, Validation
 */

import { durations, easings } from "../tokens";

export const feedbackAnimations = {
  success: {
    initial: { opacity: 0, transform: "scale(0.9) translate3d(0, 4px, 0)" },
    animate: {
      opacity: 1,
      transform: "scale(1) translate3d(0, 0, 0)",
      transition: `opacity ${durations.normal}ms ${easings.out}, transform ${durations.slow}ms ${easings.spring}`,
    },
    icon: {
      animation: `motion-bounce ${durations.slow}ms ${easings.spring}`,
    },
  },
  error: {
    initial: { opacity: 0, transform: "translate3d(0, 4px, 0)" },
    animate: {
      opacity: 1,
      transform: "translate3d(0, 0, 0)",
      transition: `opacity ${durations.normal}ms ${easings.out}, transform ${durations.normal}ms ${easings.out}`,
    },
    shake: {
      animation: `motion-shake ${durations.normal}ms ${easings.standard}`,
    },
  },
  warning: {
    initial: { opacity: 0, transform: "translate3d(0, 4px, 0)" },
    animate: {
      opacity: 1,
      transform: "translate3d(0, 0, 0)",
    },
  },
  empty: {
    initial: { opacity: 0, transform: "translate3d(0, 12px, 0) scale(0.98)" },
    animate: {
      opacity: 1,
      transform: "translate3d(0, 0, 0) scale(1)",
      transition: `opacity ${durations.slow}ms ${easings.out}, transform ${durations.slow}ms ${easings.out}`,
    },
  },
  validation: {
    shake: `motion-shake ${durations.normal}ms ${easings.standard}`,
  },
} as const;

export const toastAnimations = {
  enter: {
    initial: { opacity: 0, transform: "translate3d(0, 100%, 0) scale(0.98)" },
    animate: { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
  },
  exit: {
    opacity: 0,
    transform: "translate3d(0, 20px, 0) scale(0.98)",
  },
} as const;
