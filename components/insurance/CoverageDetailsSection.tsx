"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Video,
  Hospital,
  Clock,
  Heart,
  Leaf,
  ClipboardList,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
} from "lucide-react";
import { MOCK_COVERAGE_SERVICES } from "@/data/insurance";

export function CoverageDetailsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Cashless Hospitalization",
    "Day Care Procedures",
    "OPD & e-Consult",
    "Maternity & Newborn",
    "AYUSH Treatment",
    "Pre & Post Hospitalization",
  ];

  const filteredServices = MOCK_COVERAGE_SERVICES.filter((s) => {
    if (selectedCategory === "All") return true;
    return s.category === selectedCategory;
  });

  const getCategoryIcon = (name: string) => {
    switch (name) {
      case "Hospital":
        return Hospital;
      case "Clock":
        return Clock;
      case "Video":
        return Video;
      case "Heart":
        return Heart;
      case "Leaf":
        return Leaf;
      case "ClipboardList":
        return ClipboardList;
      default:
        return Hospital;
    }
  };

  return (
    <section id="coverage" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Visual */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="relative rounded-3xl overflow-hidden mb-8 shadow-2xl shadow-slate-200/40">
            <img
              src="/assets/img/doctor-consult.jpg"
              alt="Indian doctor explaining cashless coverage to a patient during a teleconsultation"
              className="w-full h-64 sm:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-slate-900/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between">
              <div className="text-left">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-brand-accent-300 mb-1">
                  Network Hospital Coverage
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Every plan mapped to what it actually pays
                </h3>
              </div>
              <div className="hidden sm:flex w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 items-center justify-center shrink-0">
                <IndianRupee className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-accent-50 text-brand-accent-700 border border-brand-accent-200/60 text-xs font-bold mb-4">
            <IndianRupee className="w-3.5 h-3.5" />
            Transparent Coverage Mapping
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What your plan covers, in plain language
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Cashless hospitalization, day care, AYUSH, OPD — see typical insurer payments, pre-auth needs and your expected out-of-pocket before you book.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-brand-600 to-brand-accent-600 text-white shadow-md shadow-brand-600/20"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid of Coverage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const IconComp = getCategoryIcon(service.iconName);
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-slate-50 rounded-3xl border border-slate-200/80 p-6 flex flex-col justify-between hover:border-brand-500/40 transition-all shadow-xs hover:shadow-xl"
                >
                  <div>
                    {/* Top Row: Icon & Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-brand-500/10 flex items-center justify-center text-brand-600">
                        <IconComp className="w-5 h-5" />
                      </div>

                      <div className="flex items-center gap-2">
                        {service.preAuth ? (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> Cashless Pre-Auth
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-brand-highlight-50 text-brand-highlight-700 border border-brand-highlight-200 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> No Pre-Auth Needed
                          </span>
                        )}
                      </div>
                    </div>

                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-600">
                      {service.category}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5 mb-2">
                      {service.serviceName}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-5">
                      {service.description}
                    </p>

                    {/* Insurer coverage meter */}
                    <div className="mb-5 bg-white p-3.5 rounded-2xl border border-slate-200/80 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-500">Typical Insurer Pays</span>
                        <span className="text-brand-600">
                          {service.coveragePercent}% of eligible bill
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-brand-500 to-brand-accent-500 rounded-full transition-all duration-500"
                          style={{ width: `${service.coveragePercent}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 pt-1">
                        <span>Your Estimated Out-of-Pocket:</span>
                        <span className="text-slate-900 font-extrabold">{service.typicalCopay}</span>
                      </div>
                    </div>

                    {/* Included Features */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Included in coverage
                      </span>
                      {service.benefits.map((b, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-slate-700 font-medium"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Footer */}
                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Cashless Network Tariff</span>
                    <span className="font-bold text-brand-600">
                      IRDAI-Compliant Claim
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
