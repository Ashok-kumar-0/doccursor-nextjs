"use client";

import { useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faClock,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";

import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { AppointmentCard } from "./AppointmentCard";
import { ScheduleEmptyState } from "./EmptyStates";
import type { Appointment, CalendarView } from "../types";

type ScheduleCalendarProps = {
  appointments: Appointment[];
  selectedAppointment: Appointment | null;
  view: CalendarView;
  onViewChange: (view: CalendarView) => void;
  onSelectAppointment: (appointment: Appointment) => void;
  onDragStart: (appointmentId: string) => void;
  onDropAppointment: (time: string) => void;
  onOpenWorkspace: (appointmentId: string) => void;
};

export function ScheduleCalendar({
  appointments,
  selectedAppointment,
  onSelectAppointment,
  onDragStart,
  onOpenWorkspace,
}: ScheduleCalendarProps) {
  // Use the browser's local date to avoid UTC date mismatches.
  const today = new Date();
  const todayDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const todaysAppointments = useMemo(() => {
    return appointments
      .filter((appointment) => appointment.date === todayDate)
      .sort((a, b) => {
        const aConfirmed =
          a.rawAppointmentStatus?.toLowerCase() === "confirmed" ||
          a.status?.toLowerCase() === "confirmed";

        const bConfirmed =
          b.rawAppointmentStatus?.toLowerCase() === "confirmed" ||
          b.status?.toLowerCase() === "confirmed";

        // 1. Confirmed appointments first.
        if (aConfirmed !== bConfirmed) {
          return aConfirmed ? -1 : 1;
        }

        // 2. Online appointments first within each status group.
        const aOnline = a.isOnline === true;
        const bOnline = b.isOnline === true;

        if (aOnline !== bOnline) {
          return aOnline ? -1 : 1;
        }

        // 3. Earlier appointments first.
        return a.time.localeCompare(b.time);
      });
  }, [appointments, todayDate]);

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    const date = new Date();

    date.setHours(hours, minutes, 0, 0);

    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SectionTitle
          icon={faCalendarDays}
          title="Today's Appointments"
          description={formattedDate}
        />

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1.5 text-xs font-semibold text-[#166534]">
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            {todaysAppointments.filter(
              (appointment) =>
                appointment.rawAppointmentStatus?.toLowerCase() ===
                  "confirmed" ||
                appointment.status?.toLowerCase() === "confirmed",
            ).length}{" "}
            Confirmed
          </span>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#1D4ED8]">
            <FontAwesomeIcon icon={faVideo} />
            {todaysAppointments.filter(
              (appointment) => appointment.isOnline === true,
            ).length}{" "}
            Online
          </span>
        </div>
      </div>

      <div className="mt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={todayDate}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            {todaysAppointments.length > 0 ? (
              todaysAppointments.map((appointment) => {
                const isConfirmed =
                  appointment.rawAppointmentStatus?.toLowerCase() ===
                    "confirmed" ||
                  appointment.status?.toLowerCase() === "confirmed";

                return (
                  <div
                    key={appointment.id}
                    className={`rounded-xl border p-3 ${
                      isConfirmed
                        ? "border-[#BBF7D0] bg-[#F0FDF4]/40"
                        : "border-[#E2E8F0] bg-[#F8FAFC]"
                    }`}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={() => {
                      // Existing drag-and-drop callbacks can be added here
                      // if time rescheduling is needed in this view.
                    }}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#475569]">
                          <FontAwesomeIcon
                            icon={faClock}
                            className="text-[#2563EB]"
                          />
                          {formatTime(appointment.time)}
                        </span>

                        {isConfirmed && (
                          <span className="rounded-full bg-[#DCFCE7] px-2.5 py-1 text-xs font-semibold text-[#166534]">
                            Confirmed
                          </span>
                        )}

                        {appointment.isOnline === true && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#DBEAFE] px-2.5 py-1 text-xs font-semibold text-[#1D4ED8]">
                            <FontAwesomeIcon icon={faVideo} />
                            Online
                          </span>
                        )}
                      </div>

                      <span className="text-xs text-[#64748B]">
                        {appointment.id}
                      </span>
                    </div>

                    <AppointmentCard
                      appointment={appointment}
                      selected={selectedAppointment?.id === appointment.id}
                      onSelect={onSelectAppointment}
                      onDragStart={onDragStart}
                      onOpenWorkspace={onOpenWorkspace}
                    />
                  </div>
                );
              })
            ) : (
              <ScheduleEmptyState
                title="No appointments today"
                description="There are no appointments scheduled for today. New appointments will appear here automatically when the API returns today's date."
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}