"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import FamilyMemberCard from "@/components/patient/FamilyMemberCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import FamilySkeleton from "@/components/loading/FamilySkeleton";
import { Users } from "lucide-react";
import { fetchFamily } from "../api";
import { usePatientId } from "../usePatientId";

type RawFamilyMember = {
  id: number;
  name: string;
  relation: string;
  dob: string | null;
  gender: "male" | "female" | "other" | null;
  phone: string | null;
};

// No family-activity-feed or shared-record-permissions endpoint exists yet --
// those two sections stay illustrative until a controller backs them.
const familyActivity = [
  { name: "John Doe", action: "Blood work completed", date: "2 days ago", icon: "🩸" },
  { name: "Emma Doe", action: "Asthma follow-up scheduled", date: "4 days ago", icon: "📅" },
  { name: "Mary Doe", action: "Annual physical results reviewed", date: "1 week ago", icon: "📋" },
  { name: "Noah Doe", action: "Vaccination record updated", date: "2 weeks ago", icon: "💉" },
];

const sharedAccess = [
  { name: "John Doe", records: "Lab Reports, Prescriptions", permission: "Full Access" },
  { name: "Mary Doe", records: "Consultations, Reports", permission: "View Only" },
];

const ageFromDob = (dob: string | null) => {
  if (!dob) return undefined;
  const diff = Date.now() - new Date(dob).getTime();
  return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
};

export default function FamilyMembers() {
  const patientId = usePatientId();
  const [rawMembers, setRawMembers] = useState<RawFamilyMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    let isCancelled = false;
    setIsLoading(true);
    fetchFamily(patientId)
      .then((rows) => {
        if (!isCancelled) setRawMembers(rows as RawFamilyMember[]);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });
    return () => {
      isCancelled = true;
    };
  }, [patientId]);

  const familyMembers = rawMembers.map((m) => ({
    id: String(m.id),
    name: m.name,
    relationship: m.relation,
    age: ageFromDob(m.dob),
    bloodGroup: "",
    healthSummary: "",
  }));

  if (isLoading) return <FamilySkeleton />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Family" description="Manage healthcare for your loved ones" icon={<Users />} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Family Members", value: familyMembers.length, icon: "👨‍👩‍👧‍👧" },
          { label: "Active Dependents", value: familyMembers.length, icon: "✓", color: "text-emerald-600" },
          { label: "Upcoming Appointments", value: 0, icon: "📅", color: "text-blue-600" },
          { label: "Shared Records", value: sharedAccess.length, icon: "📁" },
        ].map((m) => (
          <SummaryMetricCard key={m.label} label={m.label} value={m.value} icon={m.icon} color={m.color} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Family Members" subtitle="Healthcare profiles">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {familyMembers.map((m) => <FamilyMemberCard key={m.id} {...m} />)}
            </div>
          </SectionCard>

          {/* <SectionCard title="Family Activity" subtitle="Recent healthcare activity">
            <div className="space-y-2">
              {familyActivity.map((a, idx) => (
                <div key={idx} className="flex items-center gap-3 rounded-xl border border-border p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-subtle text-base">{a.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary"><span className="font-semibold">{a.name}</span> — {a.action}</p>
                    <p className="text-xs text-text-muted">{a.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard> */}
        </div>

        <div className="space-y-6">
          <SectionCard title="Quick Switch" subtitle="Switch between profiles">
            <div className="space-y-2">
              {familyMembers.map((m) => (
                <a key={m.id} href={`/patient/family/${m.id}`} className="flex items-center gap-3 rounded-xl border border-border p-3 hover:shadow-md transition-all group">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-on-primary text-sm font-bold">{m.name.split(" ").map(s => s[0]).join("")}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">{m.name}</p>
                    <p className="text-xs text-text-muted">{m.relationship}</p>
                  </div>
                  <span className="text-xs text-text-muted group-hover:text-primary">→</span>
                </a>
              ))}
            </div>
          </SectionCard>

          {/* <SectionCard title="Shared Healthcare Access" subtitle="Record permissions">
            <div className="space-y-2">
              {sharedAccess.map((s) => (
                <div key={s.name} className="rounded-xl border border-border p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-semibold text-text-primary">{s.name}</p>
                    <span className="text-[10px] font-medium text-primary bg-surface-active px-2 py-0.5 rounded-full">{s.permission}</span>
                  </div>
                  <p className="text-xs text-text-muted">{s.records}</p>
                </div>
              ))}
            </div>
          </SectionCard> */}
        </div>
      </div>
    </div>
  );
}
