"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import type { AppointmentOption } from "../types";

type AppointmentPickerProps = {
  appointments: AppointmentOption[];
  selectedId: string | null;
  onSelect: (numericAppointmentId: string) => void;
  isLoading?: boolean;
};

export function AppointmentPicker({ appointments, selectedId, onSelect, isLoading }: AppointmentPickerProps) {
  return (
    <label className="flex min-w-0 items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#64748B] sm:w-72">
      <FontAwesomeIcon icon={faCalendarDays} className="h-3.5 w-3.5 flex-none text-[#2563EB]" />
      <select
        value={selectedId ?? ""}
        onChange={(event) => {
          if (event.target.value) onSelect(event.target.value);
        }}
        disabled={isLoading || !appointments.length}
        className="w-full min-w-0 truncate bg-transparent text-xs font-medium text-[#0F172A] outline-none disabled:text-slate-400"
      >
        <option value="" disabled>
          {isLoading ? "Loading appointments..." : appointments.length ? "Select an appointment" : "No appointments found"}
        </option>
        {appointments.map((appointment) => (
          <option key={appointment.id} value={appointment.numericId}>
            {appointment.patientName} — {appointment.date} {appointment.time} ({appointment.status})
          </option>
        ))}
      </select>
    </label>
  );
}
