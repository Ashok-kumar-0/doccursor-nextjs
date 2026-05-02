"use client";

import React, { useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

type CalendarEvent = {
    title: string;
    date: string;
    className: string;
};

type Props = {
    showModal: boolean;
    setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Calendar({ showModal, setShowModal }: Props) {
    const calendarRef = useRef<any>(null);

    const [events, setEvents] = useState<CalendarEvent[]>([
        {
            title: "My Event One",
            date: "2026-05-03",
            className: "bg-info",
        },
    ]);

    const [eventTitle, setEventTitle] = useState("");

    const [eventDate, setEventDate] = useState("");

    const [eventColor, setEventColor] = useState("bg-primary");

    const colorOptions = [
        { label: "Blue", value: "bg-primary" },
        { label: "Sky", value: "bg-info" },
        { label: "Green", value: "bg-success" },
        { label: "Red", value: "bg-danger" },
        { label: "Yellow", value: "bg-warning" },
        { label: "Dark", value: "bg-dark" },
    ];

    const handleDateClick = (arg: any) => {
        setEventDate(arg.dateStr);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEventTitle("");
        setEventDate("");
        setEventColor("bg-primary");
    };

    const addEvent = () => {
        if (!eventTitle || !eventDate) return;

        setEvents((prev) => [
            ...prev,
            {
                title: eventTitle,
                date: eventDate,
                className: eventColor,
            },
        ]);

        closeModal();
    };

    return (
        <>
            <div className="col-md-7 col-lg-8 col-xl-9">
                <div className="card">
                    <div className="card-body">
                        <FullCalendar
                            ref={calendarRef}
                            plugins={[
                                dayGridPlugin,
                                timeGridPlugin,
                                interactionPlugin,
                            ]}
                            initialView="dayGridMonth"
                            editable={true}
                            selectable={true}
                            droppable={true}
                            events={events}
                            dateClick={handleDateClick}
                            headerToolbar={{
                                left: "prev,next today",
                                center: "title",
                                right: "dayGridMonth,timeGridWeek,timeGridDay",
                            }}
                            height="auto"
                        />
                    </div>
                </div>
            </div>

            {showModal && (
                <>
                    <div
                        className="modal-backdrop fade show"
                        onClick={closeModal}
                    ></div>

                    <div className="modal fade show d-block">
                        <div className="modal-dialog modal-dialog-centered">
                            <div
                                className="modal-content"
                                style={{
                                    borderRadius: "14px",
                                    border: "none",
                                    overflow: "hidden",
                                }}
                            >
                                <div
                                    className="modal-header justify-content-between"
                                    style={{
                                        padding: "22px 24px",
                                        borderBottom: "1px solid #edf0f5",
                                    }}
                                >
                                    <h4
                                        className="modal-title"
                                        style={{
                                            fontWeight: 700,
                                            fontSize: "34px",
                                            margin: 0,
                                        }}
                                    >
                                        Add Event
                                    </h4>

                                    <button
                                        type="button"
                                        onClick={closeModal}
                                        style={{
                                            border: "none",
                                            background: "#9e9e9e",
                                            color: "#fff",
                                            width: "30px",
                                            height: "30px",
                                            borderRadius: "50%",
                                            fontSize: "20px",
                                            padding: 0,
                                        }}
                                    >
                                        ×
                                    </button>
                                </div>

                                <div
                                    className="modal-body"
                                    style={{
                                        padding: "28px 24px",
                                    }}
                                >
                                    <div className="form-group mb-4">
                                        <label
                                            style={{
                                                fontSize: "18px",
                                                fontWeight: 500,
                                                marginBottom: "10px",
                                            }}
                                        >
                                            Event Name{" "}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            value={eventTitle}
                                            onChange={(e) =>
                                                setEventTitle(e.target.value)
                                            }
                                        />
                                    </div>

                                    <div className="form-group mb-4">
                                        <label
                                            style={{
                                                fontSize: "18px",
                                                fontWeight: 500,
                                                marginBottom: "10px",
                                            }}
                                        >
                                            Event Date{" "}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>

                                        <input
                                            type="date"
                                            className="form-control"
                                            value={eventDate}
                                            onChange={(e) =>
                                                setEventDate(e.target.value)
                                            }
                                        />
                                    </div>

                                    <div className="form-group mb-4">
                                        <label
                                            style={{
                                                fontSize: "18px",
                                                fontWeight: 500,
                                                marginBottom: "10px",
                                            }}
                                        >
                                            Background Color
                                        </label>

                                        <div className="d-flex flex-wrap gap-2">
                                            {colorOptions.map((item, index) => (
                                                <button
                                                    key={index}
                                                    type="button"
                                                    onClick={() =>
                                                        setEventColor(
                                                            item.value,
                                                        )
                                                    }
                                                    className={`btn ${item.value}`}
                                                    style={{
                                                        minWidth: "90px",
                                                        color: "#fff",
                                                        border:
                                                            eventColor ===
                                                            item.value
                                                                ? "3px solid #000"
                                                                : "none",
                                                    }}
                                                >
                                                    {item.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={addEvent}
                                        style={{
                                            minWidth: "140px",
                                            height: "54px",
                                            fontSize: "24px",
                                            fontWeight: 700,
                                        }}
                                    >
                                        Submit
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
