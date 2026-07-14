"use client";

import { useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import TimelineEventCard from "@/components/patient/TimelineEventCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchInput } from "@/components/ui/input";
import { History, Search } from "lucide-react";

const filters = [
  { label: "All Events", value: "all" },
  { label: "Appointments", value: "appointment" },
  { label: "Reports", value: "report" },
  { label: "Treatments", value: "treatment" },
  { label: "Prescriptions", value: "prescription" },
  { label: "Billing", value: "billing" },
];

const timelineEvents = [
  { icon: "📅", title: "Annual Physical Exam", description: "Comprehensive check-up with Dr. Sarah Chen. Blood work and vitals taken.", doctor: "Dr. Sarah Chen", timestamp: "Today, 10:00 AM", category: "appointment" },
  { icon: "📄", title: "Lipid Panel Results", description: "Cholesterol: 185 mg/dL. LDL: 98 mg/dL. HDL: 52 mg/dL. Triglycerides: normal.", doctor: "Dr. Sarah Chen", timestamp: "Jun 2, 2025", category: "report" },
  { icon: "💊", title: "Prescription Refill — Lisinopril", description: "10 mg daily. 90-day supply refilled.", doctor: "Dr. Michael Park", timestamp: "May 28, 2025", category: "prescription" },
  { icon: "📅", title: "Cardiology Follow-up", description: "Hypertension management review. Blood pressure controlled at 118/76.", doctor: "Dr. Michael Park", timestamp: "May 20, 2025", category: "appointment" },
  { icon: "🔬", title: "Chest X-Ray Completed", description: "No acute cardiopulmonary abnormality. Clear lung fields.", doctor: "City General Radiology", timestamp: "May 15, 2025", category: "report" },
  { icon: "🦵", title: "Physical Therapy Session 4", description: "Knee rehabilitation. Range of motion improving. New exercises introduced.", doctor: "Dr. Anna Rivera", timestamp: "May 12, 2025", category: "treatment" },
  { icon: "💊", title: "New Prescription — Metformin", description: "500 mg twice daily with meals. For Type 2 Diabetes management.", doctor: "Dr. Sarah Chen", timestamp: "May 8, 2025", category: "prescription" },
  { icon: "💳", title: "Payment — Lab Services", description: "Blood work panel. Insurance applied. Balance: $45.00", doctor: "City General Billing", timestamp: "May 5, 2025", category: "billing" },
  { icon: "📅", title: "Follow-up: Diabetes Care", description: "Initial diabetes management consultation. HbA1c: 7.2%. Treatment plan established.", doctor: "Dr. Sarah Chen", timestamp: "Apr 28, 2025", category: "appointment" },
  { icon: "🔄", title: "Treatment Plan Updated", description: "Added Metformin to medication regimen. Dietary changes discussed.", doctor: "Dr. Sarah Chen", timestamp: "Apr 25, 2025", category: "treatment" },
  { icon: "🔬", title: "HbA1c Lab Results", description: "7.2% — Above target range. Lifestyle modifications recommended.", doctor: "City General Lab", timestamp: "Apr 22, 2025", category: "report" },
  { icon: "🏥", title: "Outpatient Admission — Cardiac Monitoring", description: "24-hour Holter monitor fitted. Returned following day.", doctor: "Dr. Michael Park", timestamp: "Apr 15, 2025", category: "admission" },
  { icon: "💊", title: "Prescription — Atorvastatin", description: "20 mg daily. For cholesterol management.", doctor: "Dr. Michael Park", timestamp: "Apr 10, 2025", category: "prescription" },
  { icon: "📅", title: "Hypertension Diagnosis Consultation", description: "Confirmed hypertension. Treatment plan initiated with lifestyle changes and medication.", doctor: "Dr. Michael Park", timestamp: "Apr 3, 2025", category: "appointment" },
  { icon: "🔬", title: "Complete Blood Count Results", description: "All values within normal range. Hemoglobin: 14.2 g/dL. WBC: normal.", doctor: "City General Lab", timestamp: "Mar 28, 2025", category: "report" },
  { icon: "💳", title: "Payment — Insurance Co-pay", description: "March consultation co-pay processed.", doctor: "Billing Department", timestamp: "Mar 20, 2025", category: "billing" },
  { icon: "📅", title: "First Consultation — General Check-up", description: "Comprehensive health assessment. Recommended follow-up tests.", doctor: "Dr. Sarah Chen", timestamp: "Mar 10, 2025", category: "appointment" },
];

export default function HealthTimeline() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const metrics = [
    { label: "Total Consultations", value: "12", icon: "📅" },
    { label: "Reports Generated", value: "8", icon: "📄" },
    { label: "Treatments Completed", value: "4", icon: "🔄" },
    { label: "Years of History", value: "2", icon: "📆" },
  ];

  const filteredEvents = timelineEvents.filter((event) => {
    const matchesFilter = activeFilter === "all" || event.category === activeFilter;
    const matchesSearch =
      !searchQuery ||
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (event.doctor && event.doctor.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Health Timeline" description="Your complete healthcare history in chronological order" icon={<History />} />

      {/* Summary metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {metrics.map((m) => (
          <SummaryMetricCard key={m.label} label={m.label} value={m.value} icon={m.icon} />
        ))}
      </div>

      {/* Search */}
      <div className="mb-4">
        <SearchInput
          placeholder="Search your health timeline..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={() => setSearchQuery("")}
          className="h-12 rounded-xl text-sm"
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
                ? "bg-primary text-on-primary shadow-md"
                : "bg-card border border-border text-text-secondary hover:bg-surface-subtle"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Timeline events */}
      <div className="rounded-2xl border border-border bg-card shadow-sm">
        <div className="relative px-4 sm:px-6 py-4">
          {/* Vertical line */}
          <div className="absolute left-[29px] sm:left-[33px] top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-1 relative">
            {filteredEvents.length === 0 ? (
              <EmptyState
                icon={<Search className="h-8 w-8" />}
                title="No events found"
                description="Try adjusting your search or filter."
                size="sm"
              />
            ) : (
              filteredEvents.map((event, idx) => (
                <TimelineEventCard key={idx} {...event} />
              ))
            )}
          </div>
        </div>

        {filteredEvents.length > 0 && (
          <div className="border-t border-border px-6 py-4 text-center">
            <p className="text-xs text-text-muted">
              Showing {filteredEvents.length} of {timelineEvents.length} events
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
