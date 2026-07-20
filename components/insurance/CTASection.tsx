"use client";

import React from "react";
import {
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  Sparkles,
  Hospital,
  Lock,
} from "lucide-react";

interface CTASectionProps {
  onOpenVerifyModal: () => void;
}

export function CTASection({ onOpenVerifyModal }: CTASectionProps) {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-brand-600 via-brand-accent-600 to-brand-highlight-500 p-8 sm:p-14 text-white overflow-hidden shadow-2xl shadow-brand-600/20">
          {/* Background glowing particles */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-accent-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" /> IRDAI Registered Insurer Partners
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Get treated.
                <br />
                We&rsquo;ll handle the claim.
              </h2>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
                Check your policy&rsquo;s cashless eligibility in under a minute and walk into
                10,000+ partner hospitals across India — trusted by thousands of patients every year.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={onOpenVerifyModal}
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-accent-500 hover:from-brand-600 hover:to-brand-accent-600 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-brand-500/25 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Check Cashless Eligibility</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>

                <a
                  href="/"
                  className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-all flex items-center gap-2"
                >
                  <Hospital className="w-4 h-4 text-brand-400" />
                  <span>Explore Network Hospitals</span>
                </a>
              </div>
            </div>

            {/* Right Call Box */}
            <div className="lg:col-span-4 bg-white/95 rounded-2xl p-6 border border-white/40 space-y-4 text-center shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-brand-100 border border-brand-200 flex items-center justify-center text-brand-600 mx-auto">
                <PhoneCall className="w-6 h-6 animate-bounce" />
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-brand-700 tracking-wider">
                  24×7 Insurance Help Desk
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">Prefer to talk?</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Speak directly with a cashless claim specialist in English or Hindi.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <a href="tel:18002664737" className="text-lg font-mono font-extrabold text-brand-600 hover:underline">
                  1800 266 4737
                </a>
                <p className="text-[10px] text-slate-500 mt-0.5">Free eligibility & pre-auth guidance</p>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500">
                <Lock className="w-3 h-3 text-brand-500" /> DPDP Compliant • IRDAI-Regulated Partners
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
