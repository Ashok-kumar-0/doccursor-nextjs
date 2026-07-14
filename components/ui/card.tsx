"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const cardVariants = cva("relative flex flex-col overflow-hidden bg-card text-text-primary", {
  variants: {
    variant: {
      default: "ds-card",
      interactive: "ds-card-interactive motion-card-interactive cursor-pointer",
      glass: "glass-surface ds-card",
      elevated: "rounded-2xl border border-border bg-card shadow-level-2",
      ghost: "rounded-2xl border border-transparent bg-transparent",
      premium: "rounded-[1.75rem] border border-border bg-card shadow-level-2",
    },
    padding: {
      none: "p-0",
      sm: "p-4",
      default: "p-5",
      lg: "p-6",
      xl: "p-7",
    },
  },
  defaultVariants: {
    variant: "default",
    padding: "default",
  },
});

export interface CardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {
  asChild?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(({ className, variant, padding, asChild, ...props }, ref) => {
  return <div ref={ref} className={cn(cardVariants({ variant, padding }), className)} {...props} />;
});
Card.displayName = "Card";

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-1 px-5 pt-5 pb-3 sm:px-6", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("ds-section-title leading-tight", className)} {...props} />
  )
);
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-xs text-text-muted leading-relaxed", className)} {...props} />
  )
);
CardDescription.displayName = "CardDescription";

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("px-5 pb-5 sm:px-6", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center px-5 pb-5 sm:px-6 pt-0", className)} {...props} />
  )
);
CardFooter.displayName = "CardFooter";

export { cardVariants };
