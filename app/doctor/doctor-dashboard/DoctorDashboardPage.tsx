"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faCalendarCheck,
  faCloudSun,
  faUserDoctor,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ActionButton } from "../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../doctor-workspace/components/SectionTitle";
import { StatusBadge } from "../doctor-workspace/components/StatusBadge";
import { ActivityTimeline } from "./components/ActivityTimeline";
import { CommandPalette } from "./components/CommandPalette";
import { DashboardMetricCard } from "./components/DashboardMetricCard";
import {
  DashboardCardsSkeleton,
  WidgetSkeleton,
} from "./components/DashboardSkeletonStates";
import { MessagePreviewCard } from "./components/MessagePreviewCard";
import { NotificationDrawer } from "./components/NotificationDrawer";
import { PatientQueueTable } from "./components/PatientQueueTable";
import { PriorityAlertCard } from "./components/PriorityAlertCard";
import { QuickActionPanel } from "./components/QuickActionPanel";
import { ScheduleWidget } from "./components/ScheduleWidget";
// import {
//   daySummary,
//   messages,
//   metrics,
//   notifications,
//   patientQueue,
//   performanceSnapshot,
//   priorityAlerts,
//   quickActions,
//   recentActivity,
//   scheduleSlots,
//   searchResults,
// } from "./mockData";
import { quickActions, searchResults } from "./mockData";
import api from "@/lib/api";

export default function DoctorDashboardPage({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [daySummary, setDaySummary] = useState<any>(null);
  const [metrics, setMetrics] = useState<any[]>([]);
  const [patientQueue, setPatientQueue] = useState<any[]>([]);
  const [priorityAlerts, setPriorityAlerts] = useState<any[]>([]);
  const [scheduleSlots, setScheduleSlots] = useState<any[]>([]);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [performanceSnapshot, setPerformanceSnapshot] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);

    const [doctorId, setDoctorId] = useState<number | null>(null);
  const [doctorName, setDoctorName] = useState<number | null>(null);

  const openSearch = () => {
    if (embedded) window.dispatchEvent(new Event("doctor:open-search"));
    else setPaletteOpen(true);
  };


  useEffect(() => {
    if (embedded) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [embedded]);
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);
      setDoctorId(user.doctor_id);
      setDoctorName(user.name);
      console.log(doctorId,doctorName);
    }
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get(`/api/doctors/${doctorId}/dashboard`);

      const result = response.data;

      if (result.success) {
        const data = result.data;

        setDaySummary(data.day_summary);
        setMetrics(data.metrics || []);
        setPatientQueue(data.patient_queue || []);
        setPriorityAlerts(data.priority_alerts || []);
        setScheduleSlots(data.schedule_slots || []);
        setRecentActivity(data.recent_activity || []);
        setMessages(data.messages || []);
        setPerformanceSnapshot(data.performance_snapshot || []);
        setNotifications(data.notifications || []);
      }
    } catch (error) {
      console.error("Dashboard API Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

   useEffect(() => {
    if (doctorId) {
      fetchDashboard();
    }
  }, [doctorId]);

  return (
    <div
      className={
        embedded
          ? "bg-[#F8FAFC] text-[#0F172A]"
          : "min-h-screen bg-[#F8FAFC] text-[#0F172A]"
      }
      data-route="/doctor/dashboard"
    >
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className={
          embedded
            ? "border-b border-[#E2E8F0] bg-white/92 px-4 py-3 shadow-[0_10px_35px_rgba(15,23,42,0.04)] backdrop-blur-xl md:px-6"
            : "sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/92 px-4 py-3 shadow-[0_10px_35px_rgba(15,23,42,0.06)] backdrop-blur-xl md:px-6"
        }
      >
        <div className="mx-auto flex max-w-[1800px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              <FontAwesomeIcon
                icon={faUserDoctor}
                className="h-3.5 w-3.5 text-[#2563EB]"
              />
              Doctor dashboard
            </p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight text-[#0F172A] md:text-2xl">
              Good Morning, {daySummary?.doctor_name ?? ""}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge
              label={daySummary?.date}
              tone="slate"
              icon={faCalendarCheck}
            />
            <StatusBadge
              label={daySummary?.shift}
              tone="blue"
              icon={faUserDoctor}
            />
            {!embedded ? (
              <>
                <ActionButton onClick={openSearch} icon={faUserDoctor}>
                  Search Ctrl K
                </ActionButton>
                <ActionButton
                  onClick={() => setDrawerOpen(true)}
                  icon={faBell}
                  variant="primary"
                >
                  Notifications
                </ActionButton>
              </>
            ) : null}
          </div>
        </div>
      </motion.header>

      <main className="mx-auto max-w-[1800px] px-3 py-4 sm:px-4 md:px-6">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <SectionTitle
              icon={faCloudSun}
              title="Day summary"
              description={daySummary?.summary}
            />
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="rounded-xl bg-[#F8FAFC] px-3 py-2 ring-1 ring-[#E2E8F0]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Waiting
                </p>
                <p className="mt-1 text-lg font-semibold text-[#0F172A]">
                  2 patients
                </p>
              </div>
              <div className="rounded-xl bg-[#F59E0B]/10 px-3 py-2 ring-1 ring-[#F59E0B]/20">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B45309]">
                  Attention
                </p>
                <p className="mt-1 text-lg font-semibold text-[#0F172A]">
                  5 items
                </p>
              </div>
              <div className="rounded-xl bg-[#22C55E]/10 px-3 py-2 ring-1 ring-[#22C55E]/20">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#15803D]">
                  Pace
                </p>
                <p className="mt-1 text-lg font-semibold text-[#0F172A]">
                  On track
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        <section className="mb-4">
          <div className="mb-3 px-1">
            <SectionTitle
              icon={faCalendarCheck}
              title="Today overview"
              description="Only operational metrics that help decide what to do next."
            />
          </div>
          {isLoading ? (
            <DashboardCardsSkeleton />
          ) : (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
              {metrics.map((metric, index) => (
                <DashboardMetricCard
                  key={metric.id}
                  metric={metric}
                  index={index}
                />
              ))}
            </div>
          )}
        </section>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_420px] 2xl:grid-cols-[minmax(0,1fr)_460px]">
          <div className="min-w-0 space-y-4">
            {isLoading ? (
              <WidgetSkeleton rows={6} />
            ) : (
              <PatientQueueTable patients={patientQueue} />
            )}
            {isLoading ? (
              <WidgetSkeleton rows={3} />
            ) : (
              <QuickActionPanel actions={quickActions} onSearch={openSearch} />
            )}
            <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              <SectionTitle
                icon={faCalendarCheck}
                title="Performance snapshot"
                description="Useful shift metrics, not vanity analytics."
              />
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {performanceSnapshot.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: index * 0.025 }}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                  >
                    <p className="text-xs font-medium text-[#64748B]">
                      {item.label}
                    </p>
                    <p className="mt-2 text-xl font-semibold tracking-tight text-[#0F172A]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">{item.detail}</p>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-4 xl:sticky xl:top-[96px] xl:max-h-[calc(100vh-112px)] xl:self-start xl:overflow-y-auto xl:pr-1">
            {isLoading ? (
              <WidgetSkeleton rows={4} />
            ) : (
              <PriorityAlertCard alerts={priorityAlerts} />
            )}
            {isLoading ? (
              <WidgetSkeleton rows={5} />
            ) : (
              <ScheduleWidget slots={scheduleSlots} />
            )}
            {isLoading ? (
              <WidgetSkeleton rows={4} />
            ) : (
              <ActivityTimeline items={recentActivity} />
            )}
            {isLoading ? (
              <WidgetSkeleton rows={3} />
            ) : (
              <MessagePreviewCard messages={messages} />
            )}
          </aside>
        </div>
      </main>

      {!embedded ? (
        <>
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            results={searchResults}
          />
          <NotificationDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            notifications={notifications}
          />
        </>
      ) : null}
    </div>
  );
}
