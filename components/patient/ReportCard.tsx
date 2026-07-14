"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { FileText } from "lucide-react";

interface ReportCardProps {
  type: string;
  date: string;
  status: "ready" | "pending" | "reviewed";
  summary: string;
  doctor: string;
  loading?: boolean;
}

const statusVariant = {
  ready: "success",
  pending: "warning",
  reviewed: "info",
} as const;

export default function ReportCard({ type, date, status, summary, doctor, loading }: ReportCardProps) {
  if (loading) {
    return (
      <Card className="p-4">
        <div className="flex gap-3">
          <div className="h-10 w-10 rounded-xl bg-border animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-32 rounded bg-border animate-pulse" />
            <div className="h-3 w-48 rounded bg-border animate-pulse" />
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card variant="default" className="group p-4 transition-all hover:shadow-level-2 hover:-translate-y-0.5 motion-gpu">
      <div className="flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-subtle text-primary ring-1 ring-border group-hover:bg-surface-hover transition-colors">
          <FileText className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-[0.9375rem] font-semibold tracking-tight text-text-primary">{type}</p>
              <p className="mt-0.5 truncate text-xs text-text-muted">{date} • {doctor}</p>
            </div>
            <Badge variant={statusVariant[status]} size="sm" dot>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
          </div>
          <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-text-muted">{summary}</p>
        </div>
      </div>
    </Card>
  );
}
