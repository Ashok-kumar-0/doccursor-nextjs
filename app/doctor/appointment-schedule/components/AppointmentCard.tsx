"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faGripVertical,
  faMessage,
  faStethoscope,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { StatusBadge } from "./StatusBadge";
import { PriorityBadge } from "./PriorityBadge";
import type { Appointment } from "../types";
import { API_URL } from "@/lib/config";

type AppointmentCardProps = {
  appointment: Appointment;
  selected: boolean;
  compact?: boolean;
  onSelect: (appointment: Appointment) => void;
  onDragStart: (appointmentId: string) => void;
  onOpenWorkspace: (appointmentId: string) => void;
};

export function AppointmentCard({
  appointment,
  selected,
  compact = false,
  onSelect,
  onDragStart,
  onOpenWorkspace,
}: AppointmentCardProps) {
  const canStartConsultation =
    appointment.isOnline === true &&
    appointment.paymentStatus?.toLowerCase() === "paid" &&
    ["confirmed", "in_progress"].includes(
      appointment.rawAppointmentStatus?.toLowerCase() ?? "",
    );

  console.log("DOCTOR APPOINTMENT:", {
    id: appointment.id,
    type: appointment.type,
    consultationType: appointment.consultationType,
    isOnline: appointment.isOnline,
    paymentStatus: appointment.paymentStatus,
    rawAppointmentStatus: appointment.rawAppointmentStatus,
    status: appointment.status,
  });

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
    <motion.div
      layout
      role="button"
      tabIndex={0}
      draggable
      onDragStart={() => onDragStart(appointment.id)}
      onClick={() => onSelect(appointment)}
      onKeyDown={(event) => {
        if (event.key === "Enter") onSelect(appointment);
      }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, scale: 1.005 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.22 }}
      className={
        selected
          ? "relative rounded-xl border border-[#2563EB] bg-white p-3 shadow-[0_14px_34px_rgba(37,99,235,0.12)] ring-4 ring-[#2563EB]/10"
          : "relative rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition hover:border-slate-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.07)]"
      }
    >
      {selected ? (
        <motion.span
          layoutId="appointment-selected-accent"
          className="absolute left-0 top-4 h-10 w-1 rounded-r-full bg-[#2563EB]"
          transition={{ duration: 0.24 }}
        />
      ) : null}
      <div className="flex flex-column items-start  gap-3">
        <span className="mt-1 cursor-grab text-[#CBD5E1] active:cursor-grabbing">
          <FontAwesomeIcon icon={faGripVertical} className="h-4 w-4" />
        </span>
        <img
          src={
            appointment.patientPhoto
              ? `${API_URL}${appointment.patientPhoto}`
              : "https://t3.ftcdn.net/jpg/17/27/48/34/360_F_1727483448_QIogwQw2kmvasfZHD30DKqZwkJEExQXu.jpg"
          }
          alt={`${appointment.patientName} profile`}
          className="h-11 w-11 flex-none rounded-xl object-cover ring-1 ring-[#E2E8F0]"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#0F172A]">
                {appointment.patientName}
              </p>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1">
                  <FontAwesomeIcon
                    icon={faClock}
                    className="h-3 w-3 text-[#2563EB]"
                  />
                  {formatTime(appointment.time)}
                </span>
                <span>{appointment.duration}</span>
                <span>{appointment.type}</span>
                <span>{appointment.id}</span>
              </p>
            </div>
            <PriorityBadge priority={appointment.priority} />
          </div>
          {!compact ? (
            <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#64748B]">
              {appointment.notes}
            </p>
          ) : null}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <StatusBadge status={appointment.status} />
            <div
              className="flex gap-1.5"
              onClick={(event) => event.stopPropagation()}
            >
              {appointment.isOnline &&
              appointment.paymentStatus?.toLowerCase() === "paid" &&
              appointment.rawAppointmentStatus?.toLowerCase() ===
                "confirmed" ? (
                <ActionButton
                  icon={faVideo}
                  variant="primary"
                  className="p-2  bg-[#2563EB] rounded-xl"
                  onClick={() => {
                    const numericId = Number(appointment.id.replace(/\D/g, ""));

                    if (numericId) {
                      window.location.href = `/consultation/${numericId}`;
                    }
                  }}
                >
                  {appointment.status === "In Progress"
                    ? "Rejoin"
                    : "Start Call"}
                </ActionButton>
              ) : null}

              {!compact ? (
                <>
                  <ActionButton
                    icon={faStethoscope}
                    variant="ghost"
                    className="px-2 py-1.5"
                    onClick={() => onOpenWorkspace(appointment.id)}
                  >
                    Workspace
                  </ActionButton>

                  <ActionButton
                    icon={faMessage}
                    variant="ghost"
                    className="px-2 py-1.5"
                  >
                    Message
                  </ActionButton>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-3 rounded-lg bg-[#F8FAFC] p-2 text-xs leading-5 text-[#64748B] ring-1 ring-[#E2E8F0]"
          >
            {appointment.age} years, {appointment.gender}.{" "}
            {appointment.riskLevel}. Last visit {appointment.lastVisit}.{" "}
            {appointment.recentDiagnosis}.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
