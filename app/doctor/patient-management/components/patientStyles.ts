import type { RiskLevel } from "../types";

export const riskToneClasses: Record<RiskLevel, string> = {
  "Low Risk": "bg-[#22C55E]/10 text-[#15803D] ring-[#22C55E]/20",
  "Medium Risk": "bg-[#F59E0B]/10 text-[#B45309] ring-[#F59E0B]/20",
  "High Risk": "bg-[#EF4444]/10 text-[#B91C1C] ring-[#EF4444]/20",
  Critical: "bg-[#EF4444]/15 text-[#991B1B] ring-[#EF4444]/30",
};

export const riskDotClasses: Record<RiskLevel, string> = {
  "Low Risk": "bg-[#22C55E]",
  "Medium Risk": "bg-[#F59E0B]",
  "High Risk": "bg-[#EF4444]",
  Critical: "bg-[#EF4444]",
};