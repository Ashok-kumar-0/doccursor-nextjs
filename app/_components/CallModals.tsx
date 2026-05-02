"use client"
import Image from "next/image";
import Link from "next/link";

export default function CallModals() {
    return (
        <>
            {/* video call modal */}
            <div
                className="modal fade call-modal"
                id="video_call"
                tabIndex={-1}
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-body">
                            <div className="call-box incoming-box">
                                <div className="call-wrapper">
                                    <div className="call-inner">
                                        <div className="call-user">
                                            <img
                                                src="/assets/img/doctors/doctor-thumb-02.jpg"
                                                className="call-avatar"
                                                alt="User"
                                            />
                                            <h4>Darren Elder</h4>
                                            <span>Calling ...</span>
                                        </div>

                                        <div className="call-items">
                                            <button
                                                className="btn call-item call-end"
                                                data-bs-dismiss="modal"
                                            >
                                                <i className="material-icons">
                                                    call_end
                                                </i>
                                            </button>

                                            <a
                                                href="/video-call"
                                                className="btn call-item call-start"
                                            >
                                                <i className="material-icons">
                                                    videocam
                                                </i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* video call modal */}

            {/* voice call modal */}
            <div
                className="modal fade call-modal"
                id="voice_call"
                tabIndex={-1}
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-body">
                            <div className="call-box incoming-box">
                                <div className="call-wrapper">
                                    <div className="call-inner">
                                        <div className="call-user">
                                            <img
                                                src="/assets/img/doctors/doctor-thumb-02.jpg"
                                                className="call-avatar"
                                                alt="User"
                                            />
                                            <h4>Darren Elder</h4>
                                            <span>Connecting...</span>
                                        </div>

                                        <div className="call-items">
                                            <button
                                                className="btn call-item call-end"
                                                data-bs-dismiss="modal"
                                            >
                                                <i className="material-icons">
                                                    call_end
                                                </i>
                                            </button>

                                            <a
                                                href="/voice-call"
                                                className="btn call-item call-start"
                                            >
                                                <i className="material-icons">
                                                    call
                                                </i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* voice call modal */}
        </>
    );
}

