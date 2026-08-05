import type { Metadata } from "next";
import { StaffBookingPage } from "@/components/staff-booking/StaffBookingPage";
import '../../public/assets/css/page-style.css';


export const metadata: Metadata = {
  title: "Home Healthcare Staff Booking | DocCursor",
  description:
    "Book verified nurses, physiotherapists, vaccinators and home-care professionals.",
};

export default function Page() {
  return <StaffBookingPage />;
}
