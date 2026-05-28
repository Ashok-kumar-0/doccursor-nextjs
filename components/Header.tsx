"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { handleLogout } from "@/services/auth";

export default function Header() {
  const [user, setUser] = useState<any>(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <header className="header">
      <nav className="navbar navbar-expand-lg header-nav">
        {/* Logo */}
        <div className="navbar-header">
          <button
            id="mobile_btn"
            type="button"
            className="border-0 bg-transparent"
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

        {/* Menu */}
        <div className="main-menu-wrapper">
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
              id="menu_close"
              type="button"
              className="menu-close border-0 bg-transparent"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          <ul className="main-nav">
            <li className="active">
              <Link href="/">Home</Link>
            </li>

            {/* Doctors */}
            <li className="has-submenu">
              <Link href="/doctor-dashboard">
                Doctors <i className="fas fa-chevron-down"></i>
              </Link>

              <ul className="submenu">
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
                  <Link href="/patient-profile">Patients Profile</Link>
                </li>
                <li>
                  <Link href="/chat">Chat</Link>
                </li>
                <li>
                  <Link href="/invoices">Invoices</Link>
                </li>
                <li>
                  <Link href="/doctor-profile">Profile Settings</Link>
                </li>
                <li>
                  <Link href="/reviews">Reviews</Link>
                </li>
                <li>
                  <Link href="/doctor-register">Doctor Register</Link>
                </li>
              </ul>
            </li>

            {/* Patients */}
            <li className="has-submenu">
              <Link href="/search-doctor">
                Patients <i className="fas fa-chevron-down"></i>
              </Link>

              <ul className="submenu">
                <li>
                  <Link href="/search-doctor">Search Doctor</Link>
                </li>
                <li>
                  <Link href="/view-doctor-profile">Doctor Profile</Link>
                </li>
                <li>
                  <Link href="/booking">Booking</Link>
                </li>
                <li>
                  <Link href="/checkout">Checkout</Link>
                </li>
                <li>
                  <Link href="/patient-dashboard">Patient Dashboard</Link>
                </li>
                <li>
                  <Link href="/favourites">Favourites</Link>
                </li>
                <li>
                  <Link href="/chat">Chat</Link>
                </li>
                <li>
                  <Link href="/patient-profile">Profile Settings</Link>
                </li>
                <li>
                  <Link href="/patient-change-password">Change Password</Link>
                </li>
              </ul>
            </li>

            {/* Pages */}
            <li className="has-submenu">
              <Link href="/calendar">
                Pages <i className="fas fa-chevron-down"></i>
              </Link>

              <ul className="submenu">
                <li>
                  <Link href="/register-organization">Add Organization</Link>
                </li>
                <li>
                  <Link href="/voice-call">Voice Call</Link>
                </li>
                <li>
                  <Link href="/video-call">Video Call</Link>
                </li>
                <li>
                  <Link href="/search-doctor">Search Doctors</Link>
                </li>
                <li>
                  <Link href="/calendar">Calendar</Link>
                </li>

                <li className="has-submenu">
                  <Link href="/invoices">Invoices</Link>

                  <ul className="submenu">
                    <li>
                      <Link href="/invoices">Invoices</Link>
                    </li>
                    <li>
                      <Link href="/invoice">Invoice View</Link>
                    </li>
                  </ul>
                </li>

                {!user && (
                  <>
                    <li>
                      <Link href="/login">Login</Link>
                    </li>
                    <li>
                      <Link href="/patient-register">Register</Link>
                    </li>
                  </>
                )}

                <li>
                  <Link href="/forgot-password">Forgot Password</Link>
                </li>
              </ul>
            </li>

            {!user && (
              <li className="login-link">
                <Link href="/login">Login / Signup</Link>
              </li>
            )}
          </ul>
        </div>

        {/* Right Header */}
        <ul className="nav header-navbar-rht pe-3">
          <li className="nav-item">
            <Link
              className="nav-link header-login"
              target="_blank"
              href="https://www.laxmayatechnologies.com/doccursor-admin"
            >
              Admin Login
            </Link>
          </li>

          <li className="nav-item contact-item">
            <div className="header-contact-img">
              <i className="far fa-hospital"></i>
            </div>

            <div className="header-contact-detail">
              <p className="contact-header">Contact</p>
              <p className="contact-info-header">+1 315 369 5943</p>
            </div>
          </li>

          {!user ? (
            <li className="nav-item">
              <Link className="nav-link header-login" href="/login">
                Login / Signup
              </Link>
            </li>
          ) : (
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
                    minWidth: "220px",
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

                  <Link
                    href="/patient-dashboard"
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="dropdown-item"
                    // style={{
                    //   border: 0,
                    //   background: "transparent",
                    //   width: "100%",
                    //   textAlign: "left",
                    // }}
                  >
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
