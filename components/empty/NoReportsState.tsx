"use client";

import EmptyState from "./EmptyState";

interface NoReportsStateProps {
  onUpload?: () => void;
  className?: string;
  variant?: "reports" | "results";
}

export default function NoReportsState({ onUpload, className, variant = "reports" }: NoReportsStateProps) {
  const config: Record<string, { icon: string; title: string; description: string; educational?: string }> = {
    reports: {
      icon: "🔬",
      title: "No reports available",
      description: "Your lab results and diagnostic reports will appear here once they are processed and reviewed by your physician.",
      educational: "Common diagnostic reports include blood work, imaging scans, pathology, and cardiac tests.",
    },
    results: {
      icon: "📊",
      title: "No results found",
      description: "Try adjusting your search terms or filters to find what you're looking for.",
    },
  };

  const c = config[variant];

  return (
    <EmptyState
      icon={c.icon}
      title={c.title}
      description={c.description}
      educational={variant === "reports" ? c.educational : undefined}
      actions={
        onUpload
          ? [{ label: "Upload Report", onClick: onUpload }]
          : undefined
      }
      className={className}
    />
  );
}
