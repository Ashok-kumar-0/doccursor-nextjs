import { SidebarItem } from "./SidebarItem";
import type { ShellNavSection } from "../types";

type SidebarSectionProps = {
  section: ShellNavSection;
  collapsed: boolean;
  currentPath: string;
  onNavigate: (route: string) => void;
};

export function SidebarSection({ section, collapsed, currentPath, onNavigate }: SidebarSectionProps) {
  return (
    <div className="space-y-1.5">
      {!collapsed ? <p className="px-3 pt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">{section.label}</p> : null}
      {section.items.map((item) => (
        <SidebarItem key={item.route} item={item} active={currentPath === item.route} collapsed={collapsed} onNavigate={onNavigate} />
      ))}
    </div>
  );
}