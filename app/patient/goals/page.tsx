"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import GoalProgressCard from "@/components/patient/GoalProgressCard";
import PageSkeleton from "@/components/loading/PageSkeleton";
import { Target } from "lucide-react";
import { fetchGoals } from "../api";
import { usePatientId } from "../usePatientId";

type RawGoal = {
  id: number;
  goal_type: string;
  target_value: number | null;
  current_value: number | null;
  unit: string | null;
  start_date: string;
  target_date: string | null;
  status: "in_progress" | "achieved" | "missed" | "abandoned";
};

// No achievements/badges endpoint exists yet -- kept illustrative.
const achievements = [
  { title: "First Week Complete", desc: "Completed your first week of health tracking", date: "Jan 2025", achieved: true, icon: "🌟" },
  { title: "10,000 Steps", desc: "Reached 10,000 steps in a single day", date: "Feb 2025", achieved: true, icon: "👟" },
  { title: "Perfect Hydration Week", desc: "8 cups of water every day for a week", date: "Mar 2025", achieved: true, icon: "💧" },
  { title: "Sleep Goal Streak", desc: "7+ hours sleep for 5 consecutive nights", date: "Apr 2025", achieved: true, icon: "😴" },
  { title: "30-Day Tracking", desc: "Consistent health tracking for 30 days", date: "—", achieved: false, icon: "🏆" },
  { title: "Weight Milestone", desc: "Reach your target weight goal", date: "—", achieved: false, icon: "⚖️" },
];

const iconFor = (goalType: string) => {
  const v = goalType.toLowerCase();
  if (v.includes("weight")) return "⚖️";
  if (v.includes("a1c") || v.includes("sugar") || v.includes("glucose")) return "🩸";
  if (v.includes("step")) return "👣";
  if (v.includes("sleep")) return "😴";
  if (v.includes("water") || v.includes("hydration")) return "💧";
  if (v.includes("exercise") || v.includes("activity") || v.includes("minute")) return "🏃";
  return "🎯";
};

const formatDate = (value?: string | null) => {
  if (!value) return "Ongoing";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

export default function HealthGoals() {
  const patientId = usePatientId();
  const [rawGoals, setRawGoals] = useState<RawGoal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    let isCancelled = false;
    setIsLoading(true);
    fetchGoals(patientId)
      .then((rows) => {
        if (!isCancelled) setRawGoals(rows as RawGoal[]);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });
    return () => {
      isCancelled = true;
    };
  }, [patientId]);

  const goals = rawGoals.map((g) => {
    const target = Number(g.target_value ?? 0);
    const current = Number(g.current_value ?? 0);
    // Handles both "reach at least X" goals (steps, sleep) and "reduce to X" goals (weight, HbA1c)
    const progress =
      target === 0
        ? 0
        : target >= current
          ? Math.min(100, Math.round((current / target) * 100))
          : Math.min(100, Math.round((target / (current || target)) * 100));
    return {
      label: g.goal_type,
      current: String(g.current_value ?? "—"),
      target: String(g.target_value ?? "—"),
      progress,
      unit: g.unit ?? "",
      icon: iconFor(g.goal_type),
      deadline: formatDate(g.target_date),
    };
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <PageSkeleton />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-24 sm:max-w-6xl sm:px-6 lg:px-8 sm:pb-6">
      <PageHeader title="Health Goals" description="Track your health objectives and achievements" icon={<Target />} accent="success" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {goals.length === 0 ? (
          <p className="text-xs text-text-muted px-1">No goals set yet.</p>
        ) : (
          goals.map((g) => <GoalProgressCard key={g.label} {...g} />)
        )}
      </div>

      <SectionCard title="Achievement Milestones" subtitle="Your health journey accomplishments">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {achievements.map((a) => (
            <div key={a.title} className={`rounded-xl border p-4 ${
              a.achieved ? "bg-card border-border" : "bg-card-muted border-dashed border-border-strong"
            }`}>
              <div className="flex items-center gap-3 mb-2">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  a.achieved ? "bg-emerald-100" : "bg-surface-subtle"
                } text-lg`}>{a.achieved ? "✓" : a.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold ${a.achieved ? "text-text-primary" : "text-text-muted"}`}>{a.title}</p>
                  <p className="text-xs text-text-muted">{a.desc}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-subtle">
                <span className="text-[10px] text-text-muted">{a.date}</span>
                {a.achieved ? (
                  <span className="text-[10px] font-medium text-emerald-600">✓ Achieved</span>
                ) : (
                  <span className="text-[10px] font-medium text-text-muted">In progress</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
