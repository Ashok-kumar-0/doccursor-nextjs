"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faBell } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { GlobalSearch } from "./GlobalSearch";
import { ProfileDropdown } from "./ProfileDropdown";
import { QuickActionsMenu } from "./QuickActionsMenu";

type TopNavbarProps = {
  onMobileMenu: () => void;
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  onNavigate: (route: string) => void;
};

export function TopNavbar({ onMobileMenu, onOpenSearch, onOpenNotifications, onNavigate }: TopNavbarProps) {
  return (
    <header className="z-20 flex h-16 flex-none items-center gap-3 border-b border-[#E2E8F0] bg-white/92 px-3 shadow-[0_8px_28px_rgba(15,23,42,0.05)] backdrop-blur-xl sm:px-4 md:px-5">
      <motion.button
        type="button"
        onClick={onMobileMenu}
        whileTap={{ scale: 0.96 }}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] lg:hidden"
      >
        <FontAwesomeIcon icon={faBars} className="h-4 w-4" />
      </motion.button>
      <GlobalSearch onOpen={onOpenSearch} />
      <div className="ml-auto flex items-center gap-2">
        <button type="button" onClick={onOpenSearch} className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#2563EB] md:hidden">
          <span className="text-xs font-semibold">K</span>
        </button>
        <QuickActionsMenu onNavigate={onNavigate} onOpenSearch={onOpenSearch} />
        <motion.button
          type="button"
          onClick={onOpenNotifications}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#64748B] shadow-sm transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"
        >
          <FontAwesomeIcon icon={faBell} className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#EF4444] ring-2 ring-white" />
        </motion.button>
        <ProfileDropdown onNavigate={onNavigate} />
      </div>
    </header>
  );
}