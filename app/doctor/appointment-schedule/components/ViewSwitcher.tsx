"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDay,
  faCalendarDays,
  faCalendarWeek,
  faList,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { CalendarView } from "../types";

const views: Array<{ id: CalendarView; label: string; icon: IconDefinition }> =
  [
    { id: "day", label: "Day", icon: faCalendarDay },
    { id: "week", label: "Week", icon: faCalendarWeek },
    { id: "month", label: "Month", icon: faCalendarDays },
    { id: "agenda", label: "Agenda", icon: faList },
  ];

export function ViewSwitcher({
  value,
  onChange,
}: {
  value: CalendarView;
  onChange: (view: CalendarView) => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
      {views.map((view) => (
        <button
          key={view.id}
          type="button"
          onClick={() => onChange(view.id)}
          className={
            value === view.id
              ? "relative rounded-lg px-3 py-1.5 text-xs font-semibold text-[#2563EB]"
              : "rounded-lg px-1.5 py-1.5 text-xs font-semibold text-[#64748B] transition hover:bg-white hover:text-[#0F172A]"
          }
        >
          {value === view.id ? (
            <motion.span
              layoutId="appointment-view-active"
              className="absolute inset-0 rounded-lg bg-white shadow-sm"
              transition={{ duration: 0.22 }}
            />
          ) : null}
          <span className="relative inline-flex items-center gap-1.5">
            <FontAwesomeIcon icon={view.icon} className="h-3 w-3" />
            {view.label}
          </span>
        </button>
      ))}
    </div>
  );
}
