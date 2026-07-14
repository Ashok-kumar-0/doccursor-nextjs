"use client";

interface HealthEventCardProps {
  icon: string;
  title: string;
  description: string;
  date: string;
  doctor?: string;
}

export default function HealthEventCard({ icon, title, description, date, doctor }: HealthEventCardProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 hover:shadow-md transition-all duration-200">
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-base">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-text-primary">{title}</p>
          <span className="text-[10px] text-text-muted flex-shrink-0">{date}</span>
        </div>
        <p className="text-xs text-text-muted mt-0.5">{description}</p>
        {doctor && <p className="text-[10px] text-primary mt-1 font-medium">{doctor}</p>}
      </div>
    </div>
  );
}
