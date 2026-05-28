"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PatientRegister() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    password_confirmation: "",
    gender: "",
    dob: "",
    blood_group: "",
    allergies: "",
    address: "",
  });

  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setErrors({});
    setMessage("");

    try {
      const response = await fetch(
        "https://www.laxmayatechnologies.com/doccursor-admin/api/patient/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.errors || {});
        setMessage(data.message || "Validation failed");
        return;
      }

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      localStorage.setItem(
        "patient",
        JSON.stringify(data.patient)
      );

      router.push("/patient-dashboard");

    } catch (error) {
      console.log(error);

      setMessage(
        "Unable to connect to server"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="content bg-white">
      <div className="container-fluid">

        <div className="row">
          <div className="col-md-8 offset-md-2">

            <div className="account-content">

              <div className="row align-items-center justify-content-center">

                <div className="col-md-7 col-lg-6 login-left">

                  <Image
                    src="/assets/img/login-banner.png"
                    alt="banner"
                    width={500}
                    height={400}
                    className="img-fluid"
                  />

                </div>

                <div className="col-md-12 col-lg-6 login-right">

                  <div className="login-header">

                    <h3>
                      Patient Register{" "}
                      <Link href="/doctor-register">
                        Are you a Doctor?
                      </Link>
                    </h3>

                  </div>

                  {message && (
                    <div className="alert alert-info">
                      {message}
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>

                    <div className="form-group form-focus">

                      <input
                        type="text"
                        name="name"
                        // placeholder="Name"
                        className="form-control floating"
                        value={formData.name}
                        onChange={handleChange}
                      />
                      <label className="focus-label">Name</label>

                      <small className="text-danger">
                        {errors?.name?.[0]}
                      </small>

                    </div>

                    <div className="form-group form-focus">

                      <input
                        type="email"
                        name="email"
                        // placeholder="Email"
                        className="form-control floating"
                        value={formData.email}
                        onChange={handleChange}
                      />
                      <label className="focus-label">Email</label>

                      <small className="text-danger">
                        {errors?.email?.[0]}
                      </small>

                    </div>

                    <div className="form-group form-focus">

                      <input
                        type="date"
                        name="dob"
                        className="form-control floating"
                        value={formData.dob}
                        onChange={handleChange}
                      />
                      <label className="focus-label">DOB</label>

                    </div>

                    <div
                      className="form-group form-focus"
                      style={{
                        position: "relative",
                      }}
                    >

                      <input
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        className="form-control floating"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        style={{
                          paddingRight: "40px",
                        }}
                      />

                      <label className="focus-label">
                        Create Password
                      </label>

                      <span
                        onClick={() =>
                          setShowPassword(
                            !showPassword
                          )
                        }
                        style={{
                          position:
                            "absolute",
                          right: "15px",
                          top: "50%",
                          transform:
                            "translateY(-50%)",
                          cursor: "pointer",
                          zIndex: 10,
                        }}
                      >

                        <i
                          className={
                            showPassword
                              ? "fas fa-eye-slash"
                              : "fas fa-eye"
                          }
                        />

                      </span>

                      <small className="text-danger">
                        {errors?.password?.[0]}
                      </small>

                    </div>

                    <div
                      className="form-group form-focus"
                      style={{
                        position: "relative",
                      }}
                    >

                      <input
                        type={
                          showConfirmPassword
                            ? "text"
                            : "password"
                        }
                        className="form-control floating"
                        name="password_confirmation"
                        value={
                          formData.password_confirmation
                        }
                        onChange={handleChange}
                        required
                        style={{
                          paddingRight: "40px",
                        }}
                      />

                      <label className="focus-label">
                        Confirm Password
                      </label>

                      <span
                        onClick={() =>
                          setShowConfirmPassword(
                            !showConfirmPassword
                          )
                        }
                        style={{
                          position:
                            "absolute",
                          right: "15px",
                          top: "50%",
                          transform:
                            "translateY(-50%)",
                          cursor: "pointer",
                          zIndex: 10,
                        }}
                      >

                        <i
                          className={
                            showConfirmPassword
                              ? "fas fa-eye-slash"
                              : "fas fa-eye"
                          }
                        />

                      </span>

                    </div>

                    <div className="text-right">

                      <Link
                        href="/login"
                        className="forgot-link"
                      >
                        Already have an account?
                      </Link>

                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-primary btn-block btn-lg login-btn"
                    >

                      {loading
                        ? "Please wait..."
                        : "Signup"}

                    </button>

                  </form>

                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}