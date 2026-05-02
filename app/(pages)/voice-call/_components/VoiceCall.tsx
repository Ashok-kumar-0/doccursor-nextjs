"use client";

import React, { useEffect, useRef, useState } from "react";

export default function VoiceCall() {
    const [seconds, setSeconds] = useState(59);
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoEnabled, setIsVideoEnabled] = useState(true);
    const [callEnded, setCallEnded] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    // Call timer
    useEffect(() => {
        if (callEnded) return;

        intervalRef.current = setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [callEnded]);

    const formatTime = (totalSeconds: number) => {
        const mins = Math.floor(totalSeconds / 60)
            .toString()
            .padStart(2, "0");

        const secs = (totalSeconds % 60).toString().padStart(2, "0");

        return `${mins}:${secs}`;
    };

    const handleMute = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setIsMuted(!isMuted);
    };

    const handleVideo = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setIsVideoEnabled(!isVideoEnabled);
    };

    const handleEndCall = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setCallEnded(true);

        if (intervalRef.current) clearInterval(intervalRef.current);

        alert("Call Ended");
    };

    return (
        <>
            <div className="call-wrapper">
                <div className="call-main-row">
                    <div className="call-main-wrapper">
                        <div className="call-view">
                            <div className="call-window">
                                {/* Call Header */}
                                <div className="fixed-header">
                                    <div className="navbar">
                                        <div className="user-details mr-auto">
                                            <div className="float-left user-img">
                                                <a
                                                    className="avatar avatar-sm mr-2"
                                                    href="patient-profile.html"
                                                    title="Charlene Reed"
                                                >
                                                    <img
                                                        src="/assets/img/patients/patient1.jpg"
                                                        alt="User Image"
                                                        className="rounded-circle"
                                                    />
                                                    <span className="status online"></span>
                                                </a>
                                            </div>

                                            <div className="user-info float-left">
                                                <a href="patient-profile.html">
                                                    <span>Charlene Reed</span>
                                                </a>
                                                <span className="last-seen">
                                                    {callEnded
                                                        ? "Call Ended"
                                                        : "Online"}
                                                </span>
                                            </div>
                                        </div>

                                        <ul className="nav float-right custom-menu">
                                            <li className="nav-item dropdown dropdown-action">
                                                <a
                                                    href="#"
                                                    className="nav-link dropdown-toggle"
                                                    data-toggle="dropdown"
                                                    aria-expanded="false"
                                                >
                                                    <i className="fa fa-cog"></i>
                                                </a>

                                                <div className="dropdown-menu dropdown-menu-right">
                                                    <a
                                                        href="#"
                                                        className="dropdown-item"
                                                    >
                                                        Settings
                                                    </a>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                {/* /Call Header */}

                                {/* Call Contents */}
                                <div className="call-contents">
                                    <div className="call-content-wrap">
                                        <div className="voice-call-avatar">
                                            <img
                                                src="/assets/img/doctors/doctor-thumb-02.jpg"
                                                alt="User Image"
                                                className="call-avatar"
                                            />

                                            <span className="username">
                                                Dr. Darren Elder
                                            </span>

                                            <span className="call-timing-count">
                                                {formatTime(seconds)}
                                            </span>
                                        </div>

                                        <div className="call-users">
                                            <ul>
                                                <li>
                                                    <a href="#">
                                                        <img
                                                            src="/assets/img/patients/patient1.jpg"
                                                            className="img-fluid"
                                                            alt="User Image"
                                                        />

                                                        {isMuted && (
                                                            <span className="call-mute">
                                                                <i className="fa fa-microphone-slash"></i>
                                                            </span>
                                                        )}
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                {/* /Call Contents */}

                                {/* Call Footer */}
                                <div className="call-footer">
                                    <div className="call-icons">
                                        <ul className="call-items">
                                            <li className="call-item">
                                                <a
                                                    href="#"
                                                    title="Enable Video"
                                                    data-placement="top"
                                                    data-toggle="tooltip"
                                                    onClick={handleVideo}
                                                >
                                                    <i
                                                        className={`fas ${
                                                            isVideoEnabled
                                                                ? "fa-video camera"
                                                                : "fa-video-slash camera"
                                                        }`}
                                                    ></i>
                                                </a>
                                            </li>

                                            <li className="call-item">
                                                <a
                                                    href="#"
                                                    title="Mute"
                                                    data-placement="top"
                                                    data-toggle="tooltip"
                                                    onClick={handleMute}
                                                >
                                                    <i
                                                        className={`fa ${
                                                            isMuted
                                                                ? "fa-microphone-slash microphone"
                                                                : "fa-microphone microphone"
                                                        }`}
                                                    ></i>
                                                </a>
                                            </li>

                                            <li className="call-item">
                                                <a
                                                    href="#"
                                                    title="Add User"
                                                    data-placement="top"
                                                    data-toggle="tooltip"
                                                >
                                                    <i className="fa fa-user-plus"></i>
                                                </a>
                                            </li>
                                        </ul>

                                        <div className="end-call">
                                            <a href="#" onClick={handleEndCall}>
                                                <i className="material-icons">
                                                    call_end
                                                </i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                {/* /Call Footer */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
