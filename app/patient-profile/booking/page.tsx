import React from "react";
import Link from "next/link";
import DoctorInfo from "./_components/DoctorInfo";
import ScheduleWidget from "./_components/ScheduleWidget";

export default function page() {
    return (
        <>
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
                                        Booking
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">Booking</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="content">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <DoctorInfo />
                            <ScheduleWidget />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
