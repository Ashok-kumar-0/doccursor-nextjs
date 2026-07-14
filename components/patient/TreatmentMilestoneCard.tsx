"use client";

interface TreatmentMilestoneCardProps {
  title: string;
  date: string;
  status: "completed" | "in-progress" | "upcoming";
  description?: string;
}

export default function TreatmentMilestoneCard({ title, date, status, description }: TreatmentMilestoneCardProps) {
  const statusStyles: Record<string, string> = {
    completed: "border-l-emerald-500 bg-emerald-50/30",
    "in-progress": "border-l-primary bg-blue-50/30",
    upcoming: "border-l-border-strong bg-card",
  };
  const dotStyles: Record<string, string> = {
    completed: "bg-emerald-500",
    "in-progress": "bg-primary ring-4 ring-primary/10",
    upcoming: "bg-border-strong",
  };

  return (
    <div className={`relative flex items-start gap-4 border-l-4 rounded-r-xl p-4 ${statusStyles[status]}`}>
      <div className={`mt-1 h-3 w-3 flex-shrink-0 rounded-full ${dotStyles[status]}`} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={`text-sm font-semibold ${
            status === "completed" ? "text-emerald-700" :
            status === "in-progress" ? "text-text-primary" : "text-text-muted"
          }`}>{title}</p>
          {status === "in-progress" && (
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">In progress</span>
          )}
        </div>
        <p className="text-xs text-text-muted mt-0.5">{date}</p>
        {description && <p className="text-xs text-text-secondary mt-1 leading-relaxed">{description}</p>}
      </div>
    </div>
  );
}
