"use client";

import { useMemo, useState } from "react";

type DayKey =
  | "sunday"
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday";

type Slot = {
  id: number;
  start: string;
  end: string;
};

type ScheduleData = Record<DayKey, Slot[]>;

const days: DayKey[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

const dayLabel: Record<DayKey, string> = {
  sunday: "Sunday",
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
};

function generateTimes() {
  const times: string[] = [];

  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 30) {
      const hour12 = h % 12 === 0 ? 12 : h % 12;
      const min = m === 0 ? "00" : "30";
      const ampm = h < 12 ? "AM" : "PM";
      times.push(`${hour12}:${min} ${ampm}`);
    }
  }

  return times;
}

const timeOptions = generateTimes();

export default function DoctorSchedule() {
  const [slotDuration, setSlotDuration] = useState("30 mins");
  const [activeDay, setActiveDay] = useState<DayKey>("monday");

  const [schedule, setSchedule] = useState<ScheduleData>({
    sunday: [],
    monday: [
      { id: 1, start: "8:00 PM", end: "11:30 PM" },
      { id: 2, start: "11:30 PM", end: "1:30 PM" },
      { id: 3, start: "3:00 PM", end: "5:00 PM" },
    ],
    tuesday: [],
    wednesday: [],
    thursday: [],
    friday: [],
    saturday: [],
  });

  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");

  const [formSlots, setFormSlots] = useState<Slot[]>([]);

  const currentSlots = useMemo(() => schedule[activeDay], [schedule, activeDay]);

  function openAddModal() {
    setMode("add");
    setFormSlots([{ id: Date.now(), start: "", end: "" }]);
    setShowModal(true);
  }

  function openEditModal() {
    setMode("edit");

    if (currentSlots.length === 0) {
      setFormSlots([{ id: Date.now(), start: "", end: "" }]);
    } else {
      setFormSlots(currentSlots.map((s) => ({ ...s })));
    }

    setShowModal(true);
  }

  function addRow() {
    setFormSlots((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), start: "", end: "" },
    ]);
  }

  function removeRow(id: number) {
    setFormSlots((prev) => prev.filter((item) => item.id !== id));
  }

  function updateRow(id: number, field: "start" | "end", value: string) {
    setFormSlots((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  function saveSlots() {
    const filtered = formSlots.filter(
      (item) => item.start.trim() !== "" && item.end.trim() !== ""
    );

    setSchedule((prev) => ({
      ...prev,
      [activeDay]: filtered,
    }));

    setShowModal(false);
  }

  function deleteMainSlot(id: number) {
    setSchedule((prev) => ({
      ...prev,
      [activeDay]: prev[activeDay].filter((slot) => slot.id !== id),
    }));
  }

  return (
    <div className="container py-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="mb-4">Schedule Timings</h4>

          {/* Slot Duration */}
          <div className="row mb-4">
            <div className="col-md-4">
              <label className="form-label">Timing Slot Duration</label>
              <select
                className="form-select"
                value={slotDuration}
                onChange={(e) => setSlotDuration(e.target.value)}
              >
                <option>15 mins</option>
                <option>30 mins</option>
                <option>45 mins</option>
                <option>1 Hour</option>
              </select>
            </div>
          </div>

          {/* Tabs */}
          <div className="schedule-nav">
          <ul className="nav nav-tabs mb-3">
            {days.map((day) => (
              <li className="nav-item" key={day}>
                <button
                  className={`nav-link ${
                    activeDay === day ? "active" : ""
                  }`}
                  onClick={() => setActiveDay(day)}
                >
                  {dayLabel[day]}
                </button>
              </li>
            ))}
          </ul>
          </div>

          {/* Content */}
          <div className="border rounded p-3">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Time Slots</h5>

              {currentSlots.length > 0 ? (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={openEditModal}
                >
                  Edit
                </button>
              ) : (
               <button
                  className="btn btn-success btn-sm"
                  onClick={openAddModal}
                >
                  + Add Slot
                </button>
              )}
            </div>

            {currentSlots.length === 0 ? (
              <p className="text-muted mb-0">Not Available</p>
            ) : (
              <div className="d-flex flex-wrap gap-2">
                {currentSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="badge bg-light text-dark border p-2 doc-slot-list"
                  >
                    {slot.start} - {slot.end}
                    <button
                      className="btn btn-sm text-danger ms-2 p-0"
                      onClick={() => deleteMainSlot(slot.id)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <>
          <div className="modal fade show d-block">
            <div className="modal-dialog modal-dialog-centered modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5>
                    {mode === "add"
                      ? "Add Time Slots"
                      : "Edit Time Slots"}
                  </h5>

                  <button
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  />
                </div>

                <div className="modal-body">
                  {formSlots.map((row, index) => (
                    <div className="row mb-3" key={row.id}>
                      <div className="col-md-5">
                        <label className="form-label">
                          Start Time
                        </label>
                        <select
                          className="form-select"
                          value={row.start}
                          onChange={(e) =>
                            updateRow(
                              row.id,
                              "start",
                              e.target.value
                            )
                          }
                        >
                          <option value="">Select</option>
                          {timeOptions.map((time) => (
                            <option key={time}>{time}</option>
                          ))}
                        </select>
                      </div>

                      <div className="col-md-5">
                        <label className="form-label">
                          End Time
                        </label>
                        <select
                          className="form-select"
                          value={row.end}
                          onChange={(e) =>
                            updateRow(
                              row.id,
                              "end",
                              e.target.value
                            )
                          }
                        >
                          <option value="">Select</option>
                          {timeOptions.map((time) => (
                            <option key={time}>{time}</option>
                          ))}
                        </select>
                      </div>

                      <div className="col-md-2 d-flex align-items-end">
                        {index > 0 && (
                          <button
                            className="btn btn-danger w-100"
                            onClick={() => removeRow(row.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={addRow}
                  >
                    + Add More
                  </button>
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>

                  <button
                    className="btn btn-primary"
                    onClick={saveSlots}
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Backdrop */}
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </div>
  );
}