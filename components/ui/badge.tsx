"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const badgeVariants = cva(
  "ds-badge inline-flex items-center justify-center gap-1 rounded-full border font-semibold leading-none whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-border bg-surface-subtle text-text-secondary",
        success: "border-success-soft bg-success-surface text-success",
        warning: "border-warning-soft bg-warning-surface text-warning",
        danger: "border-danger-soft bg-danger-surface text-danger",
        info: "border-info-soft bg-info-surface text-info",
        premium: "border-amber-200 bg-amber-50 text-amber-800",
        verified: "border-primary/15 bg-surface-active text-primary",
        new: "border-violet-200 bg-violet-50 text-violet-700",
        neutral: "border-border bg-card text-text-muted",
        glass: "glass-surface border glass-border text-text-primary backdrop-blur-md",
      },
      size: {
        sm: "h-5 px-2 text-[0.625rem]",
        default: "h-6 px-2.5 text-[0.6875rem]",
        lg: "h-7 px-3 text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
  dot?: boolean;
  pulse?: boolean;
}

export function Badge({ className, variant, size, dot, pulse, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot ? (
        <span className={cn("h-1.5 w-1.5 rounded-full bg-current", pulse && "animate-pulse")} aria-hidden="true" />
      ) : null}
      {children}
    </div>
  );
}

export { badgeVariants };
