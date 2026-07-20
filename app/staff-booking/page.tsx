import type { Metadata } from "next";
import { StaffBookingPage } from "@/components/staff-booking/StaffBookingPage";
import '../../public/assets/css/page-style.css';

export const metadata: Metadata = {
  title: "Book Doctors & Care Specialists | DocCursor",
  description: "Find verified doctors and healthcare professionals, compare live availability, and book clinic, video or home consultations.",
};

export default function Page() {
  return <StaffBookingPage />;
}
