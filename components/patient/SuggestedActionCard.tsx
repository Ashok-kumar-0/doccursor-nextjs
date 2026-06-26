"use client";

interface SuggestedActionCardProps {
  icon: string;
  label: string;
  description: string;
  onClick?: () => void;
}

export default function SuggestedActionCard({ icon, label, description, onClick }: SuggestedActionCardProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 rounded-xl border border-[#eef2f6] bg-white p-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-left w-full group"
    >
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#f0f4f9] text-base group-hover:bg-[#e8f0fe] transition-colors">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors">{label}</p>
        <p className="text-[10px] text-[#6b7f94]">{description}</p>
      </div>
      <span className="text-xs text-[#6b7f94] group-hover:text-[#0b3b5c] transition-colors">→</span>
    </button>
  );
}
