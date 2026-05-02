"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { DoctorData } from "./DoctorData";

type Doctor = {
    id: number;
    name: string;
    speciality: string;
    department: string;
    rating: number;
    reviews: number;
    location: string;
    price: string;
    image: string;
};

export default function DoctorCard() {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [visibleCount, setVisibleCount] = useState(12);

    useEffect(() => {
        setDoctors(DoctorData);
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
                <div className="card" key={doc.id}>
                    <div className="card-body">
                        <div className="doctor-widget">
                            <div className="doc-info-left">
                                <div className="doctor-img">
                                    <Link href="#">
                                        <img
                                            src={doc.image}
                                            className="img-fluid"
                                            alt="Doctor"
                                        />
                                    </Link>
                                </div>

                                <div className="doc-info-cont">
                                    <h4 className="doc-name">
                                        <Link href="#">{doc.name}</Link>
                                    </h4>

                                    <p className="doc-speciality">
                                        {doc.speciality}
                                    </p>

                                    <h5 className="doc-department">
                                        <img
                                            src="assets/img/specialities/specialities-04.png"
                                            className="img-fluid"
                                            alt="Speciality"
                                        />
                                        {doc.department}
                                    </h5>

                                    <div className="rating">
                                        {[...Array(5)].map((_, i) => (
                                            <i
                                                key={i}
                                                className={`fas fa-star ${
                                                    i < doc.rating
                                                        ? "filled"
                                                        : ""
                                                }`}
                                            ></i>
                                        ))}
                                        <span className="d-inline-block average-rating">
                                            ({doc.reviews})
                                        </span>
                                    </div>

                                    <div className="clinic-details">
                                        <p className="doc-location">
                                            <i className="fas fa-map-marker-alt"></i>{" "}
                                            {doc.location}
                                        </p>
                                    </div>

                                    <div className="clinic-services">
                                        <span>Dental Fillings</span>
                                        <span> Whitening</span>
                                    </div>
                                </div>
                            </div>

                            <div className="doc-info-right">
                                <div className="clini-infos">
                                    <ul>
                                        <li>
                                            <i className="far fa-thumbs-up"></i>{" "}
                                            98%
                                        </li>
                                        <li>
                                            <i className="far fa-comment"></i>{" "}
                                            {doc.reviews} Feedback
                                        </li>
                                        <li>
                                            <i className="fas fa-map-marker-alt"></i>{" "}
                                            {doc.location}
                                        </li>
                                        <li>
                                            <i className="far fa-money-bill-alt"></i>{" "}
                                            {doc.price}
                                        </li>
                                    </ul>
                                </div>

                                <div className="clinic-booking">
                                    <Link className="view-pro-btn" href="#">
                                        View Profile
                                    </Link>
                                    <Link className="apt-btn" href="/booking">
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
                    <button
                        className="btn btn-primary btn-sm"
                        onClick={loadMore}
                    >
                        Load More
                    </button>
                </div>
            )}
        </>
    );
}
