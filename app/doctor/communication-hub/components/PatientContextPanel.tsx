import { faBell, faCalendarCheck, faFileWaveform, faShieldHeart, faUser } from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../../../utils/cn";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { riskClasses } from "./communicationStyles";
import type { Conversation } from "../types";

export function PatientContextPanel({ conversation, onWorkspace }: { conversation: Conversation; onWorkspace: () => void }) {
  return (
    <aside className="space-y-4">
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
        <SectionTitle icon={faUser} title="Patient context" description="Clinical snapshot remains visible during communication." />
        <div className="mt-4 flex gap-3 rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]"><img src={conversation.patientPhoto} alt="" className="h-14 w-14 rounded-xl object-cover ring-1 ring-[#E2E8F0]" /><div><p className="text-sm font-semibold text-[#0F172A]">{conversation.patientName}</p><p className="mt-1 text-xs text-[#64748B]">{conversation.age} years, {conversation.gender}</p><span className={cn("mt-2 inline-flex rounded-full px-2 py-1 text-[11px] font-semibold ring-1 ring-inset", riskClasses[conversation.riskLevel])}>{conversation.riskLevel}</span></div></div>
        <div className="mt-4 space-y-3"><div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]"><SectionTitle icon={faCalendarCheck} title="Last visit" description={conversation.lastVisit} /></div><div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]"><SectionTitle icon={faShieldHeart} title="Current conditions" description={conversation.conditions.join(", ")} /></div><div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]"><SectionTitle icon={faBell} title="Upcoming follow-up" description={conversation.upcomingFollowUp} /></div><div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]"><SectionTitle icon={faFileWaveform} title="Recent reports" description={conversation.recentReports.join(", ")} /></div></div>
        <div className="mt-4"><ActionButton icon={faUser} variant="primary" onClick={onWorkspace}>Open Clinical Workspace</ActionButton></div>
      </section>
    </aside>
  );
}