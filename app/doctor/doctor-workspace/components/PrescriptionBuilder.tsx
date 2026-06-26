"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRotateRight,
  faCapsules,
  faPills,
  faPrescriptionBottleMedical,
} from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ActionButton } from "./ActionButton";
import { SectionTitle } from "./SectionTitle";
import { EmptyState } from "./SkeletonStates";
import type { PrescriptionRow } from "../types";

type PrescriptionTemplate = {
  label: string;
  rows: Omit<PrescriptionRow, "id">[];
};

type PrescriptionBuilderProps = {
  initialRows: PrescriptionRow[];
  medicationOptions: string[];
  templates: PrescriptionTemplate[];
};

const cellInputClass =
  "h-9 w-full min-w-0 rounded-md border border-transparent bg-transparent px-2 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-[#E2E8F0] hover:bg-white focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/10";

const emptyRow = (): PrescriptionRow => ({
  id: `rx-${Date.now()}-${Math.random().toString(16).slice(2)}`,
  medicine: "",
  dosage: "",
  frequency: "",
  duration: "",
  instructions: "",
});

export function PrescriptionBuilder({ initialRows, medicationOptions, templates }: PrescriptionBuilderProps) {
  const [rows, setRows] = useState<PrescriptionRow[]>(initialRows);
  const [search, setSearch] = useState("");

  const filteredMedication = useMemo(
    () => medicationOptions.filter((option) => option.toLowerCase().includes(search.toLowerCase())).slice(0, 4),
    [medicationOptions, search],
  );

  const updateRow = (id: string, key: keyof Omit<PrescriptionRow, "id">, value: string) => {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [key]: value } : row)));
  };

  const applyTemplate = (template: PrescriptionTemplate) => {
    setRows(
      template.rows.map((row) => ({
        ...row,
        id: `rx-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      })),
    );
  };

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="border-b border-slate-100 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <SectionTitle icon={faPrescriptionBottleMedical} title="Prescription workspace" description="Spreadsheet-style prescribing with reusable templates." />
          <ActionButton icon={faCapsules} variant="primary" onClick={() => setRows((current) => [...current, emptyRow()])}>
            Add row
          </ActionButton>
        </div>

        <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
          <label className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            <FontAwesomeIcon icon={faPills} className="h-3 w-3 text-[#2563EB]" />
            Medication search
          </label>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search medication to add"
            className="mt-2 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
          />
          {search ? (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {filteredMedication.map((medicine) => (
                <motion.button
                  key={medicine}
                  type="button"
                  onClick={() => {
                    setRows((current) => [...current, { ...emptyRow(), medicine }]);
                    setSearch("");
                  }}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-full border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#64748B] transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <FontAwesomeIcon icon={faCapsules} className="mr-1 h-3 w-3 text-[#2563EB]" />
                  {medicine}
                </motion.button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {templates.map((template) => (
            <motion.button
              key={template.label}
              type="button"
              onClick={() => applyTemplate(template)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="rounded-full border border-[#E2E8F0] px-2.5 py-1 text-[11px] font-medium text-[#64748B] transition hover:border-slate-300 hover:bg-slate-50"
            >
              <FontAwesomeIcon icon={faArrowRotateRight} className="mr-1 h-3 w-3 text-[#2563EB]" />
              {template.label}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto p-3">
        {rows.length ? (
          <table className="min-w-[760px] table-fixed border-separate border-spacing-y-1 text-left">
            <thead>
              <tr className="text-[11px] uppercase tracking-[0.12em] text-slate-400">
                <th className="w-[19%] px-2 py-2 font-semibold">Medicine</th>
                <th className="w-[14%] px-2 py-2 font-semibold">Dosage</th>
                <th className="w-[17%] px-2 py-2 font-semibold">Frequency</th>
                <th className="w-[14%] px-2 py-2 font-semibold">Duration</th>
                <th className="w-[28%] px-2 py-2 font-semibold">Instructions</th>
                <th className="w-[8%] px-2 py-2 font-semibold"> </th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {rows.map((row) => (
                  <motion.tr
                    key={row.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="group"
                  >
                    <td className="rounded-l-xl border-y border-l border-[#E2E8F0] bg-[#F8FAFC]">
                      <input value={row.medicine} onChange={(event) => updateRow(row.id, "medicine", event.target.value)} className={cellInputClass} placeholder="Medicine" list="medication-options" />
                    </td>
                    <td className="border-y border-[#E2E8F0] bg-[#F8FAFC]">
                      <input value={row.dosage} onChange={(event) => updateRow(row.id, "dosage", event.target.value)} className={cellInputClass} placeholder="500 mg" />
                    </td>
                    <td className="border-y border-[#E2E8F0] bg-[#F8FAFC]">
                      <input value={row.frequency} onChange={(event) => updateRow(row.id, "frequency", event.target.value)} className={cellInputClass} placeholder="Once daily" />
                    </td>
                    <td className="border-y border-[#E2E8F0] bg-[#F8FAFC]">
                      <input value={row.duration} onChange={(event) => updateRow(row.id, "duration", event.target.value)} className={cellInputClass} placeholder="30 days" />
                    </td>
                    <td className="border-y border-[#E2E8F0] bg-[#F8FAFC]">
                      <input value={row.instructions} onChange={(event) => updateRow(row.id, "instructions", event.target.value)} className={cellInputClass} placeholder="With food" />
                    </td>
                    <td className="rounded-r-xl border-y border-r border-[#E2E8F0] bg-[#F8FAFC] pr-1">
                      <motion.button
                        type="button"
                        onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-md px-2 py-1.5 text-xs font-medium text-slate-400 transition hover:bg-white hover:text-rose-600"
                      >
                        <FontAwesomeIcon icon={faPills} className="mr-1 h-3 w-3" />
                        Remove
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        ) : (
          <EmptyState title="No prescriptions added" description="Add a medication row or apply a template to start building the prescription." />
        )}
        <datalist id="medication-options">
          {medicationOptions.map((option) => (
            <option key={option} value={option} />
          ))}
        </datalist>
      </div>

      <div className="border-t border-slate-100 p-4">
        <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
          <FontAwesomeIcon icon={faPrescriptionBottleMedical} className="h-3 w-3 text-[#2563EB]" />
          Prescription preview
        </h3>
        {rows.length ? (
          <div className="mt-3 space-y-2">
            {rows.map((row, index) => (
              <div key={row.id} className="rounded-xl bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600">
                <span className="font-semibold text-slate-900">
                  {index + 1}. {row.medicine || "Medication"}
                </span>{" "}
                {row.dosage || "dose"}, {row.frequency || "frequency"}, {row.duration || "duration"}. {row.instructions || "Instructions pending."}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-xs text-slate-500">Preview appears after a prescription row is added.</p>
        )}
      </div>
    </section>
  );
}