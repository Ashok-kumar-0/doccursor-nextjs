"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./patient-tailwind.css";
import type { ReactNode } from "react";
import NotificationCenter from "@/components/notifications/NotificationCenter";
import SearchModal from "@/components/search/SearchModal"
import CommandPalette from "@/components/command/CommandPalette";



const navItems = [
  { label: "Dashboard", href: "/patient/dashboard", icon: "fa-solid fa-gauge" },
  { label: "Care Journey", href: "/patient/journey", icon: "fa-solid fa-route" },
  { label: "Health Timeline", href: "/patient/timeline", icon: "fa-solid fa-timeline" },
  { label: "Treatments", href: "/patient/treatments", icon: "fa-solid fa-stethoscope" },
  { label: "Medications", href: "/patient/medications", icon: "fa-solid fa-pills" },

  // Regular available
  { label: "Appointments", href: "/patient/appointments", icon: "fa-regular fa-calendar" },

  { label: "My Doctors", href: "/patient/doctors", icon: "fa-solid fa-user-doctor" },

  // Regular available
  { label: "Messages", href: "/patient/messages", icon: "fa-regular fa-comments" },
  { label: "Medical Records", href: "/patient/records", icon: "fa-regular fa-folder-open" },

  { label: "Reports", href: "/patient/reports", icon: "fa-solid fa-chart-column" },
  { label: "Prescriptions", href: "/patient/prescriptions", icon: "fa-solid fa-prescription" },

  // Regular available
  { label: "Billing", href: "/patient/billing", icon: "fa-regular fa-credit-card" },

  { label: "Insurance", href: "/patient/insurance", icon: "fa-solid fa-shield-halved" },
  { label: "Family", href: "/patient/family", icon: "fa-solid fa-users" },
  { label: "Wellness", href: "/patient/wellness", icon: "fa-solid fa-leaf" },
  { label: "Nutrition", href: "/patient/nutrition", icon: "fa-solid fa-utensils" },
  { label: "Fitness", href: "/patient/fitness", icon: "fa-solid fa-person-running" },

  // Regular available
  { label: "Sleep", href: "/patient/sleep", icon: "fa-regular fa-moon" },

  { label: "Health Goals", href: "/patient/goals", icon: "fa-solid fa-bullseye" },
  { label: "Emergency Hub", href: "/patient/emergency", icon: "fa-solid fa-triangle-exclamation" },

  // Regular available
  { label: "Health Profile", href: "/patient/profile", icon: "fa-regular fa-user" },

  // Regular available
  { label: "Settings", href: "/patient/settings", icon: "fa-solid fa-user-gear" },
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
    <div className="min-h-screen bg-[#f6f8fc]">
      {/* Infrastructure: Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={handleSearchClose} onOpen={handleSearchOpen} placeholder="Search doctors, records, reports..." />

      {/* Infrastructure: Command Palette */}
      <CommandPalette isOpen={commandOpen} onClose={handleCommandClose} onOpen={handleCommandOpen} />

      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 h-[91vh] mt-[85px] left-0 z-50 flex w-64 flex-col  bg-white border-r border-[#eef2f6] transition-transform duration-300 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        {/* <div className="flex h-16 items-center gap-3 px-6 border-b border-[#eef2f6]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b3b5c] text-white text-sm font-bold">
            H
          </div>
          <span className="text-lg font-semibold text-[#0b3b5c]">HealthHub</span>
        </div> */}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#0b3b5c] text-white shadow-md"
                    : "text-[#4a5b6e] hover:bg-[#f0f4f9] hover:text-[#0b3b5c]"
                }`}
              >
                <i className={`${item.icon} w-5 text-[18px] text-center`}></i>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="border-t border-[#eef2f6] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f0fe] text-[#0b3b5c] text-sm font-semibold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#1a2a3a] truncate">Jane Doe</p>
              <p className="text-xs text-[#6b7f94] truncate">jane@example.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="md:pl-64">
        {/* Global header — desktop */}
        <header className="sticky top-0 z-30 hidden md:flex h-16 items-center gap-3 border-b border-[#eef2f6] bg-white/80 backdrop-blur-lg px-6">
          {/* Search trigger */}
          <button
            onClick={handleSearchOpen}
            className="flex items-center gap-2 flex-1 max-w-md rounded-xl border border-[#eef2f6] bg-[#fafcff] px-4 py-2.5 text-sm text-[#6b7f94] hover:border-[#d0dbe8] hover:text-[#1a2a3a] transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="7" cy="7" r="5" />
              <path d="M11 11l3.5 3.5" />
            </svg>
            <span className="flex-1 text-left">Search...</span>
            <kbd className="flex items-center gap-0.5 rounded-md border border-[#d0dbe8] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#6b7f94]">
              <span>⌘</span>K
            </kbd>
          </button>

          <div className="flex items-center gap-2 ml-auto">
            {/* Command palette trigger */}
            <button
              onClick={handleCommandOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#eef2f6] bg-white text-[#4a5b6e] hover:bg-[#f0f4f9] hover:text-[#0b3b5c] transition-all"
              aria-label="Command palette"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M13.5 13.5L17 17" />
                <path d="M8 14A6 6 0 108 2a6 6 0 000 12z" />
              </svg>
            </button>

            {/* Notification Center */}
            <NotificationCenter />

            {/* Profile avatar */}
            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f0fe] text-xs font-semibold text-[#0b3b5c] hover:bg-[#d0e4f5] transition-colors" aria-label="Profile">
              JD
            </button>
          </div>
        </header>

        {/* Top bar — mobile */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-[#eef2f6] bg-white/80 backdrop-blur-lg px-4 md:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#eef2f6] text-[#4a5b6e]"
            aria-label="Open sidebar"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M3 5h14" />
              <path d="M3 10h14" />
              <path d="M3 15h14" />
            </svg>
          </button>
          <div className="flex items-center gap-2 flex-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0b3b5c] text-white text-xs font-bold">H</div>
            <span className="text-base font-semibold text-[#0b3b5c]">HealthHub</span>
          </div>
          <button
            onClick={handleSearchOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#eef2f6] text-[#4a5b6e]"
            aria-label="Search"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="7" cy="7" r="5" />
              <path d="M11 11l3.5 3.5" />
            </svg>
          </button>
          <NotificationCenter />
        </header>

        {/* Page content */}
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>
      </div>
    </div>
  );
}
