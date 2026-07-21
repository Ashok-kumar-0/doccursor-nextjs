"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { handleLogout } from "@/services/auth";

export default function Header() {
  const [user, setUser] = useState<any>(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = (menu: string) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const userType = user?.UserType;

  return (
    <header className="header">
      <nav className="navbar navbar-expand-lg header-nav">
        {/* Logo */}
        <div className="navbar-header">
          <button
            type="button" id="mobile_btn"
            className="border-0 bg-transparent mobile-btn"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="bar-icon">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          <Link href="/" className="navbar-brand logo">
            <img
              src="/assets/img/doccursor-logo.jpeg"
              className="img-fluid"
              alt="Logo"
              width={80}
              height={80}
            />
          </Link>
        </div>

        {/* Main Menu */}
        <div
          className="main-menu-wrapper"
          style={{
            left: mobileMenuOpen ? 0 : "-280px",
            transition: "0.3s",
          }}
        >
          {/* {mobileMenuOpen && (
            <div
              className="sidebar-overlay opened"
              onClick={() => setMobileMenuOpen(false)}
            />
          )} */}
          <div className="menu-header">
            <Link href="/" className="menu-logo">
              <img
                src="/assets/img/doccursor-logo.jpeg"
                className="img-fluid"
                alt="Logo"
                width={80}
                height={80}
              />
            </Link>

            <button
              type="button" 
              onClick={() => setMobileMenuOpen(false)}
              className="menu-close border-0 bg-transparent"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          <ul className="main-nav">
            {/* Home */}
            <li className="active">
              <Link href="/">Home</Link>
            </li>
            {/* Doctor Menu */}
            {(!user || userType === "doctor") && (
              <li
                className={`has-submenu ${
                  openMenu === "doctor" ? "submenu-open" : ""
                }`}
              >
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleMenu("doctor");
                  }}
                >
                  Doctor <i className="fas fa-chevron-down"></i>
                </a>

                <ul
                  className="submenu"
                  style={{
                    display: openMenu === "doctor" ? "block" : "none",
                  }}
                >
                  {!user && (
                    <>
                      <li>
                        <Link href="/login">Doctor Login</Link>
                      </li>

                      <li>
                        <Link href="/doctor-register">Doctor Register</Link>
                      </li>
                    </>
                  )}

                  {userType === "doctor" && (
                    <>
                      <li>
                        <Link href="/doctor-dashboard">Doctor Dashboard</Link>
                      </li>

                      <li>
                        <Link href="/appointments">Appointments</Link>
                      </li>

                      <li>
                        <Link href="/schedule-timings">Schedule Timing</Link>
                      </li>

                      <li>
                        <Link href="/my-patients">Patients List</Link>
                      </li>

                      <li>
                        <Link href="/doctor-profile">Profile Settings</Link>
                      </li>

                      <li>
                        <Link href="/reviews">Reviews</Link>
                      </li>

                      <li>
                        <Link href="/chat">Chat</Link>
                      </li>

                      <li>
                        <Link href="/invoices">Invoices</Link>
                      </li>
                    </>
                  )}
                </ul>
              </li>
            )}
            {/* Patient Menu */}
            {(!user || userType === "patient") && (
              <li
                className={`has-submenu ${
                  openMenu === "patient" ? "submenu-open" : ""
                }`}
              >
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleMenu("patient");
                  }}
                >
                  Patient <i className="fas fa-chevron-down"></i>
                </a>

                <ul
                  className="submenu"
                  style={{
                    display: openMenu === "patient" ? "block" : "none",
                  }}
                >
                  {!user && (
                    <>
                      <li>
                        <Link href="/patient-login">Patient Login</Link>
                      </li>

                      <li>
                        <Link href="/patient-register">Patient Register</Link>
                      </li>
                    </>
                  )}

                  {userType === "patient" && (
                    <>
                      <li>
                        <Link href="/search-doctor">Search Doctor</Link>
                      </li>

                      <li>
                        <Link href="/booking">Booking</Link>
                      </li>

                      <li>
                        <Link href="/patient/dashboard">Patient Dashboard</Link>
                      </li>

                      <li>
                        <Link href="/patients/doctors">Favourites</Link>
                      </li>

                      <li>
                        <Link href="/patient-profile">Profile Settings</Link>
                      </li>

                      <li>
                        <Link href="/patient/message">Chat</Link>
                      </li>
                      <li>
                        <Link href="/healthcare-wallet">Wallet</Link>
                      </li>
                    </>
                  )}
                </ul>
              </li>
            )}

            {/* <li
              className={`has-submenu ${
                openMenu === "patient" ? "submenu-open" : ""
              }`}
            >
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  toggleMenu("patient");
                }}
              >
                Services <i className="fas fa-chevron-down"></i>
              </a>

              <ul
                className="submenu"
                style={{
                  display: openMenu === "patient" ? "block" : "none",
                }}
              > */}
            {/* <li>
                  <Link href="/insurance">Insurance</Link>
                </li>
                <li>
                  <Link href="/lab-tests">Lab Tests</Link>
                </li>
                <li>
                  <Link href="/staff-booking">Home Cares</Link>
                </li> */}
            {/* </ul>
            </li> */}

            <li>
              <Link href="/register-organization">Register Organization</Link>
            </li>

            <li>
              <Link href="/insurance">Insurance</Link>
            </li>
            <li>
              <Link href="/insurance">Lab Tests</Link>
            </li>
            <li>
              <Link href="/staff-booking">Staff Booking</Link>
            </li>
          </ul>
        </div>

        {/* Right Header */}
        <ul className="nav header-navbar-rht pe-3">
          {/* Admin Login */}

          {((user && userType !== "patient") || !user) && (
            <>
              <li className="nav-item">
                <Link
                  className="nav-link header-login"
                  target="_blank"
                  href="https://www.laxmayatechnologies.com/doccursor-admin"
                >
                  Admin Login
                </Link>
              </li>

              {/* Hospital Login */}
              <li className="nav-item">
                <Link
                  className="nav-link header-login"
                  href="https://www.laxmayatechnologies.com/doccursor-admin"
                >
                  Hospital Login
                </Link>
              </li>

              {/* Pathlab Login */}
              <li className="nav-item">
                <Link
                  className="nav-link header-login"
                  href="https://www.laxmayatechnologies.com/doccursor-admin"
                >
                  Path Lab Login
                </Link>
              </li>
            </>
          )}

          {/* updated */}

          {/* Contact */}
          <li className="nav-item contact-item">
            <div className="header-contact-img">
              <i className="far fa-hospital"></i>
            </div>

            <div className="header-contact-detail">
              <p className="contact-header">Contact</p>

              <p className="contact-info-header">+1 315 369 5943</p>
            </div>
          </li>

          {/* User Profile */}
          {user && (
            <li
              className={`nav-item dropdown logged-item ${
                showDropdown ? "show" : ""
              }`}
              style={{ position: "relative" }}
            >
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="nav-link border-0 bg-transparent"
                style={{ padding: 0 }}
              >
                <span className="header-user">
                  <i className="fas fa-user"></i>
                </span>
              </button>

              {showDropdown && (
                <div
                  className="dropdown-menu show"
                  style={{
                    display: "block",
                    position: "absolute",
                    right: 0,
                    top: "100%",
                    minWidth: "240px",
                  }}
                >
                  <div
                    className="dropdown-item-text"
                    style={{ padding: "10px" }}
                  >
                    <strong>{user?.name}</strong>

                    <br />

                    <small>{user?.email}</small>
                  </div>

                  <div className="dropdown-divider"></div>

                  {/* Doctor Dropdown */}
                  {userType === "doctor" && (
                    <>
                      <Link href="/doctor-dashboard" className="dropdown-item">
                        Doctor Dashboard
                      </Link>

                      <Link href="/appointments" className="dropdown-item">
                        Appointments
                      </Link>

                      <Link href="/schedule-timings" className="dropdown-item">
                        Schedule Timings
                      </Link>

                      <Link href="/my-patients" className="dropdown-item">
                        My Patients
                      </Link>

                      <Link href="/doctor-profile" className="dropdown-item">
                        Profile Settings
                      </Link>

                      <Link href="/reviews" className="dropdown-item">
                        Reviews
                      </Link>

                      <Link href="/chat" className="dropdown-item">
                        Chat
                      </Link>

                      <Link href="/invoices" className="dropdown-item">
                        Invoices
                      </Link>
                    </>
                  )}

                  {/* Patient Dropdown */}
                  {userType === "patient" && (
                    <>
                      <Link href="/patient-dashboard" className="dropdown-item">
                        Patient Dashboard
                      </Link>

                      <Link href="/favourites" className="dropdown-item">
                        Favourites
                      </Link>

                      <Link href="/patient-profile" className="dropdown-item">
                        Profile Settings
                      </Link>

                      <Link href="/chat" className="dropdown-item">
                        Chat
                      </Link>
                    </>
                  )}

                  <div className="dropdown-divider"></div>

                  <button onClick={handleLogout} className="dropdown-item">
                    Logout
                  </button>
                </div>
              )}
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
