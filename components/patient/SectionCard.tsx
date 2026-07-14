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
    <section className={`ds-card ${className}`}>
      <div className="flex items-center justify-between px-5 sm:px-6 pt-5 pb-3">
        <div>
          <h2 className="ds-section-title">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-text-muted leading-relaxed">{subtitle}</p>}
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
      <div className="px-5 sm:px-6 pb-5">{children}</div>
    </section>
  );
}
