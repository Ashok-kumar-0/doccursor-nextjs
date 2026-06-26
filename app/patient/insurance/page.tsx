"use client";

import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import InsuranceCard from "@/components/patient/InsuranceCard";
import ClaimStatusCard from "@/components/patient/ClaimStatusCard";

const policies = [
  { provider: "Aetna Health", policyType: "Gold Plus PPO", coverage: "$500,000", expiry: "Dec 31, 2025", status: "active" as const },
  { provider: "DentalCare", policyType: "Dental Premium", coverage: "$50,000", expiry: "Dec 31, 2025", status: "active" as const },
  { provider: "VisionGuard", policyType: "Vision Basic", coverage: "$10,000", expiry: "Mar 15, 2025", status: "expiring" as const },
];

const claims = [
  { claimId: "CLM-2025-001", policy: "Gold Plus PPO", amount: "$150.00", status: "approved" as const, date: "Jun 13, 2025" },
  { claimId: "CLM-2025-002", policy: "Gold Plus PPO", amount: "$85.00", status: "approved" as const, date: "Jun 2, 2025" },
  { claimId: "CLM-2025-003", policy: "Gold Plus PPO", amount: "$200.00", status: "processing" as const, date: "May 28, 2025" },
  { claimId: "CLM-2025-004", policy: "Dental Premium", amount: "$75.00", status: "submitted" as const, date: "May 20, 2025" },
];

const coverageItems = [
  { label: "Primary Care", covered: "100%", icon: "📋" },
  { label: "Specialist Visits", covered: "90%", icon: "👨‍⚕️" },
  { label: "Hospitalization", covered: "80%", icon: "🏥" },
  { label: "Prescription Drugs", covered: "85%", icon: "💊" },
  { label: "Lab & Diagnostics", covered: "100%", icon: "🔬" },
  { label: "Mental Health", covered: "90%", icon: "🧠" },
];

export default function InsuranceCenter() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Insurance Center" description="Manage your policies, claims, and coverage" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Active Policies", value: 2, icon: "🛡️" },
          { label: "Claims Submitted", value: 4, icon: "📄" },
          { label: "Approved", value: 2, icon: "✓", color: "text-emerald-600" },
          { label: "Pending Review", value: 2, icon: "⏳", color: "text-amber-600" },
        ].map((m) => (
          <div key={m.label} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <div className="flex items-center gap-3">
              <span className="text-lg">{m.icon}</span>
              <div>
                <p className={`text-2xl font-bold ${m.color || "text-[#1a2a3a]"}`}>{m.value}</p>
                <p className="text-[10px] text-[#6b7f94] uppercase tracking-wider">{m.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Insurance Policies" subtitle="Your active plans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {policies.map((p) => <InsuranceCard key={p.provider} {...p} />)}
            </div>
          </SectionCard>

          <SectionCard title="Claims Dashboard" subtitle="Recent claim activity">
            <div className="space-y-2">
              {claims.map((c) => (
                <Link key={c.claimId} href={`/patient/insurance/${c.claimId}`}>
                  <ClaimStatusCard {...c} />
                </Link>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Coverage Breakdown" subtitle="What's covered">
            <div className="space-y-2">
              {coverageItems.map((c) => (
                <div key={c.label} className="flex items-center justify-between rounded-lg bg-[#fafcff] p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{c.icon}</span>
                    <span className="text-xs font-medium text-[#1a2a3a]">{c.label}</span>
                  </div>
                  <span className="text-xs font-bold text-emerald-600">{c.covered}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Insurance Insights" subtitle="Usage summary">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#6b7f94]">Yearly Deductible</span>
                  <span className="font-semibold text-[#1a2a3a]">$1,200 of $2,500 used</span>
                </div>
                <div className="h-2 rounded-full bg-[#eef2f6] overflow-hidden">
                  <div className="h-full rounded-full bg-[#0b3b5c]" style={{ width: "48%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#6b7f94]">Out-of-Pocket Max</span>
                  <span className="font-semibold text-[#1a2a3a]">$1,800 of $5,000 used</span>
                </div>
                <div className="h-2 rounded-full bg-[#eef2f6] overflow-hidden">
                  <div className="h-full rounded-full bg-[#2a7aaa]" style={{ width: "36%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#6b7f94]">Policy Utilization</span>
                  <span className="font-semibold text-[#1a2a3a]">24% of annual limit</span>
                </div>
                <div className="h-2 rounded-full bg-[#eef2f6] overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: "24%" }} />
                </div>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
