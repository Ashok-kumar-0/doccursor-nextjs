"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faClock } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { StatusBadge } from "../../doctor-workspace/components/StatusBadge";
import { DashboardEmptyState } from "./DashboardSkeletonStates";
import { scheduleClasses } from "./dashboardStyles";
import type { ScheduleSlot } from "../types";

export function ScheduleWidget({ slots }: { slots: ScheduleSlot[] }) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle icon={faCalendarCheck} title="Today's schedule" description="Current time, upcoming patients and usable gaps." />
      {slots.length ? (
        <div className="mt-4 space-y-2">
          {slots.map((slot, index) => (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ x: 2 }}
              transition={{ duration: 0.22, delay: index * 0.025 }}
              className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2 ${scheduleClasses[slot.state]}`}
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold">
                  <FontAwesomeIcon icon={faClock} className="mr-2 h-3.5 w-3.5" />
                  {slot.time}
                </p>
                <p className="mt-1 truncate text-xs opacity-75">{slot.label}</p>
              </div>
              <StatusBadge label={slot.state} tone={slot.state === "Current" ? "blue" : slot.state === "Available" ? "green" : "slate"} icon={faCalendarCheck} pulse={slot.state === "Current"} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-4">
          <DashboardEmptyState title="No appointments" description="Schedule slots and availability will appear here." />
        </div>
      )}
    </section>
  );
}