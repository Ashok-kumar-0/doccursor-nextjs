"use client";

import { AnimatePresence, motion } from "framer-motion";

export function SidebarTooltip({ label, visible }: { label: string; visible: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, x: -4, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -4, scale: 0.96 }}
          transition={{ duration: 0.18 }}
          className="pointer-events-none absolute left-[68px] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-[0_12px_30px_rgba(15,23,42,0.12)]"
        >
          {label}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}