"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faFileWaveform,
  faMessage,
  faNotesMedical,
  faPills,
  faStethoscope,
} from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { FollowUpEmptyState } from "./EmptyStates";
import type { ProgressEvent } from "../types";

const eventIcons: Record<ProgressEvent["type"], IconDefinition> = {
  Consultation: faStethoscope,
  Report: faFileWaveform,
  "Medication Update": faPills,
  Appointment: faCalendarCheck,
  Message: faMessage,
  "Follow-Up": faNotesMedical,
};

export function ProgressTimeline({ events }: { events: ProgressEvent[] }) {
  const [openId, setOpenId] = useState(events[0]?.id ?? "");
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle
        icon={faNotesMedical}
        title="Progress timeline"
        description="Consultations, reports, medication updates, appointments, messages and follow-ups."
      />
      {events.length ? (
        <div className="relative mt-4 space-y-3 before:absolute before:left-4 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-[#E2E8F0]">
          {events.map((event, index) => {
            const open = openId === event.id;
            return (
              <motion.button
                key={event.id}
                type="button"
                onClick={() => setOpenId(open ? "" : event.id)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ x: 2 }}
                transition={{ duration: 0.22, delay: index * 0.025 }}
                className="relative block w-full pl-10 text-left"
              >
                <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]">
                  <FontAwesomeIcon
                    icon={eventIcons[event.type]}
                    className="h-3.5 w-3.5"
                  />
                </span>
                <div
                  className={
                    open
                      ? "rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/5 px-3 py-2"
                      : "rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 transition hover:bg-white"
                  }
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-[#64748B]">
                        {event.date}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                        {event.title}
                      </p>
                    </div>
                    <span className="rounded-full bg-white px-2 py-1 text-[11px] font-medium text-[#64748B] ring-1 ring-[#E2E8F0]">
                      {event.type}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-[#64748B]">
                    {event.summary}
                  </p>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 rounded-lg bg-white p-3 ring-1 ring-[#E2E8F0]">
                          {event.details.map((detail) => (
                            <p
                              key={detail}
                              className="text-xs leading-5 text-[#64748B]"
                            >
                              {detail}
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </motion.button>
            );
          })}
        </div>
      ) : (
        <div className="mt-4">
          <FollowUpEmptyState
            title="No progress data"
            description="Progress events will appear as care actions are completed."
          />
        </div>
      )}
    </section>
  );
}
