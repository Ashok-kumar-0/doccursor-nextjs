"use client";

interface TreatmentCardProps {
  name: string;
  progress: number; // 0-100
  nextMilestone: string;
  doctor: string;
}

export default function TreatmentCard({ name, progress, nextMilestone, doctor }: TreatmentCardProps) {
  return (
    <div className="rounded-xl border border-[#eef2f6] bg-white p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm font-semibold text-[#1a2a3a]">{name}</p>
          <p className="text-xs text-[#6b7f94] mt-0.5">Dr. {doctor}</p>
        </div>
        <span className="flex-shrink-0 rounded-lg bg-[#f0f4f9] px-2.5 py-1 text-xs font-semibold text-[#0b3b5c]">
          {progress}%
        </span>
      </div>
      {/* Progress bar */}
      <div className="h-2 rounded-full bg-[#eef2f6] overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0b3b5c] to-[#2a7aaa] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-[#6b7f94]">
        Next milestone: <span className="font-medium text-[#1a2a3a]">{nextMilestone}</span>
      </p>
    </div>
  );
}
