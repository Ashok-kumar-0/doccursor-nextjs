"use client";

import Link from "next/link";

interface AppointmentCardProps {
  id: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
  type: string;
  status: "confirmed" | "completed" | "cancelled" | "rescheduled";
}

const statusStyles: Record<string, string> = {
  confirmed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  completed: "bg-blue-100 text-blue-700 border-blue-200",
  cancelled: "bg-rose-100 text-rose-700 border-rose-200",
  rescheduled: "bg-amber-100 text-amber-700 border-amber-200",
};

export default function AppointmentCard({
  id,
  doctor,
  specialty,
  date,
  time,
  location,
  type,
  status,
}: AppointmentCardProps) {
  const initials = doctor.split(" ").map((s) => s[0]).join("");

  return (
    <div className="rounded-2xl border border-[#eef2f6] bg-white p-5 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#f0f4f9] text-sm font-semibold text-[#0b3b5c]">
            {initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-[#1a2a3a]">{doctor}</p>
            <p className="text-xs text-[#6b7f94]">{specialty}</p>
          </div>
        </div>
        <span
          className={`flex-shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
            statusStyles[status]
          }`}
        >
          {status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">Date</p>
          <p className="text-sm font-semibold text-[#1a2a3a]">{date}</p>
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">Time</p>
          <p className="text-sm font-semibold text-[#1a2a3a]">{time}</p>
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">Location</p>
          <p className="text-xs text-[#1a2a3a] truncate">{location}</p>
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">Type</p>
          <p className="text-xs text-[#1a2a3a]">{type}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#f0f4f9]">
        <Link
          href={`/patient/appointments/${id}`}
          className="rounded-lg bg-[#0b3b5c] px-4 py-2 text-xs font-medium text-white hover:bg-[#0e4a6e] transition-colors"
        >
          View Details
        </Link>
        {status === "confirmed" && (
          <>
            <button className="rounded-lg border border-[#d0dbe8] px-4 py-2 text-xs font-medium text-[#4a5b6e] hover:bg-[#f0f4f9] transition-colors">
              Reschedule
            </button>
            <button className="rounded-lg border border-[#d0dbe8] px-4 py-2 text-xs font-medium text-[#0b3b5c] hover:bg-[#f0f4f9] transition-colors">
              Join Session
            </button>
          </>
        )}
        <button className="rounded-lg border border-[#d0dbe8] px-4 py-2 text-xs font-medium text-[#4a5b6e] hover:bg-[#f0f4f9] transition-colors">
          Contact
        </button>
      </div>
    </div>
  );
}
