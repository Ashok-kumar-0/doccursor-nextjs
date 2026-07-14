"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboardCheck, faFloppyDisk, faPenToSquare, faStethoscope } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { saveConsultation } from "../api";
import { ActionButton } from "./ActionButton";
import { DiagnosisTags } from "./DiagnosisTags";
import { SectionTitle } from "./SectionTitle";
import { StatusBadge } from "./StatusBadge";
import type { Consultation } from "../types";

type ConsultationEditorProps = {
  appointmentId: string | number;
  initialConsultation: Consultation;
  diagnosisSuggestions: string[];
};

const fieldClass =
  "w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10";

const capitalize = (value: string) => (value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : value);

export function ConsultationEditor({ appointmentId, initialConsultation, diagnosisSuggestions }: ConsultationEditorProps) {
  const [symptoms, setSymptoms] = useState({
    chiefComplaint: initialConsultation.chiefComplaint,
    onset: initialConsultation.onset,
    severity: capitalize(initialConsultation.severity) || "Moderate",
  });
  const [notes, setNotes] = useState(initialConsultation.notes);
  const [diagnoses, setDiagnoses] = useState(initialConsultation.diagnoses ?? []);
  const [saveState, setSaveState] = useState("Saved");
  const [focusMode, setFocusMode] = useState(false);
  const isFirstRun = useRef(true);

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }

    setSaveState("Saving...");
    const timeout = window.setTimeout(() => {
      saveConsultation(appointmentId, {
        chiefComplaint: symptoms.chiefComplaint,
        onset: symptoms.onset,
        severity: symptoms.severity as "Mild" | "Moderate" | "Severe",
        notes,
        diagnoses,
      })
        .then(() => setSaveState("Saved just now"))
        .catch(() => setSaveState("Save failed \u2014 will retry on next edit"));
    }, 700);
    return () => window.clearTimeout(timeout);
  }, [appointmentId, symptoms, notes, diagnoses]);

  const assessmentSummary = useMemo(
    () => [
      { label: "Primary issue", value: symptoms.chiefComplaint || "Not specified" },
      { label: "Working diagnosis", value: diagnoses.join(", ") || "Pending" },
      { label: "Clinical risk", value: "Elevated A1C with uncontrolled BP, no acute red flags documented" },
    ],
    [diagnoses, symptoms.chiefComplaint],
  );

  return (
    <div className="space-y-4">
      <motion.section
        className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <SectionTitle icon={faStethoscope} title="Current consultation" description="Follow-up care plan" />
          <div className="flex flex-wrap gap-2">
            <StatusBadge label="In person" tone="blue" icon={faStethoscope} />
            <StatusBadge label="Checked in" tone="green" pulse icon={faClipboardCheck} />
            <StatusBadge label="34 min" tone="slate" icon={faPenToSquare} />
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <label className="block">
            <span className="text-xs font-medium text-slate-600">Symptoms</span>
            <input
              value={symptoms.chiefComplaint}
              onChange={(event) => setSymptoms((current) => ({ ...current, chiefComplaint: event.target.value }))}
              className={`${fieldClass} mt-1.5`}
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-slate-600">Onset</span>
            <input
              value={symptoms.onset}
              onChange={(event) => setSymptoms((current) => ({ ...current, onset: event.target.value }))}
              className={`${fieldClass} mt-1.5`}
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-slate-600">Severity</span>
            <select
              value={symptoms.severity}
              onChange={(event) => setSymptoms((current) => ({ ...current, severity: event.target.value }))}
              className={`${fieldClass} mt-1.5`}
            >
              <option>Mild</option>
              <option>Moderate</option>
              <option>Severe</option>
            </select>
          </label>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600" htmlFor="clinical-notes">
              <FontAwesomeIcon icon={faPenToSquare} className="h-3.5 w-3.5 text-[#2563EB]" />
              Clinical notes
            </label>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#64748B]">
                <FontAwesomeIcon icon={faFloppyDisk} className="h-3 w-3 text-[#22C55E]" />
                {saveState}
              </span>
              <ActionButton icon={faPenToSquare} variant="ghost" className="px-2 py-1.5" onClick={() => setFocusMode((current) => !current)}>
                {focusMode ? "Exit focus" : "Focus"}
              </ActionButton>
            </div>
          </div>
          <motion.div
            layout
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 shadow-inner focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-[#2563EB]/10"
            transition={{ duration: 0.25 }}
          >
            <div className={focusMode ? "hidden" : "flex flex-wrap gap-1 border-b border-slate-200/80 px-1 pb-2"}>
              {["No acute distress", "Medication counseling", "Review labs"].map((template) => (
                <motion.button
                  key={template}
                  type="button"
                  onClick={() => setNotes((current) => `${current}\n${template}.`)}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-md px-2 py-1 text-[11px] font-medium text-slate-500 transition hover:bg-white hover:text-slate-900"
                >
                  <FontAwesomeIcon icon={faClipboardCheck} className="mr-1.5 h-3 w-3 text-[#2563EB]" />
                  {template}
                </motion.button>
              ))}
            </div>
            <textarea
              id="clinical-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              className={focusMode ? "min-h-[360px] w-full resize-none bg-transparent p-4 text-sm leading-7 text-slate-800 outline-none placeholder:text-slate-400" : "min-h-44 w-full resize-none bg-transparent p-3 text-sm leading-6 text-slate-800 outline-none placeholder:text-slate-400"}
              placeholder="Start typing clinical notes..."
            />
          </motion.div>
        </div>
      </motion.section>

      <DiagnosisTags selected={diagnoses} suggestions={diagnosisSuggestions} onChange={setDiagnoses} />

      <motion.section
        className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.05 }}
      >
        <SectionTitle icon={faClipboardCheck} title="Assessment summary" />
        <div className="mt-3 divide-y divide-slate-100">
          {assessmentSummary.map((item) => (
            <div key={item.label} className="grid gap-2 py-3 first:pt-0 last:pb-0 sm:grid-cols-[150px_1fr]">
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="text-sm leading-6 text-slate-800">{item.value}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}