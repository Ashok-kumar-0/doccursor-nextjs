"use client";

import { useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";
import {
  addScheduleException,
  DoctorDateSchedule,
  fetchDoctorSchedules,
  saveDoctorSchedules,
  ScheduleConsultationType,
  ScheduleException,
} from "@/lib/scheduling";

const IST_TIMEZONE = "Asia/Kolkata";

type ScheduleForm = {
  date: string;
  start_time: string;
  end_time: string;
  slot_duration: number;
  consultation_type: ScheduleConsultationType;
  status: 0 | 1;
};

function getTodayInIst(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: IST_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function normalizeTime(value?: string | null): string {
  return value ? value.slice(0, 5) : "";
}

function getWeekdayName(date: string): string {
  if (!date) return "";

  return new Intl.DateTimeFormat("en-US", {
    timeZone: IST_TIMEZONE,
    weekday: "long",
  }).format(new Date(`${date}T00:00:00+05:30`));
}

function formatDate(date: string): string {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    timeZone: IST_TIMEZONE,
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00+05:30`));
}

function formatDisplayTime(value?: string | null): string {
  if (!value) return "—";

  const normalized = normalizeTime(value);
  const [hoursValue, minutesValue] = normalized.split(":").map(Number);

  if (Number.isNaN(hoursValue) || Number.isNaN(minutesValue)) {
    return value;
  }

  const period = hoursValue >= 12 ? "PM" : "AM";
  const hours = hoursValue % 12 || 12;

  return `${String(hours).padStart(2, "0")}:${String(minutesValue).padStart(
    2,
    "0",
  )} ${period}`;
}

function consultationTypesConflict(
  first: ScheduleConsultationType,
  second: ScheduleConsultationType,
): boolean {
  return first === "both" || second === "both" || first === second;
}

function createEmptyScheduleForm(): ScheduleForm {
  return {
    date: getTodayInIst(),
    start_time: "09:00",
    end_time: "17:00",
    slot_duration: 20,
    consultation_type: "both",
    status: 1,
  };
}

export default function DoctorSchedule() {
  const [userId, setUserId] = useState<number | null>(null);
  const [doctorId, setDoctorId] = useState<number | null>(null);

  const [workingDays, setWorkingDays] = useState<DoctorDateSchedule[]>([]);
  const [leaveDays, setLeaveDays] = useState<DoctorDateSchedule[]>([]);
  const [exceptions, setExceptions] = useState<ScheduleException[]>([]);

  const [scheduleForm, setScheduleForm] = useState<ScheduleForm>(
    createEmptyScheduleForm(),
  );

  const [loading, setLoading] = useState(true);
  const [savingSchedule, setSavingSchedule] = useState(false);

  const [leaveDate, setLeaveDate] = useState("");
  const [leaveReason, setLeaveReason] = useState("");
  const [leaveConsultationType, setLeaveConsultationType] =
    useState<ScheduleConsultationType>("both");
  const [addingLeave, setAddingLeave] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");

      if (!stored) {
        setLoading(false);
        return;
      }

      const user = JSON.parse(stored);

      const resolvedUserId = Number(
        user?.id ?? user?.user_id ?? user?.user?.id,
      );

      const resolvedDoctorId = Number(
        user?.doctor_id ?? user?.doctor?.id ?? user?.doctorId,
      );

      if (Number.isFinite(resolvedUserId) && resolvedUserId > 0) {
        setUserId(resolvedUserId);
      } else {
        setLoading(false);
      }

      if (Number.isFinite(resolvedDoctorId) && resolvedDoctorId > 0) {
        setDoctorId(resolvedDoctorId);
      }
    } catch (error) {
      console.error("Unable to read doctor session:", error);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!userId) return;

    void loadSchedules(userId);
  }, [userId]);

  async function loadSchedules(id: number) {
    setLoading(true);

    try {
      const response = await fetchDoctorSchedules({
        userId: id,
        includePast: false,
      });

      setWorkingDays(response.working_days ?? []);
      setLeaveDays(response.leave_days ?? []);
      setExceptions(response.exceptions ?? []);

      if (!doctorId && response.doctor_id) {
        setDoctorId(Number(response.doctor_id));
      }
    } catch (error: any) {
      console.error("Unable to load doctor schedules:", error);

      await Swal.fire(
        "Error",
        error?.response?.data?.message ?? "Unable to load doctor schedules.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }

  const sortedWorkingDays = useMemo(
    () =>
      [...workingDays].sort((first, second) => {
        const dateComparison = first.date.localeCompare(second.date);

        if (dateComparison !== 0) {
          return dateComparison;
        }

        return normalizeTime(first.start_time).localeCompare(
          normalizeTime(second.start_time),
        );
      }),
    [workingDays],
  );

  const sortedLeaveDays = useMemo(
    () =>
      [...leaveDays].sort((first, second) =>
        first.date.localeCompare(second.date),
      ),
    [leaveDays],
  );

  function updateScheduleForm<K extends keyof ScheduleForm>(
    field: K,
    value: ScheduleForm[K],
  ) {
    setScheduleForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function validateSchedule(): string | null {
    if (!scheduleForm.date) {
      return "Please select a schedule date.";
    }

    if (scheduleForm.date < getTodayInIst()) {
      return "A schedule cannot be created for a past date.";
    }

    if (scheduleForm.status === 0) {
      return null;
    }

    if (!scheduleForm.start_time || !scheduleForm.end_time) {
      return "Start and end time are required.";
    }

    if (scheduleForm.start_time >= scheduleForm.end_time) {
      return "End time must be later than start time.";
    }

    if (
      scheduleForm.slot_duration < 5 ||
      scheduleForm.slot_duration > 180
    ) {
      return "Slot duration must be between 5 and 180 minutes.";
    }

    const start = new Date(`2000-01-01T${scheduleForm.start_time}:00`);
    const end = new Date(`2000-01-01T${scheduleForm.end_time}:00`);
    const availableMinutes = (end.getTime() - start.getTime()) / 60000;

    if (availableMinutes < scheduleForm.slot_duration) {
      return "The working period must contain at least one complete slot.";
    }

    const conflict = workingDays.find((schedule) => {
      if (schedule.date !== scheduleForm.date) {
        return false;
      }

      if (
        !consultationTypesConflict(
          schedule.consultation_type,
          scheduleForm.consultation_type,
        )
      ) {
        return false;
      }

      const existingStart = normalizeTime(schedule.start_time);
      const existingEnd = normalizeTime(schedule.end_time);

      return (
        scheduleForm.start_time < existingEnd &&
        scheduleForm.end_time > existingStart
      );
    });

    if (conflict) {
      return `This schedule overlaps with ${formatDisplayTime(
        conflict.start_time,
      )} - ${formatDisplayTime(conflict.end_time)} on ${formatDate(
        conflict.date,
      )}.`;
    }

    return null;
  }

  async function saveSchedule() {
    if (!userId || savingSchedule) return;

    const validationMessage = validateSchedule();

    if (validationMessage) {
      await Swal.fire("Invalid schedule", validationMessage, "warning");
      return;
    }

    const payload: DoctorDateSchedule = {
      date: scheduleForm.date,
      day: getWeekdayName(scheduleForm.date),
      start_time:
        scheduleForm.status === 1
          ? normalizeTime(scheduleForm.start_time)
          : null,
      end_time:
        scheduleForm.status === 1
          ? normalizeTime(scheduleForm.end_time)
          : null,
      slot_duration: Number(scheduleForm.slot_duration),
      status: scheduleForm.status,
      consultation_type: scheduleForm.consultation_type,
    };

    setSavingSchedule(true);

    try {
      await saveDoctorSchedules({
        user_id: userId,
        schedules: [payload],
      });

      await loadSchedules(userId);

      setScheduleForm(createEmptyScheduleForm());

      await Swal.fire(
        "Saved",
        scheduleForm.status === 1
          ? "Doctor availability has been saved."
          : "The selected date has been marked unavailable.",
        "success",
      );
    } catch (error: any) {
      console.error("Unable to save doctor schedule:", error);

      await Swal.fire(
        "Error",
        error?.response?.data?.message ?? "Unable to save doctor schedule.",
        "error",
      );
    } finally {
      setSavingSchedule(false);
    }
  }

  function editSchedule(schedule: DoctorDateSchedule) {
    setScheduleForm({
      date: schedule.date,
      start_time: normalizeTime(schedule.start_time) || "09:00",
      end_time: normalizeTime(schedule.end_time) || "17:00",
      slot_duration: Number(schedule.slot_duration) || 20,
      consultation_type: schedule.consultation_type,
      status: schedule.status,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function markUnavailable(schedule: DoctorDateSchedule) {
    if (!userId) return;

    const confirmation = await Swal.fire({
      title: "Mark date unavailable?",
      text: `${formatDate(
        schedule.date,
      )} will no longer accept appointments for this consultation type.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Mark unavailable",
    });

    if (!confirmation.isConfirmed) return;

    try {
      await saveDoctorSchedules({
        user_id: userId,
        schedules: [
          {
            ...schedule,
            day: schedule.day || getWeekdayName(schedule.date),
            start_time: null,
            end_time: null,
            status: 0,
          },
        ],
      });

      await loadSchedules(userId);

      await Swal.fire(
        "Updated",
        "The date has been marked unavailable.",
        "success",
      );
    } catch (error: any) {
      await Swal.fire(
        "Error",
        error?.response?.data?.message ?? "Unable to update this date.",
        "error",
      );
    }
  }

  async function addLeave() {
    if (!doctorId || !leaveDate || addingLeave) return;

    if (leaveDate < getTodayInIst()) {
      await Swal.fire(
        "Invalid leave date",
        "Leave cannot be created for a past date.",
        "warning",
      );
      return;
    }

    setAddingLeave(true);

    try {
      await addScheduleException({
        doctor_id: doctorId,
        exception_date: leaveDate,
        consultation_type: leaveConsultationType,
        exception_type: "leave",
        reason: leaveReason.trim() || undefined,
      });

      setLeaveDate("");
      setLeaveReason("");
      setLeaveConsultationType("both");

      if (userId) {
        await loadSchedules(userId);
      }

      await Swal.fire(
        "Leave added",
        "Appointments are blocked for the selected date.",
        "success",
      );
    } catch (error: any) {
      console.error("Unable to add leave:", error);

      await Swal.fire(
        "Error",
        error?.response?.data?.message ?? "Unable to add leave.",
        "error",
      );
    } finally {
      setAddingLeave(false);
    }
  }

  if (loading) {
    return (
      <div className="card">
        <div className="card-body text-center py-5">
          Loading schedule...
        </div>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="alert alert-warning">
        Doctor account information was not found. Please log in again.
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="mb-4">
            <h4 className="mb-1">Add Doctor Availability</h4>
            <p className="text-muted mb-0">
              Add availability for a specific date. Appointment slots are
              calculated dynamically using the selected slot duration.
            </p>
          </div>

          <div className="row g-3 align-items-end">
            <div className="col-lg-3 col-md-6">
              <label className="form-label">Schedule date</label>
              <input
                type="date"
                min={getTodayInIst()}
                className="form-control"
                value={scheduleForm.date}
                onChange={(event) =>
                  updateScheduleForm("date", event.target.value)
                }
              />
              {scheduleForm.date && (
                <small className="text-muted">
                  {getWeekdayName(scheduleForm.date)}
                </small>
              )}
            </div>

            <div className="col-lg-2 col-md-6">
              <label className="form-label">Consultation</label>
              <select
                className="form-select"
                value={scheduleForm.consultation_type}
                onChange={(event) =>
                  updateScheduleForm(
                    "consultation_type",
                    event.target.value as ScheduleConsultationType,
                  )
                }
              >
                <option value="both">Online & clinic</option>
                <option value="online">Online</option>
                <option value="physical">Clinic</option>
              </select>
            </div>

            <div className="col-lg-2 col-md-6">
              <label className="form-label">Start time</label>
              <input
                type="time"
                className="form-control"
                value={scheduleForm.start_time}
                disabled={scheduleForm.status === 0}
                onChange={(event) =>
                  updateScheduleForm("start_time", event.target.value)
                }
              />
            </div>

            <div className="col-lg-2 col-md-6">
              <label className="form-label">End time</label>
              <input
                type="time"
                className="form-control"
                value={scheduleForm.end_time}
                disabled={scheduleForm.status === 0}
                onChange={(event) =>
                  updateScheduleForm("end_time", event.target.value)
                }
              />
            </div>

            <div className="col-lg-2 col-md-6">
              <label className="form-label">Slot duration</label>
              <select
                className="form-select"
                value={scheduleForm.slot_duration}
                disabled={scheduleForm.status === 0}
                onChange={(event) =>
                  updateScheduleForm(
                    "slot_duration",
                    Number(event.target.value),
                  )
                }
              >
                {[10, 15, 20, 30, 45, 60].map((minutes) => (
                  <option value={minutes} key={minutes}>
                    {minutes} minutes
                  </option>
                ))}
              </select>
            </div>

            <div className="col-lg-1 col-md-6">
              <button
                type="button"
                className="btn btn-primary w-100"
                disabled={savingSchedule}
                onClick={() => void saveSchedule()}
              >
                {savingSchedule ? "Saving..." : "Save"}
              </button>
            </div>
          </div>

          <div className="form-check form-switch mt-4">
            <input
              className="form-check-input"
              type="checkbox"
              id="schedule-active"
              checked={scheduleForm.status === 1}
              onChange={(event) =>
                updateScheduleForm(
                  "status",
                  event.target.checked ? 1 : 0,
                )
              }
            />
            <label className="form-check-label" htmlFor="schedule-active">
              Available for appointments on this date
            </label>
          </div>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h4 className="mb-1">Upcoming Availability</h4>
              <p className="text-muted mb-0">
                These saved working periods are used to calculate patient
                appointment slots.
              </p>
            </div>
            <span className="badge bg-primary">
              {sortedWorkingDays.length} schedules
            </span>
          </div>

          {sortedWorkingDays.length === 0 ? (
            <p className="text-muted mb-0">
              No upcoming availability has been added.
            </p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Day</th>
                    <th>Consultation</th>
                    <th>Working hours</th>
                    <th>Slot duration</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedWorkingDays.map((schedule) => (
                    <tr
                      key={
                        schedule.id ??
                        `${schedule.date}-${schedule.consultation_type}-${schedule.start_time}`
                      }
                    >
                      <td>{formatDate(schedule.date)}</td>
                      <td className="text-capitalize">
                        {schedule.day || getWeekdayName(schedule.date)}
                      </td>
                      <td className="text-capitalize">
                        {schedule.consultation_type === "both"
                          ? "Online & clinic"
                          : schedule.consultation_type}
                      </td>
                      <td>
                        {formatDisplayTime(schedule.start_time)} -{" "}
                        {formatDisplayTime(schedule.end_time)}
                      </td>
                      <td>{schedule.slot_duration} minutes</td>
                      <td className="text-end">
                        <div className="d-inline-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => editSchedule(schedule)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => void markUnavailable(schedule)}
                          >
                            Mark unavailable
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h4>Leaves & Exceptions</h4>
          <p className="text-muted">
            Leave blocks appointments without deleting the saved availability.
          </p>

          <div className="row g-3 align-items-end mb-4">
            <div className="col-lg-3 col-md-6">
              <label className="form-label">Leave date</label>
              <input
                type="date"
                min={getTodayInIst()}
                className="form-control"
                value={leaveDate}
                onChange={(event) => setLeaveDate(event.target.value)}
              />
            </div>

            <div className="col-lg-3 col-md-6">
              <label className="form-label">Consultation</label>
              <select
                className="form-select"
                value={leaveConsultationType}
                onChange={(event) =>
                  setLeaveConsultationType(
                    event.target.value as ScheduleConsultationType,
                  )
                }
              >
                <option value="both">Online & clinic</option>
                <option value="online">Online only</option>
                <option value="physical">Clinic only</option>
              </select>
            </div>

            <div className="col-lg-4 col-md-8">
              <label className="form-label">Reason</label>
              <input
                className="form-control"
                value={leaveReason}
                onChange={(event) => setLeaveReason(event.target.value)}
                placeholder="Optional reason"
                maxLength={500}
              />
            </div>

            <div className="col-lg-2 col-md-4">
              <button
                type="button"
                className="btn btn-warning w-100"
                disabled={!leaveDate || addingLeave}
                onClick={() => void addLeave()}
              >
                {addingLeave ? "Adding..." : "Add Leave"}
              </button>
            </div>
          </div>

          {exceptions.length === 0 ? (
            <p className="text-muted mb-0">No upcoming exceptions.</p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Consultation</th>
                    <th>Time</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {exceptions.map((item) => (
                    <tr
                      key={
                        item.id ??
                        `${item.exception_date}-${item.consultation_type}-${item.exception_type}`
                      }
                    >
                      <td>{formatDate(item.exception_date)}</td>
                      <td className="text-capitalize">
                        {String(item.exception_type).replaceAll("_", " ")}
                      </td>
                      <td className="text-capitalize">
                        {item.consultation_type === "both"
                          ? "Online & clinic"
                          : item.consultation_type}
                      </td>
                      <td>
                        {item.start_time && item.end_time
                          ? `${formatDisplayTime(
                              item.start_time,
                            )} - ${formatDisplayTime(item.end_time)}`
                          : "Full day"}
                      </td>
                      <td>{item.reason || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {sortedLeaveDays.length > 0 && (
        <div className="card shadow-sm">
          <div className="card-body">
            <h4>Unavailable Dates</h4>
            <p className="text-muted">
              These dates were saved with availability disabled.
            </p>

            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Day</th>
                    <th>Consultation</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedLeaveDays.map((schedule) => (
                    <tr
                      key={
                        schedule.id ??
                        `${schedule.date}-${schedule.consultation_type}`
                      }
                    >
                      <td>{formatDate(schedule.date)}</td>
                      <td className="text-capitalize">
                        {schedule.day || getWeekdayName(schedule.date)}
                      </td>
                      <td className="text-capitalize">
                        {schedule.consultation_type === "both"
                          ? "Online & clinic"
                          : schedule.consultation_type}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </div>
          
        </div>
      )}
    </div>
  );
}