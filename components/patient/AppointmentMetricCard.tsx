"use client";

import SummaryMetricCard from "./SummaryMetricCard";

interface AppointmentMetricCardProps {
  label: string;
  value: string | number;
  icon: string;
  color: string;
}

export default function AppointmentMetricCard({ label, value, icon, color }: AppointmentMetricCardProps) {
  return (
    <SummaryMetricCard
      label={label}
      value={value}
      icon={icon}
      iconBg={color}
      labelStyle="tiny"
      valueSize="2xl"
    />
  );
}
