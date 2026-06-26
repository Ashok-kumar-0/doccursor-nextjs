"use client";

import type { ReactNode } from "react";

interface SectionCardProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function SectionCard({ title, subtitle, action, children, className = "" }: SectionCardProps) {
  return (
    <section className={`rounded-2xl bg-white border border-[#eef2f6] shadow-sm ${className}`}>
      <div className="flex items-center justify-between px-6 pt-5 pb-3">
        <div>
          <h2 className="text-base font-semibold text-[#1a2a3a]">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-[#6b7f94]">{subtitle}</p>}
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
      <div className="px-6 pb-5">{children}</div>
    </section>
  );
}
