import React from "react";

export default function DoctorInfo() {
    return (
        <>
            <div className="card">
                <div className="card-body">
                    <div className="booking-doc-info">
                        <a
                            href="doctor-profile.html"
                            className="booking-doc-img"
                        >
                            <img
                                src="assets/img/doctors/doctor-thumb-02.jpg"
                                alt="User Image"
                            />
                        </a>
                        <div className="booking-info">
                            <h4>
                                <a href="doctor-profile.html">
                                    Dr. Darren Elder
                                </a>
                            </h4>
                            <div className="rating">
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star"></i>
                                <span className="d-inline-block average-rating">
                                    35
                                </span>
                            </div>
                            <p className="text-muted mb-0">
                                <i className="fas fa-map-marker-alt"></i>{" "}
                                Newyork, USA
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
