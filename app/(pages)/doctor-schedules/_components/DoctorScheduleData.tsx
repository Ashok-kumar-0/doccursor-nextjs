"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function PatientAppointmentTabs() {
  const [activeTab, setActiveTab] = useState<"active" | "leave">("active");

  const [activeSchedules, setActiveSchedules] = useState<any[]>([]);
  const [leaveSchedules, setLeaveSchedules] = useState<any[]>([]);

  useEffect(() => {
    getSchedules();
  }, []);

  const getSchedules = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");

      // console.log(user);

      const response = await fetch(
        `http://localhost:8000/api/doctor/schedules`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: user.id,
          }),
        },
      );

      const result = await response.json();
      console.log(result);

      if (result.status) {
        setActiveSchedules(
          result.working_days.filter((item: any) => item.status == 1),
        );

        setLeaveSchedules(
          result.leave_days.filter((item: any) => item.status == 0),
        );
      }
    } catch (error) {
      console.error(error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (timeString: string) => {
    if (!timeString) return "-";

    const [hours, minutes] = timeString.split(":");

    const date = new Date();
    date.setHours(Number(hours));
    date.setMinutes(Number(minutes));

    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const renderRows = (items: any[]) =>
    items.map((item, index) => (
      <tr key={item.id}>
        <td>{index + 1}</td>

        <td>{formatDate(item.date)}</td>

        <td className="text-capitalize">{item.day}</td>

        <td>{formatTime(item.start_time)}</td>

        <td>{formatTime(item.end_time)}</td>

        <td>{item.slot_duration} Min</td>

        <td>
          <span
            className={`badge ${item.status == 1 ? "bg-success" : "bg-danger"}`}
          >
            {item.status == 1 ? "Active" : "Leave"}
          </span>
        </td>
      </tr>
    ));

  return (
    <div className="row">
      <div className="col-md-12">
        {/* <h4 className="mb-4">Patient Appoinment</h4> */}

        <div className="appointment-tab">
          {/* Tabs */}
          <ul className="nav nav-tabs nav-tabs-solid nav-tabs-rounded">
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${activeTab === "active" ? "active" : ""}`}
                onClick={() => setActiveTab("active")}
              >
                Active Schedules
              </button>
            </li>

            <li className="nav-item">
              <button
                type="button"
                className={`nav-link ${activeTab === "leave" ? "active" : ""}`}
                onClick={() => setActiveTab("leave")}
              >
                Leave Days
              </button>
            </li>
          </ul>

          {/* Content */}
          <div className="tab-content">
            {/* Upcoming */}
            <div
              className={`tab-pane ${
                activeTab === "active" ? "show active" : ""
              }`}
            >
              <div className="card card-table mb-0">
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-hover table-center mb-0">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Date</th>
                          <th>Day</th>
                          <th>Start Time</th>
                          <th>End Time</th>
                          <th>Slot Duration</th>
                          <th>Status</th>
                        </tr>
                      </thead>

                      <tbody>{renderRows(activeSchedules)}</tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Today */}
            <div
              className={`tab-pane ${
                activeTab === "leave" ? "show active" : ""
              }`}
            >
              <div className="card card-table mb-0">
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-hover table-center mb-0">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Date</th>
                          <th>Day</th>
                          <th>Start Time</th>
                          <th>End Time</th>
                          <th>Slot Duration</th>
                          <th>Status</th>
                        </tr>
                      </thead>

                      <tbody>{renderRows(leaveSchedules)}</tbody>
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
