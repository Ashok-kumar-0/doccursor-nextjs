"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import DataTable from "react-data-table-component";
import api from "@/lib/api";

export default function PatientAppointmentTabs() {
  const [activeTab, setActiveTab] = useState<"active" | "leave">("active");

  const [activeSchedules, setActiveSchedules] = useState<any[]>([]);
  const [leaveSchedules, setLeaveSchedules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSchedules();
  }, []);

  const customStyles = {
    headCells: {
      style: {
        fontWeight: 600,
        fontSize: "14px",
        borderRight: "1px solid #dee2e6",
        // borderTop: "1px solid #dee2e6",
        borderBottom: "1px solid #dee2e6",
      },
    },

    cells: {
      style: {
        borderRight: "1px solid #dee2e6",
        borderBottom: "1px solid #dee2e6",
      },
    },

    rows: {
      style: {
        minHeight: "60px",
        borderLeft: "1px solid #dee2e6",
      },
    },

    table: {
      style: {
        border: "1px solid #dee2e6",
      },
    },
  };

  const getSchedules = async () => {
    try {
      setLoading(true);

      const user = JSON.parse(localStorage.getItem("user") || "{}");

      const response = await api.post("/api/doctor/schedules", {
        user_id: user.id,
      });

      const result = response.data;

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
    } finally {
      setLoading(false);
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

  const TableLoader = () => (
    <div className="text-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>

      <div className="mt-2">Loading schedules...</div>
    </div>
  );

  const columns = [
    {
      name: "#",
      cell: (_row: any, index: number) => index + 1,
      width: "70px",
    },
    {
      name: "Date",
      selector: (row: any) => formatDate(row.date),
      sortable: true,
    },
    {
      name: "Day",
      selector: (row: any) => row.day,
      sortable: true,
      cell: (row: any) => <span className="text-capitalize">{row.day}</span>,
    },
    {
      name: "Start Time",
      selector: (row: any) => row.start_time || "",
      cell: (row: any) => formatTime(row.start_time),
    },
    {
      name: "End Time",
      selector: (row: any) => row.end_time || "",
      cell: (row: any) => formatTime(row.end_time),
    },
    {
      name: "Slot Duration",
      selector: (row: any) => row.slot_duration,
      cell: (row: any) => `${row.slot_duration} Min`,
    },
    {
      name: "Consultation Type",
      selector: (row: any) => row.consultation_type || "both",
      cell: (row: any) => (
        <span className="badge bg-info text-uppercase">
          {row.consultation_type || "both"}
        </span>
      ),
    },
    {
      name: "Status",
      cell: (row: any) => (
        <span
          className={`badge ${row.status == 1 ? "bg-success" : "bg-danger"}`}
        >
          {row.status == 1 ? "Active" : "Leave"}
        </span>
      ),
    },
  ];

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
                  <DataTable
                    columns={columns}
                    data={activeSchedules}
                    pagination
                    responsive
                    highlightOnHover
                    striped
                    persistTableHead
                    progressPending={loading}
                    progressComponent={<TableLoader />}
                    noDataComponent="No Active Schedules Found"
                    customStyles={customStyles}
                  />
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
                  <DataTable
                    columns={columns}
                    data={leaveSchedules}
                    pagination
                    responsive
                    highlightOnHover
                    striped
                    persistTableHead
                    progressPending={loading}
                    progressComponent={<TableLoader />}
                    noDataComponent="No Leave Days Found"
                    customStyles={customStyles}
                  />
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
