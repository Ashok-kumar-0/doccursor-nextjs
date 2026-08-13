"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import SearchModal from "@/components/search/SearchModal";
import NotificationCenter from "@/components/notifications/NotificationCenter";
import CommandPalette from "@/components/command/CommandPalette";
import { cn } from "../../utils/cn";
import "./patient-tailwind.css";
import {
  LayoutDashboard,
  Stethoscope,
  CalendarDays,
  Users,
  MessageCircle,
  FileText,
  ShieldAlert,
  User,
} from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircle,
  faRoute,
  faClockRotateLeft,
  faBriefcaseMedical,
  faPills,
  faCalendarDays,
  faUserDoctor,
  faComments,
  faFolderOpen,
  faChartColumn,
  faPrescriptionBottleMedical,
  faCreditCard,
  faShieldHalved,
  faUsers,
  faLeaf,
  faBowlFood,
  faPersonRunning,
  faBed,
  faBullseye,
  faTriangleExclamation,
  faUser,
  faGear,
} from "@fortawesome/free-solid-svg-icons";

const navItems = [
  {
    label: "Dashboard",
    href: "/patient/dashboard",
    icon: faCircle,
    lucide: LayoutDashboard,
  },
  {
    label: "Care Journey",
    href: "/patient/journey",
    icon: faRoute,
  },
  {
    label: "Health Timeline",
    href: "/patient/timeline",
    icon: faClockRotateLeft,
  },
  {
    label: "Treatments",
    href: "/patient/treatments",
    icon: faBriefcaseMedical,
  },
  {
    label: "Medications",
    href: "/patient/medications",
    icon: faPills,
  },
  {
    label: "Appointments",
    href: "/patient/appointments",
    icon: faCalendarDays,
    lucide: CalendarDays,
  },
  {
    label: "My Doctors",
    href: "/patient/doctors",
    icon: faUserDoctor,
    lucide: Users,
  },
  {
    label: "Messages",
    href: "/patient/messages",
    icon: faComments,
    lucide: MessageCircle,
  },
  // {
  //   label: "Medical Records",
  //   href: "/patient/records",
  //   icon: faFolderOpen,
  //   lucide: FileText,
  // },
  {
    label: "Reports",
    href: "/patient/reports",
    icon: faChartColumn,
  },
  {
    label: "Prescriptions",
    href: "/patient/prescriptions",
    icon: faPrescriptionBottleMedical,
  },
  {
    label: "Billing",
    href: "/patient/billing",
    icon: faCreditCard,
  },
  {
    label: "Insurance",
    href: "/patient/insurance",
    icon: faShieldHalved,
  },
  {
    label: "Family",
    href: "/patient/family",
    icon: faUsers,
  },
  {
    label: "Wellness",
    href: "/patient/wellness",
    icon: faLeaf,
  },
  {
    label: "Nutrition",
    href: "/patient/nutrition",
    icon: faBowlFood,
  },
  {
    label: "Fitness",
    href: "/patient/fitness",
    icon: faPersonRunning,
  },
  {
    label: "Sleep",
    href: "/patient/sleep",
    icon: faBed,
  },
  {
    label: "Health Goals",
    href: "/patient/goals",
    icon: faBullseye,
  },
  {
    label: "Emergency Hub",
    href: "/patient/emergency",
    icon: faTriangleExclamation,
    lucide: ShieldAlert,
  },
  // {
  //   label: "Health Profile",
  //   href: "/patient/profile",
  //   icon: faUser,
  //   lucide: User,
  // },
  // {
  //   label: "Settings",
  //   href: "/patient/settings",
  //   icon: faGear,
  // },
];

const bottomNav = [
  { label: "Home", href: "/patient/dashboard", icon: LayoutDashboard },
  {
    label: "Appointments",
    href: "/patient/appointments",
    icon: CalendarDays,
  },
  { label: "Doctors", href: "/patient/doctors", icon: Users },
  { label: "Messages", href: "/patient/messages", icon: MessageCircle },
  { label: "Profile", href: "/patient/profile", icon: User },
];

export default function PatientLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  const handleSearchOpen = useCallback(() => setSearchOpen(true), []);
  const handleSearchClose = useCallback(() => setSearchOpen(false), []);
  const handleCommandOpen = useCallback(() => setCommandOpen(true), []);
  const handleCommandClose = useCallback(() => setCommandOpen(false), []);

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background">
      <SearchModal
        isOpen={searchOpen}
        onClose={handleSearchClose}
        onOpen={handleSearchOpen}
        placeholder="Search doctors, records, reports..."
      />
      <CommandPalette
        isOpen={commandOpen}
        onClose={handleCommandClose}
        onOpen={handleCommandOpen}
      />

      {sidebarOpen && (
        <button
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      <aside
        className={`
    fixed inset-y-0 left-0 z-50
    flex w-[300px] flex-col
    bg-card border-r border-border shadow-level-2
    transition-transform duration-300 ease-out mt-[65px] md:mt-0

    md:relative
    md:w-64
    md:shrink-0
    md:translate-x-0

    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
  `}
      >
        <div className="flex px-3 h-[70px] items-center flex-col bg-white">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-on-primary text-sm font-bold shadow-level-1">
            H
          </div>
          <div className="flex flex-col">
            <span className="text-[1.0625rem] font-semibold tracking-tight text-primary leading-none">
              HealthHub
            </span>
            <span className="text-[0.6875rem] font-medium uppercase tracking-widest text-text-muted">
              Premium Care
            </span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 patient-nav">
          <p className="ds-label px-3 py-2">Main</p>
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                pathname.startsWith(item.href + "/") ||
                (item.href === "/patient/dashboard" &&
                  pathname === "/patient/dashboard");
              const Icon = (item as any).lucide;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`group flex h-11 items-center gap-3 rounded-xl px-3.5 text-[0.875rem] font-medium transition-all motion-pressable ${
                    isActive
                      ? "bg-primary text-white shadow-level-1 hover:bg-primary"
                      : "text-text-secondary hover:bg-surface-subtle hover:text-text-primary"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg text-[0.9375rem] transition-colors ${
                      isActive
                        ? "bg-white/15"
                        : "bg-surface-subtle group-hover:bg-surface-hover"
                    }`}
                  >
                    {Icon ? (
                      <Icon className="h-4 w-4" />
                    ) : (
                      <FontAwesomeIcon icon={item.icon} className="h-4 w-4" />
                    )}
                  </span>

                  <span className="truncate">{item.label}</span>

                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white/80" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* <div className="border-t border-border p-4">
          <div className="flex items-center gap-3 rounded-xl bg-surface-subtle p-3 ring-1 ring-border">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-hover text-primary text-sm font-semibold ring-1 ring-border">
              JD
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold tracking-tight">
                Jane Doe
              </p>
              <p className="truncate text-xs text-text-muted">Premium • A+</p>
            </div>
            <div className="h-2 w-2 rounded-full bg-success" />
          </div>
        </div> */}
      </aside>

      <div className="flex  min-w-0 flex-1 flex-col">
        {/* <div className="md:pl-64"> */}
        <header className="sticky top-0 z-30 hidden h-[64px] items-center gap-3 border-b border-border bg-card/80 px-6 backdrop-blur-xl md:flex">
          <button
            onClick={handleSearchOpen}
            className="flex h-10 max-w-md flex-1 items-center gap-2 rounded-xl border border-border bg-card-muted px-4 text-sm text-text-muted transition-all hover:border-border-strong hover:text-text-primary"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="7" cy="7" r="5" />
              <path d="M11 11l3.5 3.5" />
            </svg>
            <span className="flex-1 text-left">
              Search doctors, records, reports...
            </span>
            <kbd className="flex items-center gap-0.5 rounded-md border border-border-strong bg-card px-1.5 py-0.5 text-[10px] font-medium text-text-muted">
              <span>⌘</span>K
            </kbd>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={handleCommandOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-text-secondary transition-all hover:bg-surface-subtle hover:text-primary"
              aria-label="Command palette"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M13.5 13.5L17 17" />
                <path d="M8 14A6 6 0 108 2a6 6 0 000 12z" />
              </svg>
            </button>
            <NotificationCenter />
            {/* <button
              className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-hover text-xs font-semibold text-primary ring-1 ring-border transition-colors hover:bg-border-soft-blue"
              aria-label="Profile"
            >
              JD
            </button> */}
          </div>
        </header>

        <header className="sticky top-0 z-30 flex h-[64px] items-center gap-3 border-b border-border bg-card/90 px-4 backdrop-blur-xl md:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-text-secondary"
            aria-label="Open sidebar"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M3 5h14" />
              <path d="M3 10h14" />
              <path d="M3 15h14" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-on-primary text-xs font-bold shadow-level-1">
              H
            </div>
            <span className="text-[1.0625rem] font-semibold tracking-tight text-primary">
              HealthHub
            </span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={handleSearchOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-text-secondary"
              aria-label="Search"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <circle cx="7" cy="7" r="5" />
                <path d="M11 11l3.5 3.5" />
              </svg>
            </button>
            <NotificationCenter />
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto bg-[#F8FAFC]">
          {children}
        </main>

        {/* Mobile bottom nav — thumb zone */}
        <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[480px] items-center justify-around border-t border-border bg-card/95 px-2 py-2 backdrop-blur-xl md:hidden">
          {bottomNav.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-h-[48px] flex-1 flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 text-[10px] font-medium transition-all ${isActive ? "text-primary" : "text-text-muted"}`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-xl ${isActive ? "bg-primary text-on-primary shadow-level-1 ring-2 ring-primary/20" : "bg-transparent"}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className={isActive ? "font-semibold" : ""}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
