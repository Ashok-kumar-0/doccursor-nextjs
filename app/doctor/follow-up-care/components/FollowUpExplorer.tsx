import { faBell } from "@fortawesome/free-solid-svg-icons";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { FollowUpEmptyState } from "./EmptyStates";
import { FollowUpCard } from "./FollowUpCard";
import type { FollowUp } from "../types";

export function FollowUpExplorer({
  followUps,
  selectedFollowUp,
  onSelectFollowUp,
}: {
  followUps: FollowUp[];
  selectedFollowUp: FollowUp | null;
  onSelectFollowUp: (followUp: FollowUp) => void;
}) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle
        icon={faBell}
        title="Follow-up explorer"
        description={`${followUps.length} care actions`}
      />
      <div className="mt-4 space-y-2">
        {followUps.length ? (
          followUps.map((followUp) => (
            <FollowUpCard
              key={followUp.id}
              followUp={followUp}
              selected={selectedFollowUp?.id === followUp.id}
              onSelect={onSelectFollowUp}
            />
          ))
        ) : (
          <FollowUpEmptyState
            title="No follow-ups"
            description="No follow-ups match the current search or filters."
          />
        )}
      </div>
    </section>
  );
}
