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
    <div className="flex items-center gap-3 rounded-xl border border-[#eef2f6] p-3 hover:shadow-md transition-all cursor-pointer group">
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#f0f4f9] text-base group-hover:bg-[#e8f0fe] transition-colors">
        {typeIcons[type] || "📎"}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-[#1a2a3a] truncate group-hover:text-[#0b3b5c] transition-colors">{name}</p>
        <p className="text-[10px] text-[#6b7f94]">{type} · {size} · {date}</p>
      </div>
      <button className="flex-shrink-0 rounded-lg bg-[#f0f4f9] px-2.5 py-1.5 text-[10px] font-medium text-[#0b3b5c] hover:bg-[#e8f0fe] transition-colors">
        ↓
      </button>
    </div>
  );
}
