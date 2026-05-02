"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function DoctorRegister() {
  const [showVerify, setShowVerify] = useState(false);

  return (
    <div className="content bg-white">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 offset-md-2">
            <div className="account-content">
              <div className="row align-items-center justify-content-center">
                {/* Left Image */}
                <div className="col-md-7 col-lg-6 login-left">
                  <Image
                    src="/assets/img/login-banner.png"
                    alt="Login Banner"
                    width={500}
                    height={400}
                    className="img-fluid"
                  />
                </div>

                {/* Right Box */}
                <div className="col-md-12 col-lg-6 login-right">
                  {/* Header */}
                  <div className="login-header">
                    <h3>
                      {showVerify ? "Verify OTP" : "Patient Register"}{" "}
                      {!showVerify && (
                        <Link href="/doctor-register">Are you a Doctor?</Link>
                      )}
                    </h3>
                  </div>

                  {/* 🔥 CONDITIONAL SWITCH */}
                  {!showVerify ? (
                    /* REGISTER FORM */
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setShowVerify(true);
                      }}
                    >
                      <div className="form-group form-focus">
                        <input type="text" className="form-control floating" />
                        <label className="focus-label">Name</label>
                      </div>

                      <div className="form-group form-focus">
                        <input type="text" className="form-control floating" />
                        <label className="focus-label">Mobile Number</label>
                      </div>

                      <div className="form-group form-focus">
                        <input
                          type="password"
                          className="form-control floating"
                        />
                        <label className="focus-label">Create Password</label>
                      </div>

                      <div className="text-right">
                        <Link href="/login" className="forgot-link">
                          Already have an account?
                        </Link>
                      </div>

                      <button className="btn btn-primary btn-block btn-lg login-btn">
                        Signup
                      </button>

                      <div className="login-or">
                        <span className="or-line"></span>
                        <span className="span-or">or</span>
                      </div>

                      <div className="row form-row social-login">
                        <div className="col-6">
                          <a href="#" className="btn btn-facebook btn-block">
                            <i className="fab fa-facebook-f mr-1"></i> Login
                          </a>
                        </div>
                        <div className="col-6">
                          <a href="#" className="btn btn-google btn-block">
                            <i className="fab fa-google mr-1"></i> Login
                          </a>
                        </div>
                      </div>
                    </form>
                  ) : (
                    /* OTP FORM */
                    <>
                      <div className="form-group form-focus">
                        <input type="text" className="form-control floating" />
                        <label className="focus-label">Enter OTP</label>
                      </div>

                      <button
                        className="btn btn-success w-100"
                        onClick={() => {
                          alert("OTP Verified!");
                        }}
                      >
                        Verify
                      </button>

                      <button
                        className="btn btn-link w-100 mt-2"
                        onClick={() => setShowVerify(false)}
                      >
                        Back
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
