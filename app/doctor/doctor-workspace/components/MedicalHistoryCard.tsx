"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation, faClipboardList, faFileMedical, faNotesMedical } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SectionTitle } from "./SectionTitle";
import { EmptyState } from "./SkeletonStates";
import type { MedicalHistory } from "../types";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

type MedicalHistoryCardProps = {
  history: MedicalHistory;
};

function HistoryGroup({ title, items, empty, icon }: { title: string; items: string[]; empty: string; icon: IconDefinition }) {
  const [isOpen, setIsOpen] = useState(items.length > 0);

  return (
    <div className="border-t border-slate-100 py-3 first:border-t-0 first:pt-0 last:pb-0">
      <button type="button" onClick={() => setIsOpen((current) => !current)} className="flex w-full items-center justify-between gap-3 text-left">
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          <FontAwesomeIcon icon={icon} className="h-3 w-3 text-[#2563EB]" />
          {title}
        </span>
        <span className="text-[11px] font-medium text-[#64748B]">{items.length} item{items.length === 1 ? "" : "s"}</span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            {items.length ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {items.map((item,index) => (
                  <span key={`${item}-${index}`} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                    {item}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-[#64748B]">{empty}</p>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function MedicalHistoryCard({ history }: MedicalHistoryCardProps) {
  const hasHistory = Object.values(history).some((items) => items.length > 0);

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="mb-4">
        <SectionTitle icon={faNotesMedical} title="Medical history" description="Longitudinal risks that should stay visible while prescribing." />
      </div>
      {hasHistory ? (
        <div>
          <HistoryGroup title="Chronic conditions" items={history.chronicConditions} empty="No chronic conditions recorded." icon={faNotesMedical} />
          <HistoryGroup title="Surgeries" items={history.surgeries} empty="No surgeries recorded." icon={faFileMedical} />
          <HistoryGroup title="Allergies" items={history.allergies} empty="No allergies recorded." icon={faCircleExclamation} />
          <HistoryGroup title="Family history" items={history.familyHistory} empty="No family history recorded." icon={faClipboardList} />
        </div>
      ) : (
        <EmptyState title="No history recorded" description="Clinical history will appear here when added to the patient chart." />
      )}
    </section>
  );
}