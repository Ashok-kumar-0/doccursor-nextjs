"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faFilePrescription, faFileWaveform, faMessage, faPhone } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { CommunicationEmptyState } from "./EmptyStates";
import type { CommunicationEvent } from "../types";

const icons: Record<CommunicationEvent["type"], IconDefinition> = {
  Message: faMessage,
  Call: faPhone,
  "Report Shared": faFileWaveform,
  "Prescription Shared": faFilePrescription,
  "Appointment Booked": faCalendarCheck,
};

export function CommunicationTimeline({ events }: { events: CommunicationEvent[] }) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle icon={faMessage} title="Communication activity" description="Messages, calls, shared reports and booked care actions." />
      {events.length ? <div className="relative mt-4 space-y-3 before:absolute before:left-4 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-[#E2E8F0]">{events.map((event, index) => <motion.div key={event.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22, delay: index * 0.025 }} className="relative pl-10"><span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]"><FontAwesomeIcon icon={icons[event.type]} className="h-3.5 w-3.5" /></span><div className="rounded-xl bg-[#F8FAFC] px-3 py-2 ring-1 ring-[#E2E8F0]"><p className="text-sm font-semibold text-[#0F172A]">{event.title}</p><p className="mt-1 text-xs text-[#64748B]">{event.date}</p><p className="mt-1 text-xs leading-5 text-[#64748B]">{event.summary}</p></div></motion.div>)}</div> : <div className="mt-4"><CommunicationEmptyState title="No communication history" description="Conversation activity will appear here as it happens." /></div>}
    </section>
  );
}