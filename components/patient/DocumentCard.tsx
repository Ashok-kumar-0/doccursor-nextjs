"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { FileText } from "lucide-react";

interface DocumentCardProps {
  id: string;
  title: string;
  category: string;
  doctor: string;
  date: string;
  status: "ready" | "pending" | "reviewed";
  icon?: string | React.ReactNode;
  loading?: boolean;
}

const statusVariant: Record<string, "success" | "warning" | "info"> = {
  ready: "success",
  pending: "warning",
  reviewed: "info",
};

export default function DocumentCard({ id, title, category, doctor, date, status, icon, loading }: DocumentCardProps) {
  if (loading) {
    return (
      <Card className="p-5">
        <div className="h-4 w-3/4 rounded bg-border animate-pulse" />
        <div className="mt-2 h-3 w-1/2 rounded bg-border animate-pulse" />
      </Card>
    );
  }

  return (
    <Link href={`/patient/records/${id}`} className="group block">
      <Card variant="interactive" className="p-5">
        <div className="mb-3 flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-subtle text-primary ring-1 ring-border transition-colors group-hover:bg-surface-hover motion-gpu">
            {typeof icon === "string" ? <span className="text-lg">{icon}</span> : icon || <FileText className="h-5 w-5" />}
          </span>
          <div className="min-w-0 flex-1">
            <p className="line-clamp-1 text-[0.9375rem] font-semibold tracking-tight text-text-primary transition-colors group-hover:text-primary">
              {title}
            </p>
            <p className="mt-0.5 text-xs text-text-muted">{category}</p>
          </div>
          <Badge variant={statusVariant[status]} size="sm">
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-3">
          <p className="truncate text-xs text-text-muted">{doctor}</p>
          <p className="shrink-0 text-[0.6875rem] font-medium tracking-wide text-text-muted">{date}</p>
        </div>
      </Card>
    </Link>
  );
}
