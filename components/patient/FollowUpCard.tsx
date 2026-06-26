"use client";

interface FollowUpCardProps {
  title: string;
  description: string;
  urgency: "high" | "medium" | "low";
  action?: string;
}

const urgencyStyles: Record<string, string> = {
  high: "bg-rose-50 border-rose-200 text-rose-700",
  medium: "bg-amber-50 border-amber-200 text-amber-700",
  low: "bg-blue-50 border-blue-200 text-blue-700",
};

const urgencyDots: Record<string, string> = {
  high: "bg-rose-500",
  medium: "bg-amber-400",
  low: "bg-blue-500",
};

export default function FollowUpCard({ title, description, urgency, action }: FollowUpCardProps) {
  return (
    <div className={`rounded-xl border p-4 ${urgencyStyles[urgency]}`}>
      <div className="flex items-start gap-3">
        <span className={`mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full ${urgencyDots[urgency]}`} />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs mt-0.5 opacity-80">{description}</p>
          {action && (
            <button className="mt-2 text-xs font-semibold underline underline-offset-2 hover:no-underline transition-all">
              {action}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
