"use client";

interface DoctorSummaryCardProps {
  name: string;
  specialty: string;
  experience: string;
  education?: string;
  phone?: string;
  email?: string;
}

export default function DoctorSummaryCard({
  name,
  specialty,
  experience,
  education,
  phone,
  email,
}: DoctorSummaryCardProps) {
  const initials = name.split(" ").map((s) => s[0]).join("");
  return (
    <div className="rounded-2xl border border-border bg-card p-3 hover:shadow-lg transition-all duration-200">
      <div className="flex flex-column items-start gap-4">
        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-on-primary text-xl font-bold shadow-md">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-lg font-semibold text-text-primary">{name}</p>
          <p className="text-sm text-primary font-medium">{specialty}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Experience</p>
              <p className="text-xs font-medium text-text-primary">{experience}</p>
            </div>
            {education && (
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Education</p>
                <p className="text-xs font-medium text-text-primary">{education}</p>
              </div>
            )}
          </div>
          {(phone || email) && (
            <div className="mt-3 flex flex-wrap gap-3 pt-3 border-t border-surface-subtle">
              {phone && (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-text-muted">📞</span>
                  <span className="text-xs text-text-primary">{phone}</span>
                </div>
              )}
              {email && (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-text-muted">✉</span>
                  <span className="text-xs text-text-primary">{email}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
