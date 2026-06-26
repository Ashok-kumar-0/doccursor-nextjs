import { faCircleExclamation, faFileMedical, faNotesMedical, faPills } from "@fortawesome/free-solid-svg-icons";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { PatientEmptyState } from "./EmptyStates";
import type { PatientRecord } from "../types";

export function MedicalHistoryCard({ patient }: { patient: PatientRecord }) {
  const groups = [
    { label: "Chronic conditions", icon: faNotesMedical, items: patient.conditions },
    { label: "Current medications", icon: faPills, items: patient.medications },
    { label: "Allergies", icon: faCircleExclamation, items: patient.allergies },
  ];

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle icon={faFileMedical} title="Medical history" description="Conditions, medications and allergies that affect care decisions." />
      <div className="mt-4 space-y-4">
        {groups.map((group) => (
          <div key={group.label}>
            <SectionTitle icon={group.icon} title={group.label} />
            {group.items.length ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span key={item} className="rounded-md bg-[#F8FAFC] px-2 py-1 text-xs font-medium text-[#0F172A] ring-1 ring-[#E2E8F0]">{item}</span>
                ))}
              </div>
            ) : (
              <div className="mt-2">
                <PatientEmptyState title={`No ${group.label.toLowerCase()}`} description="This section will populate when clinical history is added." />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}