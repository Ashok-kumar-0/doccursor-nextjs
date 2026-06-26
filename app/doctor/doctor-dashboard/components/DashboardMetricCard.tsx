"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faClipboardCheck,
  faFileWaveform,
  faMessage,
  faUserDoctor,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { Metric } from "../types";

const metricIcons: Record<string, IconDefinition> = {
  appointments: faCalendarCheck,
  pending: faUserDoctor,
  reports: faFileWaveform,
  followups: faClipboardCheck,
  messages: faMessage,
  completed: faClipboardCheck,
};

export function DashboardMetricCard({ metric, index }: { metric: Metric; index: number }) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.22, delay: index * 0.025 }}
      className="rounded-xl border border-[#E2E8F0] bg-white p-4 text-left shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition hover:border-slate-300 hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/15">
          <FontAwesomeIcon icon={metricIcons[metric.id] ?? faClipboardCheck} className="h-4 w-4" />
        </div>
        <span className="rounded-full bg-[#F8FAFC] px-2 py-1 text-[11px] font-medium text-[#64748B] ring-1 ring-[#E2E8F0]">
          {metric.action}
        </span>
      </div>
      <div className="mt-4">
        <p className="text-2xl font-semibold tracking-tight text-[#0F172A]">{metric.value}</p>
        <p className="mt-1 text-sm font-medium text-[#0F172A]">{metric.label}</p>
        <p className="mt-2 text-xs text-[#64748B]">{metric.trend}</p>
      </div>
    </motion.button>
  );
}