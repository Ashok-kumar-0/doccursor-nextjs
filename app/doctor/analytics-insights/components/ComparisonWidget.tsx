"use client";

import { motion } from "framer-motion";

export function ComparisonWidget({ items }: { items: Array<{ label: string; value: number; target: number }> }) {
  return <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"><p className="text-sm font-semibold text-[#0F172A]">Clinical comparisons</p><div className="mt-4 space-y-3">{items.map((item, index) => <div key={item.label}><div className="flex items-center justify-between text-xs"><span className="font-semibold text-[#0F172A]">{item.label}</span><span className="text-[#64748B]">{item.value} / target {item.target}</span></div><div className="mt-1 flex h-2 overflow-hidden rounded-full bg-slate-100"><motion.div initial={{ width: 0 }} animate={{ width: `${Math.min((item.value / Math.max(item.target, item.value)) * 100, 100)}%` }} transition={{ duration: 0.25, delay: index * 0.04 }} className={item.value >= item.target ? "h-full rounded-full bg-[#22C55E]" : "h-full rounded-full bg-[#F59E0B]"} /></div></div>)}</div></div>;
}