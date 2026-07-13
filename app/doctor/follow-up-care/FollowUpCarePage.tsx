"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faCalendarCheck,
  faCircleCheck,
  faClipboardCheck,
  faStethoscope,
  faTriangleExclamation,
  faUserDoctor,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ActionButton } from "../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../doctor-workspace/components/SectionTitle";
import { CareWorkspace } from "./components/CareWorkspace";
import {
  CareSkeleton,
  FollowUpsSkeleton,
  MetricsSkeleton,
  ProgressSkeleton,
} from "./components/SkeletonStates";
import { FilterDrawer } from "./components/FilterDrawer";
import { FollowUpExplorer } from "./components/FollowUpExplorer";
import { PatientProgressPanel } from "./components/PatientProgressPanel";
import { SearchBar } from "./components/SearchBar";
import { progressEvents } from "./mockData";
import type { FollowUp, FollowUpFilters, FollowUpStatus } from "./types";
import api from "@/lib/api";

const defaultFilters: FollowUpFilters = {
  status: "All",
  priority: "All",
  risk: "All",
  condition: "All",
  doctor: "All",
  date: "All",
};

const metricItems = [
  { label: "Due Today", key: "dueToday", icon: faCalendarCheck },
  { label: "Upcoming", key: "upcoming", icon: faBell },
  { label: "Overdue", key: "overdue", icon: faTriangleExclamation },
  { label: "Completed", key: "completed", icon: faCircleCheck },
  { label: "Critical Patients", key: "critical", icon: faUserDoctor },
  { label: "Care Plans Active", key: "active", icon: faClipboardCheck },
];

export default function FollowUpCarePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [followUps, setFollowUps] = useState<FollowUp[]>([]);
  const [selectedFollowUp, setSelectedFollowUp] = useState<FollowUp | null>(
    null,
  );
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(defaultFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  const [doctorId, setDoctorId] = useState<number | null>(null);
  const [doctorName, setDoctorName] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);

      setDoctorId(user.doctor_id);
      setDoctorName(user.name);
    }
  }, []);

  useEffect(() => {
    if (!doctorId) return;

    fetchFollowUps();
  }, [doctorId]);

  const fetchFollowUps = async () => {
    try {
      setIsLoading(true);

      const response = await api.get(`/api/doctors/${doctorId}/follow-ups`);

      if (response.data.success) {
        const followUpData = response.data.data.data;

        setFollowUps(followUpData);

        if (followUpData.length > 0) {
          setSelectedFollowUp(followUpData[0]);
        }
      }
    } catch (error) {
      console.error("Failed to load follow-ups:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredFollowUps = useMemo(() => {
    const normalized = search.toLowerCase().trim();
    return followUps.filter((followUp) => {
      const matchesSearch =
        !normalized ||
        [
          followUp.patientName,
          followUp.patientId,
          followUp.type,
          followUp.status,
          followUp.priority,
          followUp.assignedDoctor,
          followUp.dueDate,
          ...followUp.conditions,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      const matchesStatus =
        filters.status === "All" || followUp.status === filters.status;
      const matchesPriority =
        filters.priority === "All" || followUp.priority === filters.priority;
      const matchesRisk =
        filters.risk === "All" || followUp.riskLevel === filters.risk;
      const matchesCondition =
        filters.condition === "All" ||
        followUp.conditions.includes(filters.condition);
      const matchesDoctor =
        filters.doctor === "All" || followUp.assignedDoctor === filters.doctor;
      const matchesDate =
        filters.date === "All" ||
        (filters.date === "Today"
          ? followUp.dueDate === "Today"
          : filters.date === "Overdue"
            ? ["Overdue", "Escalated"].includes(followUp.status)
            : true);
      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesRisk &&
        matchesCondition &&
        matchesDoctor &&
        matchesDate
      );
    });
  }, [filters, followUps, search]);

  useEffect(() => {
    if (
      filteredFollowUps.length &&
      !filteredFollowUps.some(
        (followUp) => followUp.id === selectedFollowUp?.id,
      )
    )
      setSelectedFollowUp(filteredFollowUps[0]);
  }, [filteredFollowUps, selectedFollowUp?.id]);

  const metrics = useMemo(
    () => ({
      dueToday: followUps.filter((item) => item.dueDate === "Today").length,
      upcoming: followUps.filter(
        (item) => !["Completed", "Overdue", "Escalated"].includes(item.status),
      ).length,
      overdue: followUps.filter((item) =>
        ["Overdue", "Escalated"].includes(item.status),
      ).length,
      completed: followUps.filter((item) => item.status === "Completed").length,
      critical: followUps.filter(
        (item) => item.priority === "Critical" || item.riskLevel === "Critical",
      ).length,
      active: followUps.length,
    }),
    [followUps],
  );

  const updateStatus = (status: FollowUpStatus) => {
    if (!selectedFollowUp) return;
    setFollowUps((current) =>
      current.map((item) =>
        item.id === selectedFollowUp.id
          ? {
              ...item,
              status,
              progress: status === "Completed" ? 100 : item.progress,
              careCompletionScore:
                status === "Completed" ? 100 : item.careCompletionScore,
            }
          : item,
      ),
    );
    setSelectedFollowUp((current) =>
      current
        ? {
            ...current,
            status,
            progress: status === "Completed" ? 100 : current.progress,
            careCompletionScore:
              status === "Completed" ? 100 : current.careCompletionScore,
          }
        : current,
    );
  };

   const selectedEvents = useMemo(
    () =>
      selectedFollowUp
        ? progressEvents.filter(
            (event) => event.followUpId === selectedFollowUp.id,
          )
        : [],
    [selectedFollowUp],
  );
  const openWorkspace = () => {
    window.history.pushState({}, "", "/doctor/workspace");
    window.dispatchEvent(new Event("doctor:navigate"));
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]" data-route="/doctor/followups">
      <main className="mx-auto max-w-[1800px] px-3 py-4 sm:px-4 md:px-6">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <SectionTitle
              icon={faBell}
              title="Follow-Up & Care Management Center"
              description="Patient continuity-of-care platform for monitoring what happens after the consultation."
            />
            <div className="flex flex-wrap gap-2">
              <ActionButton icon={faBell}>Create New Follow-Up</ActionButton>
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
        {isLoading ? (
          <MetricsSkeleton />
        ) : (
          <section className="mb-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
            {metricItems.map((item, index) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: index * 0.025 }}
                className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/15">
                    <FontAwesomeIcon icon={item.icon} />
                  </span>
                  <span className="text-2xl font-semibold text-[#0F172A]">
                    {metrics[item.key as keyof typeof metrics]}
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold text-[#0F172A]">
                  {item.label}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Continuity care signal
                </p>
              </motion.div>
            ))}
          </section>
        )}
        <div className="mb-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            onOpenFilters={() => setFilterOpen(true)}
          />
        </div>
        <div className="grid gap-4 xl:grid-cols-[370px_minmax(0,1fr)_370px] 2xl:grid-cols-[400px_minmax(0,1fr)_420px]">
          <aside className="xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1">
            {isLoading ? (
              <FollowUpsSkeleton />
            ) : (
              <FollowUpExplorer
                followUps={filteredFollowUps}
                selectedFollowUp={selectedFollowUp}
                onSelectFollowUp={setSelectedFollowUp}
              />
            )}
          </aside>
          <section className="min-w-0">
            {isLoading ? (
              <CareSkeleton />
            ) : (
              <CareWorkspace
                followUp={selectedFollowUp}
                events={selectedEvents}
                onStatusChange={updateStatus}
                onWorkspace={openWorkspace}
              />
            )}
          </section>
          <aside className="xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1">
            {isLoading || !selectedFollowUp ? (
              <ProgressSkeleton />
            ) : (
              <PatientProgressPanel
                followUp={selectedFollowUp}
                onWorkspace={openWorkspace}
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
