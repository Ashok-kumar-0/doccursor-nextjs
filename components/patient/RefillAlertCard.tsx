"use client";

interface RefillAlertCardProps {
  medication: string;
  daysRemaining: number;
  dosage: string;
  urgency: "low" | "medium" | "high";
}

const urgencyStyles: Record<string, string> = {
  high: "border-l-rose-500 bg-rose-50/30",
  medium: "border-l-amber-400 bg-amber-50/30",
  low: "border-l-blue-500 bg-blue-50/30",
};

const urgencyColors: Record<string, string> = {
  high: "text-rose-600 bg-rose-100",
  medium: "text-amber-600 bg-amber-100",
  low: "text-blue-600 bg-blue-100",
};

export default function RefillAlertCard({ medication, daysRemaining, dosage, urgency }: RefillAlertCardProps) {
  return (
    <div className={`flex items-start gap-3 border-l-4 rounded-r-xl border border-border p-4 ${urgencyStyles[urgency]}`}>
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-card text-base shadow-sm">
        ⏰
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-text-primary">{medication}</p>
        <p className="text-xs text-text-muted">{dosage}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${urgencyColors[urgency]}`}>
            {daysRemaining} days remaining
          </span>
          {urgency === "high" && (
            <button className="rounded-lg bg-primary px-3 py-1 text-[10px] font-medium text-on-primary hover:bg-primary-hover transition-colors">
              Request Refill
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
