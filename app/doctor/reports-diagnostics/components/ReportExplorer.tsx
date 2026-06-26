import { faBookmark, faFileWaveform, faFolderOpen, faSearch } from "@fortawesome/free-solid-svg-icons";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { ReportEmptyState } from "./EmptyStates";
import { ReportCard } from "./ReportCard";
import type { DiagnosticReport } from "../types";

export function ReportExplorer({ reports, selectedReport, onSelectReport }: { reports: DiagnosticReport[]; selectedReport: DiagnosticReport | null; onSelectReport: (report: DiagnosticReport) => void }) {
  const categories = ["Laboratory", "Radiology", "Pathology", "Cardiology", "Scans", "Documents"];

  return (
    <aside className="space-y-4">
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
        <SectionTitle icon={faFolderOpen} title="Report explorer" description={`${reports.length} matching reports`} />
        <div className="mt-4 flex flex-wrap gap-1.5">
          {categories.map((category) => <span key={category} className="rounded-full bg-[#F8FAFC] px-2 py-1 text-[11px] font-semibold text-[#64748B] ring-1 ring-[#E2E8F0]">{category}</span>)}
        </div>
      </section>
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
        <SectionTitle icon={faBookmark} title="Saved views" description="High-signal review queues" />
        <div className="mt-3 grid gap-2">
          {["Critical first", "Pending labs", "Radiology review"].map((view) => <button key={view} type="button" className="rounded-lg bg-[#F8FAFC] px-3 py-2 text-left text-xs font-semibold text-[#64748B] ring-1 ring-[#E2E8F0] transition hover:bg-white hover:text-[#0F172A]">{view}</button>)}
        </div>
      </section>
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
        <SectionTitle icon={faFileWaveform} title="Recent reports" description="Click a report to update the workspace." />
        <div className="mt-4 space-y-2">
          {reports.length ? reports.map((report) => <ReportCard key={report.id} report={report} selected={selectedReport?.id === report.id} onSelect={onSelectReport} />) : <ReportEmptyState title="No reports" description="No reports match the current search or filters." />}
        </div>
      </section>
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
        <SectionTitle icon={faSearch} title="Diagnostics categories" description="Laboratory, imaging and notes" />
        <div className="mt-3 grid grid-cols-2 gap-2">
          {["Laboratory", "Radiology", "Pathology", "Cardiology"].map((item) => <div key={item} className="rounded-lg bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#64748B] ring-1 ring-[#E2E8F0]"><span className="mr-1.5 text-[#2563EB]">{item === "Laboratory" ? "Lab" : "Dx"}</span>{item}</div>)}
        </div>
      </section>
    </aside>
  );
}