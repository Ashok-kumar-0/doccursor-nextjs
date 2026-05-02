"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

// generate next 7 days
const getNext7Days = (startDate: Date) => {
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);

    days.push({
      fullDate: d,
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      date: d.getDate(),
      month: d.toLocaleDateString("en-US", { month: "short" }),
      year: d.getFullYear(),
    });
  }
  return days;
};

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM"];

export default function ScheduleWidget() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [days, setDays] = useState<any[]>([]);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedDateISO, setSelectedDateISO] = useState<string>("");

  // ✅ run only on client (prevents hydration mismatch)
  useEffect(() => {
    const now = new Date();
    const generatedDays = getNext7Days(now);

    setStartDate(now);
    setDays(generatedDays);
    setSelectedDateISO(generatedDays[0].fullDate.toISOString());
  }, []);

  // 🔁 change week
  const changeWeek = (type: "prev" | "next") => {
    if (!startDate) return;

    const newDate = new Date(startDate);
    newDate.setDate(startDate.getDate() + (type === "next" ? 7 : -7));

    const newDays = getNext7Days(newDate);

    setStartDate(newDate);
    setDays(newDays);
    setSelectedDayIndex(0);
    setSelectedSlot(null);
    setSelectedDateISO(newDays[0].fullDate.toISOString());
  };

  // ⛔ prevent render until client data ready
  if (!startDate || days.length === 0) return null;

  return (
    <>
      <div className="card booking-schedule schedule-widget">
        
        <div className="schedule-header">
          <div className="row">
            <div className="col-md-12">
              
              <div className="day-slot">
                <ul>
                  <li className="left-arrow">
                    <Link href="#" onClick={(e) => { e.preventDefault(); changeWeek("prev"); }}>
                      <i className="fa fa-chevron-left"></i>
                    </Link>
                  </li>

                  {days.map((d, index) => (
                    <li
                      key={index}
                      className={index === selectedDayIndex ? "active" : ""}
                      onClick={() => {
                        setSelectedDayIndex(index);
                        setSelectedSlot(null);
                        setSelectedDateISO(d.fullDate.toISOString());
                      }}
                      style={{ cursor: "pointer" }}
                    >
                      <span>{d.day}</span>
                      <span className="slot-date">
                        {d.date} {d.month}{" "}
                        <small className="slot-year">{d.year}</small>
                      </span>
                    </li>
                  ))}

                  <li className="right-arrow">
                    <Link href="#" onClick={(e) => { e.preventDefault(); changeWeek("next"); }}>
                      <i className="fa fa-chevron-right"></i>
                    </Link>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>

        <div className="schedule-cont">
          <div className="row">
            <div className="col-md-12">
              
              <div className="time-slot">
                <ul className="clearfix">
                  {days.map((_, dayIndex) => (
                    <li key={dayIndex}>
                      {timeSlots.map((time, i) => {
                        const isSelected =
                          selectedDayIndex === dayIndex &&
                          selectedSlot === time;

                        return (
                          <Link
                            key={i}
                            href="#"
                            className={`timing ${isSelected ? "selected" : ""}`}
                            onClick={(e) => {
                              e.preventDefault();
                              setSelectedDayIndex(dayIndex);
                              setSelectedSlot(time);
                              setSelectedDateISO(
                                days[dayIndex].fullDate.toISOString()
                              );
                            }}
                          >
                            <span>{time.split(" ")[0]}</span>{" "}
                            <span>{time.split(" ")[1]}</span>
                          </Link>
                        );
                      })}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div className="submit-section proceed-btn text-right">
        <Link
          href={{
            pathname: "/checkout",
            query: {
              date: selectedDateISO,
              time: selectedSlot || "",
            },
          }}
          className="btn btn-primary submit-btn"
          onClick={(e) => {
            if (!selectedSlot) {
              e.preventDefault();
              alert("Please select a time slot");
            }
          }}
        >
          Proceed to Pay
        </Link>
      </div>
    </>
  );
}