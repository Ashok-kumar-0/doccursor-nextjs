"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import { CommandPalette } from "./CommandPalette";
import { NotificationDrawer } from "./NotificationDrawer";
import { PageContainer } from "./PageContainer";
import { Sidebar } from "./Sidebar";
import { TopNavbar } from "./TopNavbar";

type DoctorAppShellProps = {
  children: ReactNode;
};

export function DoctorAppShell({ children }: DoctorAppShellProps) {
  const router = useRouter();
  const currentPath = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    const handleOpenSearch = () => setSearchOpen(true);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("doctor:open-search", handleOpenSearch);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("doctor:open-search", handleOpenSearch);
    };
  }, []);

  const navigate = (route: string) => {
    setMobileOpen(false);
    router.push(route);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC] text-[#0F172A]">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        currentPath={currentPath}
        onCollapse={() => setCollapsed((current) => !current)}
        onMobileClose={() => setMobileOpen(false)}
        onNavigate={navigate}
        onOpenNotifications={() => setNotificationsOpen(true)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavbar
          onMobileMenu={() => setMobileOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onNavigate={navigate}
        />
        <main className="min-h-0 flex-1 overflow-y-auto bg-[#F8FAFC]">
          <PageContainer>{children}</PageContainer>
        </main>
      </div>
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigate} />
      <NotificationDrawer open={notificationsOpen} onClose={() => setNotificationsOpen(false)} />
    </div>
  );
}
