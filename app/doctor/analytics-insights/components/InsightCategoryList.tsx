"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { categories } from "../mockData";
import type { InsightCategory } from "../types";

export function InsightCategoryList({ selected, onSelect }: { selected: InsightCategory; onSelect: (category: InsightCategory) => void }) {
  return <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"><SectionTitle icon={categories[0].icon} title="Insight categories" description="Choose the clinical question to investigate." /><div className="mt-4 space-y-1.5">{categories.map((category) => <motion.button key={category.label} type="button" onClick={() => onSelect(category.label)} whileHover={{ x: 2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }} className={selected === category.label ? "relative w-full rounded-xl bg-[#2563EB]/10 p-3 text-left text-[#1D4ED8]" : "w-full rounded-xl p-3 text-left text-[#64748B] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"}>{selected === category.label ? <motion.span layoutId="analytics-category-accent" className="absolute left-0 top-3 h-8 w-1 rounded-r-full bg-[#2563EB]" transition={{ duration: 0.24 }} /> : null}<div className="flex gap-3"><span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]"><FontAwesomeIcon icon={category.icon} className="h-3.5 w-3.5" /></span><span><span className="block text-sm font-semibold">{category.label}</span><span className="mt-1 block text-xs leading-5 text-[#64748B]">{category.description}</span></span></div></motion.button>)}</div></section>;
}