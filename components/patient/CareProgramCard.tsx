"use client";

interface CareProgramCardProps {
  name: string;
  description: string;
  status: "active" | "completed" | "scheduled";
  progress: number;
  nextMilestone: string;
  doctor: string;
  icon: string;
}

const statusStyles: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  completed: "bg-blue-100 text-blue-700 border-blue-200",
  scheduled: "bg-amber-100 text-amber-700 border-amber-200",
};

export default function CareProgramCard({
  name,
  description,
  status,
  progress,
  nextMilestone,
  doctor,
  icon,
}: CareProgramCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-subtle text-lg">
            {icon}
          </span>
          <div>
            <p className="text-sm font-semibold text-text-primary">{name}</p>
            <p className="text-xs text-text-muted">{description}</p>
          </div>
        </div>
        <span
          className={`flex-shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
            statusStyles[status]
          }`}
        >
          {status}
        </span>
      </div>

      {/* Progress */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-text-muted">Progress</span>
          <span className="text-xs font-semibold text-primary">{progress}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-border overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-surface-subtle">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Next Milestone</p>
          <p className="text-xs font-medium text-text-primary truncate">{nextMilestone}</p>
        </div>
        <div className="flex-shrink-0 text-right ml-3">
          <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Doctor</p>
          <p className="text-xs font-medium text-text-primary truncate">{doctor}</p>
        </div>
      </div>
    </div>
  );
}
