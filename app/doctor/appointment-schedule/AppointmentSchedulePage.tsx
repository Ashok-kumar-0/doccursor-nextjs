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


type AppointmentOverviewData = {
  date?: string | null;
  time?: string | null;
  status?: string | null;
  appointment_status?: string | null;
  rawAppointmentStatus?: string | null;
  type?: string | null;
  appointment_type?: string | null;
  appointmentType?: string | null;
};

function getAppointmentStatus(
  appointment: AppointmentOverviewData,
): string {
  return (
    appointment.appointment_status?.trim().toLowerCase() ||
    appointment.rawAppointmentStatus?.trim().toLowerCase() ||
    appointment.status?.trim().toLowerCase() ||
    "pending"
  ).replace(/[\s-]+/g, "_");
}

function getDateKey(dateValue?: string | null): string | null {
  if (!dateValue) return null;

  const value = dateValue.trim();

  const isoMatch = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (isoMatch) {
    return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
  }

  const formattedMatch = value.match(
    /^([A-Za-z]{3,})\s+(\d{1,2}),?\s+(\d{4})$/,
  );

  let parsedDate: Date;

  if (formattedMatch) {
    parsedDate = new Date(
      `${formattedMatch[1]} ${formattedMatch[2]}, ${formattedMatch[3]} 00:00:00`,
    );
  } else {
    parsedDate = new Date(value);
  }

  if (Number.isNaN(parsedDate.getTime())) return null;

  return [
    parsedDate.getFullYear(),
    String(parsedDate.getMonth() + 1).padStart(2, "0"),
    String(parsedDate.getDate()).padStart(2, "0"),
  ].join("-");
}

function getTodayKey(): string {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
}

function getAppointmentTimestamp(
  appointment: AppointmentOverviewData,
): number | null {
  const dateKey = getDateKey(appointment.date);
  const time = appointment.time?.trim();

  if (!dateKey || !time) return null;

  const match = time.match(
    /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i,
  );

  if (!match) return null;

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3]?.toUpperCase();

  if (minutes > 59) return null;

  if (meridiem) {
    if (hours < 1 || hours > 12) return null;

    hours = (hours % 12) + (meridiem === "PM" ? 12 : 0);
  } else if (hours > 23) {
    return null;
  }

  const [year, month, day] = dateKey.split("-").map(Number);

  return new Date(
    year,
    month - 1,
    day,
    hours,
    minutes,
    0,
    0,
  ).getTime();
}

function isTerminalStatus(status: string): boolean {
  return [
    "completed",
    "cancelled",
    "canceled",
    "no_show",
    "noshow",
  ].includes(status);
}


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

      const response = await api.get(
        `/api/doctors/${doctorId}/appointments`,
      );

      if (response.data?.success) {
        const payload = response.data.data;

        const appointmentList = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.data)
            ? payload.data
            : [];

        setAppointments(appointmentList);
        setSelectedAppointment(appointmentList[0] ?? null);
      } else {
        setAppointments([]);
        setSelectedAppointment(null);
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


  const overview = useMemo(() => {
    const now = new Date();
    const todayKey = getTodayKey();
    const nowTimestamp = now.getTime();

    const todaysAppointments = appointments.filter(
      (appointment) =>
        getDateKey(appointment.date) === todayKey,
    );

    const completed = todaysAppointments.filter(
      (appointment) =>
        getAppointmentStatus(appointment) === "completed",
    ).length;

    const cancelled = todaysAppointments.filter((appointment) =>
      ["cancelled", "canceled"].includes(
        getAppointmentStatus(appointment),
      ),
    ).length;

    const noShow = todaysAppointments.filter((appointment) =>
      ["no_show", "noshow"].includes(
        getAppointmentStatus(appointment),
      ),
    ).length;

    const upcoming = todaysAppointments.filter((appointment) => {
      const status = getAppointmentStatus(appointment);
      const timestamp = getAppointmentTimestamp(appointment);

      return (
        !isTerminalStatus(status) &&
        timestamp !== null &&
        timestamp >= nowTimestamp
      );
    }).length;

    const followups = todaysAppointments.filter((appointment) => {
      const data = appointment as Appointment & AppointmentOverviewData;

      const type = [
        data.type,
        data.appointment_type,
        data.appointmentType,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return /follow[\s-]?up/.test(type);
    }).length;

    return {
      total: todaysAppointments.length,
      completed,
      upcoming,
      cancelled,
      noShow,
      followups,
    };
  }, [appointments]);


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
