"use client";

interface MedicationItemCardProps {
  name: string;
  dosage: string;
  schedule: string;
  instructions: string;
  icon?: string;
}

export default function MedicationItemCard({
  name,
  dosage,
  schedule,
  instructions,
  icon = "💊",
}: MedicationItemCardProps) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-[#eef2f6] bg-white p-4 hover:shadow-md transition-shadow">
      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#f0f4f9] text-lg">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-[#1a2a3a]">{name}</p>
        <p className="text-xs text-[#6b7f94] mt-0.5">{dosage} · {schedule}</p>
        <p className="text-xs text-[#4a5b6e] mt-2 leading-relaxed bg-[#fafcff] rounded-lg p-2 border border-[#eef2f6]">
          {instructions}
        </p>
      </div>
    </div>
  );
}
