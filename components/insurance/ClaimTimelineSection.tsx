"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  FileText,
  Send,
  CheckCircle2,
  Clock,
  Play,
  Check,
  FileCheck2,
  RefreshCw,
} from "lucide-react";
import { CLAIM_STEPS } from "@/data/insurance";

export function ClaimTimelineSection() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveStep(0);

    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= CLAIM_STEPS.length - 1) {
          clearInterval(interval);
          setIsSimulating(false);
          return CLAIM_STEPS.length - 1;
        }
        return prev + 1;
      });
    }, 1200);
  };

  const getStepIcon = (name: string) => {
    switch (name) {
      case "ShieldCheck":
        return ShieldCheck;
      case "FileText":
        return FileText;
      case "Send":
        return Send;
      case "CheckCircle2":
        return CheckCircle2;
      default:
        return ShieldCheck;
    }
  };

  return (
    <section id="timeline" className="py-24 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200/60 text-xs font-bold mb-4">
            <Clock className="w-3.5 h-3.5" />
            Cashless Claim Process
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            From admission to discharge — we handle the insurer
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base">
            Our insurance desk coordinates directly with your TPA at every step, so you can focus on recovery instead of paperwork.
          </p>

          <button
            onClick={runSimulation}
            disabled={isSimulating}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold shadow-md hover:bg-slate-800 transition-all cursor-pointer disabled:opacity-50"
          >
            {isSimulating ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-brand-400" />
                <span>Simulating Cashless Workflow...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Simulate Cashless Pre-Auth Flow</span>
              </>
            )}
          </button>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {/* Connector Line on Desktop */}
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-slate-200 z-0" />

          {CLAIM_STEPS.map((s, index) => {
            const isCurrent = activeStep === index;
            const isPassed = activeStep > index;

            return (
              <motion.div
                key={s.stepNumber}
                onClick={() => setActiveStep(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`relative z-10 bg-slate-50 rounded-3xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isCurrent
                    ? "border-brand-500 shadow-xl shadow-brand-500/10 ring-2 ring-brand-500/20 bg-white"
                    : isPassed
                    ? "border-brand-highlight-500/40 bg-brand-highlight-50/20"
                    : "border-slate-200/80 opacity-80"
                }`}
              >
                <div>
                  {/* Step Badge & Number */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-sm transition-all ${
                        isCurrent
                          ? "bg-brand-600 text-white shadow-md shadow-brand-600/30 scale-110"
                          : isPassed
                          ? "bg-brand-highlight-600 text-white"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {isPassed ? <Check className="w-6 h-6" /> : s.stepNumber}
                    </div>

                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                      {s.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-1">{s.title}</h3>

                  <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 mb-3">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{s.duration}</span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{s.description}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200 text-[11px] font-semibold text-slate-500 flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-brand-500" />
                  <span>{s.detail}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Documents Callout with Visual */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-center max-w-5xl mx-auto">
          <div className="md:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-slate-900/10">
              <img
                src="/assets/img/hero-healthcare.jpg"
                alt="Indian doctor and insurance help desk at a network hospital"
                className="w-full h-52 md:h-60 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-brand-300">
                  DocCursor Insurance Desk
                </p>
                <p className="text-sm font-bold text-white">Present at every partner hospital</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8">
            <div className="space-y-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-600" /> Documents for Cashless Pre-Auth
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Keep only 3 things handy — your <span className="font-semibold text-slate-900">health card</span> (or policy number), a{" "}
                <span className="font-semibold text-slate-900">government photo ID</span> (Aadhaar / PAN), and the{" "}
                <span className="font-semibold text-slate-900">doctor&rsquo;s admission note</span>. Our desk takes it from there.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] font-bold text-brand-highlight-600 bg-brand-highlight-50 px-3 py-1.5 rounded-full border border-brand-highlight-200">
                  24×7 Insurance Help Desk
                </span>
                <span className="text-[11px] font-bold text-brand-700 bg-brand-50 px-3 py-1.5 rounded-full border border-brand-200">
                  Claim Forms Filed For You
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
