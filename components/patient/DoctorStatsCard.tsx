"use client";

import SummaryMetricCard from "./SummaryMetricCard";

interface DoctorStatsCardProps {
  label: string;
  value: string;
  icon: string;
}

export default function DoctorStatsCard({ label, value, icon }: DoctorStatsCardProps) {
  return (
    <SummaryMetricCard
      label={label}
      value={value}
      icon={icon}
      valueSize="lg"
      iconBg="bg-[#f0f4f9]"
    />
  );
}
