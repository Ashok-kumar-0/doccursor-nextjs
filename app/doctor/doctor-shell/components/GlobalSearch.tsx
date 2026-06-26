"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

export function GlobalSearch({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2 }}
      className="hidden h-10 w-full max-w-xl items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-left text-sm text-[#64748B] transition hover:border-slate-300 hover:bg-white hover:shadow-sm md:flex"
    >
      <FontAwesomeIcon icon={faMagnifyingGlass} className="h-4 w-4 text-[#2563EB]" />
      <span className="min-w-0 flex-1 truncate">Search patients, appointments, reports, prescriptions...</span>
      <span className="rounded-md border border-[#E2E8F0] bg-white px-1.5 py-0.5 text-[11px] font-semibold text-[#64748B]">Ctrl K</span>
    </motion.button>
  );
}