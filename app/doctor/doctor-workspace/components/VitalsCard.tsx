import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDroplet, faHeartPulse, faTemperatureHalf, faWeightScale } from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../../../utils/cn";
import { ActionButton } from "./ActionButton";
import { SectionTitle } from "./SectionTitle";
import type { StatusTone, Vital } from "../types";

const vitalTone: Record<StatusTone, string> = {
  green: "text-[#15803D] bg-[#22C55E]/10 border-[#22C55E]/20",
  amber: "text-[#B45309] bg-[#F59E0B]/10 border-[#F59E0B]/20",
  red: "text-[#B91C1C] bg-[#EF4444]/10 border-[#EF4444]/20",
  blue: "text-[#0E7490] bg-[#06B6D4]/10 border-[#06B6D4]/20",
  slate: "text-slate-700 bg-slate-50 border-slate-100",
  violet: "text-[#1D4ED8] bg-[#2563EB]/10 border-[#2563EB]/20",
};

const vitalIcon = (label: string) => {
  if (label.includes("BP") || label.includes("Heart")) return faHeartPulse;
  if (label.includes("Oxygen")) return faDroplet;
  if (label.includes("Weight")) return faWeightScale;
  return faTemperatureHalf;
};

export function VitalsCard({ vitals }: { vitals: Vital[] }) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div>
        <SectionTitle
          icon={faHeartPulse}
          title="Vitals snapshot"
          description="Captured 10:18 AM"
          action={<ActionButton icon={faHeartPulse} variant="ghost" className="px-2 py-1.5">Update</ActionButton>}
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 2xl:grid-cols-3">
        {vitals.map((vital) => (
          <div key={vital.label} className={cn("rounded-xl border px-3 py-2 shadow-[0_4px_12px_rgba(15,23,42,0.03)]", vitalTone[vital.tone])}>
            <p className="flex items-center gap-1.5 text-[11px] font-medium opacity-80">
              <FontAwesomeIcon icon={vitalIcon(vital.label)} className="h-3 w-3" />
              {vital.label}
            </p>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-lg font-semibold tracking-tight">{vital.value}</span>
              {vital.unit ? <span className="text-[11px] font-medium opacity-70">{vital.unit}</span> : null}
            </div>
            <p className="mt-1 text-[11px] opacity-70">{vital.trend}</p>
          </div>
        ))}
      </div>
    </section>
  );
}