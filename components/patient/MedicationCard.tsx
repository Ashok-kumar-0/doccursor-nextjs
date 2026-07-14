"use client";

interface MedicationCardProps {
  name: string;
  dosage: string;
  time: string;
  taken: boolean;
}

export default function MedicationCard({ name, dosage, time, taken }: MedicationCardProps) {
  return (
    <div className={`flex items-center gap-4 rounded-xl border p-4 transition-all duration-200 ${
      taken
        ? "border-success-soft bg-emerald-50/50"
        : "border-border bg-card hover:shadow-md"
    }`}>
      <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${
        taken ? "bg-emerald-100" : "bg-surface-subtle"
      }`}>
        <span className="text-lg">{taken ? "✓" : "💊"}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${taken ? "text-emerald-700 line-through" : "text-text-primary"}`}>
          {name}
        </p>
        <p className="text-xs text-text-muted mt-0.5">{dosage} · {time}</p>
      </div>
      {!taken && (
        <button className="flex-shrink-0 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-on-primary hover:bg-primary-hover transition-colors">
          Mark taken
        </button>
      )}
    </div>
  );
}
