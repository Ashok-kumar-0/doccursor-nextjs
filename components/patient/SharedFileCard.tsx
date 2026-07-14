"use client";

interface SharedFileCardProps {
  name: string;
  type: string;
  date: string;
  size: string;
}

export default function SharedFileCard({ name, type, date, size }: SharedFileCardProps) {
  const typeIcons: Record<string, string> = {
    PDF: "📄",
    Image: "🖼️",
    Report: "📊",
    Prescription: "💊",
    Record: "📋",
  };

  return (
    <div className="flex items-center gap-3 rounded-xl border border-border p-3 hover:shadow-md transition-all cursor-pointer group">
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-base group-hover:bg-surface-hover transition-colors">
        {typeIcons[type] || "📎"}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-text-primary truncate group-hover:text-primary transition-colors">{name}</p>
        <p className="text-[10px] text-text-muted">{type} · {size} · {date}</p>
      </div>
      <button className="flex-shrink-0 rounded-lg bg-surface-subtle px-2.5 py-1.5 text-[10px] font-medium text-primary hover:bg-surface-hover transition-colors">
        ↓
      </button>
    </div>
  );
}
