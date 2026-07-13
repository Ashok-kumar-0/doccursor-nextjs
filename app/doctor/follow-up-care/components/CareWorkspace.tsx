"use client";

import {
  faBell,
  faCalendarCheck,
  faComments,
  faFileWaveform,
  faStethoscope,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { CarePlanCard } from "./CarePlanCard";
import { ProgressTimeline } from "./ProgressTimeline";
import { PriorityBadge } from "./PriorityBadge";
import { StatusBadge } from "./StatusBadge";
import { FollowUpEmptyState } from "./EmptyStates";
import type { FollowUp, FollowUpStatus, ProgressEvent } from "../types";

const statusFlow: FollowUpStatus[] = [
  "Scheduled",
  "Pending",
  "In Progress",
  "Completed",
  "Missed",
  "Overdue",
  "Escalated",
];

export function CareWorkspace({
  followUp,
  events,
  onStatusChange,
  onWorkspace,
}: {
  followUp: FollowUp | null;
  events: ProgressEvent[];
  onStatusChange: (status: FollowUpStatus) => void;
  onWorkspace: () => void;
}) {
  return (
    <section className="space-y-4">
      <AnimatePresence mode="wait">
        {followUp ? (
          <motion.div
            key={followUp.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
          >
            <div className="flex flex-column gap-4 xl:flex-row xl:items-start xl:justify-between">
              <SectionTitle
                icon={faBell}
                title={followUp.patientName}
                description={`${followUp.type} - due ${followUp.dueDate} - ${followUp.patientId}`}
              />
              <div className="flex flex-wrap gap-2">
                <StatusBadge status={followUp.status} />
                <PriorityBadge priority={followUp.priority} />
              </div>
            </div>
            <p className="mt-4 rounded-xl bg-[#F8FAFC] p-3 text-sm leading-6 text-[#64748B] ring-1 ring-[#E2E8F0]">
              {followUp.patientSummary}
            </p>
            <div className="mt-4 flex flex-column gap-3">
              <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
                <SectionTitle
                  icon={faStethoscope}
                  title="Follow-up details"
                  description={followUp.followUpDetails}
                />
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
                <SectionTitle icon={faBell} title="Progress notes" />
                <div className="mt-3 space-y-1.5">
                  {followUp.progressNotes.map((note) => (
                    <p key={note} className="text-xs leading-5 text-[#64748B]">
                      {note}
                    </p>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4">
              <SectionTitle icon={faBell} title="Update status" />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {statusFlow.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => onStatusChange(status)}
                    className={
                      followUp.status === status
                        ? "rounded-full bg-[#0F172A] px-2.5 py-1 text-[11px] font-semibold text-white"
                        : "rounded-full border border-[#E2E8F0] px-2.5 py-1 text-[11px] font-semibold text-[#64748B] transition hover:bg-[#F8FAFC]"
                    }
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              <ActionButton
                icon={faStethoscope}
                variant="primary"
                onClick={onWorkspace}
              >
                Open Clinical Workspace
              </ActionButton>
              <ActionButton icon={faFileWaveform}>Review Reports</ActionButton>
              <ActionButton icon={faCalendarCheck}>
                Schedule Appointment
              </ActionButton>
              <ActionButton icon={faComments}>Send Message</ActionButton>
              <ActionButton icon={faVideo}>
                Start Video Consultation
              </ActionButton>
              <ActionButton
                icon={faBell}
                onClick={() => onStatusChange("Completed")}
              >
                Mark Complete
              </ActionButton>
            </div>
          </motion.div>
        ) : (
          <FollowUpEmptyState
            title="No follow-up selected"
            description="Select a follow-up to manage care continuity."
          />
        )}
      </AnimatePresence>
      {followUp ? (
        <>
          <CarePlanCard followUp={followUp} />
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
            <SectionTitle
              icon={faBell}
              title="Health trends"
              description="Recovery progress over recent care events."
            />
            <div className="mt-4 flex h-32 items-end gap-2">
              {followUp.healthTrends.map((point, index) => (
                <div
                  key={`${point.label}-${index}`}
                  className="flex min-w-0 flex-1 flex-col items-center gap-2"
                >
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${point.value}%` }}
                    transition={{ duration: 0.25, delay: index * 0.04 }}
                    className="w-full rounded-t-lg bg-[#2563EB]/80"
                  />
                  <span className="text-[11px] font-medium text-[#64748B]">
                    {point.label}
                  </span>
                </div>
              ))}
            </div>
          </section>
          <ProgressTimeline events={events} />
        </>
      ) : null}
    </section>
  );
}
