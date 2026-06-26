"use client";

interface WellnessMetricCardProps {
  label: string;
  value: string;
  score: number;
  icon: string;
  color: string;
}

export default function WellnessMetricCard({ label, value, score, icon, color }: WellnessMetricCardProps) {
  const circumference = 2 * Math.PI * 32;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="rounded-2xl border border-[#eef2f6] bg-white p-5 hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xl">{icon}</span>
        <span className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">{label}</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative flex h-20 w-20 flex-shrink-0 items-center justify-center">
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 72 72">
            <circle cx="36" cy="36" r="32" fill="none" stroke="#eef2f6" strokeWidth="4" />
            <circle cx="36" cy="36" r="32" fill="none" stroke={color} strokeWidth="4" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-700" />
          </svg>
          <div className="text-center">
            <span className="text-xl font-bold" style={{ color }}>{score}</span>
            <span className="block text-[8px] font-medium uppercase tracking-wider text-[#6b7f94]">Score</span>
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-lg font-bold text-[#1a2a3a]">{value}</p>
          <div className="mt-2 h-1.5 rounded-full bg-[#eef2f6] overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${score}%`, backgroundColor: color }} />
          </div>
        </div>
      </div>
    </div>
  );
}
