"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Badge } from "./badge";
import { MapPin, Clock, ShieldCheck, Navigation } from "lucide-react";
import { Button } from "./button";

export interface HospitalCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  type?: string;
  distance?: string;
  travelTime?: string;
  available?: boolean;
  rating?: number;
  verified?: boolean;
  logo?: React.ReactNode;
  onNavigate?: () => void;
  onBook?: () => void;
}

export function HospitalCard({
  name,
  type = "Multi-specialty Hospital",
  distance = "1.2 km",
  travelTime = "6 min",
  available = true,
  rating,
  verified = true,
  logo,
  onNavigate,
  onBook,
  className,
  ...props
}: HospitalCardProps) {
  return (
    <div className={cn("ds-card-interactive p-5", className)} {...props}>
      <div className="flex items-start gap-3.5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-subtle text-primary ring-1 ring-border">
          {logo || <span className="text-[1.1rem] font-bold">H</span>}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="truncate text-[0.9375rem] font-semibold leading-tight text-text-primary">{name}</h4>
            {verified ? (
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-on-primary">
                <ShieldCheck className="h-3 w-3" />
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 truncate text-xs text-text-muted">{type}</p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <Badge variant="default" size="sm" className="gap-1">
              <MapPin className="h-3 w-3" /> {distance}
            </Badge>
            <Badge variant="default" size="sm" className="gap-1">
              <Clock className="h-3 w-3" /> {travelTime}
            </Badge>
            <Badge variant={available ? "success" : "neutral"} size="sm" dot>
              {available ? "Open now" : "Closed"}
            </Badge>
            {typeof rating === "number" ? (
              <Badge variant="neutral" size="sm">
                ★ {rating.toFixed(1)}
              </Badge>
            ) : null}
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <Button variant="outline" size="sm" className="flex-1" onClick={onNavigate}>
          <Navigation className="h-4 w-4" /> Directions
        </Button>
        <Button variant="primary" size="sm" className="flex-1" onClick={onBook}>
          Book Visit
        </Button>
      </div>
    </div>
  );
}
