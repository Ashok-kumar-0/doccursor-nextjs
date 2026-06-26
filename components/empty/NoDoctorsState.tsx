"use client";

import EmptyState from "./EmptyState";

interface NoDoctorsStateProps {
  className?: string;
}

export default function NoDoctorsState({ className }: NoDoctorsStateProps) {
  return (
    <EmptyState
      icon="👨‍⚕️"
      title="No care providers yet"
      description="Connect with a healthcare professional to begin your care journey. Your doctors and specialists will appear here."
      educational="Building a trusted relationship with a primary care provider is the foundation of good healthcare."
      actions={[
        { label: "Find Doctors", href: "/patient/doctors" },
        { label: "Browse Specialists", variant: "secondary", href: "/patient/doctors" },
      ]}
      className={className}
    />
  );
}
