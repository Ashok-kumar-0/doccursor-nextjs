"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClipboardCheck,
  faClockRotateLeft,
  faFileWaveform,
  faNotesMedical,
  faPrescriptionBottleMedical,
  faUserDoctor,
} from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { cn } from "../../../../utils/cn";
import { SectionTitle } from "./SectionTitle";
import { StatusBadge } from "./StatusBadge";
import type { StatusTone, TimelineEvent } from "../types";

const markerTone: Record<StatusTone, string> = {
  green: "bg-[#22C55E]",
  amber: "bg-[#F59E0B]",
  red: "bg-[#EF4444]",
  blue: "bg-[#06B6D4]",
  slate: "bg-slate-400",
  violet: "bg-[#2563EB]",
};

const eventIcons = {
  Visit: faUserDoctor,
  Diagnosis: faNotesMedical,
  Treatment: faClipboardCheck,
  Prescription: faPrescriptionBottleMedical,
  Report: faFileWaveform,
};

export function PatientTimeline({ events }: { events: TimelineEvent[] }) {
  const [activeId, setActiveId] = useState(events[0]?.id ?? "");

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="mb-4">
        <SectionTitle icon={faClockRotateLeft} title="Patient timeline" description="Visits, diagnoses, treatments, prescriptions and reports." />
      </div>
      <div className="relative space-y-3 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-slate-200">
        {events.map((event) => {
          const isActive = activeId === event.id;
          return (
            <motion.button
              key={event.id}
              type="button"
              onClick={() => setActiveId(isActive ? "" : event.id)}
              className={cn(
                "relative block w-full rounded-xl py-2 pl-7 pr-2 text-left transition-colors",
                isActive ? "bg-[#2563EB]/5" : "hover:bg-slate-50",
              )}
              whileHover={{ x: 2, scale: 1.005 }}
              whileTap={{ scale: 0.995 }}
              transition={{ duration: 0.2 }}
            >
              <span className={cn("absolute left-0 top-3 h-3.5 w-3.5 rounded-full ring-4 ring-white", markerTone[event.tone])} />
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#64748B]">{event.date}</p>
                  <h3 className="mt-0.5 flex items-center gap-2 text-sm font-medium leading-5 text-[#0F172A]">
                    <FontAwesomeIcon icon={eventIcons[event.type]} className="h-3.5 w-3.5 flex-none text-[#2563EB]" />
                    <span>{event.title}</span>
                  </h3>
                </div>
                <StatusBadge label={event.type} tone={event.tone} icon={eventIcons[event.type]} />
              </div>
              <p className="mt-1 text-xs leading-5 text-[#64748B]">{event.summary}</p>
              <AnimatePresence initial={false}>
                {isActive ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">{event.clinician}</p>
                      <ul className="mt-2 space-y-1.5">
                        {event.details.map((detail) => (
                          <li key={detail} className="text-xs leading-5 text-slate-600">
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}