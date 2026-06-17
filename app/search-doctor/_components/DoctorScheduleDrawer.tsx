"use client";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import api from "@/lib/api";
import Swal from "sweetalert2";
import Link from "next/link";

interface DoctorScheduleDrawerProps {
  show: boolean;
  doctor: any;
  consultation_type: "online" | "physical";
  onClose: () => void;
}
export default function DoctorScheduleDrawer({
  show,
  doctor,
  consultation_type,
  onClose,
}: DoctorScheduleDrawerProps) {
  const [selectedDate, setSelectedDate] = useState("");
  const [slots, setSlots] = useState<string[]>([]);
  const [consultType, setConsultType] = useState<"online" | "physical">(
    consultation_type,
  );
  const [selectedSlot, setSelectedSlot] = useState("");
  const dateScrollRef = useRef<HTMLDivElement>(null);
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

  const [dates, setDates] = useState<SlotCount[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  useEffect(() => {
    setConsultType(consultation_type);
  }, [consultation_type]);

  useEffect(() => {
    if (!doctor || !show) return;

    loadInitialData();
  }, [doctor, show]);

  // console.log("doctor", doctor);

  const scrollDatesLeft = () => {
    dateScrollRef.current?.scrollBy({
      left: -420,
      behavior: "smooth",
    });
  };

  const scrollDatesRight = () => {
    dateScrollRef.current?.scrollBy({
      left: 420,
      behavior: "smooth",
    });
  };

  const BookingData = () => {
    sessionStorage.removeItem("appointment_booking");
    const bookingData = {
      doctor_id: doctor.doctor_id,
      consultation_type: consultType,
      appointment_date: selectedDate,
      appointment_time: selectedSlot,
    };

    sessionStorage.setItem("appointment_booking", JSON.stringify(bookingData));
    window.location.href =
      consultType == "online" ? "/pay-online-consult" : "/pay-clinic-visit";
  };

  interface SlotCount {
    date: string;
    slotCount: number;
  }

  const loadInitialData = async () => {
    const today = new Date().toISOString().split("T")[0];

    setLoadingSlots(true);
    setSlots([]);

    try {
      const res = await api.get(
        `/api/doctor-available-schedule/${doctor.doctor_id}`,
        {
          params: {
            availableDate: today,
            consultation_type: consultType,
          },
        },
      );

      const data = res.data.data.getDoctorAvailableSlots;

      setDates(data.slotCounts);
      setSlots(data.availableSlots);
      setSelectedDate(today);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to load available slots.",
      });
    } finally {
      setLoadingSlots(false);
    }
  };

  function SlotSection({
    title,
    slots,
    selectedSlot,
    setSelectedSlot,
  }: {
    title: string;
    slots: string[];
    selectedSlot: string;
    setSelectedSlot: React.Dispatch<React.SetStateAction<string>>;
  }) {
    if (!slots.length) return null;
    return (
      <div className="slot-section">
        <h5>
          {title} ({slots.length} Slots)
        </h5>

        <div className="slot-grid">
          {slots.map((slot) => (
            <button
              key={slot}
              className={selectedSlot === slot ? "slot active" : "slot"}
              onClick={() => setSelectedSlot(slot)}
            >
              {new Date(slot).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const loadDateSlots = async (date: string, consultType: string) => {
    setSelectedDate(date);

    // Clear old slots and show loader
    setSlots([]);
    setLoadingSlots(true);

    try {
      const res = await api.get(
        `/api/doctor-available-schedule/${doctor.doctor_id}`,
        {
          params: {
            availableDate: date,
            consultation_type: consultType,
          },
        },
      );

      setSlots(res.data.data.getDoctorAvailableSlots.availableSlots);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to load slots.",
      });
    } finally {
      setLoadingSlots(false);
    }
  };

  useEffect(() => {
    if (!doctor || !selectedDate) return;

    loadDateSlots(selectedDate, consultType);
  }, [consultType]);

  if (!show) return null;

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose}></div>

      <div className="schedule-drawer">
        <div className="drawer-header">
          <Link href="#" onClick={onClose}>
            <i className="fas fa-arrow-left"></i>
          </Link>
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
              alt=""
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
              className={consultType === "online" ? "active" : ""}
              onClick={() => {
                setConsultType("online");
                loadDateSlots(selectedDate, consultType);
              }}
            >
              ONLINE CONSULT
            </button>

            <button
              className={consultType === "physical" ? "active" : ""}
              onClick={() => {
                setConsultType("physical");
                loadDateSlots(selectedDate, consultType);
              }}
            >
              DOCTOR VISIT
            </button>
          </div>

          {/* <div className="date-strip">
            {dates.map((item) => {
              const dateObj = new Date(item.date);

              return (
                <button
                  key={item.date}
                  className={`date ${selectedDate === item.date ? "active" : ""}`}
                  onClick={() => loadDateSlots(item.date)}
                >
                  <div className="weekday">
                    {dateObj.toLocaleDateString("en-US", {
                      weekday: "short",
                    })}
                  </div>

                  <div>{dateObj.getDate()}</div>

                  <small>
                    {dateObj.toLocaleDateString("en-US", {
                      month: "short",
                    })}
                  </small>

                </button>
              );
            })}
          </div> */}
          <div className="date-strip-wrapper">
            <button
              type="button"
              className="date-nav-btn left"
              onClick={scrollDatesLeft}
            >
              <i className="fas fa-chevron-left"></i>
            </button>

            <div className="date-strip" ref={dateScrollRef}>
              {dates.map((item) => {
                const dateObj = new Date(item.date);

                return (
                  <button
                    key={item.date}
                    className={`date ${
                      selectedDate === item.date ? "active" : ""
                    }`}
                    onClick={() => loadDateSlots(item.date, consultType)}
                  >
                    <div className="weekday">
                      {dateObj.toLocaleDateString("en-US", {
                        weekday: "short",
                      })}
                    </div>

                    <div className="schedule-date">{dateObj.getDate()}</div>

                    <small>
                      {dateObj.toLocaleDateString("en-US", {
                        month: "short",
                      })}
                    </small>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="date-nav-btn right"
              onClick={scrollDatesRight}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>

          <div className="slot-container">
            {loadingSlots ? (
              <div className="slot-loader">
                <i className="fas fa-spinner fa-spin"></i>
                <span>Loading slots...</span>
              </div>
            ) : slots.length === 0 ? (
              <div className="no-slots">
                <img src="/assets/img/no-slots.webp" alt="No Slots Available" />
                <h5>No Slots Available</h5>
                <p>Please select another date.</p>
              </div>
            ) : (
              <>
                <SlotSection
                  title="Morning"
                  slots={slots.filter((slot) => {
                    const hour = new Date(slot).getHours();
                    return hour < 12;
                  })}
                  selectedSlot={selectedSlot}
                  setSelectedSlot={setSelectedSlot}
                />

                <SlotSection
                  title="Afternoon"
                  slots={slots.filter((slot) => {
                    const hour = new Date(slot).getHours();
                    return hour >= 12 && hour < 16;
                  })}
                  selectedSlot={selectedSlot}
                  setSelectedSlot={setSelectedSlot}
                />

                <SlotSection
                  title="Evening"
                  slots={slots.filter((slot) => {
                    const hour = new Date(slot).getHours();
                    return hour >= 16;
                  })}
                  selectedSlot={selectedSlot}
                  setSelectedSlot={setSelectedSlot}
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
            onClick={BookingData}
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
