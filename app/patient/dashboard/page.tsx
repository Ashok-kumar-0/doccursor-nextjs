"use client";

import HealthScoreCard from "@/components/patient/HealthScoreCard";
import MetricCard from "@/components/patient/MetricCard";
import SectionCard from "@/components/patient/SectionCard";
import ActionCard from "@/components/patient/ActionCard";
import TimelineCard from "@/components/patient/TimelineCard";
import ReportCard from "@/components/patient/ReportCard";
import TreatmentCard from "@/components/patient/TreatmentCard";
import MedicationCard from "@/components/patient/MedicationCard";
import { MembershipCard } from "@/components/ui/membership-card";
import { BenefitCard } from "@/components/ui/benefit-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageTransition } from "@/motion/components/PageTransition";
import { StaggerContainer, StaggerItem } from "@/motion/components/Stagger";
import { ScrollReveal } from "@/motion/components/ScrollReveal";
import {
  Calendar,
  CreditCard,
  FileText,
  MessageCircle,
  Pill,
  Upload,
  ShieldCheck,
  HeartPulse,
  Clock,
} from "lucide-react";
import { useEffect, useState } from "react";
import api from "@/lib/api";

const quickActions = [
  {
    icon: <Calendar className="h-5 w-5" />,
    label: "Book Appointment",
    description: "Schedule a visit",
    url: "/search-doctor",
  },
  {
    icon: <Upload className="h-5 w-5" />,
    label: "Upload Report",
    description: "Lab or imaging results",
    url: "/patient/reports",
  },
  {
    icon: <Pill className="h-5 w-5" />,
    label: "View Prescriptions",
    description: "Current medications",
    url: "/patient/prescriptions",
  },
  {
    icon: <FileText className="h-5 w-5" />,
    label: "Medical Records",
    description: "Your health history",
    url: "/patient/timeline",
  },
  // {
  //   icon: <CreditCard className="h-5 w-5" />,
  //   label: "Pay Bill",
  //   description: "Make a payment",
  // },
  {
    icon: <MessageCircle className="h-5 w-5" />,
    label: "Contact Doctor",
    description: "Send a message",
    url: "/patient/doctors",
  },
];

// const vitals = [
//   {
//     label: "Blood Pressure",
//     value: "118/76",
//     unit: "mmHg",
//     status: "normal" as const,
//     trend: "stable" as const,
//     trendLabel: "Normal range",
//   },
//   {
//     label: "Heart Rate",
//     value: "72",
//     unit: "bpm",
//     status: "normal" as const,
//     trend: "down" as const,
//     trendLabel: "Lower than last week",
//   },
//   {
//     label: "Weight",
//     value: "154",
//     unit: "lbs",
//     status: "normal" as const,
//     trend: "up" as const,
//     trendLabel: "+1.2 lbs",
//   },
//   {
//     label: "BMI",
//     value: "22.4",
//     unit: "kg/m²",
//     status: "normal" as const,
//     trend: "stable" as const,
//     trendLabel: "Healthy range",
//   },
//   {
//     label: "Blood Sugar",
//     value: "95",
//     unit: "mg/dL",
//     status: "normal" as const,
//     trend: "stable" as const,
//     trendLabel: "Fasting",
//   },
// ];

// const upcomingEvents = [
//   {
//     date: "Tomorrow, 10:00 AM",
//     title: "Annual Physical Exam",
//     description: "Dr. Sarah Chen · General Medicine",
//     type: "appointment" as const,
//   },
//   {
//     date: "Fri, Jun 14",
//     title: "Blood Work — Lipid Panel",
//     description: "Fast for 10-12 hours before",
//     type: "test" as const,
//   },
//   {
//     date: "Mon, Jun 24",
//     title: "Follow-up: Hypertension",
//     description: "Dr. Michael Park · Cardiology",
//     type: "followup" as const,
//   },
//   {
//     date: "Jul 8",
//     title: "Physical Therapy — Session 6",
//     description: "Knee rehabilitation milestone",
//     type: "milestone" as const,
//   },
// ];

// const reports = [
//   {
//     type: "Complete Blood Count",
//     date: "Jun 2, 2025",
//     status: "reviewed" as const,
//     summary: "All values within normal range. Hemoglobin: 14.2 g/dL.",
//     doctor: "Dr. Sarah Chen",
//   },
//   {
//     type: "Lipid Panel",
//     date: "May 28, 2025",
//     status: "ready" as const,
//     summary: "Cholesterol: 185 mg/dL. LDL: 98 mg/dL. HDL: 52 mg/dL.",
//     doctor: "Dr. Michael Park",
//   },
//   {
//     type: "Chest X-Ray",
//     date: "May 15, 2025",
//     status: "ready" as const,
//     summary: "No acute cardiopulmonary abnormality. Clear lung fields.",
//     doctor: "Dr. Lisa Wong",
//   },
//   {
//     type: "Urinalysis",
//     date: "May 10, 2025",
//     status: "pending" as const,
//     summary: "Results pending review. Expected within 48 hours.",
//     doctor: "Dr. Sarah Chen",
//   },
// ];

// const treatments = [
//   {
//     name: "Hypertension Management",
//     progress: 65,
//     nextMilestone: "Blood pressure check-up",
//     doctor: "Dr. Michael Park",
//   },
//   {
//     name: "Physical Therapy — Knee",
//     progress: 40,
//     nextMilestone: "Increase range of motion to 120°",
//     doctor: "Dr. Anna Rivera",
//   },
//   {
//     name: "Diabetes Prevention Program",
//     progress: 25,
//     nextMilestone: "Week 4 nutrition workshop",
//     doctor: "Dr. James Carter",
//   },
// ];

// const medications = [
//   { name: "Lisinopril", dosage: "10 mg", time: "8:00 AM", taken: true },
//   { name: "Metformin", dosage: "500 mg", time: "12:00 PM", taken: false },
//   { name: "Atorvastatin", dosage: "20 mg", time: "9:00 PM", taken: false },
//   { name: "Vitamin D", dosage: "2000 IU", time: "8:00 AM", taken: true },
// ];

// const messages = [
//   {
//     sender: "Dr. Sarah Chen",
//     role: "Primary Care",
//     preview:
//       "Your lab results look great. Let's discuss at your next appointment.",
//     date: "2 hours ago",
//     unread: true,
//   },
//   {
//     sender: "Dr. Michael Park",
//     role: "Cardiology",
//     preview: "Reminder: Please complete the 24-hour Holter monitor recording.",
//     date: "Yesterday",
//     unread: false,
//   },
//   {
//     sender: "City General Hospital",
//     role: "Billing Dept",
//     preview: "Your statement for May 2025 is now available online.",
//     date: "3 days ago",
//     unread: false,
//   },
// ];

interface Vital {
  label: string;
  value: string;
  unit: string;
  status: "normal" | "warning" | "critical";
  trend: "up" | "down" | "stable";
  trendLabel: string;
}

interface Message {
  sender: string;
  role: string;
  preview: string;
  date: string;
  unread: boolean;
}

interface DashboardData {
  health_score: any;
  vitals: Vital[];
  upcoming_care: any[];
  reports: any[];
  treatments: any[];
  medications: any[];
  messages: Message[];
  unread_notifications: number;
}

export default function PatientDashboard() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [patientName, setPatientName] = useState<number | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      setLoading(false);
      return;
    }

    const user = JSON.parse(storedUser);
    const patientId = user.patient_id;
    setPatientName( user.name);

    if (!patientId) {
      setLoading(false);
      return;
    }

    const fetchDashboard = async () => {
      try {
        const res = await api.get(`/api/patients/${patientId}/dashboard`);

        if (res.data.success) {
          setDashboard(res.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);
  return (
    <PageTransition direction="forward">
      <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-[88px] sm:max-w-6xl sm:px-6 lg:px-8 lg:pb-6 sm:gap-6">
        {/* HERO — Value in first 3 seconds */}
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="ds-label">Good morning</p>
              <h1 className="mt-1 text-[1.5rem] font-bold leading-tight tracking-tight text-text-primary">
                {patientName}, your health looks{" "}
                <span className="text-primary">strong today</span>
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge variant="verified" size="sm" className="gap-1">
                  <ShieldCheck className="h-3 w-3" /> Verified member
                </Badge>
                <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                  <Clock className="h-3.5 w-3.5" /> Updated 2h ago
                </span>
              </div>
            </div>
            <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-surface-subtle text-primary sm:flex">
              <HeartPulse className="h-5 w-5" />
            </div>
          </div>

          {/* <MembershipCard tier="premium" memberName="Jane Doe" memberId="MEM-2847-3920" status="active" validUntil="Dec 31, 2025" /> */}
        </div>

        {/* PRIMARY CTA — thumb zone */}
        {/* <div className="flex gap-2">
          <Button variant="primary" size="lg" className="flex-1 rounded-2xl">
            <Calendar className="h-4 w-4" /> Book Appointment
          </Button>
          <Button variant="secondary" size="lg" className="flex-1 rounded-2xl">
            <MessageCircle className="h-4 w-4" /> Message
          </Button>
        </div> */}

        <HealthScoreCard
          score={dashboard?.health_score?.score??""}
          trend={dashboard?.health_score?.trend??''}
          patientName={dashboard?.health_score?.patient_name ??''}
          message={dashboard?.health_score?.message ??''}
        />

        {/* QUICK INFORMATION — staggered, scannable */}
        <ScrollReveal variant="slide-up">
          <SectionCard
            title="Quick Actions"
            subtitle="Common tasks"
            className="mt-1"
          >
            <StaggerContainer
              staggerDelay={48}
              baseDelay={60}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
            >
              {quickActions.map((action) => (
                <StaggerItem key={action.label} variant="scale">
                  <ActionCard
                    icon={action.icon}
                    label={action.label}
                    description={action.description}
                    url={action.url}
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </SectionCard>
        </ScrollReveal>

        <ScrollReveal variant="slide-up">
          <SectionCard title="Health Snapshot" subtitle="Your key vitals">
            <StaggerContainer className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {dashboard?.vitals?.map((v) => (
                <StaggerItem key={v.label}>
                  <MetricCard {...v} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </SectionCard>
        </ScrollReveal>

        {/* BENEFITS — new premium layer */}
        <ScrollReveal variant="slide-up">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <BenefitCard
              icon={<ShieldCheck className="h-5 w-5" />}
              title="Care Coverage Active"
              description="Your premium plan covers 12 specialties with 0 copay for preventive visits."
              badge="Premium"
              badgeVariant="premium"
            />
            <BenefitCard
              icon={<HeartPulse className="h-5 w-5" />}
              title="3 Active Care Programs"
              description="Hypertension, physiotherapy and diabetes prevention are on track."
              badge="On track"
              badgeVariant="success"
            />
          </div>
        </ScrollReveal>

        {/* SUPPORTING CONTENT — predictable rhythm */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <ScrollReveal variant="slide-up" className="lg:col-span-1">
            <SectionCard title="Upcoming Care" subtitle="What's next">
              <TimelineCard events={dashboard?.upcoming_care ?? []} />
            </SectionCard>
          </ScrollReveal>

          <ScrollReveal variant="slide-up" className="lg:col-span-1">
            <SectionCard title="Recent Reports" subtitle="Latest results">
              <div className="space-y-3">
                {dashboard?.reports?.map((r: any) => (
                  <ReportCard key={r.type} {...r} />
                ))}
              </div>
            </SectionCard>
          </ScrollReveal>

          <ScrollReveal variant="slide-up" className="lg:col-span-1">
            <SectionCard title="Active Treatments" subtitle="Current programs">
              <div className="space-y-3">
                {dashboard?.treatments?.map((t: any) => (
                  <TreatmentCard key={t.name} {...t} />
                ))}
              </div>
            </SectionCard>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <ScrollReveal variant="slide-up">
            <SectionCard
              title="Medication Reminders"
              subtitle="Today's schedule"
            >
              <div className="space-y-3">
                {dashboard?.medications?.map((m: any,index: number) => (
                  <MedicationCard key={m.name+index} {...m} />
                ))}
              </div>
            </SectionCard>
          </ScrollReveal>

          <ScrollReveal variant="slide-up">
            <SectionCard
              title="Messages"
              subtitle="Recent communications"
              action={
                <button className="text-xs font-medium text-primary hover:underline">
                  View all
                </button>
              }
            >
              <div className="space-y-2">
                {dashboard?.messages?.map((msg: any) => (
                  <div
                    key={msg.sender}
                    className="flex items-start gap-3 rounded-xl border border-border p-3 transition-colors hover:bg-card-muted"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${msg.unread ? "bg-primary text-on-primary" : "bg-surface-subtle text-text-secondary"}`}
                    >
                      {msg.sender
                        .split(" ")
                        .map((s: string) => s[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p
                          className={`truncate text-sm ${msg.unread ? "font-semibold text-text-primary" : "font-medium text-text-secondary"}`}
                        >
                          {msg.sender}
                        </p>
                        {msg.unread && (
                          <span className="h-2 w-2 rounded-full bg-primary" />
                        )}
                        <span className="ml-auto shrink-0 text-[10px] text-text-muted">
                          {msg.date}
                        </span>
                      </div>
                      <p className="text-xs text-text-muted">{msg.role}</p>
                      <p className="mt-1 line-clamp-1 text-xs text-text-secondary">
                        {msg.preview}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </ScrollReveal>
        </div>

        {/* STICKY MOBILE PRIMARY ACTION — thumb zone */}
        <div className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[480px] items-center gap-2 border-t border-border bg-card/90 p-4 backdrop-blur-xl sm:hidden">
          <Button
            variant="secondary"
            className="flex-1 rounded-xl"
            size="default"
          >
            <FileText className="h-4 w-4" /> Records
          </Button>
          <Button
            variant="primary"
            className="flex-[1.4] rounded-xl shadow-floating"
            size="default"
          >
            <Calendar className="h-4 w-4" /> Book Now
          </Button>
        </div>
      </div>
    </PageTransition>
  );
}
