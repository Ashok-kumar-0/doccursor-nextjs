"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faGrip, faList, faSort } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { PatientEmptyState } from "./EmptyStates";
import { PatientCard } from "./PatientCard";
import type { PatientRecord, PatientViewMode } from "../types";

type PatientExplorerProps = {
  patients: PatientRecord[];
  selectedPatient: PatientRecord | null;
  viewMode: PatientViewMode;
  onViewModeChange: (mode: PatientViewMode) => void;
  onSelectPatient: (patient: PatientRecord) => void;
  onOpenWorkspace: () => void;
};

export function PatientExplorer({ patients, selectedPatient, viewMode, onViewModeChange, onSelectPatient, onOpenWorkspace }: PatientExplorerProps) {
  return (
    <section className="max-h-[850px] overflow-auto rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SectionTitle icon={faList} title="Patient explorer" description={`${patients.length} matching patients`} />
        <div className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
          {[
            { mode: "list" as const, icon: faBars },
            { mode: "grid" as const, icon: faGrip },
            { mode: "compact" as const, icon: faSort },
          ].map((item) => (
            <button
              key={item.mode}
              type="button"
              onClick={() => onViewModeChange(item.mode)}
              className={viewMode === item.mode ? "rounded-lg bg-white px-2 py-1.5 text-[#2563EB] shadow-sm" : "rounded-lg px-2 py-1.5 text-[#64748B] transition hover:bg-white"}
            >
              <FontAwesomeIcon icon={item.icon} className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      </div>
      <div className={viewMode === "grid" ? "mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2" : "mt-4 space-y-2"}>
        <AnimatePresence initial={false}>
          {patients.length ? (
            patients.map((patient) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                selected={selectedPatient?.id === patient.id}
                viewMode={viewMode}
                onSelect={onSelectPatient}
                onOpenWorkspace={onOpenWorkspace}
              />
            ))
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <PatientEmptyState title="No results" description="Try a different search term or adjust filters to broaden the patient list." />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}