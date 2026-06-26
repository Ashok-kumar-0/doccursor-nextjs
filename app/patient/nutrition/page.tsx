"use client";

import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";

const meals = [
  { meal: "Breakfast", time: "7:30 AM", items: "Oatmeal with berries, scrambled eggs, orange juice", calories: 420, icon: "🌅" },
  { meal: "Lunch", time: "12:15 PM", items: "Grilled chicken salad, quinoa, mixed vegetables", calories: 580, icon: "☀️" },
  { meal: "Snack", time: "3:30 PM", items: "Greek yogurt with almonds and honey", calories: 220, icon: "🍎" },
  { meal: "Dinner", time: "7:00 PM", items: "Baked salmon, sweet potato, steamed broccoli", calories: 520, icon: "🌙" },
];

export default function Nutrition() {
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Nutrition" description="Track your meals, hydration, and dietary goals" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Calories Today", value: `${totalCalories}`, unit: "kcal", icon: "🔥" },
          { label: "Goal", value: "1,800", unit: "kcal", icon: "🎯" },
          { label: "Water Intake", value: "4", unit: "cups", icon: "💧" },
          { label: "Protein", value: "85", unit: "g", icon: "🥩" },
        ].map((m) => (
          <div key={m.label} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <div className="flex items-center gap-3">
              <span className="text-lg">{m.icon}</span>
              <div>
                <p className="text-xl font-bold text-[#1a2a3a]">{m.value}<span className="text-xs font-normal text-[#6b7f94] ml-1">{m.unit}</span></p>
                <p className="text-[10px] text-[#6b7f94] uppercase tracking-wider">{m.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Today's Meals" subtitle={`${totalCalories} kcal consumed`}>
            <div className="space-y-3">
              {meals.map((m) => (
                <div key={m.meal} className="flex items-start gap-4 rounded-xl border border-[#eef2f6] p-4">
                  <span className="text-xl">{m.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-[#1a2a3a]">{m.meal}</p>
                      <span className="text-xs font-bold text-[#1a2a3a]">{m.calories} kcal</span>
                    </div>
                    <p className="text-xs text-[#6b7f94]">{m.time}</p>
                    <p className="text-xs text-[#4a5b6e] mt-1">{m.items}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Nutrition Insights" subtitle="Daily targets">
            <div className="space-y-3">
              {[
                { label: "Calories", current: totalCalories, target: 1800, color: "bg-[#0b3b5c]" },
                { label: "Protein", current: 85, target: 120, color: "bg-[#2a7aaa]" },
                { label: "Carbs", current: 180, target: 225, color: "bg-emerald-500" },
                { label: "Fat", current: 45, target: 65, color: "bg-amber-400" },
                { label: "Water", current: 4, target: 8, color: "bg-blue-500" },
              ].map((n) => (
                <div key={n.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#6b7f94]">{n.label}</span>
                    <span className="font-medium text-[#1a2a3a]">{n.current}/{n.target}{n.label === "Calories" ? " kcal" : n.label === "Water" ? " cups" : "g"}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#eef2f6] overflow-hidden">
                    <div className={`h-full rounded-full ${n.color}`} style={{ width: `${Math.min((n.current / n.target) * 100, 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Hydration" subtitle="Track your water intake">
            <div className="flex items-center gap-2 mb-3">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((cup) => (
                <div key={cup} className={`flex-1 h-16 rounded-lg flex items-center justify-center text-xs font-bold ${
                  cup <= 4 ? "bg-blue-100 text-blue-700" : "bg-[#eef2f6] text-[#d0dbe8]"
                }`}>
                  {cup <= 4 ? "💧" : ""}
                </div>
              ))}
            </div>
            <p className="text-xs text-center text-[#6b7f94]">4 of 8 cups — Keep going!</p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
