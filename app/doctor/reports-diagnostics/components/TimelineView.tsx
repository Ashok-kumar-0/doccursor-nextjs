"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faFileWaveform } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { ReportEmptyState } from "./EmptyStates";
import type { DiagnosticTimelineEvent } from "../types";

export function TimelineView({ events }: { events: DiagnosticTimelineEvent[] }) {
  const [openId, setOpenId] = useState(events[0]?.id ?? "");

  return (
    <div>
      <SectionTitle icon={faCalendarCheck} title="Diagnostic timeline" description="Lab reports, scans, findings and treatments in chronological order." />
      {events.length ? (
        <div className="relative mt-4 space-y-3 before:absolute before:left-4 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-[#E2E8F0]">
          {events.map((event, index) => {
            const open = openId === event.id;
            return (
              <motion.button key={event.id} type="button" onClick={() => setOpenId(open ? "" : event.id)} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} whileHover={{ x: 2 }} transition={{ duration: 0.22, delay: index * 0.025 }} className="relative block w-full pl-10 text-left">
                <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]"><FontAwesomeIcon icon={faFileWaveform} className="h-3.5 w-3.5" /></span>
                <div className={open ? "rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/5 px-3 py-2" : "rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 transition hover:bg-white"}>
                  <div className="flex items-start justify-between gap-3"><div><p className="text-[11px] font-medium text-[#64748B]">{event.date}</p><p className="mt-0.5 text-sm font-semibold text-[#0F172A]">{event.title}</p></div><span className="rounded-full bg-white px-2 py-1 text-[11px] font-medium text-[#64748B] ring-1 ring-[#E2E8F0]">{event.type}</span></div>
                  <p className="mt-1 text-xs leading-5 text-[#64748B]">{event.summary}</p>
                  <AnimatePresence initial={false}>{open ? <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden"><div className="mt-3 rounded-lg bg-white p-3 ring-1 ring-[#E2E8F0]">{event.details.map((detail) => <p key={detail} className="text-xs leading-5 text-[#64748B]">{detail}</p>)}</div></motion.div> : null}</AnimatePresence>
                </div>
              </motion.button>
            );
          })}
        </div>
      ) : <div className="mt-4"><ReportEmptyState title="No diagnostics" description="No diagnostic history is available for this patient yet." /></div>}
    </div>
  );
}