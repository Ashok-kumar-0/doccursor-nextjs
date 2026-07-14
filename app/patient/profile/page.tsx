"use client";

import SectionCard from "@/components/patient/SectionCard";
import { ProfileCard } from "@/components/ui/profile-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageTransition } from "@/motion/components/PageTransition";
import { ScrollReveal } from "@/motion/components/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/motion/components/Stagger";
import { ShieldCheck, Heart, Droplet, Activity } from "lucide-react";

const conditions = [
  { name: "Hypertension", status: "Managed", since: "2019", icon: "❤️" },
  { name: "Type 2 Diabetes", status: "Monitoring", since: "2021", icon: "🩸" },
  { name: "Asthma", status: "Controlled", since: "2005", icon: "🫁" },
];

const allergies = ["Penicillin", "Sulfa Drugs", "Pollen", "Shellfish", "Latex"];

const vaccinations = [
  { name: "COVID-19 (Booster)", date: "Oct 2024", provider: "City Health Clinic" },
  { name: "Influenza", date: "Sep 2024", provider: "CVS Pharmacy" },
  { name: "Tdap", date: "Jun 2023", provider: "Dr. Chen's Office" },
  { name: "Hepatitis B", date: "Mar 2020", provider: "University Health" },
  { name: "MMR", date: "Childhood", provider: "Pediatrician" },
];

export default function HealthProfile() {
  return (
    <PageTransition>
      <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-24 sm:max-w-4xl sm:px-6 lg:px-8 sm:pb-6">
        {/* HERO — immediate identity */}
        <div className="space-y-1">
          <p className="ds-label">Health Profile</p>
          <h1 className="ds-heading">Your complete health identity</h1>
          <p className="text-[0.9375rem] leading-relaxed text-text-muted">Secure, verified and ready for your care team.</p>
        </div>

        <ScrollReveal>
          <ProfileCard name="Jane Doe" subtitle="Patient • A+ • 36 years • Female" avatarSrc="" membershipTier="Premium" completionPercent={86} verified />
        </ScrollReveal>

        {/* QUICK INFO — scannable */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="flex flex-col items-center gap-1 p-3 text-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-600"><Droplet className="h-4 w-4" /></div>
            <p className="text-sm font-bold">A+</p>
            <p className="text-[10px] uppercase tracking-wider text-text-muted">Blood</p>
          </Card>
          <Card className="flex flex-col items-center gap-1 p-3 text-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-subtle text-primary"><Activity className="h-4 w-4" /></div>
            <p className="text-sm font-bold">36 yrs</p>
            <p className="text-[10px] uppercase tracking-wider text-text-muted">Age</p>
          </Card>
          <Card className="flex flex-col items-center gap-1 p-3 text-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><ShieldCheck className="h-4 w-4" /></div>
            <p className="text-sm font-bold">Verified</p>
            <p className="text-[10px] uppercase tracking-wider text-text-muted">Status</p>
          </Card>
        </div>

        {/* PERSONAL INFORMATION — improved hierarchy */}
        <ScrollReveal>
          <SectionCard title="Personal Information" subtitle="Identity and contact details">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Full Name", value: "Jane Doe" },
                { label: "Date of Birth", value: "May 14, 1989" },
                { label: "Gender", value: "Female" },
                { label: "Phone", value: "(555) 123-4567" },
                { label: "Email", value: "jane.doe@email.com" },
                { label: "Height", value: "5'6\" (168 cm)" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-surface-subtle p-3 ring-1 ring-border">
                  <p className="ds-label text-[0.625rem]">{item.label}</p>
                  <p className="mt-1 text-[0.9375rem] font-medium leading-tight text-text-primary">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-xl bg-card p-3 ring-1 ring-border">
              <p className="ds-label text-[0.625rem]">Emergency Contact</p>
              <p className="mt-1 text-sm font-medium">John Doe • (555) 987-6543</p>
            </div>
          </SectionCard>
        </ScrollReveal>

        <ScrollReveal>
          <SectionCard title="Medical Conditions" subtitle="Chronic conditions and diagnoses">
            <StaggerContainer className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {conditions.map((c) => (
                <StaggerItem key={c.name}>
                  <Card className="group p-4 transition-all hover:shadow-level-2 hover:-translate-y-0.5 motion-gpu">
                    <div className="flex items-start justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-subtle text-lg">{c.icon}</span>
                      <Badge variant={c.status === "Managed" ? "success" : c.status === "Monitoring" ? "warning" : "info"} size="sm">{c.status}</Badge>
                    </div>
                    <p className="mt-3 text-[0.9375rem] font-semibold tracking-tight">{c.name}</p>
                    <p className="mt-1 text-xs text-text-muted">Since {c.since}</p>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </SectionCard>
        </ScrollReveal>

        <ScrollReveal>
          <SectionCard title="Allergies" subtitle="Known allergies and reactions">
            <div className="flex flex-wrap gap-2">
              {allergies.map((a) => (
                <Badge key={a} variant="warning" size="default" className="rounded-xl px-3 py-1.5">
                  {a}
                </Badge>
              ))}
            </div>
          </SectionCard>
        </ScrollReveal>

        <ScrollReveal>
          <SectionCard title="Lifestyle" subtitle="Health habits and activities">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Activity", value: "Moderately Active", detail: "30 min walk daily" },
                { label: "Sleep", value: "7.2 hours", detail: "Avg per night" },
                { label: "Smoking", value: "Non-smoker", detail: "Never smoked" },
                { label: "Exercise", value: "3-4x / week", detail: "Cardio & strength" },
              ].map((item) => (
                <Card key={item.label} className="p-3.5">
                  <p className="ds-label text-[0.625rem]">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold">{item.value}</p>
                  <p className="mt-0.5 text-xs text-text-muted">{item.detail}</p>
                </Card>
              ))}
            </div>
          </SectionCard>
        </ScrollReveal>

        <ScrollReveal>
          <SectionCard title="Vaccination History" subtitle="Your immunization record">
            <div className="relative">
              <div className="absolute left-[18px] top-2 bottom-2 w-px bg-border" />
              <div className="space-y-4">
                {vaccinations.map((v) => (
                  <div key={v.name} className="relative flex items-start gap-4 pl-1">
                    <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary shadow-sm">
                      <span className="text-sm">💉</span>
                    </div>
                    <div className="min-w-0 flex-1 rounded-xl bg-surface-subtle p-3 ring-1 ring-border">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold tracking-tight">{v.name}</p>
                          <p className="mt-0.5 text-xs text-text-muted">{v.date}</p>
                        </div>
                        <Badge variant="neutral" size="sm">{v.provider}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </ScrollReveal>

        <ScrollReveal>
          <SectionCard title="Emergency Contacts" subtitle="People to notify">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { name: "John Doe", relation: "Spouse", phone: "(555) 987-6543", email: "john.doe@email.com" },
                { name: "Sarah Doe", relation: "Sister", phone: "(555) 456-7890", email: "sarah.doe@email.com" },
              ].map((contact) => (
                <Card key={contact.name} className="flex items-center gap-3 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-50 text-sm font-bold text-rose-600">{contact.name.split(" ").map((s) => s[0]).join("")}</div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{contact.name}</p>
                    <p className="text-xs text-text-muted">{contact.relation} • {contact.phone}</p>
                    <p className="truncate text-xs text-text-muted">{contact.email}</p>
                  </div>
                </Card>
              ))}
            </div>
          </SectionCard>
        </ScrollReveal>

        <div className="flex gap-2 pb-4">
          <Button variant="secondary" className="flex-1 rounded-2xl">Edit Profile</Button>
          <Button variant="primary" className="flex-1 rounded-2xl">Share Profile</Button>
        </div>
      </div>
    </PageTransition>
  );
}
