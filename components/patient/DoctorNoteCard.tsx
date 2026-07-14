"use client";

interface DoctorNoteCardProps {
  doctor: string;
  role: string;
  date: string;
  note: string;
}

export default function DoctorNoteCard({ doctor, role, date, note }: DoctorNoteCardProps) {
  const initials = doctor.split(" ").map((s) => s[0]).join("");
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-surface-subtle text-xs font-semibold text-primary">
          {initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-text-primary">{doctor}</p>
          <p className="text-[10px] text-text-muted">{role} · {date}</p>
        </div>
      </div>
      <p className="text-sm text-text-secondary leading-relaxed">{note}</p>
    </div>
  );
}
