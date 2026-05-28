"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Page() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<any>({});

  const [formData, setFormData] = useState({
    email: "",
    password: null,
  });

  const validateForm = () => {
    let newErrors: any = {};

    // Email validation

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Enter valid email";
    }

    // Password validation

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must contain minimum 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://www.laxmayatechnologies.com/doccursor-admin/api/doctor/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.status) {
        setError(data.message || "Login failed");
        return;
      }

      const role = data?.user?.UserType?.toLowerCase();

      // Store local data
      localStorage.setItem("token", data.token);

      localStorage.setItem("user", JSON.stringify(data.user));

      localStorage.setItem("permissions", JSON.stringify(data.permissions));

      // SET COOKIE
      document.cookie = `role=${role}; path=/`;

      // Redirect AFTER cookie set
      if (role === "doctor" || role === "admin") {
        // IMPORTANT
        window.location.href = "/doctor-dashboard";
      } else {
        setError("Unauthorized access");
      }
    } catch (err) {
      console.error(err);

      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="content bg-white py-5">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-8 offset-md-2">
              <div className="account-content">
                <div className="row align-items-center justify-content-center">
                  {/* Left Image */}
                  <div className="col-md-7 col-lg-6 login-left">
                    <img
                      src="/assets/img/login-banner.png"
                      className="img-fluid"
                      alt="Doccursor Login"
                    />
                  </div>

                  {/* Login Form */}
                  <div className="col-md-12 col-lg-6 login-right">
                    <div className="login-header">
                      <h3>
                        <span>Doccursor Doctor Login</span>
                        <Link href="/patient-register">Not a Doctor?</Link>
                      </h3>
                    </div>

                    <form onSubmit={handleLogin} noValidate>
                      {/* Email */}
                      <div className="form-group form-focus">
                        <input
                          type="email"
                          className="form-control floating"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);

                            setErrors((prev: any) => ({
                              ...prev,
                              email: "",
                            }));
                          }}
                          required
                        />

                        {errors.email && (
                          <small className="text-danger">{errors.email}</small>
                        )}
                        <label className="focus-label">Email</label>
                      </div>

                      {/* Password */}
                      <div
                        className="form-group form-focus"
                        style={{ position: "relative" }}
                      >
                        <input
                          type={showPassword ? "text" : "password"}
                          className="form-control floating"
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);

                            setErrors((prev: any) => ({
                              ...prev,
                              password: "",
                            }));
                          }}
                          required
                          style={{
                            paddingRight: "40px",
                          }}
                        />

                        {errors.password && (
                          <small className="text-danger">
                            {errors.password}
                          </small>
                        )}

                        <label className="focus-label">Password</label>

                        <span
                          onClick={() => setShowPassword(!showPassword)}
                          style={{
                            position: "absolute",
                            right: "15px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            cursor: "pointer",
                            zIndex: 10,
                          }}
                        >
                          {showPassword ? (
                            <i className="fas fa-eye-slash"></i>
                          ) : (
                            <i className="fas fa-eye"></i>
                          )}
                        </span>
                      </div>

                      {/* Error Message */}
                      {error && (
                        <div className="alert alert-danger">{error}</div>
                      )}

                      {/* Forgot Password */}
                      <div className="text-right mb-3">
                        <a className="forgot-link" href="/forgot-password">
                          Forgot Password ?
                        </a>
                      </div>

                      {/* Submit Button */}
                      <button
                        className="btn btn-primary btn-block btn-lg login-btn"
                        type="submit"
                        disabled={loading}
                      >
                        {loading ? "Logging in..." : "Login"}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
