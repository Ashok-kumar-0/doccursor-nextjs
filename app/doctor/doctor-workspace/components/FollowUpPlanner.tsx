"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRotateRight, faBell, faCalendarCheck, faFloppyDisk } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useState } from "react";
import { saveFollowUp } from "../api";
import { ActionButton } from "./ActionButton";
import { SectionTitle } from "./SectionTitle";
import type { FollowUpPlan } from "../types";

type FollowUpPlannerProps = {
  appointmentId: string | number;
  initialPlan: FollowUpPlan;
  availableTests: string[];
};

export function FollowUpPlanner({ appointmentId, initialPlan, availableTests }: FollowUpPlannerProps) {
  const [plan, setPlan] = useState({ ...initialPlan, date: initialPlan.date ?? "" });
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const toggleTest = (test: string) => {
    setPlan((current) => ({
      ...current,
      tests: current.tests.includes(test) ? current.tests.filter((item) => item !== test) : [...current.tests, test],
    }));
  };

  const handleSave = async () => {
    if (isSaving) return;
    if (!plan.date) {
      setStatusMessage("Pick a follow-up date first");
      return;
    }
    setIsSaving(true);
    setStatusMessage(null);
    try {
      await saveFollowUp(appointmentId, { date: plan.date, tests: plan.tests, notes: plan.notes });
      setStatusMessage("Follow-up plan saved");
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : "Failed to save follow-up plan");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <motion.section
      className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: 0.08 }}
    >
      <SectionTitle
        icon={faCalendarCheck}
        title="Follow-up planning"
        description="Turn the consultation into next actions before the doctor signs."
        action={
          <ActionButton icon={faFloppyDisk} variant="ghost" className="px-2 py-1.5" onClick={handleSave}>
            {isSaving ? "Saving..." : "Save"}
          </ActionButton>
        }
      />
      {statusMessage ? <p className="mt-2 text-[11px] font-medium text-[#64748B]">{statusMessage}</p> : null}

      <label className="mt-4 block">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
          <FontAwesomeIcon icon={faCalendarCheck} className="h-3.5 w-3.5 text-[#2563EB]" />
          Follow-up date
        </span>
        <input
          type="date"
          value={plan.date}
          onChange={(event) => setPlan((current) => ({ ...current, date: event.target.value }))}
          className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
        />
      </label>

      <div className="mt-4">
        <p className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
          <FontAwesomeIcon icon={faArrowRotateRight} className="h-3.5 w-3.5 text-[#2563EB]" />
          Recommended tests
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {availableTests.map((test) => {
            const isSelected = plan.tests.includes(test);
            return (
              <motion.button
                key={test}
                type="button"
                onClick={() => toggleTest(test)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className={
                  isSelected
                    ? "rounded-full bg-[#0F172A] px-2.5 py-1 text-[11px] font-medium text-white shadow-sm transition hover:bg-slate-800"
                    : "rounded-full border border-[#E2E8F0] px-2.5 py-1 text-[11px] font-medium text-[#64748B] transition hover:border-slate-300 hover:bg-slate-50"
                }
              >
                <FontAwesomeIcon icon={faBell} className="mr-1 h-3 w-3" />
                {test}
              </motion.button>
            );
          })}
        </div>
      </div>

      <label className="mt-4 block">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
          <FontAwesomeIcon icon={faBell} className="h-3.5 w-3.5 text-[#2563EB]" />
          Care notes
        </span>
        <textarea
          value={plan.notes}
          onChange={(event) => setPlan((current) => ({ ...current, notes: event.target.value }))}
          className="mt-1.5 min-h-28 w-full resize-none rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
        />
      </label>
    </motion.section>
  );
}