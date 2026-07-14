"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Badge } from "./badge";
import { Gift, Trophy } from "lucide-react";

export interface RewardCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  points?: number;
  progress?: number;
  total?: number;
  badge?: string;
  icon?: React.ReactNode;
}

export function RewardCard({ title, description, points = 120, progress = 68, total = 100, badge = "Available", icon, className, ...props }: RewardCardProps) {
  return (
    <div className={cn("ds-card-interactive overflow-hidden p-0", className)} {...props}>
      <div className="flex items-start gap-3.5 p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-100">
          {icon || <Gift className="h-5 w-5" />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-[0.9375rem] font-semibold leading-tight text-text-primary">{title}</h4>
            <Badge variant="premium" size="sm">
              {badge}
            </Badge>
          </div>
          {description ? <p className="mt-1 text-xs leading-relaxed text-text-muted line-clamp-2">{description}</p> : null}
          <div className="mt-3 flex items-center gap-2 text-xs text-text-muted">
            <Trophy className="h-3.5 w-3.5 text-amber-600" />
            <span className="font-medium">{points} pts</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>{progress}% of {total}</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-border">
            <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-600 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
