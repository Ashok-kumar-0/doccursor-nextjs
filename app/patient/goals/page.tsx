"use client";

import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import GoalProgressCard from "@/components/patient/GoalProgressCard";
import { Target } from "lucide-react";

const goals = [
  { label: "Weight Goal", current: "154", target: "145", progress: 40, unit: "lbs", icon: "⚖️", deadline: "Sep 2025" },
  { label: "HbA1c Target", current: "7.2", target: "6.5", progress: 45, unit: "%", icon: "🩸", deadline: "Oct 2025" },
  { label: "Daily Steps", current: "6,200", target: "10,000", progress: 62, unit: "steps", icon: "👣", deadline: "Daily" },
  { label: "Sleep Duration", current: "7.2", target: "8", progress: 72, unit: "hours", icon: "😴", deadline: "Daily" },
  { label: "Water Intake", current: "4", target: "8", progress: 50, unit: "cups", icon: "💧", deadline: "Daily" },
  { label: "Exercise Minutes", current: "175", target: "250", progress: 70, unit: "min/wk", icon: "🏃", deadline: "Weekly" },
];

const achievements = [
  { title: "First Week Complete", desc: "Completed your first week of health tracking", date: "Jan 2025", achieved: true, icon: "🌟" },
  { title: "10,000 Steps", desc: "Reached 10,000 steps in a single day", date: "Feb 2025", achieved: true, icon: "👟" },
  { title: "Perfect Hydration Week", desc: "8 cups of water every day for a week", date: "Mar 2025", achieved: true, icon: "💧" },
  { title: "Sleep Goal Streak", desc: "7+ hours sleep for 5 consecutive nights", date: "Apr 2025", achieved: true, icon: "😴" },
  { title: "30-Day Tracking", desc: "Consistent health tracking for 30 days", date: "—", achieved: false, icon: "🏆" },
  { title: "Weight Milestone", desc: "Reach 150 lbs weight goal", date: "—", achieved: false, icon: "⚖️" },
];

export default function HealthGoals() {
  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-24 sm:max-w-6xl sm:px-6 lg:px-8 sm:pb-6">
      <PageHeader title="Health Goals" description="Track your health objectives and achievements" icon={<Target />} accent="success" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {goals.map((g) => <GoalProgressCard key={g.label} {...g} />)}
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
