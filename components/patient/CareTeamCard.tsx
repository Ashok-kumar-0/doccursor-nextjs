"use client";

interface CareTeamCardProps {
  name: string;
  role: string;
  specialty: string;
  availability?: string;
}

export default function CareTeamCard({ name, role, specialty, availability }: CareTeamCardProps) {
  const initials = name.split(" ").map((s) => s[0]).join("");
  return (
    <div className="rounded-xl border border-border bg-card p-4 hover:shadow-md transition-all duration-200">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-surface-subtle text-sm font-semibold text-primary">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-text-primary">{name}</p>
          <p className="text-xs text-primary font-medium">{role}</p>
          <p className="text-xs text-text-muted mt-0.5">{specialty}</p>
        </div>
        {availability && (
          <div className="flex-shrink-0 text-right">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            <p className="text-[10px] text-text-muted mt-0.5">{availability}</p>
          </div>
        )}
      </div>
    </div>
  );
}
