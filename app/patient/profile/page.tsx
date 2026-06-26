"use client";

import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";

const conditions = [
  { name: "Hypertension", status: "Managed", since: "2019", icon: "❤️" },
  { name: "Type 2 Diabetes", status: "Monitoring", since: "2021", icon: "🩸" },
  { name: "Asthma", status: "Controlled", since: "2005", icon: "🫁" },
];

const allergies = [
  "Penicillin", "Sulfa Drugs", "Pollen", "Shellfish", "Latex",
];

const vaccinations = [
  { name: "COVID-19 (Booster)", date: "Oct 2024", provider: "City Health Clinic" },
  { name: "Influenza", date: "Sep 2024", provider: "CVS Pharmacy" },
  { name: "Tdap", date: "Jun 2023", provider: "Dr. Chen's Office" },
  { name: "Hepatitis B", date: "Mar 2020", provider: "University Health" },
  { name: "MMR", date: "Childhood", provider: "Pediatrician" },
];

export default function HealthProfile() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="Health Profile" description="Your complete health information at a glance" />

      <div className="space-y-6">
        {/* Section 1: Personal Information */}
        <SectionCard title="Personal Information">
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Avatar */}
            <div className="flex flex-col items-center gap-3 sm:items-start">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0b3b5c] to-[#2a7aaa] text-white text-3xl font-bold shadow-md">
                JD
              </div>
              <button className="text-xs font-medium text-[#0b3b5c] hover:underline">Change photo</button>
            </div>
            {/* Details */}
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: "Full Name", value: "Jane Doe" },
                { label: "Date of Birth", value: "May 14, 1989" },
                { label: "Age", value: "36 years" },
                { label: "Gender", value: "Female" },
                { label: "Blood Group", value: "A+" },
                { label: "Height", value: "5'6\" (168 cm)" },
                { label: "Phone", value: "(555) 123-4567" },
                { label: "Email", value: "jane.doe@email.com" },
                { label: "Emergency Contact", value: "John Doe · (555) 987-6543" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">{item.label}</p>
                  <p className="mt-0.5 text-sm font-medium text-[#1a2a3a]">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* Section 2: Medical Conditions */}
        <SectionCard title="Medical Conditions" subtitle="Chronic conditions and diagnoses">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {conditions.map((c) => (
              <div key={c.name} className="rounded-xl border border-[#eef2f6] p-4 hover:shadow-md transition-shadow">
                <span className="text-2xl">{c.icon}</span>
                <p className="mt-2 text-sm font-semibold text-[#1a2a3a]">{c.name}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    c.status === "Managed" ? "bg-emerald-100 text-emerald-700" :
                    c.status === "Monitoring" ? "bg-amber-100 text-amber-700" :
                    "bg-blue-100 text-blue-700"
                  }`}>
                    {c.status}
                  </span>
                  <span className="text-[10px] text-[#6b7f94]">Since {c.since}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Section 3: Allergies */}
        <SectionCard title="Allergies" subtitle="Known allergies and reactions">
          <div className="flex flex-wrap gap-2">
            {allergies.map((a) => (
              <span
                key={a}
                className="inline-flex items-center rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs font-medium text-amber-800"
              >
                {a}
              </span>
            ))}
          </div>
        </SectionCard>

        {/* Section 4: Lifestyle */}
        <SectionCard title="Lifestyle" subtitle="Health habits and activities">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Activity Level", value: "Moderately Active", detail: "30 min walk daily", color: "bg-emerald-500" },
              { label: "Sleep", value: "7.2 hours", detail: "Average per night", color: "bg-blue-500" },
              { label: "Smoking", value: "Non-smoker", detail: "Never smoked", color: "bg-emerald-500" },
              { label: "Alcohol", value: "Occasional", detail: "1-2 drinks/week", color: "bg-amber-400" },
              { label: "Exercise", value: "3-4x per week", detail: "Mixed cardio & strength", color: "bg-blue-500" },
              { label: "Diet", value: "Balanced", detail: "Low sodium, high protein", color: "bg-emerald-500" },
              { label: "Caffeine", value: "Moderate", detail: "2 cups coffee/day", color: "bg-amber-400" },
              { label: "Stress Level", value: "Low-Moderate", detail: "Meditates 10 min/day", color: "bg-emerald-500" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-[#eef2f6] p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                  <span className="text-[10px] font-medium uppercase tracking-wider text-[#6b7f94]">{item.label}</span>
                </div>
                <p className="text-sm font-semibold text-[#1a2a3a]">{item.value}</p>
                <p className="text-xs text-[#6b7f94] mt-0.5">{item.detail}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Section 5: Vaccination History */}
        <SectionCard title="Vaccination History" subtitle="Your immunization record">
          <div className="space-y-0">
            {vaccinations.map((v, idx) => (
              <div key={v.name} className="flex items-center gap-4 py-3 border-b border-[#f0f4f9] last:border-b-0 last:pb-0 first:pt-0">
                <div className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#f0f4f9]">
                  <span className="text-sm">💉</span>
                  {idx < vaccinations.length - 1 && (
                    <div className="absolute top-9 left-1/2 -translate-x-1/2 h-4 w-px bg-[#e2e8f0]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#1a2a3a]">{v.name}</p>
                  <p className="text-xs text-[#6b7f94]">{v.date}</p>
                </div>
                <span className="text-xs text-[#6b7f94]">{v.provider}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Section 6: Emergency Contacts */}
        <SectionCard title="Emergency Contacts" subtitle="People to notify in an emergency">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: "John Doe", relation: "Spouse", phone: "(555) 987-6543", email: "john.doe@email.com" },
              { name: "Sarah Doe", relation: "Sister", phone: "(555) 456-7890", email: "sarah.doe@email.com" },
            ].map((contact) => (
              <div key={contact.name} className="rounded-xl border border-[#eef2f6] p-4 flex items-center gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600 font-semibold text-sm">
                  {contact.name.split(" ").map((s) => s[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1a2a3a]">{contact.name}</p>
                  <p className="text-xs text-[#6b7f94]">{contact.relation}</p>
                  <p className="text-xs text-[#6b7f94]">{contact.phone}</p>
                  <p className="text-xs text-[#6b7f94]">{contact.email}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
