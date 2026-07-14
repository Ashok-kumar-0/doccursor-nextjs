"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Button } from "./button";
import { GradientMesh } from "@/components/visuals/GradientMesh";
import { FloatingBlobs } from "@/components/visuals/FloatingBlobs";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  illustration?: React.ReactNode;
  title: string;
  description?: string;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  size?: "sm" | "default" | "lg";
}

export function EmptyState({
  icon,
  illustration,
  title,
  description,
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
  size = "default",
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-border bg-card/70 px-6 py-10 text-center visual-surface-depth",
        size === "sm" && "py-8",
        size === "lg" && "py-16",
        className
      )}
      {...props}
    >
      <GradientMesh variant="soft" opacity={0.5} />
      <FloatingBlobs count={2} variant="soft" />
      {illustration ? (
        <div className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-surface-subtle ring-1 ring-border shadow-level-1">{illustration}</div>
      ) : icon ? (
        <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-subtle text-primary ring-1 ring-border shadow-level-1 [&_svg]:h-8 [&_svg]:w-8 animate-[visual-float-slow_6s_ease-in-out_infinite]">
          {icon}
        </div>
      ) : null}
      <h3 className="relative max-w-[22rem] text-[1.0625rem] font-semibold leading-tight tracking-tight text-text-primary">{title}</h3>
      {description ? (
        <p className="relative mt-2 max-w-[28rem] text-sm leading-relaxed text-text-muted">{description}</p>
      ) : null}
      {(primaryActionLabel || secondaryActionLabel) && (
        <div className="relative mt-6 flex flex-wrap items-center justify-center gap-2">
          {primaryActionLabel && onPrimaryAction ? (
            <Button variant="primary" size="sm" onClick={onPrimaryAction}>
              {primaryActionLabel}
            </Button>
          ) : null}
          {secondaryActionLabel && onSecondaryAction ? (
            <Button variant="secondary" size="sm" onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </Button>
          ) : null}
        </div>
      )}
    </div>
  );
}
