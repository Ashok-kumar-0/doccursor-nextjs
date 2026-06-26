"use client";

import EmptyState from "./EmptyState";

interface NoInsuranceStateProps {
  className?: string;
  variant?: "policy" | "claim";
}

export default function NoInsuranceState({ className, variant = "policy" }: NoInsuranceStateProps) {
  const config: Record<string, { icon: string; title: string; description: string; educational?: string }> = {
    policy: {
      icon: "🛡️",
      title: "No insurance policy added",
      description: "Add your insurance information to simplify claims processing, track coverage, and understand your benefits.",
      educational: "Insurance details help us estimate your coverage, out-of-pocket costs, and claim status automatically.",
    },
    claim: {
      icon: "📄",
      title: "No claims yet",
      description: "Insurance claims for your healthcare services will appear here once processed.",
    },
  };

  const c = config[variant];

  return (
    <EmptyState
      icon={c.icon}
      title={c.title}
      description={c.description}
      educational={c.educational}
      actions={variant === "policy" ? [{ label: "Add Insurance", href: "/patient/settings" }] : undefined}
      className={className}
    />
  );
}
