"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { DoctorData } from "./DoctorData";
import api from "@/lib/api";
import DoctorScheduleDrawer from "./DoctorScheduleDrawer";
``;

type Doctor = {
  doctor_id: number;
  name: string;
  email: string;
  phone: string;
  gender: string | null;
  specialization: string;
  qualification: string;
  experience: number;
  online_consultation_fee: string;
  physical_consultation_fee: string;
  bio: string;
  profile_image: string | null;

  facility: {
    facility_code: number | null;
    subscriber_code: number;
    facility_name: string | null;
    phone: string | null;
    city: string | null;
    address: string | null;
  };

  professional_info: {
    designation: string | null;
    availability_type: string;
  };
};
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
export default function DoctorCard() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [visibleCount, setVisibleCount] = useState(12);

  const [showSchedule, setShowSchedule] = useState(false);
  const [selectedDoctor, setSelectedDoctor] =useState<Doctor | null>(null);
  const [consultationType, setConsultationType] = useState<"online" | "physical">("physical");

  const openSchedule = (
    doctor: Doctor,
    consultation_type: "online" | "physical",
  ) => {
    setSelectedDoctor(doctor);
    setConsultationType(consultation_type);
    setShowSchedule(true);
  };

  useEffect(() => {
    const getDoctors = async () => {
      try {
        const response = await api.get("/api/doctors");

        if (response.data.status) {
          setDoctors(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };

    getDoctors();
  }, []);

  const loadMore = () => {
    setVisibleCount((prev) => prev + 12);
  };

  return (
    <>
      {doctors.slice(0, visibleCount).map((doc) => (
        <div className="doctor-card" key={doc.doctor_id}>
            <Link href={`/booking?doctor_id=${doc.doctor_id}`}>
          <div className="doctor-card-left">
              <div className="doctor-img">
                <img
                  src={
                    doc.profile_image
                      ? `${BASE_URL}/${doc.profile_image}`
                      : "/assets/img/doctors/doctor-thumb-01.jpg"
                  }
                  alt={doc.name}
                />
              </div>

              <div className="doctor-details">
                <h4>{doc.name}</h4>

                <p className="specialization">{doc.specialization}</p>

                <p className="experience">
                  <strong>{doc.experience} YEARS</strong> • {doc.qualification}
                </p>

                <p className="city">{doc.facility?.city || "Location"}</p>

                <p className="hospital">
                  {doc.facility?.facility_name || "Independent Practice"}
                </p>
              </div>
          </div>
            </Link>

          <div className="doctor-card-right">
            <div className="price-btn">
              <div className="doctor-card-middle">
                <p className="fees"> ₹{doc.online_consultation_fee}</p>
              </div>
              <Link
                href={`#`}
                onClick={() => openSchedule(doc, "online")}
                className="consult-btn"
              >
                Online Consult
                <span>Available in 1 minute</span>
              </Link>
            </div>

            <div className="price-btn">
              <div className="doctor-card-middle">
                <p className="fees">₹{doc.physical_consultation_fee}</p>
              </div>

              <Link
                href={`#`}
                onClick={() => openSchedule(doc, "physical")}
                className="visit-btn"
              >
                Visit Doctor
                <span>View Profile</span>
              </Link>
            </div>
          </div>
        </div>
      ))}

      {visibleCount < doctors.length && (
        <div className="text-center mt-4">
          <button className="btn btn-primary" onClick={loadMore}>
            Load More
          </button>
        </div>
      )}
      <DoctorScheduleDrawer
        show={showSchedule}
        doctor={selectedDoctor}
        consultation_type={consultationType}
        onClose={() => setShowSchedule(false)}
      />
    </>
  );
}
