"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import type { Metric } from "../types";

export function MetricCard({ metric, index }: { metric: Metric; index: number }) {
  return <motion.button type="button" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -3, scale: 1.01 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.22, delay: index * 0.025 }} className="rounded-xl border border-[#E2E8F0] bg-white p-4 text-left shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition hover:border-slate-300 hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)]"><div className="flex items-start justify-between gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/15"><FontAwesomeIcon icon={metric.icon} className="h-4 w-4" /></span><span className={metric.change.startsWith("-") ? "rounded-full bg-[#F59E0B]/10 px-2 py-1 text-[11px] font-semibold text-[#B45309] ring-1 ring-[#F59E0B]/20" : "rounded-full bg-[#22C55E]/10 px-2 py-1 text-[11px] font-semibold text-[#15803D] ring-1 ring-[#22C55E]/20"}>{metric.change}</span></div><p className="mt-4 text-2xl font-semibold tracking-tight text-[#0F172A]">{metric.value}</p><p className="mt-1 text-sm font-semibold text-[#0F172A]">{metric.label}</p><p className="mt-2 text-xs leading-5 text-[#64748B]">{metric.insight}</p></motion.button>;
}