"use client";

interface ActionCardProps {
  icon: string;
  label: string;
  description: string;
  onClick?: () => void;
  href?: string;
}

export default function ActionCard({ icon, label, description }: ActionCardProps) {
  return (
    <button
      className="group flex flex-col items-start rounded-xl border border-[#eef2f6] bg-white p-4 text-left transition-all duration-200 hover:border-[#d0dbe8] hover:shadow-md hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#0b3b5c]/20 w-full"
      tabIndex={0}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f0f4f9] text-xl group-hover:bg-[#e8f0fe] group-hover:scale-105 transition-all duration-200">
        <i className={icon}></i>
      </span>
      <span className="mt-3 text-sm font-semibold text-[#1a2a3a]">{label}</span>
      <span className="mt-0.5 text-xs text-[#6b7f94]">{description}</span>
    </button>
  );
}
