"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { timeRanges } from "../mockData";
import type { TimeRange } from "../types";

export function TimeFilterBar({
  value,
  onChange,
}: {
  value: TimeRange;
  onChange: (range: TimeRange) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
      {timeRanges.map((range) => (
        <button
          key={range}
          type="button"
          onClick={() => onChange(range)}
          className={
            value === range
              ? "relative rounded-lg px-3 py-1.5 text-xs font-semibold text-[#2563EB]"
              : "rounded-lg px-3 py-1.5 text-xs font-semibold text-[#64748B] transition hover:bg-white hover:text-[#0F172A]"
          }
        >
          {value === range ? (
            <motion.span
              layoutId="analytics-time-active"
              className="absolute inset-0 rounded-lg bg-white shadow-sm"
              transition={{ duration: 0.22 }}
            />
          ) : null}
          <span className="relative inline-flex items-center gap-1.5">
            <FontAwesomeIcon icon={faCalendarDays} className="h-3 w-3" />
            {range}
          </span>
        </button>
      ))}
    </div>
  );
}
