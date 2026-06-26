"use client";

import { useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import AppointmentMetricCard from "@/components/patient/AppointmentMetricCard";
import AppointmentCard from "@/components/patient/AppointmentCard";

const tabs = [
  { label: "Upcoming", value: "upcoming" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
  { label: "Rescheduled", value: "rescheduled" },
];

const appointmentsData = [
  {
    id: "apt-001",
    doctor: "Dr. Sarah Chen",
    specialty: "Internal Medicine",
    date: "Jun 13, 2025",
    time: "10:00 AM",
    location: "City Medical Center · Suite 210",
    type: "Annual Physical",
    status: "confirmed" as const,
  },
  {
    id: "apt-002",
    doctor: "Dr. Michael Park",
    specialty: "Cardiology",
    date: "Jun 24, 2025",
    time: "2:30 PM",
    location: "Heart & Vascular Institute · Floor 3",
    type: "Hypertension Follow-up",
    status: "confirmed" as const,
  },
  {
    id: "apt-003",
    doctor: "Dr. Anna Rivera",
    specialty: "Physical Therapy",
    date: "Jul 8, 2025",
    time: "11:15 AM",
    location: "Rehab Center · Room 108",
    type: "PT Session 6",
    status: "confirmed" as const,
  },
  {
    id: "apt-004",
    doctor: "Dr. Emily Torres",
    specialty: "Nutrition",
    date: "Jul 15, 2025",
    time: "9:00 AM",
    location: "Wellness Center · Suite 50",
    type: "Initial Consultation",
    status: "confirmed" as const,
  },
  {
    id: "apt-005",
    doctor: "Dr. Sarah Chen",
    specialty: "Internal Medicine",
    date: "Jun 2, 2025",
    time: "9:30 AM",
    location: "City Medical Center · Suite 210",
    type: "Follow-up: Lab Results",
    status: "completed" as const,
  },
  {
    id: "apt-006",
    doctor: "Dr. Michael Park",
    specialty: "Cardiology",
    date: "May 20, 2025",
    time: "1:00 PM",
    location: "Heart & Vascular Institute · Floor 3",
    type: "Cardiology Check-up",
    status: "completed" as const,
  },
  {
    id: "apt-007",
    doctor: "Dr. Anna Rivera",
    specialty: "Physical Therapy",
    date: "May 12, 2025",
    time: "11:00 AM",
    location: "Rehab Center · Room 108",
    type: "PT Session 4",
    status: "completed" as const,
  },
  {
    id: "apt-008",
    doctor: "Dr. Sarah Chen",
    specialty: "Internal Medicine",
    date: "Apr 28, 2025",
    time: "10:30 AM",
    location: "City Medical Center · Suite 210",
    type: "Diabetes Care Follow-up",
    status: "completed" as const,
  },
  {
    id: "apt-009",
    doctor: "Dr. Sarah Chen",
    specialty: "Internal Medicine",
    date: "May 5, 2025",
    time: "3:00 PM",
    location: "City Medical Center · Suite 210",
    type: "Follow-up: Lab Results",
    status: "cancelled" as const,
  },
  {
    id: "apt-010",
    doctor: "Dr. Michael Park",
    specialty: "Cardiology",
    date: "Jun 10, 2025",
    time: "11:00 AM",
    location: "Heart & Vascular Institute · Floor 3",
    type: "ECG Follow-up",
    status: "rescheduled" as const,
  },
];

const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
const today = 13;

const eventsOnDate: Record<number, { color: string }> = {
  13: { color: "bg-[#0b3b5c]" },
  14: { color: "bg-[#0b3b5c]" },
  24: { color: "bg-[#2a7aaa]" },
};

export default function Appointments() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [calendarOpen, setCalendarOpen] = useState(false);

  const filtered = appointmentsData.filter((a) => a.status === activeTab);

  const metrics = [
    { label: "Upcoming Appointments", value: 4, icon: "fa-regular fa-calendar-days", color: "bg-blue-50" },
    { label: "Completed", value: 4, icon: "fa-regular fa-circle-check", color: "bg-emerald-50" },
    { label: "Cancelled", value: 1, icon: "fa-regular fa-circle-xmark", color: "bg-rose-50" },
    { label: "Rescheduled", value: 1, icon: "fa-solid fa-clock-rotate-left", color: "bg-amber-50" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        title="Appointments"
        description="Manage your healthcare appointments"
        action={
          <button className="rounded-xl bg-[#0b3b5c] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0e4a6e] transition-colors shadow-md">
            + Book New Appointment
          </button>
        }
      />

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {metrics.map((m) => (
          <AppointmentMetricCard key={m.label} {...m} />
        ))}
      </div>

      {/* Tabs + Calendar row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Tabs + List */}
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-5">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`rounded-full px-4 py-2 text-xs font-medium rounded-2xl transition-all duration-200 ${
                  activeTab === tab.value
                    ? "bg-[#0b3b5c] text-white shadow-md"
                    : "bg-white border border-[#eef2f6] text-[#4a5b6e] hover:bg-[#f0f4f9]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div className="space-y-4">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center rounded-2xl border border-[#eef2f6] bg-white">
                <i className={`text-4xl mb-3 ${activeTab === "upcoming" ? "fa-regular fa-calendar-days" : activeTab === "completed" ? "fa-solid fa-check" : "fa-solid fa-xmark"}`}>
                  
                </i>
                <p className="text-sm font-medium text-[#1a2a3a]">
                  No {activeTab} appointments
                </p>
                <p className="text-xs text-[#6b7f94] mt-1">
                  {activeTab === "upcoming" ? "Book your next appointment to get started." : "No records found."}
                </p>
              </div>
            ) : (
              filtered.map((apt) => (
                <AppointmentCard key={apt.id} {...apt} />
              ))
            )}
          </div>
        </div>

        {/* Right: Calendar */}
        <div>
          <SectionCard title="June 2025" subtitle="Your appointment calendar">
            {/* Weekday headers */}
            <div className="grid grid-cols-7 gap-1 mb-1">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                <div key={d} className="text-center text-[10px] font-medium text-[#6b7f94] py-1">
                  {d}
                </div>
              ))}
            </div>
            {/* Calendar grid — start on Sunday (June 1, 2025 is a Sunday) */}
            <div className="grid grid-cols-7 gap-1">
              {daysInMonth.map((day) => {
                const event = eventsOnDate[day];
                return (
                  <button
                    key={day}
                    className={`relative flex items-center justify-center rounded-lg py-1.5 text-xs font-medium transition-colors ${
                      day === today
                        ? "bg-[#0b3b5c] text-white shadow-md"
                        : event
                        ? "bg-[#f0f4f9] text-[#0b3b5c] hover:bg-[#e8f0fe]"
                        : "text-[#4a5b6e] hover:bg-[#f6f8fc]"
                    }`}
                  >
                    {day}
                    {event && day !== today && (
                      <span className={`absolute -bottom-0.5 h-1 w-1 rounded-full ${event.color}`} />
                    )}
                  </button>
                );
              })}
            </div>
            {/* Legend */}
            <div className="mt-4 pt-3 border-t border-[#f0f4f9] space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#6b7f94]">
                <span className="h-2 w-2 rounded-full bg-[#0b3b5c]" />
                <span>Appointment scheduled</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#6b7f94]">
                <span className="h-2 w-2 rounded-full bg-[#2a7aaa]" />
                <span>Follow-up visit</span>
              </div>
            </div>
          </SectionCard>

          {/* Quick actions */}
          <div className="mt-4 space-y-2">
            <button className="w-full rounded-xl border border-[#eef2f6] bg-white p-3 text-left text-sm font-medium text-[#1a2a3a] hover:bg-[#fafcff] transition-colors flex items-center gap-3">
              <span className="text-lg">📞</span>
              <span>Call for Urgent Appointment</span>
            </button>
            <button className="w-full rounded-xl border border-[#eef2f6] bg-white p-3 text-left text-sm font-medium text-[#1a2a3a] hover:bg-[#fafcff] transition-colors flex items-center gap-3">
              <span className="text-lg">💬</span>
              <span>Message Your Doctor</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
