"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { handleLogout } from "@/services/auth";

type MenuName = "doctor" | "patient" | "services" | null;

export default function Header() {
  const pathname = usePathname();

  const [user, setUser] = useState<any>(null);
  const [openMenu, setOpenMenu] = useState<MenuName>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const profileRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Unable to read user information:", error);
    }
  }, []);

  /*
   * Close mobile navigation if screen changes to desktop.
   * Prevents the mobile drawer state from disturbing desktop layout.
   */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1200) {
        setMobileMenuOpen(false);
        setOpenMenu(null);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /*
   * Prevent background scrolling while mobile menu is open.
   */
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  /*
   * Close profile dropdown when clicking outside.
   */
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  /*
   * Close menus after route changes.
   */
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
    setShowDropdown(false);
  }, [pathname]);

  const userType = user?.UserType?.toLowerCase();

  const isDoctor = userType === "doctor";
  const isPatient = userType === "patient";

  const toggleMenu = (menu: MenuName) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="healthcare-header">
        <nav
          className="navbar healthcare-navbar"
          aria-label="Primary navigation"
        >
          <div className="healthcare-header-container">

            {/* =========================
                LEFT: MOBILE MENU + LOGO
            ========================== */}
            <div className="healthcare-brand-section">
              <button
                type="button"
                className="healthcare-mobile-toggle"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation"
                aria-expanded={mobileMenuOpen}
              >
                <span />
                <span />
                <span />
              </button>

              <Link
                href="/"
                className="healthcare-logo"
                onClick={closeMobileMenu}
              >
                <img
                  src="/assets/img/doccursor-logo.jpeg"
                  alt="Doccursor"
                  width={64}
                  height={64}
                />

                <div className="healthcare-brand-text">
                  <span className="healthcare-brand-name">
                    Doccursor
                  </span>

                  <span className="healthcare-brand-subtitle">
                    Healthcare
                  </span>
                </div>
              </Link>
            </div>

            {/* =========================
                DESKTOP NAVIGATION
            ========================== */}
            <div
              className={`healthcare-main-menu ${
                mobileMenuOpen ? "is-open" : ""
              }`}
            >
              {/* Mobile drawer header */}
              <div className="healthcare-mobile-menu-header">
                <Link href="/" onClick={closeMobileMenu}>
                  <img
                    src="/assets/img/doccursor-logo.jpeg"
                    alt="Doccursor"
                    width={56}
                    height={56}
                  />
                </Link>

                <button
                  type="button"
                  className="healthcare-mobile-close"
                  onClick={closeMobileMenu}
                  aria-label="Close navigation"
                >
                  <i className="fas fa-times" />
                </button>
              </div>

              <ul className="healthcare-nav-list">
                <li>
                  <Link
                    href="/"
                    className={
                      isActive("/") ? "healthcare-nav-active" : ""
                    }
                    onClick={closeMobileMenu}
                  >
                    Home
                  </Link>
                </li>

                {/* DOCTOR */}
                {(!user || isDoctor) && (
                  <li
                    className={`healthcare-nav-dropdown ${
                      openMenu === "doctor" ? "open" : ""
                    }`}
                  >
                    <button
                      type="button"
                      className="healthcare-nav-trigger"
                      onClick={() => toggleMenu("doctor")}
                      aria-expanded={openMenu === "doctor"}
                    >
                      Doctor

                      <i
                        className={`fas fa-chevron-down ${
                          openMenu === "doctor" ? "rotate" : ""
                        }`}
                      />
                    </button>

                    <ul className="healthcare-dropdown-menu">
                      {!user && (
                        <>
                          <li>
                            <Link
                              href="/login"
                              onClick={closeMobileMenu}
                            >
                              Doctor Login
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/doctor-register"
                              onClick={closeMobileMenu}
                            >
                              Doctor Registration
                            </Link>
                          </li>
                        </>
                      )}

                      {isDoctor && (
                        <>
                          <li>
                            <Link
                              href="/doctor/dashboard"
                              onClick={closeMobileMenu}
                            >
                              Dashboard
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/doctor/appointments"
                              onClick={closeMobileMenu}
                            >
                              Appointments
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/doctor-schedule"
                              onClick={closeMobileMenu}
                            >
                              Schedule
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/doctor/patients"
                              onClick={closeMobileMenu}
                            >
                              My Patients
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/doctor/settings"
                              onClick={closeMobileMenu}
                            >
                              Profile
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/doctor/followups"
                              onClick={closeMobileMenu}
                            >
                              Follow Ups
                            </Link>
                          </li>
                        </>
                      )}
                    </ul>
                  </li>
                )}

                {/* PATIENT */}
                {(!user || isPatient) && (
                  <li
                    className={`healthcare-nav-dropdown ${
                      openMenu === "patient" ? "open" : ""
                    }`}
                  >
                    <button
                      type="button"
                      className="healthcare-nav-trigger"
                      onClick={() => toggleMenu("patient")}
                      aria-expanded={openMenu === "patient"}
                    >
                      Patient

                      <i
                        className={`fas fa-chevron-down ${
                          openMenu === "patient" ? "rotate" : ""
                        }`}
                      />
                    </button>

                    <ul className="healthcare-dropdown-menu">
                      {!user && (
                        <>
                          <li>
                            <Link
                              href="/patient-login"
                              onClick={closeMobileMenu}
                            >
                              Patient Login
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/patient-register"
                              onClick={closeMobileMenu}
                            >
                              Patient Registration
                            </Link>
                          </li>
                        </>
                      )}

                      {isPatient && (
                        <>
                          <li>
                            <Link
                              href="/patient/dashboard"
                              onClick={closeMobileMenu}
                            >
                              Dashboard
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/search-doctor"
                              onClick={closeMobileMenu}
                            >
                              Find a Doctor
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/patient/appointments"
                              onClick={closeMobileMenu}
                            >
                              Appointments
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/patient/doctors"
                              onClick={closeMobileMenu}
                            >
                              My Doctors
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/patient/messages"
                              onClick={closeMobileMenu}
                            >
                              Messages
                            </Link>
                          </li>

                          <li>
                            <Link
                              href="/healthcare-wallet"
                              onClick={closeMobileMenu}
                            >
                              Healthcare Wallet
                            </Link>
                          </li>
                        </>
                      )}
                    </ul>
                  </li>
                )}

                {/* SERVICES */}
                <li
                  className={`healthcare-nav-dropdown ${
                    openMenu === "services" ? "open" : ""
                  }`}
                >
                  <button
                    type="button"
                    className="healthcare-nav-trigger"
                    onClick={() => toggleMenu("services")}
                    aria-expanded={openMenu === "services"}
                  >
                    Services

                    <i
                      className={`fas fa-chevron-down ${
                        openMenu === "services" ? "rotate" : ""
                      }`}
                    />
                  </button>

                  <ul className="healthcare-dropdown-menu">
                    <li>
                      <Link
                        href="/insurance"
                        onClick={closeMobileMenu}
                      >
                        Health Insurance
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/lab-tests"
                        onClick={closeMobileMenu}
                      >
                        Lab Tests
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/staff-booking"
                        onClick={closeMobileMenu}
                      >
                        Home Healthcare
                      </Link>
                    </li>
                  </ul>
                </li>

                <li>
                  <Link
                    href="/register-organization"
                    className={
                      isActive("/register-organization")
                        ? "healthcare-nav-active"
                        : ""
                    }
                    onClick={closeMobileMenu}
                  >
                    For Organizations
                  </Link>
                </li>

                {/* Mobile-only login shortcuts */}
                {!user && (
                  <li className="healthcare-mobile-login-section">
                    <Link
                      href="/patient-login"
                      className="healthcare-mobile-login-btn"
                      onClick={closeMobileMenu}
                    >
                      Patient Login
                    </Link>

                    <Link
                      href="/login"
                      className="healthcare-mobile-primary-btn"
                      onClick={closeMobileMenu}
                    >
                      Doctor Login
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* =========================
                RIGHT SIDE
            ========================== */}
            <div className="healthcare-header-actions">

              {/* Emergency/contact */}
              <a
                href="tel:+13153695943"
                className="healthcare-contact"
                aria-label="Call healthcare support"
              >
                <span className="healthcare-contact-icon">
                  <i className="fas fa-phone-alt" />
                </span>

                <span className="healthcare-contact-content">
                  <small>Need help?</small>
                  <strong>+1 315 369 5943</strong>
                </span>
              </a>

              {/* Guest Actions */}
              {!user && (
                <div className="healthcare-auth-actions">
                  <Link
                    href="/patient-login"
                    className="healthcare-login-link"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/search-doctor"
                    className="healthcare-book-btn"
                  >
                    Find a Doctor
                  </Link>
                </div>
              )}

              {/* Logged-in user */}
              {user && (
                <li
                  ref={profileRef}
                  className="healthcare-profile-wrapper"
                >
                  <button
                    type="button"
                    className="healthcare-profile-button"
                    onClick={() =>
                      setShowDropdown((prev) => !prev)
                    }
                    aria-expanded={showDropdown}
                    aria-label="Open account menu"
                  >
                    <span className="healthcare-profile-avatar">
                      {user?.name
                        ? user.name.charAt(0).toUpperCase()
                        : "U"}
                    </span>

                    <span className="healthcare-profile-info">
                      <small>
                        {isDoctor
                          ? "Doctor"
                          : isPatient
                            ? "Patient"
                            : "Account"}
                      </small>

                      <strong>
                        {user?.name || "My Account"}
                      </strong>
                    </span>

                    <i
                      className={`fas fa-chevron-down healthcare-profile-chevron ${
                        showDropdown ? "rotate" : ""
                      }`}
                    />
                  </button>

                  {showDropdown && (
                    <div className="healthcare-profile-dropdown">

                      <div className="healthcare-dropdown-user">
                        <div className="healthcare-dropdown-avatar">
                          {user?.name
                            ? user.name.charAt(0).toUpperCase()
                            : "U"}
                        </div>

                        <div>
                          <strong>
                            {user?.name || "User"}
                          </strong>

                          <span>{user?.email}</span>
                        </div>
                      </div>

                      <div className="healthcare-dropdown-divider" />

                      {isPatient && (
                        <>
                          <Link href="/patient/dashboard">
                            <i className="fas fa-th-large" />
                            Dashboard
                          </Link>

                          <Link href="/patient/appointments">
                            <i className="far fa-calendar-check" />
                            Appointments
                          </Link>

                          <Link href="/patient/doctors">
                            <i className="fas fa-user-md" />
                            My Doctors
                          </Link>

                          <Link href="/patient/messages">
                            <i className="far fa-comments" />
                            Messages
                          </Link>

                          <Link href="/patient/profile">
                            <i className="far fa-user" />
                            Profile
                          </Link>
                        </>
                      )}

                      {isDoctor && (
                        <>
                          <Link href="/doctor/dashboard">
                            <i className="fas fa-th-large" />
                            Dashboard
                          </Link>

                          <Link href="/doctor/appointments">
                            <i className="far fa-calendar-check" />
                            Appointments
                          </Link>

                          <Link href="/doctor-schedules">
                            <i className="far fa-clock" />
                            Schedule
                          </Link>

                          <Link href="/doctor/patients">
                            <i className="fas fa-users" />
                            My Patients
                          </Link>

                          <Link href="/doctor/settings">
                            <i className="far fa-user" />
                            Profile
                          </Link>
                        </>
                      )}

                      <div className="healthcare-dropdown-divider" />

                      <button
                        type="button"
                        className="healthcare-logout-btn"
                        onClick={handleLogout}
                      >
                        <i className="fas fa-sign-out-alt" />
                        Logout
                      </button>
                    </div>
                  )}
                </li>
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile background overlay */}
      {mobileMenuOpen && (
        <button
          type="button"
          className="healthcare-menu-overlay"
          onClick={closeMobileMenu}
          aria-label="Close navigation"
        />
      )}
    </>
  );
}