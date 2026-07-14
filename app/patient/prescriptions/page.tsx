"use client";

import { useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import PrescriptionCard from "@/components/patient/PrescriptionCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchInput } from "@/components/ui/input";
import { ClipboardList, Pill, Search } from "lucide-react";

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
    { label: "Total Prescribed", value: 6, color: "text-text-primary" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Prescriptions" description="Your medication history and active prescriptions" icon={<ClipboardList />} />

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {metrics.map((m) => (
          <SummaryMetricCard key={m.label} label={m.label} value={m.value} icon={<ClipboardList className="h-4 w-4" />} color={m.color} />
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
                  className="rounded-xl border border-border p-3 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-primary">
                      <Pill className="h-4 w-4" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-text-primary">{med.name}</p>
                      <p className="text-xs text-text-muted">{med.dosage}</p>
                      <p className="text-[10px] text-text-muted mt-0.5">{med.schedule}</p>
                      <p className="text-[10px] text-primary mt-0.5 font-medium">{med.purpose}</p>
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
                      ? "bg-primary text-on-primary shadow-md"
                      : "bg-card border border-border text-text-secondary hover:bg-surface-subtle"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="relative flex-1 min-w-[200px]">
              <SearchInput
                placeholder="Search prescriptions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClear={() => setSearchQuery("")}
                className="h-10 rounded-xl text-xs"
              />
            </div>
          </div>

          {/* Prescription Cards */}
          {filtered.length === 0 ? (
            <EmptyState
              icon={<Pill className="h-8 w-8" />}
              title="No prescriptions found"
              description="Try adjusting your filter."
            />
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
