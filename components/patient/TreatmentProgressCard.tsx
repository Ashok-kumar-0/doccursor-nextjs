"use client";

interface TreatmentProgressCardProps {
  stages: { label: string; status: "completed" | "current" | "upcoming"; date?: string }[];
  title?: string;
}

export default function TreatmentProgressCard({ stages, title = "Treatment Progress" }: TreatmentProgressCardProps) {
  const completed = stages.filter((s) => s.status === "completed").length;
  const progress = Math.round((completed / stages.length) * 100);

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm font-semibold text-text-primary">{title}</p>
          <p className="text-xs text-text-muted mt-0.5">{completed} of {stages.length} stages</p>
        </div>
        <span className="text-lg font-bold text-primary">{progress}%</span>
      </div>
      <div className="h-2 rounded-full bg-border overflow-hidden mb-5">
        <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700" style={{ width: `${progress}%` }} />
      </div>
      <div className="space-y-4">
        {stages.map((stage, idx) => (
          <div key={idx} className="relative flex items-start gap-3">
            {idx < stages.length - 1 && <div className="absolute left-[11px] top-5 bottom-0 w-0.5 bg-border" />}
            <div
              className={`relative z-10 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                stage.status === "completed"
                  ? "bg-emerald-500 border-emerald-500"
                  : stage.status === "current"
                  ? "bg-primary border-primary ring-3 ring-primary/10"
                  : "bg-card border-border-strong"
              }`}
            >
              {stage.status === "completed" ? (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5L4 7L8 2.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              ) : stage.status === "current" ? (
                <span className="h-2 w-2 rounded-full bg-card" />
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
              )}
            </div>
            <div className="flex-1 min-w-0 pt-0.5">
              <p className={`text-xs font-semibold ${
                stage.status === "completed" ? "text-emerald-700" :
                stage.status === "current" ? "text-text-primary" : "text-text-muted"
              }`}>{stage.label}</p>
              {stage.date && <p className="text-[10px] text-text-muted">{stage.date}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
