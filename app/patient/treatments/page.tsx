"use client";

import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import TreatmentCard from "@/components/patient/TreatmentCardV2";
import TreatmentMilestoneCard from "@/components/patient/TreatmentMilestoneCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";

const treatments = [
  { id: "trt-001", name: "Diabetes Management", doctor: "Dr. Sarah Chen", startDate: "Apr 1, 2025", currentStage: "Medication Optimization", progress: 75, status: "active" as const, icon: "fa-solid fa-syringe" },
  { id: "trt-002", name: "Cardiac Rehabilitation", doctor: "Dr. Michael Park", startDate: "Apr 15, 2025", currentStage: "Monitoring Phase", progress: 45, status: "active" as const, icon: "fa-solid fa-heart-pulse" },
  { id: "trt-003", name: "Knee Physiotherapy", doctor: "Dr. Anna Rivera", startDate: "May 1, 2025", currentStage: "Strength Building", progress: 30, status: "active" as const, icon: "fa-solid fa-dumbbell" },
  { id: "trt-004", name: "Nutrition Counseling", doctor: "Dr. Emily Torres", startDate: "Jul 15, 2025", currentStage: "Initial Assessment", progress: 0, status: "scheduled" as const, icon: "fa-solid fa-bowl-food" },
  { id: "trt-005", name: "Post-Surgery Recovery", doctor: "Dr. Lisa Wong", startDate: "Jan 10, 2025", currentStage: "Full Recovery", progress: 100, status: "completed" as const, icon: "fa-solid fa-kit-medical" },
  { id: "trt-006", name: "Antibiotic Therapy", doctor: "Dr. Sarah Chen", startDate: "Mar 1, 2025", currentStage: "Course Completed", progress: 100, status: "completed" as const, icon: "fa-solid fa-capsules" },
];

const allMilestones = [
  { title: "Follow-up: Diabetes Review", date: "Jun 24, 2025", status: "in-progress" as const, description: "Review HbA1c results and adjust medication plan with Dr. Chen." },
  { title: "Cardiac Stress Test", date: "Jul 5, 2025", status: "upcoming" as const, description: "Evaluate heart function under physical stress." },
  { title: "PT Session 6 — Milestone", date: "Jul 8, 2025", status: "upcoming" as const, description: "Target: increase knee range of motion to 120 degrees." },
  { title: "Nutrition Initial Consult", date: "Jul 15, 2025", status: "upcoming" as const, description: "First session with Dr. Torres for dietary planning." },
];

const recentEvents = [
  { title: "Diabetes Treatment Started", date: "Apr 1, 2025", status: "completed" as const, description: "Initiated Metformin and lifestyle modification plan." },
  { title: "New Medication Added", date: "May 8, 2025", status: "completed" as const, description: "Metformin 500mg added to diabetes management protocol." },
  { title: "Cardiac Rehab Phase 2 Started", date: "May 20, 2025", status: "completed" as const, description: "Transitioned from monitoring to active rehabilitation." },
  { title: "PT Mobility Assessment", date: "Jun 8, 2025", status: "completed" as const, description: "Knee range of motion improved to 95 degrees. Exercises updated." },
];

export default function Treatments() {
  const active = treatments.filter((t) => t.status === "active");
  const completed = treatments.filter((t) => t.status === "completed");
  const scheduled = treatments.filter((t) => t.status === "scheduled");

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Treatments" description="Your active care programs and recovery progress" />

      {/* Overview Hero Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Active Treatments", value: active.length, icon: "fa-solid fa-heart-pulse", color: "text-[#0b3b5c]" },
          { label: "Completed", value: completed.length, icon: "fa-solid fa-circle-check", color: "text-emerald-600" },
          { label: "Scheduled", value: scheduled.length, icon: "fa-solid fa-calendar-days", color: "text-amber-600" },
          { label: "Upcoming Milestones", value: allMilestones.length, icon: "fa-solid fa-flag-checkered", color: "text-blue-600" },
        ].map((m) => (
          <SummaryMetricCard key={m.label} label={m.label} value={m.value} icon={m.icon} color={m.color} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main — Treatments */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Treatments */}
          <SectionCard title="Active Treatments" subtitle={`${active.length} programs in progress`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {active.map((t) => (
                <TreatmentCard key={t.id} {...t} />
              ))}
            </div>
          </SectionCard>

          {/* Other Treatments (scheduled + completed) */}
          <SectionCard title="All Treatments" subtitle="Complete treatment history">
            <div className="space-y-3">
              {treatments.map((t) => (
                <Link
                  key={t.id}
                  href={`/patient/treatments/${t.id}`}
                  className="flex items-center gap-4 rounded-xl border border-[#eef2f6] p-4 hover:shadow-md transition-all group"
                >
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#f0f4f9] text-lg group-hover:bg-[#e8f0fe] transition-colors">
                    <i className={`text-xl flex-shrink-0 ${t.icon}`}></i>
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors">{t.name}</p>
                    <p className="text-xs text-[#6b7f94]">{t.doctor} · {t.startDate}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-16 rounded-full bg-[#eef2f6] overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-[#0b3b5c] to-[#2a7aaa]" style={{ width: `${t.progress}%` }} />
                    </div>
                    <span className={`text-[10px] font-medium uppercase ${
                      t.status === "active" ? "text-emerald-600" :
                      t.status === "completed" ? "text-blue-600" : "text-purple-600"
                    }`}>{t.status}</span>
                    <span className="text-xs text-[#6b7f94] group-hover:text-[#0b3b5c] transition-colors">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </SectionCard>

          {/* Treatment Timeline Preview */}
          <SectionCard title="Treatment Timeline" subtitle="Recent treatment events">
            <div className="space-y-0">
              {recentEvents.map((evt, idx) => (
                <TreatmentMilestoneCard key={idx} {...evt} />
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Milestones */}
          <SectionCard title="Upcoming Milestones" subtitle="What's next in your care">
            <div className="space-y-3">
              {allMilestones.map((m) => (
                <TreatmentMilestoneCard key={m.title} {...m} />
              ))}
            </div>
          </SectionCard>

          {/* Care Team Snapshot */}
          <SectionCard title="Your Care Team" subtitle="Providers involved">
            <div className="space-y-2">
              {[
                { name: "Dr. Sarah Chen", role: "Primary Care", icon: "👩‍⚕️" },
                { name: "Dr. Michael Park", role: "Cardiologist", icon: "👨‍⚕️" },
                { name: "Dr. Anna Rivera", role: "Physical Therapist", icon: "👩‍⚕️" },
                { name: "Dr. Emily Torres", role: "Nutritionist", icon: "👩‍⚕️" },
              ].map((p) => (
                <div key={p.name} className="flex items-center gap-3 rounded-xl border border-[#eef2f6] p-3">
                  <span className="text-lg">{p.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-[#1a2a3a]">{p.name}</p>
                    <p className="text-xs text-[#6b7f94]">{p.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
