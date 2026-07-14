"use client";

import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import BillingCard from "@/components/patient/BillingCard";
import { CreditCard } from "lucide-react";

const transactions = [
  { description: "Annual Physical Exam", category: "Consultation", date: "Jun 13, 2025", amount: "$150.00", status: "paid" as const, icon: "📅" },
  { description: "Complete Blood Count Lab", category: "Diagnostics", date: "Jun 2, 2025", amount: "$85.00", status: "paid" as const, icon: "🔬" },
  { description: "Lipid Panel Test", category: "Diagnostics", date: "May 28, 2025", amount: "$120.00", status: "paid" as const, icon: "🔬" },
  { description: "Metformin Prescription", category: "Medication", date: "May 8, 2025", amount: "$15.00", status: "paid" as const, icon: "💊" },
  { description: "Cardiology Consultation", category: "Consultation", date: "May 20, 2025", amount: "$200.00", status: "partial" as const, icon: "❤️" },
  { description: "Physical Therapy Session", category: "Treatment", date: "May 12, 2025", amount: "$75.00", status: "pending" as const, icon: "🦵" },
  { description: "Chest X-Ray", category: "Diagnostics", date: "May 15, 2025", amount: "$180.00", status: "paid" as const, icon: "🩻" },
  { description: "PT Session Balance", category: "Treatment", date: "Apr 28, 2025", amount: "$225.00", status: "overdue" as const, icon: "⚠️" },
];

const upcoming = [
  { description: "Follow-up: Diabetes Care", category: "Consultation", date: "Jun 24, 2025", amount: "$150.00", status: "pending" as const, icon: "📅" },
  { description: "Nutrition Consultation", category: "Consultation", date: "Jul 15, 2025", amount: "$120.00", status: "pending" as const, icon: "🥗" },
];

const categories = [
  { label: "Consultations", count: 12, total: "$1,800", icon: "📅" },
  { label: "Diagnostics", count: 8, total: "$960", icon: "🔬" },
  { label: "Treatments", count: 6, total: "$1,200", icon: "⊚" },
  { label: "Medications", count: 4, total: "$180", icon: "💊" },
  { label: "Procedures", count: 2, total: "$2,400", icon: "🏥" },
];

export default function BillingDashboard() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Billing" description="Manage your healthcare finances" icon={<CreditCard />} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <SummaryMetricCard label="Outstanding Balance" value="$450.00" icon="💳" color="text-rose-600" />
        <SummaryMetricCard label="Total Paid" value="$825.00" icon="✓" color="text-emerald-600" />
        <SummaryMetricCard label="Insurance Covered" value="$3,200.00" icon="🛡️" color="text-blue-600" />
        <SummaryMetricCard label="Pending Claims" value="2" icon="⏳" color="text-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Recent Transactions" subtitle="Your payment history">
            <div className="space-y-2">
              {transactions.map((t) => (
                <BillingCard key={t.description} {...t} />
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Upcoming Payments" subtitle="Due soon">
            <div className="space-y-2">
              {upcoming.map((u) => (
                <div key={u.description} className="rounded-xl border border-amber-200 bg-amber-50/30 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{u.description}</p>
                      <p className="text-xs text-text-muted">{u.date}</p>
                    </div>
                    <span className="text-sm font-bold text-text-primary">{u.amount}</span>
                  </div>
                  <button className="w-full rounded-lg bg-primary py-2 text-xs font-medium text-on-primary hover:bg-primary-hover transition-colors">Pay Now</button>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Billing Categories" subtitle="Spending breakdown">
            <div className="space-y-2">
              {categories.map((c) => (
                <div key={c.label} className="flex items-center justify-between rounded-lg bg-card-muted p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{c.icon}</span>
                    <div>
                      <p className="text-xs font-semibold text-text-primary">{c.label}</p>
                      <p className="text-[10px] text-text-muted">{c.count} transactions</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-text-primary">{c.total}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <Link href="/patient/insurance" className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-surface-active to-surface-hover border border-border-soft-blue p-4 hover:shadow-md transition-all">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-on-primary text-lg">🛡️</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-text-primary">View Insurance Details</p>
              <p className="text-xs text-text-muted">Check coverage and claims</p>
            </div>
            <span className="text-primary">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
