"use client";

import type { SearchEntityType } from "@/types/search";

const typeColors: Record<string, string> = {
  doctor: "bg-blue-100 text-blue-700 border-blue-200",
  appointment: "bg-emerald-100 text-emerald-700 border-emerald-200",
  report: "bg-purple-100 text-purple-700 border-purple-200",
  record: "bg-slate-100 text-slate-700 border-slate-200",
  prescription: "bg-amber-100 text-amber-700 border-amber-200",
  treatment: "bg-indigo-100 text-indigo-700 border-indigo-200",
  message: "bg-rose-100 text-rose-700 border-rose-200",
  family: "bg-teal-100 text-teal-700 border-teal-200",
  billing: "bg-emerald-100 text-emerald-700 border-emerald-200",
  insurance: "bg-blue-100 text-blue-700 border-blue-200",
  medication: "bg-amber-100 text-amber-700 border-amber-200",
  goal: "bg-violet-100 text-violet-700 border-violet-200",
  wellness: "bg-green-100 text-green-700 border-green-200",
};

const typeLabels: Record<string, string> = {
  doctor: "Doctor",
  appointment: "Appointment",
  report: "Report",
  record: "Record",
  prescription: "Prescription",
  treatment: "Treatment",
  message: "Message",
  family: "Family",
  billing: "Billing",
  insurance: "Insurance",
  medication: "Medication",
  goal: "Goal",
  wellness: "Wellness",
};

interface SearchCategoryBadgeProps {
  type: SearchEntityType;
  className?: string;
}

export default function SearchCategoryBadge({ type, className = "" }: SearchCategoryBadgeProps) {
  return (
    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium flex-shrink-0 ${typeColors[type] || "bg-slate-100 text-slate-700 border-slate-200"} ${className}`}>
      {typeLabels[type] || type}
    </span>
  );
}
