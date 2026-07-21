"use client";

import React, { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { InsurancePartnersSection } from "./InsurancePartnersSection";
import { BenefitsSection } from "./BenefitsSection";
import { CoverageDetailsSection } from "./CoverageDetailsSection";
import { InteractiveEstimator } from "./InteractiveEstimator";
import { ClaimTimelineSection } from "./ClaimTimelineSection";
import { FAQSection } from "./FAQSection";
import { CTASection } from "./CTASection";
import { Footer } from "./Footer";
import { EligibilityModal } from "./EligibilityModal";
import { CarrierDetailModal } from "./CarrierDetailModal";
import { MOCK_PROVIDERS, MOCK_FAQS, Provider, FAQItem } from "@/data/insurance";

export function InsurancePage() {
  const [providers] = useState<Provider[]>(MOCK_PROVIDERS);
  const [faqs] = useState<FAQItem[]>(MOCK_FAQS);

  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [activeCarrierDetail, setActiveCarrierDetail] = useState<Provider | null>(null);

  const [modalInitialData, setModalInitialData] = useState<{
    patientName: string;
    providerCode: string;
    memberId: string;
    serviceType: string;
  }>({
    patientName: "Ananya Sharma",
    providerCode: "starhealth",
    memberId: "POL/2024/882134",
    serviceType: "Cashless Hospitalization (Planned)",
  });

  const handleHeroSubmit = (data: {
    patientName: string;
    providerCode: string;
    memberId: string;
    serviceType: string;
  }) => {
    setModalInitialData(data);
    setIsVerifyModalOpen(true);
  };

  const handleSelectCarrierToVerify = (code: string) => {
    setModalInitialData((prev) => ({
      ...prev,
      providerCode: code,
    }));
    setIsVerifyModalOpen(true);
  };

  return (
    <div className="min-h-screen pt-0 bg-white text-slate-900 font-sans antialiased selection:bg-brand-500 selection:text-white">
      {/* <Navbar onOpenVerifyModal={() => setIsVerifyModalOpen(true)} /> */}

      <main>
        <HeroSection
          onVerifySubmit={handleHeroSubmit}
          isLoading={false}
        />

        <InsurancePartnersSection
          providers={providers}
          onSelectProvider={(p) => setActiveCarrierDetail(p)}
        />

        <BenefitsSection />
        <CoverageDetailsSection />
        <InteractiveEstimator />
        <ClaimTimelineSection />
        <FAQSection faqs={faqs} />
        <CTASection onOpenVerifyModal={() => setIsVerifyModalOpen(true)} />
      </main>

      <Footer />

      <EligibilityModal
        isOpen={isVerifyModalOpen}
        onClose={() => setIsVerifyModalOpen(false)}
        initialData={modalInitialData}
      />

      <CarrierDetailModal
        provider={activeCarrierDetail}
        onClose={() => setActiveCarrierDetail(null)}
        onVerifyProvider={handleSelectCarrierToVerify}
      />
    </div>
  );
}
