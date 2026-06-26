"use client";

interface TimelineEventCardProps {
  icon: string;
  title: string;
  description: string;
  doctor?: string;
  timestamp: string;
  category: string;
}

const categoryColors: Record<string, string> = {
  appointment: "bg-blue-100 text-blue-700",
  report: "bg-purple-100 text-purple-700",
  prescription: "bg-emerald-100 text-emerald-700",
  treatment: "bg-amber-100 text-amber-700",
  billing: "bg-slate-100 text-slate-700",
  admission: "bg-rose-100 text-rose-700",
  discharge: "bg-teal-100 text-teal-700",
  surgery: "bg-orange-100 text-orange-700",
  followup: "bg-indigo-100 text-indigo-700",
};

export default function TimelineEventCard({
  icon,
  title,
  description,
  doctor,
  timestamp,
  category,
}: TimelineEventCardProps) {
  return (
    <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-[#fafcff] transition-colors -mx-4 px-4">
      {/* Icon */}
      <div className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#f0f4f9] text-lg group-hover:bg-[#e8f0fe] transition-colors">
        <i className={`text-[20px] ${icon}`}></i>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-[#1a2a3a]">{title}</p>
            <p className="text-xs text-[#6b7f94] mt-0.5">{description}</p>
          </div>
          <span className={`flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${categoryColors[category] || "bg-slate-100 text-slate-700"}`}>
            {category}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-[10px] text-[#6b7f94]">{timestamp}</span>
          {doctor && (
            <>
              <span className="text-[#d0dbe8]">·</span>
              <span className="text-[10px] text-[#0b3b5c] font-medium">{doctor}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
