"use client";

import EmptyState from "./EmptyState";

interface NoRecordsStateProps {
  className?: string;
}

export default function NoRecordsState({ className }: NoRecordsStateProps) {
  return (
    <EmptyState
      icon="📁"
      title="Your health record vault is empty"
      description="Medical records, consultation notes, prescriptions, and health documents will appear here once your care team shares them."
      educational="Your medical records include consultation summaries, lab results, imaging reports, and discharge notes."
      actions={[
        { label: "Upload Medical Record", href: "/patient/records" },
      ]}
      className={className}
    />
  );
}
