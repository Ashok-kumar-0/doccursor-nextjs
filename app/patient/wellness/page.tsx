"use client";

import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import WellnessMetricCard from "@/components/patient/WellnessMetricCard";

const scores = [
  { label: "Health Score", value: "Very Good", score: 87, icon: "❤️", color: "#0b3b5c" },
  { label: "Wellness Score", value: "Good", score: 78, icon: "🌿", color: "#2a7aaa" },
  { label: "Activity Score", value: "Moderate", score: 72, icon: "🏃", color: "#f59e0b" },
  { label: "Sleep Score", value: "Fair", score: 65, icon: "😴", color: "#8b5cf6" },
];

const dailyRecs = [
  { icon: "💧", title: "Drink More Water", desc: "You've had 4 cups today. Aim for 8.", color: "bg-blue-50 border-blue-200" },
  { icon: "🚶", title: "Take a Walk", desc: "6,200 steps so far. Target: 10,000.", color: "bg-emerald-50 border-emerald-200" },
  { icon: "🥗", title: "Eat Greens", desc: "Add a serving of leafy greens to dinner.", color: "bg-green-50 border-green-200" },
  { icon: "🧘", title: "5 Min Meditation", desc: "Stress level is slightly elevated today.", color: "bg-purple-50 border-purple-200" },
];

const challenges = [
  { icon: "🚶", title: "Walk 10,000 Steps", progress: 62, days: "5 day streak", color: "bg-emerald-100 text-emerald-700" },
  { icon: "💧", title: "Hydration Goal", progress: 50, days: "3 day streak", color: "bg-blue-100 text-blue-700" },
  { icon: "😴", title: "Sleep 8 Hours", progress: 75, days: "4 day streak", color: "bg-purple-100 text-purple-700" },
];

const weeklyActivity = [
  { day: "Mon", value: 45, label: "45 min" },
  { day: "Tue", value: 60, label: "60 min" },
  { day: "Wed", value: 30, label: "30 min" },
  { day: "Thu", value: 55, label: "55 min" },
  { day: "Fri", value: 40, label: "40 min" },
  { day: "Sat", value: 70, label: "70 min" },
  { day: "Sun", value: 20, label: "20 min" },
];

export default function WellnessDashboard() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Wellness Dashboard" description="Your holistic health and wellness overview" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {scores.map((s) => <WellnessMetricCard key={s.label} {...s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Daily Recommendations */}
          <SectionCard title="Daily Recommendations" subtitle="Personalized for you today">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dailyRecs.map((r) => (
                <div key={r.title} className={`rounded-xl border p-4 ${r.color}`}>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">{r.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-[#1a2a3a]">{r.title}</p>
                      <p className="text-xs text-[#6b7f94] mt-0.5">{r.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Wellness Trends */}
          <SectionCard title="Weekly Activity Trend" subtitle="Your physical activity this week">
            <div className="flex items-end justify-between gap-2 h-32 pt-4">
              {weeklyActivity.map((d) => (
                <div key={d.day} className="flex flex-col items-center gap-1 flex-1">
                  <div className="w-full rounded-t-lg bg-gradient-to-t from-[#0b3b5c] to-[#2a7aaa] transition-all duration-300" style={{ height: `${d.value}%`, minHeight: "12px" }} />
                  <span className="text-[10px] font-medium text-[#6b7f94]">{d.day}</span>
                  <span className="text-[9px] text-[#6b7f94]">{d.label}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Wellness Challenges" subtitle="Health goals & streaks">
            <div className="space-y-3">
              {challenges.map((c) => (
                <div key={c.title} className="rounded-xl border border-[#eef2f6] p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-lg">{c.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#1a2a3a]">{c.title}</p>
                      <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium mt-0.5 ${c.color}`}>{c.days}</span>
                    </div>
                    <span className="text-sm font-bold text-[#0b3b5c]">{c.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#eef2f6] overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#0b3b5c] to-[#2a7aaa] transition-all" style={{ width: `${c.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Quick Actions" subtitle="Wellness shortcuts">
            <div className="space-y-2">
              <a href="/patient/nutrition" className="flex items-center gap-3 rounded-xl border border-[#eef2f6] p-3 hover:shadow-md transition-all group">
                <span className="text-lg">🥗</span>
                <span className="flex-1 text-sm font-medium text-[#1a2a3a] group-hover:text-[#0b3b5c]">Track Nutrition</span>
                <span className="text-xs text-[#6b7f94]">→</span>
              </a>
              <a href="/patient/fitness" className="flex items-center gap-3 rounded-xl border border-[#eef2f6] p-3 hover:shadow-md transition-all group">
                <span className="text-lg">🏃</span>
                <span className="flex-1 text-sm font-medium text-[#1a2a3a] group-hover:text-[#0b3b5c]">Log Workout</span>
                <span className="text-xs text-[#6b7f94]">→</span>
              </a>
              <a href="/patient/sleep" className="flex items-center gap-3 rounded-xl border border-[#eef2f6] p-3 hover:shadow-md transition-all group">
                <span className="text-lg">😴</span>
                <span className="flex-1 text-sm font-medium text-[#1a2a3a] group-hover:text-[#0b3b5c]">View Sleep</span>
                <span className="text-xs text-[#6b7f94]">→</span>
              </a>
              <a href="/patient/goals" className="flex items-center gap-3 rounded-xl border border-[#eef2f6] p-3 hover:shadow-md transition-all group">
                <span className="text-lg">🎯</span>
                <span className="flex-1 text-sm font-medium text-[#1a2a3a] group-hover:text-[#0b3b5c]">Health Goals</span>
                <span className="text-xs text-[#6b7f94]">→</span>
              </a>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
