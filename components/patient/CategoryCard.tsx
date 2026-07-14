"use client";

interface CategoryCardProps {
  label: string;
  icon: string;
  count: number;
  active?: boolean;
  onClick?: () => void;
}

export default function CategoryCard({ label, icon, count, active, onClick }: CategoryCardProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 rounded-xl border p-3 sm:p-4 text-left transition-all duration-200 ${
        active
          ? "border-primary bg-surface-active shadow-sm"
          : "border-border bg-card hover:border-border-strong hover:shadow-sm"
      }`}
    >
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-base">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${active ? "text-primary" : "text-text-primary"}`}>{label}</p>
        <p className="text-xs text-text-muted">{count} records</p>
      </div>
      {active && <span className="flex h-2 w-2 rounded-full bg-primary" />}
    </button>
  );
}
