"use client";

import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import FamilyMemberCard from "@/components/patient/FamilyMemberCard";

const familyMembers = [
  { id: "fam-001", name: "John Doe", relationship: "Father", age: 62, bloodGroup: "O+", healthSummary: "Hypertension, Diabetes Type 2. Regular check-ups. Currently on medication for blood pressure management." },
  { id: "fam-002", name: "Mary Doe", relationship: "Mother", age: 58, bloodGroup: "A+", healthSummary: "No chronic conditions. Annual check-ups completed. Healthy and active lifestyle." },
  { id: "fam-003", name: "Emma Doe", relationship: "Daughter", age: 8, bloodGroup: "B+", healthSummary: "Up-to-date on vaccinations. Mild asthma — well controlled with inhaler. No allergies." },
  { id: "fam-004", name: "Noah Doe", relationship: "Son", age: 5, bloodGroup: "AB+", healthSummary: "Healthy child. All vaccinations current. No known medical conditions or allergies." },
];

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

export default function FamilyMembers() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Family" description="Manage healthcare for your loved ones" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Family Members", value: familyMembers.length, icon: "👨‍👩‍👧‍👧" },
          { label: "Active Dependents", value: 3, icon: "✓", color: "text-emerald-600" },
          { label: "Upcoming Appointments", value: 2, icon: "📅", color: "text-blue-600" },
          { label: "Shared Records", value: 4, icon: "📁" },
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
          <SectionCard title="Family Members" subtitle="Healthcare profiles">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {familyMembers.map((m) => <FamilyMemberCard key={m.id} {...m} />)}
            </div>
          </SectionCard>

          <SectionCard title="Family Activity" subtitle="Recent healthcare activity">
            <div className="space-y-2">
              {familyActivity.map((a, idx) => (
                <div key={idx} className="flex items-center gap-3 rounded-xl border border-[#eef2f6] p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f0f4f9] text-base">{a.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#1a2a3a]"><span className="font-semibold">{a.name}</span> — {a.action}</p>
                    <p className="text-xs text-[#6b7f94]">{a.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Quick Switch" subtitle="Switch between profiles">
            <div className="space-y-2">
              {familyMembers.map((m) => (
                <a key={m.id} href={`/patient/family/${m.id}`} className="flex items-center gap-3 rounded-xl border border-[#eef2f6] p-3 hover:shadow-md transition-all group">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b3b5c] to-[#2a7aaa] text-white text-sm font-bold">{m.name.split(" ").map(s => s[0]).join("")}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors">{m.name}</p>
                    <p className="text-xs text-[#6b7f94]">{m.relationship}</p>
                  </div>
                  <span className="text-xs text-[#6b7f94] group-hover:text-[#0b3b5c]">→</span>
                </a>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Shared Healthcare Access" subtitle="Record permissions">
            <div className="space-y-2">
              {sharedAccess.map((s) => (
                <div key={s.name} className="rounded-xl border border-[#eef2f6] p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-semibold text-[#1a2a3a]">{s.name}</p>
                    <span className="text-[10px] font-medium text-[#0b3b5c] bg-[#f0f7fc] px-2 py-0.5 rounded-full">{s.permission}</span>
                  </div>
                  <p className="text-xs text-[#6b7f94]">{s.records}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
