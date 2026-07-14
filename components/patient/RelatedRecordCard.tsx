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
      className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 hover:shadow-md transition-all duration-200 group"
    >
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-base group-hover:bg-surface-hover transition-colors">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors line-clamp-1">{title}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-[10px] font-medium text-text-muted uppercase tracking-wider">{type}</span>
          <span className="text-border-strong">·</span>
          <span className="text-[10px] text-text-muted">{date}</span>
        </div>
      </div>
      <span className="text-sm text-text-muted group-hover:text-primary transition-colors">→</span>
    </Link>
  );
}
