"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFloppyDisk, faUserDoctor } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  diagnosisSuggestions,
  initialFollowUpPlan,
  initialPrescriptions,
  medicalHistory,
  medicationOptions,
  patient,
  prescriptionTemplates,
  reports,
  timelineEvents,
  vitals,
} from "./mockData";
import { ConsultationEditor } from "./components/ConsultationEditor";
import { FollowUpPlanner } from "./components/FollowUpPlanner";
import { MedicalHistoryCard } from "./components/MedicalHistoryCard";
import { PatientHeader } from "./components/PatientHeader";
import { PatientTimeline } from "./components/PatientTimeline";
import { PrescriptionBuilder } from "./components/PrescriptionBuilder";
import { ReportCard } from "./components/ReportCard";
import {
  ConsultationSkeleton,
  PatientHeaderSkeleton,
  PrescriptionSkeleton,
  TimelineSkeleton,
} from "./components/SkeletonStates";
import { VitalsCard } from "./components/VitalsCard";

const panelMotion = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, ease: "easeOut" },
} as const;

export default function DoctorWorkspacePage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 750);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]" data-route="/doctor/workspace">
      {isLoading ? <PatientHeaderSkeleton /> : <PatientHeader patient={patient} />}

      <main className="mx-auto max-w-[1800px] px-3 py-4 sm:px-4 md:px-6">
        <div className="mb-3 flex flex-col gap-2 px-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              <FontAwesomeIcon icon={faUserDoctor} className="h-3.5 w-3.5 text-[#2563EB]" />
              Doctor clinical workspace
            </p>
            <p className="mt-1 text-sm text-[#64748B]">Patient context, encounter documentation, prescribing and follow-up in one operating surface.</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <motion.span
              className="h-2 w-2 rounded-full bg-[#22C55E]"
              animate={{ scale: [1, 1.45, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
            <FontAwesomeIcon icon={faFloppyDisk} className="h-3.5 w-3.5 text-[#22C55E]" />
            Autosave active
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[310px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(470px,1fr)_440px] 2xl:grid-cols-[350px_minmax(560px,1fr)_500px]">
          <motion.aside className="space-y-4 lg:sticky lg:top-[96px] lg:self-start xl:max-h-[calc(100vh-112px)] xl:overflow-y-auto xl:pr-1" {...panelMotion}>
            {isLoading ? (
              <>
                <TimelineSkeleton />
                <TimelineSkeleton />
              </>
            ) : (
              <>
                <PatientTimeline events={timelineEvents} />
                <MedicalHistoryCard history={medicalHistory} />
                <ReportCard reports={reports} />
                <VitalsCard vitals={vitals} />
              </>
            )}
          </motion.aside>

          <motion.section className="min-w-0" {...panelMotion} transition={{ duration: 0.25, ease: "easeOut", delay: 0.04 }}>
            {isLoading ? <ConsultationSkeleton /> : <ConsultationEditor diagnosisSuggestions={diagnosisSuggestions} />}
          </motion.section>

          <motion.aside
            className="min-w-0 space-y-4 lg:col-span-2 xl:col-span-1 xl:sticky xl:top-[96px] xl:max-h-[calc(100vh-112px)] xl:self-start xl:overflow-y-auto xl:pr-1"
            {...panelMotion}
            transition={{ duration: 0.25, ease: "easeOut", delay: 0.08 }}
          >
            {isLoading ? (
              <PrescriptionSkeleton />
            ) : (
              <>
                <PrescriptionBuilder initialRows={initialPrescriptions} medicationOptions={medicationOptions} templates={prescriptionTemplates} />
                <FollowUpPlanner initialPlan={initialFollowUpPlan} />
              </>
            )}
          </motion.aside>
        </div>
      </main>
    </div>
  );
}