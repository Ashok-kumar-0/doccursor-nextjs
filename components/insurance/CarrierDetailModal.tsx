"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, Zap, ArrowRight, Building } from "lucide-react";
import { Provider } from "@/data/insurance";

interface CarrierDetailModalProps {
  provider: Provider | null;
  onClose: () => void;
  onVerifyProvider: (providerCode: string) => void;
}

export function CarrierDetailModal({ provider, onClose, onVerifyProvider }: CarrierDetailModalProps) {
  if (!provider) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 overflow-hidden my-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${provider.displayName} coverage details`}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 rounded-full bg-slate-100"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-3.5 mb-5 pb-5 border-b border-slate-100">
            <div className="w-20 h-12 rounded-xl overflow-hidden bg-white border border-slate-200 shadow-xs shrink-0">
              <img
                src={provider.logoUrl}
                alt={provider.logoAlt}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                  {provider.type}
                </span>
                {provider.popular && (
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-brand-accent-50 text-brand-accent-700">
                    Featured
                  </span>
                )}
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                {provider.displayName}
              </h3>
            </div>
          </div>

          <div className="space-y-5">
            <p className="text-xs text-slate-600 leading-relaxed">{provider.description}</p>

            {/* Benefit Spec Grid */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-3 text-xs">
              <div className="flex justify-between items-center gap-3">
                <span className="text-slate-500">Cashless Tier</span>
                <span className="font-extrabold text-slate-900 text-right">{provider.coverageTier}</span>
              </div>
              <div className="flex justify-between items-center gap-3">
                <span className="text-slate-500">Hospitalization</span>
                <span className="font-extrabold text-brand-600 text-right">
                  {provider.hospitalizationCover}
                </span>
              </div>
              <div className="flex justify-between items-center gap-3">
                <span className="text-slate-500">e-Consult / OPD</span>
                <span className="font-bold text-slate-800 text-right">{provider.onlineConsultCover}</span>
              </div>
              <div className="flex justify-between items-center gap-3">
                <span className="text-slate-500">Pre-Auth Speed</span>
                <span className="font-medium text-slate-800 text-right">
                  {provider.claimsProcessingSpeed}
                </span>
              </div>
              <div className="flex justify-between items-center gap-3">
                <span className="text-slate-500">Claim Settlement Ratio*</span>
                <span className="font-extrabold text-brand-highlight-600 text-right">
                  {provider.claimSettlementRatio}%
                </span>
              </div>
              <div className="flex justify-between items-center gap-3">
                <span className="text-slate-500">Network Hospitals</span>
                <span className="font-bold text-slate-800 text-right flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-brand-500" /> {provider.networkHospitals}
                </span>
              </div>
              <div className="flex justify-between items-center gap-3">
                <span className="text-slate-500">Sum Insured Options</span>
                <span className="font-bold text-slate-800 text-right">{provider.sumInsuredRange}</span>
              </div>
            </div>

            {/* Helpline */}
            <div className="p-3 bg-brand-50/60 rounded-xl border border-brand-200/60 flex items-center justify-between text-xs">
              <span className="text-brand-800 font-medium flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-brand-600" /> Toll-Free Helpline
              </span>
              <a href={`tel:${provider.phoneNumber}`} className="font-mono font-bold text-brand-700 hover:underline">
                {provider.phoneNumber}
              </a>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 space-y-2">
              <button
                onClick={() => {
                  onClose();
                  onVerifyProvider(provider.code);
                }}
                className="w-full py-3 bg-gradient-to-r from-brand-600 to-brand-accent-600 hover:from-brand-700 hover:to-brand-accent-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Zap className="w-4 h-4" />
                <span>Check Cashless Eligibility with {provider.displayName}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-center text-[10px] text-slate-400">
                *Based on latest public insurer disclosures / IRDAI annual reports.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
