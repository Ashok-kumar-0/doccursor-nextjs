"use client";

import { useEffect, useMemo, useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import GoalProgressCard from "@/components/patient/GoalProgressCard";
import PageSkeleton from "@/components/loading/PageSkeleton";
import { Dumbbell } from "lucide-react";
import { fetchFitness } from "../api";
import { usePatientId } from "../usePatientId";

type RawLog = {
  id: number;
  log_date: string;
  activity_type: string;
  duration_minutes: number | null;
  calories_burned: number | null;
  steps: number | null;
  distance_km: number | null;
};

const iconFor = (activity: string) => {
  const value = activity.toLowerCase();
  if (value.includes("walk")) return "🚶";
  if (value.includes("run")) return "🏃";
  if (value.includes("cycl") || value.includes("bike")) return "🚴";
  if (value.includes("yoga") || value.includes("stretch")) return "🧘";
  if (value.includes("strength") || value.includes("gym") || value.includes("weight")) return "🏋️";
  return "🏃";
};

const formatDay = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
};

const WEEKLY_MINUTES_GOAL = 250;
const DAILY_STEPS_GOAL = 10000;

export default function Fitness() {
  const patientId = usePatientId();
  const [logs, setLogs] = useState<RawLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    let isCancelled = false;
    setIsLoading(true);
    fetchFitness(patientId)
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

  const recentLogs = useMemo(
    () => [...logs].sort((a, b) => a.log_date.localeCompare(b.log_date)).slice(-7),
    [logs],
  );

  const workouts = recentLogs.map((w) => ({
    day: formatDay(w.log_date),
    type: w.activity_type,
    duration: w.duration_minutes ? `${w.duration_minutes} min` : "—",
    calories: w.calories_burned ?? 0,
    icon: iconFor(w.activity_type),
  }));

  const weeklyMinutes = recentLogs.reduce((sum, w) => sum + (w.duration_minutes ?? 0), 0);
  const weeklyCalories = recentLogs.reduce((sum, w) => sum + (w.calories_burned ?? 0), 0);
  const today = new Date().toISOString().slice(0, 10);
  const stepsToday = logs.filter((l) => l.log_date === today).reduce((sum, l) => sum + (l.steps ?? 0), 0);

  const breakdown = useMemo(() => {
    const byType = new Map<string, number>();
    recentLogs.forEach((l) => byType.set(l.activity_type, (byType.get(l.activity_type) ?? 0) + (l.duration_minutes ?? 0)));
    const colors = ["bg-emerald-500", "bg-primary", "bg-blue-500", "bg-purple-400", "bg-amber-400"];
    const max = Math.max(...Array.from(byType.values()), 1);
    return Array.from(byType.entries()).map(([label, minutes], i) => ({ label, minutes, color: colors[i % colors.length], max }));
  }, [recentLogs]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <PageSkeleton />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-24 sm:max-w-6xl sm:px-6 lg:px-8 sm:pb-6">
      <PageHeader title="Fitness" description="Track your physical activity and exercise" icon={<Dumbbell />} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Active Minutes", value: weeklyMinutes, unit: "min", icon: "🏃" },
          { label: "Calories Burned", value: weeklyCalories, unit: "kcal", icon: "🔥" },
          { label: "Steps Today", value: stepsToday.toLocaleString(), unit: "steps", icon: "👣" },
          { label: "Workouts", value: recentLogs.length, unit: "this week", icon: "✓" },
        ].map((m) => (
          <div key={m.label} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <span className="text-lg">{m.icon}</span>
              <div>
                <p className="text-xl font-bold text-text-primary">{m.value}<span className="text-xs font-normal text-text-muted ml-1">{m.unit}</span></p>
                <p className="text-[10px] text-text-muted uppercase tracking-wider">{m.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Weekly Activity" subtitle="Your workout log">
            <div className="space-y-2">
              {workouts.length === 0 ? (
                <p className="text-xs text-text-muted px-1">No activity logged yet.</p>
              ) : (
                workouts.map((w, idx) => (
                  <div key={idx} className="flex items-center gap-4 rounded-xl border p-4 bg-card border-border hover:shadow-md transition-all">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-subtle text-lg">{w.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-text-primary">{w.type}</p>
                        <span className="text-xs font-bold text-text-primary">{w.calories} kcal</span>
                      </div>
                      <p className="text-xs text-text-muted">{w.day} · {w.duration}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <GoalProgressCard
            label="Weekly Activity Goal"
            current={String(weeklyMinutes)}
            target={String(WEEKLY_MINUTES_GOAL)}
            progress={Math.min(Math.round((weeklyMinutes / WEEKLY_MINUTES_GOAL) * 100), 100)}
            unit="min"
            icon="🎯"
          />

          <GoalProgressCard
            label="Daily Steps"
            current={stepsToday.toLocaleString()}
            target={DAILY_STEPS_GOAL.toLocaleString()}
            progress={Math.min(Math.round((stepsToday / DAILY_STEPS_GOAL) * 100), 100)}
            unit="steps"
            icon="👣"
          />

          <SectionCard title="Activity Breakdown" subtitle="This week">
            <div className="space-y-3">
              {breakdown.map((a) => (
                <div key={a.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-muted">{a.label}</span>
                    <span className="font-medium text-text-primary">{a.minutes} min</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-border overflow-hidden">
                    <div className={`h-full rounded-full ${a.color}`} style={{ width: `${(a.minutes / a.max) * 100}%` }} />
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
