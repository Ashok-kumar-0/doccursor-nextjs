"use client";

import SummaryMetricCard from "./SummaryMetricCard";

interface FinancialSummaryCardProps {
  label: string;
  value: string;
  icon: string;
  color?: string;
  trend?: string;
}

export default function FinancialSummaryCard({ label, value, icon, color, trend }: FinancialSummaryCardProps) {
  return (
    <SummaryMetricCard
      label={label}
      value={value}
      icon={icon}
      color={color}
      trend={trend}
      valueSize="xl"
      iconBg="bg-[#f0f4f9]"
    />
  );
}
