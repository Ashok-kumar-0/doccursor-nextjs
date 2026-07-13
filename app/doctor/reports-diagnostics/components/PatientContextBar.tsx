"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faShieldHeart, faUser } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import type { DiagnosticReport } from "../types";

export function PatientContextBar({ report }: { report: DiagnosticReport }) {
  return (
    <motion.div layout className="sticky top-0 z-10 rounded-xl border border-[#E2E8F0] bg-white/95 p-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)] backdrop-blur-xl">
      <div className="flex flex-column gap-3 xl:flex-row xl:items-center xl:justify-between">
        <SectionTitle icon={faUser} title={report.patientName} description={`${report.age} years, ${report.gender} - ${report.patientId}`} />
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-2 py-1 font-semibold text-[#64748B] ring-1 ring-[#E2E8F0]"><FontAwesomeIcon icon={faShieldHeart} className="h-3 w-3 text-[#2563EB]" />{report.riskLevel}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-2 py-1 font-semibold text-[#64748B] ring-1 ring-[#E2E8F0]"><FontAwesomeIcon icon={faCalendarCheck} className="h-3 w-3 text-[#2563EB]" />Last consultation {report.lastConsultation}</span>
          {report.conditions.slice(0, 3).map((condition) => <span key={condition} className="rounded-full bg-[#2563EB]/10 px-2 py-1 font-semibold text-[#1D4ED8] ring-1 ring-[#2563EB]/20">{condition}</span>)}
        </div>
      </div>
    </motion.div>
  );
}