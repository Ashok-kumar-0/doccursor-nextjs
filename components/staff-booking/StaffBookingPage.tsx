"use client";

import { useCallback, useState } from "react";
import { CARE_STAFF, CareStaff } from "@/data/staffBooking";
import { StaffNavbar } from "./StaffNavbar";
import { StaffHero } from "./StaffHero";
import { StaffDiscovery } from "./StaffDiscovery";
import { AppointmentFlow } from "./AppointmentFlow";
import { ConsultationTypesSection, PatientReviewsSection, StaffCTASection, StaffFAQSection } from "./StaffExperienceSections";
import { StaffFooter } from "./StaffFooter";

export function StaffBookingPage() {
  const [selectedStaff, setSelectedStaff] = useState<CareStaff | null>(CARE_STAFF[0]);
  const [bookingOpen, setBookingOpen] = useState(false);

  const openBooking = useCallback((staff?: CareStaff) => {
    if (staff) setSelectedStaff(staff);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => setBookingOpen(false), []);

  return <div className="min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-brand-500 selection:text-white">
    {/* <StaffNavbar onOpenBooking={() => openBooking()} /> */}
    <main>
      <StaffHero onStartBooking={() => openBooking()} />
      <StaffDiscovery onBook={openBooking} />
      <ConsultationTypesSection onBook={() => openBooking()} />
      <PatientReviewsSection />
      <StaffFAQSection />
      <StaffCTASection onBook={() => openBooking()} />
    </main>
    {/* <StaffFooter /> */}
    <AppointmentFlow isOpen={bookingOpen} selectedStaff={selectedStaff} onSelectStaff={setSelectedStaff} onClose={closeBooking} />
  </div>;
}
