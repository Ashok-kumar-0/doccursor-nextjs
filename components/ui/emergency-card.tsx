"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Button } from "./button";
import { AlertTriangle, PhoneCall, MapPin, ShieldAlert } from "lucide-react";
import { GradientMesh } from "@/components/visuals/GradientMesh";
import { MedicalShield3D } from "@/components/visuals/MedicalShield3D";
import { GlassReflection } from "@/components/visuals/GlassReflection";

export interface EmergencyCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  phoneNumber?: string;
  location?: string;
  onCall?: () => void;
  onShareLocation?: () => void;
  variant?: "default" | "critical";
}

export function EmergencyCard({
  title = "Emergency Support",
  description = "24/7 emergency assistance. Get immediate help from nearby medical teams.",
  phoneNumber = "108",
  location = "Current location will be shared",
  onCall,
  onShareLocation,
  variant = "default",
  className,
  ...props
}: EmergencyCardProps) {
  const isCritical = variant === "critical";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.75rem] border p-6 shadow-level-2",
        isCritical ? "border-danger-soft bg-danger-surface" : "border-border bg-card",
        className
      )}
      {...props}
    >
      {/* High visibility accent */}
      <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-danger to-amber-500" />
      <GradientMesh variant="emergency" opacity={0.6} />
      <GlassReflection />
      <div className="pointer-events-none absolute -right-6 -top-6 hidden sm:block opacity-70">
        <MedicalShield3D size={96} variant="shield" glow animated />
      </div>

      <div className="relative flex items-start gap-3.5">
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
            isCritical ? "bg-danger text-on-primary" : "bg-danger-surface text-danger ring-1 ring-danger-soft"
          )}
        >
          {isCritical ? <ShieldAlert className="h-6 w-6" /> : <AlertTriangle className="h-6 w-6" />}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[1.0625rem] font-semibold leading-tight tracking-tight text-text-primary">{title}</h3>
          <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-text-muted">{description}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-text-muted">
            <span className="inline-flex items-center gap-1 rounded-full bg-surface-subtle px-2.5 py-1">
              <MapPin className="h-3.5 w-3.5" /> {location}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-surface-subtle px-2.5 py-1">ID • {phoneNumber}</span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2">
            <Button variant={isCritical ? "primary" : "primary"} size="lg" className="h-14 text-[1rem] rounded-2xl bg-danger hover:bg-danger/90" onClick={onCall}>
              <PhoneCall className="h-5 w-5" />
              Call {phoneNumber}
            </Button>
            <Button variant="secondary" size="lg" className="h-14 rounded-2xl" onClick={onShareLocation}>
              <MapPin className="h-5 w-5" />
              Share Location
            </Button>
          </div>

          <p className="mt-3 text-center text-[0.6875rem] leading-relaxed text-text-muted">
            Calls are routed to your nearest emergency response center. Stay on the line and follow instructions.
          </p>
        </div>
      </div>
    </div>
  );
}
