"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import SectionCard from "@/components/patient/SectionCard";
import AppointmentCard from "@/components/patient/AppointmentCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import { PageTransition } from "@/motion/components/PageTransition";
import { ScrollReveal } from "@/motion/components/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/motion/components/Stagger";
import { Calendar, Plus, Phone, MessageCircle, Clock } from "lucide-react";

const tabs = [
  { label: "Upcoming", value: "upcoming" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
  { label: "Rescheduled", value: "rescheduled" },
];

const appointmentsData = [
  { id: "apt-001", doctor: "Dr. Sarah Chen", specialty: "Internal Medicine", date: "Jun 13, 2025", time: "10:00 AM", location: "City Medical Center · Suite 210", type: "Annual Physical", status: "confirmed" as const },
  { id: "apt-002", doctor: "Dr. Michael Park", specialty: "Cardiology", date: "Jun 24, 2025", time: "2:30 PM", location: "Heart & Vascular Institute · Floor 3", type: "Hypertension Follow-up", status: "confirmed" as const },
  { id: "apt-003", doctor: "Dr. Anna Rivera", specialty: "Physical Therapy", date: "Jul 8, 2025", time: "11:15 AM", location: "Rehab Center · Room 108", type: "PT Session 6", status: "confirmed" as const },
  { id: "apt-004", doctor: "Dr. Emily Torres", specialty: "Nutrition", date: "Jul 15, 2025", time: "9:00 AM", location: "Wellness Center · Suite 50", type: "Initial Consultation", status: "confirmed" as const },
  { id: "apt-005", doctor: "Dr. Sarah Chen", specialty: "Internal Medicine", date: "Jun 2, 2025", time: "9:30 AM", location: "City Medical Center · Suite 210", type: "Follow-up: Lab Results", status: "completed" as const },
  { id: "apt-006", doctor: "Dr. Michael Park", specialty: "Cardiology", date: "May 20, 2025", time: "1:00 PM", location: "Heart & Vascular Institute · Floor 3", type: "Cardiology Check-up", status: "completed" as const },
  { id: "apt-007", doctor: "Dr. Anna Rivera", specialty: "Physical Therapy", date: "May 12, 2025", time: "11:00 AM", location: "Rehab Center · Room 108", type: "PT Session 4", status: "completed" as const },
  { id: "apt-008", doctor: "Dr. Sarah Chen", specialty: "Internal Medicine", date: "Apr 28, 2025", time: "10:30 AM", location: "City Medical Center · Suite 210", type: "Diabetes Care Follow-up", status: "completed" as const },
  { id: "apt-009", doctor: "Dr. Sarah Chen", specialty: "Internal Medicine", date: "May 5, 2025", time: "3:00 PM", location: "City Medical Center · Suite 210", type: "Follow-up: Lab Results", status: "cancelled" as const },
  { id: "apt-010", doctor: "Dr. Michael Park", specialty: "Cardiology", date: "Jun 10, 2025", time: "11:00 AM", location: "Heart & Vascular Institute · Floor 3", type: "ECG Follow-up", status: "rescheduled" as const },
];

const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
const today = 13;
const eventsOnDate: Record<number, { color: string }> = {
  13: { color: "bg-primary" },
  14: { color: "bg-primary" },
  24: { color: "bg-accent" },
};

export default function Appointments() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const filtered = appointmentsData.filter((a) => a.status === activeTab);

  const metrics = [
    { label: "Upcoming", value: 4, icon: "📅", accent: true },
    { label: "Completed", value: 4, icon: "✓" },
    { label: "Cancelled", value: 1, icon: "✕" },
    { label: "Rescheduled", value: 1, icon: "🔄" },
  ];

  return (
    <PageTransition>
      <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-28 sm:max-w-6xl sm:px-6 lg:px-8 sm:gap-6 sm:pb-6">
        {/* HERO */}
        <div className="flex flex-col gap-3">
          <div>
            <p className="ds-label">Care Schedule</p>
            <h1 className="mt-1 ds-heading">Appointments</h1>
            <p className="mt-1 text-[0.9375rem] leading-relaxed text-text-muted">Manage your healthcare visits with clarity and ease.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="primary" size="lg" className="flex-1 rounded-2xl">
              + Book New Appointment
            </Button>
          </div>
        </div>

        {/* QUICK INFO */}
        <div className="grid grid-cols-2 gap-3">
          {metrics.map((m) => (
            <SummaryMetricCard key={m.label} label={m.label} value={m.value} icon={m.icon} />
          ))}
        </div>

        {/* PRIMARY ACTIONS — tabs as chips thumb-friendly */}
        <div className="sticky top-[64px] z-20 -mx-4 bg-background/80 px-4 py-3 backdrop-blur-xl sm:static sm:mx-0 sm:bg-transparent sm:p-0">
          <div className="flex gap-2 overflow-x-auto scrollbar-none">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`h-9 shrink-0 rounded-full border px-4 text-[0.8125rem] font-medium transition-all motion-pressable ${
                  activeTab === tab.value ? "border-primary bg-primary text-on-primary shadow-level-1" : "border-border bg-card text-text-secondary hover:bg-surface-subtle"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="flex flex-col gap-4 lg:col-span-2">
            {filtered.length === 0 ? (
              <EmptyState icon={<Calendar className="h-8 w-8" />} title={`No ${activeTab} appointments`} description={activeTab === "upcoming" ? "Book your next appointment to get started." : "No records found."} primaryActionLabel="Book Appointment" />
            ) : (
              <StaggerContainer className="space-y-4">
                {filtered.map((apt) => (
                  <StaggerItem key={apt.id}>
                    <AppointmentCard {...apt} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </div>

          <div className="space-y-4">
            <ScrollReveal>
              <SectionCard title="June 2025" subtitle="Your appointment calendar">
                <div className="grid grid-cols-7 gap-1">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                    <div key={d} className="py-1 text-center text-[10px] font-medium text-text-muted">{d}</div>
                  ))}
                </div>
                <div className="mt-1 grid grid-cols-7 gap-1">
                  {daysInMonth.map((day) => {
                    const event = eventsOnDate[day];
                    return (
                      <button key={day} className={`relative flex h-9 items-center justify-center rounded-xl text-xs font-medium transition-colors ${day === today ? "bg-primary text-on-primary shadow-md" : event ? "bg-surface-subtle text-primary" : "text-text-secondary hover:bg-surface-subtle"}`}>
                        {day}
                        {event && day !== today && <span className={`absolute bottom-1 h-1 w-1 rounded-full ${event.color}`} />}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 space-y-1 border-t border-border pt-3">
                  <div className="flex items-center gap-2 text-xs text-text-muted"><span className="h-2 w-2 rounded-full bg-primary" /> Appointment scheduled</div>
                  <div className="flex items-center gap-2 text-xs text-text-muted"><span className="h-2 w-2 rounded-full bg-accent" /> Follow-up visit</div>
                </div>
              </SectionCard>
            </ScrollReveal>

            <Card className="p-2">
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium hover:bg-surface-subtle">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-subtle"><Phone className="h-4 w-4" /></span>
                Call for Urgent Appointment
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium hover:bg-surface-subtle">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-subtle"><MessageCircle className="h-4 w-4" /></span>
                Message Your Doctor
              </button>
            </Card>
          </div>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[480px] items-center gap-2 border-t border-border bg-card/90 p-4 backdrop-blur-xl sm:hidden">
          <Button variant="secondary" className="flex-1 rounded-xl" size="default">
            <Clock className="h-4 w-4" /> History
          </Button>
          <Button variant="primary" className="flex-[1.4] rounded-xl shadow-floating" size="default">
            <Plus className="h-4 w-4" /> Book Appointment
          </Button>
        </div>
      </div>
    </PageTransition>
  );
}

function Card({ children, className = "", p = true }: { children: React.ReactNode; className?: string; p?: boolean }) {
  return <div className={`rounded-2xl border border-border bg-card ${p ? "p-2" : ""} ${className}`}>{children}</div>;
}
