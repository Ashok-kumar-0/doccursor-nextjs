import {
  faBell,
  faCalendarCheck,
  faFilePrescription,
  faFileWaveform,
  faShieldHeart,
} from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../../../utils/cn";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { ProgressWidget } from "./ProgressWidget";
import { riskClasses } from "./followUpStyles";
import type { FollowUp } from "../types";
import { API_URL } from "@/lib/config";

export function PatientProgressPanel({
  followUp,
  onWorkspace,
}: {
  followUp: FollowUp;
  onWorkspace: () => void;
}) {
  return (
    <aside className="space-y-4">
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
        <SectionTitle
          icon={faShieldHeart}
          title="Patient progress"
          description="Continuity context stays visible while managing care."
        />
        <div className="mt-4 flex gap-3 rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
          <img
            src={API_URL+followUp.image}
            alt=""
            className="h-14 w-14 rounded-xl object-cover ring-1 ring-[#E2E8F0]"
          />
          <div>
            <p className="text-sm font-semibold text-[#0F172A]">
              {followUp.patientName}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              {followUp.age} years, {followUp.gender}
            </p>
            <span
              className={cn(
                "mt-2 inline-flex rounded-full px-2 py-1 text-[11px] font-semibold ring-1 ring-inset",
                riskClasses[followUp.riskLevel],
              )}
            >
              {followUp.riskLevel}
            </span>
          </div>
        </div>
        <div className="mt-4 space-y-3">
          <ProgressWidget
            label="Care completion"
            value={followUp.careCompletionScore}
            detail={followUp.progressStatus}
          />
          <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
            <SectionTitle
              icon={faShieldHeart}
              title="Current conditions"
              description={followUp.conditions.join(", ")}
            />
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
            <SectionTitle
              icon={faFileWaveform}
              title="Recent reports"
              description={followUp.recentReports.join(", ")}
            />
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
            <SectionTitle
              icon={faFilePrescription}
              title="Recent prescriptions"
              description={followUp.recentPrescriptions.join(", ")}
            />
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
            <SectionTitle
              icon={faCalendarCheck}
              title="Upcoming appointments"
              description={followUp.upcomingAppointments.join(", ")}
            />
          </div>
        </div>
        <div className="mt-4">
          <ActionButton icon={faBell} variant="primary" onClick={onWorkspace}>
            Open Clinical Workspace
          </ActionButton>
        </div>
      </section>
    </aside>
  );
}
