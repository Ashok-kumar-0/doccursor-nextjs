"use client";

import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";

interface ActionCardProps {
  icon: string | React.ReactNode;
  label: string;
  description: string;
  onClick?: () => void;
  url?: string;
  loading?: boolean;
}

export default function ActionCard({
  icon,
  label,
  description,
  onClick,
  url,
  loading,
}: ActionCardProps) {
  const router = useRouter();

  if (loading) {
    return (
      <Card className="p-4">
        <div className="h-10 w-10 animate-pulse rounded-xl bg-border" />
        <div className="mt-3 h-4 w-24 animate-pulse rounded bg-border" />
        <div className="mt-1 h-3 w-32 animate-pulse rounded bg-border" />
      </Card>
    );
  }

  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }

    if (url) {
      router.push(url);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group flex w-full flex-col items-start rounded-2xl border border-border bg-card p-2 text-left shadow-level-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-level-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 motion-pressable motion-gpu motion-focus-ring"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-subtle text-primary ring-1 ring-border transition-all duration-200 group-hover:scale-105 group-hover:bg-surface-hover motion-gpu [&_svg]:h-5 [&_svg]:w-5">
        {typeof icon === "string" ? (
          <span className="text-xl">{icon}</span>
        ) : (
          icon
        )}
      </span>

      <span
        className="mt-3 tracking-tight text-text-primary"
        style={{ fontWeight: 500, fontSize: "14px" }}
      >
        {label}
      </span>

      <span className="mt-1 text-xs leading-relaxed text-text-muted">
        {description}
      </span>
    </button>
  );
}