"use client";

import { useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import PrescriptionCard from "@/components/patient/PrescriptionCard";

const prescriptionsData = [
  { id: "rx-001", doctor: "Dr. Sarah Chen", issueDate: "May 8, 2025", duration: "90 days", medicationCount: 1, status: "active" as const, purpose: "Diabetes Management" },
  { id: "rx-002", doctor: "Dr. Michael Park", issueDate: "Apr 10, 2025", duration: "90 days", medicationCount: 1, status: "active" as const, purpose: "Cholesterol Management" },
  { id: "rx-003", doctor: "Dr. Michael Park", issueDate: "Apr 3, 2025", duration: "90 days", medicationCount: 1, status: "active" as const, purpose: "Hypertension Control" },
  { id: "rx-004", doctor: "Dr. Sarah Chen", issueDate: "Mar 1, 2025", duration: "30 days", medicationCount: 2, status: "completed" as const, purpose: "Antibiotic Course" },
  { id: "rx-005", doctor: "Dr. Anna Rivera", issueDate: "Feb 15, 2025", duration: "30 days", medicationCount: 1, status: "completed" as const, purpose: "Anti-inflammatory" },
  { id: "rx-006", doctor: "Dr. Sarah Chen", issueDate: "Jan 10, 2025", duration: "90 days", medicationCount: 1, status: "expired" as const, purpose: "Vitamin D Supplement" },
];

const activeMedications = [
  { name: "Metformin", dosage: "500 mg", schedule: "Twice daily with meals", purpose: "Blood sugar control", status: "active" as const },
  { name: "Lisinopril", dosage: "10 mg", schedule: "Once daily in the morning", purpose: "Blood pressure management", status: "active" as const },
  { name: "Atorvastatin", dosage: "20 mg", schedule: "Once daily at bedtime", purpose: "Cholesterol reduction", status: "active" as const },
  { name: "Vitamin D", dosage: "2000 IU", schedule: "Once daily with food", purpose: "Bone health & immunity", status: "active" as const },
];

export default function Prescriptions() {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = prescriptionsData.filter((p) => {
    const matchesFilter = filter === "all" || p.status === filter;
    const matchesSearch =
      !searchQuery ||
      p.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.purpose.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const metrics = [
    { label: "Active Prescriptions", value: 3, color: "text-emerald-600" },
    { label: "Completed Courses", value: 2, color: "text-blue-600" },
    { label: "Expired", value: 1, color: "text-slate-600" },
    { label: "Total Prescribed", value: 6, color: "text-[#1a2a3a]" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Prescriptions" description="Your medication history and active prescriptions" />

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <p className={`text-2xl font-bold ${m.color}`}>{m.value}</p>
            <p className="text-[10px] text-[#6b7f94] uppercase tracking-wider mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — Active Medication Snapshot */}
        <div className="lg:col-span-1">
          <SectionCard title="Active Medications" subtitle="Current medications you're taking">
            <div className="space-y-3">
              {activeMedications.map((med) => (
                <div
                  key={med.name}
                  className="rounded-xl border border-[#eef2f6] p-3 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#f0f4f9] text-sm">
                      💊
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#1a2a3a]">{med.name}</p>
                      <p className="text-xs text-[#6b7f94]">{med.dosage}</p>
                      <p className="text-[10px] text-[#6b7f94] mt-0.5">{med.schedule}</p>
                      <p className="text-[10px] text-[#0b3b5c] mt-0.5 font-medium">{med.purpose}</p>
                    </div>
                    <span className="flex-shrink-0 h-2 w-2 rounded-full bg-emerald-400 mt-2" />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Right — Prescription list */}
        <div className="lg:col-span-2">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <div className="flex flex-wrap gap-2">
              {[
                { label: "All", value: "all" },
                { label: "Active", value: "active" },
                { label: "Completed", value: "completed" },
                { label: "Expired", value: "expired" },
              ].map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                    filter === f.value
                      ? "bg-[#0b3b5c] text-white shadow-md"
                      : "bg-white border border-[#eef2f6] text-[#4a5b6e] hover:bg-[#f0f4f9]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="relative flex-1 min-w-[200px]">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#6b7f94]">🔍</span>
              <input
                type="text"
                placeholder="Search prescriptions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-[#d0dbe8] bg-white py-2.5 pl-8 pr-3 text-xs text-[#1a2a3a] placeholder:text-[#6b7f94] focus:outline-none focus:ring-2 focus:ring-[#0b3b5c]/20 focus:border-[#0b3b5c] transition-all"
              />
            </div>
          </div>

          {/* Prescription Cards */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center rounded-2xl border border-[#eef2f6] bg-white">
              <span className="text-4xl mb-3">💊</span>
              <p className="text-sm font-medium text-[#1a2a3a]">No prescriptions found</p>
              <p className="text-xs text-[#6b7f94] mt-1">Try adjusting your filter</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered.map((rx) => (
                <PrescriptionCard key={rx.id} {...rx} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
