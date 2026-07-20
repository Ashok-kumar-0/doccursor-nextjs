"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  HandCoins,
  Timer,
  FileCheck2,
  Users,
  CheckCircle2,
  Lock,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

export function BenefitsSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const benefits = [
    {
      id: 0,
      title: "Cashless Hospitalization",
      subtitle: "₹0 advance at network hospitals",
      description:
        "Walk into any of our 10,000+ network hospitals and get treated without paying upfront. The insurer settles the approved bill directly — no reimbursements to chase.",
      icon: HandCoins,
      accentColor: "from-brand-500 to-brand-highlight-500",
      highlight: "₹0 Advance",
      stats: "10,000+ Network Hospitals",
      points: [
        "Planned & emergency admissions handled end-to-end",
        "Room-rent cap and sub-limits shown before admission",
        "Surgery, ICU & consumables billed directly to insurer",
        "Non-medical chargeables flagged in advance",
      ],
    },
    {
      id: 1,
      title: "60-Min Emergency Pre-Auth",
      subtitle: "Direct insurer & TPA coordination",
      description:
        "Our dedicated pre-authorization desk works directly with your insurer and their TPA so approvals don't hold up treatment — planned cases settled within 1–4 hours, emergencies escalated within 60 minutes.",
      icon: Timer,
      accentColor: "from-brand-accent-500 to-brand-500",
      highlight: "TPA Liaison",
      stats: "60-min Emergency SLA",
      points: [
        "Dedicated pre-auth desk at every partner hospital",
        "Real-time approval status on call, SMS & WhatsApp",
        "Escalation matrix for ICU and emergency admissions",
        "Query responses prepared by our specialists",
      ],
    },
    {
      id: 2,
      title: "Zero-Paperwork Claims",
      subtitle: "Hassle-free claim assistance",
      description:
        "No chasing claim forms or faxing documents. We file the standard IRDAI claim documentation on your behalf and track the claim till the final settlement is completed.",
      icon: FileCheck2,
      accentColor: "from-brand-accent-500 to-brand-700",
      highlight: "Done-For-You",
      stats: "98% Desk-Resolved Claims",
      points: [
        "Discharge summary & bills digitized at the hospital",
        "TPA queries answered by our claim specialists",
        "Reimbursement dockets filed within 24 hours",
        "Status tracking till amount is credited",
      ],
    },
    {
      id: 3,
      title: "Family Floater & AYUSH Guidance",
      subtitle: "₹5L – ₹1Cr coverage options",
      description:
        "Confused between floater and individual covers? Our desk maps your family's needs to the right plan structure — including AYUSH coverage, maternity waiting periods and OPD riders.",
      icon: Users,
      accentColor: "from-brand-highlight-500 to-brand-500",
      highlight: "IRDAI Norms",
      stats: "₹5L – ₹1Cr Covers",
      points: [
        "Family floater vs individual plan comparison",
        "AYUSH inpatient cover per IRDAI mandate",
        "Maternity & newborn waiting-period clarity",
        "Senior citizen and super top-up guidance",
      ],
    },
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background ambient shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Premium Header with Image */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-900/20 mb-12">
          <img
            src="/assets/img/family-protection.jpg"
            alt="Indian family protected by a family floater health insurance plan"
            className="w-full h-72 sm:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/30 via-slate-900/10 to-transparent" />
          <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-200 text-xs font-extrabold mb-4 backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5" /> Built for Indian Healthcare
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1] mb-4">
                Why families trust DocCursor with their claims
              </h2>
              <p className="text-sm sm:text-base text-slate-200/80 max-w-lg">
                One dedicated insurance desk for cashless pre-auth, TPA coordination and claim settlement — so you never have to run around during a medical emergency.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Benefit Feature Highlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Navigation Tab Cards */}
          <div className="lg:col-span-5 space-y-3">
            {benefits.map((b) => {
              const Icon = b.icon;
              const isActive = activeTab === b.id;
              return (
                <div
                  key={b.id}
                  onClick={() => setActiveTab(b.id)}
                  className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-white border-brand-500 shadow-xl shadow-brand-500/10 ring-1 ring-brand-500"
                      : "bg-white/60 border-slate-200 hover:bg-white:bg-slate-900"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-white bg-gradient-to-tr ${b.accentColor} shadow-md`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-slate-900">{b.title}</h3>
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                          {b.highlight}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{b.subtitle}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Expanded Preview Panel */}
          <div className="lg:col-span-7">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="h-full bg-white rounded-3xl border border-slate-200/80 p-8 shadow-xl flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white bg-gradient-to-tr ${benefits[activeTab].accentColor} shadow-lg`}
                    >
                      {React.createElement(benefits[activeTab].icon, { className: "w-6 h-6" })}
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900">
                        {benefits[activeTab].title}
                      </h3>
                      <p className="text-xs font-semibold text-brand-600">
                        {benefits[activeTab].subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-extrabold px-3 py-1 bg-slate-100 text-slate-800 rounded-full border border-slate-200">
                    {benefits[activeTab].stats}
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {benefits[activeTab].description}
                </p>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    What our insurance desk handles
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {benefits[activeTab].points.map((pt, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/60"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                        <span className="text-xs font-medium text-slate-800">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Trust Banner */}
              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1.5 font-medium">
                  <Lock className="w-3.5 h-3.5 text-brand-600" /> DPDP-Compliant Health Data Handling
                </span>
                <span className="font-bold text-slate-900 flex items-center gap-1">
                  Transparent Claim Assistance <ArrowUpRight className="w-3.5 h-3.5 text-brand-500" />
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
