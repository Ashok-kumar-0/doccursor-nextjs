"use client";

import EmptyState from "./EmptyState";

interface NoAppointmentsStateProps {
  onBook?: () => void;
  className?: string;
  variant?: "upcoming" | "past" | "all";
}

export default function NoAppointmentsState({ onBook, className, variant = "all" }: NoAppointmentsStateProps) {
  const config: Record<string, { icon: string; title: string; description: string; educational?: string }> = {
    upcoming: {
      icon: "📅",
      title: "No upcoming appointments",
      description: "Stay proactive about your health. Schedule a consultation with your healthcare provider.",
      educational: "Regular check-ups help catch health issues early and keep your care plan on track.",
    },
    past: {
      icon: "📋",
      title: "No appointment history",
      description: "Completed consultations and visit records will appear here once you've had your first appointment.",
    },
    all: {
      icon: "📅",
      title: "No appointments found",
      description: "You don't have any appointments yet. Book a visit with your doctor to get started on your healthcare journey.",
      educational: "Annual physical exams, follow-ups, and specialist consultations can all be scheduled here.",
    },
  };

  const c = config[variant];

  return (
    <EmptyState
      icon={c.icon}
      title={c.title}
      description={c.description}
      educational={c.educational}
      actions={
        onBook
          ? [{ label: "Book Appointment", onClick: onBook }, { label: "Find Doctors", variant: "secondary", onClick: () => window.location.href = "/patient/doctors" }]
          : undefined
      }
      className={className}
    />
  );
}
