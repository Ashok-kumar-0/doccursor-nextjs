"use client";

interface SpecialtyBadgeProps {
  label: string;
  color?: string;
}

export default function SpecialtyBadge({ label, color }: SpecialtyBadgeProps) {
  const colors: Record<string, string> = {
    Cardiology: "bg-rose-50 text-rose-700 border-rose-200",
    Diabetes: "bg-blue-50 text-blue-700 border-blue-200",
    "Preventive Medicine": "bg-emerald-50 text-emerald-700 border-emerald-200",
    "Internal Medicine": "bg-purple-50 text-purple-700 border-purple-200",
    "Physical Therapy": "bg-amber-50 text-amber-700 border-amber-200",
    Nutrition: "bg-teal-50 text-teal-700 border-teal-200",
    default: "bg-slate-50 text-slate-700 border-slate-200",
  };

  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-medium ${colors[label] || colors.default}`}>
      {label}
    </span>
  );
}
