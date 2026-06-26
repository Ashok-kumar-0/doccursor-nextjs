"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faXmark } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { doctorOptions, priorityOptions, statusOptions, typeOptions } from "../mockData";
import type { AppointmentFilters } from "../types";

type FilterDrawerProps = {
  open: boolean;
  filters: AppointmentFilters;
  onClose: () => void;
  onChange: (filters: AppointmentFilters) => void;
};

function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-[#0F172A]">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export function FilterDrawer({ open, filters, onClose, onChange }: FilterDrawerProps) {
  const update = (key: keyof AppointmentFilters, value: string) => onChange({ ...filters, [key]: value });

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button type="button" aria-label="Close filter overlay" onClick={onClose} className="fixed inset-0 z-40 bg-[#0F172A]/20 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
          <motion.aside className="fixed right-0 top-0 z-50 h-full w-full max-w-md border-l border-[#E2E8F0] bg-white p-4 shadow-2xl" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.25, ease: "easeOut" }}>
            <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A]"><FontAwesomeIcon icon={faFilter} className="h-4 w-4 text-[#2563EB]" />Schedule filters</p>
                <p className="mt-1 text-xs text-[#64748B]">Filter by status, priority, type, date and doctor.</p>
              </div>
              <button type="button" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"><FontAwesomeIcon icon={faXmark} className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 space-y-4">
              <SelectField label="Status" value={filters.status} options={statusOptions} onChange={(value) => update("status", value)} />
              <SelectField label="Priority" value={filters.priority} options={priorityOptions} onChange={(value) => update("priority", value)} />
              <SelectField label="Type" value={filters.type} options={typeOptions} onChange={(value) => update("type", value)} />
              <SelectField label="Doctor" value={filters.doctor} options={doctorOptions} onChange={(value) => update("doctor", value)} />
              <SelectField label="Date" value={filters.date} options={["All", "Today", "This Week", "This Month"]} onChange={(value) => update("date", value)} />
            </div>
            <div className="mt-6 flex gap-2">
              <ActionButton icon={faFilter} variant="primary" onClick={onClose}>Apply filters</ActionButton>
              <ActionButton onClick={() => onChange({ status: "All", priority: "All", type: "All", doctor: "All", date: "All" })}>Reset</ActionButton>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}