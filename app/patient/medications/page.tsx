"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import AdherenceCard from "@/components/patient/AdherenceCard";
import RefillAlertCard from "@/components/patient/RefillAlertCard";
import MedicationTimeline from "@/components/patient/MedicationTimeline";
import MedicationsSkeleton from "@/components/loading/MedicationsSkeleton";
import { Pill } from "lucide-react";
import { fetchMedications, fetchMedicationsToday } from "../api";
import { usePatientId } from "../usePatientId";

type RawMedication = {
  id: number;
  medicine_name: string;
  dosage: string;
  frequency: string;
  start_date: string;
  end_date: string | null;
  status: string;
};

type RawTodayLog = {
  id: number;
  medicine_name: string;
  dosage: string;
  scheduled_time: string;
  status: string;
  taken_at: string | null;
};

const hourLabel = (time: string) => {
  const [h] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return { bucket: String(h).padStart(2, "0"), label: `${hour12}:00 ${period}` };
};

export default function MedicationCenter() {
  const patientId = usePatientId();
  const [activeTab, setActiveTab] = useState<"schedule" | "all">("schedule");
  const [todayLogs, setTodayLogs] = useState<RawTodayLog[]>([]);
  const [activeMedications, setActiveMedications] = useState<RawMedication[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    let isCancelled = false;
    setIsLoading(true);
    Promise.all([fetchMedicationsToday(patientId), fetchMedications(patientId, "active")])
      .then(([today, meds]) => {
        if (isCancelled) return;
        setTodayLogs(today as RawTodayLog[]);
        setActiveMedications(meds as RawMedication[]);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });
    return () => {
      isCancelled = true;
    };
  }, [patientId]);

  const dosesToday = todayLogs.length;
  const dosesTaken = todayLogs.filter((l) => l.status === "taken").length;

  const dailySchedule = useMemo(() => {
    const buckets = new Map<string, { time: string; label: string; medications: RawTodayLog[] }>();
    todayLogs.forEach((log) => {
      const { bucket, label } = hourLabel(log.scheduled_time);
      if (!buckets.has(bucket)) buckets.set(bucket, { time: bucket, label, medications: [] });
      buckets.get(bucket)!.medications.push(log);
    });
    return Array.from(buckets.values()).sort((a, b) => a.time.localeCompare(b.time));
  }, [todayLogs]);

  const reminders = useMemo(
    () =>
      [...todayLogs]
        .sort((a, b) => a.scheduled_time.localeCompare(b.scheduled_time))
        .map((log) => ({
          time: hourLabel(log.scheduled_time).label,
          med: `${log.medicine_name} (${log.dosage})`,
          status: log.status === "taken" ? ("completed" as const) : ("pending" as const),
        })),
    [todayLogs],
  );

  const medicationRows = useMemo(
    () =>
      activeMedications.map((med) => {
        const remainingDays = med.end_date
          ? Math.max(0, Math.ceil((new Date(med.end_date).getTime() - Date.now()) / 86400000))
          : null;
        const takenToday = todayLogs.some((l) => l.medicine_name === med.medicine_name && l.status === "taken");
        return {
          id: String(med.id),
          name: med.medicine_name,
          dosage: med.dosage,
          frequency: med.frequency,
          purpose: "",
          remainingDays,
          taken: takenToday,
          time: todayLogs.find((l) => l.medicine_name === med.medicine_name)?.scheduled_time ?? "",
        };
      }),
    [activeMedications, todayLogs],
  );

  const adherenceData = dosesToday
    ? [
        {
          label: "Today",
          percentage: Math.round((dosesTaken / dosesToday) * 100),
          taken: dosesTaken,
          total: dosesToday,
          color: "var(--color-primary)",
        },
      ]
    : [];

  const refillAlerts = medicationRows
    .filter((m) => m.remainingDays !== null && m.remainingDays < 45)
    .map((m) => ({
      medication: `${m.name} ${m.dosage}`,
      daysRemaining: m.remainingDays as number,
      dosage: `${m.dosage} · ${m.frequency}`,
      urgency: (m.remainingDays as number) < 14 ? ("high" as const) : (m.remainingDays as number) < 30 ? ("medium" as const) : ("low" as const),
    }));

  if (isLoading) return <MedicationsSkeleton />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Medication Center" description="Manage your medications and track adherence" icon={<Pill />} />

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Active Medications", value: activeMedications.length, icon: "💊", color: "text-primary" },
          { label: "Taken Today", value: `${dosesTaken}/${dosesToday}`, icon: "✓", color: dosesTaken === dosesToday && dosesToday > 0 ? "text-emerald-600" : "text-amber-600" },
          { label: "Adherence (Today)", value: dosesToday ? `${Math.round((dosesTaken / dosesToday) * 100)}%` : "—", icon: "📊", color: "text-emerald-600" },
          { label: "Refills Needed", value: refillAlerts.filter((r) => r.urgency === "high").length, icon: "⏰", color: "text-rose-600" },
        ].map((m) => (
          <div key={m.label} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <span className="text-lg">{m.icon}</span>
              <div>
                <p className={`text-2xl font-bold ${m.color}`}>{m.value}</p>
                <p className="text-[10px] text-text-muted uppercase tracking-wider">{m.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab("schedule")}
          className={`rounded-full px-5 py-2.5 text-xs font-medium transition-all ${
            activeTab === "schedule"
              ? "bg-primary text-on-primary shadow-md"
              : "bg-card border border-border text-text-secondary hover:bg-surface-subtle"
          }`}
        >
          Today&apos;s Schedule
        </button>
        <button
          onClick={() => setActiveTab("all")}
          className={`rounded-full px-5 py-2.5 text-xs font-medium transition-all ${
            activeTab === "all"
              ? "bg-primary text-on-primary shadow-md"
              : "bg-card border border-border text-text-secondary hover:bg-surface-subtle"
          }`}
        >
          All Medications
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-6">
          {activeTab === "schedule" ? (
            <>
              {/* Today's Schedule */}
              <SectionCard title="Today's Medication Schedule" subtitle={`${dosesTaken} of ${dosesToday} doses taken`}>
                <MedicationTimeline schedule={dailySchedule.map((block) => ({
                  time: block.time,
                  label: block.label,
                  medications: block.medications.map((m) => ({ name: m.medicine_name, dosage: m.dosage, taken: m.status === "taken" })),
                }))} />
              </SectionCard>

              {/* Medication Reminders */}
              <SectionCard title="Medication Reminders" subtitle="Upcoming doses">
                <div className="space-y-2">
                  {reminders.map((r, idx) => (
                    <div key={idx} className="flex items-center gap-3 rounded-xl border border-border p-3">
                      <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${
                        r.status === "completed" ? "bg-emerald-100" : "bg-surface-subtle"
                      } text-sm`}>
                        {r.status === "completed" ? "✓" : "⏰"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className={`text-sm font-semibold ${
                            r.status === "completed" ? "text-emerald-700 line-through" : "text-text-primary"
                          }`}>{r.med}</p>
                          <span className={`text-[10px] font-medium ${
                            r.status === "completed" ? "text-emerald-600" : "text-amber-600"
                          }`}>{r.status === "completed" ? "Taken" : "Due"}</span>
                        </div>
                        <p className="text-xs text-text-muted">{r.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </>
          ) : (
            <>
              {/* Active Medications */}
              <SectionCard title="All Medications" subtitle={`${medicationRows.length} active medications`}>
                <div className="space-y-3">
                  {medicationRows.map((med) => (
                    <Link
                      key={med.id}
                      href={`/patient/medications/${med.id}`}
                      className="flex items-center gap-4 rounded-2xl border border-border p-4 hover:shadow-lg transition-all group"
                    >
                      <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${
                        med.taken ? "bg-emerald-100" : "bg-surface-subtle"
                      } text-lg group-hover:bg-surface-hover transition-colors`}>
                        {med.taken ? "✓" : "💊"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">{med.name}</p>
                        <p className="text-xs text-text-muted">{med.dosage} · {med.frequency}</p>
                        {med.purpose ? <p className="text-[10px] text-primary mt-0.5">{med.purpose}</p> : null}
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs font-medium text-text-primary">{med.time}</p>
                        <p className="text-[10px] text-text-muted">{med.remainingDays !== null ? `${med.remainingDays} days left` : ""}</p>
                      </div>
                      <span className="text-xs text-text-muted group-hover:text-primary transition-colors">→</span>
                    </Link>
                  ))}
                </div>
              </SectionCard>
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Adherence */}
          <SectionCard title="Adherence" subtitle="Your medication compliance">
            <div className="space-y-3">
              {adherenceData.map((a) => (
                <AdherenceCard key={a.label} {...a} />
              ))}
            </div>
          </SectionCard>

          {/* Refill Alerts */}
          <SectionCard title="Refill Alerts" subtitle="Medications needing renewal">
            <div className="space-y-2">
              {refillAlerts.map((r) => (
                <RefillAlertCard key={r.medication} {...r} />
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
