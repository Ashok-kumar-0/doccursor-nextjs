"use client";

import EmptyState from "./EmptyState";

interface NoMessagesStateProps {
  onSend?: () => void;
  className?: string;
}

export default function NoMessagesState({ onSend, className }: NoMessagesStateProps) {
  return (
    <EmptyState
      icon="💬"
      title="No conversations yet"
      description="Your messages with healthcare providers will appear here. Send a message to your care team to get started."
      educational="You can ask questions, share updates, or request prescription refills through secure messaging."
      actions={
        onSend
          ? [{ label: "Send Message", onClick: onSend }, { label: "View Doctors", variant: "secondary" as const, onClick: () => { window.location.href = "/patient/doctors"; } }]
          : undefined
      }
      className={className}
    />
  );
}
