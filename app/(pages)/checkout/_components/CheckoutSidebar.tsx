"use client";
import React from "react";
import { useSearchParams } from "next/navigation";

export default function CheckoutSidebar() {
    const searchParams = useSearchParams();

    const dateParam = searchParams.get("date");
    const timeParam = searchParams.get("time");

    // format date safely
    const formattedDate = dateParam
        ? new Date(dateParam).toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
          })
        : "--";

    const formattedTime = timeParam || "--";

    return (
        <>
            <div className="col-md-5 col-lg-4 theiaStickySidebar">
                {/* Booking Summary */}
                <div className="card booking-card">
                    <div className="card-header">
                        <h4 className="card-title">Booking Summary</h4>
                    </div>

                    <div className="card-body">
                        {/* Booking Doctor Info */}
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

                                <div className="clinic-details">
                                    <p className="doc-location">
                                        <i className="fas fa-map-marker-alt"></i>{" "}
                                        Newyork, USA
                                    </p>
                                </div>
                            </div>
                        </div>
                        {/* Booking Doctor Info */}

                        <div className="booking-summary">
                            <div className="booking-item-wrap">
                                <ul className="booking-date">
                                    <li>
                                        Date <span>{formattedDate}</span>
                                    </li>
                                    <li>
                                        Time <span>{formattedTime}</span>
                                    </li>
                                </ul>

                                <ul className="booking-fee">
                                    <li>
                                        Consulting Fee <span>$100</span>
                                    </li>
                                    <li>
                                        Booking Fee <span>$10</span>
                                    </li>
                                    <li>
                                        Video Call <span>$50</span>
                                    </li>
                                </ul>

                                <div className="booking-total">
                                    <ul className="booking-total-list">
                                        <li>
                                            <span>Total</span>
                                            <span className="total-cost">
                                                $160
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* /Booking Summary */}
            </div>
        </>
    );
}
