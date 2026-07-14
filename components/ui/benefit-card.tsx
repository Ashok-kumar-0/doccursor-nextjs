"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Badge } from "./badge";
import { GradientMesh } from "@/components/visuals/GradientMesh";

export interface BenefitCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  badge?: string;
  badgeVariant?: "default" | "premium" | "new" | "success";
  action?: React.ReactNode;
  empty?: boolean;
}

export function BenefitCard({ icon, title, description, badge, badgeVariant = "default", action, empty, className, ...props }: BenefitCardProps) {
  if (empty) {
    return (
      <div className={cn("ds-card flex flex-col items-center justify-center p-6 text-center", className)} {...props}>
        <div className="mb-3 h-12 w-12 rounded-2xl bg-surface-subtle" />
        <div className="h-4 w-24 rounded bg-border" />
        <div className="mt-2 h-3 w-32 rounded bg-border" />
      </div>
    );
  }

  return (
    <div className={cn("ds-card-interactive group relative flex flex-col overflow-hidden p-5 visual-surface-depth", className)} {...props}>
      <GradientMesh variant="soft" opacity={0.6} />
      <div className="relative flex items-start justify-between gap-3">
        {icon ? (
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-subtle text-primary ring-1 ring-border transition-colors group-hover:bg-surface-hover group-hover:scale-[1.02] motion-gpu shadow-level-1">
            <span className="[&_svg]:h-5 [&_svg]:w-5">{icon}</span>
          </div>
        ) : null}
        {badge ? <Badge variant={badgeVariant as any} size="sm">{badge}</Badge> : null}
      </div>
      <h4 className="relative mt-4 text-[0.9375rem] font-semibold leading-tight tracking-tight text-text-primary">{title}</h4>
      {description ? <p className="relative mt-1.5 text-[0.8125rem] leading-relaxed text-text-muted line-clamp-3">{description}</p> : null}
      {action ? <div className="relative mt-4">{action}</div> : null}
    </div>
  );
}
