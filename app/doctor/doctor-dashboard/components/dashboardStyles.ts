import type { StatusTone } from "../../doctor-workspace/types";
import type { QueuePatient, NotificationItem, PriorityAlert, ScheduleSlot } from "../types";

export const priorityTone: Record<QueuePatient["priority"], StatusTone> = {
  Low: "green",
  Medium: "amber",
  High: "red",
  Critical: "red",
};

export const priorityClasses: Record<PriorityAlert["priority"], string> = {
  Low: "border-[#22C55E]/30 bg-[#22C55E]/5 text-[#15803D]",
  Medium: "border-[#F59E0B]/30 bg-[#F59E0B]/5 text-[#B45309]",
  High: "border-[#EF4444]/30 bg-[#EF4444]/5 text-[#B91C1C]",
  Critical: "border-[#EF4444]/40 bg-[#EF4444]/10 text-[#991B1B]",
};

export const scheduleClasses: Record<ScheduleSlot["state"], string> = {
  Current: "border-[#2563EB] bg-[#2563EB]/10 text-[#1D4ED8]",
  Upcoming: "border-[#E2E8F0] bg-white text-[#0F172A]",
  Available: "border-[#22C55E]/30 bg-[#22C55E]/10 text-[#15803D]",
  Completed: "border-slate-200 bg-slate-100 text-[#64748B]",
};

export const notificationTone: Record<NotificationItem["priority"], StatusTone> = {
  Low: "green",
  Medium: "amber",
  High: "red",
  Critical: "red",
};