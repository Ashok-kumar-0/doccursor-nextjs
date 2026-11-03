"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation, faFileWaveform, faIdCard, faPaperPlane, faPrint, faUser } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { ActionButton } from "./ActionButton";
import { StatusBadge } from "./StatusBadge";
import type { Patient } from "../types";

type PatientHeaderProps = {
  patient: Patient;
};

function statusTone(status: string) {
  const value = status.toLowerCase();
  if (value.includes("completed")) return "green" as const;
  if (value.includes("no show")) return "red" as const;
  if (value.includes("progress") || value.includes("consultation")) return "blue" as const;
  return "amber" as const;
}

export function PatientHeader({ patient }: PatientHeaderProps) {
  const photoUrl =
    patient.photoUrl || `https://ui-avatars.com/api/?background=2563EB&color=fff&name=${encodeURIComponent(patient.name)}`;

  return (
    <motion.header
      className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/92 px-4 py-3 shadow-[0_10px_35px_rgba(15,23,42,0.06)] backdrop-blur-xl md:px-6"
      initial={{ y: -14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <div className="mx-auto flex max-w-[1800px] flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <div className="relative flex-none">
            <img
              src={photoUrl}
              alt={`${patient.name} profile`}
              className="h-14 w-14 rounded-xl object-cover ring-1 ring-[#E2E8F0]"
            />
            <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-lg border border-white bg-[#2563EB] text-white shadow-sm">
              <FontAwesomeIcon icon={faUser} className="h-3 w-3" />
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-lg font-semibold tracking-tight text-[#0F172A] md:text-xl">{patient.name}</h1>
              <StatusBadge label={patient.currentStatus} tone={statusTone(patient.currentStatus)} pulse icon={faCircleExclamation} />
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B]">
              <span>{patient.age != null ? `${patient.age} years` : "Age unknown"}</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>{patient.gender}</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>Blood {patient.bloodGroup}</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span className="inline-flex items-center gap-1.5">
                <FontAwesomeIcon icon={faIdCard} className="h-3 w-3 text-[#2563EB]" />
                {patient.id}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>Last visit {patient.lastVisit}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center xl:justify-end">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#64748B]">Allergies</span>
            {patient.allergies.map((allergy,index) => (
              <StatusBadge key={allergy+'-'+index} label={allergy} tone="red" icon={faCircleExclamation} />
            ))}
            {patient.risks.map((risk) => (
              <StatusBadge key={risk.label} label={risk.label} tone={risk.tone} pulse icon={faFileWaveform} />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ActionButton icon={faPrint}>Print</ActionButton>
            <ActionButton icon={faPaperPlane} variant="primary">
              Sign encounter
            </ActionButton>
          </div>
        </div>
      </div>
    </motion.header>
  );
}