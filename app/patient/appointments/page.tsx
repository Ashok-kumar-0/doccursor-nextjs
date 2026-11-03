"use client";

import { useState, useEffect } from "react";
import api from "@/lib/api";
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
  { label: "Expired", value: "expired" },
  { label: "Rescheduled", value: "rescheduled" },
];

export default function Appointments() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setLoading(false);
      return;
    }
    const user = JSON.parse(storedUser);
    const patientId = user.patient_id;
    if (!patientId) {
      setLoading(false);
      return;
    }

    const fetchAppointments = async () => {
      try {
        const res = await api.get(`/api/patients/${patientId}/appointments`);
        if (res.data && res.data.success) {
          setAppointments(res.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch appointments:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const filtered = appointments.filter((a) => {
    if (activeTab === "upcoming") {
      return a.status === "confirmed" || a.status === "pending" || a.status === "upcoming";
    }
    return a.status === activeTab;
  });

  const upcomingCount = appointments.filter(
    (a) => a.status === "confirmed" || a.status === "pending" || a.status === "upcoming"
  ).length;
  const completedCount = appointments.filter((a) => a.status === "completed").length;
  const cancelledCount = appointments.filter((a) => a.status === "cancelled").length;
  const rescheduledCount = appointments.filter((a) => a.status === "rescheduled").length;
  const expiredCount = appointments.filter((a) => a.status === "expired").length;

  const metrics = [
    { label: "Upcoming", value: upcomingCount, icon: "📅", accent: true },
    { label: "Completed", value: completedCount, icon: "✓" },
    { label: "Cancelled", value: cancelledCount, icon: "✕" },
    { label: "Rescheduled", value: rescheduledCount, icon: "🔄" },
    { label: "Expired", value: expiredCount, icon: "🔄" },
  ];

  const todayDate = new Date();
  const year = todayDate.getFullYear();
  const month = todayDate.getMonth();
  const daysInCurrentMonth = new Date(year, month + 1, 0).getDate();
  const daysInMonth = Array.from({ length: daysInCurrentMonth }, (_, i) => i + 1);
  const today = todayDate.getDate();
  const currentMonthName = todayDate.toLocaleString("default", { month: "long", year: "numeric" });

  const eventsOnDate: Record<number, { color: string }> = {};
  appointments.forEach((apt) => {
    const dateObj = new Date(apt.date);
    if (!isNaN(dateObj.getTime())) {
      const day = dateObj.getDate();
      if (apt.status === "confirmed" || apt.status === "upcoming" || apt.status === "pending") {
        eventsOnDate[day] = { color: "bg-primary" };
      } else {
        eventsOnDate[day] = { color: "bg-accent" };
      }
    }
  });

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
            {loading ? (
              <StaggerContainer className="space-y-4">
                {[1, 2, 3].map((n) => (
                  <StaggerItem key={n}>
                    <AppointmentCard id="" doctor="" specialty="" date="" time="" location="" type="" status="confirmed" appointment_status="" payment_status="" consultation_type="" is_online={true} loading={true} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            ) : filtered.length === 0 ? (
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
              <SectionCard title={currentMonthName} subtitle="Your appointment calendar">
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
