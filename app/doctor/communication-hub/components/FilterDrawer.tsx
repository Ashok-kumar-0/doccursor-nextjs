"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faXmark } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { inboxFilters } from "../mockData";
import type { InboxFilter } from "../types";

export function FilterDrawer({ open, value, onChange, onClose }: { open: boolean; value: InboxFilter; onChange: (value: InboxFilter) => void; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button type="button" aria-label="Close communication filter overlay" onClick={onClose} className="fixed inset-0 z-40 bg-[#0F172A]/20 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
          <motion.aside className="fixed right-0 top-0 z-50 h-full w-full max-w-md border-l border-[#E2E8F0] bg-white p-4 shadow-2xl" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.25, ease: "easeOut" }}>
            <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4"><div><p className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A]"><FontAwesomeIcon icon={faFilter} className="h-4 w-4 text-[#2563EB]" />Inbox filters</p><p className="mt-1 text-xs text-[#64748B]">Filter by unread, urgent, shared reports, follow-ups and call types.</p></div><button type="button" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"><FontAwesomeIcon icon={faXmark} className="h-4 w-4" /></button></div>
            <div className="mt-4 grid gap-2">{inboxFilters.map((filter) => <button key={filter} type="button" onClick={() => { onChange(filter); onClose(); }} className={value === filter ? "rounded-xl bg-[#2563EB] px-3 py-3 text-left text-sm font-semibold text-white" : "rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3 text-left text-sm font-semibold text-[#64748B] transition hover:bg-white hover:text-[#0F172A]"}>{filter}</button>)}</div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}