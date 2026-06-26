"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation, faClipboardList, faTag } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ActionButton } from "./ActionButton";
import { SectionTitle } from "./SectionTitle";

type DiagnosisTagsProps = {
  selected: string[];
  suggestions: string[];
  onChange: (diagnoses: string[]) => void;
};

export function DiagnosisTags({ selected, suggestions, onChange }: DiagnosisTagsProps) {
  const [draft, setDraft] = useState("");

  const addDiagnosis = (value: string) => {
    const next = value.trim();
    if (!next || selected.includes(next)) return;
    onChange([...selected, next]);
    setDraft("");
  };

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div>
        <SectionTitle icon={faCircleExclamation} title="Diagnosis" description="Tag confirmed or suspected problems as the encounter evolves." />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <AnimatePresence initial={false}>
          {selected.map((diagnosis) => (
            <motion.button
              key={diagnosis}
              type="button"
              onClick={() => onChange(selected.filter((item) => item !== diagnosis))}
              className="rounded-full bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-slate-800"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.2 }}
            >
              <FontAwesomeIcon icon={faTag} className="mr-1.5 h-3 w-3 text-slate-300" />
              {diagnosis} <span className="ml-1 text-slate-300">remove</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      <div className="mt-3 flex gap-2">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addDiagnosis(draft);
            }
          }}
          placeholder="Add diagnosis"
          className="min-w-0 flex-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
        />
        <ActionButton icon={faClipboardList} variant="primary" onClick={() => addDiagnosis(draft)}>
          Add
        </ActionButton>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {suggestions
          .filter((suggestion) => !selected.includes(suggestion))
          .slice(0, 5)
          .map((suggestion) => (
            <motion.button
              key={suggestion}
              type="button"
              onClick={() => addDiagnosis(suggestion)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="rounded-full border border-[#E2E8F0] px-2.5 py-1 text-[11px] font-medium text-[#64748B] transition hover:border-slate-300 hover:bg-slate-50"
            >
              <FontAwesomeIcon icon={faTag} className="mr-1 h-3 w-3 text-[#2563EB]" />
              {suggestion}
            </motion.button>
          ))}
      </div>
    </section>
  );
}