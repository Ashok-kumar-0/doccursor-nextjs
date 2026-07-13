"use client";

import {
  faCalendarDays,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";

interface MiniCalendarProps {
  selectedDate?: Date;
  onDateSelect?: (date: Date) => void;
}

export function MiniCalendar({
  selectedDate,
  onDateSelect,
}: MiniCalendarProps) {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const activeDate = selectedDate ?? today;

  const monthName = currentMonth.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);

    // Monday = 0
    const startDay = (firstDay.getDay() + 6) % 7;

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: (number | null)[] = [];

    for (let i = 0; i < startDay; i++) {
      cells.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(day);
    }

    return cells;
  }, [currentMonth]);

  const previousMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1),
    );
  };

  const nextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1),
    );
  };

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle
        icon={faCalendarDays}
        title="Calendar"
        description="Schedule navigation"
      />

      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={previousMonth}
          className="h-8 w-8 rounded-lg hover:bg-slate-100"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>

        <h3 className="font-semibold text-[#0F172A]">{monthName}</h3>

        <button
          onClick={nextMonth}
          className="h-8 w-8 rounded-lg hover:bg-slate-100"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-400">
        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
          <span key={`${day}-${index}`}>{day}</span>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-1">
        {calendarDays.map((day, index) => {
          if (!day) {
            return <div key={index} className="h-9" />;
          }

          const date = new Date(
            currentMonth.getFullYear(),
            currentMonth.getMonth(),
            day,
          );

          const isToday = date.toDateString() === today.toDateString();

          const isSelected = date.toDateString() === activeDate.toDateString();

          return (
            <motion.button
              key={date.toISOString()}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={() => onDateSelect?.(date)}
              className={`h-9 rounded-lg text-xs font-medium transition
                ${
                  isSelected
                    ? "bg-[#2563EB] text-white shadow-[0_8px_18px_rgba(37,99,235,0.24)]"
                    : isToday
                      ? "border border-[#2563EB] text-[#2563EB]"
                      : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                }`}
            >
              {day}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
