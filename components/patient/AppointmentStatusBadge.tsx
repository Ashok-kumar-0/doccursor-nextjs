"use client";

interface AppointmentStatusBadgeProps {
  status: string;
  className?: string;
}

const statusStyles: Record<string, string> = {
  booked: "bg-blue-100 text-blue-700 border-blue-200",
  confirmed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  completed: "bg-slate-100 text-slate-600 border-slate-200",
  cancelled: "bg-rose-100 text-rose-700 border-rose-200",
  rescheduled: "bg-amber-100 text-amber-700 border-amber-200",
  "in-progress": "bg-purple-100 text-purple-700 border-purple-200",
};

export default function AppointmentStatusBadge({ status, className = "" }: AppointmentStatusBadgeProps) {
  const style = statusStyles[status.toLowerCase()] || "bg-slate-100 text-slate-600 border-slate-200";
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${style} ${className}`}>
      {status}
    </span>
  );
}
