"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendDown, faArrowTrendUp, faCodeCompare } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import type { DiagnosticReport } from "../types";

export function ComparisonView({ report }: { report: DiagnosticReport }) {
  return (
    <div className="space-y-4">
      <SectionTitle icon={faCodeCompare} title="Comparison view" description="Current report compared against previous diagnostic context." />
      <div className="grid gap-4 xl:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22 }} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <p className="text-sm font-semibold text-[#0F172A]">Current report</p>
          <p className="mt-3 text-sm leading-6 text-[#64748B]">{report.currentReportText}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22 }} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <p className="text-sm font-semibold text-[#0F172A]">Previous report</p>
          <p className="mt-3 text-sm leading-6 text-[#64748B]">{report.previousReportText}</p>
        </motion.div>
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        {report.markers.map((marker) => (
          <div key={marker.label} className="rounded-xl border border-[#E2E8F0] bg-white p-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#0F172A]">{marker.label}</p>
              <span className={marker.trend === "up" ? "text-[#EF4444]" : marker.trend === "down" ? "text-[#22C55E]" : "text-[#64748B]"}>
                <FontAwesomeIcon icon={marker.trend === "down" ? faArrowTrendDown : faArrowTrendUp} className="h-3.5 w-3.5" />
              </span>
            </div>
            <p className="mt-2 text-xs text-[#64748B]">Current {marker.value}{marker.unit} vs previous {marker.previous}{marker.unit}</p>
          </div>
        ))}
      </div>
    </div>
  );
}