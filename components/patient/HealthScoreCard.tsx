"use client";

import { GradientMesh } from "@/components/visuals/GradientMesh";
import { FloatingBlobs } from "@/components/visuals/FloatingBlobs";
import { GlassReflection } from "@/components/visuals/GlassReflection";

interface HealthScoreCardProps {
  score: number;
  trend: "improving" | "stable" | "declining";
  message: string;
  patientName: string;
}

export default function HealthScoreCard({ score, trend, message, patientName }: HealthScoreCardProps) {
  const circumference = 2 * Math.PI * 56;
  const offset = circumference - (score / 100) * circumference;

  const trendColors = {
    improving: "text-emerald-500",
    stable: "text-blue-500",
    declining: "text-amber-500",
  };

  const trendBg = {
    improving: "bg-emerald-50 text-emerald-700 border-emerald-200",
    stable: "bg-blue-50 text-blue-700 border-blue-200",
    declining: "bg-amber-50 text-amber-700 border-amber-200",
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl visual-surface-depth">
      <GradientMesh variant="hero" opacity={0.9} />
      <FloatingBlobs count={3} variant="default" />
      <GlassReflection />

      <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
        <div className="relative flex-shrink-0">
          <div className="absolute inset-0 rounded-full blur-[18px] bg-white/10" aria-hidden="true" />
          <svg width="128" height="128" viewBox="0 0 128 128" className="transform -rotate-90">
            <circle cx="64" cy="64" r="56" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="8" />
            <circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
            />
          </svg>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-60">
            <svg width="96" height="96" viewBox="0 0 96 96" className="-rotate-90">
              <circle cx="48" cy="48" r="38" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="3" />
              <circle
                cx="48"
                cy="48"
                r="38"
                fill="none"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="3"
                strokeDasharray={2 * Math.PI * 38}
                strokeDashoffset={2 * Math.PI * 38 * (1 - Math.min(score * 0.85, 92) / 100)}
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold tracking-tight drop-shadow-sm">{score}</span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-on-primary/70">Score</span>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-on-primary/60 text-sm">Good morning,</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{patientName}</h2>
          <p className="mt-2 text-on-primary/80 text-sm leading-relaxed max-w-md">{message}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${trendBg[trend]}`}>
              <span className={trendColors[trend]}>{trend === "improving" ? "↑" : trend === "declining" ? "↓" : "→"}</span>
              {trend === "improving" ? "Improving" : trend === "stable" ? "Stable" : "Needs attention"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-card/10 px-3 py-1 text-xs font-medium text-on-primary/80">Last updated today</span>
          </div>
        </div>
      </div>
    </div>
  );
}
