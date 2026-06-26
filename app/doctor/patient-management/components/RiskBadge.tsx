"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { cn } from "../../../../utils/cn";
import { riskDotClasses, riskToneClasses } from "./patientStyles";
import type { RiskLevel } from "../types";

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-semibold ring-1 ring-inset", riskToneClasses[risk])}>
      <span className="relative flex h-1.5 w-1.5">
        {risk === "Critical" ? (
          <motion.span
            className={cn("absolute inline-flex h-full w-full rounded-full opacity-50", riskDotClasses[risk])}
            animate={{ scale: [1, 1.9, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
          />
        ) : null}
        <span className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", riskDotClasses[risk])} />
      </span>
      <FontAwesomeIcon icon={faCircleExclamation} className="h-3 w-3" />
      {risk}
    </span>
  );
}