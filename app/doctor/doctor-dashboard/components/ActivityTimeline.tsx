"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faClipboardCheck, faFileWaveform, faMessage, faPills } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { DashboardEmptyState } from "./DashboardSkeletonStates";
import type { ActivityItem } from "../types";

const activityIcons: Record<ActivityItem["type"], IconDefinition> = {
  Consultation: faClipboardCheck,
  Prescription: faPills,
  Report: faFileWaveform,
  "Follow-up": faCalendarCheck,
  Message: faMessage,
};

export function ActivityTimeline({ items }: { items: ActivityItem[] }) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle icon={faClipboardCheck} title="Recent activity" description="Chronological clinical actions from this shift." />
      {items.length ? (
        <div className="relative mt-4 space-y-3 before:absolute before:left-4 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-[#E2E8F0]">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, delay: index * 0.025 }}
              className="relative pl-10"
            >
              <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]">
                <FontAwesomeIcon icon={activityIcons[item.type]} className="h-3.5 w-3.5" />
              </span>
              <div className="rounded-xl bg-[#F8FAFC] px-3 py-2 ring-1 ring-[#E2E8F0]">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-[#0F172A]">{item.title}</p>
                  <span className="text-[11px] font-medium text-[#64748B]">{item.time}</span>
                </div>
                <p className="mt-1 text-xs leading-5 text-[#64748B]">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-4">
          <DashboardEmptyState title="No activity yet" description="Clinical actions from this shift will be shown here." />
        </div>
      )}
    </section>
  );
}