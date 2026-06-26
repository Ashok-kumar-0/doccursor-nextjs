"use client";

import JourneyHero from "@/components/patient/JourneyHero";
import JourneyProgressCard from "@/components/patient/JourneyProgressCard";
import SectionCard from "@/components/patient/SectionCard";
import CareProgramCard from "@/components/patient/CareProgramCard";
import CareTeamCard from "@/components/patient/CareTeamCard";
import HealthEventCard from "@/components/patient/HealthEventCard";

const journeyStages = [
  { label: "First Consultation", status: "completed" as const, date: "Jan 15, 2025" },
  { label: "Diagnosis", status: "completed" as const, date: "Feb 3, 2025" },
  { label: "Testing", status: "completed" as const, date: "Mar 10, 2025" },
  { label: "Treatment Started", status: "current" as const, date: "Apr 1, 2025" },
  { label: "Follow-Up", status: "upcoming" as const },
  { label: "Recovery Progress", status: "upcoming" as const },
  { label: "Ongoing Monitoring", status: "upcoming" as const },
];

const carePrograms = [
  {
    name: "Diabetes Care",
    description: "Type 2 Diabetes Management Program",
    status: "active" as const,
    progress: 75,
    nextMilestone: "HbA1c check-up",
    doctor: "Dr. Sarah Chen",
    icon: "fa-solid fa-droplet", // Blood / diabetes
    color: "#dd0a0a", // Blood / diabetes
  },
  {
    name: "Cardiac Monitoring",
    description: "Hypertension & Heart Health",
    status: "active" as const,
    progress: 45,
    nextMilestone: "24-hour Holter review",
    doctor: "Dr. Michael Park",
    icon: "fa-solid fa-heart-pulse", // Heart monitoring
  },
  {
    name: "Physical Therapy",
    description: "Knee Rehabilitation Program",
    status: "active" as const,
    progress: 30,
    nextMilestone: "Range of motion assessment",
    doctor: "Dr. Anna Rivera",
    icon: "fa-solid fa-person-walking", // Physical therapy / rehabilitation
  },
  {
    name: "Nutrition Counseling",
    description: "Dietary Guidance Program",
    status: "scheduled" as const,
    progress: 0,
    nextMilestone: "Initial consultation",
    doctor: "Dr. Emily Torres",
    icon: "fa-solid fa-apple-whole", // Nutrition / diet
  },
];

const careTeam = [
  { name: "Dr. Sarah Chen", role: "Primary Care Physician", specialty: "Internal Medicine · 12 yrs", availability: "Available" },
  { name: "Dr. Michael Park", role: "Cardiologist", specialty: "Interventional Cardiology · 15 yrs", availability: "Available" },
  { name: "Dr. Anna Rivera", role: "Physical Therapist", specialty: "Sports Medicine · 8 yrs", availability: "Available" },
  { name: "Dr. Emily Torres", role: "Nutritionist", specialty: "Clinical Nutrition · 6 yrs", availability: "Fri only" },
];

const recentEvents = [
  { icon: "fa-solid fa-file-medical", title: "Blood Work Results Uploaded", description: "Lipid panel and CBC results are ready for review.", date: "2 days ago", doctor: "Dr. Sarah Chen" },
  { icon: "fa-solid fa-pills", title: "New Prescription: Metformin", description: "500 mg twice daily with meals. 30-day supply.", date: "5 days ago", doctor: "Dr. Sarah Chen" },
  { icon: "fa-solid fa-calendar-check", title: "Follow-up Appointment Completed", description: "Hypertension check-up — blood pressure controlled.", date: "1 week ago", doctor: "Dr. Michael Park" },
  { icon: "fa-solid fa-arrows-rotate", title: "Treatment Plan Updated", description: "Added nutrition counseling to care program.", date: "2 weeks ago", doctor: "Dr. Sarah Chen" },
  { icon: "fa-solid fa-flask-vial", title: "Lab Work Completed", description: "Fasting blood work at City General Lab.", date: "2 weeks ago", doctor: "City General Lab" },
  { icon: "fa-solid fa-clipboard-check", title: "Physical Therapy Progress Note", description: "Improvement in knee mobility. Continuing exercises.", date: "3 weeks ago", doctor: "Dr. Anna Rivera" },
];

export default function CareJourney() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Journey Hero */}
      <JourneyHero
        patientName="Jane"
        healthScore={87}
        activePrograms={4}
        nextAppointment="Tomorrow, 10:00 AM"
        primaryPhysician="Dr. Sarah Chen"
        status="Stable · Improving"
      />

      {/* Journey Progress + Active Programs row */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Journey Progress — spans 2 cols on lg */}
        <div className="lg:col-span-2">
          <JourneyProgressCard stages={journeyStages} />
        </div>

        {/* Upcoming Milestones sidebar */}
        <SectionCard title="Upcoming Milestones" subtitle="What&apos;s next in your journey">
          <div className="space-y-4">
            {[
              { icon: "fa-solid fa-calendar", label: "Annual Physical Exam", date: "Tomorrow, 10:00 AM", detail: "Dr. Sarah Chen · General Medicine" },
              { icon: "fa-solid fa-microscope", label: "Blood Work — Lipid Panel", date: "Fri, Jun 14", detail: "Fast for 10-12 hours" },
              { icon: "fa-solid fa-arrows-rotate", label: "Follow-up: Hypertension", date: "Mon, Jun 24", detail: "Dr. Michael Park · Cardiology" },
              { icon: "fa-solid fa-star", label: "PT Session 6 — Milestone", date: "Jul 8", detail: "Knee rehabilitation checkpoint" },
              { icon: "fa-solid fa-bowl-food", label: "Nutrition Consultation", date: "Jul 15", detail: "Dr. Emily Torres · Initial assessment" },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#f0f4f9] text-sm">
                  <i className={`${item.icon} text-[18px]`}></i>
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#1a2a3a]">{item.label}</p>
                  <p className="text-xs text-[#6b7f94]">{item.date}</p>
                  <p className="text-[10px] text-[#6b7f94] mt-0.5">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Active Care Programs */}
      <SectionCard title="Active Care Programs" subtitle="Your current treatment and wellness programs" className="mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {carePrograms.map((program) => (
            <CareProgramCard key={program.name} {...program} />
          ))}
        </div>
      </SectionCard>

      {/* Care Team */}
      <SectionCard title="Your Care Team" subtitle="Healthcare professionals supporting your journey" className="mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {careTeam.map((member) => (
            <CareTeamCard key={member.name} {...member} />
          ))}
        </div>
      </SectionCard>

      {/* Recent Health Events */}
      <SectionCard title="Recent Health Events" subtitle="Latest updates in your care journey" className="mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {recentEvents.map((event, idx) => (
            <HealthEventCard key={idx} {...event} />
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
