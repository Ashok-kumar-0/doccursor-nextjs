"use client";

import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";

const days = Array.from({ length: 30 }, (_, index) => index + 1);

export function MiniCalendar() {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle icon={faCalendarDays} title="January 2026" description="Schedule navigation" />
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-400">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1">
        {days.map((day) => (
          <motion.button
            key={day}
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className={day === 19 ? "h-8 rounded-lg bg-[#2563EB] text-xs font-semibold text-white shadow-[0_8px_18px_rgba(37,99,235,0.24)]" : "h-8 rounded-lg text-xs font-medium text-[#64748B] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"}
          >
            {day}
          </motion.button>
        ))}
      </div>
    </section>
  );
}