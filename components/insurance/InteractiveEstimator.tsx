"use client";

import React, { useState, useMemo } from "react";
import {
  Calculator,
  TrendingDown,
  Sparkles,
  ShieldCheck,
  Info,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";

const formatINR = (n: number) =>
  n.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

export function InteractiveEstimator() {
  const [procedureCost, setProcedureCost] = useState<number>(150000);
  const [serviceCategory, setServiceCategory] = useState<string>("surgery");
  const [waitingCompleted, setWaitingCompleted] = useState<boolean>(true);
  const [planType, setPlanType] = useState<"individual" | "floater" | "senior">("floater");

  const calculation = useMemo(() => {
    // insurerPaysPct: typical share of the negotiated network bill paid by insurer
    // discount: negotiated network tariff discount vs retail hospital rates
    let insurerPaysPct = 0.9;
    let discount = 0.4;

    if (serviceCategory === "daycare") {
      insurerPaysPct = 0.97;
      discount = 0.35;
    } else if (serviceCategory === "surgery") {
      insurerPaysPct = 0.9;
      discount = 0.4;
    } else if (serviceCategory === "maternity") {
      insurerPaysPct = 0.85;
      discount = 0.35;
    } else if (serviceCategory === "icu") {
      insurerPaysPct = 0.92;
      discount = 0.45;
    } else if (serviceCategory === "opd") {
      insurerPaysPct = 0.6;
      discount = 0.2;
    }

    if (planType === "floater") insurerPaysPct = Math.min(0.98, insurerPaysPct + 0.02);
    if (planType === "senior") insurerPaysPct = Math.max(0.55, insurerPaysPct - 0.08); // senior co-pay norms
    if (!waitingCompleted) insurerPaysPct = Math.max(0.5, insurerPaysPct - 0.1);

    const retailBill = procedureCost;
    const networkTariff = Math.round(retailBill * (1 - discount));
    const outOfPocket = Math.round(networkTariff * (1 - insurerPaysPct));
    const totalSavings = Math.max(0, retailBill - outOfPocket);
    const percentageSaved = Math.round((totalSavings / retailBill) * 100);

    return {
      retailBill,
      networkTariff,
      outOfPocket,
      totalSavings,
      percentageSaved,
    };
  }, [procedureCost, serviceCategory, waitingCompleted, planType]);

  return (
    <section id="estimator" className="py-24 bg-slate-100 relative overflow-hidden">
      {/* Background glow graphics */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-accent-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold mb-4">
            <Calculator className="w-3.5 h-3.5 text-brand-600" />
            Cashless Savings Estimator
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            See your hospital bill before you admit
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-700">
            Compare retail hospital rates with insurer-negotiated cashless tariffs across Indian network hospitals.
          </p>
        </div>

        {/* Estimator Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          {/* Controls Panel */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-600 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" /> Policy Parameters
              </span>
              <span className="text-xs text-slate-500 font-medium">Real-Time Estimate</span>
            </div>

            {/* Care Category */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">Care Category</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: "daycare", label: "Day Care" },
                  { id: "surgery", label: "Planned Surgery" },
                  { id: "maternity", label: "Maternity" },
                  { id: "icu", label: "ICU / Hospitalization" },
                  { id: "opd", label: "OPD & Tests" },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setServiceCategory(cat.id)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      serviceCategory === cat.id
                        ? "bg-brand-600 text-white shadow-md"
                        : "bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Slider: Retail Hospital Bill */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-700">Typical Retail Hospital Bill</label>
                <span className="text-sm font-extrabold text-slate-900 font-mono">{formatINR(procedureCost)}</span>
              </div>
              <input
                type="range"
                min="25000"
                max="500000"
                step="5000"
                value={procedureCost}
                onChange={(e) => setProcedureCost(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-500"
                aria-label="Typical retail hospital bill amount in rupees"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>₹25K (Day Care)</span>
                <span>₹2.5L (Surgery)</span>
                <span>₹5L (Cardiac / ICU)</span>
              </div>
            </div>

            {/* Waiting Period Toggle */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">Waiting Period Status</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setWaitingCompleted(true)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    waitingCompleted
                      ? "bg-brand-highlight-50 text-brand-highlight-700 border border-brand-highlight-200"
                      : "bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                </button>
                <button
                  type="button"
                  onClick={() => setWaitingCompleted(false)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    !waitingCompleted
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : "bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200"
                    }`}
                  >
                    <Info className="w-3.5 h-3.5" /> Under Waiting Period
                </button>
              </div>
            </div>

            {/* Plan Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">Plan Type</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "individual", label: "Individual ₹5L" },
                  { id: "floater", label: "Family Floater ₹10L" },
                  { id: "senior", label: "Senior Citizen ₹25L" },
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setPlanType(tier.id as "individual" | "floater" | "senior")}
                    className={`py-2 px-2.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                      planType === tier.id
                        ? "bg-brand-accent-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200"
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Savings Result Card */}
            <div className="lg:col-span-6 bg-gradient-to-br from-brand-50 via-white to-brand-accent-50 rounded-3xl p-8 border border-brand-200 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-brand-600" />
                <span className="text-xs font-extrabold uppercase tracking-widest text-brand-700">
                  Your Estimated Out-of-Pocket
                </span>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-brand-500/20 text-brand-700 border border-brand-200 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-brand-600" /> Save {calculation.percentageSaved}%
              </span>
            </div>

            {/* Big Numbers */}
            <div className="space-y-4">
              <div>
                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                  Cashless network tariff — you pay approximately
                </span>
                <div className="text-5xl font-extrabold text-slate-900 tracking-tight mt-1 flex items-baseline gap-2">
                  <span className="text-brand-600 font-mono">{formatINR(calculation.outOfPocket)}</span>
                  <span className="text-xs font-bold text-slate-500">/ estimated</span>
                </div>
              </div>

              {/* Comparison Rows */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-2.5 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Retail Hospital Bill (non-network):</span>
                  <span className="line-through font-mono text-slate-500">{formatINR(calculation.retailBill)}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Cashless Network Tariff:</span>
                  <span className="font-mono text-slate-900 font-bold">{formatINR(calculation.networkTariff)}</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-brand-700 text-sm">
                  <span>Total Savings on DocCursor:</span>
                  <span className="font-mono text-brand-highlight-600">{formatINR(calculation.totalSavings)}</span>
                </div>
              </div>

              {/* Disclaimer Callout */}
              <div className="pt-2">
                <div className="p-3.5 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center gap-3">
                  <TrendingDown className="w-5 h-5 text-brand-400 shrink-0" />
                  <p className="text-xs text-brand-200 font-medium">
                    Estimate excludes non-medical consumables as per the IRDAI standard exclusion list — our help desk flags all such items before admission, so there are no surprises at discharge.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
