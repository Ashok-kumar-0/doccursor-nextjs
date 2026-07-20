"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building, Search, ChevronRight } from "lucide-react";
import { Provider } from "@/data/insurance";

interface InsurancePartnersSectionProps {
  providers: Provider[];
  onSelectProvider: (provider: Provider) => void;
}

export function InsurancePartnersSection({ providers, onSelectProvider }: InsurancePartnersSectionProps) {
  const [filterType, setFilterType] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProviders = useMemo(() => {
    return providers.filter((p) => {
      const matchesType = filterType === "All" || p.type === filterType;
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.coverageTier.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [providers, filterType, searchQuery]);

  const filters: { id: string; label: string }[] = [
    { id: "All", label: "All Insurers" },
    { id: "Health Specialist", label: "Health Specialists" },
    { id: "General Insurer", label: "General Insurers" },
    { id: "Govt Scheme", label: "Govt Schemes" },
  ];

  return (
    <section id="partners" className="py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200/60 text-xs font-bold mb-4">
            <Building className="w-3.5 h-3.5" />
            IRDAI Registered Insurance Partners
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            India&rsquo;s leading health insurers, one cashless desk
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            From Star Health to HDFC ERGO to Ayushman Bharat — DocCursor coordinates your cashless pre-authorization and claim settlement directly with the insurer and their TPA.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="max-w-4xl mx-auto mb-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-2.5 rounded-2xl border border-slate-200">
          <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterType(f.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  filterType === f.id
                    ? "bg-white text-brand-700 shadow-xs border border-slate-200"
                    : "text-slate-600 hover:text-slate-900:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search insurer or plan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs font-medium text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-brand-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Grid of Partner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProviders.map((p, index) => (
              <motion.div
                key={p.code}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="group bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-xl hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
              >
                {p.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-brand-500 to-brand-accent-500 text-white text-[9px] font-extrabold px-3 py-1 rounded-bl-xl uppercase tracking-wider shadow-xs">
                    Popular
                  </div>
                )}

                <div>
                  {/* Logo + Name */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-16 h-10 rounded-lg overflow-hidden bg-white border border-slate-200/70 shadow-xs shrink-0 group-hover:border-brand-300 transition-colors">
                      <img
                        src={p.logoUrl}
                        alt={p.logoAlt}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-600 transition-colors leading-tight">
                        {p.displayName}
                      </h3>
                      <span className="text-[10px] font-semibold text-slate-500">
                        {p.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 mb-4">
                    {p.description}
                  </p>

                  {/* Coverage Details */}
                  <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Hospitalization</span>
                      <span className="font-bold text-brand-600">{p.hospitalizationCover}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Network Hospitals</span>
                      <span className="font-semibold text-slate-800">{p.networkHospitals}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Sum Insured</span>
                      <span className="font-semibold text-slate-800">{p.sumInsuredRange}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-500">Claim Settlement*</span>
                      <span className="font-extrabold text-brand-highlight-600">
                        {p.claimSettlementRatio}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action */}
                <div className="pt-4 mt-4 border-t border-slate-100">
                  <button
                    onClick={() => onSelectProvider(p)}
                    className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>View Cashless Coverage</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProviders.length === 0 && (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-sm font-semibold text-slate-600">
              No insurers matched your search for &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
              Don&rsquo;t worry — DocCursor still supports reimbursement claims for most Indian health insurers. Our desk prepares your complete claim file.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setFilterType("All");
              }}
              className="mt-3 text-xs font-bold text-brand-600 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Honest Footnote */}
        <p className="text-center text-[11px] text-slate-400 mt-10 max-w-2xl mx-auto leading-relaxed">
          *Claim settlement ratios are indicative, based on the latest publicly available insurer disclosures and IRDAI annual reports. DocCursor is a healthcare assistance platform and does not sell or underwrite insurance policies.
        </p>
      </div>
    </section>
  );
}
