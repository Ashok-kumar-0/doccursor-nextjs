"use client";

import { useCallback, useState } from "react";
import { LabPackage, LAB_PACKAGES } from "@/data/labTests";
import { LabNavbar } from "./LabNavbar";
import { LabHero } from "./LabHero";
import { TestDiscoverySection } from "./TestDiscoverySection";
import { HowItWorksSection, LabCTASection, LabFAQSection, QualitySection } from "./LabExperienceSections";
import { LabBookingDrawer } from "./LabBookingDrawer";
import { LabFooter } from "./LabFooter";

export function LabTestsPage() {
  const [selectedTest, setSelectedTest] = useState<LabPackage | null>(LAB_PACKAGES[0]);
  const [bookingOpen, setBookingOpen] = useState(false);

  const openBooking = useCallback((test?: LabPackage) => {
    if (test) setSelectedTest(test);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => setBookingOpen(false), []);

  return <div className="min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-brand-500 selection:text-white">
    {/* <LabNavbar onOpenBooking={() => openBooking()} /> */}
    <main>
      <LabHero onBook={() => openBooking()} />
      <TestDiscoverySection onBook={openBooking} />
      <HowItWorksSection />
      <QualitySection />
      <LabFAQSection />
      <LabCTASection onBook={() => openBooking()} />
    </main>
    {/* <LabFooter /> */}
    <LabBookingDrawer isOpen={bookingOpen} selectedTest={selectedTest} onClose={closeBooking} onSelectTest={setSelectedTest} />
  </div>;
}
