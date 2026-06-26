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
    "in-progress": "border-l-[#0b3b5c] bg-blue-50/30",
    upcoming: "border-l-[#d0dbe8] bg-white",
  };
  const dotStyles: Record<string, string> = {
    completed: "bg-emerald-500",
    "in-progress": "bg-[#0b3b5c] ring-4 ring-[#0b3b5c]/10",
    upcoming: "bg-[#d0dbe8]",
  };

  return (
    <div className={`relative flex items-start gap-4 border-l-4 rounded-r-xl p-4 ${statusStyles[status]}`}>
      <div className={`mt-1 h-3 w-3 flex-shrink-0 rounded-full ${dotStyles[status]}`} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={`text-sm font-semibold ${
            status === "completed" ? "text-emerald-700" :
            status === "in-progress" ? "text-[#1a2a3a]" : "text-[#6b7f94]"
          }`}>{title}</p>
          {status === "in-progress" && (
            <span className="rounded-full bg-[#0b3b5c]/10 px-2 py-0.5 text-[10px] font-medium text-[#0b3b5c]">In progress</span>
          )}
        </div>
        <p className="text-xs text-[#6b7f94] mt-0.5">{date}</p>
        {description && <p className="text-xs text-[#4a5b6e] mt-1 leading-relaxed">{description}</p>}
      </div>
    </div>
  );
}
