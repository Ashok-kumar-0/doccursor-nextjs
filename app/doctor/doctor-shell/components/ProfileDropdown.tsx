"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear, faRightFromBracket, faUserDoctor } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function ProfileDropdown({ onNavigate }: { onNavigate: (route: string) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <motion.button
        type="button"
        onClick={() => setOpen((current) => !current)}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="flex h-10 items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-2 shadow-sm transition hover:bg-[#F8FAFC]"
      >
        <img
          src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=160&w=160"
          alt="Doctor avatar"
          className="h-7 w-7 rounded-lg object-cover ring-1 ring-[#E2E8F0]"
        />
        <span className="hidden text-left xl:block">
          <span className="block text-xs font-semibold text-[#0F172A]">Dr. Ava Morrison</span>
          <span className="block text-[11px] text-[#64748B]">Internal Medicine</span>
        </span>
      </motion.button>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-12 z-40 w-72 rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-[0_18px_50px_rgba(15,23,42,0.14)]"
          >
            <div className="flex items-center gap-3 border-b border-[#E2E8F0] px-3 py-3">
              <img
                src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=160&w=160"
                alt="Doctor avatar"
                className="h-10 w-10 rounded-xl object-cover ring-1 ring-[#E2E8F0]"
              />
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Dr. Ava Morrison</p>
                <p className="text-xs text-[#64748B]">Internal Medicine</p>
              </div>
            </div>
            <button type="button" onClick={() => onNavigate("/doctor/settings")} className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[#0F172A] transition hover:bg-[#F8FAFC]">
              <FontAwesomeIcon icon={faUserDoctor} className="h-4 w-4 text-[#2563EB]" />
              Profile
            </button>
            <button type="button" onClick={() => onNavigate("/doctor/settings")} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[#0F172A] transition hover:bg-[#F8FAFC]">
              <FontAwesomeIcon icon={faGear} className="h-4 w-4 text-[#2563EB]" />
              Settings
            </button>
            <button type="button" className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[#EF4444] transition hover:bg-[#EF4444]/5">
              <FontAwesomeIcon icon={faRightFromBracket} className="h-4 w-4" />
              Logout
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}