"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Button } from "./button";

export interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  action?: React.ReactNode;
  size?: "sm" | "default" | "lg";
}

export function SectionHeader({
  title,
  subtitle,
  icon,
  actionLabel,
  onAction,
  action,
  size = "default",
  className,
  ...props
}: SectionHeaderProps) {
  const titleSizes = {
    sm: "text-[0.9375rem] font-semibold",
    default: "ds-section-title",
    lg: "text-[1.0625rem] font-semibold tracking-tight",
  };

  return (
    <div className={cn("flex items-start justify-between gap-3", className)} {...props}>
      <div className="flex min-w-0 items-start gap-2.5">
        {icon ? (
          <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-xl bg-surface-subtle text-primary [&_svg]:h-5 [&_svg]:w-5">
            {icon}
          </span>
        ) : null}
        <div className="min-w-0">
          <h2 className={cn(titleSizes[size], "leading-tight text-text-primary")}>{title}</h2>
          {subtitle ? <p className="mt-1 text-xs leading-relaxed text-text-muted sm:text-[0.8125rem]">{subtitle}</p> : null}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {actionLabel && onAction ? (
          <Button variant="ghost" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        ) : null}
        {action}
      </div>
    </div>
  );
}

export interface PageHeaderProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: React.ReactNode;
}

export function PageHeader({ title, description, eyebrow, actions, className, ...props }: PageHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", className)} {...props}>
      <div className="min-w-0">
        {eyebrow ? <p className="ds-label mb-2">{eyebrow}</p> : null}
        <h1 className="ds-heading text-text-primary">{title}</h1>
        {description ? <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-text-muted">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </header>
  );
}
