"use client";

import EmptyState from "./EmptyState";

interface NoDataStateProps {
  title?: string;
  description?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function NoDataState({
  title = "No data available",
  description = "Information will appear here once it becomes available.",
  className,
  size,
}: NoDataStateProps) {
  return (
    <EmptyState
      icon="📋"
      title={title}
      description={description}
      className={className}
      size={size}
    />
  );
}
