"use client";

import SummaryMetricCard from "./SummaryMetricCard";

interface CommunicationSummaryCardProps {
  label: string;
  value: string | number;
  icon: string;
  color?: string;
}

export default function CommunicationSummaryCard({ label, value, icon, color }: CommunicationSummaryCardProps) {
  return (
    <SummaryMetricCard
      label={label}
      value={value}
      icon={icon}
      color={color}
      valueSize="2xl"
      iconBg="bg-[#f0f4f9]"
    />
  );
}
