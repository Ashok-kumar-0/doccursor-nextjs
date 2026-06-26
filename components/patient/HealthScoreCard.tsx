"use client";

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
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b3b5c] to-[#1a5a7a] p-6 sm:p-8 text-white shadow-xl">
      {/* Background pattern */}
      <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/5" />
      <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5" />

      <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
        {/* Circular score */}
        <div className="relative flex-shrink-0">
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
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold tracking-tight">{score}</span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-white/70">Score</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-white/60 text-sm">Good morning,</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-light tracking-tight">{patientName}</h2>
          <p className="mt-2 text-white/80 text-sm leading-relaxed max-w-md">{message}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${trendBg[trend]}`}>
              <span className={trendColors[trend]}>
                {trend === "improving" ? "↑" : trend === "declining" ? "↓" : "→"}
              </span>
              {trend === "improving" ? "Improving" : trend === "stable" ? "Stable" : "Needs attention"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
              Last updated today
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
