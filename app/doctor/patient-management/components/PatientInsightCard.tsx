"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export function PatientInsightCard({ icon, label, value, detail }: { icon: IconDefinition; label: string; value: string; detail: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.22 }}
      className="rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/15">
          <FontAwesomeIcon icon={icon} className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">{label}</p>
          <p className="mt-1 truncate text-sm font-semibold text-[#0F172A]">{value}</p>
          <p className="mt-1 text-xs leading-5 text-[#64748B]">{detail}</p>
        </div>
      </div>
    </motion.div>
  );
}