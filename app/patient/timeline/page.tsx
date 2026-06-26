"use client";

import { useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import TimelineEventCard from "@/components/patient/TimelineEventCard";

const filters = [
  { label: "All Events", value: "all" },
  { label: "Appointments", value: "appointment" },
  { label: "Reports", value: "report" },
  { label: "Treatments", value: "treatment" },
  { label: "Prescriptions", value: "prescription" },
  { label: "Billing", value: "billing" },
];

const timelineEvents = [
  {
    icon: "fa-solid fa-calendar-check",
    title: "Annual Physical Exam",
    description:
      "Comprehensive check-up with Dr. Sarah Chen. Blood work and vitals taken.",
    doctor: "Dr. Sarah Chen",
    timestamp: "Today, 10:00 AM",
    category: "appointment",
  },
  {
    icon: "fa-solid fa-file-medical",
    title: "Lipid Panel Results",
    description:
      "Cholesterol: 185 mg/dL. LDL: 98 mg/dL. HDL: 52 mg/dL. Triglycerides: normal.",
    doctor: "Dr. Sarah Chen",
    timestamp: "Jun 2, 2025",
    category: "report",
  },
  {
    icon: "fa-solid fa-pills",
    title: "Prescription Refill — Lisinopril",
    description: "10 mg daily. 90-day supply refilled.",
    doctor: "Dr. Michael Park",
    timestamp: "May 28, 2025",
    category: "prescription",
  },
  {
    icon: "fa-solid fa-calendar-check",
    title: "Cardiology Follow-up",
    description:
      "Hypertension management review. Blood pressure controlled at 118/76.",
    doctor: "Dr. Michael Park",
    timestamp: "May 20, 2025",
    category: "appointment",
  },
  {
    icon: "fa-solid fa-flask-vial",
    title: "Chest X-Ray Completed",
    description: "No acute cardiopulmonary abnormality. Clear lung fields.",
    doctor: "City General Radiology",
    timestamp: "May 15, 2025",
    category: "report",
  },
  {
    icon: "fa-solid fa-person-walking",
    title: "Physical Therapy Session 4",
    description:
      "Knee rehabilitation. Range of motion improving. New exercises introduced.",
    doctor: "Dr. Anna Rivera",
    timestamp: "May 12, 2025",
    category: "treatment",
  },
  {
    icon: "fa-solid fa-pills",
    title: "New Prescription — Metformin",
    description:
      "500 mg twice daily with meals. For Type 2 Diabetes management.",
    doctor: "Dr. Sarah Chen",
    timestamp: "May 8, 2025",
    category: "prescription",
  },
  {
    icon: "fa-solid fa-credit-card",
    title: "Payment — Lab Services",
    description: "Blood work panel. Insurance applied. Balance: $45.00",
    doctor: "City General Billing",
    timestamp: "May 5, 2025",
    category: "billing",
  },
  {
    icon: "fa-solid fa-calendar-check",
    title: "Follow-up: Diabetes Care",
    description:
      "Initial diabetes management consultation. HbA1c: 7.2%. Treatment plan established.",
    doctor: "Dr. Sarah Chen",
    timestamp: "Apr 28, 2025",
    category: "appointment",
  },
  {
    icon: "fa-solid fa-arrows-rotate",
    title: "Treatment Plan Updated",
    description:
      "Added Metformin to medication regimen. Dietary changes discussed.",
    doctor: "Dr. Sarah Chen",
    timestamp: "Apr 25, 2025",
    category: "treatment",
  },
  {
    icon: "fa-solid fa-flask-vial",
    title: "HbA1c Lab Results",
    description:
      "7.2% — Above target range. Lifestyle modifications recommended.",
    doctor: "City General Lab",
    timestamp: "Apr 22, 2025",
    category: "report",
  },
  {
    icon: "fa-solid fa-hospital",
    title: "Outpatient Admission — Cardiac Monitoring",
    description: "24-hour Holter monitor fitted. Returned following day.",
    doctor: "Dr. Michael Park",
    timestamp: "Apr 15, 2025",
    category: "admission",
  },
  {
    icon: "fa-solid fa-pills",
    title: "Prescription — Atorvastatin",
    description: "20 mg daily. For cholesterol management.",
    doctor: "Dr. Michael Park",
    timestamp: "Apr 10, 2025",
    category: "prescription",
  },
  {
    icon: "fa-solid fa-calendar-check",
    title: "Hypertension Diagnosis Consultation",
    description:
      "Confirmed hypertension. Treatment plan initiated with lifestyle changes and medication.",
    doctor: "Dr. Michael Park",
    timestamp: "Apr 3, 2025",
    category: "appointment",
  },
  {
    icon: "fa-solid fa-file-medical",
    title: "Complete Blood Count Results",
    description:
      "All values within normal range. Hemoglobin: 14.2 g/dL. WBC: normal.",
    doctor: "City General Lab",
    timestamp: "Mar 28, 2025",
    category: "report",
  },
  {
    icon: "fa-solid fa-credit-card",
    title: "Payment — Insurance Co-pay",
    description: "March consultation co-pay processed.",
    doctor: "Billing Department",
    timestamp: "Mar 20, 2025",
    category: "billing",
  },
  {
    icon: "fa-solid fa-calendar-check",
    title: "First Consultation — General Check-up",
    description:
      "Comprehensive health assessment. Recommended follow-up tests.",
    doctor: "Dr. Sarah Chen",
    timestamp: "Mar 10, 2025",
    category: "appointment",
  },
];

export default function HealthTimeline() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const metrics = [
    { label: "Total Consultations", value: "12", icon: "fa-solid fa-calendar-check" },
    { label: "Reports Generated", value: "8", icon: "fa-solid fa-file-lines" },
    { label: "Treatments Completed", value: "4", icon: "fa-solid fa-arrows-rotate" },
    { label: "Years of History", value: "2", icon: "fa-solid fa-calendar-days" },
  ];

  const filteredEvents = timelineEvents.filter((event) => {
    const matchesFilter =
      activeFilter === "all" || event.category === activeFilter;
    const matchesSearch =
      !searchQuery ||
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (event.doctor &&
        event.doctor.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        title="Health Timeline"
        description="Your complete healthcare history in chronological order"
      />

      {/* Summary metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-xl border border-[#eef2f6] bg-white p-4"
          >
            <div className="flex items-center gap-3">
              <span className={`text-lg ${m.icon}`}></span>
              <div>
                <p className="text-xl font-bold text-[#1a2a3a]">{m.value}</p>
                <p className="text-[10px] text-[#6b7f94] uppercase tracking-wider">
                  {m.label}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[#6b7f94]">
          🔍
        </span>
        <input
          type="text"
          placeholder="Search your health timeline..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-xl border border-[#d0dbe8] bg-white py-3 pl-10 pr-4 text-sm text-[#1a2a3a] placeholder:text-[#6b7f94] focus:outline-none focus:ring-2 focus:ring-[#0b3b5c]/20 focus:border-[#0b3b5c] transition-all"
        />
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
              activeFilter === f.value
                ? "bg-[#0b3b5c] text-white shadow-md"
                : "bg-white border border-[#eef2f6] text-[#4a5b6e] hover:bg-[#f0f4f9]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Timeline events */}
      <div className="rounded-2xl border border-[#eef2f6] bg-white shadow-sm">
        <div className="relative px-4 sm:px-6 py-4">
          {/* Vertical line */}
          <div className="absolute left-[29px] sm:left-[33px] top-0 bottom-0 w-0.5 bg-[#eef2f6]" />

          <div className="space-y-1 relative">
            {filteredEvents.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <span className="text-3xl mb-3">🔍</span>
                <p className="text-sm font-medium text-[#1a2a3a]">
                  No events found
                </p>
                <p className="text-xs text-[#6b7f94] mt-1">
                  Try adjusting your search or filter
                </p>
              </div>
            ) : (
              filteredEvents.map((event, idx) => (
                <TimelineEventCard key={idx} {...event} />
              ))
            )}
          </div>
        </div>

        {filteredEvents.length > 0 && (
          <div className="border-t border-[#eef2f6] px-6 py-4 text-center">
            <p className="text-xs text-[#6b7f94]">
              Showing {filteredEvents.length} of {timelineEvents.length} events
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
