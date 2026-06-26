"use client";

interface HealthEventCardProps {
  icon: string;
  title: string;
  description: string;
  date: string;
  doctor?: string;
}

export default function HealthEventCard({ icon, title, description, date, doctor }: HealthEventCardProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#eef2f6] bg-white p-4 hover:shadow-md transition-all duration-200">
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#f0f4f9] text-base">
        <i className={`text-[20px] ${icon}`}></i>
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-[#1a2a3a]">{title}</p>
          <span className="text-[10px] text-[#6b7f94] flex-shrink-0">{date}</span>
        </div>
        <p className="text-xs text-[#6b7f94] mt-0.5">{description}</p>
        {doctor && <p className="text-[10px] text-[#0b3b5c] mt-1 font-medium">{doctor}</p>}
      </div>
    </div>
  );
}
