"use client";

interface JourneyHeroProps {
  patientName: string;
  healthScore: number;
  activePrograms: number;
  nextAppointment: string;
  primaryPhysician: string;
  status: string;
}

export default function JourneyHero({
  patientName,
  healthScore,
  activePrograms,
  nextAppointment,
  primaryPhysician,
  status,
}: JourneyHeroProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent p-6 sm:p-8 text-on-primary shadow-xl">
      {/* Decorative blobs */}
      <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-card/5 blur-xl" />
      <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-card/5 blur-xl" />
      <div className="absolute top-1/3 right-1/4 h-24 w-24 rounded-full bg-card/5 blur-lg" />

      <div className="relative">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-emerald-300 uppercase tracking-wider">Active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Welcome back, {patientName}
            </h1>
            <p className="mt-2 text-on-primary/70 text-sm max-w-lg leading-relaxed">
              Your care journey is progressing well. Here&apos;s your complete health overview and what&apos;s coming next.
            </p>
          </div>

          {/* Health score ring */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center">
              <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 96 96">
                <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="6" />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  fill="none"
                  stroke="rgba(255,255,255,0.9)"
                  strokeWidth="6"
                  strokeDasharray={2 * Math.PI * 40}
                  strokeDashoffset={2 * Math.PI * 40 * (1 - healthScore / 100)}
                  strokeLinecap="round"
                />
              </svg>
              <div className="text-center">
                <span className="text-2xl sm:text-3xl font-bold block leading-none">{healthScore}</span>
                <span className="text-[9px] font-medium uppercase tracking-wider text-on-primary/60">Score</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-xl bg-card/10 backdrop-blur-sm p-3 sm:p-4">
            <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Status</p>
            <p className="mt-1 text-sm font-semibold">{status}</p>
          </div>
          <div className="rounded-xl bg-card/10 backdrop-blur-sm p-3 sm:p-4">
            <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Active Programs</p>
            <p className="mt-1 text-sm font-semibold">{activePrograms} programs</p>
          </div>
          <div className="rounded-xl bg-card/10 backdrop-blur-sm p-3 sm:p-4">
            <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Next Appointment</p>
            <p className="mt-1 text-sm font-semibold truncate">{nextAppointment}</p>
          </div>
          <div className="rounded-xl bg-card/10 backdrop-blur-sm p-3 sm:p-4">
            <p className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">Primary Physician</p>
            <p className="mt-1 text-sm font-semibold truncate">{primaryPhysician}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
