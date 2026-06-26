"use client";

import HealthScoreCard from "@/components/patient/HealthScoreCard";
import MetricCard from "@/components/patient/MetricCard";
import SectionCard from "@/components/patient/SectionCard";
import ActionCard from "@/components/patient/ActionCard";
import TimelineCard from "@/components/patient/TimelineCard";
import ReportCard from "@/components/patient/ReportCard";
import TreatmentCard from "@/components/patient/TreatmentCard";
import MedicationCard from "@/components/patient/MedicationCard";

const quickActions = [
  { icon: "fa-solid fa-calendar", label: "Book Appointment", description: "Schedule a visit" },
  { icon: "fa-solid fa-cloud-arrow-up", label: "Upload Report", description: "Lab or imaging results" },
  { icon: "fa-solid fa-capsules", label: "View Prescriptions", description: "Current medications" },
  { icon: "fa-solid fa-file-prescription", label: "Medical Records", description: "Your health history" },
  { icon: "fa-solid fa-credit-card", label: "Pay Bill", description: "Make a payment" },
  { icon: "fa-solid fa-comment-medical", label: "Contact Doctor", description: "Send a message" },
];

const vitals = [
  { label: "Blood Pressure", value: "118/76", unit: "mmHg", status: "normal" as const, trend: "stable" as const, trendLabel: "Normal range" },
  { label: "Heart Rate", value: "72", unit: "bpm", status: "normal" as const, trend: "down" as const, trendLabel: "Lower than last week" },
  { label: "Weight", value: "154", unit: "lbs", status: "normal" as const, trend: "up" as const, trendLabel: "+1.2 lbs" },
  { label: "BMI", value: "22.4", unit: "kg/m²", status: "normal" as const, trend: "stable" as const, trendLabel: "Healthy range" },
  { label: "Blood Sugar", value: "95", unit: "mg/dL", status: "normal" as const, trend: "stable" as const, trendLabel: "Fasting" },
];

const upcomingEvents = [
  { date: "Tomorrow, 10:00 AM", title: "Annual Physical Exam", description: "Dr. Sarah Chen · General Medicine", type: "appointment" as const },
  { date: "Fri, Jun 14", title: "Blood Work — Lipid Panel", description: "Fast for 10-12 hours before", type: "test" as const },
  { date: "Mon, Jun 24", title: "Follow-up: Hypertension", description: "Dr. Michael Park · Cardiology", type: "followup" as const },
  { date: "Jul 8", title: "Physical Therapy — Session 6", description: "Knee rehabilitation milestone", type: "milestone" as const },
];

const reports = [
  { type: "Complete Blood Count", date: "Jun 2, 2025", status: "reviewed" as const, summary: "All values within normal range. Hemoglobin: 14.2 g/dL.", doctor: "Dr. Sarah Chen" },
  { type: "Lipid Panel", date: "May 28, 2025", status: "ready" as const, summary: "Cholesterol: 185 mg/dL. LDL: 98 mg/dL. HDL: 52 mg/dL.", doctor: "Dr. Michael Park" },
  { type: "Chest X-Ray", date: "May 15, 2025", status: "ready" as const, summary: "No acute cardiopulmonary abnormality. Clear lung fields.", doctor: "Dr. Lisa Wong" },
  { type: "Urinalysis", date: "May 10, 2025", status: "pending" as const, summary: "Results pending review. Expected within 48 hours.", doctor: "Dr. Sarah Chen" },
];

const treatments = [
  { name: "Hypertension Management", progress: 65, nextMilestone: "Blood pressure check-up", doctor: "Dr. Michael Park" },
  { name: "Physical Therapy — Knee", progress: 40, nextMilestone: "Increase range of motion to 120°", doctor: "Dr. Anna Rivera" },
  { name: "Diabetes Prevention Program", progress: 25, nextMilestone: "Week 4 nutrition workshop", doctor: "Dr. James Carter" },
];

const medications = [
  { name: "Lisinopril", dosage: "10 mg", time: "8:00 AM", taken: true },
  { name: "Metformin", dosage: "500 mg", time: "12:00 PM", taken: false },
  { name: "Atorvastatin", dosage: "20 mg", time: "9:00 PM", taken: false },
  { name: "Vitamin D", dosage: "2000 IU", time: "8:00 AM", taken: true },
];

const messages = [
  { sender: "Dr. Sarah Chen", role: "Primary Care", preview: "Your lab results look great. Let's discuss at your next appointment.", date: "2 hours ago", unread: true },
  { sender: "Dr. Michael Park", role: "Cardiology", preview: "Reminder: Please complete the 24-hour Holter monitor recording.", date: "Yesterday", unread: false },
  { sender: "City General Hospital", role: "Billing Dept", preview: "Your statement for May 2025 is now available online.", date: "3 days ago", unread: false },
];

export default function PatientDashboard() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {/* 1. Welcome Hero */}
      <HealthScoreCard
        score={87}
        trend="improving"
        patientName="Jane Doe"
        message="You're doing great! Your health metrics have improved over the past month. Keep up the healthy habits."
      />

      {/* 2. Quick Actions */}
      <SectionCard title="Quick Actions" subtitle="Common tasks" className="mt-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map((action) => (
            <ActionCard key={action.label} {...action} />
          ))}
        </div>
      </SectionCard>

      {/* 3. Health Snapshot */}
      <SectionCard title="Health Snapshot" subtitle="Your key vitals" className="mt-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {vitals.map((v) => (
            <MetricCard key={v.label} {...v} />
          ))}
        </div>
      </SectionCard>

      {/* 4 + 5 + 6 — Three column section on large screens */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 4. Upcoming Care */}
        <SectionCard title="Upcoming Care" subtitle="What's next">
          <TimelineCard events={upcomingEvents} />
        </SectionCard>

        {/* 5. Recent Reports */}
        <SectionCard title="Recent Reports" subtitle="Latest results">
          <div className="space-y-3">
            {reports.map((r) => (
              <ReportCard key={r.type} {...r} />
            ))}
          </div>
        </SectionCard>

        {/* 6. Active Treatments */}
        <SectionCard title="Active Treatments" subtitle="Current programs">
          <div className="space-y-3">
            {treatments.map((t) => (
              <TreatmentCard key={t.name} {...t} />
            ))}
          </div>
        </SectionCard>
      </div>

      {/* 7 + 8 — Two column on large screens */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 7. Medication Reminders */}
        <SectionCard title="Medication Reminders" subtitle="Today's schedule">
          <div className="space-y-3">
            {medications.map((m) => (
              <MedicationCard key={m.name} {...m} />
            ))}
          </div>
        </SectionCard>

        {/* 8. Messages Preview */}
        <SectionCard title="Messages" subtitle="Recent communications" action={
          <button className="text-xs font-medium text-[#0b3b5c] hover:underline">View all</button>
        }>
          <div className="space-y-2">
            {messages.map((msg) => (
              <div
                key={msg.sender}
                className="flex items-start gap-3 rounded-xl border border-[#eef2f6] p-3 hover:bg-[#fafcff] transition-colors cursor-pointer"
              >
                <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  msg.unread ? "bg-[#0b3b5c] text-white" : "bg-[#f0f4f9] text-[#4a5b6e]"
                }`}>
                  {msg.sender.split(" ").map((s) => s[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm ${msg.unread ? "font-semibold text-[#1a2a3a]" : "font-medium text-[#4a5b6e]"}`}>
                      {msg.sender}
                    </p>
                    {msg.unread && <span className="h-2 w-2 rounded-full bg-[#0b3b5c]" />}
                    <span className="ml-auto text-[10px] text-[#6b7f94]">{msg.date}</span>
                  </div>
                  <p className="text-xs text-[#6b7f94]">{msg.role}</p>
                  <p className="mt-1 text-xs text-[#4a5b6e] line-clamp-1">{msg.preview}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
