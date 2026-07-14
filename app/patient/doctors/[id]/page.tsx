"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import SectionCard from "@/components/patient/SectionCard";
import DoctorProfileCard from "@/components/patient/DoctorProfileCard";
import SpecialtyBadge from "@/components/patient/SpecialtyBadge";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import RelatedRecordCard from "@/components/patient/RelatedRecordCard";

const doctorData: Record<string, {
  name: string;
  specialty: string;
  credentials: string;
  experience: string;
  availability: string;
  rating: number;
  patientsTreated: string;
  about: string;
  specializations: string[];
  stats: { label: string; value: string; icon: string }[];
  reviews: { name: string; rating: number; date: string; comment: string }[];
}> = {
  "doc-001": {
    name: "Dr. Sarah Chen",
    specialty: "Internal Medicine",
    credentials: "MD, FACP",
    experience: "12 years",
    availability: "Available",
    rating: 4.9,
    patientsTreated: "3,200+",
    about: "Dr. Sarah Chen is a board-certified internal medicine physician specializing in comprehensive adult healthcare, chronic disease management, and preventive medicine. She completed her residency at Johns Hopkins Hospital and holds a faculty position at the University Medical School. Dr. Chen is known for her patient-centered approach, taking time to understand each patient's unique health journey and developing personalized care plans that address both immediate concerns and long-term wellness goals.",
    specializations: ["Internal Medicine", "Diabetes Care", "Preventive Medicine", "Chronic Disease Management", "Hypertension Management"],
    stats: [
      { label: "Patients Treated", value: "3,200+", icon: "👥" },
      { label: "Years Practice", value: "12", icon: "📅" },
      { label: "Consultations", value: "8,500+", icon: "📋" },
      { label: "Patient Rating", value: "4.9", icon: "⭐" },
    ],
    reviews: [
      { name: "John M.", rating: 5, date: "May 2025", comment: "Dr. Chen is incredibly thorough and compassionate. She takes the time to explain everything and makes you feel heard. Best doctor I've ever had." },
      { name: "Lisa R.", rating: 5, date: "Apr 2025", comment: "After years of feeling rushed by other doctors, Dr. Chen is a breath of fresh air. She genuinely cares about her patients' wellbeing." },
      { name: "David K.", rating: 4, date: "Mar 2025", comment: "Very professional and knowledgeable. Her approach to managing my diabetes has been life-changing. Highly recommend." },
    ],
  },
};

const defaultDoc = doctorData["doc-001"];

export default function DoctorDetail() {
  const params = useParams();
  const id = params.id as string;
  const doc = doctorData[id] || defaultDoc;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <Link
        href="/patient/doctors"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors mb-4"
      >
        <span>←</span>
        <span>Back to My Doctors</span>
      </Link>

      <DoctorProfileCard
        name={doc.name}
        specialty={doc.specialty}
        credentials={doc.credentials}
        experience={doc.experience}
        availability={doc.availability}
        rating={doc.rating}
        patientsTreated={doc.patientsTreated}
      />

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3 mt-6 mb-6">
        <button className="rounded-xl bg-primary px-6 py-3 text-sm font-medium text-on-primary hover:bg-primary-hover transition-colors shadow-md">
          Book Appointment
        </button>
        <Link href="/patient/messages/doc-001" className="rounded-xl border border-card/50 bg-card/80 backdrop-blur-sm px-6 py-3 text-sm font-medium text-primary hover:bg-card transition-colors shadow-sm">
          Send Message
        </Link>
        <button className="rounded-xl border border-border-strong px-6 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
          View Reports
        </button>
        <button className="rounded-xl border border-border-strong px-6 py-3 text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
          View Treatment Plan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          <SectionCard title="About" subtitle="Professional background">
            <p className="text-sm text-text-secondary leading-relaxed">{doc.about}</p>
          </SectionCard>

          {/* Expertise & Specializations */}
          <SectionCard title="Expertise & Specializations" subtitle="Areas of focus">
            <div className="flex flex-wrap gap-2">
              {doc.specializations.map((s) => (
                <SpecialtyBadge key={s} label={s} />
              ))}
            </div>
          </SectionCard>

          {/* Consultation Statistics */}
          <SectionCard title="Consultation Statistics" subtitle="Practice overview">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {doc.stats.map((s) => (
                <SummaryMetricCard key={s.label} label={s.label} value={s.value} icon={s.icon} valueSize="lg" iconBg="bg-surface-subtle" />
              ))}
            </div>
          </SectionCard>

          {/* Patient Reviews */}
          <SectionCard title="Patient Reviews" subtitle={`${doc.reviews.length} reviews`}>
            <div className="space-y-3">
              {doc.reviews.map((rev, idx) => (
                <div key={idx} className="rounded-xl border border-border p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-subtle text-xs font-semibold text-primary">
                        {rev.name.split(" ").map((s) => s[0]).join("")}
                      </div>
                      <p className="text-sm font-semibold text-text-primary">{rev.name}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={`text-[10px] ${i < rev.rating ? "text-amber-400" : "text-border-strong"}`}>★</span>
                        ))}
                      </div>
                      <span className="text-[10px] text-text-muted">{rev.date}</span>
                    </div>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Availability */}
          <SectionCard title="Availability" subtitle="Next available slots">
            <div className="space-y-2">
              {["Mon, Jun 16", "Tue, Jun 17", "Wed, Jun 18", "Thu, Jun 19"].map((day) => (
                <div key={day} className="flex items-center justify-between rounded-lg border border-border p-3 hover:shadow-sm transition-shadow cursor-pointer">
                  <span className="text-xs font-medium text-text-primary">{day}</span>
                  <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">3 slots</span>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Associated Treatments */}
          <SectionCard title="Associated Treatments" subtitle="Linked care programs">
            <div className="space-y-2">
              <RelatedRecordCard title="Diabetes Management" type="Treatment" date="Active" href="/patient/treatments/trt-001" icon="🩸" />
              <RelatedRecordCard title="Nutrition Counseling" type="Treatment" date="Scheduled" href="/patient/treatments/trt-004" icon="🥗" />
            </div>
          </SectionCard>

          {/* Associated Appointments */}
          <SectionCard title="Upcoming Appointments" subtitle="Scheduled visits">
            <div className="space-y-2">
              <RelatedRecordCard title="Annual Physical Exam" type="Appointment" date="Jun 13, 2025" href="/patient/appointments/apt-001" icon="📅" />
              <RelatedRecordCard title="Follow-up: Diabetes Care" type="Appointment" date="Jun 24, 2025" href="/patient/appointments/apt-002" icon="📅" />
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
