"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import TreatmentCard from "@/components/patient/TreatmentCardV2";
import TreatmentMilestoneCard from "@/components/patient/TreatmentMilestoneCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import TreatmentsSkeleton from "@/components/loading/TreatmentsSkeleton";
import { HeartPulse } from "lucide-react";
import { fetchTreatments, fetchTreatmentMilestones } from "../api";
import { usePatientId } from "../usePatientId";

type RawTreatment = {
  id: number;
  title: string;
  description: string | null;
  progress_percent: number;
  status: "active" | "completed" | "paused" | "cancelled";
  start_date: string;
  target_end_date: string | null;
  doctor_id: number;
  doctor_name: string;
};

type RawMilestone = {
  id: number;
  treatment_id: number;
  title: string;
  description: string | null;
  due_date: string | null;
  status: "pending" | "in_progress" | "completed";
};

const milestoneStatus = (status: RawMilestone["status"]) =>
  status === "completed" ? "completed" : status === "in_progress" ? "in-progress" : "upcoming";

const formatDate = (value?: string | null) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

export default function Treatments() {
  const patientId = usePatientId();
  const [treatments, setTreatments] = useState<RawTreatment[]>([]);
  const [milestonesByTreatment, setMilestonesByTreatment] = useState<Record<number, RawMilestone[]>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    let isCancelled = false;
    setIsLoading(true);

    fetchTreatments(patientId)
      .then(async (rows: RawTreatment[]) => {
        if (isCancelled) return;
        setTreatments(rows);
        const entries = await Promise.all(
          rows.map(async (t) => [t.id, await fetchTreatmentMilestones(t.id).catch(() => [])] as const),
        );
        if (!isCancelled) setMilestonesByTreatment(Object.fromEntries(entries));
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [patientId]);

  const allMilestonesFlat = useMemo(
    () => Object.values(milestonesByTreatment).flat() as RawMilestone[],
    [milestonesByTreatment],
  );

  const treatmentById = useMemo(() => new Map(treatments.map((t) => [t.id, t])), [treatments]);

  const upcomingMilestones = useMemo(
    () =>
      allMilestonesFlat
        .filter((m) => m.status !== "completed")
        .sort((a, b) => (a.due_date ?? "").localeCompare(b.due_date ?? ""))
        .slice(0, 6)
        .map((m) => ({
          title: m.title,
          date: formatDate(m.due_date),
          status: milestoneStatus(m.status) as "in-progress" | "upcoming" | "completed",
          description: m.description ?? "",
        })),
    [allMilestonesFlat],
  );

  const recentEvents = useMemo(
    () =>
      allMilestonesFlat
        .filter((m) => m.status === "completed")
        .sort((a, b) => (b.due_date ?? "").localeCompare(a.due_date ?? ""))
        .slice(0, 4)
        .map((m) => ({
          title: m.title,
          date: formatDate(m.due_date),
          status: "completed" as const,
          description: m.description ?? "",
        })),
    [allMilestonesFlat],
  );

  const careTeam = useMemo(() => {
    const seen = new Map<number, { name: string; role: string; icon: string }>();
    treatments.forEach((t) => {
      if (!seen.has(t.doctor_id)) {
        seen.set(t.doctor_id, { name: t.doctor_name, role: "Care provider", icon: "🩺" });
      }
    });
    return Array.from(seen.values());
  }, [treatments]);

  const cards = treatments.map((t) => {
    const nextMilestone = (milestonesByTreatment[t.id] ?? []).find((m) => m.status !== "completed");
    return {
      id: String(t.id),
      name: t.title,
      doctor: t.doctor_name,
      startDate: formatDate(t.start_date),
      currentStage: nextMilestone?.title ?? (t.status === "completed" ? "Treatment complete" : "In progress"),
      progress: t.progress_percent,
      status: t.status,
      icon: "🩺",
    };
  });

  const active = cards.filter((t) => t.status === "active");
  const completed = cards.filter((t) => t.status === "completed");
  const other = cards.filter((t) => t.status !== "active" && t.status !== "completed");

  if (isLoading) return <TreatmentsSkeleton />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Treatments" description="Your active care programs and recovery progress" icon={<HeartPulse />} />

      {/* Overview Hero Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Active Treatments", value: active.length, icon: "⊚", color: "text-primary" },
          { label: "Completed", value: completed.length, icon: "✓", color: "text-emerald-600" },
          { label: "Other", value: other.length, icon: "📅", color: "text-amber-600" },
          { label: "Upcoming Milestones", value: upcomingMilestones.length, icon: "⭐", color: "text-blue-600" },
        ].map((m) => (
          <SummaryMetricCard key={m.label} label={m.label} value={m.value} icon={m.icon} color={m.color} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main — Treatments */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Treatments */}
          <SectionCard title="Active Treatments" subtitle={`${active.length} programs in progress`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {active.map((t) => (
                <TreatmentCard key={t.id} {...(t as any)} />
              ))}
            </div>
          </SectionCard>

          {/* Other Treatments (scheduled + completed) */}
          <SectionCard title="All Treatments" subtitle="Complete treatment history">
            <div className="space-y-3">
              {cards.map((t) => (
                <Link
                  key={t.id}
                  href={`/patient/treatments/${t.id}`}
                  className="flex items-center gap-4 rounded-xl border border-border p-4 hover:shadow-md transition-all group"
                >
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-surface-subtle text-lg group-hover:bg-surface-hover transition-colors">
                    {t.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">{t.name}</p>
                    <p className="text-xs text-text-muted">{t.doctor} · {t.startDate}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-16 rounded-full bg-border overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${t.progress}%` }} />
                    </div>
                    <span className={`text-[10px] font-medium uppercase ${
                      t.status === "active" ? "text-emerald-600" :
                      t.status === "completed" ? "text-blue-600" : "text-purple-600"
                    }`}>{t.status}</span>
                    <span className="text-xs text-text-muted group-hover:text-primary transition-colors">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </SectionCard>

          {/* Treatment Timeline Preview */}
          <SectionCard title="Treatment Timeline" subtitle="Recent treatment events">
            <div className="space-y-0">
              {recentEvents.map((evt, idx) => (
                <TreatmentMilestoneCard key={idx} {...evt} />
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Milestones */}
          <SectionCard title="Upcoming Milestones" subtitle="What's next in your care">
            <div className="space-y-3">
              {upcomingMilestones.map((m, idx) => (
                <TreatmentMilestoneCard key={`${m.title}-${idx}`} {...m} />
              ))}
            </div>
          </SectionCard>

          {/* Care Team Snapshot */}
          <SectionCard title="Your Care Team" subtitle="Providers involved">
            <div className="space-y-2">
              {careTeam.map((p) => (
                <div key={p.name} className="flex items-center gap-3 rounded-xl border border-border p-3">
                  <span className="text-lg">{p.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{p.name}</p>
                    <p className="text-xs text-text-muted">{p.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
