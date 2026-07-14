"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import SectionCard from "@/components/patient/SectionCard";
import TreatmentProgressCard from "@/components/patient/TreatmentProgressCard";
import TreatmentMilestoneCard from "@/components/patient/TreatmentMilestoneCard";
import RecoveryMetricCard from "@/components/patient/RecoveryMetricCard";
import DoctorNoteCard from "@/components/patient/DoctorNoteCard";
import NextActionCard from "@/components/patient/NextActionCard";
import RelatedRecordCard from "@/components/patient/RelatedRecordCard";

const treatmentData: Record<string, {
  name: string;
  doctor: string;
  department: string;
  startDate: string;
  status: string;
  progress: number;
  icon: string;
  purpose: string;
  diagnosis: string;
  expectedOutcome: string;
  estimatedDuration: string;
  stages: { label: string; status: "completed" | "current" | "upcoming"; date?: string }[];
  milestones: { title: string; date: string; status: "completed" | "in-progress" | "upcoming"; description?: string }[];
  metrics: { label: string; value: string; change: string; trend: "up" | "down" | "stable"; icon: string }[];
  doctorNotes: { doctor: string; role: string; date: string; note: string }[];
  nextActions: { title: string; description: string; action: string; urgency: "high" | "medium" | "low" }[];
}> = {
  "trt-001": {
    name: "Diabetes Management",
    doctor: "Dr. Sarah Chen",
    department: "Internal Medicine",
    startDate: "April 1, 2025",
    status: "Active",
    progress: 75,
    icon: "🩸",
    purpose: "Manage and control Type 2 Diabetes through medication, diet, and lifestyle modifications. Target HbA1c reduction to below 7.0%.",
    diagnosis: "Type 2 Diabetes Mellitus — Diagnosed March 2025. HbA1c at diagnosis: 7.2%. Fasting glucose: 126 mg/dL.",
    expectedOutcome: "Achieve and maintain HbA1c below 7.0%. Stabilize blood glucose levels. Prevent diabetes-related complications. Improve overall metabolic health.",
    estimatedDuration: "6 months (initial intensive phase) with ongoing maintenance",
    stages: [
      { label: "Initial Diagnosis & Assessment", status: "completed", date: "Mar 28, 2025" },
      { label: "Medication Plan Initiation", status: "completed", date: "Apr 1, 2025" },
      { label: "Diet & Lifestyle Modification", status: "completed", date: "Apr 15, 2025" },
      { label: "Medication Optimization", status: "current", date: "May 8, 2025" },
      { label: "Progress Assessment", status: "upcoming" },
      { label: "Long-term Maintenance", status: "upcoming" },
    ],
    milestones: [
      { title: "Initial Consultation", date: "Mar 28, 2025", status: "completed", description: "Initial diabetes diagnosis and treatment planning." },
      { title: "Medication Started", date: "Apr 1, 2025", status: "completed", description: "Metformin 500mg twice daily initiated." },
      { title: "Dietary Consultation", date: "Apr 15, 2025", status: "completed", description: "Nutrition plan established with reduced carbohydrate intake." },
      { title: "Medication Adjustment", date: "May 8, 2025", status: "completed", description: "Dosage optimized based on glucose monitoring." },
      { title: "3-Month HbA1c Review", date: "Jun 24, 2025", status: "in-progress", description: "Critical assessment of treatment effectiveness." },
      { title: "Long-term Care Plan", date: "Sep 2025", status: "upcoming", description: "Transition to maintenance phase." },
    ],
    metrics: [
      { label: "HbA1c", value: "7.2%", change: "0.0%", trend: "stable", icon: "🩸" },
      { label: "Fasting Glucose", value: "95 mg/dL", change: "31 mg/dL", trend: "down", icon: "📉" },
      { label: "Weight", value: "154 lbs", change: "-4 lbs", trend: "down", icon: "⚖️" },
      { label: "Medication Adherence", value: "94%", change: "+2%", trend: "up", icon: "✓" },
    ],
    doctorNotes: [
      {
        doctor: "Dr. Sarah Chen",
        role: "Primary Care Physician",
        date: "Jun 2, 2025",
        note: "Patient is responding well to Metformin therapy. Fasting glucose has improved from 126 mg/dL at diagnosis to 95 mg/dL. Patient reports good tolerability with no significant gastrointestinal side effects. Dietary adjustments have been effective. Recommend continuing current regimen and recheck HbA1c at the 3-month mark.",
      },
    ],
    nextActions: [
      { title: "Complete HbA1c Lab Test", description: "Required for 3-month diabetes review appointment.", action: "Schedule Lab", urgency: "high" },
      { title: "Continue Glucose Monitoring", description: "Log fasting glucose levels daily before breakfast.", action: "Log Now", urgency: "medium" },
      { title: "Review Diet Plan", description: "Follow-up with nutritionist to track dietary progress.", action: "Book Appointment", urgency: "medium" },
    ],
  },
};

const defaultTx = treatmentData["trt-001"];

export default function TreatmentDetail() {
  const params = useParams();
  const id = params.id as string;
  const tx = treatmentData[id] || defaultTx;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <Link
        href="/patient/treatments"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"
      >
        <span>←</span>
        <span>Back to Treatments</span>
      </Link>

      {/* Treatment Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl mb-6">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-card/5" />
        <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-card/5" />
        <div className="relative">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-card/15 text-2xl">
                {tx.icon}
              </span>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">{tx.department}</span>
                  <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-400/30">
                    {tx.status}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">{tx.name}</h1>
                <p className="mt-1 text-on-primary/70 text-sm">{tx.doctor}</p>
              </div>
            </div>
            {/* Progress ring */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center">
                <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="5" />
                  <circle
                    cx="40" cy="40" r="32"
                    fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="5"
                    strokeDasharray={2 * Math.PI * 32}
                    strokeDashoffset={2 * Math.PI * 32 * (1 - tx.progress / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="text-center">
                  <span className="text-lg sm:text-xl font-bold block leading-none">{tx.progress}%</span>
                  <span className="text-[8px] font-medium uppercase tracking-wider text-on-primary/60">Progress</span>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-on-primary/60 text-xs">Started {tx.startDate}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-6">
          {/* Treatment Overview */}
          <SectionCard title="Treatment Overview" subtitle="Purpose, diagnosis, and expected outcomes">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted mb-1">Purpose</p>
                <p className="text-sm text-text-secondary leading-relaxed">{tx.purpose}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-card-muted border border-border p-3">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Diagnosis</p>
                  <p className="text-xs text-text-secondary mt-1">{tx.diagnosis}</p>
                </div>
                <div className="rounded-xl bg-card-muted border border-border p-3">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Expected Outcome</p>
                  <p className="text-xs text-text-secondary mt-1">{tx.expectedOutcome}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <span className="font-medium text-text-primary">Estimated Duration:</span> {tx.estimatedDuration}
              </div>
            </div>
          </SectionCard>

          {/* Progress Tracker */}
          <TreatmentProgressCard stages={tx.stages} title="Treatment Stages" />

          {/* Treatment Milestones */}
          <SectionCard title="Treatment Milestones" subtitle="Key events and checkpoints">
            <div className="space-y-2">
              {tx.milestones.map((m) => (
                <TreatmentMilestoneCard key={m.title} {...m} />
              ))}
            </div>
          </SectionCard>

          {/* Recovery Metrics */}
          <SectionCard title="Recovery Metrics" subtitle="Key health indicators">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {tx.metrics.map((m) => (
                <RecoveryMetricCard key={m.label} {...m} />
              ))}
            </div>
          </SectionCard>

          {/* Doctor Notes */}
          <SectionCard title="Doctor&apos;s Notes" subtitle="Clinical observations">
            <div className="space-y-3">
              {tx.doctorNotes.map((note, idx) => (
                <DoctorNoteCard key={idx} {...note} />
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Next Actions — always visible */}
          <div className="rounded-2xl bg-gradient-to-br from-card-muted to-surface-active border border-border-soft-blue p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-on-primary text-[10px] font-bold">!</span>
              <span className="text-sm font-semibold text-text-primary">Next Actions</span>
            </div>
            <div className="space-y-3">
              {tx.nextActions.map((action) => (
                <NextActionCard key={action.title} {...action} />
              ))}
            </div>
          </div>

          {/* Associated Reports */}
          <SectionCard title="Associated Reports" subtitle="Related diagnostics">
            <div className="space-y-2">
              {[
                { title: "HbA1c Lab Results", type: "Lab Report", date: "Apr 22, 2025", href: "/patient/reports/rpt-005", icon: "🔬" },
                { title: "Complete Blood Count", type: "Lab Report", date: "Jun 2, 2025", href: "/patient/reports/rpt-001", icon: "🩸" },
                { title: "Lipid Panel Report", type: "Lab Report", date: "May 28, 2025", href: "/patient/reports/rpt-002", icon: "🩸" },
              ].map((r) => (
                <RelatedRecordCard key={r.title} {...r} />
              ))}
            </div>
          </SectionCard>

          {/* Associated Prescriptions */}
          <SectionCard title="Associated Prescriptions" subtitle="Related medications">
            <div className="space-y-2">
              {[
                { title: "Metformin 500mg", type: "Prescription", date: "May 8, 2025", href: "/patient/prescriptions/rx-001", icon: "💊" },
                { title: "Atorvastatin 20mg", type: "Prescription", date: "Apr 10, 2025", href: "/patient/prescriptions/rx-002", icon: "💊" },
              ].map((r) => (
                <RelatedRecordCard key={r.title} {...r} />
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
