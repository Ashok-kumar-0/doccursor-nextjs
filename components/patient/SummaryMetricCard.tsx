"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CountUp } from "@/motion/components/CountUp";

interface SummaryMetricCardProps {
  label: string;
  value: string | number;
  icon: string | React.ReactNode;
  color?: string;
  trend?: string;
  labelStyle?: "xs" | "tiny";
  valueSize?: "lg" | "xl" | "2xl";
  iconBg?: string;
  className?: string;
  accent?: boolean;
  loading?: boolean;
}

const valueSizes = {
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
} as const;

export default function SummaryMetricCard({
  label,
  value,
  icon,
  color,
  trend,
  valueSize = "2xl",
  iconBg,
  className = "",
  accent = true,
  loading,
}: SummaryMetricCardProps) {
  const numericValue = typeof value === "number" ? value : Number.parseInt(String(value).replace(/[^0-9-]/g, ""), 10);
  const isNumeric = !Number.isNaN(numericValue) && String(value).match(/^\d/);

  if (loading) {
    return (
      <Card className={cn("p-4", className)}>
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-border animate-pulse" />
          <div className="space-y-2">
            <div className="h-6 w-12 rounded bg-border animate-pulse" />
            <div className="h-3 w-20 rounded bg-border animate-pulse" />
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      variant="default"
      padding="none"
      className={cn("group relative overflow-hidden p-4 transition-all hover:shadow-level-2 hover:-translate-y-0.5 motion-gpu", className)}
    >
      {accent ? <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-primary/60 to-accent/60" /> : null}
      <div className="flex items-center gap-3.5">
        {iconBg || React.isValidElement(icon) ? (
          <div
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-border text-primary",
              iconBg || "bg-surface-subtle"
            )}
          >
            {typeof icon === "string" ? <span className="text-lg">{icon}</span> : icon}
          </div>
        ) : typeof icon === "string" ? (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-subtle ring-1 ring-border">
            <span className="text-lg">{icon}</span>
          </div>
        ) : (
          icon
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <p className={cn(valueSizes[valueSize], "font-bold tracking-tight", color || "text-text-primary")}>
              {isNumeric ? <CountUp to={numericValue} /> : value}
            </p>
            {trend ? (
              <Badge variant="success" size="sm" className="hidden sm:inline-flex">
                {trend}
              </Badge>
            ) : null}
          </div>
          <p className="mt-0.5 truncate text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-text-muted">{label}</p>
          {trend ? <p className="mt-1 text-[0.6875rem] text-success sm:hidden">{trend}</p> : null}
        </div>
      </div>
    </Card>
  );
}
