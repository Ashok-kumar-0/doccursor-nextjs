"use client";

interface DiagnosticsCardProps {
  name: string;
  icon: string;
  count: number;
  color: string;
  active?: boolean;
  onClick?: () => void;
}

export default function DiagnosticsCard({ name, icon, count, color, active, onClick }: DiagnosticsCardProps) {
  return (
    <button
      onClick={onClick}
      className={`group flex flex-col items-start rounded-xl border p-4 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 text-left w-full ${
        active
          ? "border-[#0b3b5c] bg-[#f0f7fc] shadow-sm"
          : "border-[#eef2f6] bg-white hover:border-[#d0dbe8]"
      }`}
    >
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${color} text-lg group-hover:scale-105 transition-transform`}>
        {icon}
      </div>
      <p className={`mt-3 text-sm font-semibold ${active ? "text-[#0b3b5c]" : "text-[#1a2a3a]"}`}>{name}</p>
      <p className="text-xs text-[#6b7f94]">{count} records</p>
    </button>
  );
}
