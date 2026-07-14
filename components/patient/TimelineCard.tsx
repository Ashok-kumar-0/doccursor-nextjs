"use client";

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  type: "appointment" | "test" | "followup" | "milestone";
}

interface TimelineCardProps {
  events: TimelineEvent[];
}

const typeIcons: Record<string, string> = {
  appointment: "📅",
  test: "🔬",
  followup: "🔄",
  milestone: "⭐",
};

const typeColors: Record<string, string> = {
  appointment: "bg-blue-100 text-blue-700 border-blue-200",
  test: "bg-purple-100 text-purple-700 border-purple-200",
  followup: "bg-amber-100 text-amber-700 border-amber-200",
  milestone: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

export default function TimelineCard({ events }: TimelineCardProps) {
  return (
    <div className="space-y-0">
      {events.map((event, idx) => (
        <div key={idx} className="relative flex gap-4 pb-5 last:pb-0">
          {/* Line */}
          {idx < events.length - 1 && (
            <div className="absolute left-[15px] top-7 bottom-0 w-px bg-border" />
          )}
          {/* Dot */}
          <div className="relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-card border-2 border-border-strong">
            <span className="text-xs">{typeIcons[event.type]}</span>
          </div>
          {/* Content */}
          <div className="flex-1 min-w-0 pt-0.5">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-medium text-text-muted">{event.date}</span>
              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${typeColors[event.type]}`}>
                {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
              </span>
            </div>
            <p className="text-sm font-semibold text-text-primary">{event.title}</p>
            <p className="text-xs text-text-muted mt-0.5">{event.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
