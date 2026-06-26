"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faClipboardCheck,
  faFileWaveform,
  faMessage,
  faUserDoctor,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import type { QuickAction } from "../types";

const actionIcons: Record<string, IconDefinition> = {
  start: faUserDoctor,
  search: faUser,
  reports: faFileWaveform,
  followup: faClipboardCheck,
  schedule: faCalendarCheck,
  messages: faMessage,
};

export function QuickActionPanel({ actions, onSearch }: { actions: QuickAction[]; onSearch: () => void }) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle icon={faUserDoctor} title="Quick actions" description="High-frequency clinical shortcuts." />
      <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {actions.map((action, index) => (
          <motion.button
            key={action.id}
            type="button"
            onClick={action.id === "search" ? onSearch : undefined}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.22, delay: index * 0.02 }}
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-left transition hover:border-slate-300 hover:bg-white hover:shadow-[0_8px_18px_rgba(15,23,42,0.05)]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]">
              <FontAwesomeIcon icon={actionIcons[action.id] ?? faClipboardCheck} className="h-4 w-4" />
            </span>
            <span className="mt-3 block text-sm font-semibold text-[#0F172A]">{action.label}</span>
            <span className="mt-1 block text-xs leading-5 text-[#64748B]">{action.description}</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}