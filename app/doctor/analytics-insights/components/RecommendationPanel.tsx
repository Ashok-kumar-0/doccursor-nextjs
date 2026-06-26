"use client";

import { faLightbulb } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { cn } from "../../../../utils/cn";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { priorityClasses } from "./analyticsStyles";
import type { InsightCategory, Recommendation } from "../types";

export function RecommendationPanel({ recommendations, category, onAction }: { recommendations: Recommendation[]; category: InsightCategory; onAction: (action: string) => void }) {
  const visible = recommendations.filter((item) => item.category === category || item.category === "All").slice(0, 5);
  return <aside className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"><SectionTitle icon={faLightbulb} title="Actionable recommendations" description="What the doctor should do next." /><div className="mt-4 space-y-2">{visible.map((recommendation, index) => <motion.div key={recommendation.id} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} whileHover={{ y: -2 }} transition={{ duration: 0.22, delay: index * 0.025 }} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"><div className="flex items-start justify-between gap-3"><div><p className="text-sm font-semibold text-[#0F172A]">{recommendation.title}</p><p className="mt-1 text-xs leading-5 text-[#64748B]">{recommendation.detail}</p></div><span className={cn("rounded-full px-2 py-1 text-[11px] font-semibold ring-1 ring-inset", priorityClasses[recommendation.priority])}>{recommendation.priority}</span></div><div className="mt-3"><ActionButton icon={faLightbulb} variant="ghost" className="px-2 py-1.5" onClick={() => onAction(recommendation.action)}>{recommendation.action}</ActionButton></div></motion.div>)}</div></aside>;
}