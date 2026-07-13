import {
  faBullseye,
  faCapsules,
  faClipboardCheck,
  faListCheck,
} from "@fortawesome/free-solid-svg-icons";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { ProgressWidget } from "./ProgressWidget";
import type { FollowUp } from "../types";

export function CarePlanCard({ followUp }: { followUp: FollowUp }) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle
        icon={faClipboardCheck}
        title="Care plan"
        description="Treatment goals, milestones, medication adherence and scheduled actions."
      />
      <div className="mt-4 flex justify-center flex-column gap-3">
        <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
          <SectionTitle icon={faBullseye} title="Treatment goals" />{" "}
          <div className="mt-3 space-y-1.5">
            {followUp.treatmentGoals.map((goal) => (
              <p key={goal} className="text-xs leading-5 text-[#64748B]">
                {goal}
              </p>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
          <SectionTitle icon={faListCheck} title="Milestones" />
          <div className="mt-3 space-y-2">
            {followUp.milestones.map((milestone) => (
              <div key={milestone.id}>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#0F172A]">
                    {milestone.label}
                  </span>
                  <span className="text-[#64748B]">{milestone.status}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-[#2563EB]"
                    style={{ width: `${milestone.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <ProgressWidget
          label="Medication adherence"
          value={followUp.medicationAdherence}
          detail="Estimated from patient updates and refill activity"
        />
      </div>
      <div className="mt-3 rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
        <SectionTitle icon={faCapsules} title="Scheduled actions" />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {followUp.scheduledActions.map((action) => (
            <span
              key={action}
              className="rounded-md bg-white px-2 py-1 text-xs font-medium text-[#64748B] ring-1 ring-[#E2E8F0]"
            >
              {action}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
