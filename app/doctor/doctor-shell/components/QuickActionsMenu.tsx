"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { quickCreateActions } from "../shellData";

export function QuickActionsMenu({ onNavigate, onOpenSearch }: { onNavigate: (route: string) => void; onOpenSearch: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <motion.button
        type="button"
        onClick={() => setOpen((current) => !current)}
        whileHover={{ y: -1, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#2563EB] bg-[#2563EB] px-3 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.2)] transition hover:bg-[#1D4ED8]"
      >
        <FontAwesomeIcon icon={faPlus} className="h-3.5 w-3.5" />
        New
      </motion.button>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-11 z-40 w-72 rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-[0_18px_50px_rgba(15,23,42,0.14)]"
          >
            {quickCreateActions.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={() => {
                  setOpen(false);
                  if (action.id === "search") onOpenSearch();
                  else onNavigate(action.route);
                }}
                className="flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-[#F8FAFC]"
              >
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                  <FontAwesomeIcon icon={action.icon} className="h-3.5 w-3.5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[#0F172A]">{action.label}</span>
                  <span className="mt-1 block text-xs leading-5 text-[#64748B]">{action.description}</span>
                </span>
              </button>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}