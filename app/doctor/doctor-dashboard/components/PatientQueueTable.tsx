"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faClock,
  faIdCard,
  faUser,
  faUserDoctor,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { ActionButton } from "../../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { StatusBadge } from "../../doctor-workspace/components/StatusBadge";
import { DashboardEmptyState } from "./DashboardSkeletonStates";
import { priorityTone } from "./dashboardStyles";
import type { QueuePatient } from "../types";

export function PatientQueueTable({ patients }: { patients: QueuePatient[] }) {
  const openWorkspace = () => {
    window.history.pushState({}, "", "/doctor/workspace");
    window.dispatchEvent(new Event("doctor:navigate"));
  };

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="border-b border-[#E2E8F0] p-4">
        <SectionTitle
          icon={faUserDoctor}
          title="Today's patient queue"
          description="Ready patients and pending consultations that should move into workspace first."
        />
      </div>
      {patients.length ? (
        <div className="overflow-x-auto p-3">
          <table className="min-w-[900px] w-full border-separate border-spacing-y-1 text-left">
            <thead>
              <tr className="text-[11px] uppercase tracking-[0.12em] text-slate-400">
                <th className="px-3 py-2 font-semibold">Time</th>
                <th className="px-3 py-2 font-semibold">Patient</th>
                <th className="px-3 py-2 font-semibold">Appointment Type</th>
                <th className="px-3 py-2 font-semibold">Status</th>
                <th className="px-3 py-2 font-semibold">Priority</th>
                <th className="px-3 py-2 font-semibold">Quick Action</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient, index) => {
                const canJoinConsultation =
                  /online/i.test(patient.type) &&
                  patient.status?.toLowerCase() === "confirmed" &&
                  patient.payment_status?.toLowerCase() === "paid";

                return (
                  <motion.tr
                    key={patient.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.003 }}
                    transition={{ duration: 0.22, delay: index * 0.025 }}
                    className="group"
                  >
                    <td className="rounded-l-xl border-y border-l border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3 text-sm font-semibold text-[#0F172A]">
                      <span className="inline-flex items-center gap-2">
                        <FontAwesomeIcon
                          icon={faClock}
                          className="h-3.5 w-3.5 text-[#2563EB]"
                        />
                        {new Date(
                          `1970-01-01T${patient.time}`,
                        ).toLocaleTimeString([], {
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true,
                        })}
                      </span>
                    </td>
                    <td className="border-y border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3">
                      <p className="text-sm font-semibold text-[#0F172A]">
                        {patient.name}
                      </p>
                      <p className="mt-1 text-xs text-[#64748B]">
                        <FontAwesomeIcon
                          icon={faIdCard}
                          className="mr-1.5 h-3 w-3 text-[#2563EB]"
                        />
                        {patient.id} - {patient.age} years
                      </p>
                    </td>
                    <td className="border-y border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3">
                      <p className="text-sm font-medium text-[#0F172A]">
                        {patient.type}
                      </p>
                      <p className="mt-1 text-xs text-[#64748B]">
                        {patient.reason}
                      </p>
                    </td>
                    <td className="border-y border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3">
                      <StatusBadge
                        label={patient.status}
                        tone={
                          patient.status === "Checked in" ||
                            patient.status === "Ready"
                            ? "green"
                            : "slate"
                        }
                        icon={faCalendarCheck}
                        pulse={patient.status === "Ready"}
                      />
                    </td>
                    <td className="border-y border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3">
                      <StatusBadge
                        label={patient.priority}
                        tone={priorityTone[patient.priority]}
                        icon={faUser}
                        pulse={patient.priority === "Critical"}
                      />
                    </td>
                    <td className="rounded-r-xl border-y border-r border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3">
                      <div className="flex flex-wrap gap-2">
                        <ActionButton
                          icon={faUserDoctor}
                          variant="primary"
                          className="px-2.5 py-1.5"
                          onClick={openWorkspace}
                        >
                          Open Workspace
                        </ActionButton>

                        {/online/i.test(patient.type) &&
                          patient.status?.toLowerCase() === "confirmed" &&
                          patient.payment_status?.toLowerCase() === "paid" && (
                            <ActionButton
                              icon={faVideo}
                              variant="primary"
                              className="px-2.5 py-1.5"
                              onClick={() => {
                                const numericId = Number(
                                  patient.id.replace(/\D/g, ""),
                                );

                                if (numericId) {
                                  window.location.href = `/consultation/${numericId}`;
                                }
                              }}
                            >
                              Join Consultation
                            </ActionButton>
                          )}

                        <ActionButton
                          icon={faUser}
                          variant="ghost"
                          className="px-2.5 py-1.5"
                        >
                          View
                        </ActionButton>
                        <ActionButton
                          icon={faCalendarCheck}
                          variant="ghost"
                          className="px-2.5 py-1.5"
                        >
                          Reschedule
                        </ActionButton>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="p-4">
          <DashboardEmptyState
            title="No appointments"
            description="Today's patient queue is clear. New checked-in patients will appear here."
          />
        </div>
      )}
    </section>
  );
}
