"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import PatientAppointmentTabs from "./DoctorScheduleData";
import api from "@/lib/api";

export default function DoctorSchedulePage() {
  const [showModal, setShowModal] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [scheduleDates, setScheduleDates] = useState<any[]>([]);
  const [bulkTime, setBulkTime] = useState({
    start_time: "",
    end_time: "",
    slot_duration: 10,
    consultation_type: "both",
  });

  const [userID, setUserID] = useState<string | null>(null);
  const [Subscriber_Code, setSubscriber_Code] = useState<string | null>(null);
  const [FacilityCode, setFacilityCode] = useState<string | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");

    if (userData) {
      const user = JSON.parse(userData);
      setUserID(user.id || null);
      setSubscriber_Code(user.Subscriber_Code || null);
      console.log(user.id, user.Subscriber_Code);
    }
  }, []);
  const generateDates = () => {
    if (!startDate) return;

    const dates = [];

    for (let i = 0; i < 15; i++) {
      const d = new Date(startDate);
      d.setDate(d.getDate() + i);

      dates.push({
        date: d.toISOString().split("T")[0],
        day: d.toLocaleDateString("en-US", {
          weekday: "long",
        }),
        checked: false,
        start_time: "",
        end_time: "",
        slot_duration: 10,
        consultation_type: "both",
      });
    }

    setScheduleDates(dates);
  };

  const updateDateRow = (index: number, field: string, value: any) => {
    const updated = [...scheduleDates];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setScheduleDates(updated);
  };

  const schedules = [
    {
      id: 1,
      day: "Monday",
      start_time: "09:00 AM",
      end_time: "04:30 PM",
      slot_duration: 10,
      status: "active",
    },
    {
      id: 2,
      day: "Tuesday",
      start_time: "09:00 AM",
      end_time: "04:30 PM",
      slot_duration: 10,
      status: "active",
    },
  ];

  const leaves = [
    {
      id: 1,
      leave_date: "2026-06-15",
      reason: "Personal Leave",
    },
    {
      id: 2,
      leave_date: "2026-06-20",
      reason: "Conference",
    },
  ];

  const applyToAll = () => {
    const updated = scheduleDates.map((item) => {
      if (!item.checked) return item;

      return {
        ...item,
        start_time: bulkTime.start_time,
        end_time: bulkTime.end_time,
        slot_duration: bulkTime.slot_duration,
        consultation_type: bulkTime.consultation_type,
      };
    });

    setScheduleDates(updated);
  };

  const saveSchedules = async () => {
    try {
      if (!userID) {
        Swal.fire("Validation Error", "Doctor ID is required", "error");
        return;
      }

      if (!scheduleDates.length) {
        Swal.fire(
          "Validation Error",
          "Please generate schedules first",
          "error",
        );
        return;
      }

      const selectedSchedules = scheduleDates.filter((item) => item.checked);

      if (!selectedSchedules.length) {
        Swal.fire(
          "Validation Error",
          "Please select at least one available date",
          "error",
        );
        return;
      }

      for (const item of selectedSchedules) {
        if (!item.start_time) {
          Swal.fire(
            "Validation Error",
            `Start time is required for ${item.date}`,
            "error",
          );
          return;
        }

        if (!item.end_time) {
          Swal.fire(
            "Validation Error",
            `End time is required for ${item.date}`,
            "error",
          );
          return;
        }

        if (item.start_time >= item.end_time) {
          Swal.fire(
            "Validation Error",
            `End time must be greater than start time for ${item.date}`,
            "error",
          );
          return;
        }

        if (!item.slot_duration) {
          Swal.fire(
            "Validation Error",
            `Slot duration is required for ${item.date}`,
            "error",
          );
          return;
        }
      }

      const payload = {
        // doctor_id: doctorId,
        subscriber_code: Subscriber_Code,
        facility_code: FacilityCode || null,
        user_id: userID,

        schedules: scheduleDates.map((item) => ({
          date: item.date,
          day: item.day.toLowerCase(),
          start_time: item.checked ? item.start_time : null,
          end_time: item.checked ? item.end_time : null,
          slot_duration: item.slot_duration,
          status: item.checked ? 1 : 0,
          consultation_type: item.consultation_type,
        })),
      };

      const response = await api.post("/api/doctor/add-schedules", payload);

      if (response.data.status) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: response.data.message,
        });

        setShowModal(false);

        setScheduleDates([]);

        // reload schedule list
        // getSchedules?.();
      }
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: error?.response?.data?.message,
        text: error?.response?.data?.dates || "Something went wrong",
      });

      console.error(error);
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Doctor Schedule Management</h3>

        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          Add Schedule
        </button>
      </div>

      {/* Schedule Table */}

      <div className="card mb-4">
        <div className="card-header">
          <h5 className="mb-0">Doctor Schedule</h5>
        </div>

        <div className="card-body table-responsive">
          <PatientAppointmentTabs />
        </div>
      </div>

      {/* Leave Table */}

      {/* Schedule Modal */}

      {showModal && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex={-1}
            style={{
              backgroundColor: "rgba(0,0,0,.5)",
            }}
          >
            <div className="modal-dialog modal-xl">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Add Doctor Schedule</h5>

                  <button
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>

                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Start Date</label>

                      <input
                        type="date"
                        className="form-control"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                      />
                    </div>

                    <div className="col-md-6 mb-3 d-flex align-items-end">
                      <button
                        className="btn btn-primary"
                        type="button"
                        onClick={generateDates}
                      >
                        Generate 15 Days
                      </button>
                    </div>

                    <div className="card mb-3">
                      <div className="card-header">
                        <strong>Apply Same Timing To All Selected Dates</strong>
                      </div>

                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-3">
                            <label className="form-label">
                              Consultation Type
                            </label>

                            <select
                              className="form-select"
                              value={bulkTime.consultation_type}
                              onChange={(e) =>
                                setBulkTime({
                                  ...bulkTime,
                                  consultation_type: e.target.value,
                                })
                              }
                            >
                              <option value="both">Both</option>
                              <option value="online">Online</option>
                              <option value="physical">Physical</option>
                            </select>
                          </div>

                          <div className="col-md-3">
                            <label className="form-label">Start Time</label>
                            <input
                              type="time"
                              className="form-control"
                              value={bulkTime.start_time}
                              onChange={(e) =>
                                setBulkTime({
                                  ...bulkTime,
                                  start_time: e.target.value,
                                })
                              }
                            />
                          </div>

                          <div className="col-md-3">
                            <label className="form-label">End Time</label>
                            <input
                              type="time"
                              className="form-control"
                              value={bulkTime.end_time}
                              onChange={(e) =>
                                setBulkTime({
                                  ...bulkTime,
                                  end_time: e.target.value,
                                })
                              }
                            />
                          </div>

                          <div className="col-md-3">
                            <label className="form-label">Slot Duration</label>

                            <select
                              className="form-select"
                              value={bulkTime.slot_duration}
                              onChange={(e) =>
                                setBulkTime({
                                  ...bulkTime,
                                  slot_duration: Number(e.target.value),
                                })
                              }
                            >
                              <option value="5">5 Min</option>
                              <option value="10">10 Min</option>
                              <option value="15">15 Min</option>
                              <option value="20">20 Min</option>
                              <option value="30">30 Min</option>
                            </select>
                          </div>

                          <div className="col-md-3 d-flex align-items-end">
                            <button
                              type="button"
                              className="btn btn-success w-100"
                              onClick={applyToAll}
                            >
                              Apply To All Selected
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <button
                        className="btn btn-outline-primary me-2"
                        type="button"
                        onClick={() => {
                          setScheduleDates(
                            scheduleDates.map((item) => ({
                              ...item,
                              checked: true,
                            })),
                          );
                        }}
                      >
                        Select All
                      </button>

                      <button
                        className="btn btn-outline-danger"
                        type="button"
                        onClick={() => {
                          setScheduleDates(
                            scheduleDates.map((item) => ({
                              ...item,
                              checked: false,
                            })),
                          );
                        }}
                      >
                        Clear All
                      </button>
                    </div>

                    {scheduleDates.length > 0 && (
                      <div className="col-md-12">
                        <div className="table-responsive">
                          <table className="table table-bordered align-middle">
                            <thead>
                              <tr>
                                <th>Available</th>
                                <th>Date</th>
                                <th>Day</th>
                                <th>Consultation Type</th>
                                <th>Start Time</th>
                                <th>End Time</th>
                                <th>Slot Duration</th>
                              </tr>
                            </thead>

                            <tbody>
                              {scheduleDates.map((item, index) => (
                                <tr key={index}>
                                  <td>
                                    <input
                                      type="checkbox"
                                      checked={item.checked}
                                      onChange={(e) =>
                                        updateDateRow(
                                          index,
                                          "checked",
                                          e.target.checked,
                                        )
                                      }
                                    />
                                  </td>

                                  <td>{item.date}</td>

                                  <td>{item.day}</td>

                                  <td>
                                    <select
                                      className="form-select"
                                      disabled={!item.checked}
                                      value={item.consultation_type}
                                      onChange={(e) =>
                                        updateDateRow(
                                          index,
                                          "consultation_type",
                                          e.target.value,
                                        )
                                      }
                                    >
                                      <option value="both">Both</option>
                                      <option value="online">Online</option>
                                      <option value="physical">Physical</option>
                                    </select>
                                  </td>

                                  <td>
                                    <input
                                      type="time"
                                      className="form-control"
                                      disabled={!item.checked}
                                      value={item.start_time}
                                      onChange={(e) =>
                                        updateDateRow(
                                          index,
                                          "start_time",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </td>

                                  <td>
                                    <input
                                      type="time"
                                      className="form-control"
                                      disabled={!item.checked}
                                      value={item.end_time}
                                      onChange={(e) =>
                                        updateDateRow(
                                          index,
                                          "end_time",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </td>

                                  <td>
                                    <select
                                      className="form-select"
                                      disabled={!item.checked}
                                      value={item.slot_duration}
                                      onChange={(e) =>
                                        updateDateRow(
                                          index,
                                          "slot_duration",
                                          e.target.value,
                                        )
                                      }
                                    >
                                      <option value="5">5 Min</option>
                                      <option value="10">10 Min</option>
                                      <option value="15">15 Min</option>
                                      <option value="20">20 Min</option>
                                      <option value="30">30 Min</option>
                                    </select>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Close
                  </button>

                  <button className="btn btn-primary" onClick={saveSchedules}>
                    Save Schedule
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
