"use client";

import Link from "next/link";

interface BillingCardProps {
  id:number;
  description: string;
  category: string;
  date: string;
  amount: string;
  status: "paid" | "pending" | "overdue" | "partial";
  icon?: string;
}

const statusStyles: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  overdue: "bg-rose-100 text-rose-700",
  partial: "bg-blue-100 text-blue-700",
};

export default function BillingCard({ description, category, date, amount, status,id, icon = "💳" }: BillingCardProps) {
  return (
    <Link href={`/patient/billing/${id}`}>
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:shadow-md transition-all">
      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-surface-subtle text-lg">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-text-primary">{description}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-text-muted">{category}</span>
          <span className="text-border-strong">·</span>
          <span className="text-xs text-text-muted">{date}</span>
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-bold text-text-primary">{amount}</p>
        <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${statusStyles[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
    </div>
    </Link>
  );
}
