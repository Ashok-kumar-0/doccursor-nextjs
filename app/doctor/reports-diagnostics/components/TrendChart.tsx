"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendUp } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import type { TrendPoint } from "../types";

export function TrendChart({ title, points, unit }: { title: string; points: TrendPoint[]; unit: string }) {
  const max = Math.max(...points.map((point) => point.value));
  const min = Math.min(...points.map((point) => point.value));

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -2 }} transition={{ duration: 0.22 }} className="rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[#0F172A]"><FontAwesomeIcon icon={faArrowTrendUp} className="mr-2 h-3.5 w-3.5 text-[#2563EB]" />{title}</p>
        <span className="text-[11px] font-semibold text-[#64748B]">{points.at(-1)?.value}{unit}</span>
      </div>
      <div className="mt-4 flex h-28 items-end gap-2">
        {points.map((point, index) => {
          const height = max === min ? 50 : 24 + ((point.value - min) / (max - min)) * 72;
          return (
            <div key={index+point.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <motion.div initial={{ height: 0 }} animate={{ height }} transition={{ duration: 0.25, delay: index * 0.035 }} className="w-full rounded-t-lg bg-[#2563EB]/80" />
              <span className="text-[11px] font-medium text-[#64748B]">{point.label}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
    // page
  );
}