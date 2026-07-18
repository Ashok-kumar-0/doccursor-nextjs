"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import BillingCard from "@/components/patient/BillingCard";
import BillingSkeleton from "@/components/loading/BillingSkeleton";
import { CreditCard } from "lucide-react";
import { fetchInvoices } from "../api";
import { usePatientId } from "../usePatientId";

type RawInvoice = {
  id: number;
  invoice_no: string;
  total_amount: string | number;
  status: "paid" | "pending" | "overdue" | "refunded" | "cancelled";
  issued_date: string;
  due_date: string | null;
  paid_at: string | null;
};

const currency = (value: string | number) =>
  `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const formatDate = (value?: string | null) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

export default function BillingDashboard() {
  const patientId = usePatientId();
  const [rawInvoices, setRawInvoices] = useState<RawInvoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    let isCancelled = false;
    setIsLoading(true);
    fetchInvoices(patientId)
      .then((rows) => {
        if (!isCancelled) setRawInvoices(rows as RawInvoice[]);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });
    return () => {
      isCancelled = true;
    };
  }, [patientId]);

  const transactions = useMemo(
    () =>
      rawInvoices
        .filter((i) => i.status !== "pending")
        .map((i) => ({
          description: `Invoice ${i.invoice_no}`,
          category: "",
          id: i.id,
          date: formatDate(i.issued_date),
          amount: currency(i.total_amount),
          status: i.status as any,
          icon: "🧾",
        })),
    [rawInvoices],
  );

  const upcoming = useMemo(
    () =>
      rawInvoices
        .filter((i) => i.status === "pending")
        .map((i) => ({
          description: `Invoice ${i.invoice_no}`,
          category: "",
          date: formatDate(i.due_date ?? i.issued_date),
          amount: currency(i.total_amount),
          status: "pending" as const,
        })),
    [rawInvoices],
  );

  // No item-level category breakdown endpoint exists yet -- grouping by real
  // invoice status instead of a fabricated spend-by-category split.
  const statusGroups = useMemo(() => {
    const meta: Record<string, { label: string; icon: string }> = {
      paid: { label: "Paid", icon: "✓" },
      pending: { label: "Pending", icon: "⏳" },
      overdue: { label: "Overdue", icon: "⚠️" },
      refunded: { label: "Refunded", icon: "↩️" },
      cancelled: { label: "Cancelled", icon: "✕" },
    };
    return Object.entries(meta)
      .map(([status, m]) => {
        const matches = rawInvoices.filter((i) => i.status === status);
        return {
          label: m.label,
          icon: m.icon,
          count: matches.length,
          total: currency(matches.reduce((sum, i) => sum + Number(i.total_amount), 0)),
        };
      })
      .filter((g) => g.count > 0);
  }, [rawInvoices]);

  const outstanding = rawInvoices.filter((i) => i.status === "pending" || i.status === "overdue").reduce((sum, i) => sum + Number(i.total_amount), 0);
  const totalPaid = rawInvoices.filter((i) => i.status === "paid").reduce((sum, i) => sum + Number(i.total_amount), 0);
  const pendingCount = rawInvoices.filter((i) => i.status === "pending").length;

  if (isLoading) return <BillingSkeleton />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Billing" description="Manage your healthcare finances" icon={<CreditCard />} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <SummaryMetricCard label="Outstanding Balance" value={currency(outstanding)} icon="💳" color="text-rose-600" />
        <SummaryMetricCard label="Total Paid" value={currency(totalPaid)} icon="✓" color="text-emerald-600" />
        <SummaryMetricCard label="Insurance Covered" value="—" icon="🛡️" color="text-blue-600" />
        <SummaryMetricCard label="Pending Invoices" value={pendingCount} icon="⏳" color="text-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Recent Transactions" subtitle="Your payment history">
            <div className="space-y-2">
              {transactions.map((t) => (
                <BillingCard key={t.description} {...(t as any)} />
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

          <SectionCard title="By Payment Status" subtitle="Invoice breakdown">
            <div className="space-y-2">
              {statusGroups.map((c) => (
                <div key={c.label} className="flex items-center justify-between rounded-lg bg-card-muted p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{c.icon}</span>
                    <div>
                      <p className="text-xs font-semibold text-text-primary">{c.label}</p>
                      <p className="text-[10px] text-text-muted">{c.count} invoices</p>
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
