"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import SectionCard from "@/components/patient/SectionCard";
import FindingsCard from "@/components/patient/FindingsCard";
import ReportInsightCard from "@/components/patient/ReportInsightCard";
import RelatedRecordCard from "@/components/patient/RelatedRecordCard";

const reportData: Record<string, {
  title: string;
  category: string;
  physician: string;
  date: string;
  status: string;
  icon: string;
  keyFindings: string;
  riskIndicators: string;
  recommendedFollowUp: string;
  doctorInterpretation: string;
}> = {
  "rpt-001": {
    title: "Complete Blood Count",
    category: "Blood Test",
    physician: "Dr. Sarah Chen",
    date: "June 2, 2025",
    status: "Reviewed",
    icon: "🩸",
    keyFindings: "All major blood cell counts are within normal reference ranges. White blood cell count: 6.2 K/µL (normal 4.5-11.0). Red blood cell count: 4.8 M/µL (normal 4.2-5.4). Hemoglobin: 14.2 g/dL (normal 12.0-16.0). Hematocrit: 42% (normal 36-48%). Platelet count: 245 K/µL (normal 150-450).",
    riskIndicators: "No clinically significant risk indicators detected. All values within expected ranges for patient's age and demographics.",
    recommendedFollowUp: "Routine follow-up in 6-12 months unless symptoms develop. No immediate action required.",
    doctorInterpretation: "This CBC shows a normal hematopoietic profile. All cell lines are within expected parameters. The patient's hemoglobin is adequate, indicating good iron status and no anemia. White cell differential is normal with no evidence of infection or hematologic abnormality. Platelet count is within normal limits. No further workup is indicated at this time. Continue current management of hypertension and diabetes monitoring.",
  },
};

const findings = [
  { title: "White Blood Cells", findings: "6.2 K/µL — Within normal range. No signs of infection or inflammation.", status: "normal" as const },
  { title: "Red Blood Cells", findings: "4.8 M/µL — Normal count. Adequate oxygen-carrying capacity.", status: "normal" as const },
  { title: "Hemoglobin", findings: "14.2 g/dL — Within normal range. No anemia detected.", status: "normal" as const },
  { title: "Hematocrit", findings: "42% — Normal percentage of red blood cells in blood volume.", status: "normal" as const },
  { title: "Platelets", findings: "245 K/µL — Normal count. Adequate clotting function.", status: "normal" as const },
];

const previousValues = [
  { label: "Hemoglobin (Dec 2024)", value: "13.8 g/dL" },
  { label: "Hemoglobin (Jun 2024)", value: "13.5 g/dL" },
  { label: "WBC (Dec 2024)", value: "5.9 K/µL" },
  { label: "Platelets (Dec 2024)", value: "238 K/µL" },
];

const relatedDocuments = [
  { title: "Lipid Panel Report", type: "Lab Report", date: "May 28, 2025", href: "/patient/reports/rpt-002", icon: "🩸" },
  { title: "Comprehensive Metabolic Panel", type: "Lab Report", date: "May 10, 2025", href: "/patient/reports/rpt-004", icon: "🩸" },
  { title: "Annual Physical Exam Notes", type: "Consultation", date: "Jun 13, 2025", href: "/patient/records/rec-001", icon: "📋" },
  { title: "Metformin Prescription", type: "Prescription", date: "May 8, 2025", href: "/patient/prescriptions/rec-006", icon: "💊" },
];

export default function ReportDetail() {
  const params = useParams();
  const id = params.id as string;
  const report = reportData[id] || reportData["rpt-001"];

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Link
        href="/patient/reports"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"
      >
        <span>←</span>
        <span>Back to Reports</span>
      </Link>

      {/* Report Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl mb-6">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-card/5" />
        <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-card/5" />
        <div className="relative">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-card/15 text-2xl">
              {report.icon}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">{report.category}</span>
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-400/30">
                  {report.status}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">{report.title}</h1>
              <p className="mt-1 text-on-primary/70 text-sm">{report.physician} · {report.date}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Summary */}
          <SectionCard title="AI Summary" subtitle="Key insights from this report">
            <div className="rounded-2xl bg-gradient-to-br from-surface-active to-surface-hover border border-border-soft-blue p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-on-primary text-[10px] font-bold">AI</span>
                <span className="text-xs font-semibold text-primary">Intelligent Report Analysis</span>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-1">Key Findings</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{report.keyFindings}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-1">Risk Indicators</p>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    No critical indicators
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed mt-2">{report.riskIndicators}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-1">Recommended Follow-Up</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{report.recommendedFollowUp}</p>
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Findings */}
          <SectionCard title="Detailed Findings" subtitle="Structured results breakdown">
            <div className="space-y-3">
              {findings.map((f) => (
                <FindingsCard key={f.title} {...f} />
              ))}
            </div>
          </SectionCard>

          {/* Trends & Comparison */}
          <SectionCard title="Trends & Historical Comparison" subtitle="How your values compare over time">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-border p-4">
                <p className="text-xs font-semibold text-text-primary mb-3">Hemoglobin Trends</p>
                <div className="space-y-2">
                  {previousValues.slice(0, 2).map((v) => (
                    <div key={v.label} className="flex items-center justify-between">
                      <span className="text-xs text-text-muted">{v.label}</span>
                      <span className="text-xs font-semibold text-text-primary">{v.value}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between pt-1 border-t border-border">
                    <span className="text-xs font-medium text-primary">Current (Jun 2025)</span>
                    <span className="text-xs font-bold text-primary">14.2 g/dL</span>
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-border">
                  <p className="text-[10px] text-emerald-600 font-medium">↑ Stable upward trend — within healthy range</p>
                </div>
              </div>
              <div className="rounded-xl border border-border p-4">
                <p className="text-xs font-semibold text-text-primary mb-3">WBC & Platelet Trends</p>
                <div className="space-y-2">
                  {previousValues.slice(2).map((v) => (
                    <div key={v.label} className="flex items-center justify-between">
                      <span className="text-xs text-text-muted">{v.label}</span>
                      <span className="text-xs font-semibold text-text-primary">{v.value}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between pt-1 border-t border-border">
                    <span className="text-xs font-medium text-primary">Current WBC</span>
                    <span className="text-xs font-bold text-primary">6.2 K/µL</span>
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-border">
                  <p className="text-[10px] text-emerald-600 font-medium">→ Stable — consistently within normal range</p>
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Doctor Interpretation */}
          <SectionCard title="Doctor&apos;s Interpretation" subtitle="Professional analysis from your physician">
            <div className="rounded-xl bg-card-muted border border-border p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-on-primary text-xs font-semibold">
                  SC
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">{report.physician}</p>
                  <p className="text-[10px] text-text-muted">Reviewed on {report.date}</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{report.doctorInterpretation}</p>
            </div>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick insights */}
          <SectionCard title="Current Values">
            <div className="space-y-2">
              <ReportInsightCard label="Hemoglobin" value="14.2" unit="g/dL" range="12-16" status="normal" />
              <ReportInsightCard label="WBC" value="6.2" unit="K/µL" range="4.5-11.0" status="normal" />
              <ReportInsightCard label="Platelets" value="245" unit="K/µL" range="150-450" status="normal" />
            </div>
          </SectionCard>

          {/* Actions */}
          <div className="space-y-2">
            <button className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-on-primary hover:bg-primary-hover transition-colors shadow-md">
              Download PDF
            </button>
            <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
              Share with Doctor
            </button>
            <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
              Print Report
            </button>
          </div>

          {/* Related Documents */}
          <SectionCard title="Related Documents" subtitle="Connected to this report">
            <div className="space-y-2">
              {relatedDocuments.map((doc) => (
                <RelatedRecordCard key={doc.title} {...doc} />
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
