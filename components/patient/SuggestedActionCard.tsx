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
      className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-left w-full group"
    >
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-base group-hover:bg-surface-hover transition-colors">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-text-primary group-hover:text-primary transition-colors">{label}</p>
        <p className="text-[10px] text-text-muted">{description}</p>
      </div>
      <span className="text-xs text-text-muted group-hover:text-primary transition-colors">→</span>
    </button>
  );
}
