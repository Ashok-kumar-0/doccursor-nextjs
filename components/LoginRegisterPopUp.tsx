"use client";
import { useState, useEffect } from "react";
import api from "@/lib/api";
import Swal from "sweetalert2";
import Link from "next/link";

interface LoginRegisterPopUp {
  show: boolean;
  onClose: () => void;
}
export default function DoctorScheduleDrawer({
  show,
  onClose,
}: LoginRegisterPopUp) {
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  //   Login form
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<any>({});
  const [ApiError, setApiError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoginLoading(true);
    setLoginError({});
    setApiError("");

    try {
      const response = await api.post("/api/patient/login", {
        email: loginData.email,
        password: loginData.password,
      });

      const data = response.data;

      if (!data.status) {
        setLoginError(data.errors || {});
        setApiError(data.message || "Login Failed!");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      document.cookie = `role=patient; path=/`;

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        timer: 1500,
        showConfirmButton: false,
      });

      onClose();
      window.location.reload();
    } catch (err: any) {
      setLoginError(err?.response?.data?.errors || "Something went wrong");
      setApiError(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoginLoading(false);
    }
  };

  //   Registration Form

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerErrors, setRegisterErrors] = useState<any>({});

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    setRegisterLoading(true);
    setRegisterErrors({});

    try {
      const response = await api.post("/api/patient/register", registerData);

      const data = response.data;

      if (!data.status) {
        setRegisterErrors(data.errors || {});
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      Swal.fire({
        icon: "success",
        title: "Registration Successful",
        timer: 1500,
        showConfirmButton: false,
      });
      
      onClose();
      // window.location.reload();
    } catch (err: any) {
      setRegisterErrors(err?.response?.data?.errors || {});
    } finally {
      setRegisterLoading(false);
    }
  };
  if (!show) return null;

  return (
    <>
      <div className="drawer-backdrop"></div>

      <div className="schedule-drawer">
        <div className="drawer-header">
          <button type="button" className="btn" onClick={onClose}>
            <i className="fas fa-arrow-left"></i>
          </button>

          <h3>Patient Account</h3>
        </div>

        <div className="drawer-body">
          {/* <div className="d-flex mb-4">
            <button
              className={`btn flex-fill me-2 ${
                activeTab === "login" ? "btn-primary" : "btn-outline-primary"
              }`}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>

            <button
              className={`btn flex-fill ${
                activeTab === "register" ? "btn-primary" : "btn-outline-primary"
              }`}
              onClick={() => setActiveTab("register")}
            >
              Sign Up
            </button>
          </div> */}

          {activeTab === "login" ? (
            <>
              <h3 className="">Login</h3>
              <form onSubmit={handleLogin}>
                <div className="form-group mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        email: e.target.value,
                      })
                    }
                  />
                  <small className="text-danger">
                    {loginError?.email?.[0]}
                  </small>
                </div>

                <div className="form-group mb-3">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Password"
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        password: e.target.value,
                      })
                    }
                  />

                  <small className="text-danger">
                    {loginError?.password?.[0]}
                  </small>
                </div>

                {ApiError && (
                  <div className="alert alert-danger">{ApiError}</div>
                )}

                <button
                  type="submit"
                  className="confirm-btn w-100"
                  disabled={loginLoading}
                >
                  {loginLoading ? "Logging in..." : "Login"}
                </button>

                <div className="text-center mt-3">
                  <p>
                    Don't have an account?{" "}
                    <Link
                      href="#"
                      className="btn btn-link p-0"
                      onClick={() => setActiveTab("register")}
                    >
                      Register here
                    </Link>
                  </p>
                </div>
              </form>
            </>
          ) : (
            <>
              <h3 className="">Register</h3>
              <form onSubmit={handleRegister}>
                <div className="form-group mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Name"
                    value={registerData.name}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        name: e.target.value,
                      })
                    }
                  />

                  <small className="text-danger">
                    {registerErrors?.name?.[0]}
                  </small>
                </div>

                <div className="form-group mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    value={registerData.email}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        email: e.target.value,
                      })
                    }
                  />

                  <small className="text-danger">
                    {registerErrors?.email?.[0]}
                  </small>
                </div>

                <div className="form-group mb-3">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Password"
                    value={registerData.password}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        password: e.target.value,
                      })
                    }
                  />

                  <small className="text-danger">
                    {registerErrors?.password?.[0]}
                  </small>
                </div>

                <div className="form-group mb-3">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Confirm Password"
                    value={registerData.password_confirmation}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        password_confirmation: e.target.value,
                      })
                    }
                  />
                </div>

                <button
                  type="submit"
                  className="confirm-btn w-100"
                  disabled={registerLoading}
                >
                  {registerLoading ? "Creating Account..." : "Sign Up"}
                </button>

                <div className="text-center mt-3">
                  <p>
                    Already have an account?{" "}
                    <Link
                      href="#"
                      className="btn btn-link p-0"
                      onClick={() => setActiveTab("login")}
                    >
                      Login here
                    </Link>
                  </p>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}
