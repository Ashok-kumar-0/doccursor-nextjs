"use client";

import { useState } from "react";
import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import DoctorCard from "@/components/patient/DoctorCard";

const primaryCareTeam = [
  { id: "doc-001", name: "Dr. Sarah Chen", specialty: "Internal Medicine", experience: "12 years", rating: 4.9, availability: "Available", favorite: true },
  { id: "doc-002", name: "Dr. Michael Park", specialty: "Cardiology", experience: "15 years", rating: 4.8, availability: "Available", favorite: true },
  { id: "doc-003", name: "Dr. Anna Rivera", specialty: "Physical Therapy", experience: "8 years", rating: 4.7, availability: "Available" },
  { id: "doc-004", name: "Dr. Emily Torres", specialty: "Nutrition", experience: "6 years", rating: 4.6, availability: "Fri only" },
];

const recentlyConsulted = [
  { id: "doc-001", name: "Dr. Sarah Chen", specialty: "Internal Medicine", experience: "12 years", rating: 4.9, availability: "Available", date: "2 days ago" },
  { id: "doc-002", name: "Dr. Michael Park", specialty: "Cardiology", experience: "15 years", rating: 4.8, availability: "Available", date: "1 week ago" },
  { id: "doc-005", name: "Dr. Lisa Wong", specialty: "Radiology", experience: "10 years", rating: 4.5, availability: "Available", date: "2 weeks ago" },
];

const allDoctors = [
  ...primaryCareTeam,
  { id: "doc-005", name: "Dr. Lisa Wong", specialty: "Radiology", experience: "10 years", rating: 4.5, availability: "Available" },
  { id: "doc-006", name: "Dr. James Carter", specialty: "Endocrinology", experience: "14 years", rating: 4.9, availability: "Available" },
  { id: "doc-007", name: "Dr. Maria Santos", specialty: "Dermatology", experience: "9 years", rating: 4.7, availability: "Available" },
  { id: "doc-008", name: "Dr. Robert Kim", specialty: "Neurology", experience: "16 years", rating: 4.8, availability: "Mon-Wed" },
  { id: "doc-009", name: "Dr. Priya Patel", specialty: "Ophthalmology", experience: "11 years", rating: 4.6, availability: "Available" },
];

const recommendedSpecialists = [
  { id: "doc-008", name: "Dr. Robert Kim", specialty: "Neurology", experience: "16 years", rating: 4.8, availability: "Mon-Wed", reason: "Headache evaluation" },
  { id: "doc-007", name: "Dr. Maria Santos", specialty: "Dermatology", experience: "9 years", rating: 4.7, availability: "Available", reason: "Skin check-up" },
  { id: "doc-006", name: "Dr. James Carter", specialty: "Endocrinology", experience: "14 years", rating: 4.9, availability: "Available", reason: "Thyroid assessment" },
];

export default function MyDoctors() {
  const [searchQuery, setSearchQuery] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("All");

  const filteredDoctors = allDoctors.filter((d) => {
    const matchesSearch = !searchQuery || d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = specialtyFilter === "All" || d.specialty === specialtyFilter;
    return matchesSearch && matchesSpecialty;
  });

  const specialties = [...new Set(allDoctors.map((d) => d.specialty))];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader title="My Doctors" description="Your complete care team" />

      {/* Overview Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Total Doctors", value: allDoctors.length, icon: "fa-solid fa-user-doctor" },
          { label: "Active Providers", value: primaryCareTeam.length, icon: "fa-solid fa-check", color: "text-emerald-600" },
          { label: "Recent Consultations", value: recentlyConsulted.length, icon: "fa-solid fa-calendar-check", color: "text-blue-600" },
          { label: "Favorites", value: primaryCareTeam.filter((d) => d.favorite).length, icon: "fa-solid fa-star", color: "text-amber-500" },
        ].map((m) => (
          <div key={m.label} className="rounded-xl border border-[#eef2f6] bg-white p-4">
            <div className="flex items-center gap-3">
              <span className={`text-lg ${m.icon}`}></span>
              <div>
                <p className={`text-2xl font-bold ${m.color || "text-[#1a2a3a]"}`}>{m.value}</p>
                <p className="text-[10px] text-[#6b7f94] uppercase tracking-wider">{m.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Primary Care Team */}
      <SectionCard title="Primary Care Team" subtitle="Your main healthcare providers" className="mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {primaryCareTeam.map((doc) => (
            <DoctorCard key={doc.id} {...doc} />
          ))}
        </div>
      </SectionCard>

      {/* Recently Consulted */}
      <SectionCard title="Recently Consulted" subtitle="Your recent doctor interactions" className="mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {recentlyConsulted.map((doc) => (
            <DoctorCard key={doc.id + "-recent"} id={doc.id} name={doc.name} specialty={doc.specialty} experience={doc.experience} rating={doc.rating} availability={doc.availability} />
          ))}
        </div>
      </SectionCard>

      {/* Recommended Specialists */}
      <SectionCard title="Recommended Specialists" subtitle="Based on your health profile" className="mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {recommendedSpecialists.map((doc) => (
            <div key={doc.id + "-rec"} className="rounded-2xl border border-[#eef2f6] bg-white p-4 hover:shadow-md transition-all">
              <div className="flex items-start gap-3 mb-2">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b3b5c] to-[#2a7aaa] text-white text-sm font-bold">
                  {doc.name.split(" ").map((s) => s[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#1a2a3a]">{doc.name}</p>
                  <p className="text-xs text-[#0b3b5c] font-medium">{doc.specialty}</p>
                </div>
              </div>
              <div className="rounded-lg bg-[#f0f7fc] p-2 mb-3">
                <p className="text-[10px] text-[#6b7f94]">Recommended for</p>
                <p className="text-xs font-medium text-[#0b3b5c]">{doc.reason}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex-1 text-center rounded-lg bg-[#0b3b5c] py-1.5 text-[10px] font-medium text-white hover:bg-[#0e4a6e] transition-colors cursor-pointer">
                  View Profile
                </span>
                <span className="flex-1 text-center rounded-lg bg-[#f0f4f9] py-1.5 text-[10px] font-medium text-[#0b3b5c] hover:bg-[#e8f0fe] transition-colors cursor-pointer">
                  Book
                </span>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Search + Directory */}
      <SectionCard
        title="Care Team Directory"
        subtitle={`${filteredDoctors.length} doctors`}
      >
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#6b7f94]">🔍</span>
            <input
              type="text"
              placeholder="Search by name or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-[#d0dbe8] bg-white py-2.5 pl-8 pr-3 text-xs text-[#1a2a3a] placeholder:text-[#6b7f94] focus:outline-none focus:ring-2 focus:ring-[#0b3b5c]/20 focus:border-[#0b3b5c] transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", ...specialties].map((s) => (
              <button
                key={s}
                onClick={() => setSpecialtyFilter(s)}
                className={`rounded-full px-3 py-1.5 text-[10px] font-medium transition-all ${
                  specialtyFilter === s
                    ? "bg-[#0b3b5c] text-white shadow-sm"
                    : "bg-white border border-[#eef2f6] text-[#4a5b6e] hover:bg-[#f0f4f9]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredDoctors.map((doc) => (
            <DoctorCard key={doc.id + "-dir"} {...doc} />
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
