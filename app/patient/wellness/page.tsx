"use client";

import SectionCard from "@/components/patient/SectionCard";
import WellnessMetricCard from "@/components/patient/WellnessMetricCard";
import { BenefitCard } from "@/components/ui/benefit-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageTransition } from "@/motion/components/PageTransition";
import { ScrollReveal } from "@/motion/components/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/motion/components/Stagger";
import { Droplets, Footprints, Leaf, Brain, Trophy, Apple, Dumbbell, Moon, Target } from "lucide-react";
import { PremiumBackdrop } from "@/components/visuals/PremiumBackdrop";
import { ActivityRings, HealthRings } from "@/components/visuals/ActivityRings";

const scores = [
  { label: "Health Score", value: "Very Good", score: 87, icon: "❤️", color: "var(--color-primary)" },
  { label: "Wellness Score", value: "Good", score: 78, icon: "🌿", color: "var(--color-accent)" },
  { label: "Activity Score", value: "Moderate", score: 72, icon: "🏃", color: "var(--color-warning)" },
  { label: "Sleep Score", value: "Fair", score: 65, icon: "😴", color: "var(--color-info)" },
];

const dailyRecs = [
  { icon: <Droplets className="h-5 w-5" />, title: "Drink More Water", desc: "You've had 4 cups today. Aim for 8.", badge: "Hydration" },
  { icon: <Footprints className="h-5 w-5" />, title: "Take a Walk", desc: "6,200 steps so far. Target: 10,000.", badge: "5 day streak" },
  { icon: <Leaf className="h-5 w-5" />, title: "Eat Greens", desc: "Add a serving of leafy greens to dinner.", badge: "Nutrition" },
  { icon: <Brain className="h-5 w-5" />, title: "5 Min Meditation", desc: "Stress level is slightly elevated today.", badge: "Mindfulness" },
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
    <PageTransition>
      <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-24 sm:max-w-6xl sm:px-6 lg:px-8 sm:gap-6 sm:pb-6">
        <PremiumBackdrop variant="wellness" withGlass={false} intensity="subtle" className="rounded-[1.75rem] border border-border p-6 shadow-level-1">
          <div className="relative space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="ds-label">Wellness Hub</p>
                <h1 className="ds-heading">Your holistic health overview</h1>
                <p className="text-[0.9375rem] leading-relaxed text-text-muted">Daily insights, streaks and gentle nudges for a healthier you.</p>
              </div>
              <div className="hidden sm:block">
                <HealthRings score={84} />
              </div>
            </div>
          </div>
        </PremiumBackdrop>

        <StaggerContainer className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {scores.map((s) => (
            <StaggerItem key={s.label}>
              <WellnessMetricCard {...s} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal>
          <SectionCard title="Daily Recommendations" subtitle="Personalized for you today">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {dailyRecs.map((r) => (
                <BenefitCard key={r.title} icon={r.icon} title={r.title} description={r.desc} badge={r.badge} />
              ))}
            </div>
          </SectionCard>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <ScrollReveal>
              <SectionCard title="Weekly Activity Trend" subtitle="Your physical activity this week">
                <div className="flex h-32 items-end justify-between gap-2 pt-4">
                  {weeklyActivity.map((d) => (
                    <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                      <div className="w-full rounded-t-lg bg-gradient-to-t from-primary to-accent" style={{ height: `${d.value}%`, minHeight: "12px" }} />
                      <span className="text-[10px] font-medium text-text-muted">{d.day}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex gap-2">
                  <Badge variant="neutral" size="sm">Avg 46 min</Badge>
                  <Badge variant="success" size="sm">+12% vs last week</Badge>
                </div>
              </SectionCard>
            </ScrollReveal>

            <ScrollReveal>
              <SectionCard title="Wellness Challenges" subtitle="Health goals & streaks">
                <div className="space-y-3">
                  {challenges.map((c) => (
                    <Card key={c.title} className="p-4">
                      <div className="mb-2 flex items-center gap-3">
                        <span className="text-lg">{c.icon}</span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold tracking-tight">{c.title}</p>
                          <Badge variant="premium" size="sm" className="mt-0.5">{c.days}</Badge>
                        </div>
                        <span className="text-sm font-bold text-primary">{c.progress}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-border">
                        <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${c.progress}%` }} />
                      </div>
                    </Card>
                  ))}
                </div>
              </SectionCard>
            </ScrollReveal>
          </div>

          <div className="space-y-5">
            <SectionCard title="Quick Actions" subtitle="Wellness shortcuts">
              <div className="space-y-2">
                {[
                  { icon: <Apple className="h-4 w-4" />, label: "Track Nutrition", href: "/patient/nutrition" },
                  { icon: <Dumbbell className="h-4 w-4" />, label: "Log Workout", href: "/patient/fitness" },
                  { icon: <Moon className="h-4 w-4" />, label: "View Sleep", href: "/patient/sleep" },
                  { icon: <Target className="h-4 w-4" />, label: "Health Goals", href: "/patient/goals" },
                ].map((a) => (
                  <a key={a.label} href={a.href} className="group flex items-center gap-3 rounded-xl border border-border p-3 transition-all hover:-translate-y-0.5 hover:shadow-level-2 motion-gpu">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-subtle text-primary ring-1 ring-border transition-colors group-hover:bg-surface-hover">{a.icon}</span>
                    <span className="flex-1 text-sm font-medium tracking-tight">{a.label}</span>
                    <span className="text-xs text-text-muted transition-transform group-hover:translate-x-0.5">→</span>
                  </a>
                ))}
              </div>
            </SectionCard>

            <Card className="p-5">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-600"><Trophy className="h-4 w-4" /></div>
                <p className="text-sm font-semibold">5 day streak!</p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-text-muted">You have maintained your walking goal for 5 days. Keep going to unlock a reward.</p>
              <Button variant="secondary" size="sm" className="mt-3 w-full rounded-xl">View Rewards</Button>
            </Card>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
