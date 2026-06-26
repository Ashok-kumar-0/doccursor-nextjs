import { faBell, faCircleExclamation, faFileWaveform, faNotesMedical, faShieldHeart, faStethoscope } from "@fortawesome/free-solid-svg-icons";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { ReportEmptyState } from "./EmptyStates";
import type { DiagnosticReport } from "../types";

function InsightBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{title}</p>
      {items.length ? <div className="mt-2 space-y-1.5">{items.map((item) => <p key={item} className="text-xs leading-5 text-[#64748B]">{item}</p>)}</div> : <ReportEmptyState title="No items" description="No clinical items recorded." />}
    </div>
  );
}

export function ClinicalInsightPanel({ report, onOpenWorkspace }: { report: DiagnosticReport; onOpenWorkspace: () => void }) {
  return (
    <aside className="space-y-4">
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
        <SectionTitle icon={faShieldHeart} title="Clinical insights" description="What changed, what is abnormal and what needs action." />
        <div className="mt-4 space-y-3">
          <InsightBlock title="Abnormal findings" items={report.abnormalFindings} />
          <InsightBlock title="Risk indicators" items={report.riskIndicators} />
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"><SectionTitle icon={faNotesMedical} title="Trend summary" description={report.trendSummary} /></div>
          <InsightBlock title="Recent diagnoses" items={report.recentDiagnoses} />
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"><SectionTitle icon={faBell} title="Recommended follow-up" description={report.recommendedFollowUp} /></div>
          <InsightBlock title="Related reports" items={report.relatedReports} />
        </div>
        <div className="mt-4 grid gap-2">
          <ActionButton icon={faStethoscope} variant="primary" onClick={onOpenWorkspace}>Open Clinical Workspace</ActionButton>
          <ActionButton icon={faFileWaveform}>Mark Reviewed</ActionButton>
          <ActionButton icon={faCircleExclamation}>Flag for Follow-Up</ActionButton>
        </div>
      </section>
    </aside>
  );
}