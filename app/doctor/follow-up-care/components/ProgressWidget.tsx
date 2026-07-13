"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendUp } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

export function ProgressWidget({
  label,
  value,
  detail,
}: {
  label: string;
  value: number;
  detail: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.22 }}
      className="rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-[#0F172A]">
          <FontAwesomeIcon
            icon={faArrowTrendUp}
            className="mr-2 h-3.5 w-3.5 text-[#2563EB]"
          />
          {label}
        </p>
        <span className="text-lg font-semibold text-[#0F172A]">{value}%</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.25 }}
          className="h-full rounded-full bg-[#2563EB]"
        />
      </div>
      <p className="mt-2 text-xs text-[#64748B]">{detail}</p>
    </motion.div>
  );
}
