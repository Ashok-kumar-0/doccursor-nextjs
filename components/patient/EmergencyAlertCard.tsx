"use client";

interface EmergencyAlertCardProps {
  label: string;
  value: string;
  icon: string;
  severity: "critical" | "warning" | "info";
}

export default function EmergencyAlertCard({ label, value, icon, severity }: EmergencyAlertCardProps) {
  const styles: Record<string, string> = {
    critical: "bg-rose-50 border-rose-200 text-rose-800",
    warning: "bg-amber-50 border-amber-200 text-amber-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
  };
  const dotStyles: Record<string, string> = {
    critical: "bg-rose-500",
    warning: "bg-amber-400",
    info: "bg-blue-500",
  };

  return (
    <div className={`rounded-xl border p-4 ${styles[severity]}`}>
      <div className="flex items-center gap-3">
        <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/80 text-lg`}>{icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${dotStyles[severity]}`} />
            <p className="text-xs font-semibold uppercase tracking-wider">{label}</p>
          </div>
          <p className="text-sm font-bold mt-0.5">{value}</p>
        </div>
      </div>
    </div>
  );
}
