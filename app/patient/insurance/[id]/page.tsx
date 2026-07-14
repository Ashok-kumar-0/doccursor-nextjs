"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import SectionCard from "@/components/patient/SectionCard";

const claimData: Record<string, {
  claimId: string; policy: string; amount: string; status: string; date: string;
  description: string; items: { service: string; charged: string; covered: string; yourCost: string }[];
  documents: { name: string; type: string }[];
}> = {
  "CLM-2025-001": {
    claimId: "CLM-2025-001", policy: "Aetna Gold Plus PPO", amount: "$150.00", status: "Approved", date: "Jun 13, 2025",
    description: "Annual physical examination and preventive care services.",
    items: [
      { service: "Preventive Care Visit", charged: "$120.00", covered: "$100.00", yourCost: "$20.00" },
      { service: "Blood Pressure Screening", charged: "$30.00", covered: "$30.00", yourCost: "$0.00" },
    ],
    documents: [
      { name: "Claim_Form_CLM-2025-001.pdf", type: "PDF" },
      { name: "EOB_Statement_Jun2025.pdf", type: "PDF" },
    ],
  },
};
const defaultClaim = claimData["CLM-2025-001"];

const stages = [
  { label: "Submitted", date: "Jun 13", completed: true },
  { label: "Processing", date: "Jun 14", completed: true },
  { label: "Under Review", date: "Jun 15", completed: true },
  { label: "Approved", date: "Jun 16", completed: true },
];

export default function InsuranceClaimDetail() {
  const params = useParams();
  const id = params.id as string;
  const claim = claimData[id] || defaultClaim;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Link href="/patient/insurance" className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"><span>←</span><span>Back to Insurance</span></Link>

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl mb-6">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-card/5" />
        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Claim</span>
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-400/30">{claim.status}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">{claim.claimId}</h1>
              <p className="text-on-primary/70 text-sm mt-1">{claim.policy} · {claim.date}</p>
            </div>
            <span className="text-2xl sm:text-3xl font-bold">{claim.amount}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Claim Progress" subtitle="Status timeline">
            <div className="space-y-0">
              {stages.map((s, idx) => (
                <div key={s.label} className="relative flex items-start gap-4 pb-4 last:pb-0">
                  {idx < stages.length - 1 && <div className="absolute left-[15px] top-7 bottom-0 w-0.5 bg-emerald-200" />}
                  <div className="relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7L6 10L11 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                  <div className="flex-1 min-w-0 pt-0.5">
                    <p className="text-sm font-semibold text-emerald-700">{s.label}</p>
                    <p className="text-xs text-text-muted">{s.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Coverage Analysis" subtitle="Service breakdown">
            <div className="space-y-2">
              {claim.items.map((item) => (
                <div key={item.service} className="rounded-xl border border-border p-4">
                  <p className="text-sm font-semibold text-text-primary mb-2">{item.service}</p>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div><span className="text-[10px] text-text-muted block">Charged</span><span className="font-medium">{item.charged}</span></div>
                    <div><span className="text-[10px] text-text-muted block">Covered</span><span className="font-medium text-emerald-600">{item.covered}</span></div>
                    <div><span className="text-[10px] text-text-muted block">Your Cost</span><span className="font-medium text-text-primary">{item.yourCost}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Summary" subtitle="Claim details">
            <div className="space-y-3">
              <div><p className="text-[10px] font-medium uppercase text-text-muted">Claim ID</p><p className="text-sm font-medium">{claim.claimId}</p></div>
              <div><p className="text-[10px] font-medium uppercase text-text-muted">Policy</p><p className="text-sm font-medium">{claim.policy}</p></div>
              <div><p className="text-[10px] font-medium uppercase text-text-muted">Date Filed</p><p className="text-sm font-medium">{claim.date}</p></div>
              <div><p className="text-[10px] font-medium uppercase text-text-muted">Description</p><p className="text-sm text-text-secondary">{claim.description}</p></div>
            </div>
          </SectionCard>

          <SectionCard title="Supporting Documents" subtitle={`${claim.documents.length} files`}>
            <div className="space-y-2">
              {claim.documents.map((d) => (
                <div key={d.name} className="flex items-center gap-3 rounded-xl border border-border p-3 hover:shadow-md transition-all cursor-pointer">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-sm font-semibold text-rose-600">{d.type}</span>
                  <div className="flex-1 min-w-0"><p className="text-xs font-medium text-text-primary truncate">{d.name}</p></div>
                  <button className="text-xs font-medium text-primary hover:underline">↓</button>
                </div>
              ))}
            </div>
          </SectionCard>

          <button className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-on-primary hover:bg-primary-hover transition-colors shadow-md">Download All</button>
        </div>
      </div>
    </div>
  );
}
