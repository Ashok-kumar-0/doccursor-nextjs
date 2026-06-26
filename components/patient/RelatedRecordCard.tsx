"use client";

import Link from "next/link";

interface RelatedRecordCardProps {
  title: string;
  type: string;
  date: string;
  href: string;
  icon?: string;
}

export default function RelatedRecordCard({ title, type, date, href, icon = "📄" }: RelatedRecordCardProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-xl border border-[#eef2f6] bg-white p-3 hover:shadow-md transition-all duration-200 group"
    >
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#f0f4f9] text-base group-hover:bg-[#e8f0fe] transition-colors">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors line-clamp-1">{title}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-[10px] font-medium text-[#6b7f94] uppercase tracking-wider">{type}</span>
          <span className="text-[#d0dbe8]">·</span>
          <span className="text-[10px] text-[#6b7f94]">{date}</span>
        </div>
      </div>
      <span className="text-sm text-[#6b7f94] group-hover:text-[#0b3b5c] transition-colors">→</span>
    </Link>
  );
}
