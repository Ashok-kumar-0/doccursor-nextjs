"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import DoctorScheduleDrawer from "./DoctorScheduleDrawer";
import type { Doctor } from "./types";

type DoctorCardProps = {
  doctors: Doctor[];
  loading?: boolean;
  error?: string | null;
  total?: number;
};

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "";

export default function DoctorCard({
  doctors,
  loading = false,
  error = null,
  total = 0,
}: DoctorCardProps) {
  const [showSchedule, setShowSchedule] =
    useState(false);

  const [selectedDoctor, setSelectedDoctor] =
    useState<Doctor | null>(null);

  const [consultationType, setConsultationType] =
    useState<"online" | "physical">("physical");

  /*
   * Close the drawer if filters replace the selected
   * doctor and that doctor is no longer in the results.
   */
  useEffect(() => {
    if (
      selectedDoctor &&
      !doctors.some(
        (doctor) =>
          doctor.doctor_id ===
          selectedDoctor.doctor_id,
      )
    ) {
      setShowSchedule(false);
      setSelectedDoctor(null);
    }
  }, [doctors, selectedDoctor]);

  const openSchedule = (
    doctor: Doctor,
    consultationTypeValue:
      | "online"
      | "physical",
  ) => {
    setSelectedDoctor(doctor);
    setConsultationType(
      consultationTypeValue,
    );
    setShowSchedule(true);
  };

  const getProfileImage = (
    profileImage: string | null,
  ) => {
    if (!profileImage) {
      return "/assets/img/doctors/doctor-thumb-01.jpg";
    }

    if (
      profileImage.startsWith("http://") ||
      profileImage.startsWith("https://")
    ) {
      return profileImage;
    }

    const normalizedPath =
      profileImage.startsWith("/")
        ? profileImage
        : `/${profileImage}`;

    return `${BASE_URL}${normalizedPath}`;
  };

  const getOnlineFee = (doctor: Doctor) => {
    return Number(
      doctor.consultation_fees?.online ??
        doctor.online_consultation_fee ??
        0,
    );
  };

  const getPhysicalFee = (
    doctor: Doctor,
  ) => {
    return Number(
      doctor.consultation_fees?.physical ??
        doctor.physical_consultation_fee ??
        0,
    );
  };

  if (loading) {
    return (
      <div className="card">
        <div className="card-body text-center py-5">
          <div
            className="spinner-border text-primary"
            role="status"
          >
            <span className="visually-hidden">
              Loading doctors...
            </span>
          </div>

          <p className="mt-3 mb-0">
            Searching doctors...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger">
        {error}
      </div>
    );
  }

  if (doctors.length === 0) {
    return (
      <div className="card">
        <div className="card-body text-center py-5">
          <h4>No doctors found</h4>

          <p className="text-muted mb-0">
            Try changing the speciality, date,
            consultation type, facility or fee range.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">
          {total}{" "}
          {total === 1 ? "Doctor" : "Doctors"} found
        </h4>
      </div>

      {doctors.map((doctor) => {
        const onlineFee =
          getOnlineFee(doctor);

        const physicalFee =
          getPhysicalFee(doctor);

        return (
          <div
            className="doctor-card"
            key={doctor.doctor_id}
          >
            <Link
              href={`/booking?doctor_id=${doctor.doctor_id}`}
              className="doctor-card-left"
            >
              <div className="doctor-img">
                <img
                  src={getProfileImage(
                    doctor.profile_image,
                  )}
                  alt={doctor.name}
                />
              </div>

              <div className="doctor-details">
                <h4>{doctor.name}</h4>

                <p className="specialization">
                  {doctor.specialization}
                </p>

                <p className="experience">
                  <strong>
                    {doctor.experience} YEARS
                  </strong>
                  {" • "}
                  {doctor.qualification}
                </p>

                <p className="city">
                  {doctor.facility?.city ??
                    doctor.facility?.address ??
                    "Location not available"}
                </p>

                <p className="hospital">
                  {doctor.facility
                    ?.facility_name ??
                    "Independent Practice"}
                </p>
              </div>
            </Link>

            <div className="doctor-card-right">
              {onlineFee > 0 && (
                <div className="price-btn">
                  <div className="doctor-card-middle">
                    <p className="fees">
                      ₹{onlineFee}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openSchedule(
                        doctor,
                        "online",
                      )
                    }
                    className="consult-btn"
                  >
                    Online Consult
                    <span>
                      Check available slots
                    </span>
                  </button>
                </div>
              )}

              {physicalFee > 0 && (
                <div className="price-btn">
                  <div className="doctor-card-middle">
                    <p className="fees">
                      ₹{physicalFee}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openSchedule(
                        doctor,
                        "physical",
                      )
                    }
                    className="visit-btn"
                  >
                    Visit Doctor
                    <span>
                      Check clinic slots
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}

      <DoctorScheduleDrawer
        show={showSchedule}
        doctor={selectedDoctor}
        consultation_type={
          consultationType
        }
        onClose={() =>
          setShowSchedule(false)
        }
      />
    </>
  );
}