"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ArrowRight,
  Lock,
  Zap,
  Clock,
  Building,
  Sparkles,
  CheckCircle2,
  Hospital,
  IndianRupee,
  FileCheck2,
  Stethoscope,
  BadgeCheck,
} from "lucide-react";
import { MOCK_PROVIDERS } from "@/data/insurance";

interface HeroSectionProps {
  onVerifySubmit: (data: {
    patientName: string;
    providerCode: string;
    memberId: string;
    serviceType: string;
  }) => void;
  isLoading?: boolean;
}

export function HeroSection({ onVerifySubmit, isLoading }: HeroSectionProps) {
  const [selectedProvider, setSelectedProvider] = useState("starhealth");
  const [memberId, setMemberId] = useState("");
  const [patientName, setPatientName] = useState("");
  const [serviceType, setServiceType] = useState("Cashless Hospitalization (Planned)");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onVerifySubmit({
      patientName: patientName || "Ananya Sharma",
      providerCode: selectedProvider,
      memberId: memberId || "POL/2024/882134",
      serviceType: serviceType,
    });
  };

  const partnerLogos = MOCK_PROVIDERS.slice(0, 6);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Soft background graphics */}
      <div className="absolute top-0 left-0 w-[40%] h-[70%] bg-gradient-to-br from-brand-200/40 via-brand-accent-100/30 to-transparent rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-10 right-0 w-[45%] h-[80%] bg-gradient-to-bl from-brand-highlight-200/40 via-brand-100/30 to-transparent rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute -bottom-20 left-1/3 w-[35%] h-[50%] bg-gradient-to-t from-brand-accent-200/30 to-transparent rounded-full blur-[90px] pointer-events-none" />

      {/* Grid texture */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b812_1px,transparent_1px),linear-gradient(to_bottom,#94a3b812_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT — Copy & CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left">
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-7"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500" />
              </span>
              <span className="text-xs font-semibold text-brand-700 tracking-wide uppercase">
                IRDAI Registered Insurance Partners
              </span>
              <span className="text-slate-300">|</span>
              <span className="text-xs text-slate-600 font-medium">10,000+ Network Hospitals</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.08] mb-6"
            >
              Cashless treatment,
              <span className="block bg-gradient-to-r from-brand-600 via-brand-accent-600 to-brand-highlight-500 bg-clip-text text-transparent">
                approved in a minute.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Know exactly what your policy covers — eligibility, room-rent cap and claim assistance — before you walk into any of our 10,000+ partner hospitals across India.
            </motion.p>

            {/* Compact eligibility bar on left for quick action */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/60 p-4 sm:p-5"
            >
              <div className="flex flex-col sm:flex-row items-stretch gap-3">
                <div className="relative flex-1 min-w-0">
                  <Building className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-500" />
                  <select
                    value={selectedProvider}
                    onChange={(e) => setSelectedProvider(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 appearance-none cursor-pointer"
                  >
                    {MOCK_PROVIDERS.map((p) => (
                      <option key={p.code} value={p.code}>
                        {p.displayName}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-3 bg-gradient-to-r from-brand-600 to-brand-accent-600 hover:from-brand-700 hover:to-brand-accent-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/20 transition-all flex items-center justify-center gap-2 text-sm shrink-0 cursor-pointer disabled:opacity-70"
                >
                  <Zap className="w-4 h-4" />
                  <span>Check Cashless Eligibility</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.form>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              {[
                { icon: ShieldCheck, label: "IRDAI Partners" },
                { icon: Hospital, label: "10,000+ Hospitals" },
                { icon: Lock, label: "DPDP Compliant" },
              ].map((t, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-xs"
                >
                  <t.icon className="w-3.5 h-3.5 text-brand-600" />
                  {t.label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Premium Visual Composition */}
          <div className="lg:col-span-6 relative">
            {/* Floating container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Main healthcare image */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-brand-900/10 border border-white">
                <img
                  src="/assets/images/hero-healthcare.jpg"
                  alt="Indian doctor coordinating cashless insurance approval at a partner hospital"
                  className="w-full h-[420px] sm:h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />

                {/* Top-left brand chip */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-2xl px-3 py-2 shadow-lg">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-500 to-brand-accent-500 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-white" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-brand-700">DocCursor</p>
                    <p className="text-[10px] text-slate-500">Insurance Cashless Desk</p>
                  </div>
                </div>
              </div>

              {/* Floating: Cashless Approval Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-4 sm:-left-8 w-56 bg-white rounded-2xl border border-slate-200 shadow-xl p-4 z-20"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-brand-highlight-50 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-brand-highlight-600" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">Pre-Auth Approved</p>
                    <p className="text-[10px] text-brand-highlight-600 font-semibold">₹0 Advance Paid</p>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-gradient-to-r from-brand-highlight-500 to-brand-500 rounded-full" />
                </div>
                <p className="text-[10px] text-slate-500 mt-2 flex items-center gap-1">
                  <FileCheck2 className="w-3 h-3" /> Star Health • Policy POL/2024/882134
                </p>
              </motion.div>

              {/* Floating: Coverage Amount Card */}
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-7 right-2 sm:-right-6 w-52 bg-white rounded-2xl border border-slate-200 shadow-xl p-4 z-20"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">Sum Insured</span>
                  <IndianRupee className="w-4 h-4 text-brand-500" />
                </div>
                <p className="text-2xl font-extrabold text-slate-900 tracking-tight">₹25,00,000</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Family Floater • HDFC ERGO</p>
                <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-brand-highlight-600">
                  <BadgeCheck className="w-3.5 h-3.5" /> 98% Claims Resolved
                </div>
              </motion.div>

              {/* Floating: Network Hospital mini card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-24 -left-2 sm:-left-10 w-44 bg-white/95 backdrop-blur-sm rounded-2xl border border-slate-200 shadow-lg p-3 z-20"
              >
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-brand-accent-50 flex items-center justify-center">
                    <Hospital className="w-4 h-4 text-brand-accent-600" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">14,000+ Network</p>
                    <p className="text-[10px] text-slate-500">Hospitals Pan-India</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating: 24x7 support chip */}
              <motion.div
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-28 -right-3 sm:-right-10 flex items-center gap-2 bg-white rounded-full border border-slate-200 shadow-lg pl-2 pr-3 py-1.5 z-20"
              >
                <span className="w-7 h-7 rounded-full bg-brand-500 flex items-center justify-center">
                  <Stethoscope className="w-3.5 h-3.5 text-white" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] font-bold text-slate-900">24×7 Help Desk</p>
                  <p className="text-[9px] text-slate-500">1800 266 4737</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Partner logo strip below image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-6 flex items-center justify-center gap-3 flex-wrap"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Trusted Insurers
              </span>
              {partnerLogos.map((p) => (
                <div
                  key={p.code}
                  className="w-20 h-9 bg-white border border-slate-200 rounded-lg overflow-hidden flex items-center justify-center shadow-xs"
                  title={p.displayName}
                >
                  <img src={p.logoUrl} alt={p.logoAlt} className="w-full h-full object-contain p-1" loading="lazy" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
