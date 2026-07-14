"use client";

import * as React from "react";
import { illustrationRegistry, type IllustrationId } from "./config";

interface IllustrationProps {
  id: IllustrationId;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  animated?: boolean;
}

const sizeMap = {
  sm: "h-12 w-12",
  md: "h-20 w-20",
  lg: "h-28 w-28",
  xl: "h-36 w-36",
};

// Premium SVG illustrations — lightweight, no external assets
function MembershipIllustration({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className="text-primary">
      <rect x="4" y="10" width="40" height="28" rx="10" fill="currentColor" opacity="0.08" />
      <rect x="4" y="10" width="40" height="28" rx="10" stroke="currentColor" strokeWidth="1.2" opacity="0.2" />
      <circle cx="16" cy="24" r="6" fill="currentColor" opacity="0.15" />
      <path d="M12 36 Q24 40 36 36" stroke="currentColor" strokeWidth="1" opacity="0.2" strokeLinecap="round" />
      <circle cx="34" cy="18" r="3" fill="currentColor" opacity="0.2" />
    </svg>
  );
}

function HealthIllustration({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className="text-accent">
      <circle cx="24" cy="24" r="18" fill="currentColor" opacity="0.08" />
      <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.2" opacity="0.2" />
      <path d="M16 24 Q20 16 24 24 T32 24" stroke="currentColor" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" fill="none" />
      <circle cx="24" cy="24" r="3" fill="currentColor" opacity="0.9" />
    </svg>
  );
}

function WellnessIllustration({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className="text-emerald-500">
      <circle cx="24" cy="22" r="14" fill="currentColor" opacity="0.08" />
      <path d="M24 10 C26 14 30 16 24 28 C18 16 22 14 24 10Z" fill="currentColor" opacity="0.18" />
      <circle cx="24" cy="34" r="2" fill="currentColor" opacity="0.3" />
      <circle cx="18" cy="18" r="2" fill="currentColor" opacity="0.2" />
      <circle cx="32" cy="20" r="1.5" fill="currentColor" opacity="0.2" />
    </svg>
  );
}

function ShieldIllustration({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className="text-primary">
      <path d="M24 6 L38 14 V26 C38 34 32 40 24 44 C16 40 10 34 10 26 V14 L24 6Z" fill="currentColor" opacity="0.08" />
      <path d="M24 6 L38 14 V26 C38 34 32 40 24 44 C16 40 10 34 10 26 V14 L24 6Z" stroke="currentColor" strokeWidth="1.4" opacity="0.25" />
      <path d="M18 24 L22 28 L30 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
    </svg>
  );
}

function DoctorIllustration({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className="text-primary">
      <circle cx="24" cy="16" r="8" fill="currentColor" opacity="0.10" />
      <circle cx="24" cy="16" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.2" />
      <path d="M14 38 Q24 32 34 38" stroke="currentColor" strokeWidth="1.4" opacity="0.25" strokeLinecap="round" />
      <circle cx="24" cy="16" r="3" fill="currentColor" opacity="0.2" />
      <rect x="20" y="28" width="8" height="8" rx="2" fill="currentColor" opacity="0.12" />
    </svg>
  );
}

function EmptyIllustration({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className="text-muted">
      <rect x="10" y="14" width="28" height="20" rx="6" fill="currentColor" opacity={0.06} stroke="currentColor" strokeWidth="1" strokeOpacity={0.15} />
      <circle cx="24" cy="24" r="4" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" strokeDasharray="2 2" />
      <path d="M18 32 L30 18" stroke="currentColor" strokeWidth="1" opacity="0.15" strokeLinecap="round" />
    </svg>
  );
}

const illustrationMap = {
  membership: MembershipIllustration,
  health: HealthIllustration,
  wellness: WellnessIllustration,
  shield: ShieldIllustration,
  doctor: DoctorIllustration,
  empty: EmptyIllustration,
};

export function PremiumIllustration({ id, size = "md", className = "", animated = false }: IllustrationProps) {
  const config = illustrationRegistry[id];
  const Component = illustrationMap[config.fallback as keyof typeof illustrationMap] || EmptyIllustration;
  const pixelSize = size === "sm" ? 48 : size === "md" ? 80 : size === "lg" ? 112 : 144;

  return (
    <div className={`inline-flex items-center justify-center ${sizeMap[size]} ${animated ? "animate-[visual-float-slow_6s_ease-in-out_infinite]" : ""} ${className}`}>
      <Component size={pixelSize} />
    </div>
  );
}

// Legacy registry accessor
export function getIllustration(id: IllustrationId) {
  return illustrationRegistry[id];
}
