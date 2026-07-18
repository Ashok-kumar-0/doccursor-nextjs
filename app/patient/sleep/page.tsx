"use client";

import { useEffect, useMemo, useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import PageSkeleton from "@/components/loading/PageSkeleton";
import { Moon } from "lucide-react";
import { fetchSleep } from "../api";
import { usePatientId } from "../usePatientId";

type RawLog = {
  id: number;
  log_date: string;
  sleep_time: string | null;
  wake_time: string | null;
  duration_hours: number | null;
  quality: "poor" | "fair" | "good" | "excellent" | null;
};

const qualityLabel: Record<string, string> = { excellent: "Great", good: "Good", fair: "Fair", poor: "Poor" };
const qualityStyle: Record<string, string> = {
  Great: "bg-emerald-100 text-emerald-700",
  Good: "bg-blue-100 text-blue-700",
  Fair: "bg-amber-100 text-amber-700",
  Poor: "bg-rose-100 text-rose-700",
};
const qualityScore: Record<string, number> = { excellent: 95, good: 78, fair: 55, poor: 30 };

const shortDay = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { weekday: "short" });
};

export default function SleepHealth() {
  const patientId = usePatientId();
  const [logs, setLogs] = useState<RawLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    let isCancelled = false;
    setIsLoading(true);
    fetchSleep(patientId)
      .then((rows) => {
        if (!isCancelled) setLogs(rows as RawLog[]);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });
    return () => {
      isCancelled = true;
    };
  }, [patientId]);

  const sleepData = useMemo(
    () =>
      [...logs]
        .sort((a, b) => a.log_date.localeCompare(b.log_date))
        .slice(-7)
        .map((l) => ({
          day: shortDay(l.log_date),
          hours: Number(l.duration_hours ?? 0),
          quality: qualityLabel[l.quality ?? "fair"] ?? "Fair",
          rawQuality: l.quality ?? "fair",
        })),
    [logs],
  );

  const avg = sleepData.length ? (sleepData.reduce((sum, d) => sum + d.hours, 0) / sleepData.length).toFixed(1) : "—";
  const avgQualityScore = sleepData.length
    ? Math.round(sleepData.reduce((sum, d) => sum + (qualityScore[d.rawQuality] ?? 60), 0) / sleepData.length)
    : 0;
  const mostCommonQuality = sleepData.length
    ? Object.entries(sleepData.reduce<Record<string, number>>((acc, d) => ({ ...acc, [d.quality]: (acc[d.quality] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1])[0][0]
    : "—";
  // Consistency: how tightly clustered nightly durations are around the average (lower spread = higher score)
  const consistency = sleepData.length
    ? Math.max(0, Math.min(100, Math.round(100 - (Math.sqrt(sleepData.reduce((s, d) => s + (d.hours - Number(avg)) ** 2, 0) / sleepData.length) * 20))))
    : 0;
  const durationScore = Math.min(100, Math.round((Number(avg || 0) / 8) * 100));

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <PageSkeleton />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-24 sm:max-w-6xl sm:px-6 lg:px-8 sm:pb-6">
      <PageHeader title="Sleep Health" description="Monitor your sleep patterns and improve rest quality" icon={<Moon />} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Average Sleep", value: avg, unit: "hours", icon: "😴" },
          { label: "Sleep Quality", value: mostCommonQuality, icon: "⭐" },
          { label: "Consistency", value: `${consistency}%`, icon: "📊" },
          // no bedtime-goal setting endpoint yet
          { label: "Bedtime Goal", value: "—", icon: "🎯" },
        ].map((m: any) => (
          <div key={m.label} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <span className="text-lg">{m.icon}</span>
              <div>
                <p className="text-xl font-bold text-text-primary">{m.value}{m.unit ? <span className="text-xs font-normal text-text-muted ml-1">{m.unit}</span> : ""}</p>
                <p className="text-[10px] text-text-muted uppercase tracking-wider">{m.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Sleep History" subtitle="Last 7 days">
            <div className="space-y-2">
              {sleepData.length === 0 ? (
                <p className="text-xs text-text-muted px-1">No sleep logs yet.</p>
              ) : (
                sleepData.map((d, idx) => (
                  <div key={idx} className="flex items-center gap-4 rounded-xl border border-border p-4">
                    <div className="w-10 text-sm font-semibold text-text-muted">{d.day}</div>
                    <div className="flex-1">
                      <div className="h-4 rounded-full bg-border overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${Math.min((d.hours / 9) * 100, 100)}%` }} />
                      </div>
                    </div>
                    <div className="w-16 text-right">
                      <span className="text-sm font-bold text-text-primary">{d.hours}h</span>
                    </div>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${qualityStyle[d.quality]}`}>{d.quality}</span>
                  </div>
                ))
              )}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          {/* Static tips -- no personalized recommendation endpoint exists yet */}
          <SectionCard title="Sleep Recommendations" subtitle="Tips for better rest">
            <div className="space-y-3">
              {[
                { title: "Consistent Bedtime", desc: "Go to bed at the same time every night", icon: "⏰" },
                { title: "Limit Screen Time", desc: "Avoid screens 1 hour before bed", icon: "📱" },
                { title: "Cool Room Temperature", desc: "Keep bedroom at 65-68°F", icon: "🌡️" },
                { title: "Evening Wind-Down", desc: "Try reading or meditation before sleep", icon: "📖" },
              ].map((r) => (
                <div key={r.title} className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <span className="text-lg">{r.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-text-primary">{r.title}</p>
                    <p className="text-[10px] text-text-muted">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Sleep Score Breakdown" subtitle="Factors affecting sleep">
            <div className="space-y-3">
              {[
                { label: "Duration", score: durationScore, color: "bg-primary" },
                { label: "Quality", score: avgQualityScore, color: "bg-accent" },
                { label: "Consistency", score: consistency, color: "bg-emerald-500" },
                // no per-night bedtime-variance calc yet
                { label: "Timing", score: 65, color: "bg-amber-400" },
              ].map((f) => (
                <div key={f.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-muted">{f.label}</span>
                    <span className="font-medium text-text-primary">{f.score}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-border overflow-hidden">
                    <div className={`h-full rounded-full ${f.color}`} style={{ width: `${f.score}%` }} />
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
