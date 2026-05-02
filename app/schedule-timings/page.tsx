import React from "react";
import Link from "next/link";
import DoctorSidebar from "@/components/DoctorSidebar";
import DoctorSchedule from "./_components/DoctorSchedule";

export default function ScheduleTimings() {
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
                                        Schedule Timings
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">Schedule Timings</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="content">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-5 col-lg-4 col-xl-3 theiaStickySidebar">
                            <DoctorSidebar active="schedule-timings" />
                        </div>
                        <div className="col-md-7 col-lg-8 col-xl-9">
                            <DoctorSchedule/>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
