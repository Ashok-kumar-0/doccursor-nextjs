import type { durations, easings, delays } from "./tokens";

export type MotionDirection = "up" | "down" | "left" | "right";
export type MotionVariantName =
  | "fadeIn"
  | "fadeOut"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "scaleIn"
  | "scaleOut"
  | "reveal"
  | "floating"
  | "pulse"
  | "bounce"
  | "shake"
  | "rotate";

export type InteractionState =
  | "idle"
  | "hover"
  | "pressed"
  | "focused"
  | "disabled"
  | "loading"
  | "success"
  | "error";

export type TransitionType =
  | "pageForward"
  | "pageBack"
  | "modalOpen"
  | "modalClose"
  | "bottomSheet"
  | "drawer"
  | "overlay"
  | "toast";

export interface MotionConfig {
  duration?: number | keyof typeof durations;
  delay?: number | keyof typeof delays;
  easing?: keyof typeof easings | string;
  once?: boolean;
  disabled?: boolean;
}

export interface StaggerConfig {
  staggerDelay?: number;
  baseDelay?: number;
  from?: "first" | "last" | "center";
}
