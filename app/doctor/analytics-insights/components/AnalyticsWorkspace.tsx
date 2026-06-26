"use client";

import { AnimatePresence, motion } from "framer-motion";
import { faChartLine, faLightbulb } from "@fortawesome/free-solid-svg-icons";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { ComparisonWidget } from "./ComparisonWidget";
import { HeatmapWidget } from "./HeatmapWidget";
import { InsightCard } from "./InsightCard";
import { TrendChart } from "./TrendChart";
import type { InsightData, TimeRange } from "../types";

export function AnalyticsWorkspace({ data, timeRange }: { data: InsightData; timeRange: TimeRange }) {
  return <section className="space-y-4"><AnimatePresence mode="wait"><motion.div key={data.category + timeRange} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.24 }} className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"><div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between"><SectionTitle icon={faChartLine} title={data.category} description={data.summary} /><span className="rounded-full bg-[#2563EB]/10 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] ring-1 ring-[#2563EB]/20">{timeRange}</span></div><div className="mt-4 rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]"><SectionTitle icon={faLightbulb} title="Recommended next action" description={data.primaryAction} /></div></motion.div></AnimatePresence><TrendChart title={data.trendTitle} points={data.trend} /><div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]"><ComparisonWidget items={data.comparison} /><HeatmapWidget data={data.heatmap} /></div><div className="grid gap-3 md:grid-cols-3">{data.findings.map((finding) => <InsightCard key={finding.title} {...finding} />)}</div></section>;
}