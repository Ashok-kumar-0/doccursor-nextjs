"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { cn } from "../../../../utils/cn";
import { statusClasses, statusDotClasses } from "./appointmentStyles";
import type { AppointmentStatus } from "../types";

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-semibold ring-1 ring-inset", statusClasses[status])}>
      <span className="relative flex h-1.5 w-1.5">
        {status === "Waiting" || status === "In Progress" ? (
          <motion.span className={cn("absolute inline-flex h-full w-full rounded-full opacity-50", statusDotClasses[status])} animate={{ scale: [1, 1.9, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
        ) : null}
        <span className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", statusDotClasses[status])} />
      </span>
      <FontAwesomeIcon icon={faCircleCheck} className="h-3 w-3" />
      {status}
    </span>
  );
}