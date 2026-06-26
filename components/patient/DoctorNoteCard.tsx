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
    <div className="rounded-xl border border-[#eef2f6] bg-white p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#f0f4f9] text-xs font-semibold text-[#0b3b5c]">
          {initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-[#1a2a3a]">{doctor}</p>
          <p className="text-[10px] text-[#6b7f94]">{role} · {date}</p>
        </div>
      </div>
      <p className="text-sm text-[#4a5b6e] leading-relaxed">{note}</p>
    </div>
  );
}
