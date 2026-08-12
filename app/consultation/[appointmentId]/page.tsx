"use client";

import { useParams } from "next/navigation";
import SecureConsultationRoom from "@/components/consultation/SecureConsultationRoom";
import "../../doctor/doctor-css.css"

export default function ConsultationPage() {
  const params = useParams();
  const appointmentId = String(params.appointmentId || "");

  return <SecureConsultationRoom appointmentId={appointmentId} />;
}