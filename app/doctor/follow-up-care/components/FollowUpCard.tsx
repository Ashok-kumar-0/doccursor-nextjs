"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faUserDoctor,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { cn } from "../../../../utils/cn";
import { PriorityBadge } from "./PriorityBadge";
import { StatusBadge } from "./StatusBadge";
import type { FollowUp } from "../types";
import { API_URL } from "@/lib/config";

export function FollowUpCard({
  followUp,
  selected,
  onSelect,
}: {
  followUp: FollowUp;
  selected: boolean;
  onSelect: (followUp: FollowUp) => void;
}) {
  console.log(followUp);
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(followUp)}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, scale: 1.005 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.22 }}
      className={cn(
        "relative w-full rounded-xl border bg-white p-3 text-left shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition hover:border-slate-300",
        selected
          ? "border-[#2563EB] ring-4 ring-[#2563EB]/10"
          : "border-[#E2E8F0]",
      )}
    >
      {selected ? (
        <motion.span
          layoutId="followup-active-accent"
          className="absolute left-0 top-4 h-10 w-1 rounded-r-full bg-[#2563EB]"
          transition={{ duration: 0.24 }}
        />
      ) : null}
      <div className="flex gap-3">
        <img
          src={API_URL+followUp.image}
          alt={`${followUp.patientName} profile`}
          className="h-11 w-11 rounded-xl object-cover ring-1 ring-[#E2E8F0]"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#0F172A]">
                {followUp.patientName}
              </p>
              <p className="mt-1 truncate text-xs text-[#64748B]">
                {followUp.type}
              </p>
            </div>
            <PriorityBadge priority={followUp.priority} />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <StatusBadge status={followUp.status} />
            <span className="rounded-full bg-[#F8FAFC] px-2 py-1 text-[11px] font-semibold text-[#64748B] ring-1 ring-[#E2E8F0]">
              <FontAwesomeIcon
                icon={faCalendarCheck}
                className="mr-1 h-3 w-3 text-[#2563EB]"
              />
              {followUp.dueDate}
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] font-medium text-[#64748B]">
              <span>Progress</span>
              <span>{followUp.progress}%</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#2563EB]"
                style={{ width: `${followUp.progress}%` }}
              />
            </div>
          </div>
          <p className="mt-3 truncate text-[11px] font-medium text-[#64748B]">
            <FontAwesomeIcon
              icon={faUserDoctor}
              className="mr-1 h-3 w-3 text-[#2563EB]"
            />
            {followUp.assignedDoctor}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
