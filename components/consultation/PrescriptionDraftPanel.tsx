"use client";

import { useCallback, useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  getPrescriptionDraft,
  savePrescriptionDraft,
  type PrescriptionItem,
} from "@/services/prescriptionDraft";

type Props = {
  appointmentId: string;
};

function emptyMedicine(): PrescriptionItem {
  return {
    medicine_name: "",
    dosage: "",
    frequency: "",
    duration_days: "",
    instructions: "",
  };
}

export default function PrescriptionDraftPanel({ appointmentId }: Props) {
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<PrescriptionItem[]>([emptyMedicine()]);

  const [prescriptionId, setPrescriptionId] = useState<number | null>(null);
  const [prescriptionNo, setPrescriptionNo] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadDraft = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getPrescriptionDraft(appointmentId);
      const draft = result.prescription;

      if (draft) {
        setPrescriptionId(draft.id);
        setPrescriptionNo(draft.prescription_no);
        setDiagnosis(draft.diagnosis || "");
        setNotes(draft.notes || "");
        setItems(
          result.items.length
            ? result.items.map((item) => ({
                ...item,
                dosage: item.dosage || "",
                frequency: item.frequency || "",
                duration_days:
                  item.duration_days == null ? "" : String(item.duration_days),
                instructions: item.instructions || "",
              }))
            : [emptyMedicine()],
        );
      }
    } catch (err: any) {
      setError(err?.message || "Unable to load the prescription draft.");
    } finally {
      setLoading(false);
    }
  }, [appointmentId]);

  useEffect(() => {
    void loadDraft();
  }, [loadDraft]);

  const updateMedicine = (
    index: number,
    field: keyof PrescriptionItem,
    value: string,
  ) => {
    setItems((current) =>
      current.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    );
  };

  const addMedicine = () => {
    setItems((current) => [...current, emptyMedicine()]);
  };

  const removeMedicine = (index: number) => {
    setItems((current) => current.filter((_, i) => i !== index));
  };

  const saveDraft = async () => {
    if (saving || loading) return;

    const hasIncompleteMedicine = items.some(
      (item) =>
        item.medicine_name.trim() &&
        item.duration_days.trim() &&
        (!Number.isInteger(Number(item.duration_days)) ||
          Number(item.duration_days) < 1 ||
          Number(item.duration_days) > 3650),
    );

    if (hasIncompleteMedicine) {
      setError("Medicine duration must be a whole number from 1 to 3650 days.");
      return;
    }

    const incompleteName = items.some(
      (item) =>
        !item.medicine_name.trim() &&
        (item.dosage.trim() ||
          item.frequency.trim() ||
          item.duration_days.trim() ||
          item.instructions.trim()),
    );

    if (incompleteName) {
      setError("Enter a medicine name or remove the empty medicine row.");
      return;
    }

    const validItems = items
      .filter((item) => item.medicine_name.trim())
      .map((item) => ({
        ...item,
        medicine_name: item.medicine_name.trim(),
        dosage: item.dosage.trim(),
        frequency: item.frequency.trim(),
        duration_days: item.duration_days.trim(),
        instructions: item.instructions.trim(),
      }));

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const result = await savePrescriptionDraft(appointmentId, {
        diagnosis,
        notes,
        items: validItems,
      });

      setPrescriptionId(result.id);
      setPrescriptionNo(result.prescription_no);
      setMessage("Draft saved successfully.");

      await Swal.fire({
        title: "Draft saved",
        text: "The prescription has been saved but has not been finalized or emailed.",
        icon: "success",
        confirmButtonText: "Continue",
        customClass: {
          popup: "rounded-3xl",
          confirmButton:
            "rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white",
        },
        buttonsStyling: false,
      });
    } catch (err: any) {
      setError(err?.message || "Unable to save the prescription draft.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  if (loading) {
    return (
      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-sm text-slate-500">Loading prescription draft…</p>
      </section>
    );
  }

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl bg-white text-slate-900">
      {/* FIXED HEADER */}
      <div className="shrink-0 border-b border-slate-100 bg-white px-4 py-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600">
              Clinical workspace
            </p>

            <h2 className="mt-1 text-lg font-bold text-slate-900">
              Prescription
            </h2>
          </div>

          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800">
            Draft · Not issued
          </span>
        </div>

        {prescriptionId !== null && (
          <p className="mt-2 text-xs text-slate-500">
            Reference: {prescriptionNo}
          </p>
        )}
      </div>

      {/* SCROLLABLE CONTENT */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {message && (
          <p role="status" className="mt-3 text-sm text-emerald-700">
            {message}
          </p>
        )}

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">
              Diagnosis / clinical assessment
            </span>
            <textarea
              value={diagnosis}
              onChange={(event) => setDiagnosis(event.target.value)}
              maxLength={10000}
              rows={4}
              className={inputClass}
              placeholder="Enter clinical assessment"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">
              Consultation notes
            </span>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              maxLength={10000}
              rows={4}
              className={inputClass}
              placeholder="Relevant notes and advice"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-semibold">Medicines</h3>

          <button
            type="button"
            onClick={addMedicine}
            className="rounded-xl border border-blue-200 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
          >
            + Add medicine
          </button>
        </div>

        <div className="mt-3 space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold">
                  Medicine {index + 1}
                </span>

                <button
                  type="button"
                  onClick={() => removeMedicine(index)}
                  className="text-xs font-semibold text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <label className="block sm:col-span-2 lg:col-span-3">
                  <span className="mb-1 block text-xs font-medium text-slate-600">
                    Medicine name *
                  </span>
                  <input
                    value={item.medicine_name}
                    onChange={(event) =>
                      updateMedicine(index, "medicine_name", event.target.value)
                    }
                    maxLength={150}
                    className={inputClass}
                    placeholder="Medicine name"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-slate-600">
                    Dosage
                  </span>
                  <input
                    value={item.dosage}
                    onChange={(event) =>
                      updateMedicine(index, "dosage", event.target.value)
                    }
                    maxLength={50}
                    className={inputClass}
                    placeholder="e.g. 1 tablet"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-slate-600">
                    Frequency
                  </span>
                  <input
                    value={item.frequency}
                    onChange={(event) =>
                      updateMedicine(index, "frequency", event.target.value)
                    }
                    maxLength={50}
                    className={inputClass}
                    placeholder="e.g. Twice daily"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-slate-600">
                    Duration (days)
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={3650}
                    step={1}
                    value={item.duration_days}
                    onChange={(event) =>
                      updateMedicine(index, "duration_days", event.target.value)
                    }
                    className={inputClass}
                    placeholder="Number of days"
                  />
                </label>

                <label className="block sm:col-span-2 lg:col-span-3">
                  <span className="mb-1 block text-xs font-medium text-slate-600">
                    Instructions
                  </span>
                  <input
                    value={item.instructions}
                    onChange={(event) =>
                      updateMedicine(index, "instructions", event.target.value)
                    }
                    maxLength={255}
                    className={inputClass}
                    placeholder="Additional instructions"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="shrink-0 border-t border-slate-100 bg-white p-4 shadow-[0_-5px_15px_rgba(15,23,42,0.04)]">
        <p className="mb-3 text-[11px] text-slate-500">
          Saving does not issue the prescription or send an email.
        </p>

        <button
          type="button"
          disabled={saving || loading}
          onClick={saveDraft}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save prescription draft"}
        </button>
      </div>
    </section>
  );
}
