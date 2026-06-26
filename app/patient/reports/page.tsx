"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import DiagnosticsCard from "@/components/patient/DiagnosticsCard";
import ReportInsightCard from "@/components/patient/ReportInsightCard";

const diagnosticsCategories = [
  { name: "Blood Tests", icon: "🩸", count: 6, color: "bg-rose-50" },
  { name: "Imaging", icon: "🩻", count: 3, color: "bg-blue-50" },
  { name: "ECG", icon: "📈", count: 2, color: "bg-emerald-50" },
  { name: "MRI", icon: "🧠", count: 1, color: "bg-purple-50" },
  { name: "CT Scan", icon: "🔄", count: 1, color: "bg-amber-50" },
  { name: "X-Ray", icon: "☢️", count: 2, color: "bg-slate-50" },
  { name: "Pathology", icon: "🔬", count: 3, color: "bg-indigo-50" },
];

const reports = [
  { id: "rpt-001", name: "Complete Blood Count", testType: "Blood Test", physician: "Dr. Sarah Chen", date: "Jun 2, 2025", status: "reviewed" as const, icon: "🩸" },
  { id: "rpt-002", name: "Lipid Panel", testType: "Blood Test", physician: "Dr. Sarah Chen", date: "May 28, 2025", status: "ready" as const, icon: "🩸" },
  { id: "rpt-003", name: "Chest X-Ray", testType: "X-Ray", physician: "Dr. Lisa Wong", date: "May 15, 2025", status: "ready" as const, icon: "☢️" },
  { id: "rpt-004", name: "Comprehensive Metabolic Panel", testType: "Blood Test", physician: "Dr. Sarah Chen", date: "May 10, 2025", status: "pending" as const, icon: "🩸" },
  { id: "rpt-005", name: "HbA1c", testType: "Blood Test", physician: "Dr. Sarah Chen", date: "Apr 22, 2025", status: "reviewed" as const, icon: "🩸" },
  { id: "rpt-006", name: "24-Hour Holter Monitor", testType: "ECG", physician: "Dr. Michael Park", date: "Apr 16, 2025", status: "reviewed" as const, icon: "📈" },
  { id: "rpt-007", name: "Knee MRI", testType: "MRI", physician: "Dr. Anna Rivera", date: "Apr 5, 2025", status: "reviewed" as const, icon: "🧠" },
  { id: "rpt-008", name: "Urinalysis", testType: "Pathology", physician: "City General Lab", date: "Apr 2, 2025", status: "reviewed" as const, icon: "🔬" },
  { id: "rpt-009", name: "Electrocardiogram (ECG)", testType: "ECG", physician: "Dr. Michael Park", date: "Mar 28, 2025", status: "reviewed" as const, icon: "📈" },
  { id: "rpt-010", name: "Chest CT Scan", testType: "CT Scan", physician: "Dr. Lisa Wong", date: "Mar 15, 2025", status: "ready" as const, icon: "🔄" },
];

const statusStyles: Record<string, string> = {
  reviewed: "bg-emerald-100 text-emerald-700",
  ready: "bg-blue-100 text-blue-700",
  pending: "bg-amber-100 text-amber-700",
};

export default function ReportsDiagnostics() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = reports.filter((r) => {
    const matchesCategory = activeCategory === "All" || r.testType === activeCategory;
    const matchesSearch =
      !searchQuery ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.physician.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.testType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const metrics = [
    { label: "Total Reports", value: 10 },
    { label: "Critical Findings", value: 0 },
    { label: "Pending Review", value: 1 },
    { label: "Completed", value: 7 },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Reports & Diagnostics" description="Your diagnostic results and health insights" />

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <p className={`text-2xl font-bold ${m.label === "Critical Findings" && m.value === 0 ? "text-emerald-600" : "text-[#1a2a3a]"}`}>
              {m.value}
            </p>
            <p className="text-[10px] text-[#6b7f94] uppercase tracking-wider mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Trend Insights */}
      <SectionCard title="Health Trend Insights" subtitle="Your key health markers over time" className="mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <ReportInsightCard label="Total Cholesterol" value="185" unit="mg/dL" range="125-200" status="normal" />
          <ReportInsightCard label="LDL Cholesterol" value="98" unit="mg/dL" range="<100" status="normal" />
          <ReportInsightCard label="HDL Cholesterol" value="52" unit="mg/dL" range=">40" status="normal" />
          <ReportInsightCard label="HbA1c" value="7.2" unit="%" range="<5.7" status="elevated" />
          <ReportInsightCard label="Blood Pressure" value="118/76" unit="mmHg" range="<120/80" status="normal" />
          <ReportInsightCard label="Fasting Glucose" value="95" unit="mg/dL" range="70-100" status="normal" />
          <ReportInsightCard label="Hemoglobin" value="14.2" unit="g/dL" range="12-16" status="normal" />
          <ReportInsightCard label="Triglycerides" value="135" unit="mg/dL" range="<150" status="normal" />
        </div>
      </SectionCard>

      {/* Search */}
      <div className="relative mb-6">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[#6b7f94]">🔍</span>
        <input
          type="text"
          placeholder="Search reports by name, physician, or test type..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-2xl border border-[#d0dbe8] bg-white py-3.5 pl-10 pr-4 text-sm text-[#1a2a3a] placeholder:text-[#6b7f94] focus:outline-none focus:ring-2 focus:ring-[#0b3b5c]/20 focus:border-[#0b3b5c] transition-all shadow-sm"
        />
      </div>

      {/* Diagnostics Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 mb-6">
        <button
          onClick={() => setActiveCategory("All")}
          className={`flex flex-col items-center rounded-xl border p-3 text-center transition-all ${
            activeCategory === "All"
              ? "border-[#0b3b5c] bg-[#f0f7fc] shadow-sm"
              : "border-[#eef2f6] bg-white hover:border-[#d0dbe8]"
          }`}
        >
          <span className="text-lg mb-1">📊</span>
          <span className={`text-xs font-semibold ${activeCategory === "All" ? "text-[#0b3b5c]" : "text-[#1a2a3a]"}`}>All</span>
          <span className="text-[10px] text-[#6b7f94]">{reports.length}</span>
        </button>
        {diagnosticsCategories.map((cat) => (
          <DiagnosticsCard
            key={cat.name}
            {...cat}
            onClick={() => setActiveCategory(cat.name)}
            active={activeCategory === cat.name}
          />
        ))}
      </div>

      {/* Reports Grid */}
      <SectionCard title={activeCategory === "All" ? "All Reports" : activeCategory} subtitle={`${filtered.length} reports`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
              <span className="text-3xl mb-3">🔍</span>
              <p className="text-sm font-medium text-[#1a2a3a]">No reports found</p>
              <p className="text-xs text-[#6b7f94] mt-1">Try adjusting your search or category</p>
            </div>
          ) : (
            filtered.map((report) => (
              <Link
                key={report.id}
                href={`/patient/reports/${report.id}`}
                className="group block rounded-2xl border border-[#eef2f6] bg-white p-5 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#f0f4f9] text-lg group-hover:bg-[#e8f0fe] transition-colors">
                    {report.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors line-clamp-1">
                      {report.name}
                    </p>
                    <p className="text-xs text-[#6b7f94]">{report.testType}</p>
                  </div>
                  <span className={`flex-shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${statusStyles[report.status]}`}>
                    {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#f0f4f9]">
                  <p className="text-xs text-[#6b7f94] truncate">{report.physician}</p>
                  <p className="text-[10px] text-[#6b7f94] flex-shrink-0">{report.date}</p>
                </div>
              </Link>
            ))
          )}
        </div>
      </SectionCard>
    </div>
  );
}
