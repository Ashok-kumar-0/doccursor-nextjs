"use client";

import { useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import DocumentCard from "@/components/patient/DocumentCard";
import CategoryCard from "@/components/patient/CategoryCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchInput } from "@/components/ui/input";
import { FileText, Search } from "lucide-react";

const categories = [
  { label: "All Records", icon: "📁", count: 28 },
  { label: "Consultations", icon: "📋", count: 8 },
  { label: "Lab Reports", icon: "🔬", count: 6 },
  { label: "Prescriptions", icon: "💊", count: 4 },
  { label: "Radiology", icon: "🩻", count: 3 },
  { label: "Scans", icon: "📡", count: 2 },
  { label: "Discharge Summaries", icon: "🏥", count: 2 },
  { label: "Certificates", icon: "📜", count: 2 },
  { label: "Insurance", icon: "🛡️", count: 1 },
];

const records = [
  { id: "rec-001", title: "Annual Physical Exam - Consultation Notes", category: "Consultations", doctor: "Dr. Sarah Chen", date: "Jun 13, 2025", status: "reviewed" as const, icon: "📋" },
  { id: "rec-002", title: "Complete Blood Count Results", category: "Lab Reports", doctor: "City General Lab", date: "Jun 2, 2025", status: "reviewed" as const, icon: "🔬" },
  { id: "rec-003", title: "Lipid Panel Report", category: "Lab Reports", doctor: "City General Lab", date: "May 28, 2025", status: "ready" as const, icon: "🔬" },
  { id: "rec-004", title: "Chest X-Ray Report", category: "Radiology", doctor: "Dr. Lisa Wong", date: "May 15, 2025", status: "ready" as const, icon: "🩻" },
  { id: "rec-005", title: "Cardiology Consultation Summary", category: "Consultations", doctor: "Dr. Michael Park", date: "May 20, 2025", status: "reviewed" as const, icon: "📋" },
  { id: "rec-006", title: "Metformin Prescription", category: "Prescriptions", doctor: "Dr. Sarah Chen", date: "May 8, 2025", status: "active" as any, icon: "💊" },
  { id: "rec-007", title: "Lisinopril Prescription", category: "Prescriptions", doctor: "Dr. Michael Park", date: "Apr 10, 2025", status: "active" as any, icon: "💊" },
  { id: "rec-008", title: "Atorvastatin Prescription", category: "Prescriptions", doctor: "Dr. Michael Park", date: "Apr 10, 2025", status: "active" as any, icon: "💊" },
  { id: "rec-009", title: "HbA1c Lab Results", category: "Lab Reports", doctor: "City General Lab", date: "Apr 22, 2025", status: "reviewed" as const, icon: "🔬" },
  { id: "rec-010", title: "Comprehensive Metabolic Panel", category: "Lab Reports", doctor: "City General Lab", date: "Apr 22, 2025", status: "pending" as const, icon: "🔬" },
  { id: "rec-011", title: "Cardiac Monitoring - Holter Report", category: "Radiology", doctor: "Dr. Michael Park", date: "Apr 16, 2025", status: "reviewed" as const, icon: "🩻" },
  { id: "rec-012", title: "Outpatient Admission Summary", category: "Discharge Summaries", doctor: "City General Hospital", date: "Apr 15, 2025", status: "reviewed" as const, icon: "🏥" },
  { id: "rec-013", title: "Knee MRI Report", category: "Scans", doctor: "Dr. Anna Rivera", date: "Apr 5, 2025", status: "reviewed" as const, icon: "📡" },
  { id: "rec-014", title: "Hypertension Diagnosis Summary", category: "Consultations", doctor: "Dr. Michael Park", date: "Apr 3, 2025", status: "reviewed" as const, icon: "📋" },
  { id: "rec-015", title: "Diabetes Care Plan", category: "Consultations", doctor: "Dr. Sarah Chen", date: "Mar 28, 2025", status: "reviewed" as const, icon: "📋" },
  { id: "rec-016", title: "Fitness for Work Certificate", category: "Certificates", doctor: "Dr. Sarah Chen", date: "Mar 20, 2025", status: "ready" as const, icon: "📜" },
];

const recentRecords = records.slice(0, 4);

export default function MedicalRecords() {
  const [activeCategory, setActiveCategory] = useState("All Records");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = records.filter((r) => {
    const matchesCategory = activeCategory === "All Records" || r.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const metrics = [
    { label: "Total Records", value: 28, icon: "📁" },
    { label: "This Month", value: 4, icon: "📅" },
    { label: "Pending Review", value: 2, icon: "⏳" },
    { label: "Last Updated", value: "Today", icon: "🔄" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Medical Records" description="Your complete health document vault" icon={<FileText />} />

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {metrics.map((m) => (
          <SummaryMetricCard key={m.label} label={m.label} value={m.value} icon={m.icon} />
        ))}
      </div>

      {/* Smart Search */}
      <div className="mb-6">
        <SearchInput
          placeholder="Search records by title, doctor, or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={() => setSearchQuery("")}
          className="h-[3.25rem] rounded-2xl text-sm shadow-level-1"
        />
      </div>

      {/* Categories + Records grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Category sidebar */}
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-text-muted px-1 mb-2">Categories</p>
          {categories.map((cat) => (
            <CategoryCard
              key={cat.label}
              {...cat}
              active={activeCategory === cat.label}
              onClick={() => setActiveCategory(cat.label)}
            />
          ))}
        </div>

        {/* Records */}
        <div className="lg:col-span-3 space-y-6">
          {/* Recent Records */}
          {activeCategory === "All Records" && !searchQuery && (
            <SectionCard title="Recent Records" subtitle="Recently viewed and uploaded">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recentRecords.map((r) => (
                  <DocumentCard key={r.id} {...r} />
                ))}
              </div>
            </SectionCard>
          )}

          {/* Record Library */}
          <SectionCard
            title={activeCategory === "All Records" ? "All Records" : activeCategory}
            subtitle={searchQuery ? `Search results for "${searchQuery}"` : `${filtered.length} records`}
          >
            {filtered.length === 0 ? (
              <EmptyState
                icon={<Search className="h-8 w-8" />}
                title="No records found"
                description="Try adjusting your search or category filter."
                size="sm"
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filtered.map((r) => (
                  <DocumentCard key={r.id} {...r} />
                ))}
              </div>
            )}
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
