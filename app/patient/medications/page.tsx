"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import MedicationScheduleCard from "@/components/patient/MedicationScheduleCard";
import AdherenceCard from "@/components/patient/AdherenceCard";
import RefillAlertCard from "@/components/patient/RefillAlertCard";
import MedicationTimeline from "@/components/patient/MedicationTimeline";

const dailySchedule = [
  { time: "08", label: "Morning (8:00 AM)", medications: [
    { name: "Lisinopril", dosage: "10 mg", time: "8:00 AM", taken: true, purpose: "Blood pressure" },
    { name: "Vitamin D", dosage: "2000 IU", time: "8:00 AM", taken: true, purpose: "Bone health" },
  ]},
  { time: "12", label: "Afternoon (12:00 PM)", medications: [
    { name: "Metformin", dosage: "500 mg", time: "12:00 PM", taken: false, purpose: "Blood sugar" },
  ]},
  { time: "20", label: "Evening (8:00 PM)", medications: [
    { name: "Metformin", dosage: "500 mg", time: "8:00 PM", taken: false, purpose: "Blood sugar" },
  ]},
  { time: "21", label: "Night (9:00 PM)", medications: [
    { name: "Atorvastatin", dosage: "20 mg", time: "9:00 PM", taken: false, purpose: "Cholesterol" },
  ]},
];

const activeMedications = [
  { id: "med-001", name: "Metformin", dosage: "500 mg", frequency: "Twice daily", purpose: "Type 2 Diabetes", remainingDays: 75, taken: false, time: "12:00 PM & 8:00 PM" },
  { id: "med-002", name: "Lisinopril", dosage: "10 mg", frequency: "Once daily", purpose: "Hypertension", remainingDays: 60, taken: true, time: "8:00 AM" },
  { id: "med-003", name: "Atorvastatin", dosage: "20 mg", frequency: "Once daily", purpose: "Cholesterol", remainingDays: 45, taken: false, time: "9:00 PM" },
  { id: "med-004", name: "Vitamin D", dosage: "2000 IU", frequency: "Once daily", purpose: "Supplement", remainingDays: 90, taken: true, time: "8:00 AM" },
];

const adherenceData = [
  { label: "This Week", percentage: 92, taken: 32, total: 35, color: "#0b3b5c" },
  { label: "This Month", percentage: 88, taken: 132, total: 150, color: "#2a7aaa" },
  { label: "Last Month", percentage: 85, taken: 128, total: 150, color: "#6b7f94" },
];

const reminders = [
  { time: "8:00 AM", med: "Lisinopril + Vitamin D", status: "completed" as const },
  { time: "12:00 PM", med: "Metformin (with lunch)", status: "pending" as const },
  { time: "8:00 PM", med: "Metformin (with dinner)", status: "pending" as const },
  { time: "9:00 PM", med: "Atorvastatin (bedtime)", status: "pending" as const },
];

const refillAlerts = [
  { medication: "Atorvastatin 20 mg", daysRemaining: 12, dosage: "20 mg daily", urgency: "high" as const },
  { medication: "Lisinopril 10 mg", daysRemaining: 25, dosage: "10 mg daily", urgency: "medium" as const },
  { medication: "Metformin 500 mg", daysRemaining: 40, dosage: "500 mg twice daily", urgency: "low" as const },
];

export default function MedicationCenter() {
  const [activeTab, setActiveTab] = useState<"schedule" | "all">("schedule");
  const dosesToday = dailySchedule.reduce((sum, block) => sum + block.medications.length, 0);
  const dosesTaken = dailySchedule.reduce((sum, block) => sum + block.medications.filter((m) => m.taken).length, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Medication Center" description="Manage your medications and track adherence" />

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Active Medications", value: activeMedications.length, icon: "fa-solid fa-capsules", color: "text-[#0b3b5c]" },
          { label: "Taken Today", value: `${dosesTaken}/${dosesToday}`, icon: "fa-solid fa-check", color: dosesTaken === dosesToday ? "text-emerald-600" : "text-amber-600" },
          { label: "Adherence (Week)", value: "92%", icon: "fa-solid fa-chart-column", color: "text-emerald-600" },
          { label: "Refills Needed", value: refillAlerts.filter((r) => r.urgency === "high").length, icon: "fa-solid fa-alarm-clock", color: "text-rose-600" },
        ].map((m) => (
          <div key={m.label} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <div className="flex items-center gap-3">
              <span className={`text-xl ${m.icon}`}></span>
              <div>
                <p className={`text-2xl font-bold ${m.color}`}>{m.value}</p>
                <p className="text-[10px] text-[#6b7f94] uppercase tracking-wider">{m.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab("schedule")}
          className={`rounded-full px-5 py-2.5 text-xs font-medium transition-all ${
            activeTab === "schedule"
              ? "bg-[#0b3b5c] text-white shadow-md"
              : "bg-white border border-[#eef2f6] text-[#4a5b6e] hover:bg-[#f0f4f9]"
          }`}
        >
          Today&apos;s Schedule
        </button>
        <button
          onClick={() => setActiveTab("all")}
          className={`rounded-full px-5 py-2.5 text-xs font-medium transition-all ${
            activeTab === "all"
              ? "bg-[#0b3b5c] text-white shadow-md"
              : "bg-white border border-[#eef2f6] text-[#4a5b6e] hover:bg-[#f0f4f9]"
          }`}
        >
          All Medications
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-6">
          {activeTab === "schedule" ? (
            <>
              {/* Today's Schedule */}
              <SectionCard title="Today's Medication Schedule" subtitle={`${dosesTaken} of ${dosesToday} doses taken`}>
                <MedicationTimeline schedule={dailySchedule.map((block) => ({
                  time: block.time,
                  label: block.label,
                  medications: block.medications.map((m) => ({ name: m.name, dosage: m.dosage, taken: m.taken })),
                }))} />
              </SectionCard>

              {/* Medication Reminders */}
              <SectionCard title="Medication Reminders" subtitle="Upcoming doses">
                <div className="space-y-2">
                  {reminders.map((r, idx) => (
                    <div key={idx} className="flex items-center gap-3 rounded-xl border border-[#eef2f6] p-3">
                      <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${
                        r.status === "completed" ? "bg-emerald-100" : "bg-[#f0f4f9]"
                      } text-sm`}>
                        <span className={`text-lg ${r.status === "completed" ? "fa-solid fa-check" : "fa-solid fa-alarm-clock"}`}></span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className={`text-sm font-semibold ${
                            r.status === "completed" ? "text-emerald-700 line-through" : "text-[#1a2a3a]"
                          }`}>{r.med}</p>
                          <span className={`text-[10px] font-medium ${
                            r.status === "completed" ? "text-emerald-600" : "text-amber-600"
                          }`}>{r.status === "completed" ? "Taken" : "Due"}</span>
                        </div>
                        <p className="text-xs text-[#6b7f94]">{r.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </>
          ) : (
            <>
              {/* Active Medications */}
              <SectionCard title="All Medications" subtitle={`${activeMedications.length} active medications`}>
                <div className="space-y-3">
                  {activeMedications.map((med) => (
                    <Link
                      key={med.id}
                      href={`/patient/medications/${med.id}`}
                      className="flex items-center gap-4 rounded-2xl border border-[#eef2f6] p-4 hover:shadow-lg transition-all group"
                    >
                      <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${
                        med.taken ? "bg-emerald-100" : "bg-[#f0f4f9]"
                      } text-lg group-hover:bg-[#e8f0fe] transition-colors`}>
                        
                        <span className={`text-xl ${med.taken ? "fa-solid fa-check" : "fa-solid fa-capsules"}`}></span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors">{med.name}</p>
                        <p className="text-xs text-[#6b7f94]">{med.dosage} · {med.frequency}</p>
                        <p className="text-[10px] text-[#0b3b5c] mt-0.5">{med.purpose}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs font-medium text-[#1a2a3a]">{med.time}</p>
                        <p className="text-[10px] text-[#6b7f94]">{med.remainingDays} days left</p>
                      </div>
                      <span className="text-xs text-[#6b7f94] group-hover:text-[#0b3b5c] transition-colors">→</span>
                    </Link>
                  ))}
                </div>
              </SectionCard>
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Adherence */}
          <SectionCard title="Adherence" subtitle="Your medication compliance">
            <div className="space-y-3">
              {adherenceData.map((a) => (
                <AdherenceCard key={a.label} {...a} />
              ))}
            </div>
          </SectionCard>

          {/* Refill Alerts */}
          <SectionCard title="Refill Alerts" subtitle="Medications needing renewal">
            <div className="space-y-2">
              {refillAlerts.map((r) => (
                <RefillAlertCard key={r.medication} {...r} />
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
