"use client";

import EmptyState from "./EmptyState";

interface NoFamilyStateProps {
  className?: string;
}

export default function NoFamilyState({ className }: NoFamilyStateProps) {
  return (
    <EmptyState
      icon="👨‍👩‍👧‍👧"
      title="Manage healthcare for your family"
      description="Add family members to track appointments, medical records, prescriptions, and treatments together in one place."
      educational="Family healthcare management helps you coordinate care for children, parents, and other dependents."
      actions={[
        { label: "Add Family Member", href: "/patient/family" },
      ]}
      className={className}
    />
  );
}
