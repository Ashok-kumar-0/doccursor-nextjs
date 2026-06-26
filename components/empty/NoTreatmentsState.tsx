"use client";

import EmptyState from "./EmptyState";

interface NoTreatmentsStateProps {
  className?: string;
}

export default function NoTreatmentsState({ className }: NoTreatmentsStateProps) {
  return (
    <EmptyState
      icon="⊚"
      title="No active treatments"
      description="Your treatment plans and care programs will appear here once prescribed by your healthcare provider."
      educational="Treatment plans may include medication management, physical therapy, dietary programs, and recovery monitoring."
      className={className}
    />
  );
}
