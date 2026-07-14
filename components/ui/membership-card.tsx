"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Badge } from "./badge";
import { Crown, ShieldCheck, Sparkles } from "lucide-react";
import { GradientMesh } from "@/components/visuals/GradientMesh";
import { FloatingBlobs } from "@/components/visuals/FloatingBlobs";
import { GlassReflection, MembershipShine } from "@/components/visuals/GlassReflection";
import { MedicalShield3D } from "@/components/visuals/MedicalShield3D";

export interface MembershipCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tier?: "free" | "premium" | "platinum";
  memberName?: string;
  memberId?: string;
  status?: "active" | "expiring" | "expired";
  validUntil?: string;
  loading?: boolean;
  empty?: boolean;
}

const tierStyles = {
  free: "from-slate-800 to-slate-900 border-slate-700",
  premium: "from-primary to-secondary border-primary/20",
  platinum: "from-zinc-900 via-neutral-800 to-zinc-900 border-amber-200/20",
};

const statusStyles = {
  active: "bg-success",
  expiring: "bg-warning",
  expired: "bg-danger",
};

export function MembershipCard({
  tier = "premium",
  memberName = "Jane Doe",
  memberId = "MEM-2847-3920",
  status = "active",
  validUntil = "Dec 31, 2025",
  loading = false,
  empty = false,
  className,
  ...props
}: MembershipCardProps) {
  if (loading) {
    return (
      <div className={cn("relative overflow-hidden rounded-[1.75rem] bg-card p-6 shadow-level-2", className)}>
        <div className="animate-pulse space-y-4">
          <div className="h-6 w-24 rounded-full bg-border" />
          <div className="h-8 w-2/3 rounded-lg bg-border" />
          <div className="h-4 w-1/2 rounded bg-border" />
        </div>
      </div>
    );
  }

  if (empty) {
    return (
      <div
        className={cn(
          "relative flex min-h-[188px] flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-border bg-card px-6 py-10 text-center",
          className
        )}
        {...props}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-subtle text-primary">
          <Crown className="h-6 w-6" />
        </div>
        <p className="text-sm font-semibold text-text-primary">No membership found</p>
        <p className="mt-1 max-w-[18rem] text-xs text-text-muted">Upgrade to unlock premium healthcare benefits</p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[1.75rem] border bg-gradient-to-br p-6 text-on-primary shadow-level-2 motion-gpu visual-surface-depth",
        tierStyles[tier],
        className
      )}
      {...props}
    >
      {/* Premium visual layer */}
      <GradientMesh variant="primary" opacity={0.9} />
      <FloatingBlobs count={2} variant="soft" />
      <GlassReflection />
      <MembershipShine />
      {/* Subtle image texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{ backgroundImage: `url(/images/membership-mesh.jpg)`, backgroundSize: "cover", backgroundPosition: "center" }}
        aria-hidden="true"
      />
      {/* Floating shield accent */}
      <div className="pointer-events-none absolute -right-3 -top-3 hidden sm:block opacity-[0.18] group-hover:opacity-25 transition-opacity">
        <MedicalShield3D size={72} variant="shield" glow={false} animated={false} />
      </div>

      {/* Top row */}
      <div className="relative flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
            <Crown className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-white/70">Membership</p>
            <p className="text-sm font-semibold tracking-tight capitalize">{tier}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="glass" size="sm" className="gap-1.5 bg-white/15 text-white border-white/20 backdrop-blur">
            <span className={cn("h-2 w-2 rounded-full", statusStyles[status])} aria-hidden="true" />
            {status}
          </Badge>
        </div>
      </div>

      {/* Member info */}
      <div className="relative mt-8">
        <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-white/60">Member</p>
        <h3 className="mt-1 text-[1.375rem] font-semibold tracking-tight leading-none">{memberName}</h3>
        <p className="mt-2 font-mono text-xs tracking-widest text-white/70">{memberId}</p>
      </div>

      {/* Footer */}
      <div className="relative mt-8 flex items-end justify-between">
        <div>
          <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-white/60">Valid until</p>
          <p className="mt-1 text-sm font-medium">{validUntil}</p>
        </div>
        <div className="flex items-center gap-1.5 text-white/80">
          <ShieldCheck className="h-4 w-4" />
          <span className="text-xs font-medium">Verified</span>
          <Sparkles className="ml-1 h-3.5 w-3.5 opacity-70" />
        </div>
      </div>
    </div>
  );
}
