"use client";

import EmptyState from "./EmptyState";

interface NoPrescriptionsStateProps {
  className?: string;
}

export default function NoPrescriptionsState({ className }: NoPrescriptionsStateProps) {
  return (
    <EmptyState
      icon="💊"
      title="No prescriptions available"
      description="Prescriptions issued by your healthcare providers will appear here. Current and past medication orders are all stored in one place."
      educational="Prescriptions include medication name, dosage, frequency, duration, and prescribing doctor information."
      className={className}
    />
  );
}
