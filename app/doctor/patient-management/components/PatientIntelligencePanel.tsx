import { faBell, faCircleExclamation, faFileWaveform, faNotesMedical, faPills, faShieldHeart } from "@fortawesome/free-solid-svg-icons";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { PatientInsightCard } from "./PatientInsightCard";
import type { PatientRecord } from "../types";

export function PatientIntelligencePanel({ patient }: { patient: PatientRecord }) {
  const insights = [
    { icon: faShieldHeart, label: "Risk indicators", value: patient.riskLevel, detail: patient.lastDiagnosis },
    { icon: faNotesMedical, label: "Chronic conditions", value: `${patient.conditions.length} active`, detail: patient.conditions.slice(0, 2).join(", ") || "No chronic conditions" },
    { icon: faCircleExclamation, label: "Recent diagnosis", value: patient.lastDiagnosis, detail: `Last visit ${patient.lastVisit}` },
    { icon: faPills, label: "Medications", value: `${patient.medications.length} current`, detail: patient.medications.slice(0, 2).join(", ") || "No current medications" },
    { icon: faFileWaveform, label: "Pending reports", value: `${patient.reportsPending} pending`, detail: patient.reportsPending ? "Review before consultation" : "No pending reports" },
    { icon: faBell, label: "Upcoming follow-up", value: patient.nextFollowUp, detail: "Care plan continuity" },
  ];

  return (
    <section>
      <div className="mb-3 px-1">
        <SectionTitle icon={faShieldHeart} title="Patient intelligence" description="High-signal context for fast clinical decision-making." />
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {insights.map((insight) => <PatientInsightCard key={insight.label} {...insight} />)}
      </div>
    </section>
  );
}