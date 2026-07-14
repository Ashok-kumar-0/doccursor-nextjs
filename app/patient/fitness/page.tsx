"use client";

import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import GoalProgressCard from "@/components/patient/GoalProgressCard";
import { Dumbbell } from "lucide-react";

const workouts = [
  { day: "Mon, Jun 9", type: "Morning Walk", duration: "30 min", calories: 145, icon: "🚶" },
  { day: "Tue, Jun 10", type: "Strength Training", duration: "45 min", calories: 280, icon: "🏋️" },
  { day: "Wed, Jun 11", type: "Cycling", duration: "35 min", calories: 220, icon: "🚴" },
  { day: "Thu, Jun 12", type: "Yoga & Stretching", duration: "40 min", calories: 120, icon: "🧘" },
  { day: "Fri, Jun 13", type: "Brisk Walk", duration: "25 min", calories: 110, icon: "🚶" },
  { day: "Sat, Jun 14", type: "Rest Day", duration: "—", calories: 0, icon: "💤" },
];

const weeklyMinutes = workouts.filter(w => w.duration !== "—").reduce((sum, w) => {
  const mins = parseInt(w.duration);
  return sum + (isNaN(mins) ? 0 : mins);
}, 0);

export default function Fitness() {
  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-24 sm:max-w-6xl sm:px-6 lg:px-8 sm:pb-6">
      <PageHeader title="Fitness" description="Track your physical activity and exercise" icon={<Dumbbell />} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Active Minutes", value: weeklyMinutes, unit: "min", icon: "🏃" },
          { label: "Calories Burned", value: "875", unit: "kcal", icon: "🔥" },
          { label: "Steps Today", value: "6,200", unit: "steps", icon: "👣" },
          { label: "Workouts", value: "5", unit: "this week", icon: "✓" },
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
              {workouts.map((w) => (
                <div key={w.day} className={`flex items-center gap-4 rounded-xl border p-4 ${w.duration === "—" ? "bg-card-muted border-border" : "bg-card border-border hover:shadow-md transition-all"}`}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-subtle text-lg">{w.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-text-primary">{w.type}</p>
                      <span className="text-xs font-bold text-text-primary">{w.duration !== "—" ? `${w.calories} kcal` : ""}</span>
                    </div>
                    <p className="text-xs text-text-muted">{w.day} · {w.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <GoalProgressCard label="Weekly Activity Goal" current="175" target="250" progress={70} unit="min" icon="🎯" />

          <GoalProgressCard label="Daily Steps" current="6,200" target="10,000" progress={62} unit="steps" icon="👣" />

          <SectionCard title="Activity Breakdown" subtitle="This week">
            <div className="space-y-3">
              {[
                { label: "Walking", minutes: 85, color: "bg-emerald-500" },
                { label: "Strength", minutes: 45, color: "bg-primary" },
                { label: "Cycling", minutes: 35, color: "bg-blue-500" },
                { label: "Yoga", minutes: 40, color: "bg-purple-400" },
              ].map((a) => (
                <div key={a.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-muted">{a.label}</span>
                    <span className="font-medium text-text-primary">{a.minutes} min</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-border overflow-hidden">
                    <div className={`h-full rounded-full ${a.color}`} style={{ width: `${(a.minutes / 85) * 100}%` }} />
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
