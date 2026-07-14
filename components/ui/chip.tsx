"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";
import { X } from "lucide-react";

const chipVariants = cva(
  "inline-flex items-center justify-center gap-1.5 rounded-full border font-medium transition-colors motion-pressable motion-gpu select-none",
  {
    variants: {
      variant: {
        default: "border-border bg-card text-text-secondary hover:border-border-strong hover:text-text-primary",
        selected: "border-primary bg-primary text-on-primary shadow-level-1",
        filter: "border-border bg-card text-text-muted data-[active=true]:border-primary data-[active=true]:bg-surface-active data-[active=true]:text-primary",
        status: "border-transparent bg-surface-subtle text-text-secondary",
        notification: "border-transparent bg-primary text-on-primary pl-2 pr-1",
        outline: "border-border-strong bg-transparent text-text-secondary hover:bg-surface-subtle",
      },
      size: {
        sm: "h-7 px-2.5 text-xs",
        default: "h-8 px-3 text-sm",
        lg: "h-9 px-3.5 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof chipVariants> {
  active?: boolean;
  onRemove?: () => void;
  removable?: boolean;
  dot?: boolean;
}

const Chip = React.forwardRef<HTMLButtonElement, ChipProps>(
  ({ className, variant, size, active, removable, onRemove, dot, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        data-active={active}
        className={cn(chipVariants({ variant, size }), className)}
        type="button"
        {...props}
      >
        {dot ? <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" /> : null}
        <span className="truncate">{children}</span>
        {removable && (
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onRemove?.();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                onRemove?.();
              }
            }}
            className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-black/10 hover:bg-black/15"
          >
            <X className="h-3 w-3" />
          </span>
        )}
      </button>
    );
  }
);
Chip.displayName = "Chip";

export { Chip, chipVariants };
