"use client";

import { useEffect } from "react";
import Link from "next/link";
import "bootstrap/dist/css/bootstrap.min.css";
import DoccureScripts from "@/components/DoccureScripts";
import DoctorSidebar from "@/components/DoctorSidebar";
import BasicInfoCard from "./_components/BasicInfoCard";
import AboutMe from "./_components/AboutMe";
import ContactInfo from "./_components/ContactInfo";
import ClinicInfo from "./_components/ClinicInfo";
import Pricing from "./_components/Pricing";
import Services from "./_components/Services";
import Education from "./_components/Education";
import Experience from "./_components/Experience";
import Awards from "./_components/Awards";
import Membership from "./_components/Membership";
import Registrations from "./_components/Registration";

function DoctorProfile() {
    DoccureScripts();
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);
    return (
        <>
            {/* Banner */}
            <div className="breadcrumb-bar">
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-md-12 col-12">
                            <nav
                                aria-label="breadcrumb"
                                className="page-breadcrumb"
                            >
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link href="/">Home</Link>
                                    </li>
                                    <li
                                        className="breadcrumb-item active"
                                        aria-current="page"
                                    >
                                        Profile
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">Profile</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="content">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-5 col-lg-4 col-xl-3 theiaStickySidebar">
                            <DoctorSidebar active="profile" />
                        </div>
                        <div className="col-md-7 col-lg-8 col-xl-9">
                            <BasicInfoCard />
                            <AboutMe />
                            <ClinicInfo />
                            <ContactInfo />
                            <Pricing />
                            <Services />
                            <Education />
                            <Experience />
                            <Awards />
                            <Membership />
                            <Registrations />

                            <div className="submit-section submit-btn-bottom">
                                <button
                                    type="submit"
                                    className="btn btn-primary submit-btn"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default DoctorProfile;
