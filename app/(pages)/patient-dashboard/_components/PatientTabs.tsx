"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type TabType = "appointments" | "prescriptions" | "medical_records" | "billing";

export default function PatientTabs() {
    const [activeTab, setActiveTab] = useState<TabType>("appointments");

    function AppointmentsTable() {
        const data = [
            {
                name: "Dr. Ruby Perrin",
                specialty: "Dental",
                date: "14 Nov 2019",
                time: "10.00 AM",
                booking: "12 Nov 2019",
                amount: "$160",
                follow: "16 Nov 2019",
                status: "Confirm",
                statusClass: "bg-success-light",
                img: "/assets/img/doctors/doctor-thumb-01.jpg",
            },
            {
                name: "Dr. Deborah Angel",
                specialty: "Cardiology",
                date: "11 Nov 2019",
                time: "11.00 AM",
                booking: "10 Nov 2019",
                amount: "$400",
                follow: "13 Nov 2019",
                status: "Cancelled",
                statusClass: "bg-danger-light",
                img: "/assets/img/doctors/doctor-thumb-03.jpg",
            },
        ];

        return (
            <div className="card card-table mb-0">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover table-center mb-0">
                            <thead>
                                <tr>
                                    <th>Doctor</th>
                                    <th>Appt Date</th>
                                    <th>Booking Date</th>
                                    <th>Amount</th>
                                    <th>Follow Up</th>
                                    <th>Status</th>
                                    <th></th>
                                </tr>
                            </thead>

                            <tbody>
                                {data.map((item, i) => (
                                    <tr key={i}>
                                        <td>
                                            <h2 className="table-avatar">
                                                <Link
                                                    href="#"
                                                    className="avatar avatar-sm mr-2"
                                                >
                                                    <Image
                                                        src={item.img}
                                                        alt=""
                                                        width={40}
                                                        height={40}
                                                        className="avatar-img rounded-circle"
                                                    />
                                                </Link>
                                                <Link href="#">
                                                    {item.name}{" "}
                                                    <span>
                                                        {item.specialty}
                                                    </span>
                                                </Link>
                                            </h2>
                                        </td>

                                        <td>
                                            {item.date}
                                            <span className="d-block text-info">
                                                {item.time}
                                            </span>
                                        </td>

                                        <td>{item.booking}</td>
                                        <td>{item.amount}</td>
                                        <td>{item.follow}</td>

                                        <td>
                                            <span
                                                className={`badge badge-pill ${item.statusClass}`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>

                                        <td className="text-right">
                                            <div className="table-action gap-1 justify-content-center d-flex">
                                                <button className="btn btn-sm bg-primary-light">
                                                    <i className="fas fa-print"></i>{" "}
                                                    Print
                                                </button>
                                                <button className="btn btn-sm bg-info-light">
                                                    <i className="far fa-eye"></i>{" "}
                                                    View
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    }
    function PrescriptionsTable() {
        return (
            <div className="card card-table mb-0">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover table-center mb-0">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Name</th>
                                    <th>Created by</th>
                                    <th></th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td>14 Nov 2019</td>
                                    <td>Prescription 1</td>
                                    <td>Dr. Ruby Perrin</td>
                                    <td className="text-right">
                                        <div className="table-action gap-1 justify-content-center d-flex">
                                            <button className="btn btn-sm bg-primary-light">
                                                <i className="fas fa-print"></i>{" "}
                                                Print
                                            </button>
                                            <button className="btn btn-sm bg-info-light">
                                                <i className="far fa-eye"></i>{" "}
                                                View
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    }
    function MedicalRecordsTable() {
        return (
            <div className="card card-table mb-0">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover table-center mb-0">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Date</th>
                                    <th>Description</th>
                                    <th>Attachment</th>
                                    <th>Created</th>
                                    <th></th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td>#MR-0010</td>
                                    <td>14 Nov 2019</td>
                                    <td>Dental Filling</td>
                                    <td>file.pdf</td>
                                    <td>Dr. Ruby Perrin</td>
                                    <td className="text-right">
                                        <div className="table-action gap-1 justify-content-center d-flex">
                                            <button className="btn btn-sm bg-primary-light">
                                                <i className="fas fa-print"></i>{" "}
                                                Print
                                            </button>
                                            <button className="btn btn-sm bg-info-light">
                                                <i className="far fa-eye"></i>{" "}
                                                View
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    }
    function BillingTable() {
        return (
            <div className="card card-table mb-0">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover table-center mb-0">
                            <thead>
                                <tr>
                                    <th>Invoice No</th>
                                    <th>Doctor</th>
                                    <th>Amount</th>
                                    <th>Paid On</th>
                                    <th></th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td>#INV-0010</td>
                                    <td>Dr. Ruby Perrin</td>
                                    <td>$450</td>
                                    <td>14 Nov 2019</td>
                                    <td className="text-right">
                                        <div className="table-action gap-1 justify-content-center d-flex">
                                            <button className="btn btn-sm bg-primary-light">
                                                <i className="fas fa-print"></i>{" "}
                                                Print
                                            </button>
                                            <button className="btn btn-sm bg-info-light">
                                                <i className="far fa-eye"></i>{" "}
                                                View
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            {/* Tab Menu */}
            <nav className="user-tabs mb-4">
                <ul className="nav nav-tabs nav-tabs-bottom nav-justified">
                    <li className="nav-item">
                        <button
                            className={`nav-link ${
                                activeTab === "appointments" ? "active" : ""
                            }`}
                            onClick={() => setActiveTab("appointments")}
                        >
                            Appointments
                        </button>
                    </li>

                    <li className="nav-item">
                        <button
                            className={`nav-link ${
                                activeTab === "prescriptions" ? "active" : ""
                            }`}
                            onClick={() => setActiveTab("prescriptions")}
                        >
                            Prescriptions
                        </button>
                    </li>

                    <li className="nav-item">
                        <button
                            className={`nav-link ${
                                activeTab === "medical_records" ? "active" : ""
                            }`}
                            onClick={() => setActiveTab("medical_records")}
                        >
                            <span className="med-records">Medical Records</span>
                        </button>
                    </li>

                    <li className="nav-item">
                        <button
                            className={`nav-link ${
                                activeTab === "billing" ? "active" : ""
                            }`}
                            onClick={() => setActiveTab("billing")}
                        >
                            Billing
                        </button>
                    </li>
                </ul>
            </nav>

            {/* Tab Content */}
            <div className="tab-content pt-0">
                {/* Appointments */}
                {activeTab === "appointments" && (
                    <div className="tab-pane fade show active">
                        <AppointmentsTable />
                    </div>
                )}

                {/* Prescriptions */}
                {activeTab === "prescriptions" && (
                    <div className="tab-pane fade show active">
                        <PrescriptionsTable />
                    </div>
                )}

                {/* Medical Records */}
                {activeTab === "medical_records" && (
                    <div className="tab-pane fade show active">
                        <MedicalRecordsTable />
                    </div>
                )}

                {/* Billing */}
                {activeTab === "billing" && (
                    <div className="tab-pane fade show active">
                        <BillingTable />
                    </div>
                )}
            </div>
        </>
    );
}
