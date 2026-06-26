"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "../../../../utils/cn";
import { SidebarTooltip } from "./SidebarTooltip";
import type { ShellNavItem } from "../types";

type SidebarItemProps = {
  item: ShellNavItem;
  active: boolean;
  collapsed: boolean;
  onNavigate: (route: string) => void;
};

export function SidebarItem({ item, active, collapsed, onNavigate }: SidebarItemProps) {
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
          active ? "bg-[#2563EB]/10 text-[#1D4ED8]" : "text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A]",
          item.primary && !active && "bg-[#0F172A] text-white shadow-[0_10px_24px_rgba(15,23,42,0.16)] hover:bg-slate-800 hover:text-white",
        )}
      >
        {active ? <motion.span layoutId="shell-active-accent" className="absolute left-0 top-2 h-6 w-1 rounded-r-full bg-[#2563EB]" transition={{ duration: 0.24 }} /> : null}
        <span
          className={cn(
            "flex h-7 w-7 flex-none items-center justify-center rounded-lg transition-colors",
            active ? "bg-white text-[#2563EB] shadow-sm" : item.primary ? "bg-white/10 text-white" : "text-current group-hover:bg-white",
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