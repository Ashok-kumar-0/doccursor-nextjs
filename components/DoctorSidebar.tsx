"use client";

import Link from "next/link";
import Image from "next/image";
type SidebarProps = {
  active:
    | "doctor-dashboard"
    | "appointments"
    | "my-patients"
    | "doctor-schedules"
    | "schedule-timings"
    | "invoices"
    | "reviews"
    | "chat"
    | "profile"
    | "social"
    | "password";
};

export default function DoctorSidebar({ active }: SidebarProps) {
    return (
        <div className="profile-sidebar">
            <div className="widget-profile pro-widget-content">
                <div className="profile-info-widget">
                    <Link href="#" className="booking-doc-img">
                        <Image
                            src="/assets/img/doctors/doctor-thumb-02.jpg"
                            alt="User Image"
                            width={120}
                            height={120}
                        />
                    </Link>

                    <div className="profile-det-info">
                        <h3>Dr. Darren Elder</h3>
                        <div className="patient-details">
                            <h5 className="mb-0">
                                BDS, MDS - Oral & Maxillofacial Surgery
                            </h5>
                        </div>
                    </div>
                </div>
            </div>

            <div className="dashboard-widget">
                <nav className="dashboard-menu">
                    <ul>
                        <li className={active === "doctor-dashboard" ? "active" : ""}>
                            <Link href="/doctor-dashboard">
                                <i className="fas fa-columns"></i>
                                <span>Dashboard</span>
                            </Link>
                        </li>

                        <li
                            className={
                                active === "appointments" ? "active" : ""
                            }
                        >
                            <Link href="/appointments">
                                <i className="fas fa-calendar-check"></i>
                                <span>Appointments</span>
                            </Link>
                        </li>

                        <li className={active === "my-patients" ? "active" : ""}>
                            <Link href="/my-patients">
                                <i className="fas fa-user-injured"></i>
                                <span>My Patients</span>
                            </Link>
                        </li>

                        <li className={active === "doctor-schedules" ? "active" : ""}>
                            <Link href="/doctor-schedules">
                                <i className="fas fa-hourglass-start"></i>
                                <span>Schedule Timings</span>
                            </Link>
                        </li>

                        <li className={active === "invoices" ? "active" : ""}>
                            <Link href="/invoices">
                                <i className="fas fa-file-invoice"></i>
                                <span>Invoices</span>
                            </Link>
                        </li>

                        <li className={active === "reviews" ? "active" : ""}>
                            <Link href="/reviews">
                                <i className="fas fa-star"></i>
                                <span>Reviews</span>
                            </Link>
                        </li>

                        <li className={active === "chat" ? "active" : ""}>
                            <Link href="/chat">
                                <i className="fas fa-comments"></i>
                                <span>Message</span>
                                <small className="unread-msg">23</small>
                            </Link>
                        </li>

                        <li className={active === "profile" ? "active" : ""}>
                            <Link href="/doctor-profile">
                                <i className="fas fa-user-cog"></i>
                                <span>Profile Settings</span>
                            </Link>
                        </li>

                        <li className={active === "social" ? "active" : ""}>
                            <Link href="/social-media">
                                <i className="fas fa-share-alt"></i>
                                <span>Social Media</span>
                            </Link>
                        </li>

                        <li className={active === "password" ? "active" : ""}>
                            <Link href="/doctor-change-password">
                                <i className="fas fa-lock"></i>
                                <span>Change Password</span>
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    );
}
