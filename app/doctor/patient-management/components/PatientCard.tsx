"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faIdCard, faStethoscope, faUser } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { cn } from "../../../../utils/cn";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { StatusBadge } from "../../doctor-workspace/components/StatusBadge";
import { RiskBadge } from "./RiskBadge";
import type { PatientRecord, PatientViewMode } from "../types";

type PatientCardProps = {
  patient: PatientRecord;
  selected: boolean;
  viewMode: PatientViewMode;
  onSelect: (patient: PatientRecord) => void;
  onOpenWorkspace: () => void;
};

export function PatientCard({ patient, selected, viewMode, onSelect, onOpenWorkspace }: PatientCardProps) {
  const compact = viewMode === "compact";

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(patient)}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, scale: 1.005 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.22 }}
      className={cn(
        "relative w-full rounded-xl border bg-white p-3 text-left shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition hover:border-slate-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.07)]",
        selected ? "border-[#2563EB] ring-4 ring-[#2563EB]/10" : "border-[#E2E8F0]",
      )}
    >
      {selected ? <motion.span layoutId="patient-active-accent" className="absolute left-0 top-4 h-10 w-1 rounded-r-full bg-[#2563EB]" transition={{ duration: 0.24 }} /> : null}
      <div className={cn("flex gap-3", viewMode === "grid" && "flex-col")}> 
        <img src={patient.photoUrl} alt={`${patient.name} profile`} className={cn("flex-none rounded-xl object-cover ring-1 ring-[#E2E8F0]", compact ? "h-10 w-10" : "h-12 w-12")} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#0F172A]">{patient.name}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
                <span>{patient.age} years</span>
                <span>{patient.gender}</span>
                <span className="inline-flex items-center gap-1">
                  <FontAwesomeIcon icon={faIdCard} className="h-3 w-3 text-[#2563EB]" />
                  {patient.id}
                </span>
              </p>
            </div>
            <RiskBadge risk={patient.riskLevel} />
          </div>
          {!compact ? (
            <div className="mt-3 flex flex-wrap gap-2">
              <StatusBadge label={patient.currentStatus} tone={patient.currentStatus === "Needs Review" ? "red" : patient.currentStatus === "Waiting" ? "amber" : "green"} icon={faUser} pulse={patient.currentStatus === "Waiting"} />
              <StatusBadge label={`Last visit ${patient.lastVisit}`} tone="slate" icon={faCalendarCheck} />
            </div>
          ) : null}
          {!compact ? <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#64748B]">{patient.lastDiagnosis}</p> : null}
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="truncate text-[11px] font-medium text-[#64748B]">{patient.assignedDoctor}</span>
            <span onClick={(event) => event.stopPropagation()}>
              <ActionButton icon={faStethoscope} variant="ghost" className="px-2 py-1.5" onClick={onOpenWorkspace}>Open</ActionButton>
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}