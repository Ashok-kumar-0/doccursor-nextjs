"use client";

import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";

const sleepData = [
  { day: "Mon", hours: 7.2, quality: "Good" },
  { day: "Tue", hours: 6.8, quality: "Fair" },
  { day: "Wed", hours: 7.5, quality: "Good" },
  { day: "Thu", hours: 6.5, quality: "Fair" },
  { day: "Fri", hours: 8.0, quality: "Great" },
  { day: "Sat", hours: 7.8, quality: "Great" },
  { day: "Sun", hours: 7.0, quality: "Good" },
];

export default function SleepHealth() {
  const avg = (sleepData.reduce((sum, d) => sum + d.hours, 0) / sleepData.length).toFixed(1);
  const consistency = (Math.random() * 20 + 70).toFixed(0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Sleep Health" description="Monitor your sleep patterns and improve rest quality" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Average Sleep", value: avg, unit: "hours", icon: "😴" },
          { label: "Sleep Quality", value: "Good", icon: "⭐" },
          { label: "Consistency", value: `${consistency}%`, icon: "📊" },
          { label: "Bedtime Goal", value: "10:30 PM", icon: "🎯" },
        ].map((m: any) => (
          <div key={m.label} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <div className="flex items-center gap-3">
              <span className="text-lg">{m.icon}</span>
              <div>
                <p className="text-xl font-bold text-[#1a2a3a]">{m.value}{m.unit ? <span className="text-xs font-normal text-[#6b7f94] ml-1">{m.unit}</span> : ""}</p>
                <p className="text-[10px] text-[#6b7f94] uppercase tracking-wider">{m.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Sleep History" subtitle="Last 7 days">
            <div className="space-y-2">
              {sleepData.map((d) => (
                <div key={d.day} className="flex items-center gap-4 rounded-xl border border-[#eef2f6] p-4">
                  <div className="w-10 text-sm font-semibold text-[#6b7f94]">{d.day}</div>
                  <div className="flex-1">
                    <div className="h-4 rounded-full bg-[#eef2f6] overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-[#0b3b5c] to-[#2a7aaa]" style={{ width: `${(d.hours / 9) * 100}%` }} />
                    </div>
                  </div>
                  <div className="w-16 text-right">
                    <span className="text-sm font-bold text-[#1a2a3a]">{d.hours}h</span>
                  </div>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    d.quality === "Great" ? "bg-emerald-100 text-emerald-700" :
                    d.quality === "Good" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"
                  }`}>{d.quality}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Sleep Recommendations" subtitle="Tips for better rest">
            <div className="space-y-3">
              {[
                { title: "Consistent Bedtime", desc: "Go to bed at 10:30 PM every night", icon: "⏰" },
                { title: "Limit Screen Time", desc: "Avoid screens 1 hour before bed", icon: "📱" },
                { title: "Cool Room Temperature", desc: "Keep bedroom at 65-68°F", icon: "🌡️" },
                { title: "Evening Wind-Down", desc: "Try reading or meditation before sleep", icon: "📖" },
              ].map((r) => (
                <div key={r.title} className="flex items-start gap-3 rounded-lg border border-[#eef2f6] p-3">
                  <span className="text-lg">{r.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#1a2a3a]">{r.title}</p>
                    <p className="text-[10px] text-[#6b7f94]">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Sleep Score Breakdown" subtitle="Factors affecting sleep">
            <div className="space-y-3">
              {[
                { label: "Duration", score: 78, color: "bg-[#0b3b5c]" },
                { label: "Quality", score: 72, color: "bg-[#2a7aaa]" },
                { label: "Consistency", score: parseInt(consistency), color: "bg-emerald-500" },
                { label: "Timing", score: 65, color: "bg-amber-400" },
              ].map((f) => (
                <div key={f.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#6b7f94]">{f.label}</span>
                    <span className="font-medium text-[#1a2a3a]">{f.score}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#eef2f6] overflow-hidden">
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
