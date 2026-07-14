"use client";

interface TreatmentCardProps {
  name: string;
  progress: number; // 0-100
  nextMilestone: string;
  doctor: string;
}

export default function TreatmentCard({ name, progress, nextMilestone, doctor }: TreatmentCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm font-semibold text-text-primary">{name}</p>
          <p className="text-xs text-text-muted mt-0.5">Dr. {doctor}</p>
        </div>
        <span className="flex-shrink-0 rounded-lg bg-surface-subtle px-2.5 py-1 text-xs font-semibold text-primary">
          {progress}%
        </span>
      </div>
      {/* Progress bar */}
      <div className="h-2 rounded-full bg-border overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-text-muted">
        Next milestone: <span className="font-medium text-text-primary">{nextMilestone}</span>
      </p>
    </div>
  );
}
