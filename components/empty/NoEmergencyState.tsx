"use client";

import EmptyState from "./EmptyState";

interface NoEmergencyStateProps {
  className?: string;
}

export default function NoEmergencyState({ className }: NoEmergencyStateProps) {
  return (
    <EmptyState
      icon="🆘"
      title="Emergency information not set up"
      description="Add your emergency contacts, medical alerts, and critical health information to ensure you're prepared."
      educational="Having your emergency details ready can save critical time during a medical emergency."
      actions={[
        { label: "Set Up Emergency Info", href: "/patient/emergency" },
      ]}
      className={className}
    />
  );
}
