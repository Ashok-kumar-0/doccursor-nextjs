import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-solid-svg-icons";
import { timeSlots } from "../mockData";
import type { Appointment } from "../types";

export function AppointmentTimeline({ appointments }: { appointments: Appointment[] }) {
  return (
    <div className="space-y-2">
      {timeSlots.slice(0, 7).map((slot) => {
        const appointment = appointments.find((item) => item.time === slot);
        return (
          <div key={slot} className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
            <span className="w-12 text-xs font-semibold text-[#64748B]"><FontAwesomeIcon icon={faClock} className="mr-1 h-3 w-3 text-[#2563EB]" />{slot}</span>
            <span className="min-w-0 flex-1 truncate text-sm font-medium text-[#0F172A]">{appointment ? appointment.patientName : "Available"}</span>
            <span className="text-xs text-[#64748B]">{appointment?.type ?? "Open slot"}</span>
          </div>
        );
      })}
    </div>
  );
}