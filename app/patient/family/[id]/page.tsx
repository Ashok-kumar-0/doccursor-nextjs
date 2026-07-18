"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { fetchPatientDetail } from "../../api";
import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";

const familyData: Record<string, {
  name: string; relationship: string; age: number; bloodGroup: string; initials: string;
  conditions: { name: string; status: string }[];
  allergies: string[];
  medications: { name: string; dosage: string; schedule: string }[];
  appointments: { title: string; date: string; doctor: string }[];
  reports: { title: string; date: string; type: string }[];
  treatments: { name: string; doctor: string; progress: number }[];
}> = {
  "fam-001": {
    name: "John Doe", relationship: "Father", age: 62, bloodGroup: "O+", initials: "JD",
    conditions: [
      { name: "Hypertension", status: "Managed" },
      { name: "Type 2 Diabetes", status: "Active" },
    ],
    allergies: ["Penicillin", "Sulfa"],
    medications: [
      { name: "Lisinopril", dosage: "10 mg", schedule: "Daily" },
      { name: "Metformin", dosage: "500 mg", schedule: "Twice daily" },
    ],
    appointments: [
      { title: "Primary Care Follow-up", date: "Jul 10, 2025", doctor: "Dr. Sarah Chen" },
      { title: "Diabetes Check-up", date: "Aug 5, 2025", doctor: "Dr. James Carter" },
    ],
    reports: [
      { title: "Complete Blood Count", date: "Jun 5, 2025", type: "Lab" },
      { title: "HbA1c", date: "May 28, 2025", type: "Lab" },
    ],
    treatments: [
      { name: "Diabetes Management", doctor: "Dr. James Carter", progress: 60 },
      { name: "Hypertension Care", doctor: "Dr. Sarah Chen", progress: 80 },
    ],
  },
};
const defaultFam = familyData["fam-001"];

export default function FamilyProfile() {
  const params = useParams();
  const id = params.id as string;
  const [member, setMember] = useState(defaultFam);

  useEffect(() => {
    let active = true;
    fetchPatientDetail<typeof defaultFam>("family", id)
      .then((data) => {
        if (active && data) setMember((current) => ({ ...current, ...data }));
      })
      .catch((error) => console.error("Failed to load family detail", error));
    return () => { active = false; };
  }, [id]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      
      <Link href="/patient/family" className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"><span>←</span><span>Back to Family</span></Link>

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl mb-6">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-card/5" />
        <div className="relative flex items-center gap-6">
          <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-3xl bg-card/15 text-3xl font-bold shadow-lg ring-4 ring-white/10">{member.initials}</div>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{member.name}</h1>
            <p className="text-on-primary/70 text-sm mt-1">{member.relationship} · {member.age} years · Blood Group {member.bloodGroup}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Medical Conditions" subtitle="Current health status">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {member.conditions.map((c) => (
                <div key={c.name} className="rounded-xl border border-border p-3 flex items-center justify-between">
                  <p className="text-sm font-medium text-text-primary">{c.name}</p>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    c.status === "Managed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                  }`}>{c.status}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Allergies" subtitle="Known allergies">
            <div className="flex flex-wrap gap-2">
              {member.allergies.map((a) => (
                <span key={a} className="inline-flex rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs font-medium text-amber-800">{a}</span>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Medications" subtitle="Current prescriptions">
            <div className="space-y-2">
              {member.medications.map((m) => (
                <div key={m.name} className="flex items-center gap-3 rounded-xl border border-border p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-subtle text-sm">💊</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary">{m.name}</p>
                    <p className="text-xs text-text-muted">{m.dosage} · {m.schedule}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Appointments" subtitle="Upcoming visits">
            <div className="space-y-2">
              {member.appointments.map((a) => (
                <div key={a.title} className="flex items-center gap-3 rounded-xl border border-border p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-subtle text-sm">📅</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary">{a.title}</p>
                    <p className="text-xs text-text-muted">{a.date} · {a.doctor}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Recent Reports" subtitle="Latest results">
            <div className="space-y-2">
              {member.reports.map((r) => (
                <div key={r.title} className="flex items-center gap-3 rounded-xl border border-border p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-subtle text-sm">📄</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary">{r.title}</p>
                    <p className="text-xs text-text-muted">{r.date} · {r.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Active Treatments" subtitle="Care programs">
            <div className="space-y-2">
              {member.treatments.map((t) => (
                <div key={t.name} className="rounded-xl border border-border p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                      <p className="text-xs text-text-muted">{t.doctor}</p>
                    </div>
                    <span className="text-xs font-bold text-primary">{t.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-border overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${t.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <button className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-on-primary hover:bg-primary-hover transition-colors shadow-md">Book Appointment</button>
            <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">View All Records</button>
          </div>

          <SectionCard title="Health Summary" subtitle="Quick overview">
            <div className="space-y-3">
              {[
                { label: "Age", value: `${member.age} years` },
                { label: "Blood Group", value: member.bloodGroup },
                { label: "Conditions", value: member.conditions.length.toString() },
                { label: "Active Medications", value: member.medications.length.toString() },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <span className="text-xs text-text-muted">{s.label}</span>
                  <span className="text-xs font-semibold text-text-primary">{s.value}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
