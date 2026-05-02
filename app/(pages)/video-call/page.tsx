"use client";

import React, { useEffect, useRef, useState } from "react";

export default function VideoCall() {
  const [seconds, setSeconds] = useState(59);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [callEnded, setCallEnded] = useState(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const callWindowRef = useRef<HTMLDivElement | null>(null);

  // Call Timer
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

  const toggleMute = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMuted(!isMuted);
  };

  const toggleCamera = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsCameraOn(!isCameraOn);
  };

  const endCall = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setCallEnded(true);

    if (intervalRef.current) clearInterval(intervalRef.current);

    alert("Video Call Ended");
  };

  const toggleFullscreen = async (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();

    if (!callWindowRef.current) return;

    if (!document.fullscreenElement) {
      await callWindowRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <>
      <div className="call-wrapper">
        <div className="call-main-row">
          <div className="call-main-wrapper">
            <div className="call-view">
              <div className="call-window" ref={callWindowRef}>

                {/* Header */}
                <div className="fixed-header">
                  <div className="navbar">
                    <div className="user-details mr-auto">
                      <div className="float-left user-img">
                        <a
                          className="avatar avatar-sm mr-2"
                          href="doctor-profile.html"
                          title="Dr. Darren Elder"
                        >
                          <img
                            src="/assets/img/doctors/doctor-thumb-02.jpg"
                            alt="Doctor"
                            className="rounded-circle"
                          />
                          <span className="status online"></span>
                        </a>
                      </div>

                      <div className="user-info float-left">
                        <a href="doctor-profile.html">
                          <span>Dr. Darren Elder</span>
                        </a>

                        <span className="last-seen">
                          {callEnded ? "Call Ended" : "Online"}
                        </span>
                      </div>
                    </div>

                    <ul className="nav float-right custom-menu">
                      <li className="nav-item dropdown dropdown-action">
                        <a href="#" className="nav-link">
                          <i className="fa fa-cog"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                {/* /Header */}

                {/* Content */}
                <div className="call-contents">
                  <div className="call-content-wrap">

                    {/* Main Video */}
                    <div className="voice-call-avatar">
                      <img
                        src={
                          isCameraOn
                            ? "/assets/img/doctors/doctor-thumb-02.jpg"
                            : "/assets/img/video-placeholder.jpg"
                        }
                        alt="Doctor"
                        className="call-avatar"
                      />

                      <span className="username">
                        Dr. Darren Elder
                      </span>

                      <span className="call-timing-count">
                        {formatTime(seconds)}
                      </span>
                    </div>

                    {/* Self Preview */}
                    <div className="call-users">
                      <ul>
                        <li>
                          <a href="#">
                            <img
                              src="/assets/img/patients/patient1.jpg"
                              className="img-fluid"
                              alt="Patient"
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
                {/* /Content */}

                {/* Footer */}
                <div className="call-footer">
                  <div className="call-icons">
                    <ul className="call-items">

                      <li className="call-item">
                        <a
                          href="#"
                          title="Camera"
                          onClick={toggleCamera}
                        >
                          <i
                            className={`fas ${
                              isCameraOn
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
                          onClick={toggleMute}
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
                          title="Fullscreen"
                          onClick={toggleFullscreen}
                        >
                          <i
                            className={`fa ${
                              isFullscreen
                                ? "fa-compress"
                                : "fa-expand"
                            }`}
                          ></i>
                        </a>
                      </li>

                    </ul>

                    <div className="end-call">
                      <a href="#" onClick={endCall}>
                        <i className="material-icons">
                          call_end
                        </i>
                      </a>
                    </div>
                  </div>
                </div>
                {/* /Footer */}

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}