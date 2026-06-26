"use client";

import { faBell, faClock, faUserDoctor } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { StatusBadge } from "./StatusBadge";
import { PriorityBadge } from "./PriorityBadge";
import { ScheduleEmptyState } from "./EmptyStates";
import type { Appointment } from "../types";

export function QueuePanel({ appointments, onSelect }: { appointments: Appointment[]; onSelect: (appointment: Appointment) => void }) {
  const queue = appointments.filter((appointment) => ["Waiting", "Confirmed", "In Progress"].includes(appointment.status)).slice(0, 5);

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle icon={faBell} title="Upcoming queue" description="Who is waiting and what is next." />
      {queue.length ? (
        <div className="mt-4 space-y-2">
          {queue.map((appointment, index) => (
            <motion.button
              key={appointment.id}
              type="button"
              onClick={() => onSelect(appointment)}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ x: 2 }}
              transition={{ duration: 0.22, delay: index * 0.025 }}
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-left transition hover:bg-white hover:shadow-[0_8px_18px_rgba(15,23,42,0.05)]"
            >
              <div className="flex items-start gap-3">
                <img src={appointment.patientPhoto} alt="" className="h-9 w-9 rounded-lg object-cover ring-1 ring-[#E2E8F0]" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#0F172A]">{appointment.patientName}</p>
                  <p className="mt-1 text-xs text-[#64748B]">{appointment.time} - {appointment.type}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <StatusBadge status={appointment.status} />
                    <PriorityBadge priority={appointment.priority} />
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      ) : (
        <div className="mt-4">
          <ScheduleEmptyState title="No upcoming events" description="The queue will update as patients confirm, arrive or start consultation." />
        </div>
      )}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
          <SectionTitle icon={faClock} title="Next" description={queue[0]?.time ?? "Clear"} />
        </div>
        <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
          <SectionTitle icon={faUserDoctor} title="Waiting" description={`${appointments.filter((item) => item.status === "Waiting").length} patients`} />
        </div>
      </div>
    </section>
  );
}