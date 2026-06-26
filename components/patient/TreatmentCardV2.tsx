"use client";

import Link from "next/link";

interface TreatmentCardProps {
  id: string;
  name: string;
  doctor: string;
  startDate: string;
  currentStage: string;
  progress: number;
  status: "active" | "completed" | "paused" | "scheduled";
  icon: string;
}

const statusStyles: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  completed: "bg-blue-100 text-blue-700 border-blue-200",
  paused: "bg-amber-100 text-amber-700 border-amber-200",
  scheduled: "bg-purple-100 text-purple-700 border-purple-200",
};

export default function TreatmentCard({
  id, name, doctor, startDate, currentStage, progress, status, icon,
}: TreatmentCardProps) {
  const circumference = 2 * Math.PI * 22;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <Link
      href={`/patient/treatments/${id}`}
      className="group block rounded-2xl border border-[#eef2f6] bg-white p-5 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#f0f4f9] text-xl group-hover:bg-[#e8f0fe] transition-colors">
            <span className={`text-xl flex-shrink-0 ${icon}`}></span>
          </span>
          <div>
            <p className="text-sm font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors">{name}</p>
            <p className="text-xs text-[#6b7f94]">{doctor}</p>
          </div>
        </div>
        <span className={`flex-shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${statusStyles[status]}`}>
          {status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">Started</p>
          <p className="text-xs font-medium text-[#1a2a3a]">{startDate}</p>
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">Stage</p>
          <p className="text-xs font-medium text-[#1a2a3a]">{currentStage}</p>
        </div>
      </div>

      {/* Progress ring + bar */}
      <div className="flex items-center gap-3 pt-3 border-t border-[#f0f4f9]">
        <div className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center">
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="22" fill="none" stroke="#eef2f6" strokeWidth="3" />
            <circle
              cx="24" cy="24" r="22"
              fill="none" stroke="#0b3b5c" strokeWidth="3"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-700"
            />
          </svg>
          <span className="text-[10px] font-bold text-[#0b3b5c]">{progress}%</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-[#1a2a3a] truncate">{currentStage}</p>
          <p className="text-[10px] text-[#6b7f94]">Current stage</p>
        </div>
        <span className="text-xs text-[#6b7f94] group-hover:text-[#0b3b5c] transition-colors">→</span>
      </div>
    </Link>
  );
}
