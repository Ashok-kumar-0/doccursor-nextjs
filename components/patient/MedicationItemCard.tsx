"use client";

interface MedicationItemCardProps {
  name: string;
  dosage: string;
  schedule: string;
  instructions: string;
  icon?: string;
}

export default function MedicationItemCard({
  name,
  dosage,
  schedule,
  instructions,
  icon = "💊",
}: MedicationItemCardProps) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 hover:shadow-md transition-shadow">
      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-surface-subtle text-lg">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-text-primary">{name}</p>
        <p className="text-xs text-text-muted mt-0.5">{dosage} · {schedule}</p>
        <p className="text-xs text-text-secondary mt-2 leading-relaxed bg-card-muted rounded-lg p-2 border border-border">
          {instructions}
        </p>
      </div>
    </div>
  );
}
