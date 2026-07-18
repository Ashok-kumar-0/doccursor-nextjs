"use client";

import { useEffect, useState } from "react";
import SectionCard from "@/components/patient/SectionCard";
import DoctorCard from "@/components/patient/DoctorCard";
import SummaryMetricCard from "@/components/patient/SummaryMetricCard";
import DoctorsSkeleton from "@/components/loading/DoctorsSkeleton";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageTransition } from "@/motion/components/PageTransition";
import { ScrollReveal } from "@/motion/components/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/motion/components/Stagger";
import { Search, Users, Star, Clock } from "lucide-react";
import { fetchMyDoctors } from "../api";
import { usePatientId } from "../usePatientId";
import Link from "next/link";

type RawDoctor = {
  id: number;
  name: string;
  specialization: string | null;
  online_consultation_fee: string | null;
  physical_consultation_fee: string | null;
  is_primary: number | boolean;
};

export default function MyDoctors() {
  const patientId = usePatientId();
  const [searchQuery, setSearchQuery] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("All");
  const [rawDoctors, setRawDoctors] = useState<RawDoctor[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;
    let isCancelled = false;
    setIsLoading(true);
    fetchMyDoctors(patientId)
      .then((rows) => {
        if (!isCancelled) setRawDoctors(rows as RawDoctor[]);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });
    return () => {
      isCancelled = true;
    };
  }, [patientId]);

  const allDoctors = rawDoctors.map((d) => ({
    id: String(d.id),
    name: d.name,
    specialty: d.specialization ?? "General Medicine",

    // API data
    onlineFee: d.online_consultation_fee,
    physicalFee: d.physical_consultation_fee,

    // Existing UI placeholders
    experience: "",
    rating: undefined as unknown as number,
    availability: "Available",
    favorite: Boolean(d.is_primary),

    // Link
    href: `/patient/doctors/${d.id}`,
  }));

  const primaryCareTeam = allDoctors.filter((d) => d.favorite);

  const filtered = allDoctors.filter((d) => {
    const matchSearch =
      !searchQuery ||
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchSpec =
      specialtyFilter === "All" || d.specialty === specialtyFilter;
    return matchSearch && matchSpec;
  });

  const specialties = [...new Set(allDoctors.map((d) => d.specialty))];

  if (isLoading) return <DoctorsSkeleton />;

  return (
    <PageTransition>
      <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-24 sm:max-w-6xl sm:px-6 lg:px-8 sm:pb-6">
        <div className="space-y-1">
          <p className="ds-label">Care Team</p>
          <h1 className="ds-heading">My Doctors</h1>
          <p className="text-[0.9375rem] leading-relaxed text-text-muted">
            Trusted physicians coordinating your care journey.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <SummaryMetricCard
            label="Total Doctors"
            value={allDoctors.length}
            icon={<Users className="h-4 w-4" />}
          />
          <SummaryMetricCard
            label="Active Providers"
            value={primaryCareTeam.length}
            icon="✓"
            color="text-success"
          />
          <SummaryMetricCard
            label="Favorites"
            value={primaryCareTeam.length}
            icon={<Star className="h-4 w-4" />}
          />
          <SummaryMetricCard
            label="Available Now"
            value={allDoctors.length}
            icon={<Clock className="h-4 w-4" />}
          />
        </div>

        <ScrollReveal>
          <SectionCard
            title="Primary Care Team"
            subtitle="Your main healthcare providers"
          >
            <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {primaryCareTeam.map((doc) => (
                <StaggerItem key={doc.id}>
                  <DoctorCard {...(doc as any)} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </SectionCard>
        </ScrollReveal>

        <ScrollReveal>
          <SectionCard
            title="Care Team Directory"
            subtitle={`${filtered.length} doctors`}
          >
            <div className="mb-4 flex flex-col gap-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  placeholder="Search by name or specialty..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="ds-input w-full pl-11 text-[0.9375rem]"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
                {["All", ...specialties].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpecialtyFilter(s)}
                    className={`h-8 shrink-0 rounded-full px-3.5 text-xs font-medium transition-all ${specialtyFilter === s ? "bg-primary text-on-primary" : "border border-border bg-card text-text-secondary hover:bg-surface-subtle"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            {filtered.length === 0 ? (
              <EmptyState
                icon={<Search className="h-8 w-8" />}
                title="No doctors found"
                description="Try adjusting your search or specialty filter."
              />
            ) : (
              <StaggerContainer className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((doc) => (
                  <StaggerItem key={doc.id}>
                    <DoctorCard {...(doc as any)} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </SectionCard>
        </ScrollReveal>

        <div className="fixed inset-x-0 bottom-0 z-20 mx-auto flex max-w-[480px] gap-2 border-t border-border bg-card/95 p-4 backdrop-blur-xl sm:hidden">
          <Button variant="secondary" className="flex-1 rounded-xl">
            Search
          </Button>
          <Button
            variant="primary"
            className="flex-[1.4] rounded-xl shadow-floating"
          >
            Find Doctors
          </Button>
        </div>
      </div>
    </PageTransition>
  );
}
