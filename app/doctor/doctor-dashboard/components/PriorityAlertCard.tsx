"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { StatusBadge } from "../../doctor-workspace/components/StatusBadge";
import { DashboardEmptyState } from "./DashboardSkeletonStates";
import { priorityClasses, priorityTone } from "./dashboardStyles";
import type { PriorityAlert } from "../types";

export function PriorityAlertCard({ alerts }: { alerts: PriorityAlert[] }) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle icon={faCircleExclamation} title="Priority alerts" description="Clinical items that need attention before routine work." />
      {alerts.length ? (
        <div className="mt-4 space-y-2">
          {alerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.22, delay: index * 0.03 }}
              className={`rounded-xl border p-3 ${priorityClasses[alert.priority]}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    <FontAwesomeIcon icon={faBell} className="mr-2 h-3.5 w-3.5 text-current" />
                    {alert.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#64748B]">{alert.summary}</p>
                </div>
                <StatusBadge label={alert.priority} tone={priorityTone[alert.priority]} icon={faCircleExclamation} pulse={alert.priority === "Critical"} />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">{alert.category}</span>
                <ActionButton icon={faCircleExclamation} variant="ghost" className="px-2 py-1.5">{alert.action}</ActionButton>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-4">
          <DashboardEmptyState title="No alerts" description="Priority clinical alerts will appear here when they need review." />
        </div>
      )}
    </section>
  );
}