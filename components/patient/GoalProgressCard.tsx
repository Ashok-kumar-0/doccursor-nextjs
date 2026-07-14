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
    <div className="rounded-2xl border border-border bg-card p-5 hover:shadow-lg transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <p className="text-sm font-semibold text-text-primary">{label}</p>
        </div>
        {deadline && <span className="text-[10px] text-text-muted">Due {deadline}</span>}
      </div>
      <div className="flex items-center gap-4">
        <div className="relative flex h-16 w-16 flex-shrink-0 items-center justify-center">
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="28" fill="none" stroke="var(--color-border)" strokeWidth="4" />
            <circle cx="32" cy="32" r="28" fill="none" stroke="var(--color-primary)" strokeWidth="4" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-700" />
          </svg>
          <span className="text-sm font-bold text-primary">{progress}%</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-text-primary">{current}</span>
            <span className="text-xs text-text-muted">{unit}</span>
          </div>
          <p className="text-xs text-text-muted">Target: {target} {unit}</p>
          <div className="mt-2 h-1.5 rounded-full bg-border overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
