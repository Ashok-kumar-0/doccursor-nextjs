"use client";

interface GoalProgressCardProps {
  label: string;
  current: string;
  target: string;
  progress: number;
  unit: string;
  icon: string;
  deadline?: string;
}

export default function GoalProgressCard({ label, current, target, progress, unit, icon, deadline }: GoalProgressCardProps) {
  const circumference = 2 * Math.PI * 28;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="rounded-2xl border border-[#eef2f6] bg-white p-5 hover:shadow-lg transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <p className="text-sm font-semibold text-[#1a2a3a]">{label}</p>
        </div>
        {deadline && <span className="text-[10px] text-[#6b7f94]">Due {deadline}</span>}
      </div>
      <div className="flex items-center gap-4">
        <div className="relative flex h-16 w-16 flex-shrink-0 items-center justify-center">
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="28" fill="none" stroke="#eef2f6" strokeWidth="4" />
            <circle cx="32" cy="32" r="28" fill="none" stroke="#0b3b5c" strokeWidth="4" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-700" />
          </svg>
          <span className="text-sm font-bold text-[#0b3b5c]">{progress}%</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-[#1a2a3a]">{current}</span>
            <span className="text-xs text-[#6b7f94]">{unit}</span>
          </div>
          <p className="text-xs text-[#6b7f94]">Target: {target} {unit}</p>
          <div className="mt-2 h-1.5 rounded-full bg-[#eef2f6] overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-[#0b3b5c] to-[#2a7aaa] transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
