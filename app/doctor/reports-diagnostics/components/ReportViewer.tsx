"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowTrendDown,
  faArrowTrendUp,
  faCodeCompare,
  faFileMedical,
  faFlask,
  faTableColumns,
  faTimeline,
} from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { ComparisonView } from "./ComparisonView";
import { TimelineView } from "./TimelineView";
import { TrendChart } from "./TrendChart";
import { StatusBadge } from "./StatusBadge";
import { PriorityBadge } from "./PriorityBadge";
import type { DiagnosticReport, ReportViewMode } from "../types";

const viewItems: Array<{
  id: ReportViewMode;
  label: string;
  icon: IconDefinition;
}> = [
  { id: "document", label: "Document", icon: faFileMedical },
  { id: "split", label: "Split", icon: faTableColumns },
  { id: "comparison", label: "Compare", icon: faCodeCompare },
  { id: "timeline", label: "Timeline", icon: faTimeline },
];

export function ReportViewer({
  report,
  viewMode,
  onViewModeChange,
  onOpenWorkspace,
}: {
  report: DiagnosticReport;
  viewMode: ReportViewMode;
  onViewModeChange: (mode: ReportViewMode) => void;
  onOpenWorkspace: () => void;
}) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex flex-column gap-4 xl:flex-row xl:items-start xl:justify-between">
        <SectionTitle
          icon={faFileMedical}
          title={report.reportType}
          description={`${report.category} - ${report.date} - ${report.id}`}
        />
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={report.status} />
          <PriorityBadge priority={report.priority} />
        </div>
      </div>
      <div className="mt-4 flex flex-column gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
          {viewItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onViewModeChange(item.id)}
              className={
                viewMode === item.id
                  ? "relative rounded-lg px-3 py-1.5 text-xs font-semibold text-[#2563EB]"
                  : "rounded-lg px-3 py-1.5 text-xs font-semibold text-[#64748B] transition hover:bg-white hover:text-[#0F172A]"
              }
            >
              {viewMode === item.id ? (
                <motion.span
                  layoutId="report-view-active"
                  className="absolute inset-0 rounded-lg bg-white shadow-sm"
                  transition={{ duration: 0.22 }}
                />
              ) : null}
              <span className="relative inline-flex items-center gap-1.5">
                <FontAwesomeIcon icon={item.icon} className="h-3 w-3" />
                {item.label}
              </span>
            </button>
          ))}
        </div>
        <ActionButton
          icon={faFileMedical}
          variant="primary"
          onClick={onOpenWorkspace}
        >
          Launch Consultation
        </ActionButton>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode + report.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24 }}
          className="mt-5"
        >
          {viewMode === "document" ? (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#F8FAFC] p-4 ring-1 ring-[#E2E8F0]">
                <p className="text-sm font-semibold text-[#0F172A]">
                  Report summary
                </p>
                <p className="mt-2 text-sm leading-6 text-[#64748B]">
                  {report.summary}
                </p>
                <p className="mt-3 text-sm font-semibold text-[#0F172A]">
                  Impression
                </p>
                <p className="mt-2 text-sm leading-6 text-[#64748B]">
                  {report.impression}
                </p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {report.markers.map((marker) => (
                  <div
                    key={marker.label}
                    className="rounded-xl border border-[#E2E8F0] bg-white p-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-[#0F172A]">
                        <FontAwesomeIcon
                          icon={faFlask}
                          className="mr-2 h-3.5 w-3.5 text-[#2563EB]"
                        />
                        {marker.label}
                      </p>
                      <span
                        className={
                          marker.status === "Normal"
                            ? "text-[#15803D]"
                            : marker.status === "Critical"
                              ? "text-[#991B1B]"
                              : "text-[#B45309]"
                        }
                      >
                        {marker.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xl font-semibold text-[#0F172A]">
                      {marker.value}{" "}
                      <span className="text-xs text-[#64748B]">
                        {marker.unit}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Range {marker.range}. Previous {marker.previous}.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
          {viewMode === "split" ? (
            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)]">
              <div className="rounded-xl bg-[#F8FAFC] p-4 text-sm leading-6 text-[#64748B] ring-1 ring-[#E2E8F0]">
                {report.currentReportText}
              </div>
              <div className="space-y-3">
                <TrendChart
                  title="Glucose"
                  points={report.trendData.glucose}
                  unit=""
                />
                <TrendChart
                  title="Blood Pressure"
                  points={report.trendData.bloodPressure}
                  unit=""
                />
              </div>
            </div>
          ) : null}
          {viewMode === "comparison" ? (
            <ComparisonView report={report} />
          ) : null}
          {viewMode === "timeline" ? (
            <TimelineView events={report.timeline} />
          ) : null}
        </motion.div>
      </AnimatePresence>
      <div className="mt-5 flex flex-column justify-center gap-3">
        <TrendChart
          title="Glucose Trends"
          points={report.trendData.glucose}
          unit=""
        />
        <TrendChart
          title="BP Trends"
          points={report.trendData.bloodPressure}
          unit=""
        />
        <TrendChart
          title="Weight Changes"
          points={report.trendData.weight}
          unit="kg"
        />
        <TrendChart
          title="Heart Rate"
          points={report.trendData.heartRate}
          unit=""
        />
      </div>
      <div className="sr-only">
        <FontAwesomeIcon
          icon={
            report.markers.some((marker) => marker.trend === "down")
              ? faArrowTrendDown
              : faArrowTrendUp
          }
        />
        Trend status
      </div>
    </section>
  );
}
