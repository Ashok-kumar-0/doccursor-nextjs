"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type Appointment = {
  id: number;
  name: string;
  patientId: string;
  image: string;
  date: string;
  time: string;
  purpose: string;
  type: string;
  amount: string;
};

export default function PatientAppointmentTabs() {
  const [activeTab, setActiveTab] = useState<
    "upcoming" | "today"
  >("upcoming");

  const upcomingAppointments: Appointment[] = [
    {
      id: 1,
      name: "Richard Wilson",
      patientId: "#PT0016",
      image: "/assets/img/patients/patient.jpg",
      date: "11 Nov 2019",
      time: "10.00 AM",
      purpose: "General",
      type: "New Patient",
      amount: "$150",
    },
    {
      id: 2,
      name: "Charlene Reed",
      patientId: "#PT0001",
      image: "/assets/img/patients/patient1.jpg",
      date: "3 Nov 2019",
      time: "11.00 AM",
      purpose: "General",
      type: "Old Patient",
      amount: "$200",
    },
    {
      id: 3,
      name: "Travis Trimble",
      patientId: "#PT0002",
      image: "/assets/img/patients/patient2.jpg",
      date: "1 Nov 2019",
      time: "1.00 PM",
      purpose: "General",
      type: "New Patient",
      amount: "$75",
    },
  ];

  const todayAppointments: Appointment[] = [
    {
      id: 4,
      name: "Elsie Gilley",
      patientId: "#PT0006",
      image: "/assets/img/patients/patient6.jpg",
      date: "14 Nov 2019",
      time: "6.00 PM",
      purpose: "Fever",
      type: "Old Patient",
      amount: "$300",
    },
    {
      id: 5,
      name: "Joan Gardner",
      patientId: "#PT0007",
      image: "/assets/img/patients/patient7.jpg",
      date: "14 Nov 2019",
      time: "5.00 PM",
      purpose: "General",
      type: "Old Patient",
      amount: "$100",
    },
    {
      id: 6,
      name: "Daniel Griffing",
      patientId: "#PT0008",
      image: "/assets/img/patients/patient8.jpg",
      date: "14 Nov 2019",
      time: "3.00 PM",
      purpose: "General",
      type: "New Patient",
      amount: "$75",
    },
  ];

  const renderRows = (items: Appointment[]) =>
    items.map((item) => (
      <tr key={item.id}>
        <td>
          <h2 className="table-avatar">
            <Link
              href="/patient-profile"
              className="avatar avatar-sm mr-2"
            >
              <Image
                className="avatar-img rounded-circle"
                src={item.image}
                alt={item.name}
                width={40}
                height={40}
              />
            </Link>

            <Link href="/patient-profile">
              {item.name} <span>{item.patientId}</span>
            </Link>
          </h2>
        </td>

        <td>
          {item.date}
          <span className="d-block text-info">
            {item.time}
          </span>
        </td>

        <td>{item.purpose}</td>
        <td>{item.type}</td>
        <td className="text-center">{item.amount}</td>

        <td className="text-right">
          <div className="table-action d-flex justify-content-evenly">
            <Link
              href="#"
              className="btn btn-sm bg-info-light"
            >
              <i className="far fa-eye"></i> View
            </Link>

            <Link
              href="#"
              className="btn btn-sm bg-success-light"
            >
              <i className="fas fa-check"></i> Accept
            </Link>

            <Link
              href="#"
              className="btn btn-sm bg-danger-light"
            >
              <i className="fas fa-times"></i> Cancel
            </Link>
          </div>
        </td>
      </tr>
    ));

  return (
    <div className="row">
      <div className="col-md-12">
        <h4 className="mb-4">Patient Appoinment</h4>

        <div className="appointment-tab">
          {/* Tabs */}
          <ul className="nav nav-tabs nav-tabs-solid nav-tabs-rounded">
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${
                  activeTab === "upcoming"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActiveTab("upcoming")
                }
              >
                Upcoming
              </button>
            </li>

            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${
                  activeTab === "today"
                    ? "active"
                    : ""
                }`}
                onClick={() => setActiveTab("today")}
              >
                Today
              </button>
            </li>
          </ul>

          {/* Content */}
          <div className="tab-content">
            {/* Upcoming */}
            <div
              className={`tab-pane ${
                activeTab === "upcoming"
                  ? "show active"
                  : ""
              }`}
              id="upcoming-appointments"
            >
              <div className="card card-table mb-0">
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-hover table-center mb-0">
                      <thead>
                        <tr>
                          <th>Patient Name</th>
                          <th>Appt Date</th>
                          <th>Purpose</th>
                          <th>Type</th>
                          <th className="text-center">
                            Paid Amount
                          </th>
                          <th></th>
                        </tr>
                      </thead>

                      <tbody>
                        {renderRows(
                          upcomingAppointments
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Today */}
            <div
              className={`tab-pane ${
                activeTab === "today"
                  ? "show active"
                  : ""
              }`}
              id="today-appointments"
            >
              <div className="card card-table mb-0">
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-hover table-center mb-0">
                      <thead>
                        <tr>
                          <th>Patient Name</th>
                          <th>Appt Date</th>
                          <th>Purpose</th>
                          <th>Type</th>
                          <th className="text-center">
                            Paid Amount
                          </th>
                          <th></th>
                        </tr>
                      </thead>

                      <tbody>
                        {renderRows(
                          todayAppointments
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
            {/* End */}
          </div>
        </div>
      </div>
    </div>
  );
}