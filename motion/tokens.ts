/**
 * Motion Design Tokens — Single source of truth for timing, easing, delays
 * Consumes CSS variables from Phase 1 globals.css, with JS fallbacks for SSR / non-DOM usage
 * All durations in ms for JS consumption
 */

export const durations = {
  instant: 0,
  fast: 120,
  normal: 180,
  slow: 260,
  slower: 360,
  deliberate: 480,
} as const;

export const delays = {
  none: 0,
  xs: 40,
  sm: 80,
  md: 120,
  lg: 200,
  xl: 320,
} as const;

export const easings = {
  standard: "cubic-bezier(0.2, 0, 0, 1)",
  out: "cubic-bezier(0.16, 1, 0.3, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  smooth: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  linear: "linear",
} as const;

export type DurationKey = keyof typeof durations;
export type DelayKey = keyof typeof delays;
export type EasingKey = keyof typeof easings;

// CSS variable references for use in Tailwind / className if needed
export const cssVars = {
  fast: "var(--motion-duration-fast)",
  normal: "var(--motion-duration-normal)",
  slow: "var(--motion-duration-slow)",
  slower: "var(--motion-duration-slower)",
  easeStandard: "var(--motion-ease-standard)",
  easeOut: "var(--motion-ease-out)",
  easeSpring: "var(--motion-ease-spring)",
} as const;

// Presets for common interactions — optimized for 60fps mobile
export const presets = {
  buttonPress: {
    duration: durations.fast,
    easing: easings.out,
    scale: 0.985,
  },
  cardHover: {
    duration: durations.normal,
    easing: easings.out,
    y: -2,
  },
  cardPress: {
    duration: durations.fast,
    easing: easings.standard,
    scale: 0.99,
    y: 0,
  },
  pageEnter: {
    duration: durations.slower,
    easing: easings.out,
  },
  modalEnter: {
    duration: durations.slow,
    easing: easings.out,
  },
  stagger: {
    baseDelay: delays.sm,
    itemDelay: 60, // ms between children
  },
} as const;
