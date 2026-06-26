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
          ? "border-[#0b3b5c] bg-[#f0f7fc] shadow-sm"
          : "border-[#eef2f6] bg-white hover:border-[#d0dbe8] hover:shadow-sm"
      }`}
    >
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#f0f4f9] text-base">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${active ? "text-[#0b3b5c]" : "text-[#1a2a3a]"}`}>{label}</p>
        <p className="text-xs text-[#6b7f94]">{count} records</p>
      </div>
      {active && <span className="flex h-2 w-2 rounded-full bg-[#0b3b5c]" />}
    </button>
  );
}
