"use client";

interface JourneyStage {
  label: string;
  status: "completed" | "current" | "upcoming";
  date?: string;
}

interface JourneyProgressCardProps {
  stages: JourneyStage[];
}

export default function JourneyProgressCard({ stages }: JourneyProgressCardProps) {
  const completedCount = stages.filter((s) => s.status === "completed").length;
  const progress = Math.round((completedCount / stages.length) * 100);

  return (
    <div className="rounded-2xl bg-card border border-border shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-text-primary">Your Journey Progress</h3>
          <p className="text-xs text-text-muted mt-0.5">
            {completedCount} of {stages.length} stages completed
          </p>
        </div>
        <span className="text-lg font-bold text-primary">{progress}%</span>
      </div>

      {/* Progress bar */}
      <div className="h-2 rounded-full bg-border overflow-hidden mb-6">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Journey stages */}
      <div className="relative">
        {/* Connecting line */}
        <div className="absolute left-[13px] top-2 bottom-2 w-0.5 bg-border" />

        <div className="space-y-5">
          {stages.map((stage, idx) => (
            <div key={idx} className="relative flex items-start gap-4">
              {/* Dot */}
              <div
                className={`relative z-10 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  stage.status === "completed"
                    ? "bg-emerald-500 border-emerald-500"
                    : stage.status === "current"
                    ? "bg-primary border-primary ring-4 ring-primary/10"
                    : "bg-card border-border-strong"
                }`}
              >
                {stage.status === "completed" ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : stage.status === "current" ? (
                  <span className="h-2.5 w-2.5 rounded-full bg-card" />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-border-strong" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pt-0.5">
                <div className="flex items-center gap-2">
                  <p
                    className={`text-sm font-semibold ${
                      stage.status === "completed"
                        ? "text-emerald-700"
                        : stage.status === "current"
                        ? "text-text-primary"
                        : "text-text-muted"
                    }`}
                  >
                    {stage.label}
                  </p>
                  {stage.status === "current" && (
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                      Current
                    </span>
                  )}
                </div>
                {stage.date && (
                  <p className="text-xs text-text-muted mt-0.5">{stage.date}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
