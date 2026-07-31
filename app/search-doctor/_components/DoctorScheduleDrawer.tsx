"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Swal from "sweetalert2";
import api from "@/lib/api";

type ConsultationType = "online" | "physical";

interface DoctorScheduleDrawerProps {
  show: boolean;
  doctor: any;
  consultation_type: ConsultationType;
  onClose: () => void;
}

interface SlotCount {
  date: string;
  slotCount: number;
}

interface AvailableSlot {
  slot_id: number | null;
  slot_key?: string;
  doctor_id?: number;
  date: string;
  start_time: string;
  end_time: string;
  display_range: string;
  starts_at: string;
  ends_at: string;
  consultation_type: ConsultationType;
  timezone: string;
}

interface ScheduleApiData {
  availableSlots?: string[];
  slotCounts?: SlotCount[];
  slots?: Array<Partial<AvailableSlot>>;
}

const IST_TIMEZONE = "Asia/Kolkata";

function getTodayInIst(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: IST_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function formatIstTime(value: string): string {
  if (!value) return "";

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;

  return parsed.toLocaleTimeString("en-US", {
    timeZone: IST_TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function formatIstDate(value: string) {
  const parsed = new Date(`${value}T00:00:00+05:30`);

  return {
    weekday: parsed.toLocaleDateString("en-US", {
      timeZone: IST_TIMEZONE,
      weekday: "short",
    }),
    day: parsed.toLocaleDateString("en-US", {
      timeZone: IST_TIMEZONE,
      day: "numeric",
    }),
    month: parsed.toLocaleDateString("en-US", {
      timeZone: IST_TIMEZONE,
      month: "short",
    }),
  };
}

function normalizeSlot(
  slot: Partial<AvailableSlot>,
  fallbackType: ConsultationType,
): AvailableSlot | null {
  if (!slot.starts_at) return null;

  const start = new Date(slot.starts_at);
  const end = slot.ends_at ? new Date(slot.ends_at) : null;

  if (Number.isNaN(start.getTime())) return null;

  const date =
    slot.date ||
    new Intl.DateTimeFormat("en-CA", {
      timeZone: IST_TIMEZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(start);

  const startTime = slot.start_time || formatIstTime(slot.starts_at);
  const endTime =
    slot.end_time ||
    (end && !Number.isNaN(end.getTime())
      ? formatIstTime(slot.ends_at ?? "")
      : "");

  return {
    slot_id: typeof slot.slot_id === "number" ? slot.slot_id : null,
    slot_key: slot.slot_key,
    doctor_id: slot.doctor_id,
    date,
    start_time: startTime,
    end_time: endTime,
    display_range:
      slot.display_range || (endTime ? `${startTime} - ${endTime}` : startTime),
    starts_at: slot.starts_at,
    ends_at: slot.ends_at || "",
    consultation_type:
      slot.consultation_type === "online" ||
      slot.consultation_type === "physical"
        ? slot.consultation_type
        : fallbackType,
    timezone: slot.timezone || IST_TIMEZONE,
  };
}

function normalizeLegacySlots(
  values: string[],
  fallbackType: ConsultationType,
): AvailableSlot[] {
  return values.reduce<AvailableSlot[]>((normalizedSlots, startsAt) => {
    const start = new Date(startsAt);

    if (Number.isNaN(start.getTime())) {
      return normalizedSlots;
    }

    const date = new Intl.DateTimeFormat("en-CA", {
      timeZone: IST_TIMEZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(start);

    normalizedSlots.push({
      slot_id: null,
      slot_key: undefined,
      doctor_id: undefined,
      date,
      start_time: formatIstTime(startsAt),
      end_time: "",
      display_range: formatIstTime(startsAt),
      starts_at: startsAt,
      ends_at: "",
      consultation_type: fallbackType,
      timezone: IST_TIMEZONE,
    });

    return normalizedSlots;
  }, []);
}

function getIstHour(startsAt: string): number {
  return Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: IST_TIMEZONE,
      hour: "2-digit",
      hour12: false,
    }).format(new Date(startsAt)),
  );
}

export default function DoctorScheduleDrawer({
  show,
  doctor,
  consultation_type,
  onClose,
}: DoctorScheduleDrawerProps) {
  const [selectedDate, setSelectedDate] = useState("");
  const [slots, setSlots] = useState<AvailableSlot[]>([]);
  const [consultType, setConsultType] =
    useState<ConsultationType>(consultation_type);
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);
  const [dates, setDates] = useState<SlotCount[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const dateScrollRef = useRef<HTMLDivElement>(null);
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

  const fetchSlots = useCallback(
    async (date: string, type: ConsultationType) => {
      if (!doctor?.doctor_id) return;

      setLoadingSlots(true);
      setSlots([]);
      setSelectedSlot(null);

      try {
        const response = await api.get(
          `/api/doctor-available-schedule/${doctor.doctor_id}`,
          {
            params: {
              availableDate: date,
              consultation_type: type,
            },
          },
        );

        const data: ScheduleApiData =
          response.data?.data?.getDoctorAvailableSlots ?? {};

        const detailedSlots = Array.isArray(data.slots)
          ? data.slots
              .map((slot) => normalizeSlot(slot, type))
              .filter((slot): slot is AvailableSlot => slot !== null)
          : [];

        setSlots(
          detailedSlots.length > 0
            ? detailedSlots
            : normalizeLegacySlots(data.availableSlots ?? [], type),
        );

        if (Array.isArray(data.slotCounts)) {
          setDates(data.slotCounts);
        }
      } catch (error) {
        console.error("Failed to load doctor slots:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to load available slots.",
        });
      } finally {
        setLoadingSlots(false);
      }
    },
    [doctor?.doctor_id],
  );

  useEffect(() => {
    if (!show || !doctor?.doctor_id) return;

    const today = getTodayInIst();
    setConsultType(consultation_type);
    setSelectedDate(today);
    setSelectedSlot(null);
    // void fetchSlots(today, consultation_type);
  }, [consultation_type, doctor?.doctor_id, show]);

  useEffect(() => {
    if (!show || !doctor?.doctor_id || !selectedDate) return;
    void fetchSlots(selectedDate, consultType);
  }, [consultType, doctor?.doctor_id, fetchSlots, selectedDate, show]);

  const groupedSlots = useMemo(
    () => ({
      morning: slots.filter((slot) => getIstHour(slot.starts_at) < 12),
      afternoon: slots.filter((slot) => {
        const hour = getIstHour(slot.starts_at);
        return hour >= 12 && hour < 16;
      }),
      evening: slots.filter((slot) => getIstHour(slot.starts_at) >= 16),
    }),
    [slots],
  );

  const handleConsultationTypeChange = (type: ConsultationType) => {
    if (type === consultType) return;
    setSelectedSlot(null);
    setConsultType(type);
  };

  const handleContinue = () => {
    if (!selectedSlot || !doctor?.doctor_id) return;

    const bookingData = {
      doctor_id: doctor.doctor_id,
      consultation_type: consultType,
      appointment_date: selectedSlot.date,
      appointment_time: selectedSlot.start_time,
      appointment_end_time: selectedSlot.end_time,
      slot_id: selectedSlot.slot_id,
      slot_key: selectedSlot.slot_key,
      starts_at: selectedSlot.starts_at,
      ends_at: selectedSlot.ends_at,
      timezone: selectedSlot.timezone,
    };

    sessionStorage.setItem("appointment_booking", JSON.stringify(bookingData));
    window.location.href =
      consultType === "online" ? "/pay-online-consult" : "/pay-clinic-visit";
  };

  function formatTime12Hour(time?: string | null): string {
    if (!time) {
      return "";
    }

    const [hoursValue, minutesValue] = time.split(":");

    const hours = Number(hoursValue);
    const minutes = Number(minutesValue);

    if (Number.isNaN(hours) || Number.isNaN(minutes)) {
      return time;
    }

    const period = hours >= 12 ? "PM" : "AM";

    const displayHours = hours % 12 || 12;

    return `${displayHours}:${String(minutes).padStart(2, "0")} ${period}`;
  }

  function SlotSection({
    title,
    sectionSlots,
  }: {
    title: string;
    sectionSlots: AvailableSlot[];
  }) {
    if (!sectionSlots.length) {
      return null;
    }

    return (
      <div className="slot-section">
        <h5>
          {title} ({sectionSlots.length} Slots)
        </h5>

        <div className="slot-grid">
          {sectionSlots.map((slot) => {
            const slotIdentity =
              slot.slot_key ??
              String(slot.slot_id ?? `${slot.date}-${slot.start_time}-${slot.end_time}`);
            const selectedIdentity = selectedSlot
              ? selectedSlot.slot_key ??
                String(
                  selectedSlot.slot_id ??
                    `${selectedSlot.date}-${selectedSlot.start_time}-${selectedSlot.end_time}`,
                )
              : null;
            const isSelected = selectedIdentity === slotIdentity;

            return (
              <button
                type="button"
                key={slotIdentity}
                className={isSelected ? "slot active" : "slot"}
                onClick={() => setSelectedSlot(slot)}
                title={`${formatTime12Hour(
                  slot.start_time,
                )} - ${formatTime12Hour(slot.end_time)}`}
                aria-pressed={isSelected}
              >
                {formatTime12Hour(slot.start_time)}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (!show) return null;

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />

      <div
        className="schedule-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Schedule appointment"
      >
        <div className="drawer-header">
          <button
            type="button"
            className="drawer-back-button"
            onClick={onClose}
            aria-label="Close schedule drawer"
          >
            <i className="fas fa-arrow-left" />
          </button>
          <h3>Schedule Appointment</h3>
        </div>

        <div className="drawer-body modal-content">
          <div className="doctor-info">
            <img
              src={
                doctor.profile_image
                  ? `${BASE_URL}${doctor.profile_image}`
                  : "/assets/img/doctors/doctor-thumb-01.jpg"
              }
              width={80}
              height={80}
              alt={doctor.name ?? "Doctor"}
            />

            <div>
              <h4>{doctor.name}</h4>
              <p>
                {doctor.experience} • {doctor.specialization}
              </p>
              <Link href={`/view-doctor-profile?doctor_id=${doctor.doctor_id}`}>
                View Profile
              </Link>
            </div>
          </div>

          <div className="consult-type-switch">
            <button
              type="button"
              className={consultType === "online" ? "active" : ""}
              onClick={() => handleConsultationTypeChange("online")}
            >
              ONLINE CONSULT
            </button>

            <button
              type="button"
              className={consultType === "physical" ? "active" : ""}
              onClick={() => handleConsultationTypeChange("physical")}
            >
              DOCTOR VISIT
            </button>
          </div>

          <div className="date-strip-wrapper">
            <button
              type="button"
              className="date-nav-btn left"
              onClick={() =>
                dateScrollRef.current?.scrollBy({
                  left: -420,
                  behavior: "smooth",
                })
              }
              aria-label="Previous dates"
            >
              <i className="fas fa-chevron-left" />
            </button>

            <div className="date-strip" ref={dateScrollRef}>
              {dates.map((item) => {
                const date = formatIstDate(item.date);

                return (
                  <button
                    type="button"
                    key={item.date}
                    className={`date ${
                      selectedDate === item.date ? "active" : ""
                    }`}
                    onClick={() => setSelectedDate(item.date)}
                  >
                    <div className="weekday">{date.weekday}</div>
                    <div className="schedule-date">{date.day}</div>
                    <small>{date.month}</small>
                    {/* <span className="slot-count">{item.slotCount} slots</span> */}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="date-nav-btn right"
              onClick={() =>
                dateScrollRef.current?.scrollBy({
                  left: 420,
                  behavior: "smooth",
                })
              }
              aria-label="Next dates"
            >
              <i className="fas fa-chevron-right" />
            </button>
          </div>

          <div className="slot-container">
            {loadingSlots ? (
              <div className="slot-loader">
                <i className="fas fa-spinner fa-spin" />
                <span>Loading slots...</span>
              </div>
            ) : slots.length === 0 ? (
              <div className="no-slots">
                <img src="/assets/img/no-slots.webp" alt="No slots available" />
                <h5>No Slots Available</h5>
                <p>Please select another date.</p>
              </div>
            ) : (
              <>
                <SlotSection
                  title="Morning"
                  sectionSlots={groupedSlots.morning}
                />
                <SlotSection
                  title="Afternoon"
                  sectionSlots={groupedSlots.afternoon}
                />
                <SlotSection
                  title="Evening"
                  sectionSlots={groupedSlots.evening}
                />
              </>
            )}
          </div>
        </div>

        <div className="footer">
          <div>
            ₹
            {consultType === "online"
              ? doctor.online_consultation_fee
              : doctor.physical_consultation_fee}
          </div>

          <button
            type="button"
            onClick={handleContinue}
            disabled={!selectedSlot}
            className="continue-btn"
          >
            Continue
          </button>
        </div>
      </div>
    </>
  );
}
