"use client";

import { useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faBell,
  faBullseye,
  faCalendar,
  faChartColumn,
  faChevronLeft,
  faChevronRight,
  faCircleQuestion,
  faComments,
  faCreditCard,
  faFileMedical,
  faFolderOpen,
  faGear,
  faHeart,
  faLeaf,
  faMagnifyingGlass,
  faMoon,
  faPills,
  faPrescription,
  faRightFromBracket,
  faRoute,
  faShieldHalved,
  faStethoscope,
  faTimeline,
  faTriangleExclamation,
  faUser,
  faUserDoctor,
  faUserGear,
  faUsers,
  faUtensils,
  faPersonRunning,
  faTachometerAlt,
} from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../utils/cn";
import type { ReactNode } from "react";
import "./patient-tailwind.css";
import NotificationCenter from "@/components/notifications/NotificationCenter";
import SearchModal from "@/components/search/SearchModal";
import CommandPalette from "@/components/command/CommandPalette";

// ─── Nav data ───────────────────────────────────────────────────────────────

type PatientNavItem = {
  label: string;
  route: string;
  icon: any;
  primary?: boolean;
};

type PatientNavSection = {
  label: string;
  items: PatientNavItem[];
};

const navSections: PatientNavSection[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", route: "/patient/dashboard", icon: faTachometerAlt, primary: true },
      { label: "Care Journey", route: "/patient/journey", icon: faRoute },
      { label: "Health Timeline", route: "/patient/timeline", icon: faTimeline },
    ],
  },
  {
    label: "Clinical",
    items: [
      { label: "Treatments", route: "/patient/treatments", icon: faStethoscope },
      { label: "Medications", route: "/patient/medications", icon: faPills },
      { label: "Appointments", route: "/patient/appointments", icon: faCalendar },
      { label: "My Doctors", route: "/patient/doctors", icon: faUserDoctor },
      { label: "Medical Records", route: "/patient/records", icon: faFolderOpen },
      { label: "Reports", route: "/patient/reports", icon: faChartColumn },
      { label: "Prescriptions", route: "/patient/prescriptions", icon: faPrescription },
    ],
  },
  {
    label: "Communication",
    items: [
      { label: "Messages", route: "/patient/messages", icon: faComments },
    ],
  },
  {
    label: "Finance",
    items: [
      { label: "Billing", route: "/patient/billing", icon: faCreditCard },
      { label: "Insurance", route: "/patient/insurance", icon: faShieldHalved },
    ],
  },
  {
    label: "Wellness",
    items: [
      { label: "Family", route: "/patient/family", icon: faUsers },
      { label: "Wellness", route: "/patient/wellness", icon: faLeaf },
      { label: "Nutrition", route: "/patient/nutrition", icon: faUtensils },
      { label: "Fitness", route: "/patient/fitness", icon: faPersonRunning },
      { label: "Sleep", route: "/patient/sleep", icon: faMoon },
      { label: "Health Goals", route: "/patient/goals", icon: faBullseye },
      { label: "Emergency Hub", route: "/patient/emergency", icon: faTriangleExclamation },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Health Profile", route: "/patient/profile", icon: faUser },
      { label: "Settings", route: "/patient/settings", icon: faUserGear },
    ],
  },
];

const utilityItems: PatientNavItem[] = [
  { label: "Help Center", route: "/patient/help", icon: faCircleQuestion },
  { label: "Notifications", route: "notifications", icon: faBell },
  { label: "Logout", route: "/logout", icon: faRightFromBracket },
];

// ─── Tooltip ─────────────────────────────────────────────────────────────────

function SidebarTooltip({ label, visible }: { label: string; visible: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, x: -4, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -4, scale: 0.96 }}
          transition={{ duration: 0.18 }}
          className="pointer-events-none absolute left-[68px] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-[0_12px_30px_rgba(15,23,42,0.12)]"
        >
          {label}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

// ─── Sidebar item ─────────────────────────────────────────────────────────────

function SidebarItem({
  item,
  active,
  collapsed,
  onNavigate,
}: {
  item: PatientNavItem;
  active: boolean;
  collapsed: boolean;
  onNavigate: (route: string) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative">
      <motion.button
        type="button"
        onClick={() => onNavigate(item.route)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ x: collapsed ? 0 : 2, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "group relative flex h-10 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
          collapsed && "justify-center px-0",
          active
            ? "bg-[#2563EB]/10 text-[#1D4ED8]"
            : "text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A]",
          item.primary && !active &&
            "bg-[#0F172A] text-white shadow-[0_10px_24px_rgba(15,23,42,0.16)] hover:bg-slate-800 hover:text-white",
        )}
      >
        {active ? (
          <motion.span
            layoutId="patient-active-accent"
            className="absolute left-0 top-2 h-6 w-1 rounded-r-full bg-[#2563EB]"
            transition={{ duration: 0.24 }}
          />
        ) : null}
        <span
          className={cn(
            "flex h-7 w-7 flex-none items-center justify-center rounded-lg transition-colors",
            active
              ? "bg-white text-[#2563EB] shadow-sm"
              : item.primary
              ? "bg-white/10 text-white"
              : "text-current group-hover:bg-white",
          )}
        >
          <FontAwesomeIcon icon={item.icon} className="h-4 w-4" />
        </span>
        {!collapsed ? <span className="truncate">{item.label}</span> : null}
      </motion.button>
      {collapsed ? <SidebarTooltip label={item.label} visible={hovered} /> : null}
    </div>
  );
}

// ─── Sidebar section ──────────────────────────────────────────────────────────

function SidebarSection({
  section,
  collapsed,
  currentPath,
  onNavigate,
}: {
  section: PatientNavSection;
  collapsed: boolean;
  currentPath: string;
  onNavigate: (route: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      {!collapsed ? (
        <p className="px-3 pt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          {section.label}
        </p>
      ) : null}
      {section.items.map((item) => (
        <SidebarItem
          key={item.route}
          item={item}
          active={currentPath.startsWith(item.route)}
          collapsed={collapsed}
          onNavigate={onNavigate}
        />
      ))}
    </div>
  );
}

// ─── Sidebar content (shared between desktop + mobile) ────────────────────────

function SidebarContent({
  collapsed,
  currentPath,
  onCollapse,
  onNavigate,
  onOpenNotifications,
}: {
  collapsed: boolean;
  currentPath: string;
  onCollapse: () => void;
  onNavigate: (route: string) => void;
  onOpenNotifications: () => void;
}) {
  const handleUtility = (route: string) => {
    if (route === "notifications") { onOpenNotifications(); return; }
    onNavigate(route);
  };

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Brand */}
      {/* <div className="border-b border-[#E2E8F0] p-4">
        <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
          <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-[0_10px_24px_rgba(37,99,235,0.24)]">
            <FontAwesomeIcon icon={faHeart} className="h-5 w-5" />
          </div>
          {!collapsed ? (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#0F172A]">Patient Portal</p>
              <p className="truncate text-xs text-[#64748B]">Jane Doe</p>
            </div>
          ) : null}
        </div>
        {!collapsed ? (
          <button
            type="button"
            className="mt-4 flex w-full items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-left transition hover:bg-white"
          >
            <span className="flex min-w-0 items-center gap-2 text-xs font-medium text-[#0F172A]">
              <FontAwesomeIcon icon={faFileMedical} className="h-3.5 w-3.5 text-[#2563EB]" />
              <span className="truncate">View Health Summary</span>
            </span>
            <FontAwesomeIcon icon={faChevronRight} className="h-3 w-3 text-[#64748B]" />
          </button>
        ) : null}
      </div> */}

       <motion.button
          type="button"
          onClick={onCollapse}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white text-xs font-semibold text-[#64748B] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]",
            collapsed && "px-0",
          )}
        >
          <FontAwesomeIcon icon={collapsed ? faChevronRight : faChevronLeft} className="h-3.5 w-3.5" />
          {!collapsed ? "Collapse" : null}
        </motion.button>

      {/* Nav */}
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
        {navSections.map((section) => (
          <SidebarSection
            key={section.label}
            section={section}
            collapsed={collapsed}
            currentPath={currentPath}
            onNavigate={onNavigate}
          />
        ))}
      </div>

      {/* Bottom utility + collapse */}
      <div className="border-t border-[#E2E8F0] p-3">
        {/* <div className="space-y-1.5">
          {utilityItems.map((item) => (
            <SidebarItem
              key={item.label}
              item={item}
              active={false}
              collapsed={collapsed}
              onNavigate={handleUtility}
            />
          ))}
        </div> */}
        {/* <motion.button
          type="button"
          onClick={onCollapse}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white text-xs font-semibold text-[#64748B] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]",
            collapsed && "px-0",
          )}
        >
          <FontAwesomeIcon icon={collapsed ? faChevronRight : faChevronLeft} className="h-3.5 w-3.5" />
          {!collapsed ? "Collapse" : null}
        </motion.button> */}
      </div>
    </div>
  );
}

// ─── Layout ───────────────────────────────────────────────────────────────────

export default function PatientLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const navigate = useCallback(
    (route: string) => {
      setMobileOpen(false);
      router.push(route);
    },
    [router],
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC] text-[#0F172A]">
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpen={() => setSearchOpen(true)}
        placeholder="Search doctors, records, reports..."
      />
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpen={() => setCommandOpen(true)}
      />

      {/* ── Desktop sidebar ── */}
      <motion.aside
        animate={{ width: collapsed ? 80 : 280 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="hidden h-screen flex-none border-r border-[#E2E8F0] bg-white shadow-[8px_0_30px_rgba(15,23,42,0.04)] lg:block"
      >
        <SidebarContent
          collapsed={collapsed}
          currentPath={pathname}
          onCollapse={() => setCollapsed((c) => !c)}
          onNavigate={navigate}
          onOpenNotifications={() => setNotificationsOpen(true)}
        />
      </motion.aside>

      {/* ── Mobile sidebar ── */}
      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close sidebar overlay"
              className="fixed inset-0 z-40 bg-[#0F172A]/25 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed left-0 top-0 z-50 h-full w-[280px] border-r border-[#E2E8F0] bg-white shadow-2xl lg:hidden"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <SidebarContent
                collapsed={false}
                currentPath={pathname}
                onCollapse={() => setCollapsed((c) => !c)}
                onNavigate={navigate}
                onOpenNotifications={() => setNotificationsOpen(true)}
              />
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>

      {/* ── Main ── */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top navbar */}
        <header className="z-20 flex h-16 flex-none items-center gap-3 border-b border-[#E2E8F0] bg-white/92 px-3 shadow-[0_8px_28px_rgba(15,23,42,0.05)] backdrop-blur-xl sm:px-4 md:px-5">
          {/* Mobile menu button */}
          <motion.button
            type="button"
            onClick={() => setMobileOpen(true)}
            whileTap={{ scale: 0.96 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] lg:hidden"
          >
            <FontAwesomeIcon icon={faBars} className="h-4 w-4" />
          </motion.button>

          {/* Search bar */}
          <motion.button
            type="button"
            onClick={() => setSearchOpen(true)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.2 }}
            className="hidden h-10 w-full max-w-xl items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-left text-sm text-[#64748B] transition hover:border-slate-300 hover:bg-white hover:shadow-sm md:flex"
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} className="h-4 w-4 text-[#2563EB]" />
            <span className="min-w-0 flex-1 truncate">Search doctors, records, reports...</span>
            <span className="rounded-md border border-[#E2E8F0] bg-white px-1.5 py-0.5 text-[11px] font-semibold text-[#64748B]">
              Ctrl K
            </span>
          </motion.button>

          <div className="ml-auto flex items-center gap-2">
            {/* Mobile search icon */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#2563EB] md:hidden"
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} className="h-4 w-4" />
            </button>

            {/* Notifications */}
            <motion.button
              type="button"
              onClick={() => setNotificationsOpen(true)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#64748B] shadow-sm transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"
            >
              <FontAwesomeIcon icon={faBell} className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#EF4444] ring-2 ring-white" />
            </motion.button>

            {/* Profile */}
            <motion.button
              type="button"
              onClick={() => navigate("/patient/profile")}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="flex h-10 items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-2 shadow-sm transition hover:bg-[#F8FAFC]"
            >
              <div className="flex h-7 w-7 flex-none items-center justify-center rounded-lg bg-[#EFF6FF] text-xs font-semibold text-[#2563EB] ring-1 ring-[#E2E8F0]">
                JD
              </div>
              <span className="hidden text-left xl:block">
                <span className="block text-xs font-semibold text-[#0F172A]">Jane Doe</span>
                <span className="block text-[11px] text-[#64748B]">Patient</span>
              </span>
            </motion.button>
          </div>
        </header>

        {/* Page content */}
        <main className="min-h-0 flex-1 overflow-y-auto bg-[#F8FAFC]">{children}</main>
      </div>
    </div>
  );
}