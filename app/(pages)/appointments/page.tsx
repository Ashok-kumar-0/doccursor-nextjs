"use client";

import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import DoctorSidebar from "@/components/DoctorSidebar";
import AppointmentList from "./_components/AppointmentList";
import DoccureScripts from "@/components/DoccureScripts";

export default function Appointments() {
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
                                        <a href="index-2.html">Home</a>
                                    </li>
                                    <li
                                        className="breadcrumb-item active"
                                        aria-current="page"
                                    >
                                        Appointments
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">Appointments</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="content">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-5 col-lg-4 col-xl-3 theiaStickySidebar">
                            <DoctorSidebar  active="appointments" />
                        </div>
                        <AppointmentList />
                    </div>
                </div>
            </div>
        </>
    );
}
