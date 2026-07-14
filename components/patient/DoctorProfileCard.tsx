"use client";

interface DoctorProfileCardProps {
  name: string;
  specialty: string;
  credentials: string;
  experience: string;
  availability: string;
  rating: number;
  patientsTreated: string;
}

export default function DoctorProfileCard({
  name, specialty, credentials, experience, availability, rating, patientsTreated,
}: DoctorProfileCardProps) {
  const initials = name.split(" ").map((s) => s[0]).join("");
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl">
      <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-card/5" />
      <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-card/5" />
      <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-3xl bg-card/15 text-3xl font-bold shadow-lg ring-4 ring-white/10">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">{credentials}</span>
            <span className="flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-400/30">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {availability}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{name}</h1>
          <p className="text-on-primary/80 text-sm mt-1">{specialty} · {experience}</p>
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1">
              <span className="text-amber-400 text-sm">★</span>
              <span className="text-sm font-semibold">{rating.toFixed(1)}</span>
            </div>
            <span className="text-on-primary/40">|</span>
            <span className="text-xs text-on-primary/70">{patientsTreated} patients treated</span>
          </div>
        </div>
      </div>
    </div>
  );
}
