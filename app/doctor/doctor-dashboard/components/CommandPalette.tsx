"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faFileWaveform, faMessage, faPills, faUser, faXmark } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { SearchResult } from "../types";

const resultIcons: Record<SearchResult["category"], IconDefinition> = {
  Patient: faUser,
  Appointment: faCalendarCheck,
  Report: faFileWaveform,
  Prescription: faPills,
  Message: faMessage,
};

export function CommandPalette({ open, onClose, results }: { open: boolean; onClose: () => void; results: SearchResult[] }) {
  const [query, setQuery] = useState("");
  const filteredResults = useMemo(
    () => results.filter((result) => `${result.label} ${result.category} ${result.detail}`.toLowerCase().includes(query.toLowerCase())),
    [query, results],
  );

  return (
    <AnimatePresence>
      {open ? (
        <motion.div className="fixed inset-0 z-50 flex items-start justify-center bg-[#0F172A]/25 px-4 pt-[12vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#E2E8F0] px-4 py-3">
              <FontAwesomeIcon icon={faUser} className="h-4 w-4 text-[#2563EB]" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") onClose();
                }}
                placeholder="Search patients, appointments, reports, prescriptions, messages"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <button type="button" onClick={onClose} className="rounded-lg px-2 py-1 text-[#64748B] transition hover:bg-slate-100 hover:text-[#0F172A]">
                <FontAwesomeIcon icon={faXmark} className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[420px] overflow-y-auto p-2">
              {filteredResults.length ? (
                filteredResults.map((result, index) => (
                  <motion.button
                    key={result.id}
                    type="button"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.015 }}
                    className="flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-[#F8FAFC]"
                  >
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                      <FontAwesomeIcon icon={resultIcons[result.category]} className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-[#0F172A]">{result.label}</span>
                      <span className="mt-1 block text-xs text-[#64748B]">{result.category} - {result.detail}</span>
                    </span>
                  </motion.button>
                ))
              ) : (
                <div className="px-4 py-8 text-center text-sm text-[#64748B]">No matching clinical results.</div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}