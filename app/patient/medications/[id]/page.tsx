"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { fetchPatientDetail } from "../../api";
import Link from "next/link";
import SectionCard from "@/components/patient/SectionCard";
import MedicationScheduleCard from "@/components/patient/MedicationScheduleCard";
import AdherenceCard from "@/components/patient/AdherenceCard";
import RefillAlertCard from "@/components/patient/RefillAlertCard";
import RelatedRecordCard from "@/components/patient/RelatedRecordCard";

const medData: Record<
  string,
  {
    name: string;
    purpose: string;
    status: string;
    doctor: string;
    dosage: string;
    frequency: string;
    route: string;
    duration: string;
    icon: string;
    instructions: string[];
    sideEffects: string[];
    schedule: {
      time: string;
      label: string;
      medications: { name: string; dosage: string; taken: boolean }[];
    }[];
    adherence: {
      label: string;
      percentage: number;
      taken: number;
      total: number;
      color: string;
    }[];
    refills: {
      medication: string;
      daysRemaining: number;
      dosage: string;
      urgency: "high" | "medium" | "low";
    }[];
  }
> = {
  "med-001": {
    name: "Metformin",
    purpose: "Type 2 Diabetes Management",
    status: "Active",
    doctor: "Dr. Sarah Chen",
    dosage: "500 mg",
    frequency: "Twice daily",
    route: "Oral",
    duration: "90 days",
    icon: "💊",
    instructions: [
      "Take one tablet with breakfast and one with dinner",
      "Swallow whole with a full glass of water — do not crush or chew",
      "Take with food to reduce gastrointestinal side effects",
      "Maintain consistent meal timing for optimal blood sugar control",
      "If a dose is missed, take it as soon as you remember unless it's close to your next dose — skip the missed dose in that case",
    ],
    sideEffects: [
      "Nausea or upset stomach (common in first 1-2 weeks, usually subsides)",
      "Diarrhea (common initially — take with food to minimize)",
      "Metallic taste in mouth (temporary)",
      "Vitamin B12 deficiency with long-term use (monitored annually)",
      "Lactic acidosis (rare — seek immediate help if experiencing muscle pain, weakness, or difficulty breathing)",
    ],
    schedule: [
      {
        time: "08",
        label: "Morning (8:00 AM)",
        medications: [{ name: "Metformin", dosage: "500 mg", taken: true }],
      },
      {
        time: "20",
        label: "Evening (8:00 PM)",
        medications: [{ name: "Metformin", dosage: "500 mg", taken: false }],
      },
    ],
    adherence: [
      {
        label: "This Week",
        percentage: 93,
        taken: 13,
        total: 14,
        color: "var(--color-primary)",
      },
      {
        label: "This Month",
        percentage: 88,
        taken: 53,
        total: 60,
        color: "var(--color-accent)",
      },
      {
        label: "Since Starting",
        percentage: 86,
        taken: 154,
        total: 180,
        color: "var(--color-text-muted)",
      },
    ],
    refills: [
      {
        medication: "Metformin 500 mg",
        daysRemaining: 40,
        dosage: "500 mg twice daily",
        urgency: "low",
      },
    ],
  },
};

const defaultMed = medData["med-001"];

export default function MedicationDetail() {
  const params = useParams();
  const id = params.id as string;
  const [med, setMed] = useState(defaultMed);

  useEffect(() => {
    let active = true;
    fetchPatientDetail<typeof defaultMed>("medications", id)
      .then((data) => {
        if (active && data) setMed((current) => ({ ...current, ...data }));
      })
      .catch((error) =>
        console.error("Failed to load medications detail", error),
      );
    return () => {
      active = false;
    };
  }, [id]);

  type AdherenceDate = {
    date: number;
    taken: boolean | null;
  };

  const adherenceDates: AdherenceDate[] = [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <Link
        href="/patient/medications"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"
      >
        <span>←</span>
        <span>Back to Medications</span>
      </Link>

      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 sm:p-8 text-on-primary shadow-xl mb-6">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-card/5" />
        <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-card/5" />
        <div className="relative">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-card/15 text-2xl">
              {med.icon}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-medium uppercase tracking-wider text-on-primary/60">
                  {med.route}
                </span>
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-400/30">
                  {med.status}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
                {med.name}
              </h1>
              <p className="mt-1 text-on-primary/70 text-sm">{med.purpose}</p>
              <p className="text-on-primary/50 text-xs mt-0.5">
                Prescribed by {med.doctor}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Medication Information */}
          <SectionCard
            title="Medication Information"
            subtitle="Dosage and administration details"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Dosage", value: med.dosage },
                { label: "Frequency", value: med.frequency },
                { label: "Route", value: med.route },
                { label: "Duration", value: med.duration },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-card-muted border border-border p-3"
                >
                  <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-text-primary mt-1">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Usage Schedule */}
          <SectionCard
            title="Usage Schedule"
            subtitle="Your daily dosing schedule"
          >
            <div className="space-y-3">
              {med.schedule.map((block, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-on-primary text-[10px] font-bold">
                      {block.time}
                    </div>
                    <span className="text-sm font-semibold text-text-primary">
                      {block.label}
                    </span>
                  </div>
                  <div className="ml-9 space-y-2">
                    {block.medications.map((m) => (
                      <MedicationScheduleCard
                        key={m.name}
                        name={m.name}
                        dosage={m.dosage}
                        time={block.label}
                        taken={m.taken}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Instructions */}
          <SectionCard
            title="Instructions"
            subtitle="How to take this medication"
          >
            <div className="rounded-xl bg-card-muted border border-border p-4">
              <ul className="space-y-2">
                {med.instructions.map((inst, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-text-secondary leading-relaxed"
                  >
                    <span className="flex-shrink-0 mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700">
                      {idx + 1}
                    </span>
                    {inst}
                  </li>
                ))}
              </ul>
            </div>
          </SectionCard>

          {/* Side Effects */}
          <SectionCard
            title="Side Effects"
            subtitle="What to expect and when to seek help"
          >
            <div className="space-y-2">
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 mb-3">
                <p className="text-xs font-semibold text-amber-800">
                  ⚠️ Most side effects are temporary and subside within 1-2
                  weeks
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {med.sideEffects.map((effect, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-border p-3 text-sm text-text-secondary leading-relaxed"
                  >
                    {effect}
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>

          {/* Adherence History */}
          <SectionCard
            title="Adherence History"
            subtitle="Your 28-day dosing record"
          >
            <div className="space-y-3">
              {med.adherence.length === 0 && (
                <div className="rounded-xl border border-dashed border-border bg-surface-subtle p-3 text-center text-sm text-text-muted">
                  No adherence history available yet.
                </div>
              )}

              <div className="grid grid-cols-7 gap-1">
                {["M", "T", "W", "T", "F", "S", "S"].map((d, index) => (
                  <div
                    key={d + index}
                    className="py-1 text-center text-[10px] font-medium text-text-muted"
                  >
                    {d}
                  </div>
                ))}

                {adherenceDates.map((day) => (
                  <div
                    key={day.date}
                    className={`flex items-center justify-center rounded-md py-1.5 text-[11px] font-medium ${
                      day.taken === true
                        ? "bg-emerald-100 text-emerald-700"
                        : day.taken === false
                          ? "bg-rose-100 text-rose-600"
                          : "border border-border bg-background text-text-muted"
                    }`}
                  >
                    {day.date}
                    {day.taken === true && (
                      <span className="ml-0.5 text-[8px]">✓</span>
                    )}
                    {day.taken === false && (
                      <span className="ml-0.5 text-[8px]">✕</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 text-[10px] text-text-muted">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-sm bg-emerald-100" />
                  Taken
                </span>

                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-sm bg-rose-100" />
                  Missed
                </span>

                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-sm border border-border bg-background" />
                  No Data
                </span>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          <div className="space-y-2">
            <button className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-on-primary hover:bg-primary-hover transition-colors shadow-md">
              Set Refill Reminder
            </button>
            <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
              Report Side Effect
            </button>
            <button className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
              Download Information
            </button>
          </div>

          {/* Refill Status */}
          <SectionCard title="Refill Status" subtitle="Renewal information">
            <div className="space-y-2">
              {med.refills.map((r) => (
                <RefillAlertCard key={r.medication} {...r} />
              ))}
            </div>
          </SectionCard>

          {/* Related Treatment */}
          <SectionCard
            title="Related Treatment"
            subtitle="Associated care program"
          >
            <RelatedRecordCard
              title="Diabetes Management"
              type="Treatment"
              date="Started Apr 2025"
              href="/patient/treatments/trt-001"
              icon="🩸"
            />
          </SectionCard>

          {/* Related Prescriptions */}
          <SectionCard
            title="Related Prescriptions"
            subtitle="Connected medication orders"
          >
            <div className="space-y-2">
              {[
                {
                  title: "Metformin Prescription",
                  type: "Prescription",
                  date: "May 8, 2025",
                  href: "/patient/prescriptions/rx-001",
                  icon: "💊",
                },
              ].map((r) => (
                <RelatedRecordCard key={r.title} {...r} />
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
