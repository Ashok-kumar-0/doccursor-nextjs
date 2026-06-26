"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { ToggleSwitch } from "./ToggleSwitch";
import type { Integration } from "../types";

export function IntegrationCard({
  integration,
  onToggle,
}: {
  integration: Integration;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.22 }}
      className="w-[310px] min-w-[310px] max-w-[310px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex gap-3">
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]">
            <FontAwesomeIcon icon={integration.icon} className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#0F172A]">
              {integration.name}
            </p>
            <p className="mt-1 text-xs leading-5 text-[#64748B]">
              {integration.description}
            </p>
          </div>
        </div>
        <ToggleSwitch checked={integration.connected} onChange={onToggle} />
      </div>
    </motion.div>
  );
}
