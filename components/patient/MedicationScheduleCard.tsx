"use client";

interface MedicationScheduleCardProps {
  name: string;
  dosage: string;
  time: string;
  taken: boolean;
  icon?: string;
  purpose?: string;
}

export default function MedicationScheduleCard({ name, dosage, time, taken, icon = "💊", purpose }: MedicationScheduleCardProps) {
  return (
    <div className={`flex items-center gap-4 rounded-xl border p-4 transition-all ${
      taken ? "border-emerald-200 bg-emerald-50/40" : "border-border bg-card hover:shadow-md"
    }`}>
      <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${
        taken ? "bg-emerald-100" : "bg-surface-subtle"
      } text-lg`}>
        {taken ? "✓" : icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${taken ? "text-emerald-700 line-through" : "text-text-primary"}`}>{name}</p>
        <p className="text-xs text-text-muted">{dosage} · {time}</p>
        {purpose && <p className="text-[10px] text-text-muted mt-0.5">{purpose}</p>}
      </div>
      {!taken && (
        <button className="flex-shrink-0 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-medium text-on-primary hover:bg-primary-hover transition-colors shadow-sm">
          Mark Taken
        </button>
      )}
    </div>
  );
}
