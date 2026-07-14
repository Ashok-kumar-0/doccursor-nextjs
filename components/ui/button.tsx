"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  "ds-button inline-flex items-center justify-center gap-2 whitespace-nowrap select-none motion-pressable motion-gpu motion-focus-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "ds-button-primary text-on-primary",
        secondary: "ds-button-secondary",
        outline: "border border-border-strong bg-transparent text-text-secondary hover:bg-surface-subtle hover:text-text-primary hover:border-border-strong",
        ghost: "bg-transparent text-text-secondary hover:bg-surface-subtle hover:text-text-primary",
        danger: "bg-danger text-on-primary hover:bg-danger/90 shadow-level-1",
        glass: "glass-surface text-text-primary hover:bg-card/90 border glass-border",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 px-4 text-sm",
        lg: "h-12 px-7 text-[0.9375rem]",
        icon: "h-11 w-11 p-0",
        "icon-sm": "h-9 w-9 p-0",
        "icon-lg": "h-12 w-12 p-0",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
      floating: {
        true: "shadow-floating rounded-2xl",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      fullWidth: false,
      floating: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, floating, loading, leadingIcon, trailingIcon, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, fullWidth, floating }), className)}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
        ) : leadingIcon ? (
          <span className="flex h-5 w-5 items-center justify-center [&_svg]:h-5 [&_svg]:w-5">{leadingIcon}</span>
        ) : null}
        {children ? <span className="truncate">{children}</span> : null}
        {trailingIcon && !loading ? (
          <span className="flex h-5 w-5 items-center justify-center [&_svg]:h-5 [&_svg]:w-5">{trailingIcon}</span>
        ) : null}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
