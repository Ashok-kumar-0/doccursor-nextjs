"use client";

interface MedicationCardProps {
  name: string;
  dosage: string;
  time: string;
  taken: boolean;
}

export default function MedicationCard({ name, dosage, time, taken }: MedicationCardProps) {
  return (
    <div className={`flex items-center gap-4 rounded-xl border p-4 transition-all duration-200 ${
      taken
        ? "border-[#d1fae5] bg-emerald-50/50"
        : "border-[#eef2f6] bg-white hover:shadow-md"
    }`}>
      <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${
        taken ? "bg-emerald-100" : "bg-[#f0f4f9]"
      }`}>
        <span className={`text-lg ${taken ? "fa-solid fa-check" : "fa-solid fa-capsules"}`}></span>
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${taken ? "text-emerald-700 line-through" : "text-[#1a2a3a]"}`}>
          {name}
        </p>
        <p className="text-xs text-[#6b7f94] mt-0.5">{dosage} · {time}</p>
      </div>
      {!taken && (
        <button className="flex-shrink-0 rounded-lg bg-[#0b3b5c] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0e4a6e] transition-colors">
          Mark taken
        </button>
      )}
    </div>
  );
}
