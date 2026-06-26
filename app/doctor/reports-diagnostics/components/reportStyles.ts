import type { ReportPriority, ReportStatus } from "../types";

export const statusClasses: Record<ReportStatus, string> = {
  Pending: "bg-[#F59E0B]/10 text-[#B45309] ring-[#F59E0B]/20",
  Reviewed: "bg-[#22C55E]/10 text-[#15803D] ring-[#22C55E]/20",
  Flagged: "bg-[#2563EB]/10 text-[#1D4ED8] ring-[#2563EB]/20",
  Critical: "bg-[#EF4444]/15 text-[#991B1B] ring-[#EF4444]/30",
  Archived: "bg-slate-100 text-[#64748B] ring-[#E2E8F0]",
};

export const priorityClasses: Record<ReportPriority, string> = {
  Low: "bg-[#22C55E]/10 text-[#15803D] ring-[#22C55E]/20",
  Medium: "bg-[#F59E0B]/10 text-[#B45309] ring-[#F59E0B]/20",
  High: "bg-[#EF4444]/10 text-[#B91C1C] ring-[#EF4444]/20",
  Critical: "bg-[#EF4444]/15 text-[#991B1B] ring-[#EF4444]/30",
};