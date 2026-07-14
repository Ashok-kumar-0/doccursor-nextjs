/**
 * Motion Engine — Public API
 * Single entry point for all motion primitives, hooks, components, tokens, variants
 */

// Tokens
export * from "./tokens";
export * from "./types";
export * from "./variants";

// Hooks
export { useReducedMotion } from "./hooks/useReducedMotion";
export { useInView } from "./hooks/useInView";
export { useCountUp } from "./hooks/useCountUp";
export { useProgressAnimation } from "./hooks/useProgressAnimation";
export { useRipple } from "./hooks/useRipple";

// Components — Core
export { Motion } from "./components/Motion";
export { Fade, FadeOut } from "./components/Fade";
export { Slide, SlideUp, SlideDown, SlideLeft, SlideRight } from "./components/Slide";
export { Scale, ScaleOut } from "./components/Scale";
export { Reveal } from "./components/Reveal";
export { Stagger, StaggerContainer, StaggerItem } from "./components/Stagger";
export { Pressable } from "./components/Pressable";
export { CardMotion, CardEntrance } from "./components/CardMotion";
export { ScrollReveal, FadeOnScroll, SlideOnScroll, RevealOnScroll } from "./components/ScrollReveal";
export { CountUp } from "./components/CountUp";
export { Progress } from "./components/Progress";
export { Shimmer, SkeletonText, SkeletonAvatar, SkeletonCard } from "./components/Shimmer";
export { Feedback, SuccessFeedback, ErrorFeedback, WarningFeedback } from "./components/Feedback";
export { PageTransition } from "./components/PageTransition";
export { ModalTransition, BottomSheetTransition, ToastTransition, DrawerTransition } from "./components/ModalTransition";
export { Pulse, Floating, Shake, Bounce } from "./components/Pulse";
export { Ripple } from "./components/Ripple";

// Primitives
export { buttonStates, buttonClasses } from "./primitives/button";
export { cardEntrance, cardInteraction, cardExpansion } from "./primitives/card";
export { feedbackAnimations, toastAnimations } from "./primitives/feedback";
