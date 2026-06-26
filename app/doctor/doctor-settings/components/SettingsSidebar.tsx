"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faBriefcaseMedical, faCalendarDays, faCircleUser, faGear, faHospital, faPalette, faPlug, faShieldHeart, faUserDoctor } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { categories } from "../mockData";
import type { SettingsCategory } from "../types";

const icons: Record<SettingsCategory, IconDefinition> = {
  Profile: faCircleUser,
  "Professional Information": faBriefcaseMedical,
  Availability: faCalendarDays,
  Notifications: faBell,
  Preferences: faGear,
  Security: faShieldHeart,
  Integrations: faPlug,
  Appearance: faPalette,
  Account: faHospital,
};

export function SettingsSidebar({ selected, onSelect }: { selected: SettingsCategory; onSelect: (category: SettingsCategory) => void }) {
  return <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/15"><FontAwesomeIcon icon={faUserDoctor} /></span><div><p className="text-sm font-semibold text-[#0F172A]">Settings categories</p><p className="text-xs text-[#64748B]">Personal command center</p></div></div><div className="mt-4 space-y-1.5">{categories.map((category) => <motion.button key={category} type="button" onClick={() => onSelect(category)} whileHover={{ x: 2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }} className={selected === category ? "relative flex w-full items-center gap-3 rounded-xl bg-[#2563EB]/10 px-3 py-2.5 text-sm font-semibold text-[#1D4ED8]" : "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#64748B] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"}>{selected === category ? <motion.span layoutId="settings-active-accent" className="absolute left-0 top-2 h-7 w-1 rounded-r-full bg-[#2563EB]" transition={{ duration: 0.24 }} /> : null}<FontAwesomeIcon icon={icons[category]} className="h-4 w-4" />{category}</motion.button>)}</div></section>;
}