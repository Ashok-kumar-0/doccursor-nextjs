import type { AppointmentPriority, AppointmentStatus } from "../types";

export const statusClasses: Record<AppointmentStatus, string> = {
  Scheduled: "bg-slate-100 text-[#64748B] ring-[#E2E8F0]",
  Confirmed: "bg-[#06B6D4]/10 text-[#0E7490] ring-[#06B6D4]/20",
  Waiting: "bg-[#F59E0B]/10 text-[#B45309] ring-[#F59E0B]/20",
  "In Progress": "bg-[#2563EB]/10 text-[#1D4ED8] ring-[#2563EB]/20",
  Completed: "bg-[#22C55E]/10 text-[#15803D] ring-[#22C55E]/20",
  Cancelled: "bg-[#EF4444]/10 text-[#B91C1C] ring-[#EF4444]/20",
  "No Show": "bg-[#EF4444]/10 text-[#B91C1C] ring-[#EF4444]/20",
};

export const statusDotClasses: Record<AppointmentStatus, string> = {
  Scheduled: "bg-slate-400",
  Confirmed: "bg-[#06B6D4]",
  Waiting: "bg-[#F59E0B]",
  "In Progress": "bg-[#2563EB]",
  Completed: "bg-[#22C55E]",
  Cancelled: "bg-[#EF4444]",
  "No Show": "bg-[#EF4444]",
};

export const priorityClasses: Record<AppointmentPriority, string> = {
  Low: "bg-[#22C55E]/10 text-[#15803D] ring-[#22C55E]/20",
  Medium: "bg-[#F59E0B]/10 text-[#B45309] ring-[#F59E0B]/20",
  High: "bg-[#EF4444]/10 text-[#B91C1C] ring-[#EF4444]/20",
  Critical: "bg-[#EF4444]/15 text-[#991B1B] ring-[#EF4444]/30",
};