"use client";

interface AdherenceCardProps {
  label: string;
  percentage: number;
  taken: number;
  total: number;
  color: string;
}

export default function AdherenceCard({ label, percentage, taken, total, color }: AdherenceCardProps) {
  const circumference = 2 * Math.PI * 28;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-4">
        <div className="relative flex h-16 w-16 flex-shrink-0 items-center justify-center">
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="28" fill="none" stroke="var(--color-border)" strokeWidth="4" />
            <circle
              cx="32" cy="32" r="28"
              fill="none" stroke={color} strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-700"
            />
          </svg>
          <span className="text-sm font-bold" style={{ color }}>{percentage}%</span>
        </div>
        <div>
          <p className="text-xs font-semibold text-text-primary">{label}</p>
          <p className="text-xs text-text-muted mt-0.5">{taken} of {total} doses taken</p>
          <div className="mt-2 h-1.5 w-20 rounded-full bg-border overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${percentage}%`, backgroundColor: color }} />
          </div>
        </div>
      </div>
    </div>
  );
}
