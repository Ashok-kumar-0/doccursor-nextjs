"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import SectionCard from "@/components/patient/SectionCard";
import MedicationItemCard from "@/components/patient/MedicationItemCard";
import RefillCard from "@/components/patient/RefillCard";
import RelatedRecordCard from "@/components/patient/RelatedRecordCard";

const prescriptionData: Record<string, {
  id: string;
  doctor: string;
  issueDate: string;
  duration: string;
  purpose: string;
  status: string;
  treatmentInstructions: string;
  medications: { name: string; dosage: string; schedule: string; instructions: string }[];
  refills: { medication: string; refillsRemaining: number; lastFilled: string; nextRefillDate: string; status: "available" | "due" | "expired" }[];
}> = {
  "rx-001": {
    id: "RX-2025-001",
    doctor: "Dr. Sarah Chen",
    issueDate: "May 8, 2025",
    duration: "90 days",
    purpose: "Type 2 Diabetes Management",
    status: "Active",
    treatmentInstructions: "Take Metformin with meals to reduce gastrointestinal side effects. Monitor blood glucose levels daily. Maintain a consistent carbohydrate intake. Follow up with HbA1c test in 3 months. Report any signs of hypoglycemia (dizziness, sweating, confusion) immediately.",
    medications: [
      {
        name: "Metformin",
        dosage: "500 mg",
        schedule: "Twice daily",
        instructions: "Take one tablet with breakfast and one with dinner. Swallow whole with water. Do not crush or chew.",
      },
    ],
    refills: [
      {
        medication: "Metformin 500 mg",
        refillsRemaining: 2,
        lastFilled: "May 8, 2025",
        nextRefillDate: "August 8, 2025",
        status: "available",
      },
    ],
  },
  "rx-002": {
    id: "RX-2025-002",
    doctor: "Dr. Michael Park",
    issueDate: "Apr 10, 2025",
    duration: "90 days",
    purpose: "Cholesterol Management",
    status: "Active",
    treatmentInstructions: "Take Atorvastatin at bedtime for optimal cholesterol synthesis inhibition. Avoid grapefruit and grapefruit juice as it may increase side effects. Follow a heart-healthy diet low in saturated fats. Repeat lipid panel in 6 months.",
    medications: [
      {
        name: "Atorvastatin",
        dosage: "20 mg",
        schedule: "Once daily at bedtime",
        instructions: "Take one tablet at the same time each evening. Can be taken with or without food. Do not consume grapefruit products.",
      },
    ],
    refills: [
      {
        medication: "Atorvastatin 20 mg",
        refillsRemaining: 1,
        lastFilled: "Apr 10, 2025",
        nextRefillDate: "July 10, 2025",
        status: "available",
      },
    ],
  },
  "rx-003": {
    id: "RX-2025-003",
    doctor: "Dr. Michael Park",
    issueDate: "Apr 3, 2025",
    duration: "90 days",
    purpose: "Hypertension Control",
    status: "Active",
    treatmentInstructions: "Take Lisinopril in the morning to manage blood pressure throughout the day. Monitor blood pressure weekly and log readings. Reduce sodium intake to less than 2,000 mg daily. Follow up with Dr. Park in 3 months.",
    medications: [
      {
        name: "Lisinopril",
        dosage: "10 mg",
        schedule: "Once daily in the morning",
        instructions: "Take one tablet daily. May cause dizziness initially — avoid driving until you know how it affects you. Stay hydrated.",
      },
    ],
    refills: [
      {
        medication: "Lisinopril 10 mg",
        refillsRemaining: 2,
        lastFilled: "Apr 3, 2025",
        nextRefillDate: "July 3, 2025",
        status: "available",
      },
    ],
  },
};

const relatedAppointments = [
  { title: "Follow-up: Diabetes Care", type: "Appointment", date: "Jun 24, 2025", href: "/patient/appointments/apt-002", icon: "📅" },
  { title: "Annual Physical Exam", type: "Appointment", date: "Jun 13, 2025", href: "/patient/appointments/apt-001", icon: "📅" },
];

const relatedReports = [
  { title: "HbA1c Lab Results", type: "Lab Report", date: "Apr 22, 2025", href: "/patient/reports/rpt-005", icon: "🔬" },
  { title: "Complete Blood Count", type: "Lab Report", date: "Jun 2, 2025", href: "/patient/reports/rpt-001", icon: "🩸" },
];

export default function PrescriptionDetail() {
  const params = useParams();
  const id = params.id as string;
  const rx = prescriptionData[id] || prescriptionData["rx-001"];

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Link
        href="/patient/prescriptions"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"
      >
        <span>←</span>
        <span>Back to Prescriptions</span>
      </Link>

      {/* Prescription Summary Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl mb-6">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-card/5" />
        <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-card/5" />
        <div className="relative">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-card/15 text-2xl">
              💊
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Prescription</span>
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-400/30">
                  {rx.status}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">{rx.purpose}</h1>
              <p className="mt-1 text-on-primary/70 text-sm">{rx.doctor} · Issued {rx.issueDate}</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Prescription ID</p>
              <p className="text-sm font-semibold mt-0.5">{rx.id}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Issued</p>
              <p className="text-sm font-semibold mt-0.5">{rx.issueDate}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Duration</p>
              <p className="text-sm font-semibold mt-0.5">{rx.duration}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Medications</p>
              <p className="text-sm font-semibold mt-0.5">{rx.medications.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Medication List */}
          <SectionCard title="Medications" subtitle="Prescribed medicines">
            <div className="space-y-3">
              {rx.medications.map((med) => (
                <MedicationItemCard key={med.name} {...med} />
              ))}
            </div>
          </SectionCard>

          {/* Treatment Instructions */}
          <SectionCard title="Treatment Instructions" subtitle="How to take your medication">
            <div className="rounded-xl bg-card-muted border border-border p-4">
              <div className="flex items-start gap-2 mb-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-on-primary text-[10px]">!</span>
                <p className="text-xs font-semibold text-text-primary">Follow these guidelines carefully</p>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{rx.treatmentInstructions}</p>
            </div>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          <div className="space-y-2">
            <button className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-on-primary hover:bg-primary-hover transition-colors shadow-md">
              Download Prescription
            </button>
            <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
              Request Refill
            </button>
            <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
              Set Reminder
            </button>
          </div>

          {/* Refill Information */}
          <SectionCard title="Refill Information" subtitle="Refill status and schedule">
            <div className="space-y-3">
              {rx.refills.map((refill) => (
                <RefillCard key={refill.medication} {...refill} />
              ))}
            </div>
          </SectionCard>

          {/* Related Appointment */}
          <SectionCard title="Related Appointment" subtitle="Visit linked to this prescription">
            <div className="space-y-2">
              {relatedAppointments.map((apt) => (
                <RelatedRecordCard key={apt.title} {...apt} />
              ))}
            </div>
          </SectionCard>

          {/* Related Reports */}
          <SectionCard title="Related Reports" subtitle="Diagnostics connected to this prescription">
            <div className="space-y-2">
              {relatedReports.map((r) => (
                <RelatedRecordCard key={r.title} {...r} />
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
