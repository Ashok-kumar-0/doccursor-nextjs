"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBuilding, faChevronLeft, faChevronRight, faHospital } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../../../utils/cn";
import { navSections, utilityItems } from "../shellData";
import { SidebarItem } from "./SidebarItem";
import { SidebarSection } from "./SidebarSection";

type SidebarProps = {
  collapsed: boolean;
  mobileOpen: boolean;
  currentPath: string;
  onCollapse: () => void;
  onMobileClose: () => void;
  onNavigate: (route: string) => void;
  onOpenNotifications: () => void;
};

function SidebarContent({ collapsed, currentPath, onCollapse, onNavigate, onOpenNotifications }: Omit<SidebarProps, "mobileOpen" | "onMobileClose">) {
  const handleUtilityNavigate = (route: string) => {
    if (route === "notifications") {
      onOpenNotifications();
      return;
    }
    onNavigate(route);
  };

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="border-b border-[#E2E8F0] p-4">
        <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
          <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-[0_10px_24px_rgba(37,99,235,0.24)]">
            <FontAwesomeIcon icon={faHospital} className="h-5 w-5" />
          </div>
          {!collapsed ? (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#0F172A]">Doctor Portal</p>
              <p className="truncate text-xs text-[#64748B]">Northstar Clinic</p>
            </div>
          ) : null}
        </div>
        {!collapsed ? (
          <button type="button" className="mt-4 flex w-full items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-left transition hover:bg-white">
            <span className="flex min-w-0 items-center gap-2 text-xs font-medium text-[#0F172A]">
              <FontAwesomeIcon icon={faBuilding} className="h-3.5 w-3.5 text-[#2563EB]" />
              <span className="truncate">Northstar Primary Care</span>
            </span>
            <FontAwesomeIcon icon={faChevronRight} className="h-3 w-3 text-[#64748B]" />
          </button>
        ) : null}
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
        {navSections.map((section) => (
          <SidebarSection key={section.label} section={section} collapsed={collapsed} currentPath={currentPath} onNavigate={onNavigate} />
        ))}
      </div>

      <div className="border-t border-[#E2E8F0] p-3">
        <div className="space-y-1.5">
          {utilityItems.map((item) => (
            <SidebarItem
              key={item.label}
              item={item}
              active={false}
              collapsed={collapsed}
              onNavigate={item.route === "notifications" ? handleUtilityNavigate : item.route === "/logout" ? () => undefined : handleUtilityNavigate}
            />
          ))}
        </div>
        <motion.button
          type="button"
          onClick={onCollapse}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className={cn("mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white text-xs font-semibold text-[#64748B] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]", collapsed && "px-0")}
        >
          <FontAwesomeIcon icon={collapsed ? faChevronRight : faChevronLeft} className="h-3.5 w-3.5" />
          {!collapsed ? "Collapse" : null}
        </motion.button>
      </div>
    </div>
  );
}

export function Sidebar(props: SidebarProps) {
  return (
    <>
      <motion.aside
        animate={{ width: props.collapsed ? 80 : 280 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="hidden h-screen flex-none border-r border-[#E2E8F0] bg-white shadow-[8px_0_30px_rgba(15,23,42,0.04)] lg:block "
      >
        <SidebarContent {...props} />
      </motion.aside>

      <AnimatePresence>
        {props.mobileOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close sidebar overlay"
              className="fixed inset-0 z-40 bg-[#0F172A]/25 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={props.onMobileClose}
            />
            <motion.aside
              className="fixed left-0 top-0 z-50 h-full w-[280px] border-r border-[#E2E8F0] bg-white shadow-2xl lg:hidden mt-[64px] md:mt-0"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <SidebarContent {...props} collapsed={false} />
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}