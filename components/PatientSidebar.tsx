"use client";

import Link from "next/link";
import Image from "next/image";

type SidebarProps = {
  active:
    | "patient-dashboard"
    | "favourites"
    | "chat"
    | "patient-profile"
    | "password";
};

export default function PatientSidebar({ active }: SidebarProps) {
  return (
    <div className="profile-sidebar">
      <div className="widget-profile pro-widget-content">
        <div className="profile-info-widget">
          <Link href="#" className="booking-doc-img">
            <Image
              src="/assets/img/patients/patient.jpg"
              alt="User Image"
              width={120}
              height={120}
            />
          </Link>

          <div className="profile-det-info">
            <h3>Richard Wilson</h3>
            <div className="patient-details">
              <h5>
                <i className="fas fa-birthday-cake"></i> 24 Jul 1983, 38 years
              </h5>
              <h5 className="mb-0">
                <i className="fas fa-map-marker-alt"></i> Newyork, USA
              </h5>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-widget">
        <nav className="dashboard-menu">
          <ul>
            <li className={active === "patient-dashboard" ? "active" : ""}>
              <Link href="/patient-dashboard">
                <i className="fas fa-columns"></i>
                <span>Dashboard</span>
              </Link>
            </li>

            <li className={active === "favourites" ? "active" : ""}>
              <Link href="/favourites">
                <i className="fas fa-bookmark"></i>
                <span>Favourites</span>
              </Link>
            </li>

            <li className={active === "chat" ? "active" : ""}>
              <Link href="/chat">
                <i className="fas fa-comments"></i>
                <span>Message</span>
                <small className="unread-msg">23</small>
              </Link>
            </li>

            <li className={active === "patient-profile" ? "active" : ""}>
              <Link href="/patient-profile">
                <i className="fas fa-user-cog"></i>
                <span>Profile Settings</span>
              </Link>
            </li>

            <li className={active === "password" ? "active" : ""}>
              <Link href="/patient-change-password">
                <i className="fas fa-lock"></i>
                <span>Change Password</span>
              </Link>
            </li>

            <li>
              <Link href="/logout">
                <i className="fas fa-sign-out-alt"></i>
                <span>Logout</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}