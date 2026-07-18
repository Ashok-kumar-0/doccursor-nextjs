"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { fetchPatientDetail } from "../../api";
import Link from "next/link";
import SectionCard from "@/components/patient/SectionCard";

const invoiceData: Record<string, {
  id: string; date: string; status: string; amount: string;
  items: { description: string; amount: string }[];
  insuranceCovered: string; patientResponsibility: string; claimStatus: string;
  payments: { date: string; method: string; amount: string; status: string }[];
}> = {
  "inv-001": {
    id: "INV-2025-001", date: "June 13, 2025", status: "Paid", amount: "$150.00",
    items: [
      { description: "Annual Physical Examination", amount: "$120.00" },
      { description: "Blood Pressure Monitoring", amount: "$30.00" },
    ],
    insuranceCovered: "$100.00", patientResponsibility: "$50.00", claimStatus: "Approved",
    payments: [
      { date: "Jun 13, 2025", method: "Visa ·· 4242", amount: "$50.00", status: "Completed" },
    ],
  },
};

export default function InvoiceDetail() {
  const params = useParams();
  const id = params.id as string;
  const [inv, setInv] = useState(invoiceData["inv-001"]);

  useEffect(() => {
    let active = true;
    fetchPatientDetail<typeof invoiceData["inv-001"]>("billing", id)
      .then((data) => {
        if (active && data) setInv((current) => ({ ...current, ...data }));
      })
      .catch((error) => console.error("Failed to load billing detail", error));
    return () => { active = false; };
  }, [id]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Link href="/patient/billing" className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"><span>←</span><span>Back to Billing</span></Link>

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl mb-6">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-card/5" />
        <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-card/5" />
        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Invoice</span>
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-400/30">{inv.status}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">{inv.id}</h1>
              <p className="text-on-primary/70 text-sm mt-1">{inv.date}</p>
            </div>
            <span className="text-2xl sm:text-3xl font-bold">{inv.amount}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Billing Breakdown" subtitle="Items and charges">
            <div className="space-y-2">
              {inv.items.map((item) => (
                <div key={item.description} className="flex items-center justify-between rounded-xl border border-border p-4">
                  <p className="text-sm font-medium text-text-primary">{item.description}</p>
                  <span className="text-sm font-bold text-text-primary">{item.amount}</span>
                </div>
              ))}
              <div className="flex items-center justify-between rounded-xl bg-card-muted p-4 border border-border">
                <p className="text-sm font-semibold text-text-primary">Total</p>
                <span className="text-lg font-bold text-text-primary">{inv.amount}</span>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Payment History" subtitle="Transaction records">
            <div className="space-y-2">
              {inv.payments.map((p) => (
                <div key={p.date + p.method} className="flex items-center justify-between rounded-xl border border-border p-4">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{p.method}</p>
                    <p className="text-xs text-text-muted">{p.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-text-primary">{p.amount}</p>
                    <span className="text-[10px] font-medium text-emerald-600">{p.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Insurance Coverage" subtitle="Cost breakdown">
            <div className="space-y-3">
              <div className="rounded-xl bg-surface-active border border-border-soft-blue p-4">
                <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Covered by Insurance</p>
                <p className="text-xl font-bold text-emerald-600">{inv.insuranceCovered}</p>
              </div>
              <div className="rounded-xl bg-card-muted border border-border p-4">
                <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Your Responsibility</p>
                <p className="text-xl font-bold text-text-primary">{inv.patientResponsibility}</p>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-card-muted p-3">
                <span className="text-xs text-text-muted">Claim Status</span>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-medium text-emerald-700">{inv.claimStatus}</span>
              </div>
            </div>
          </SectionCard>

          <div className="space-y-2">
            <button className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-on-primary hover:bg-primary-hover transition-colors shadow-md">Download Invoice</button>
            <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">Print</button>
            <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">Submit to Insurance</button>
          </div>
        </div>
      </div>
    </div>
  );
}
