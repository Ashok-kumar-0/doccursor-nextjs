"use client";

import Link from "next/link";

interface DocumentCardProps {
  id: string;
  title: string;
  category: string;
  doctor: string;
  date: string;
  status: "ready" | "pending" | "reviewed";
  icon?: string;
}

const statusStyles: Record<string, string> = {
  ready: "bg-emerald-100 text-emerald-700 border-emerald-200",
  pending: "bg-amber-100 text-amber-700 border-amber-200",
  reviewed: "bg-blue-100 text-blue-700 border-blue-200",
};

export default function DocumentCard({ id, title, category, doctor, date, status, icon = "📄" }: DocumentCardProps) {
  return (
    <Link
      href={`/patient/records/${id}`}
      className="group block rounded-2xl border border-[#eef2f6] bg-white p-5 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-3 mb-3">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#f0f4f9] text-lg group-hover:bg-[#e8f0fe] transition-colors">
          {icon}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors line-clamp-1">
            {title}
          </p>
          <p className="text-xs text-[#6b7f94] mt-0.5">{category}</p>
        </div>
        <span className={`flex-shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusStyles[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-[#f0f4f9]">
        <p className="text-xs text-[#6b7f94] truncate">{doctor}</p>
        <p className="text-[10px] text-[#6b7f94] flex-shrink-0">{date}</p>
      </div>
    </Link>
  );
}
