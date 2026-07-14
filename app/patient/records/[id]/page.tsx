"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import SectionCard from "@/components/patient/SectionCard";
import RelatedRecordCard from "@/components/patient/RelatedRecordCard";

const recordData: Record<string, {
  title: string;
  category: string;
  doctor: string;
  hospital: string;
  date: string;
  status: string;
  summary: string;
  recordId: string;
  department: string;
  author: string;
  relatedVisit: string;
  content: string;
  attachments: { name: string; type: string; size: string }[];
  icon: string;
}> = {
  "rec-001": {
    title: "Annual Physical Exam - Consultation Notes",
    category: "Consultations",
    doctor: "Dr. Sarah Chen",
    hospital: "City Medical Center",
    date: "June 13, 2025",
    status: "Reviewed",
    summary: "Comprehensive annual physical examination. All major vitals within normal range. Blood pressure: 118/76 mmHg. Heart rate: 72 bpm. Respiratory rate: 16/min. Temperature: 98.6°F. Patient reports feeling well with no new complaints. Recommended continuation of current medication regimen and follow-up lipid panel in 6 months.",
    recordId: "REC-2025-001",
    department: "Internal Medicine",
    author: "Dr. Sarah Chen, MD",
    relatedVisit: "Annual Physical Examination",
    content: "Patient presented for annual physical examination. Comprehensive review of systems was negative. Vital signs stable and within normal limits. Cardiovascular exam: regular rate and rhythm, no murmurs. Respiratory: clear to auscultation bilaterally. Abdominal: soft, non-tender, no organomegaly. Neurological: grossly intact.\n\nAssessment: Patient is in good overall health. Hypertension is well-controlled on current medication. Type 2 Diabetes management is progressing with Metformin.\n\nPlan: Continue current medications. Repeat lipid panel in 6 months. Return for follow-up in 1 year or sooner if needed.",
    attachments: [
      { name: "Consultation_Notes_2025-06-13.pdf", type: "PDF", size: "245 KB" },
      { name: "Vitals_Summary_June2025.pdf", type: "PDF", size: "128 KB" },
    ],
    icon: "📋",
  },
};

const relatedRecords = [
  { title: "Complete Blood Count Results", type: "Lab Report", date: "Jun 2, 2025", href: "/patient/records/rec-002", icon: "🔬" },
  { title: "Lipid Panel Report", type: "Lab Report", date: "May 28, 2025", href: "/patient/records/rec-003", icon: "🔬" },
  { title: "Cardiology Consultation Summary", type: "Consultation", date: "May 20, 2025", href: "/patient/records/rec-005", icon: "📋" },
];

export default function RecordDetail() {
  const params = useParams();
  const id = params.id as string;
  const record = recordData[id] || recordData["rec-001"];

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Link
        href="/patient/records"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"
      >
        <span>←</span>
        <span>Back to Medical Records</span>
      </Link>

      {/* Record Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl mb-6">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-card/5" />
        <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-card/5" />
        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-card/15 text-2xl">
                {record.icon}
              </span>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">{record.category}</span>
                  <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-400/30">
                    {record.status}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">{record.title}</h1>
                <p className="mt-1 text-on-primary/70 text-sm">{record.doctor} · {record.hospital}</p>
              </div>
            </div>
          </div>
          <p className="mt-3 text-on-primary/60 text-xs">{record.date}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Record Summary */}
          <SectionCard title="Record Summary">
            <div className="rounded-xl bg-card-muted border border-border p-4">
              <p className="text-sm text-text-secondary leading-relaxed">{record.summary}</p>
            </div>
          </SectionCard>

          {/* Full Content */}
          <SectionCard title="Full Notes">
            <div className="text-sm text-text-secondary leading-relaxed space-y-3">
              {record.content.split("\n\n").map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </SectionCard>

          {/* Attachments */}
          <SectionCard title="Attachments" subtitle={`${record.attachments.length} files`}>
            <div className="space-y-2">
              {record.attachments.map((att) => (
                <div
                  key={att.name}
                  className="flex items-center gap-3 rounded-xl border border-border p-3 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-rose-50 text-sm text-rose-600 font-semibold">
                    {att.type}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{att.name}</p>
                    <p className="text-xs text-text-muted">{att.size}</p>
                  </div>
                  <button className="flex-shrink-0 rounded-lg bg-surface-subtle px-3 py-1.5 text-xs font-medium text-primary hover:bg-surface-hover transition-colors">
                    Preview
                  </button>
                  <button className="flex-shrink-0 rounded-lg bg-surface-subtle px-3 py-1.5 text-xs font-medium text-primary hover:bg-surface-hover transition-colors">
                    ↓
                  </button>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Timeline Context */}
          <SectionCard title="Timeline Context" subtitle="Where this record fits in your journey">
            <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">✓</span>
              <span>First Consultation (Mar 2025)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">✓</span>
              <span>Diagnosis & Testing (Feb-Apr 2025)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-text-primary font-medium">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-on-primary text-[10px] font-bold">●</span>
              <span>Annual Physical & Current Record (Jun 2025)</span>
            </div>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Metadata */}
          <SectionCard title="Record Information">
            <div className="space-y-3">
              {[
                { label: "Record ID", value: record.recordId },
                { label: "Department", value: record.department },
                { label: "Author", value: record.author },
                { label: "Related Visit", value: record.relatedVisit },
                { label: "Created", value: record.date },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">{item.label}</p>
                  <p className="text-sm font-medium text-text-primary mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Actions */}
          <div className="space-y-2">
            <button className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-on-primary hover:bg-primary-hover transition-colors shadow-md">
              Download Record
            </button>
            <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
              Print
            </button>
            <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
              Share with Provider
            </button>
          </div>

          {/* Related Records */}
          <SectionCard title="Related Records" subtitle="Connected documents">
            <div className="space-y-2">
              {relatedRecords.map((r) => (
                <RelatedRecordCard key={r.title} {...r} />
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
