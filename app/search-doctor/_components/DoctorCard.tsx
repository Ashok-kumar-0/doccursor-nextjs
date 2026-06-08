"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { DoctorData } from "./DoctorData";

type Doctor = {
  doctor_id: number;
  name: string;
  email: string;
  phone: string;
  gender: string | null;
  specialization: string;
  qualification: string;
  experience: number;
  consultation_fee: string;
  bio: string;
  profile_image: string | null;

  facility: {
    facility_code: number | null;
    subscriber_code: number;
    facility_name: string | null;
    phone: string | null;
    address: string | null;
  };

  professional_info: {
    designation: string | null;
    availability_type: string;
  };
};
const IMAGE_BASE_URL = "http://127.0.0.1:8000/";
export default function DoctorCard() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/doctors")
      .then((res) => res.json())
      .then((response) => {
        if (response.status) {
          setDoctors(response.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching doctors:", error);
      });
  }, []);

  /*
  // ✅ API Integration (use later)
  useEffect(() => {
    fetch("/api/doctors") // replace with your API
      .then((res) => res.json())
      .then((data) => {
        setDoctors(data);
      })
      .catch((err) => console.error(err));
  }, []);
  */

  const loadMore = () => {
    setVisibleCount((prev) => prev + 12);
  };

  return (
    <>
      {doctors.slice(0, visibleCount).map((doc) => (
        <div className="card" key={doc.doctor_id}>
          <div className="card-body">
            <div className="doctor-widget">
              <div className="doc-info-left">
                <div className="doctor-img">
                  <Link href="#">
                    <img
                      src={
                        doc.profile_image
                          ? `${IMAGE_BASE_URL}${doc.profile_image}`
                          : "/assets/img/doctors/doctor-thumb-01.jpg"
                      }
                      className="img-fluid"
                      alt={doc.name}
                    />
                  </Link>
                </div>

                <div className="doc-info-cont">
                  <h4 className="doc-name">
                    <Link href="#">{doc.name}</Link>
                  </h4>

                  <p className="doc-speciality">{doc.specialization}</p>

                  <h5 className="doc-department">
                    <img
                      src="/assets/img/specialities/specialities-04.png"
                      className="img-fluid"
                      alt="Speciality"
                    />
                    {doc.qualification}
                  </h5>

                  <div className="rating">
                    <i className="fas fa-star filled"></i>
                    <i className="fas fa-star filled"></i>
                    <i className="fas fa-star filled"></i>
                    <i className="fas fa-star filled"></i>
                    <i className="fas fa-star filled"></i>

                    <span className="d-inline-block average-rating">
                      ({doc.experience} Years Exp.)
                    </span>
                  </div>

                  <div className="clinic-details">
                    <p className="doc-location">
                      <i className="fas fa-map-marker-alt"></i>{" "}
                      {doc.facility?.address || "Location Not Available"}
                    </p>
                  </div>

                  <div className="clinic-services">
                    <span>{doc.specialization}</span>
                  </div>
                </div>
              </div>

              <div className="doc-info-right">
                <div className="clini-infos">
                  <ul>
                    <li>
                      <i className="far fa-thumbs-up"></i> 98%
                    </li>

                    <li>
                      <i className="far fa-comment"></i> {doc.experience} Years
                      Experience
                    </li>

                    <li>
                      <i className="fas fa-map-marker-alt"></i>{" "}
                      {doc.facility?.facility_name || "Independent Practice"}
                    </li>

                    <li>
                      <i className="far fa-money-bill-alt"></i> ₹
                      {doc.consultation_fee}
                    </li>
                  </ul>
                </div>

                <div className="clinic-booking">
                  <Link
                    className="view-pro-btn"
                    href={`/view-doctor-profile?doctor_id=${doc.doctor_id}`}
                  >
                    View Profile
                  </Link>

                  <Link
                    className="apt-btn"
                    href={`/booking?doctor_id=${doc.doctor_id}`}
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {visibleCount < doctors.length && (
        <div className="load-more text-center">
          <button className="btn btn-primary btn-sm" onClick={loadMore}>
            Load More
          </button>
        </div>
      )}
    </>
  );
}
