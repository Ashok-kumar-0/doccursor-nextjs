"use client";

import {
  faBell,
  faCalendarCheck,
  faComments,
  faFileMedical,
  faPills,
  faStethoscope,
  faUser,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { PriorityBadge } from "./PriorityBadge";
import { StatusBadge } from "./StatusBadge";
import { ScheduleEmptyState } from "./EmptyStates";
import type { Appointment, AppointmentStatus } from "../types";
import { API_URL } from "@/lib/config";

const statusFlow: AppointmentStatus[] = [
  "Scheduled",
  "Confirmed",
  "Waiting",
  "In Progress",
  "Completed",
  "Cancelled",
  "No Show",
];

export function AppointmentDrawer({
  appointment,
  onStatusChange,
  onOpenWorkspace,
}: {
  appointment: Appointment | null;
  onStatusChange: (status: AppointmentStatus) => void;
  onOpenWorkspace: (appointmentId: string) => void;
}) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle
        icon={faFileMedical}
        title="Appointment details"
        description="Patient context and schedule actions."
      />
      <AnimatePresence mode="wait">
        {appointment ? (
          <motion.div
            key={appointment.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.24 }}
            className="mt-4 space-y-4"
          >
            <div className="flex gap-3 rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
              <img
                src={
                  appointment.patientPhoto
                    ? `${API_URL}${appointment.patientPhoto}`
                    : "https://t3.ftcdn.net/jpg/17/27/48/34/360_F_1727483448_QIogwQw2kmvasfZHD30DKqZwkJEExQXu.jpg"
                }
                alt={`${appointment.patientName} profile`}
                className="h-14 w-14 rounded-xl object-cover ring-1 ring-[#E2E8F0]"
              />
              <div className="min-w-0 flex-1">
                <p className="text-base font-semibold text-[#0F172A]">
                  {appointment.patientName}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  {appointment.age} years, {appointment.gender} -{" "}
                  {appointment.patientId}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <StatusBadge status={appointment.status} />
                  <PriorityBadge priority={appointment.priority} />
                </div>
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
              <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Time
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  {appointment.time} - {appointment.duration}
                </p>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Type
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  {appointment.type}
                </p>
              </div>
            </div>

            <div>
              <SectionTitle
                icon={faUser}
                title="Patient snapshot"
                description={`${appointment.riskLevel}. Last visit ${appointment.lastVisit}. Follow-up ${appointment.upcomingFollowUp}.`}
              />
              <p className="mt-3 rounded-xl bg-[#F8FAFC] p-3 text-sm leading-6 text-[#64748B] ring-1 ring-[#E2E8F0]">
                {appointment.medicalSummary}
              </p>
            </div>

            <div>
              <SectionTitle icon={faCalendarCheck} title="Recent visits" />
              <div className="mt-2 space-y-1.5">
                {appointment.recentVisits.map((visit,index:any) => (
                  <div
                    key={index+visit}
                    className="rounded-lg bg-[#F8FAFC] px-3 py-2 text-xs text-[#64748B] ring-1 ring-[#E2E8F0]"
                  >
                    {visit}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionTitle icon={faPills} title="Current medications" />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {appointment.currentMedications.length ? (
                  appointment.currentMedications.map((medication) => (
                    <span
                      key={medication}
                      className="rounded-md bg-[#F8FAFC] px-2 py-1 text-xs font-medium text-[#0F172A] ring-1 ring-[#E2E8F0]"
                    >
                      {medication}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-[#64748B]">
                    No current medications recorded.
                  </span>
                )}
              </div>
            </div>

            <div>
              <SectionTitle icon={faFileMedical} title="Appointment notes" />
              <p className="mt-2 rounded-xl bg-[#F8FAFC] p-3 text-sm leading-6 text-[#64748B] ring-1 ring-[#E2E8F0]">
                {appointment.notes}
              </p>
            </div>

            <div>
              <SectionTitle icon={faBell} title="Update status" />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {statusFlow.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => onStatusChange(status)}
                    className={
                      appointment.status === status
                        ? "rounded-full bg-[#0F172A] px-2.5 py-1 text-[11px] font-semibold text-white"
                        : "rounded-full border border-[#E2E8F0] px-2.5 py-1 text-[11px] font-semibold text-[#64748B] transition hover:bg-[#F8FAFC]"
                    }
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
              <ActionButton
                icon={faStethoscope}
                variant="primary"
                onClick={() => onOpenWorkspace(appointment.id)}
              >
                Open Clinical Workspace
              </ActionButton>
              <ActionButton icon={faUser}>View Patient</ActionButton>
              <ActionButton icon={faCalendarCheck}>Reschedule</ActionButton>
              <ActionButton icon={faBell}>Cancel</ActionButton>
              <ActionButton icon={faComments}>Message Patient</ActionButton>
              <ActionButton icon={faVideo}>Video Consultation</ActionButton>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-4"
          >
            <ScheduleEmptyState
              title="No appointment selected"
              description="Select an appointment to review patient context and quick actions."
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
