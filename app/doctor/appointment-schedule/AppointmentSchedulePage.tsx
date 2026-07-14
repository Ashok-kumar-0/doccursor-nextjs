"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faCalendarDays,
  faCircleCheck,
  faClock,
  faStethoscope,
  faUserClock,
  faUserSlash,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ActionButton } from "../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../doctor-workspace/components/SectionTitle";
import { AppointmentDrawer } from "./components/AppointmentDrawer";
import { AppointmentSearch } from "./components/AppointmentSearch";
import {
  CalendarSkeleton,
  DrawerSkeleton,
  QueueSkeleton,
} from "./components/SkeletonStates";
import { FilterDrawer } from "./components/FilterDrawer";
import { MiniCalendar } from "./components/MiniCalendar";
import { QueuePanel } from "./components/QueuePanel";
import { ScheduleCalendar } from "./components/ScheduleCalendar";
import { appointmentsSeed } from "./mockData";
import type {
  Appointment,
  AppointmentFilters,
  AppointmentStatus,
  CalendarView,
} from "./types";

import api from "@/lib/api";

const defaultFilters: AppointmentFilters = {
  status: "All",
  priority: "All",
  type: "All",
  doctor: "All",
  date: "All",
};

const overviewItems = [
  { label: "Appointments Today", key: "total", icon: faCalendarDays },
  { label: "Completed", key: "completed", icon: faCircleCheck },
  { label: "Upcoming", key: "upcoming", icon: faClock },
  { label: "Cancelled", key: "cancelled", icon: faUserSlash },
  { label: "No Shows", key: "noShow", icon: faUserClock },
  { label: "Follow-Ups", key: "followups", icon: faCalendarCheck },
];

export default function AppointmentSchedulePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [view, setView] = useState<CalendarView>("day");

  const [doctorId, setDoctorId] = useState<number | null>(null);
  const [doctorName, setDoctorName] = useState<number | null>(null);

  useEffect(() => {
    setView(window.innerWidth < 768 ? "agenda" : "day");
  }, []);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(defaultFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  // useEffect(() => {
  //   const timeout = window.setTimeout(() => setIsLoading(false), 650);
  //   return () => window.clearTimeout(timeout);
  // }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);
      setDoctorId(user.doctor_id);
      setDoctorName(user.name);
    }
  }, []);


  const fetchAppointments = async () => {
    try {
      setIsLoading(true);

      const response = await api.get(`/api/doctors/${doctorId}/appointments`);

      if (response.data.success) {
        const appointments = response.data.data.data;

        setAppointments(appointments);

        if (appointments.length > 0) {
          setSelectedAppointment(appointments[0]);
        }
      }
    } catch (error) {
      console.error("Failed to fetch appointments", error);
      setAppointments([]);
      setSelectedAppointment(null);
    } finally {
      setIsLoading(false);
    }
  };

   useEffect(() => {
    if (doctorId) {
      fetchAppointments();
      console.log(doctorId, doctorName);
    }
  }, [doctorId, search, filters]);

  const filteredAppointments = useMemo(() => {
    const normalized = search.toLowerCase().trim();
    return appointments.filter((appointment) => {
      const matchesSearch =
        !normalized ||
        [
          appointment.patientName,
          appointment.id,
          appointment.patientId,
          appointment.type,
          appointment.status,
          appointment.date,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      const matchesStatus =
        filters.status === "All" || appointment.status === filters.status;
      const matchesPriority =
        filters.priority === "All" || appointment.priority === filters.priority;
      const matchesType =
        filters.type === "All" || appointment.type === filters.type;
      const matchesDoctor =
        filters.doctor === "All" ||
        appointment.assignedDoctor === filters.doctor;
      const matchesDate = filters.date === "All" || filters.date === "Today";
      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesType &&
        matchesDoctor &&
        matchesDate
      );
    });
  }, [appointments, filters, search]);

  useEffect(() => {
    if (
      filteredAppointments.length &&
      !filteredAppointments.some(
        (appointment) => appointment.id === selectedAppointment?.id,
      )
    ) {
      setSelectedAppointment(filteredAppointments[0]);
    }
  }, [filteredAppointments, selectedAppointment?.id]);

  const overview = useMemo(
    () => ({
      total: appointments.length,
      completed: appointments.filter(
        (appointment) => appointment.status === "Completed",
      ).length,
      upcoming: appointments.filter((appointment) =>
        ["Scheduled", "Confirmed", "Waiting", "In Progress"].includes(
          appointment.status,
        ),
      ).length,
      cancelled: appointments.filter(
        (appointment) => appointment.status === "Cancelled",
      ).length,
      noShow: appointments.filter(
        (appointment) => appointment.status === "No Show",
      ).length,
      followups: appointments.filter(
        (appointment) =>
          appointment.type.includes("follow-up") ||
          appointment.type.includes("Follow-up"),
      ).length,
    }),
    [appointments],
  );

  const updateSelectedStatus = (status: AppointmentStatus) => {
    if (!selectedAppointment) return;
    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === selectedAppointment.id
          ? { ...appointment, status }
          : appointment,
      ),
    );
    setSelectedAppointment((current) =>
      current ? { ...current, status } : current,
    );
  };

  const dropAppointment = (time: string) => {
    if (!draggedId) return;
    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === draggedId ? { ...appointment, time } : appointment,
      ),
    );
    setSelectedAppointment((current) =>
      current?.id === draggedId ? { ...current, time } : current,
    );
    setDraggedId(null);
  };

  const openWorkspace = (appointmentId?: string) => {
    const id = appointmentId ?? selectedAppointment?.id;
    if (!id) return;
    // Appointment ids from this list are formatted display ids (e.g. "APT-00003"),
    // but the workspace route expects the raw numeric appointments.id primary key.
    const numericId = Number(id.replace(/\D/g, ""));
    if (!numericId) return;
    window.history.pushState({}, "", `/doctor/workspace?appointmentId=${numericId}`);
    window.dispatchEvent(new Event("doctor:navigate"));
  };

  return (
    <div
      className="bg-[#F8FAFC] text-[#0F172A]"
      data-route="/doctor/appointments"
    >
      <main className="mx-auto max-w-[1800px] px-3 py-4 sm:px-4 md:px-6">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <SectionTitle
              icon={faCalendarDays}
              title="Appointment & Schedule Center"
              description="Command center for the clinic day: what is next, who is waiting, who is delayed and what needs attention."
            />
            <div className="flex flex-wrap gap-2">
              <ActionButton icon={faCalendarCheck}>
                Schedule Appointment
              </ActionButton>
              <ActionButton
                icon={faStethoscope}
                variant="primary"
                onClick={() => openWorkspace()}
              >
                Open Clinical Workspace
              </ActionButton>
            </div>
          </div>
        </motion.section>

        <section className="mb-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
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
                Updated from today's schedule
              </p>
            </motion.div>
          ))}
        </section>

        <div className="mb-4">
          <AppointmentSearch
            value={search}
            onChange={setSearch}
            onOpenFilters={() => setFilterOpen(true)}
          />
        </div>

        <div className="grid gap-4 xl:grid-cols-[300px_minmax(0,1fr)_390px] 2xl:grid-cols-[320px_minmax(0,1fr)_430px]">
          <aside className="space-y-4 xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1">
            <MiniCalendar />
            {isLoading ? (
              <QueueSkeleton />
            ) : (
              <QueuePanel
                appointments={filteredAppointments}
                onSelect={setSelectedAppointment}
              />
            )}
          </aside>

          <section className="min-w-0">
            {isLoading ? (
              <CalendarSkeleton />
            ) : (
              <ScheduleCalendar
                appointments={filteredAppointments}
                selectedAppointment={selectedAppointment}
                view={view}
                onViewChange={setView}
                onSelectAppointment={setSelectedAppointment}
                onDragStart={setDraggedId}
                onDropAppointment={dropAppointment}
                onOpenWorkspace={openWorkspace}
              />
            )}
          </section>

          <aside className="xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1">
            {isLoading ? (
              <DrawerSkeleton />
            ) : (
              <AppointmentDrawer
                appointment={selectedAppointment}
                onStatusChange={updateSelectedStatus}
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
