"use client";

import EmptyState from "./EmptyState";

interface NoWellnessStateProps {
  className?: string;
  variant?: "wellness" | "nutrition" | "fitness" | "sleep" | "goals";
}

export default function NoWellnessState({ className, variant = "wellness" }: NoWellnessStateProps) {
  const config: Record<string, { icon: string; title: string; description: string; educational?: string; actionLabel?: string; href?: string }> = {
    wellness: {
      icon: "🌿",
      title: "Start your wellness journey",
      description: "Track your fitness, nutrition, sleep, and health goals. Your wellness dashboard will populate as you log activities.",
      educational: "Wellness tracking helps you understand patterns in your daily habits and their impact on your overall health.",
      actionLabel: "Set Health Goal",
      href: "/patient/goals",
    },
    nutrition: {
      icon: "🥗",
      title: "No meals logged yet",
      description: "Start tracking your nutrition by logging your meals. Monitor calories, hydration, and dietary goals.",
      actionLabel: "Log Meal",
      href: "/patient/nutrition",
    },
    fitness: {
      icon: "🏃",
      title: "No workouts recorded",
      description: "Begin tracking your physical activity. Log workouts, monitor steps, and track your fitness progress.",
      actionLabel: "Log Workout",
      href: "/patient/fitness",
    },
    sleep: {
      icon: "😴",
      title: "No sleep data yet",
      description: "Start tracking your sleep patterns. Consistent sleep tracking reveals insights about your rest quality.",
      actionLabel: "Log Sleep",
      href: "/patient/sleep",
    },
    goals: {
      icon: "🎯",
      title: "No health goals set",
      description: "Set health goals to track your progress. Whether it's weight, fitness, or wellness — goals keep you motivated.",
      educational: "Setting measurable health goals increases your chances of achieving lasting lifestyle improvements.",
      actionLabel: "Create Goal",
      href: "/patient/goals",
    },
  };

  const c = config[variant];

  return (
    <EmptyState
      icon={c.icon}
      title={c.title}
      description={c.description}
      educational={c.educational}
      actions={c.actionLabel ? [{ label: c.actionLabel, href: c.href! }] : undefined}
      className={className}
    />
  );
}
