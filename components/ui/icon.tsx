"use client";

import * as React from "react";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils/cn";

export type IconName = keyof typeof LucideIcons;

type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizeMap: Record<IconSize, string> = {
  xs: "h-3.5 w-3.5",
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
  xl: "h-7 w-7",
};

export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: IconName;
  size?: IconSize;
  strokeWidth?: number;
  decorative?: boolean;
}

export function Icon({ name, size = "md", strokeWidth = 1.8, decorative = true, className, ...props }: IconProps) {
  const LucideIcon = LucideIcons[name] as React.ElementType | undefined;

  if (!LucideIcon) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[Icon] Unknown icon: ${String(name)}`);
    }
    return null;
  }

  return (
    <span className={cn("inline-flex items-center justify-center", sizeMap[size], className)} aria-hidden={decorative} {...props}>
      <LucideIcon className={cn("h-full w-full", className)} strokeWidth={strokeWidth} />
    </span>
  );
}

export const iconSizes = sizeMap;
