"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faFileWaveform,
  faStethoscope,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useMemo, useState, useEffect } from "react";
import { ActionButton } from "../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../doctor-workspace/components/SectionTitle";
import { AnalyticsWorkspace } from "./components/AnalyticsWorkspace";
import { InsightCategoryList } from "./components/InsightCategoryList";
import { MetricCard } from "./components/MetricCard";
import {
  MetricsSkeleton,
  RecommendationsSkeleton,
  WorkspaceSkeleton,
} from "./components/SkeletonStates";
import { RecommendationPanel } from "./components/RecommendationPanel";
import { SearchBar } from "./components/SearchBar";
import { TimeFilterBar } from "./components/TimeFilterBar";
import { insightData, metrics, recommendations } from "./mockData";
import type { InsightCategory, TimeRange } from "./types";

export default function AnalyticsInsightsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [category, setCategory] = useState<InsightCategory>(
    "Practice Performance",
  );
  const [timeRange, setTimeRange] = useState<TimeRange>("Month");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(timeout);
  }, []);

  const filteredMetrics = useMemo(() => {
    const q = search.toLowerCase().trim();
    return q
      ? metrics.filter((metric) =>
          `${metric.label} ${metric.insight}`.toLowerCase().includes(q),
        )
      : metrics;
  }, [search]);

  const openWorkspace = () => {
    window.history.pushState({}, "", "/doctor/workspace");
    window.dispatchEvent(new Event("doctor:navigate"));
  };
  const handleRecommendation = (action: string) => {
    if (action.toLowerCase().includes("workspace")) openWorkspace();
    if (action.toLowerCase().includes("reports")) {
      window.history.pushState({}, "", "/doctor/reports");
      window.dispatchEvent(new Event("doctor:navigate"));
    }
    if (action.toLowerCase().includes("follow")) {
      window.history.pushState({}, "", "/doctor/followups");
      window.dispatchEvent(new Event("doctor:navigate"));
    }
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]" data-route="/doctor/analytics">
      <main className="mx-auto max-w-[1800px] px-3 py-4 sm:px-4 md:px-6">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <SectionTitle
              icon={faChartLine}
              title="Analytics & Insights Center"
              description="Clinical insights platform for outcomes, workload, risk patterns and actionable decisions."
            />
            <div className="flex flex-wrap gap-2">
              <ActionButton icon={faFileWaveform}>Export Insights</ActionButton>
              <ActionButton
                icon={faStethoscope}
                variant="primary"
                onClick={openWorkspace}
              >
                Open Clinical Workspace
              </ActionButton>
            </div>
          </div>
        </motion.section>
        <div className="mb-4 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <SearchBar value={search} onChange={setSearch} />
            <TimeFilterBar value={timeRange} onChange={setTimeRange} />
          </div>
        </div>
        {isLoading ? (
          <MetricsSkeleton />
        ) : (
          <section className="mb-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
            {filteredMetrics.map((metric, index) => (
              <MetricCard key={metric.id} metric={metric} index={index} />
            ))}
          </section>
        )}
        <div className="grid gap-4 xl:grid-cols-[340px_minmax(0,1fr)_380px] 2xl:grid-cols-[370px_minmax(0,1fr)_420px]">
          <aside className="xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1">
            <InsightCategoryList selected={category} onSelect={setCategory} />
          </aside>
          <section className="min-w-0">
            {isLoading ? (
              <WorkspaceSkeleton />
            ) : (
              <AnalyticsWorkspace
                data={insightData[category]}
                timeRange={timeRange}
              />
            )}
          </section>
          <aside className="xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1">
            {isLoading ? (
              <RecommendationsSkeleton />
            ) : (
              <RecommendationPanel
                recommendations={recommendations}
                category={category}
                onAction={handleRecommendation}
              />
            )}
          </aside>
        </div>
        <div className="sr-only">
          <FontAwesomeIcon icon={faChartLine} />
          Analytics active
        </div>
      </main>
    </div>
  );
}
