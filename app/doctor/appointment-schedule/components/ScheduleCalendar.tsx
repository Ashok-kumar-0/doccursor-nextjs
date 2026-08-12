"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faClock } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { AppointmentCard } from "./AppointmentCard";
import { AppointmentTimeline } from "./AppointmentTimeline";
import { ScheduleEmptyState } from "./EmptyStates";
import { ViewSwitcher } from "./ViewSwitcher";
import { timeSlots, weekDays } from "../mockData";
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
  view,
  onViewChange,
  onSelectAppointment,
  onDragStart,
  onDropAppointment,
  onOpenWorkspace,
}: ScheduleCalendarProps) {
  const sortedAppointments = [...appointments].sort((a, b) =>
    a.time.localeCompare(b.time),
  );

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

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex flex-column gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SectionTitle
          icon={faCalendarDays}
          title="Main calendar"
          description="Drag appointments between time blocks to simulate schedule changes."
        />
        <ViewSwitcher value={view} onChange={onViewChange} />
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24 }}
          className="mt-4"
        >
          {appointments.length ? (
            <>
              {view === "day" ? (
                <div className="space-y-2">
                  {timeSlots.map((slot,index:any) => {
                    const slotAppointments = sortedAppointments.filter(
                      (appointment) => appointment.time === slot,
                    );
                    return (
                      <>
                      {slotAppointments.length ? (
                      <div
                        key={slot+index}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={() => onDropAppointment(slot)}
                        className="flex flex-column gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 "
                      >
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#64748B]">
                          <FontAwesomeIcon
                            icon={faClock}
                            className="h-3.5 w-3.5 text-[#2563EB]"
                          />
                          {formatTime(slot)}
                        </div>
                        <div className="space-y-2">
                          {slotAppointments.length ? (
                            slotAppointments.map((appointment) => (
                              <AppointmentCard
                                key={appointment.id}
                                appointment={appointment}
                                selected={
                                  selectedAppointment?.id === appointment.id
                                }
                                onSelect={onSelectAppointment}
                                onDragStart={onDragStart}
                                onOpenWorkspace={onOpenWorkspace}
                              />
                            ))
                          ) :  null
                          // (
                          //   <div className="rounded-xl border border-dashed border-[#E2E8F0] bg-white px-3 py-4 text-sm text-[#64748B]">
                          //     Available time block. Drop an appointment here.
                          //   </div>
                          // )
                          }
                        </div>
                      </div>
                      ) :  null}
                      </>
                    );
                  })}
                </div>
              ) : null}

              {view === "week" ? (
                <div className="grid gap-3 lg:grid-cols-1">
                  {weekDays.map((day, index) => (
                    <div
                      key={day.label}
                      className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                    >
                      <p className="text-sm font-semibold text-[#0F172A]">
                        {day.label}
                      </p>
                      <p className="text-xs text-[#64748B]">{day.date}</p>
                      <div className="mt-3 space-y-2">
                        {(index === 0
                          ? sortedAppointments
                          : sortedAppointments.slice(0, 2)
                        ).map((appointment) => (
                          <AppointmentCard
                            key={`${day.label}-${appointment.id}`}
                            appointment={appointment}
                            compact
                            selected={
                              selectedAppointment?.id === appointment.id &&
                              index === 0
                            }
                            onSelect={onSelectAppointment}
                            onDragStart={onDragStart}
                            onOpenWorkspace={onOpenWorkspace}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {view === "month" ? (
                <div className="flex flex-column gap-3 flex-wrap xl:flex-cols-3">
                  {Array.from({ length: 12 }, (_, index) => index + 13).map(
                    (day) => (
                      <button
                        key={day}
                        type="button"
                        className={
                          day === 19
                            ? "rounded-xl border border-[#2563EB] bg-[#2563EB]/5 p-3 text-left ring-4 ring-[#2563EB]/10"
                            : "rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-left transition hover:bg-white"
                        }
                      >
                        <p className="text-sm font-semibold text-[#0F172A]">
                          Jan {day}
                        </p>
                        <p className="mt-1 text-xs text-[#64748B]">
                          {day === 19
                            ? `${appointments.length} appointments today`
                            : day % 3 === 0
                              ? "2 appointments"
                              : "Available"}
                        </p>
                        {day === 19 ? (
                          <div className="mt-3">
                            <AppointmentTimeline appointments={appointments} />
                          </div>
                        ) : null}
                      </button>
                    ),
                  )}
                </div>
              ) : null}

              {view === "agenda" ? (
                <div className="space-y-2">
                  {sortedAppointments.map((appointment) => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                      selected={selectedAppointment?.id === appointment.id}
                      onSelect={onSelectAppointment}
                      onDragStart={onDragStart}
                      onOpenWorkspace={onOpenWorkspace}
                    />
                  ))}
                </div>
              ) : null}
            </>
          ) : (
            <ScheduleEmptyState
              title="No appointments"
              description="No appointments match this search or filter set."
            />
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
