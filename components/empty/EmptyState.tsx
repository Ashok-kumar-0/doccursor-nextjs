"use client";

import type { ReactNode } from "react";

interface EmptyAction {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary";
}

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  actions?: EmptyAction[];
  image?: ReactNode;
  className?: string;
  educational?: string;
  size?: "sm" | "md" | "lg";
}

const sizeStyles = {
  sm: { icon: "text-3xl mb-3", container: "py-8 px-4", title: "text-sm", desc: "text-xs" },
  md: { icon: "text-4xl mb-4", container: "py-12 px-6", title: "text-base", desc: "text-sm" },
  lg: { icon: "text-5xl mb-5", container: "py-16 px-8", title: "text-lg", desc: "text-sm" },
};

export default function EmptyState({
  icon,
  title,
  description,
  actions,
  image,
  className = "",
  educational,
  size = "md",
}: EmptyStateProps) {
  const s = sizeStyles[size];

  return (
    <div className={`flex flex-col items-center justify-center text-center ${s.container} ${className}`}>
      {image ? (
        <div className={`${s.icon}`}>{image}</div>
      ) : (
        <div className={`${s.icon} flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f0f4f9]`}>
          <span className={s.icon.replace("mb-3", "").replace("mb-4", "").replace("mb-5", "")}>{icon}</span>
        </div>
      )}
      <h3 className={`${s.title} font-semibold text-[#1a2a3a] max-w-sm`}>{title}</h3>
      <p className={`${s.desc} text-[#6b7f94] mt-1.5 max-w-sm leading-relaxed`}>{description}</p>
      {educational && (
        <p className="text-xs text-[#6b7f94] mt-3 max-w-xs leading-relaxed bg-[#fafcff] rounded-xl border border-[#eef2f6] p-3">
          💡 {educational}
        </p>
      )}
      {actions && actions.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
          {actions.map((action, idx) =>
            action.href ? (
              <a
                key={idx}
                href={action.href}
                className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
                  action.variant === "secondary"
                    ? "border border-[#d0dbe8] text-[#4a5b6e] hover:bg-[#f0f4f9]"
                    : "bg-[#0b3b5c] text-white hover:bg-[#0e4a6e] shadow-sm"
                }`}
              >
                {action.label}
              </a>
            ) : (
              <button
                key={idx}
                onClick={action.onClick}
                className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
                  action.variant === "secondary"
                    ? "border border-[#d0dbe8] text-[#4a5b6e] hover:bg-[#f0f4f9]"
                    : "bg-[#0b3b5c] text-white hover:bg-[#0e4a6e] shadow-sm"
                }`}
              >
                {action.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}
