"use client";
import React, { Suspense } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import Swal from "sweetalert2";
import { isPatientLoggedIn } from "@/helpers/auth";
import LoginRegisterPopUp from "@/components/LoginRegisterPopUp";

export const dynamic = "force-dynamic";

export default function Page() {
  const [bookingData, setBookingData] = useState<any>(null);
  const [userData, setUserData] = useState<any>(null);
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  const [showSchedule, setShowSchedule] = useState(false);
  const [consultationFee, setConsultationFee] = useState(0.0);

  const [doctorDetails, setDoctorDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mounted, setMounted] = useState(false);
  const openSchedule = () => {
    setShowSchedule(true);
  };

  useEffect(() => {
    const data = sessionStorage.getItem("appointment_booking");
    const user = localStorage.getItem("user");

    if (data) {
      setBookingData(JSON.parse(data));
    }
    if (user) {
      const userData = JSON.parse(user);
      setUserData(userData);
    }

    setMounted(true);

    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const getDoctorDetails = async () => {
    if (!bookingData?.doctor_id) return;

    setLoading(true);

    try {
      const res = await api.get("/api/doctor-details", {
        params: {
          doctor_id: bookingData.doctor_id,
        },
      });
      if (bookingData.consultation_type == "physical") {
        setConsultationFee(res.data.data.physical_consultation_fee);
      } else {
        setConsultationFee(res.data.data.online_consultation_fee);
      }
      setDoctorDetails(res.data.data);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to load doctor details.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (bookingData) {
      getDoctorDetails();
    }
  }, [bookingData]);

  const bookAppointment = async () => {
    console.log(userData);
    // return console.log(
    //   bookingData.doctor_id,
    //   userData?.id,
    //   bookingData.appointment_date,
    //   bookingData.appointment_time,
    //   bookingData.consultation_type,
    //   consultationFee,
    // );
    try {
      const response = await api.post("/api/patient/book-appointment", {
        doctor_id: bookingData.doctor_id,
        user_id: userData?.id,
        appointment_date: bookingData.appointment_date,
        start_time: bookingData.appointment_time,
        consultation_type: bookingData.consultation_type,
        appointment_fee: consultationFee,
      });

      const data = response.data;

      if (data.status) {
        Swal.fire({
          icon: "success",
          title: "Appointment Booked",
          text: data.message,
        });

        // Optional
        openSchedule();
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: data.message,
        });
      }
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error?.response?.data?.message || "Something went wrong",
      });
    }
  };

  console.log(bookingData);
  console.log(userData);

  return (
    <>
      <div className="breadcrumb-bar">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-md-12 col-12">
              <nav aria-label="breadcrumb" className="page-breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href="/">Home</Link>
                  </li>

                  <li className="breadcrumb-item active" aria-current="page">
                    Appointment Details
                  </li>
                </ol>
              </nav>

              <h2 className="breadcrumb-title">Appointment Details</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="content">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="apollo-card appointment-card">
                <div className="doctor-header">
                  <img
                    src={
                      doctorDetails?.profile_image
                        ? `${BASE_URL}/${doctorDetails.profile_image}`
                        : "/assets/img/doctors/doctor-thumb-01.jpg"
                    }
                    alt=""
                    className="doctor-image"
                  />

                  <div>
                    <h3 className="doctor-name">{doctorDetails?.name}</h3>

                    <p className="doctor-speciality">
                      {doctorDetails?.specialization}
                    </p>

                    <p className="doctor-exp">
                      <span>{doctorDetails?.experience} YEARS</span> •{" "}
                      {doctorDetails?.qualification}
                    </p>
                  </div>
                </div>

                <hr />

                <span className="appointment-type">
                  {bookingData?.consultation_type === "online"
                    ? "ONLINE CONSULT"
                    : "HOSPITAL VISIT"}
                </span>

                <div className="appointment-info">
                  <div className="d-flex justify-content-start align-items-center gap-2">
                    <i className="far fa-calendar-alt"></i>

                    {bookingData?.appointment_time &&
                      new Date(bookingData.appointment_time).toLocaleString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true,
                        },
                      )}
                  </div>

                  {bookingData?.consultation_type === "physical" && (
                    <div className="d-flex justify-content-start align-items-center gap-2">
                      <i className="fas fa-map-marker-alt"></i>

                      {doctorDetails?.facility?.facility_name}
                      {doctorDetails?.facility?.address
                        ? `, ${doctorDetails.facility.address}`
                        : ""}
                    </div>
                  )}
                </div>
              </div>

              <h3 className="section-title">Patient Details</h3>

              <div className="apollo-card patient-card">
                <div className="patient-top">
                  <div className="patient-profile">
                    <div className="patient-avatar">A</div>

                    <div>
                      <h5>ASHOK SAINI</h5>
                      <span>Male, 22</span>
                    </div>
                  </div>

                  <button className="change-btn">Change</button>
                </div>

                <hr />

                <h5 className="contact-title">Patient Contact Number</h5>

                <div className="row">
                  <div className="col-md-6">
                    <label>Phone Number</label>

                    <div className="apollo-input-group">
                      <span>+91</span>

                      <input type="text" value="8290614984" readOnly />

                      <button>
                        <i className="fas fa-pencil-alt"></i>
                      </button>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label>Patient Name</label>

                    <select className="apollo-select">
                      <option>ASHOK SAINI</option>
                    </select>
                  </div>
                </div>

                <div className="patient-note">
                  This will help us coordinate better during your hospital
                  visits
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="apollo-summary">
                <h3>Total Charges</h3>

                <div className="fee-alert">
                  Consult Fee to be paid{" "}
                  {bookingData?.consultation_type === "physical"
                    ? "at the hospital"
                    : "online"}{" "}
                  ₹
                  {bookingData?.consultation_type === "physical"
                    ? doctorDetails?.physical_consultation_fee
                    : doctorDetails?.online_consultation_fee}
                </div>

                <div className="payment-box">
                  <div>
                    <span>Pay at Hospital</span>

                    <h3>
                      ₹
                      {bookingData?.consultation_type === "physical"
                        ? doctorDetails?.physical_consultation_fee
                        : doctorDetails?.online_consultation_fee}
                    </h3>
                  </div>

                  <button
                    className="confirm-btn"
                    onClick={() => {
                      if (!isLoggedIn) {
                        openSchedule(); // opens login drawer
                        return;
                      }

                      bookAppointment(); // calls API
                    }}
                  >
                    {mounted
                      ? isLoggedIn
                        ? "Confirm Appointment"
                        : "Login to Continue"
                      : "Loading..."}
                  </button>
                </div>

                <p className="terms-text">
                  By proceeding to avail a consultation, you agree to our Terms
                  of use
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LoginRegisterPopUp
        show={showSchedule}
        onClose={() => setShowSchedule(false)}
      />
    </>
  );
}
