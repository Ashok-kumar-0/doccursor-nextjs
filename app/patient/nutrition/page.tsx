"use client";

import { useEffect, useMemo, useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import PageSkeleton from "@/components/loading/PageSkeleton";
import { Apple } from "lucide-react";
import { fetchNutrition } from "../api";
import { usePatientId } from "../usePatientId";

type RawLog = {
  id: number;
  log_date: string;
  meal_type: "breakfast" | "lunch" | "dinner" | "snack";
  food_item: string;
  calories: number | null;
  protein_g: number | null;
  carbs_g: number | null;
  fat_g: number | null;
  notes: string | null;
};

const mealMeta: Record<RawLog["meal_type"], { label: string; icon: string }> = {
  breakfast: { label: "Breakfast", icon: "🌅" },
  lunch: { label: "Lunch", icon: "☀️" },
  snack: { label: "Snack", icon: "🍎" },
  dinner: { label: "Dinner", icon: "🌙" },
};

const CALORIE_GOAL = 1800;
const PROTEIN_GOAL = 120;
const CARBS_GOAL = 225;
const FAT_GOAL = 65;

export default function Nutrition() {
  const patientId = usePatientId();
  const [logs, setLogs] = useState<RawLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    let isCancelled = false;
    setIsLoading(true);
    const today = new Date().toISOString().slice(0, 10);
    fetchNutrition(patientId, today)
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

  const meals = useMemo(() => {
    const byType = new Map<string, RawLog[]>();
    logs.forEach((l) => {
      if (!byType.has(l.meal_type)) byType.set(l.meal_type, []);
      byType.get(l.meal_type)!.push(l);
    });
    return Array.from(byType.entries()).map(([type, entries]) => ({
      meal: mealMeta[type as RawLog["meal_type"]]?.label ?? type,
      icon: mealMeta[type as RawLog["meal_type"]]?.icon ?? "🍽️",
      time: "",
      items: entries.map((e) => e.food_item).join(", "),
      calories: entries.reduce((sum, e) => sum + (e.calories ?? 0), 0),
    }));
  }, [logs]);

  const totals = useMemo(
    () =>
      logs.reduce(
        (acc, l) => ({
          calories: acc.calories + (l.calories ?? 0),
          protein: acc.protein + Number(l.protein_g ?? 0),
          carbs: acc.carbs + Number(l.carbs_g ?? 0),
          fat: acc.fat + Number(l.fat_g ?? 0),
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 },
      ),
    [logs],
  );

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <PageSkeleton />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-24 sm:max-w-6xl sm:px-6 lg:px-8 sm:pb-6">
      <PageHeader title="Nutrition" description="Track your meals, hydration, and dietary goals" icon={<Apple />} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Calories Today", value: `${totals.calories}`, unit: "kcal", icon: "🔥" },
          { label: "Goal", value: `${CALORIE_GOAL}`, unit: "kcal", icon: "🎯" },
          // no hydration-tracking endpoint exists yet
          { label: "Water Intake", value: "—", unit: "cups", icon: "💧" },
          { label: "Protein", value: `${Math.round(totals.protein)}`, unit: "g", icon: "🥩" },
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
          <SectionCard title="Today's Meals" subtitle={`${totals.calories} kcal consumed`}>
            <div className="space-y-3">
              {meals.length === 0 ? (
                <p className="text-xs text-text-muted px-1">No meals logged today.</p>
              ) : (
                meals.map((m) => (
                  <div key={m.meal} className="flex items-start gap-4 rounded-xl border border-border p-4">
                    <span className="text-xl">{m.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-text-primary">{m.meal}</p>
                        <span className="text-xs font-bold text-text-primary">{m.calories} kcal</span>
                      </div>
                      <p className="text-xs text-text-secondary mt-1">{m.items}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Nutrition Insights" subtitle="Daily targets">
            <div className="space-y-3">
              {[
                { label: "Calories", current: totals.calories, target: CALORIE_GOAL, color: "bg-primary", unit: " kcal" },
                { label: "Protein", current: Math.round(totals.protein), target: PROTEIN_GOAL, color: "bg-accent", unit: "g" },
                { label: "Carbs", current: Math.round(totals.carbs), target: CARBS_GOAL, color: "bg-emerald-500", unit: "g" },
                { label: "Fat", current: Math.round(totals.fat), target: FAT_GOAL, color: "bg-amber-400", unit: "g" },
              ].map((n) => (
                <div key={n.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-muted">{n.label}</span>
                    <span className="font-medium text-text-primary">{n.current}/{n.target}{n.unit}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-border overflow-hidden">
                    <div className={`h-full rounded-full ${n.color}`} style={{ width: `${Math.min((n.current / n.target) * 100, 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* No hydration-log endpoint yet, so this stays illustrative */}
          <SectionCard title="Hydration" subtitle="Track your water intake">
            <div className="flex items-center gap-2 mb-3">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((cup) => (
                <div key={cup} className={`flex-1 h-16 rounded-lg flex items-center justify-center text-xs font-bold ${
                  cup <= 4 ? "bg-blue-100 text-blue-700" : "bg-border text-border-strong"
                }`}>
                  {cup <= 4 ? "💧" : ""}
                </div>
              ))}
            </div>
            <p className="text-xs text-center text-text-muted">4 of 8 cups — Keep going!</p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
