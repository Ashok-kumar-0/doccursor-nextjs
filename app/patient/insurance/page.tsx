"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import InsuranceCard from "@/components/patient/InsuranceCard";
import ClaimStatusCard from "@/components/patient/ClaimStatusCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import InsuranceSkeleton from "@/components/loading/InsuranceSkeleton";
import { ShieldCheck } from "lucide-react";
import { fetchInsurance } from "../api";
import { usePatientId } from "../usePatientId";

type RawPolicy = {
  id: number;
  provider_name: string;
  policy_number: string;
  group_number: string | null;
  coverage_type: string | null;
  plan_type: "primary" | "secondary";
  valid_to: string | null;
  status: "active" | "expired" | "inactive";
};

// No claims / coverage-percentage / deductible-usage endpoint exists yet --
// those three sections stay illustrative until a claims controller is added.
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

const formatDate = (value?: string | null) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

export default function InsuranceCenter() {
  const patientId = usePatientId();
  const [rawPolicies, setRawPolicies] = useState<RawPolicy[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    let isCancelled = false;
    setIsLoading(true);
    fetchInsurance(patientId)
      .then((rows) => {
        if (!isCancelled) setRawPolicies(rows as RawPolicy[]);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });
    return () => {
      isCancelled = true;
    };
  }, [patientId]);

  const policies = rawPolicies.map((p) => ({
    id: p.id,
    provider: p.provider_name,
    policyType: p.coverage_type ?? (p.plan_type === "primary" ? "Primary Plan" : "Secondary Plan"),
    coverage: `Policy #${p.policy_number}`,
    expiry: formatDate(p.valid_to),
    status: (p.status === "active" ? "active" : "expiring") as "active" | "expiring",
  }));

  if (isLoading) return <InsuranceSkeleton />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Insurance Center" description="Manage your policies, claims, and coverage" icon={<ShieldCheck />} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Active Policies", value: policies.filter((p) => p.status === "active").length, icon: "🛡️" },
          { label: "Claims Submitted", value: claims.length, icon: "📄" },
          { label: "Approved", value: claims.filter((c) => c.status === "approved").length, icon: "✓", color: "text-emerald-600" },
          { label: "Pending Review", value: claims.filter((c) => c.status !== "approved").length, icon: "⏳", color: "text-amber-600" },
        ].map((m) => (
          <SummaryMetricCard key={m.label} label={m.label} value={m.value} icon={m.icon} color={m.color} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Insurance Policies" subtitle="Your active plans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {policies.map((p) => <InsuranceCard key={p.id} {...p} />)}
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
                <div key={c.label} className="flex items-center justify-between rounded-lg bg-card-muted p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{c.icon}</span>
                    <span className="text-xs font-medium text-text-primary">{c.label}</span>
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
                  <span className="text-text-muted">Yearly Deductible</span>
                  <span className="font-semibold text-text-primary">$1,200 of $2,500 used</span>
                </div>
                <div className="h-2 rounded-full bg-border overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{ width: "48%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-text-muted">Out-of-Pocket Max</span>
                  <span className="font-semibold text-text-primary">$1,800 of $5,000 used</span>
                </div>
                <div className="h-2 rounded-full bg-border overflow-hidden">
                  <div className="h-full rounded-full bg-accent" style={{ width: "36%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-text-muted">Policy Utilization</span>
                  <span className="font-semibold text-text-primary">24% of annual limit</span>
                </div>
                <div className="h-2 rounded-full bg-border overflow-hidden">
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
