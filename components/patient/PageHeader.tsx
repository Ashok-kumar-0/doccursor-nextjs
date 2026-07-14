"use client";

import type { ReactNode } from "react";
import { GradientMesh } from "@/components/visuals/GradientMesh";

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  /**
   * Optional visual anchor icon — purely decorative, additive prop.
   * Existing usages remain unaffected when omitted.
   */
  icon?: ReactNode;
  /** Accent tint for the icon container. Defaults to primary. */
  accent?: "primary" | "success" | "warning" | "danger";
}

const accentStyles: Record<string, string> = {
  primary: "from-primary/15 to-accent/10 text-primary ring-primary/10",
  success: "from-emerald-500/15 to-emerald-300/10 text-emerald-600 ring-emerald-500/10",
  warning: "from-amber-400/15 to-amber-200/10 text-amber-600 ring-amber-400/10",
  danger: "from-rose-500/15 to-rose-300/10 text-rose-600 ring-rose-500/10",
};

export default function PageHeader({ title, description, action, icon, accent = "primary" }: PageHeaderProps) {
  return (
    <header className="relative mb-8 overflow-hidden rounded-2xl">
      {/* Ambient visual anchor — extremely subtle, decorative only */}
      <GradientMesh variant="soft" opacity={0.4} />
      <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          {icon ? (
            <span
              className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ring-1 shadow-level-1 [&_svg]:h-5 [&_svg]:w-5 ${accentStyles[accent]}`}
              aria-hidden="true"
            >
              {icon}
            </span>
          ) : null}
          <div>
            <h1 className="ds-heading text-text-primary">{title}</h1>
            {description && <p className="mt-1 text-sm text-text-muted leading-relaxed">{description}</p>}
          </div>
        </div>
        {action && <div className="sm:mt-0">{action}</div>}
      </div>
    </header>
  );
}
