"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFloppyDisk, faTriangleExclamation, faUserDoctor } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { fetchDoctorAppointments, fetchWorkspace } from "./api";
import { formatDate } from "./format";
import { AppointmentPicker } from "./components/AppointmentPicker";
import { ConsultationEditor } from "./components/ConsultationEditor";
import { FollowUpPlanner } from "./components/FollowUpPlanner";
import { MedicalHistoryCard } from "./components/MedicalHistoryCard";
import { PatientHeader } from "./components/PatientHeader";
import { PatientTimeline } from "./components/PatientTimeline";
import { PrescriptionBuilder } from "./components/PrescriptionBuilder";
import { ReportCard } from "./components/ReportCard";
import {
  ConsultationSkeleton,
  EmptyState,
  PatientHeaderSkeleton,
  PrescriptionSkeleton,
  TimelineSkeleton,
} from "./components/SkeletonStates";
import { VitalsCard } from "./components/VitalsCard";
import type { AppointmentOption, WorkspaceData } from "./types";

const panelMotion = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, ease: "easeOut" },
} as const;

/** Reads ?appointmentId= from the URL and re-reads it whenever the app navigates.
 *  This app moves between pages with window.history.pushState + a "doctor:navigate"
 *  event (see AppointmentSchedulePage's openWorkspace) rather than next/navigation,
 *  so we listen for that same event instead of using useSearchParams(). */
function useAppointmentIdFromUrl() {
  const [appointmentId, setAppointmentId] = useState<string | null>(null);

  useEffect(() => {
    const readFromUrl = () => {
      setAppointmentId(new URLSearchParams(window.location.search).get("appointmentId"));
    };
    readFromUrl();
    window.addEventListener("popstate", readFromUrl);
    window.addEventListener("doctor:navigate", readFromUrl);
    return () => {
      window.removeEventListener("popstate", readFromUrl);
      window.removeEventListener("doctor:navigate", readFromUrl);
    };
  }, []);

  return appointmentId;
}

export default function DoctorWorkspacePage() {
  const appointmentId = useAppointmentIdFromUrl();

  const [doctorId, setDoctorId] = useState<string | number | null>(null);
  const [appointmentOptions, setAppointmentOptions] = useState<AppointmentOption[]>([]);
  const [isLoadingAppointments, setIsLoadingAppointments] = useState(false);

  const [workspace, setWorkspace] = useState<WorkspaceData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setDoctorId(user.doctor_id);
    }
  }, []);

  // Appointment list for the picker -- independent of which one is currently open
  useEffect(() => {
    if (!doctorId) return;
    let isCancelled = false;
    setIsLoadingAppointments(true);
    fetchDoctorAppointments(doctorId)
      .then((options) => {
        if (!isCancelled) setAppointmentOptions(options);
      })
      .catch(() => {
        if (!isCancelled) setAppointmentOptions([]);
      })
      .finally(() => {
        if (!isCancelled) setIsLoadingAppointments(false);
      });
    return () => {
      isCancelled = true;
    };
  }, [doctorId]);

  useEffect(() => {
    if (!doctorId || !appointmentId) {
      setWorkspace(null);
      return;
    }

    let isCancelled = false;
    setIsLoading(true);
    setError(null);

    fetchWorkspace(doctorId, appointmentId)
      .then((data) => {
        if (!isCancelled) setWorkspace(data);
      })
      .catch((err) => {
        if (!isCancelled) setError(err instanceof Error ? err.message : "Unable to load this workspace");
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [doctorId, appointmentId]);

  const handleSelectAppointment = (numericAppointmentId: string) => {
    if (!numericAppointmentId || numericAppointmentId === appointmentId) return;
    window.history.pushState({}, "", `/doctor/workspace?appointmentId=${numericAppointmentId}`);
    window.dispatchEvent(new Event("doctor:navigate"));
  };

  const showSkeleton = Boolean(appointmentId) && (isLoading || !workspace) && !error;

  const picker = (
    <AppointmentPicker
      appointments={appointmentOptions}
      selectedId={appointmentId}
      onSelect={handleSelectAppointment}
      isLoading={isLoadingAppointments}
    />
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]" data-route="/doctor/workspace">
      {showSkeleton ? (
        <PatientHeaderSkeleton />
      ) : workspace && !error ? (
        <PatientHeader patient={{ ...workspace.patient, lastVisit: formatDate(workspace.patient.lastVisit) }} />
      ) : null}

      <main className="mx-auto max-w-[1800px] px-3 py-4 sm:px-4 md:px-6">
        <div className="mb-3 flex flex-col gap-2 px-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              <FontAwesomeIcon icon={faUserDoctor} className="h-3.5 w-3.5 text-[#2563EB]" />
              Doctor clinical workspace
            </p>
            <p className="mt-1 text-sm text-[#64748B]">Patient context, encounter documentation, prescribing and follow-up in one operating surface.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {picker}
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
        </div>

        {!appointmentId ? (
          <EmptyState
            title="No appointment selected"
            description="Pick an appointment above, or open this workspace from the appointment schedule."
          />
        ) : error ? (
          <div className="mx-auto max-w-sm rounded-xl border border-dashed border-[#E2E8F0] bg-white px-4 py-5 text-center">
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-rose-600 ring-1 ring-[#E2E8F0]">
              <FontAwesomeIcon icon={faTriangleExclamation} className="h-3.5 w-3.5" />
            </div>
            <p className="text-sm font-medium text-slate-700">Couldn&apos;t load this workspace</p>
            <p className="mt-1 text-xs leading-5 text-[#64748B]">{error}</p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-[310px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(470px,1fr)_440px] 2xl:grid-cols-[350px_minmax(560px,1fr)_500px]">
            <motion.aside className="space-y-4 lg:sticky lg:top-[96px] lg:self-start xl:max-h-[calc(100vh-112px)] xl:overflow-y-auto xl:pr-1" {...panelMotion}>
              {showSkeleton ? (
                <>
                  <TimelineSkeleton />
                  <TimelineSkeleton />
                </>
              ) : workspace ? (
                <>
                  <PatientTimeline events={workspace.timeline} />
                  <MedicalHistoryCard history={workspace.medicalHistory} />
                  <ReportCard reports={workspace.reports} />
                  <VitalsCard vitals={workspace.vitals} />
                </>
              ) : null}
            </motion.aside>

            <motion.section className="min-w-0" {...panelMotion} transition={{ duration: 0.25, ease: "easeOut", delay: 0.04 }}>
              {showSkeleton ? (
                <ConsultationSkeleton />
              ) : workspace ? (
                <ConsultationEditor
                  appointmentId={appointmentId}
                  initialConsultation={workspace.consultation}
                  diagnosisSuggestions={workspace.diagnosisSuggestions}
                />
              ) : null}
            </motion.section>

            <motion.aside
              className="min-w-0 space-y-4 lg:col-span-2 xl:col-span-1 xl:sticky xl:top-[96px] xl:max-h-[calc(100vh-112px)] xl:self-start xl:overflow-y-auto xl:pr-1"
              {...panelMotion}
              transition={{ duration: 0.25, ease: "easeOut", delay: 0.08 }}
            >
              {showSkeleton ? (
                <PrescriptionSkeleton />
              ) : workspace ? (
                <>
                  <PrescriptionBuilder
                    appointmentId={appointmentId}
                    doctorId={doctorId as string | number}
                    initialRows={workspace.prescription}
                    medicationOptions={workspace.medicationOptions}
                    templates={workspace.prescriptionTemplates}
                  />
                  <FollowUpPlanner
                    appointmentId={appointmentId}
                    initialPlan={workspace.followUpPlan}
                    availableTests={workspace.availableTests}
                  />
                </>
              ) : null}
            </motion.aside>
          </div>
        )}
      </main>
    </div>
  );
}
