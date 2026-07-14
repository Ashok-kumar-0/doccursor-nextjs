"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import SectionCard from "@/components/patient/SectionCard";
import DoctorSummaryCard from "@/components/patient/DoctorSummaryCard";
import FollowUpCard from "@/components/patient/FollowUpCard";
import AppointmentStatusBadge from "@/components/patient/AppointmentStatusBadge";

const appointmentData: Record<string, {
  doctor: string;
  specialty: string;
  location: string;
  date: string;
  time: string;
  type: string;
  status: string;
  notes: string;
}> = {
  "apt-001": {
    doctor: "Dr. Sarah Chen",
    specialty: "Internal Medicine",
    location: "City Medical Center · Suite 210",
    date: "June 13, 2025",
    time: "10:00 AM",
    type: "Annual Physical Exam",
    status: "Confirmed",
    notes:
      "Annual comprehensive physical examination including vitals, blood work, and general health assessment. Please bring a list of current medications and any health concerns you'd like to discuss.\n\nRecommended fasting for 10-12 hours prior to blood draw.",
  },
};

const appointmentTimeline = [
  { label: "Booked", date: "May 28, 2025", completed: true },
  { label: "Confirmed", date: "May 29, 2025", completed: true },
  { label: "Consultation", date: "Jun 13, 2025", completed: false, current: true },
  { label: "Follow-Up", date: "TBD", completed: false },
];

const relatedReports = [
  { name: "Complete Blood Count", date: "Jun 2, 2025", status: "Reviewed", doctor: "Dr. Sarah Chen" },
  { name: "Lipid Panel", date: "May 28, 2025", status: "Ready", doctor: "Dr. Sarah Chen" },
  { name: "Comprehensive Metabolic Panel", date: "May 28, 2025", status: "Pending", doctor: "Dr. Sarah Chen" },
];

const prescriptions = [
  { name: "Lisinopril", dosage: "10 mg", schedule: "Once daily", doctor: "Dr. Michael Park" },
  { name: "Metformin", dosage: "500 mg", schedule: "Twice daily with meals", doctor: "Dr. Sarah Chen" },
  { name: "Atorvastatin", dosage: "20 mg", schedule: "Once daily at bedtime", doctor: "Dr. Michael Park" },
];

const followUps = [
  {
    title: "Schedule Follow-Up Appointment",
    description: "Book a follow-up with Dr. Chen within 2 weeks to review lab results.",
    urgency: "medium" as const,
    action: "Book Now",
  },
  {
    title: "Blood Work — Fasting Required",
    description: "Complete fasting blood work 1 day before your appointment.",
    urgency: "high" as const,
    action: "View Instructions",
  },
  {
    title: "Medication Review",
    description: "Bring updated medication list. Include any over-the-counter supplements.",
    urgency: "low" as const,
    action: "Prepare List",
  },
];

export default function AppointmentDetail() {
  const params = useParams();
  const id = params.id as string;
  const apt = appointmentData[id] || appointmentData["apt-001"];

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Back link */}
      <Link
        href="/patient/appointments"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"
      >
        <span>←</span>
        <span>Back to Appointments</span>
      </Link>

      {/* Appointment Summary Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl mb-6">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-card/5" />
        <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-card/5" />

        <div className="relative">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Appointment</span>
                <AppointmentStatusBadge status={apt.status} className="bg-emerald-400/20 text-emerald-300 border-emerald-400/30" />
              </div>
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">{apt.type}</h1>
              <p className="mt-1 text-on-primary/70 text-sm">{apt.doctor} · {apt.specialty}</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Date</p>
              <p className="text-sm font-semibold mt-0.5">{apt.date}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Time</p>
              <p className="text-sm font-semibold mt-0.5">{apt.time}</p>
            </div>
            <div className="col-span-2">
              <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Location</p>
              <p className="text-sm font-semibold mt-0.5 truncate">{apt.location}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button className="rounded-xl bg-card/20 backdrop-blur-sm px-5 py-2.5 text-sm font-medium text-on-primary hover:bg-card/30 transition-colors">
              Reschedule
            </button>
            <button className="rounded-xl bg-card px-5 py-2.5 text-sm font-medium text-primary hover:bg-card/90 transition-colors shadow-md">
              Cancel Appointment
            </button>
            <button className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-medium text-on-primary hover:bg-emerald-600 transition-colors shadow-md">
              Add to Calendar
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column — Timeline + Notes + Reports */}
        <div className="lg:col-span-2 space-y-6">
          {/* Appointment Timeline */}
          <SectionCard title="Appointment Timeline" subtitle="Journey of this visit">
            <div className="space-y-0">
              {appointmentTimeline.map((step, idx) => (
                <div key={idx} className="relative flex items-start gap-4 pb-5 last:pb-0">
                  {idx < appointmentTimeline.length - 1 && (
                    <div className="absolute left-[15px] top-7 bottom-0 w-0.5 bg-border" />
                  )}
                  <div
                    className={`relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                      step.completed
                        ? "bg-emerald-500 border-emerald-500"
                        : step.current
                        ? "bg-primary border-primary ring-4 ring-primary/10"
                        : "bg-card border-border-strong"
                    }`}
                  >
                    {step.completed ? (
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : step.current ? (
                      <span className="h-2.5 w-2.5 rounded-full bg-card" />
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-border-strong" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 pt-0.5">
                    <p
                      className={`text-sm font-semibold ${
                        step.completed
                          ? "text-emerald-700"
                          : step.current
                          ? "text-text-primary"
                          : "text-text-muted"
                      }`}
                    >
                      {step.label}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Consultation Notes */}
          <SectionCard title="Consultation Notes" subtitle="Details for this visit">
            <div className="rounded-xl bg-card-muted border border-border p-4">
              {apt.notes.split("\n\n").map((para, idx) => (
                <p key={idx} className="text-sm text-text-secondary leading-relaxed mb-3 last:mb-0">
                  {para}
                </p>
              ))}
            </div>
          </SectionCard>

          {/* Related Reports */}
          <SectionCard title="Related Reports" subtitle="Reports connected to this appointment">
            <div className="space-y-3">
              {relatedReports.map((report) => (
                <div
                  key={report.name}
                  className="flex items-center gap-3 rounded-xl border border-border p-3 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-base">
                    📄
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary">{report.name}</p>
                    <p className="text-xs text-text-muted">{report.date} · {report.doctor}</p>
                  </div>
                  <span
                    className={`flex-shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                      report.status === "Reviewed"
                        ? "bg-emerald-100 text-emerald-700"
                        : report.status === "Ready"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {report.status}
                  </span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Right column — Doctor + Prescriptions + Follow-ups */}
        <div className="space-y-6">
          {/* Doctor Information */}
          <DoctorSummaryCard
            name={apt.doctor}
            specialty={apt.specialty}
            experience="12 years"
            education="Johns Hopkins University"
            phone="(555) 234-5678"
            email="sarah.chen@healthhub.com"
          />

          {/* Prescriptions */}
          <SectionCard title="Prescriptions" subtitle="Active medications">
            <div className="space-y-3">
              {prescriptions.map((rx) => (
                <div
                  key={rx.name}
                  className="flex items-start gap-3 rounded-xl border border-border p-3"
                >
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-sm">
                    💊
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary">{rx.name}</p>
                    <p className="text-xs text-text-muted">{rx.dosage} · {rx.schedule}</p>
                    <p className="text-[10px] text-primary mt-0.5 font-medium">{rx.doctor}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Follow-Up Actions */}
          <SectionCard title="Follow-Up Actions" subtitle="What to do next">
            <div className="space-y-3">
              {followUps.map((item) => (
                <FollowUpCard key={item.title} {...item} />
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
