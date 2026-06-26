"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";

export function PatientSearch({ value, onChange, onOpenFilters }: { value: string; onChange: (value: string) => void; onOpenFilters: () => void }) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex min-h-11 flex-1 items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 transition focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-[#2563EB]/10">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="h-4 w-4 text-[#2563EB]" />
          <input
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Search by name, patient ID, phone, email or status"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>
        <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>
          <ActionButton icon={faFilter} onClick={onOpenFilters}>Filters</ActionButton>
        </motion.div>
      </div>
    </div>
  );
}