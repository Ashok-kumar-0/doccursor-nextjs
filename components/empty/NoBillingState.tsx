"use client";

import EmptyState from "./EmptyState";

interface NoBillingStateProps {
  className?: string;
}

export default function NoBillingState({ className }: NoBillingStateProps) {
  return (
    <EmptyState
      icon="💳"
      title="No outstanding bills"
      description="You're all caught up! Future healthcare invoices and payment records will appear here."
      educational="Billing summaries include consultation fees, diagnostic costs, insurance adjustments, and payment history."
      className={className}
    />
  );
}
