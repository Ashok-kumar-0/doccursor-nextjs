"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileWaveform,
  faFlask,
  faRadiation,
  faStethoscope,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ActionButton } from "../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../doctor-workspace/components/SectionTitle";
import { ClinicalInsightPanel } from "./components/ClinicalInsightPanel";
import { FilterDrawer } from "./components/FilterDrawer";
import {
  InsightsSkeleton,
  ReportsSkeleton,
  ViewerSkeleton,
} from "./components/SkeletonStates";
import { PatientContextBar } from "./components/PatientContextBar";
import { ReportExplorer } from "./components/ReportExplorer";
import { ReportSearch } from "./components/ReportSearch";
import { ReportViewer } from "./components/ReportViewer";
import { diagnosticTimeline } from "./mockData"; // Remove this too if you no longer use it
import api from "@/lib/api";
import type { DiagnosticReport, ReportFilters, ReportViewMode } from "./types";

const defaultFilters: ReportFilters = {
  status: "All",
  priority: "All",
  category: "All",
  patient: "All",
  date: "All",
};

const overviewItems = [
  { label: "Pending Reviews", key: "pending", icon: faFileWaveform },
  { label: "Critical Reports", key: "critical", icon: faTriangleExclamation },
  { label: "Lab Reports", key: "labs", icon: faFlask },
  { label: "Radiology Reports", key: "radiology", icon: faRadiation },
  { label: "Recently Added", key: "recent", icon: faFileWaveform },
];

export default function ReportsDiagnosticsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(defaultFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  const [reports, setReports] = useState<DiagnosticReport[]>([]);
  const [selectedReport, setSelectedReport] = useState<DiagnosticReport | null>(
    null,
  );
  const [viewMode, setViewMode] = useState<ReportViewMode>("split");

  const [doctorId, setDoctorId] = useState<number | null>(null);
  const [doctorName, setDoctorName] = useState<number | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);
      setDoctorId(user.doctor_id);
      setDoctorName(user.name);
      console.log(doctorId, doctorName);
    }
  }, []);

  const fetchReports = async () => {
    try {
      setIsLoading(true);

      const response = await api.get(`/api/doctors/${doctorId}/reports`);

      if (response.data.success) {
        const reportList: DiagnosticReport[] = response.data.data.data;

        setReports(reportList);
        setSelectedReport(reportList[0] ?? null);
      }
    } catch (error) {
      console.error("Failed to fetch reports", error);
      setReports([]);
      setSelectedReport(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
  if (doctorId) {
    fetchReports();
  }
}, [doctorId]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(timeout);
  }, []);

  const filteredReports = useMemo(() => {
    const normalized = search.toLowerCase().trim();
    return reports.filter((report) => {
      const matchesSearch =
        !normalized ||
        [
          report.patientName,
          report.reportType,
          report.date,
          report.status,
          report.doctorAssigned,
          report.category,
          report.id,
          ...report.keywords,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      const matchesStatus =
        filters.status === "All" || report.status === filters.status;
      const matchesPriority =
        filters.priority === "All" || report.priority === filters.priority;
      const matchesCategory =
        filters.category === "All" || report.category === filters.category;
      const matchesPatient =
        filters.patient === "All" || report.patientName === filters.patient;
      const matchesDate =
        filters.date === "All" || filters.date === "This Month";
      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesCategory &&
        matchesPatient &&
        matchesDate
      );
    });
  }, [reports, filters, search]);

  useEffect(() => {
    if (
      filteredReports.length &&
      !filteredReports.some((report) => report.id === selectedReport?.id)
    ) {
      setSelectedReport(filteredReports[0]);
    }
  }, [filteredReports, selectedReport?.id]);

  const overview = useMemo(
  () => ({
    pending: reports.filter((r) => r.status === "Pending").length,
    critical: reports.filter(
      (r) =>
        r.status === "Critical" ||
        r.priority === "Critical"
    ).length,
    labs: reports.filter((r) => r.category === "Laboratory").length,
    radiology: reports.filter((r) => r.category === "Radiology").length,
    recent: reports.length,
  }),
  [reports]
);

  // const selectedTimeline = diagnosticTimeline.filter(
  //   (event) => event.patientId === selectedReport?.patientId,
  // );

  const openWorkspace = () => {
    window.history.pushState({}, "", "/doctor/workspace");
    window.dispatchEvent(new Event("doctor:navigate"));
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]" data-route="/doctor/reports">
      <main className="mx-auto max-w-[1800px] px-3 py-4 sm:px-4 md:px-6">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <SectionTitle
              icon={faFileWaveform}
              title="Reports & Diagnostics Center"
              description="Clinical intelligence workspace for reports, scans, diagnostics and longitudinal trends."
            />
            <div className="flex flex-wrap gap-2">
              <ActionButton icon={faFileWaveform}>Mark Reviewed</ActionButton>
              <ActionButton
                icon={faStethoscope}
                variant="primary"
                onClick={openWorkspace}
              >
                Launch Consultation
              </ActionButton>
            </div>
          </div>
        </motion.section>

        <section className="mb-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {overviewItems.map((item, index) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: index * 0.025 }}
              className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/15">
                  <FontAwesomeIcon icon={item.icon} className="h-4 w-4" />
                </span>
                <span className="text-2xl font-semibold tracking-tight text-[#0F172A]">
                  {overview[item.key as keyof typeof overview]}
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold text-[#0F172A]">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                Actionable diagnostic queue
              </p>
            </motion.div>
          ))}
        </section>

        <div className="mb-4">
          <ReportSearch
            value={search}
            onChange={setSearch}
            onOpenFilters={() => setFilterOpen(true)}
          />
        </div>

        <div className="grid gap-4 xl:grid-cols-[350px_minmax(0,1fr)_390px] 2xl:grid-cols-[380px_minmax(0,1fr)_430px]">
          <aside className="xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1">
            {isLoading ? (
              <ReportsSkeleton />
            ) : (
              <ReportExplorer
                reports={filteredReports}
                selectedReport={selectedReport}
                onSelectReport={setSelectedReport}
              />
            )}
          </aside>
          <section className="min-w-0 space-y-4">
            {isLoading || !selectedReport ? (
              <ViewerSkeleton />
            ) : (
              <>
                <PatientContextBar report={selectedReport} />
                <ReportViewer
                  report={selectedReport}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                  onOpenWorkspace={openWorkspace}
                />
              </>
            )}
          </section>
          <aside className="xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1">
            {isLoading || !selectedReport ? (
              <InsightsSkeleton />
            ) : (
              <ClinicalInsightPanel
                report={selectedReport}
                onOpenWorkspace={openWorkspace}
              />
            )}
          </aside>
        </div>
      </main>
      <FilterDrawer
        open={filterOpen}
        filters={filters}
        onClose={() => setFilterOpen(false)}
        onChange={setFilters}
      />
    </div>
  );
}
