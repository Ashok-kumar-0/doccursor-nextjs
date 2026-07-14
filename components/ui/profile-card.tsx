"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Avatar } from "./avatar";
import { Badge } from "./badge";
import { Button } from "./button";

export interface ProfileCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  subtitle?: string;
  avatarSrc?: string;
  membershipTier?: string;
  completionPercent?: number;
  verified?: boolean;
  onEdit?: () => void;
  onViewMembership?: () => void;
}

export function ProfileCard({
  name,
  subtitle = "Patient • Since 2023",
  avatarSrc,
  membershipTier = "Premium",
  completionPercent = 82,
  verified = true,
  onEdit,
  onViewMembership,
  className,
  ...props
}: ProfileCardProps) {
  return (
    <div className={cn("ds-card p-6", className)} {...props}>
      <div className="flex items-start gap-4">
        <Avatar name={name} src={avatarSrc} size="xl" verified={verified} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[1.0625rem] font-semibold tracking-tight text-text-primary">{name}</h3>
          <p className="mt-0.5 truncate text-xs text-text-muted">{subtitle}</p>
          <div className="mt-3 flex items-center gap-2">
            <Badge variant="premium" size="sm">
              {membershipTier}
            </Badge>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-16 overflow-hidden rounded-full bg-border">
                <div className="h-full bg-primary transition-all" style={{ width: `${completionPercent}%` }} />
              </div>
              <span className="text-[0.6875rem] text-text-muted">{completionPercent}%</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <Button variant="secondary" size="sm" onClick={onViewMembership} fullWidth>
          Membership
        </Button>
        <Button variant="outline" size="sm" onClick={onEdit} fullWidth>
          Edit Profile
        </Button>
      </div>
    </div>
  );
}
