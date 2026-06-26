"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faFileWaveform, faUserDoctor } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { PriorityBadge } from "./PriorityBadge";
import { StatusBadge } from "./StatusBadge";
import type { DiagnosticReport } from "../types";

export function ReportCard({ report, selected, onSelect }: { report: DiagnosticReport; selected: boolean; onSelect: (report: DiagnosticReport) => void }) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(report)}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, scale: 1.005 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.22 }}
      className={selected ? "relative w-full rounded-xl border border-[#2563EB] bg-white p-3 text-left shadow-[0_14px_34px_rgba(37,99,235,0.12)] ring-4 ring-[#2563EB]/10" : "relative w-full rounded-xl border border-[#E2E8F0] bg-white p-3 text-left shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition hover:border-slate-300"}
    >
      {selected ? <motion.span layoutId="report-active-accent" className="absolute left-0 top-4 h-10 w-1 rounded-r-full bg-[#2563EB]" transition={{ duration: 0.24 }} /> : null}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#0F172A]">{report.patientName}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#64748B]"><FontAwesomeIcon icon={faFileWaveform} className="h-3 w-3 text-[#2563EB]" />{report.reportType}</p>
        </div>
        <PriorityBadge priority={report.priority} />
      </div>
      <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#64748B]">{report.summary}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <StatusBadge status={report.status} />
        <span className="rounded-full bg-[#F8FAFC] px-2 py-1 text-[11px] font-semibold text-[#64748B] ring-1 ring-[#E2E8F0]">{report.category}</span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="truncate text-[11px] font-medium text-[#64748B]"><FontAwesomeIcon icon={faUserDoctor} className="mr-1 h-3 w-3 text-[#2563EB]" />{report.doctorAssigned}</span>
        <span onClick={(event) => event.stopPropagation()}>
          <ActionButton icon={faEye} variant="ghost" className="px-2 py-1.5" onClick={() => onSelect(report)}>Preview</ActionButton>
        </span>
      </div>
    </motion.button>
  );
}