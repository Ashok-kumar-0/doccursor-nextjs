"use client";

import type { ReactNode } from "react";

interface SettingsCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export default function SettingsCard({ title, description, children, className = "" }: SettingsCardProps) {
  return (
    <div className={`rounded-2xl border border-[#eef2f6] bg-white shadow-sm ${className}`}>
      <div className="px-6 pt-5 pb-2">
        <h3 className="text-base font-semibold text-[#1a2a3a]">{title}</h3>
        {description && <p className="mt-0.5 text-xs text-[#6b7f94]">{description}</p>}
      </div>
      <div className="px-6 pb-5 divide-y divide-[#f0f4f9]">{children}</div>
    </div>
  );
}

export function SettingsRow({
  label,
  description,
  control,
}: {
  label: string;
  description?: string;
  control: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 first:pt-2 last:pb-1">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-[#1a2a3a]">{label}</p>
        {description && <p className="text-xs text-[#6b7f94] mt-0.5">{description}</p>}
      </div>
      <div className="flex-shrink-0">{control}</div>
    </div>
  );
}

export function SettingsLinkRow({
  label,
  description,
  href,
}: {
  label: string;
  description?: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="flex items-center justify-between gap-4 py-3 first:pt-2 last:pb-1 group cursor-pointer hover:bg-[#fafcff] -mx-6 px-6 transition-colors"
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-[#1a2a3a]">{label}</p>
        {description && <p className="text-xs text-[#6b7f94] mt-0.5">{description}</p>}
      </div>
      <span className="text-[#6b7f94] group-hover:text-[#0b3b5c] transition-colors text-lg">→</span>
    </a>
  );
}
