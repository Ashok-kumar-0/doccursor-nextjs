"use client";

import Link from "next/link";

interface PrescriptionCardProps {
  id: string;
  doctor: string;
  issueDate: string;
  duration: string;
  medicationCount: number;
  status: "active" | "completed" | "expired";
  purpose?: string;
}

const statusStyles: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  completed: "bg-blue-100 text-blue-700 border-blue-200",
  expired: "bg-slate-100 text-slate-600 border-slate-200",
};

export default function PrescriptionCard({
  id,
  doctor,
  issueDate,
  duration,
  medicationCount,
  status,
  purpose,
}: PrescriptionCardProps) {
  return (
    <Link
      href={`/patient/prescriptions/${id}`}
      className="group block rounded-2xl border border-[#eef2f6] bg-white p-5 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#f0f4f9] text-lg group-hover:bg-[#e8f0fe] transition-colors">
            💊
          </span>
          <div>
            <p className="text-sm font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors">
              Prescription
            </p>
            {purpose && <p className="text-xs text-[#6b7f94]">{purpose}</p>}
          </div>
        </div>
        <span className={`flex-shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${statusStyles[status]}`}>
          {status}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">Doctor</p>
          <p className="text-xs font-medium text-[#1a2a3a] truncate">{doctor}</p>
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">Issued</p>
          <p className="text-xs font-medium text-[#1a2a3a]">{issueDate}</p>
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">Duration</p>
          <p className="text-xs font-medium text-[#1a2a3a]">{duration}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-[#f0f4f9]">
        <span className="text-xs font-semibold text-[#0b3b5c]">{medicationCount} medication{medicationCount !== 1 ? "s" : ""}</span>
        <span className="text-xs text-[#6b7f94] group-hover:text-[#0b3b5c] transition-colors">View details →</span>
      </div>
    </Link>
  );
}
