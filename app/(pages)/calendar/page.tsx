"use client"
import React, { useState } from "react";
import Link from "next/link";

import CalendarSidebar from "./_components/CalendarSidebar";
import Calendar from "./_components/Calendar";

export default function page() {
    const [showAddEventModal, setShowAddEventModal] = useState(false);

    return (
        <>
            <div className="breadcrumb-bar">
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col">
                            <nav
                                aria-label="breadcrumb"
                                className="page-breadcrumb"
                            >
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link href="index-2.html">Home</Link>
                                    </li>
                                    <li
                                        className="breadcrumb-item active"
                                        aria-current="page"
                                    >
                                        Calendar
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">Calendar</h2>
                        </div>
                        <div className="col-auto text-right float-right ml-auto">
                            <a
                                href="#"
                                className="btn btn-primary btn-sm"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setShowAddEventModal(true);
                                }}
                            >
                                Create Event
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="content">
                <div className="container-fluid">
                    <div className="row">
                        <CalendarSidebar />
                        <Calendar
                            showModal={showAddEventModal}
                            setShowModal={setShowAddEventModal}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
