"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faEnvelope, faIdCard, faPhone, faShieldHeart, faUserDoctor } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { StatusBadge } from "../../doctor-workspace/components/StatusBadge";
import { RiskBadge } from "./RiskBadge";
import type { PatientRecord } from "../types";

export function PatientProfile({ patient }: { patient: PatientRecord }) {
  return (
    <motion.section
      key={patient.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 gap-4">
          <img src={patient.photoUrl} alt={`${patient.name} profile`} className="h-16 w-16 flex-none rounded-xl object-cover ring-1 ring-[#E2E8F0]" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold tracking-tight text-[#0F172A]">{patient.name}</h2>
              <RiskBadge risk={patient.riskLevel} />
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B]">
              <span>{patient.age} years</span>
              <span>{patient.gender}</span>
              <span className="inline-flex items-center gap-1.5"><FontAwesomeIcon icon={faIdCard} className="h-3 w-3 text-[#2563EB]" />{patient.id}</span>
              <span className="inline-flex items-center gap-1.5"><FontAwesomeIcon icon={faPhone} className="h-3 w-3 text-[#2563EB]" />{patient.phone}</span>
              <span className="inline-flex items-center gap-1.5"><FontAwesomeIcon icon={faEnvelope} className="h-3 w-3 text-[#2563EB]" />{patient.email}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <StatusBadge label={patient.currentStatus} tone={patient.currentStatus === "Needs Review" ? "red" : patient.currentStatus === "Waiting" ? "amber" : "green"} icon={faUserDoctor} pulse={patient.currentStatus === "Waiting"} />
              <StatusBadge label={`Last visit ${patient.lastVisit}`} tone="slate" icon={faCalendarCheck} />
              <StatusBadge label={patient.assignedDoctor} tone="blue" icon={faUserDoctor} />
            </div>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:w-80">
          <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Insurance</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">{patient.insurance}</p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Emergency</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">{patient.emergencyContact}</p>
          </div>
        </div>
      </div>
      <div className="mt-5 border-t border-[#E2E8F0] pt-4">
        <SectionTitle icon={faShieldHeart} title="Clinical context" description={patient.lastDiagnosis} />
      </div>
    </motion.section>
  );
}