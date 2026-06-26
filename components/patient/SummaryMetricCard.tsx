"use client";

import React, { type ReactNode } from "react";

/**
 * Unified summary metric card — replaces FinancialSummaryCard,
 * CommunicationSummaryCard, AppointmentMetricCard, DoctorStatsCard,
 * and inline metric patterns across all pages.
 */
interface SummaryMetricCardProps {
  label: string;
  value: string | number;
  icon: string | ReactNode;
  color?: string;
  trend?: string;
  labelStyle?: "xs" | "tiny";
  valueSize?: "lg" | "xl" | "2xl";
  iconBg?: string;
  className?: string;
}

export default function SummaryMetricCard({
  label,
  value,
  icon,
  color,
  trend,
  labelStyle = "tiny",
  valueSize = "2xl",
  iconBg,
  className = "",
}: SummaryMetricCardProps) {
  const valueSizes = { lg: "text-lg", xl: "text-xl", "2xl": "text-2xl" };
  const labelStyles = {
    xs: "text-xs font-medium uppercase tracking-wider",
    tiny: "text-[10px] uppercase tracking-wider",
  };

  return (
    <div className={`rounded-xl border border-[#eef2f6] bg-white p-4 ${className}`}>
      <div className="flex items-center gap-3">
        {iconBg || React.isValidElement(icon) ? (
          <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${iconBg || "bg-[#f0f4f9]"}`}>
            {typeof icon === "string" ? <i className={`${icon} text-lg text-[#1543a0]`}></i> : icon}
          </div>
        ) : typeof icon === "string" ? (
          <span className={`text-xl flex-shrink-0 ${icon}`}></span>
        ) : (
          icon
        )}
        <div className="flex-1 min-w-0">
          <p className={`${valueSizes[valueSize]} font-bold ${color || "text-[#1a2a3a]"}`}>{value}</p>
          <p className={`${labelStyles[labelStyle]} text-[#6b7f94]`}>{label}</p>
        </div>
      </div>
      {trend && <p className="text-[10px] text-emerald-600 mt-1">{trend}</p>}
    </div>
  );
}
