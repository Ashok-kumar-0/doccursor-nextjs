"use client";

import { ReactNode, useEffect, useState } from "react";
import SectionCard from "@/components/patient/SectionCard";
import WellnessMetricCard from "@/components/patient/WellnessMetricCard";
import { BenefitCard } from "@/components/ui/benefit-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageTransition } from "@/motion/components/PageTransition";
import { ScrollReveal } from "@/motion/components/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/motion/components/Stagger";
import PageSkeleton from "@/components/loading/PageSkeleton";
import { Footprints, Leaf, Apple, Dumbbell, Moon, Target } from "lucide-react";
import { PremiumBackdrop } from "@/components/visuals/PremiumBackdrop";
import { HealthRings } from "@/components/visuals/ActivityRings";
import { fetchWellness } from "../api";
import { usePatientId } from "../usePatientId";

type ScoreEntry = { score: number; value: string } | null;

type WellnessData = {
  scores: { health: ScoreEntry; wellness: ScoreEntry; activity: ScoreEntry; sleep: ScoreEntry };
  weekly_activity: Array<{ day: string; value: number; label: string }>;
  weekly_activity_avg: number;
  challenges: Array<{ icon: string; title: string; progress: number; status: string }>;
  daily_recommendations: Array<{ title: string; desc: string; badge: string }>;
};

const recIcon: Record<string, ReactNode> = {
  Activity: <Footprints className="h-5 w-5" />,
  Sleep: <Moon className="h-5 w-5" />,
  Nutrition: <Leaf className="h-5 w-5" />,
};

export default function WellnessDashboard() {
  const patientId = usePatientId();
  const [data, setData] = useState<WellnessData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    let isCancelled = false;
    setIsLoading(true);
    fetchWellness(patientId)
      .then((result) => {
        if (!isCancelled) setData(result as WellnessData);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });
    return () => {
      isCancelled = true;
    };
  }, [patientId]);

  if (isLoading || !data) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <PageSkeleton />
      </div>
    );
  }

  const scores = [
    data.scores.health && { label: "Health Score", ...data.scores.health, icon: "❤️", color: "var(--color-primary)" },
    data.scores.wellness && { label: "Wellness Score", ...data.scores.wellness, icon: "🌿", color: "var(--color-accent)" },
    data.scores.activity && { label: "Activity Score", ...data.scores.activity, icon: "🏃", color: "var(--color-warning)" },
    // no sleep_logs yet for this patient -> omitted rather than faked
    data.scores.sleep && { label: "Sleep Score", ...data.scores.sleep, icon: "😴", color: "var(--color-info)" },
  ].filter(Boolean) as Array<{ label: string; score: number; value: string; icon: string; color: string }>;

  const maxActivity = Math.max(...data.weekly_activity.map((d) => d.value), 1);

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
                <HealthRings score={data.scores.wellness?.score ?? data.scores.health?.score ?? 0} />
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
          <SectionCard title="Daily Recommendations" subtitle="Based on today's activity">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {data.daily_recommendations.map((r) => (
                <BenefitCard
                  key={r.title}
                  icon={recIcon[r.badge] ?? <Apple className="h-5 w-5" />}
                  title={r.title}
                  description={r.desc}
                  badge={r.badge}
                />
              ))}
            </div>
          </SectionCard>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <ScrollReveal>
              <SectionCard title="Weekly Activity Trend" subtitle="Your physical activity this week">
                <div className="flex h-32 items-end justify-between gap-2 pt-4">
                  {data.weekly_activity.map((d) => (
                    <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-primary to-accent"
                        style={{ height: `${Math.max((d.value / maxActivity) * 100, d.value > 0 ? 8 : 0)}%`, minHeight: d.value > 0 ? "12px" : "0" }}
                      />
                      <span className="text-[10px] font-medium text-text-muted">{d.day}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex gap-2">
                  <Badge variant="neutral" size="sm">Avg {Math.round(data.weekly_activity_avg)} min</Badge>
                </div>
              </SectionCard>
            </ScrollReveal>

            <ScrollReveal>
              <SectionCard title="Wellness Challenges" subtitle="Your active health goals">
                <div className="space-y-3">
                  {data.challenges.length === 0 ? (
                    <p className="text-xs text-text-muted px-1">No active goals yet — set one from Health Goals.</p>
                  ) : (
                    data.challenges.map((c) => (
                      <Card key={c.title} className="p-4">
                        <div className="mb-2 flex items-center gap-3">
                          <span className="text-lg">{c.icon}</span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold tracking-tight">{c.title}</p>
                            <Badge variant="premium" size="sm" className="mt-0.5">{c.status}</Badge>
                          </div>
                          <span className="text-sm font-bold text-primary">{c.progress}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-border">
                          <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${c.progress}%` }} />
                        </div>
                      </Card>
                    ))
                  )}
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

            {/* No reward/achievement system exists yet on the backend -- kept as a static teaser */}
            <Card className="p-5">
              <p className="text-sm font-semibold">Keep it up!</p>
              <p className="mt-2 text-xs leading-relaxed text-text-muted">Stay consistent with your goals above to build toward future rewards.</p>
              <Button variant="secondary" size="sm" className="mt-3 w-full rounded-xl" disabled>
                Rewards coming soon
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
