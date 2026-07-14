export const colors = {
  primary: "var(--color-primary)",
  primaryHover: "var(--color-primary-hover)",
  primaryPressed: "var(--color-primary-pressed)",
  secondary: "var(--color-secondary)",
  accent: "var(--color-accent)",
  background: "var(--color-background)",
  surface: "var(--color-surface)",
  card: "var(--color-card)",
  border: "var(--color-border)",
  borderStrong: "var(--color-border-strong)",
  textPrimary: "var(--color-text-primary)",
  textSecondary: "var(--color-text-secondary)",
  textMuted: "var(--color-text-muted)",
  success: "var(--color-success)",
  warning: "var(--color-warning)",
  danger: "var(--color-danger)",
  info: "var(--color-info)",
  disabled: "var(--color-disabled)",
  overlay: "var(--color-overlay)",
} as const;

export const spacing = {
  pageX: "var(--space-page-x)",
  pageY: "var(--space-page-y)",
  section: "var(--space-section)",
  card: "var(--space-card)",
  touch: "var(--size-touch-target)",
} as const;

export const radius = {
  sm: "var(--radius-sm)",
  md: "var(--radius-md)",
  lg: "var(--radius-lg)",
  xl: "var(--radius-xl)",
  xxl: "var(--radius-2xl)",
  pill: "var(--radius-pill)",
  circle: "var(--radius-circle)",
} as const;

export const shadows = {
  level1: "var(--shadow-level-1)",
  level2: "var(--shadow-level-2)",
  level3: "var(--shadow-level-3)",
  floating: "var(--shadow-floating)",
  modal: "var(--shadow-modal)",
  hover: "var(--shadow-hover)",
} as const;

export const motion = {
  durationFast: "var(--motion-duration-fast)",
  durationNormal: "var(--motion-duration-normal)",
  durationSlow: "var(--motion-duration-slow)",
  easeStandard: "var(--motion-ease-standard)",
  easeSpring: "var(--motion-ease-spring)",
  easeOut: "var(--motion-ease-out)",
} as const;

export const typography = {
  display: "ds-display",
  hero: "ds-hero",
  heading: "ds-heading",
  subheading: "ds-subheading",
  section: "ds-section-title",
  body: "ds-body",
  caption: "ds-caption",
  label: "ds-label",
  button: "ds-button",
  badge: "ds-badge",
} as const;
