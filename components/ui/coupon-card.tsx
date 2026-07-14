"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Badge } from "./badge";
import { Button } from "./button";
import { Ticket, Clock } from "lucide-react";

export interface CouponCardProps extends React.HTMLAttributes<HTMLDivElement> {
  code: string;
  title: string;
  discount?: string;
  expiry?: string;
  status?: "active" | "used" | "expired" | "locked";
  onApply?: () => void;
  onUnlock?: () => void;
}

export function CouponCard({ code, title, discount = "20% OFF", expiry = "Expires Dec 31", status = "active", onApply, onUnlock, className, ...props }: CouponCardProps) {
  const isLocked = status === "locked";
  const isExpired = status === "expired" || status === "used";

  return (
    <div
      className={cn(
        "relative flex overflow-hidden rounded-2xl border bg-card shadow-level-1",
        isLocked && "opacity-90",
        isExpired && "opacity-60",
        className
      )}
      {...props}
    >
      {/* Ticket notch */}
      <div className="absolute left-[88px] top-1/2 hidden h-4 w-4 -translate-y-1/2 rounded-full border border-border bg-background sm:block" />
      <div className="absolute left-[84px] top-1/2 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background sm:block" />

      {/* Left accent */}
      <div className="flex w-[92px] shrink-0 flex-col items-center justify-center gap-1 border-r border-dashed border-border bg-surface-subtle p-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-card text-primary ring-1 ring-border">
          <Ticket className="h-5 w-5" />
        </div>
        <span className="text-center text-[0.8125rem] font-bold tracking-tight text-primary">{discount}</span>
        <Badge
          variant={status === "active" ? "success" : status === "locked" ? "warning" : "neutral"}
          size="sm"
          className="mt-1"
        >
          {status}
        </Badge>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
        <div>
          <h4 className="truncate text-[0.9375rem] font-semibold leading-tight text-text-primary">{title}</h4>
          <div className="mt-2 flex items-center gap-2">
            <code className="rounded-md bg-surface-subtle px-2 py-1 font-mono text-[0.75rem] font-semibold tracking-widest text-text-primary">
              {code}
            </code>
            <span className="inline-flex items-center gap-1 text-[0.6875rem] text-text-muted">
              <Clock className="h-3 w-3" /> {expiry}
            </span>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          {isLocked ? (
            <Button size="sm" variant="secondary" className="flex-1" onClick={onUnlock}>
              Unlock
            </Button>
          ) : (
            <Button size="sm" variant="primary" className="flex-1" onClick={onApply} disabled={isExpired}>
              {isExpired ? "Unavailable" : "Apply Coupon"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
