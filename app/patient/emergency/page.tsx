"use client";

import SectionCard from "@/components/patient/SectionCard";
import EmergencyContactCard from "@/components/patient/EmergencyContactCard";
import EmergencyAlertCard from "@/components/patient/EmergencyAlertCard";
import { EmergencyCard } from "@/components/ui/emergency-card";
import { PageTransition } from "@/motion/components/PageTransition";
import { ScrollReveal } from "@/motion/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function EmergencyHub() {
  return (
    <PageTransition>
      <div className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-5 pb-28 sm:max-w-6xl sm:px-6 lg:px-8 sm:pb-6">
        <div className="space-y-1">
          <p className="ds-label text-rose-600">Emergency</p>
          <h1 className="ds-heading">Critical health information</h1>
          <p className="text-[0.9375rem] leading-relaxed text-text-muted">Accessible in seconds for you and first responders.</p>
        </div>

        <ScrollReveal>
          <EmergencyCard title="Need urgent help?" description="24/7 emergency assistance. Your location and medical summary will be shared instantly." phoneNumber="911" location="Share live location with responders" variant="critical" onCall={() => (window.location.href = "tel:911")} />
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-3">
          <a href="tel:911" className="flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-rose-600 text-sm font-bold text-white shadow-floating">
            <Phone className="h-4 w-4" /> Call 911
          </a>
          <a href="tel:+15551234567" className="flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-border bg-card text-sm font-semibold">
            <Phone className="h-4 w-4" /> Emergency Contact
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <ScrollReveal>
              <SectionCard title="Medical Alerts" subtitle="For first responders">
                <div className="space-y-2.5">
                  <EmergencyAlertCard label="Blood Type" value="A+ (Universal Recipient)" icon="🩸" severity="critical" />
                  <EmergencyAlertCard label="Severe Allergy" value="Penicillin — Anaphylactic risk" icon="⚠️" severity="critical" />
                  <EmergencyAlertCard label="Chronic Condition" value="Type 2 Diabetes — Requires monitoring" icon="🩸" severity="warning" />
                  <EmergencyAlertCard label="Chronic Condition" value="Hypertension — Under medication" icon="❤️" severity="info" />
                  <EmergencyAlertCard label="Current Medications" value="Metformin, Lisinopril, Atorvastatin" icon="💊" severity="info" />
                </div>
              </SectionCard>
            </ScrollReveal>

            <ScrollReveal>
              <SectionCard title="Emergency Medical Summary" subtitle="For healthcare providers">
                <div className="rounded-xl bg-card-muted p-4 ring-1 ring-border">
                  <dl className="grid grid-cols-1 gap-3 text-sm">
                    <div className="flex justify-between gap-4 border-b border-border py-2 last:border-0"><dt className="font-medium text-text-muted">Name</dt><dd className="font-semibold">Jane Doe</dd></div>
                    <div className="flex justify-between gap-4 border-b border-border py-2"><dt className="font-medium text-text-muted">DOB</dt><dd>May 14, 1989 (36 yrs)</dd></div>
                    <div className="flex justify-between gap-4 border-b border-border py-2"><dt className="font-medium text-text-muted">Blood Type</dt><dd className="font-bold text-rose-600">A+</dd></div>
                    <div className="flex justify-between gap-4 border-b border-border py-2"><dt className="font-medium text-text-muted">Conditions</dt><dd className="text-right">Type 2 Diabetes, Hypertension, Asthma</dd></div>
                    <div className="flex justify-between gap-4 border-b border-border py-2"><dt className="font-medium text-text-muted">Allergies</dt><dd className="font-medium text-rose-600">Penicillin, Sulfa, Latex</dd></div>
                    <div className="flex justify-between gap-4 py-2"><dt className="font-medium text-text-muted">Primary Physician</dt><dd>Dr. Sarah Chen • (555) 234-5678</dd></div>
                  </dl>
                </div>
              </SectionCard>
            </ScrollReveal>
          </div>

          <div className="space-y-5">
            <SectionCard title="Emergency Contacts" subtitle="People to notify">
              <div className="space-y-3">
                <EmergencyContactCard name="John Doe" relation="Spouse" phone="(555) 987-6543" priority="primary" />
                <EmergencyContactCard name="Sarah Doe" relation="Sister" phone="(555) 456-7890" />
              </div>
            </SectionCard>

            <SectionCard title="Healthcare Access" subtitle="Your care information">
              <div className="space-y-3">
                {[
                  { icon: "🏥", title: "Primary Hospital", lines: ["City Medical Center", "123 Health Ave, Suite 210", "(555) 123-4567"] },
                  { icon: "👨‍⚕️", title: "Primary Physician", lines: ["Dr. Sarah Chen", "Internal Medicine", "(555) 234-5678"] },
                  { icon: "🛡️", title: "Insurance", lines: ["Aetna Gold Plus PPO", "Policy: AET-987654-01", "(800) 555-1234"] },
                ].map((h) => (
                  <div key={h.title} className="rounded-xl border border-border bg-card p-4">
                    <p className="flex items-center gap-2 text-sm font-semibold"><span className="text-base">{h.icon}</span> {h.title}</p>
                    <div className="mt-2 space-y-0.5">
                      {h.lines.map((l) => (
                        <p key={l} className="text-xs text-text-muted">{l}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[480px] items-center gap-2 border-t border-border bg-card/95 p-4 backdrop-blur-xl sm:hidden">
          <Button variant="secondary" className="flex-1 rounded-xl" size="lg">Share Location</Button>
          <a href="tel:911" className="flex h-11 flex-[1.4] items-center justify-center gap-2 rounded-xl bg-rose-600 text-sm font-bold text-white shadow-floating">
            <Phone className="h-4 w-4" /> Call 911 Now
          </a>
        </div>
      </div>
    </PageTransition>
  );
}
