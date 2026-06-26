"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { cn } from "../../../../utils/cn";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { StatusTone } from "../types";

const toneStyles: Record<StatusTone, string> = {
  green: "bg-[#22C55E]/10 text-[#15803D] ring-[#22C55E]/20",
  amber: "bg-[#F59E0B]/10 text-[#B45309] ring-[#F59E0B]/20",
  red: "bg-[#EF4444]/10 text-[#B91C1C] ring-[#EF4444]/20",
  blue: "bg-[#06B6D4]/10 text-[#0E7490] ring-[#06B6D4]/20",
  slate: "bg-slate-100 text-[#64748B] ring-[#E2E8F0]",
  violet: "bg-[#2563EB]/10 text-[#1D4ED8] ring-[#2563EB]/20",
};

const dotStyles: Record<StatusTone, string> = {
  green: "bg-[#22C55E]",
  amber: "bg-[#F59E0B]",
  red: "bg-[#EF4444]",
  blue: "bg-[#06B6D4]",
  slate: "bg-slate-400",
  violet: "bg-[#2563EB]",
};

type StatusBadgeProps = {
  label: string;
  tone?: StatusTone;
  pulse?: boolean;
  icon?: IconDefinition;
  className?: string;
};

export function StatusBadge({ label, tone = "slate", pulse = false, icon, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-medium ring-1 ring-inset",
        toneStyles[tone],
        className,
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        {pulse ? (
          <motion.span
            className={cn("absolute inline-flex h-full w-full rounded-full opacity-50", dotStyles[tone])}
            animate={{ scale: [1, 1.9, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
          />
        ) : null}
        <span className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", dotStyles[tone])} />
      </span>
      {icon ? <FontAwesomeIcon icon={icon} className="h-3 w-3" /> : null}
      {label}
    </span>
  );
}