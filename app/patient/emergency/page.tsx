"use client";

import PageHeader from "@/components/patient/PageHeader";
import SectionCard from "@/components/patient/SectionCard";
import EmergencyContactCard from "@/components/patient/EmergencyContactCard";
import EmergencyAlertCard from "@/components/patient/EmergencyAlertCard";

export default function EmergencyHub() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Emergency banner */}
      <div className="rounded-3xl bg-gradient-to-br from-rose-600 to-rose-800 p-6 sm:p-8 text-white shadow-xl mb-6">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-white/15 text-3xl">🆘</div>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Emergency Hub</h1>
            <p className="text-white/80 text-sm mt-1">Your critical health information — accessible in seconds</p>
            <div className="flex flex-wrap gap-3 mt-4">
              <a href="tel:911" className="rounded-xl bg-white text-rose-700 px-6 py-3 text-sm font-bold hover:bg-rose-50 transition-colors shadow-lg flex items-center gap-2">
                <span className="text-lg">📞</span>
                Call 911
              </a>
              <a href="tel:+15551234567" className="rounded-xl bg-white/20 backdrop-blur-sm text-white px-6 py-3 text-sm font-semibold hover:bg-white/30 transition-colors flex items-center gap-2">
                <span className="text-lg">📞</span>
                Emergency Contact
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Critical Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Medical Alerts */}
          <SectionCard title="Medical Alerts" subtitle="Critical health information for responders">
            <div className="space-y-2">
              <EmergencyAlertCard label="Blood Type" value="A+ (Universal Recipient)" icon="🩸" severity="critical" />
              <EmergencyAlertCard label="Severe Allergy" value="Penicillin — Anaphylactic risk" icon="⚠️" severity="critical" />
              <EmergencyAlertCard label="Chronic Condition" value="Type 2 Diabetes — Requires monitoring" icon="🩸" severity="warning" />
              <EmergencyAlertCard label="Chronic Condition" value="Hypertension — Under medication" icon="❤️" severity="info" />
              <EmergencyAlertCard label="Current Medications" value="Metformin, Lisinopril, Atorvastatin" icon="💊" severity="info" />
            </div>
          </SectionCard>

          {/* Emergency Medical Summary */}
          <SectionCard title="Emergency Medical Summary" subtitle="For healthcare providers">
            <div className="rounded-xl bg-[#fafcff] border border-[#eef2f6] p-4 text-sm text-[#4a5b6e] leading-relaxed">
              <p className="mb-2"><strong className="text-[#1a2a3a]">Name:</strong> Jane Doe</p>
              <p className="mb-2"><strong className="text-[#1a2a3a]">DOB:</strong> May 14, 1989 (36 yrs)</p>
              <p className="mb-2"><strong className="text-[#1a2a3a]">Blood Type:</strong> A+</p>
              <p className="mb-2"><strong className="text-[#1a2a3a]">Conditions:</strong> Type 2 Diabetes, Hypertension, Asthma (controlled)</p>
              <p className="mb-2"><strong className="text-[#1a2a3a]">Allergies:</strong> Penicillin, Sulfa Drugs, Latex</p>
              <p className="mb-2"><strong className="text-[#1a2a3a]">Current Medications:</strong> Metformin 500mg (bid), Lisinopril 10mg (qd), Atorvastatin 20mg (qd)</p>
              <p><strong className="text-[#1a2a3a]">Primary Physician:</strong> Dr. Sarah Chen · (555) 234-5678</p>
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          {/* Emergency Contacts */}
          <SectionCard title="Emergency Contacts" subtitle="People to notify">
            <div className="space-y-3">
              <EmergencyContactCard name="John Doe" relation="Spouse" phone="(555) 987-6543" priority="primary" />
              <EmergencyContactCard name="Sarah Doe" relation="Sister" phone="(555) 456-7890" />
            </div>
          </SectionCard>

          {/* Healthcare Access */}
          <SectionCard title="Healthcare Access" subtitle="Your care information">
            <div className="space-y-3">
              <div className="rounded-xl border border-[#eef2f6] p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🏥</span>
                  <p className="text-sm font-semibold text-[#1a2a3a]">Primary Hospital</p>
                </div>
                <p className="text-xs text-[#6b7f94]">City Medical Center</p>
                <p className="text-xs text-[#6b7f94]">123 Health Ave, Suite 210</p>
                <p className="text-xs text-[#6b7f94]">(555) 123-4567</p>
              </div>
              <div className="rounded-xl border border-[#eef2f6] p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">👨‍⚕️</span>
                  <p className="text-sm font-semibold text-[#1a2a3a]">Primary Physician</p>
                </div>
                <p className="text-xs text-[#6b7f94]">Dr. Sarah Chen</p>
                <p className="text-xs text-[#6b7f94]">Internal Medicine</p>
                <p className="text-xs text-[#6b7f94]">(555) 234-5678</p>
              </div>
              <div className="rounded-xl border border-[#eef2f6] p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🛡️</span>
                  <p className="text-sm font-semibold text-[#1a2a3a]">Insurance</p>
                </div>
                <p className="text-xs text-[#6b7f94]">Aetna Gold Plus PPO</p>
                <p className="text-xs text-[#6b7f94]">Policy: AET-987654-01</p>
                <p className="text-xs text-[#6b7f94]">(800) 555-1234</p>
              </div>
            </div>
          </SectionCard>

          <a
            href="tel:911"
            className="flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-4 text-sm font-bold text-white hover:bg-rose-700 transition-colors shadow-lg animate-pulse"
          >
            <span className="text-xl">📞</span>
            Call 911 Now
          </a>
        </div>
      </div>
    </div>
  );
}
