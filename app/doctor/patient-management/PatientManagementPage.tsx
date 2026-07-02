"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpWideShort,
  faStethoscope,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ActionButton } from "../doctor-workspace/components/ActionButton";
import { SectionTitle } from "../doctor-workspace/components/SectionTitle";
import { FilterDrawer } from "./components/FilterDrawer";
import { MedicalHistoryCard } from "./components/MedicalHistoryCard";
import { PatientExplorer } from "./components/PatientExplorer";
import { PatientIntelligencePanel } from "./components/PatientIntelligencePanel";
import { PatientProfile } from "./components/PatientProfile";
import { PatientSearch } from "./components/PatientSearch";
import { PatientTimeline } from "./components/PatientTimeline";
import { QuickActionPanel } from "./components/QuickActionPanel";
import api from "@/lib/api";
import {
  InsightsSkeleton,
  PatientListSkeleton,
  ProfileSkeleton,
  TimelineSkeleton,
} from "./components/SkeletonStates";
// import { patients, patientTimelineEvents } from "./mockData";
import { patientTimelineEvents } from "./mockData";
import axios from "axios";
import type { PatientFilters, PatientRecord, PatientViewMode } from "./types";

const defaultFilters: PatientFilters = {
  status: "All",
  riskLevel: "All",
  gender: "All",
  assignedDoctor: "All",
  condition: "All",
  lastVisit: "All",
};

export default function PatientManagementPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(defaultFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<PatientViewMode>("list");
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(
    null,
  );
  const [doctorId, setDoctorId] = useState<number | null>(null);
  const [doctorName, setDoctorName] = useState<number | null>(null);

  // useEffect(() => {
  //   const timeout = window.setTimeout(() => setIsLoading(false), 650);
  //   return () => window.clearTimeout(timeout);
  // }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);
      setDoctorId(user.doctor_id);
      setDoctorName(user.name);
    }
  }, []);

  const fetchPatients = async () => {
    try {
      setIsLoading(true);
      console.log("doctorId", doctorId);
      const response = await api.get(`/api/doctor-patients`, {
        params: {
          doctor_id: doctorId, // Replace with logged-in doctor's ID

          search: search || undefined,

          gender: filters.gender !== "All" ? filters.gender : undefined,

          consultation_type:
            filters.condition !== "All" ? filters.condition : undefined,

          appointment_status:
            filters.status !== "All" ? filters.status : undefined,

          last_visit:
            filters.lastVisit !== "All" ? filters.lastVisit : undefined,

          per_page: 20,
        },
      });

      setPatients(response.data.data);
      const mappedPatients = response.data.data.data.map((patient: any) => ({
        id: patient.id.toString(),
        name: patient.name,
        age: patient.age,
        gender: patient.gender ?? "Not Specified",
        phone: patient.phone ?? "",
        email: patient.email ?? "",
        photoUrl:
          "https://images.pexels.com/photos/17888424/pexels-photo-17888424.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=220&w=220", // or your default image
        lastVisit: patient.last_visit,
        currentStatus: patient.appointment_status,
        riskLevel: "Medium Risk", // until you have this field
        assignedDoctor: doctorName, // or return it from the API
        conditions: ["Asthma", "Stage 1 Hypertension"], // until you implement conditions
        lastDiagnosis: "Persistent cough with fever",
        nextFollowUp: "Today",
        insurance: "Blue Shield Select",
        emergencyContact: "Nora Brooks - Partner",
        medications: ["Albuterol", "Losartan"],
        allergies: ["Dust mites"],
        reportsPending: 0,
      }));
      console.log("response", mappedPatients);

      setPatients(mappedPatients);

      if (mappedPatients.length > 0) {
        setSelectedPatient(mappedPatients[0]);
      } else {
        setSelectedPatient(null);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  // const filteredPatients = useMemo(() => {
  //   const normalized = search.toLowerCase().trim();
  //   return patients.filter((patient) => {
  //     const matchesSearch =
  //       !normalized ||
  //       [
  //         patient.name,
  //         patient.id,
  //         patient.phone,
  //         patient.email,
  //         patient.currentStatus,
  //         patient.assignedDoctor,
  //         ...patient.conditions,
  //       ]
  //         .join(" ")
  //         .toLowerCase()
  //         .includes(normalized);
  //     const matchesStatus =
  //       filters.status === "All" || patient.currentStatus === filters.status;
  //     const matchesRisk =
  //       filters.riskLevel === "All" || patient.riskLevel === filters.riskLevel;
  //     const matchesGender =
  //       filters.gender === "All" || patient.gender === filters.gender;
  //     const matchesDoctor =
  //       filters.assignedDoctor === "All" ||
  //       patient.assignedDoctor === filters.assignedDoctor;
  //     const matchesCondition =
  //       filters.condition === "All" ||
  //       patient.conditions.includes(filters.condition);
  //     const matchesLastVisit =
  //       filters.lastVisit === "All" ||
  //       (filters.lastVisit === "Today" ? patient.lastVisit === "Today" : true);
  //     return (
  //       matchesSearch &&
  //       matchesStatus &&
  //       matchesRisk &&
  //       matchesGender &&
  //       matchesDoctor &&
  //       matchesCondition &&
  //       matchesLastVisit
  //     );
  //   });
  // }, [filters, search]);
  useEffect(() => {
    if (doctorId) {
      fetchPatients();
    }
  }, [doctorId, search, filters]);
  useEffect(() => {
    if (
      patients.length &&
      !patients.some((patient) => patient.id === selectedPatient?.id)
    ) {
      setSelectedPatient(patients[0]);
    }
  }, [patients]);

  const selectedEvents = patientTimelineEvents.filter(
    (event) => event.patientId === selectedPatient?.id,
  );

  const openWorkspace = () => {
    window.history.pushState({}, "", "/doctor/workspace");
    window.dispatchEvent(new Event("doctor:navigate"));
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]" data-route="/doctor/patients">
      <main className="mx-auto max-w-[1800px] px-3 py-4 sm:px-4 md:px-6">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <SectionTitle
              icon={faUsers}
              title="Patient Management Center"
              description="Find patients, understand clinical context, assess risk and launch care workflows quickly."
            />
            <div className="flex flex-wrap gap-2">
              <ActionButton icon={faArrowUpWideShort}>
                Sort by risk
              </ActionButton>
              <ActionButton
                icon={faStethoscope}
                variant="primary"
                onClick={openWorkspace}
              >
                Open Clinical Workspace
              </ActionButton>
            </div>
          </div>
        </motion.section>

        <div className="mb-4">
          <PatientSearch
            value={search}
            onChange={setSearch}
            onOpenFilters={() => setFilterOpen(true)}
          />
        </div>

        <div className="grid gap-4 xl:grid-cols-[430px_minmax(0,1fr)] 2xl:grid-cols-[480px_minmax(0,1fr)]">
          <aside className="min-w-0 xl:sticky xl:top-4 xl:max-h-[calc(100vh-96px)] xl:self-start xl:overflow-y-auto xl:pr-1">
            {isLoading ? (
              <PatientListSkeleton />
            ) : (
              <PatientExplorer
                patients={patients}
                selectedPatient={selectedPatient}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onSelectPatient={setSelectedPatient}
                onOpenWorkspace={openWorkspace}
              />
            )}
          </aside>

          <section className="min-w-0 space-y-4 max-h-[850px] overflow-auto">
            {isLoading || !selectedPatient ? (
              <>
                <ProfileSkeleton />
                <InsightsSkeleton />
                <TimelineSkeleton />
              </>
            ) : (
              <>
                <PatientProfile patient={selectedPatient} />
                <PatientIntelligencePanel patient={selectedPatient} />
                <QuickActionPanel onOpenWorkspace={openWorkspace} />
                <div className="grid gap-4 2xl:grid-cols-[minmax(0,1fr)_420px]">
                  <PatientTimeline events={selectedEvents} />
                  <MedicalHistoryCard patient={selectedPatient} />
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      <FilterDrawer
        open={filterOpen}
        filters={filters}
        onClose={() => setFilterOpen(false)}
        onChange={setFilters}
      />
      <div className="sr-only" aria-live="polite">
        <FontAwesomeIcon icon={faUsers} />
        {patients.length} patients shown
      </div>
    </div>
  );
}
