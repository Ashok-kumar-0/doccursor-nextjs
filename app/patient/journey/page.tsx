"use client";

import JourneyHero from "@/components/patient/JourneyHero";
import JourneyProgressCard from "@/components/patient/JourneyProgressCard";
import SectionCard from "@/components/patient/SectionCard";
import CareProgramCard from "@/components/patient/CareProgramCard";
import CareTeamCard from "@/components/patient/CareTeamCard";
import HealthEventCard from "@/components/patient/HealthEventCard";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import JourneySkeleton from "@/components/loading/JourneySkeleton";

// const journeyStages = [
//   { label: "First Consultation", status: "completed" as const, date: "Jan 15, 2025" },
//   { label: "Diagnosis", status: "completed" as const, date: "Feb 3, 2025" },
//   { label: "Testing", status: "completed" as const, date: "Mar 10, 2025" },
//   { label: "Treatment Started", status: "current" as const, date: "Apr 1, 2025" },
//   { label: "Follow-Up", status: "upcoming" as const },
//   { label: "Recovery Progress", status: "upcoming" as const },
//   { label: "Ongoing Monitoring", status: "upcoming" as const },
// ];

// const carePrograms = [
//   {
//     name: "Diabetes Care",
//     description: "Type 2 Diabetes Management Program",
//     status: "active" as const,
//     progress: 75,
//     nextMilestone: "HbA1c check-up",
//     doctor: "Dr. Sarah Chen",
//     icon: "🩸",
//   },
//   {
//     name: "Cardiac Monitoring",
//     description: "Hypertension & Heart Health",
//     status: "active" as const,
//     progress: 45,
//     nextMilestone: "24-hour Holter review",
//     doctor: "Dr. Michael Park",
//     icon: "❤️",
//   },
//   {
//     name: "Physical Therapy",
//     description: "Knee Rehabilitation Program",
//     status: "active" as const,
//     progress: 30,
//     nextMilestone: "Range of motion assessment",
//     doctor: "Dr. Anna Rivera",
//     icon: "🦵",
//   },
//   {
//     name: "Nutrition Counseling",
//     description: "Dietary Guidance Program",
//     status: "scheduled" as const,
//     progress: 0,
//     nextMilestone: "Initial consultation",
//     doctor: "Dr. Emily Torres",
//     icon: "🥗",
//   },
// ];

// const careTeam = [
//   { name: "Dr. Sarah Chen", role: "Primary Care Physician", specialty: "Internal Medicine · 12 yrs", availability: "Available" },
//   { name: "Dr. Michael Park", role: "Cardiologist", specialty: "Interventional Cardiology · 15 yrs", availability: "Available" },
//   { name: "Dr. Anna Rivera", role: "Physical Therapist", specialty: "Sports Medicine · 8 yrs", availability: "Available" },
//   { name: "Dr. Emily Torres", role: "Nutritionist", specialty: "Clinical Nutrition · 6 yrs", availability: "Fri only" },
// ];

// const recentEvents = [
//   { icon: "📄", title: "Blood Work Results Uploaded", description: "Lipid panel and CBC results are ready for review.", date: "2 days ago", doctor: "Dr. Sarah Chen" },
//   { icon: "💊", title: "New Prescription: Metformin", description: "500 mg twice daily with meals. 30-day supply.", date: "5 days ago", doctor: "Dr. Sarah Chen" },
//   { icon: "📅", title: "Follow-up Appointment Completed", description: "Hypertension check-up — blood pressure controlled.", date: "1 week ago", doctor: "Dr. Michael Park" },
//   { icon: "🔄", title: "Treatment Plan Updated", description: "Added nutrition counseling to care program.", date: "2 weeks ago", doctor: "Dr. Sarah Chen" },
//   { icon: "🔬", title: "Lab Work Completed", description: "Fasting blood work at City General Lab.", date: "2 weeks ago", doctor: "City General Lab" },
//   { icon: "📋", title: "Physical Therapy Progress Note", description: "Improvement in knee mobility. Continuing exercises.", date: "3 weeks ago", doctor: "Dr. Anna Rivera" },
// ];

export default function CareJourney() {
  const [journey, setJourney] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [patientId, setPatientId] = useState<number | null>(null);
  const [patientName, setPatientName] = useState<number | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);
      setPatientId(user.patient_id);
      setPatientName(user.name);
      console.log(patientId, patientName);
    }
  }, []);

  const fetchJourney = async () => {
    try {
      const res = await api.get(`/api/patients/${patientId}/journey`);

      if (res.data.success) {
        setJourney(res.data.data);
      }
    } catch (err) {
      console.error("Failed to fetch journey", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (patientId) {
      fetchJourney();
    }
  }, [patientId]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {loading ? (
        <JourneySkeleton />
      ) : (
        <>
          {/* Journey Hero */}
          <JourneyHero
            patientName={journey?.hero?.patientName ?? ""}
            healthScore={journey?.hero?.healthScore ?? 0}
            activePrograms={journey?.hero?.activePrograms ?? 0}
            nextAppointment={
              journey?.hero?.nextAppointment ?? "No upcoming appointment"
            }
            primaryPhysician={journey?.hero?.primaryPhysician ?? ""}
            status={journey?.hero?.status ?? ""}
          />

          {/* Journey Progress + Upcoming Milestones */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <JourneyProgressCard stages={journey?.journeyStages ?? []} />
            </div>

            <SectionCard
              title="Upcoming Milestones"
              subtitle="What's next in your journey"
            >
              <div className="space-y-4">
                {journey?.upcomingMilestones?.map((item: any) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-sm">
                      {item.icon}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-text-primary">
                        {item.label}
                      </p>
                      <p className="text-xs text-text-muted">{item.date}</p>
                      <p className="mt-0.5 text-[10px] text-text-muted">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          {/* Active Care Programs */}
          <SectionCard
            title="Active Care Programs"
            subtitle="Your current treatment and wellness programs"
            className="mt-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {journey?.carePrograms?.map((program: any) => (
                <CareProgramCard key={program.name} {...program} />
              ))}
            </div>
          </SectionCard>

          {/* Care Team */}
          <SectionCard
            title="Your Care Team"
            subtitle="Healthcare professionals supporting your journey"
            className="mt-6"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {journey?.careTeam?.map((member: any) => (
                <CareTeamCard key={member.name} {...member} />
              ))}
            </div>
          </SectionCard>

          {/* Recent Health Events */}
          <SectionCard
            title="Recent Health Events"
            subtitle="Latest updates in your care journey"
            className="mt-6"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {journey?.recentEvents?.map((event: any, idx: number) => (
                <HealthEventCard key={idx} {...event} />
              ))}
            </div>
          </SectionCard>
        </>
      )}
    </div>
  );
}
