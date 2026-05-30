"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import DOBPicker from "./_components/DOBpicker";
import LocationFields from "./_components/CountryState";
import Swal from "sweetalert2";

export default function DoctorRegister() {
  const [showVerify, setShowVerify] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const [filePreview, setFilePreview] = useState({
    degree_certificate: "",
    government_id: "",
    profile_image: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    gender: "",
    dob: null as Date | null,
    specialization: "",
    registration_number: "",
    qualification: "",
    experience: "",
    consultation_fee: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pin_code: "",
    bio: "",

    degree_certificate: null,
    government_id: null,
    profile_image: null,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // Hide error immediately when user types/selects

    setErrors((prev: any) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;

    const file = e.target.files[0];
    const name = e.target.name;

    const fileRules: any = {
      degree_certificate: {
        types: ["application/pdf", "image/jpeg", "image/jpg", "image/png"],
        maxSize: 5 * 1024 * 1024, //5MB
        message: "Degree certificate must be PDF/JPG/JPEG/PNG and under 5MB",
      },

      government_id: {
        types: ["application/pdf", "image/jpeg", "image/jpg", "image/png"],
        maxSize: 5 * 1024 * 1024, //5MB
        message: "Government ID must be PDF/JPG/JPEG/PNG and under 5MB",
      },

      profile_image: {
        types: ["image/jpeg", "image/jpg", "image/png"],
        maxSize: 2 * 1024 * 1024, //2MB
        message: "Profile image must be JPG/JPEG/PNG and under 2MB",
      },
    };

    const rules = fileRules[name];

    // validate file type

    if (rules && !rules.types.includes(file.type)) {
      setErrors((prev: any) => ({
        ...prev,
        [name]: rules.message,
      }));

      e.target.value = "";

      return;
    }

    // validate file size

    if (rules && file.size > rules.maxSize) {
      setErrors((prev: any) => ({
        ...prev,
        [name]: rules.message,
      }));

      e.target.value = "";

      return;
    }

    // clear old error

    setErrors((prev: any) => ({
      ...prev,
      [name]: "",
    }));

    // your current code unchanged

    setFormData({
      ...formData,
      [name]: file,
    });

    // image preview

    if (file.type.includes("image")) {
      setFilePreview((prev) => ({
        ...prev,
        [name]: URL.createObjectURL(file),
      }));
    } else {
      // pdf preview name

      setFilePreview((prev) => ({
        ...prev,
        [name]: file.name,
      }));
    }
  };

  const validateForm = () => {
    let newErrors: any = {};

    // Full Name
    if (!formData.name.trim()) {
      newErrors.name = "Name required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Minimum 3 characters";
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email";
    }

    // Mobile

    const mobileRegex = /^[0-9]{10}$/;

    if (!mobileRegex.test(formData.mobile)) {
      newErrors.mobile = "Mobile must be 10 digits";
    }

    // Gender

    if (!formData.gender) {
      newErrors.gender = "Gender required";
    }

    // Specialization

    if (!formData.specialization) {
      newErrors.specialization = "Specialization required";
    }

    // Registration

    if (!formData.registration_number) {
      newErrors.registration_number = "Registration number required";
    }

    // Qualification

    if (!formData.qualification) {
      newErrors.qualification = "Qualification required";
    }
    if (!formData.consultation_fee) {
      newErrors.consultation_fee = "consultation fee is required";
    }
    if (!formData.experience) {
      newErrors.experience = "experience required";
    }
    // if (!formData.dob) {
    //   newErrors.dob = "dob required";
    // }

    // Password

    if (password.length < 6) {
      newErrors.password = "Password min 6 characters";
    }
    
    if (formData.pin_code.length < 6) {
      newErrors.pin_code = "please enter a 6 digit valid pincode";
    }

    // Confirm Password

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Required files

    if (!formData.degree_certificate) {
      newErrors.degree_certificate = "Degree certificate required";
    }

    if (!formData.government_id) {
      newErrors.government_id = "Government ID required";
    }

    if (!formData.profile_image) {
      newErrors.profile_image = "Profile image required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null && value !== "") {
        data.append(key, value as string | Blob);
      }
    });

    data.append("password", password);

    data.append("password_confirmation", confirmPassword);

    try {
      const response = await axios.post(
        "https://www.laxmayatechnologies.com/doccursor-admin/api/doctor/register",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      console.log("Registration Success:", response.data);

      if (response.data.status) {
        // Optional: save token
        localStorage.setItem("token", response.data.token);

        setShowVerify(false);
        window.location.href = "/doctor-dashboard";
      }
    } catch (error: any) {
      console.log("Registration Error", error?.response?.data || error.message);

      // alert(error?.response?.data?.message || "Registration failed");
       Swal.fire({
        icon: "error",
        title: "Error",
        text: error?.response?.data?.message || "Something went wrong",
        confirmButtonText: "OK",
      });
    }
  };

  return (
    <div className="content bg-white">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 offset-md-2 py-3">
            <div className="account-content">
              <div className="row align-items-center justify-content-center">
                {/* Left Side Image */}

                {/* <div className="col-md-7 col-lg-6 login-left">

                  <Image
                    src="/assets/img/login-banner.png"
                    alt="banner"
                    width={500}
                    height={400}
                    className="img-fluid"
                  />

                </div> */}

                {/* Right Side */}

                <div className="col-md-12 col-lg-12 login-right">
                  <div className="login-header">
                    <h3>
                      {showVerify ? "Verify OTP" : "Doctor Register"}

                      {!showVerify && (
                        <Link href="/patient-register"> Not a Doctor?</Link>
                      )}
                    </h3>
                  </div>

                  {!showVerify ? (
                    <form onSubmit={handleSubmit} noValidate>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            className="form-control"
                            onChange={handleChange}
                            required
                          />
                          {errors.name && (
                            <span className="text-danger small">
                              {errors.name}
                            </span>
                          )}
                        </div>

                        <div className="col-md-6 mb-3">
                          <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            className="form-control"
                            onChange={handleChange}
                            required
                          />
                          {errors.email && (
                            <span className="text-danger small">
                              {errors.email}
                            </span>
                          )}
                        </div>

                        <div className="col-md-6 mb-3">
                          <input
                            type="text"
                            name="mobile"
                            placeholder="Mobile"
                            className="form-control"
                            onChange={handleChange}
                            required
                          />
                          {errors.mobile && (
                            <span className="text-danger small">
                              {errors.mobile}
                            </span>
                          )}
                        </div>

                        <div className="col-md-6 mb-3">
                          <select
                            name="gender"
                            className="form-control form-select"
                            onChange={handleChange}
                            required
                          >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                          {errors.gender && (
                            <span className="text-danger small">
                              {errors.gender}
                            </span>
                          )}
                        </div>

                        <DOBPicker />

                        <div className="col-md-6 mb-3">
                          <label>Specialization</label>
                          <input
                            type="text"
                            name="specialization"
                            required
                            placeholder="Specialization"
                            className="form-control"
                            onChange={handleChange}
                          />
                          {errors.specialization && (
                            <span className="text-danger small">
                              {errors.specialization}
                            </span>
                          )}
                        </div>

                        <div className="col-md-6 mb-3">
                          <input
                            type="text"
                            name="registration_number"
                            required
                            placeholder="Registration Number"
                            className="form-control"
                            onChange={handleChange}
                          />
                          {errors.registration_number && (
                            <span className="text-danger small">
                              {errors.registration_number}
                            </span>
                          )}
                        </div>

                        <div className="col-md-6 mb-3">
                          <input
                            type="text"
                            required
                            name="qualification"
                            placeholder="Qualification"
                            className="form-control"
                            onChange={handleChange}
                          />
                          {errors.qualification && (
                            <span className="text-danger small">
                              {errors.qualification}
                            </span>
                          )}
                        </div>

                        <div className="col-md-6 mb-3">
                          <input
                            type="number"
                            name="experience"
                            placeholder="Experience"
                            required
                            className="form-control"
                            onChange={handleChange}
                          />
                          {errors.experience && (
                            <span className="text-danger small">
                              {errors.experience}
                            </span>
                          )}
                        </div>

                        <div className="col-md-6 mb-3">
                          <input
                            type="number"
                            required
                            name="consultation_fee"
                            placeholder="Consultation Fee"
                            className="form-control"
                            onChange={handleChange}
                          />
                          {errors.consultation_fee && (
                            <span className="text-danger small">
                              {errors.consultation_fee}
                            </span>
                          )}
                        </div>

                        <div className="col-md-12 mb-3">
                          <textarea
                            name="bio"
                            className="form-control"
                            rows={3}
                            placeholder="Doctor Bio"
                            onChange={handleChange}
                          />
                        </div>

                        <div className="col-md-12 mb-3">
                          <input
                            type="text"
                            name="address"
                            required
                            placeholder="Address"
                            className="form-control"
                            onChange={handleChange}
                          />
                          {errors.address && (
                            <span className="text-danger small">
                              {errors.address}
                            </span>
                          )}
                        </div>

                        <LocationFields
                          formData={formData}
                          setFormData={setFormData}
                          errors={errors}
                        />

                        <div className="col-md-12 mb-3">
                          <input
                            type="text"
                            name="pin_code"
                            required
                            placeholder="Pin Code"
                            className="form-control"
                            onChange={handleChange}
                          />
                          {errors.pin_code && (
                            <span className="text-danger small">
                              {errors.pin_code}
                            </span>
                          )}
                        </div>

                        {/* Password */}

                        <div className="col-md-6 mb-3">
                          <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                          />
                          {errors.password && (
                            <span className="text-danger small">
                              {errors.password}
                            </span>
                          )}
                        </div>

                        <div className="col-md-6 mb-3">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm Password"
                            className="form-control"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                          />
                          {errors.confirm_password && (
                            <span className="text-danger small">
                              {errors.confirm_password}
                            </span>
                          )}
                        </div>

                        {/* Documents */}

                        <div className="col-md-12 mt-3">
                          <h5>Required Documents</h5>
                        </div>

                        {/* Degree Certificate */}

                        <div className="col-md-6 mb-3">
                          <label>Degree Certificate</label>

                          <input
                            type="file"
                            required
                            name="degree_certificate"
                            className="form-control"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={handleFileChange}
                          />
                          {errors.degree_certificate && (
                            <span className="text-danger small">
                              {errors.degree_certificate}
                            </span>
                          )}

                          {filePreview.degree_certificate && (
                            <div className="mt-2">
                              {filePreview.degree_certificate.startsWith(
                                "blob:",
                              ) ? (
                                <img
                                  src={filePreview.degree_certificate}
                                  alt="Degree Preview"
                                  width={120}
                                  height={120}
                                  style={{
                                    objectFit: "cover",
                                    borderRadius: "8px",
                                    border: "1px solid #ddd",
                                  }}
                                />
                              ) : (
                                <div className="small text-primary">
                                  📄 {filePreview.degree_certificate}
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Government ID */}

                        <div className="col-md-6 mb-3">
                          <label>Government ID</label>

                          <input
                            type="file"
                            required
                            name="government_id"
                            className="form-control"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={handleFileChange}
                          />
                          {errors.government_id && (
                            <span className="text-danger small">
                              {errors.government_id}
                            </span>
                          )}

                          {filePreview.government_id && (
                            <div className="mt-2">
                              {filePreview.government_id.startsWith("blob:") ? (
                                <img
                                  src={filePreview.government_id}
                                  alt="Government ID Preview"
                                  width={120}
                                  height={120}
                                  style={{
                                    objectFit: "cover",
                                    borderRadius: "8px",
                                    border: "1px solid #ddd",
                                  }}
                                />
                              ) : (
                                <div className="small text-primary">
                                  📄 {filePreview.government_id}
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Profile Image */}

                        <div className="col-md-6 mb-3">
                          <label>Profile Image</label>

                          <input
                            type="file"
                            required
                            name="profile_image"
                            className="form-control"
                            accept="image/*"
                            onChange={handleFileChange}
                          />
                          {errors.profile_image && (
                            <span className="text-danger small">
                              {errors.profile_image}
                            </span>
                          )}

                          {filePreview.profile_image && (
                            <div className="mt-2">
                              <img
                                src={filePreview.profile_image}
                                alt="Profile Preview"
                                width={120}
                                height={120}
                                style={{
                                  objectFit: "cover",
                                  borderRadius: "50%",
                                  border: "1px solid #ddd",
                                }}
                              />
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="btn btn-primary btn-block btn-lg login-btn mt-4"
                      >
                        Signup
                      </button>
                    </form>
                  ) : (
                    <>
                      <div className="form-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter OTP"
                        />
                      </div>

                      <button className="btn btn-success w-100">Verify</button>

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
