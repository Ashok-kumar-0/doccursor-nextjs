"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendUp } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import type { TrendPoint } from "../types";

export function TrendChart({ title, points }: { title: string; points: TrendPoint[] }) {
  const max = Math.max(...points.flatMap((point) => [point.value, point.compare ?? 0]));
  return <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"><div className="flex items-center justify-between"><p className="text-sm font-semibold text-[#0F172A]"><FontAwesomeIcon icon={faArrowTrendUp} className="mr-2 h-3.5 w-3.5 text-[#2563EB]" />{title}</p><span className="text-[11px] font-semibold text-[#64748B]">Current vs prior</span></div><div className="mt-5 flex h-52 items-end gap-3">{points.map((point, index) => <div key={point.label} className="flex min-w-0 flex-1 flex-col items-center gap-2"><div className="flex h-40 w-full items-end justify-center gap-1"><motion.div initial={{ height: 0 }} animate={{ height: `${(point.value / max) * 100}%` }} transition={{ duration: 0.25, delay: index * 0.035 }} className="w-1/2 rounded-t-lg bg-[#2563EB]" />{point.compare ? <motion.div initial={{ height: 0 }} animate={{ height: `${(point.compare / max) * 100}%` }} transition={{ duration: 0.25, delay: index * 0.035 + 0.03 }} className="w-1/2 rounded-t-lg bg-[#CBD5E1]" /> : null}</div><span className="text-[11px] font-medium text-[#64748B]">{point.label}</span></div>)}</div></div>;
}