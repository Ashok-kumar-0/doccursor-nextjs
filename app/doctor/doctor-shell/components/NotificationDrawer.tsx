"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faXmark } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { shellNotifications } from "../shellData";

const statusClass = {
  Unread: "bg-[#2563EB]/10 text-[#1D4ED8] ring-[#2563EB]/20",
  Reviewed: "bg-slate-100 text-[#64748B] ring-[#E2E8F0]",
  "Action needed": "bg-[#EF4444]/10 text-[#B91C1C] ring-[#EF4444]/20",
};

export function NotificationDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close notification overlay"
            className="fixed inset-0 z-40 bg-[#0F172A]/20 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md border-l border-[#E2E8F0] bg-white p-4 shadow-2xl mt-[64px] md:mt-0"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                  <FontAwesomeIcon icon={faBell} className="h-4 w-4 text-[#2563EB]" />
                  Notification center
                </p>
                <p className="mt-1 text-xs text-[#64748B]">Appointments, messages, reports, follow ups and system alerts.</p>
              </div>
              <button type="button" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]">
                <FontAwesomeIcon icon={faXmark} className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2 overflow-y-auto pr-1">
              {shellNotifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: index * 0.025 }}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]">
                      <FontAwesomeIcon icon={notification.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-[#0F172A]">{notification.title}</p>
                        <span className={`rounded-full px-2 py-1 text-[11px] font-medium ring-1 ring-inset ${statusClass[notification.status]}`}>{notification.status}</span>
                      </div>
                      <p className="mt-1 text-xs leading-5 text-[#64748B]">{notification.description}</p>
                      <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-[#64748B]">
                        <span>{notification.type}</span>
                        <span>{notification.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}