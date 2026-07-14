/**
 * Visual Configuration — Centralized premium visual system
 * No business logic. Only visual tokens and presets.
 */

export const visualTokens = {
  mesh: {
    primary: "radial-gradient(at 20% 20%, rgba(11, 59, 92, 0.14), transparent 42%), radial-gradient(at 80% 30%, rgba(42, 122, 170, 0.18), transparent 36%), radial-gradient(at 50% 80%, rgba(16, 185, 129, 0.10), transparent 40%)",
    hero: "radial-gradient(at 15% 15%, rgba(42, 122, 170, 0.20), transparent 38%), radial-gradient(at 85% 20%, rgba(11, 59, 92, 0.12), transparent 32%), radial-gradient(at 50% 85%, rgba(16, 185, 129, 0.08), transparent 28%)",
    soft: "radial-gradient(at 30% 20%, rgba(11, 59, 92, 0.08), transparent 30%), radial-gradient(at 70% 80%, rgba(42, 122, 170, 0.10), transparent 30%)",
    emergency: "radial-gradient(at 20% 20%, rgba(239, 68, 68, 0.10), transparent 42%), radial-gradient(at 80% 80%, rgba(245, 158, 11, 0.08), transparent 36%)",
  },
  blob: {
    primary: "rgba(11, 59, 92, 0.08)",
    accent: "rgba(42, 122, 170, 0.10)",
    success: "rgba(16, 185, 129, 0.08)",
    warning: "rgba(245, 158, 11, 0.08)",
  },
  glass: {
    light: "rgba(255,255,255,0.78)",
    border: "rgba(255,255,255,0.42)",
    overlay: "rgba(11, 59, 92, 0.06)",
  },
  animation: {
    floatSlow: "visual-float-slow 8s ease-in-out infinite",
    float: "visual-float 4.5s ease-in-out infinite",
    floatReverse: "visual-float-reverse 6s ease-in-out infinite",
    pulseSoft: "visual-pulse-soft 3s ease-in-out infinite",
    shine: "visual-shine 2.8s ease-in-out infinite",
    gradientShift: "visual-gradient-shift 12s ease-in-out infinite",
    heartBeat: "visual-heart-beat 1.6s ease-in-out infinite",
    glow: "visual-glow 2.8s ease-in-out infinite",
  },
  radius: {
    premium: "var(--radius-2xl)",
    hero: "2rem",
    orb: "9999px",
  },
} as const;

export const illustrationRegistry = {
  membership: {
    id: "membership",
    title: "Premium Membership",
    description: "Your healthcare benefits, elevated",
    asset: "/images/membership-mesh.jpg",
    fallback: "membership",
    accent: "primary",
  },
  healthHero: {
    id: "health-hero",
    title: "Health Progress",
    description: "Your wellness journey visualized",
    asset: "/images/health-hero-abstract.png",
    fallback: "health",
    accent: "accent",
  },
  wellness: {
    id: "wellness",
    title: "Wellness",
    description: "Mind and body in harmony",
    asset: "/images/wellness-orb.png",
    fallback: "wellness",
    accent: "success",
  },
  emergency: {
    id: "emergency",
    title: "Emergency Shield",
    description: "Protected, always",
    asset: null,
    fallback: "shield",
    accent: "danger",
  },
  doctor: {
    id: "doctor",
    title: "Doctor Consultation",
    description: "Trusted care, anytime",
    asset: null,
    fallback: "doctor",
    accent: "primary",
  },
  empty: {
    id: "empty",
    title: "No Data",
    description: "Start your journey",
    asset: null,
    fallback: "empty",
    accent: "muted",
  },
} as const;

export type IllustrationId = keyof typeof illustrationRegistry;
