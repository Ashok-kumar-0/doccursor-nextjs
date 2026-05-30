"use client";

import React, { useState } from "react";
import axios, { AxiosError } from "axios";
import Swal from "sweetalert2";

export default function OrganizationRegisterForm() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const showError = (field: string) =>
    errors[field] ? (
      <small className="text-danger">{errors[field]}</small>
    ) : null;

  const [formData, setFormData] = useState({
    // Organization
    name: "",
    type: "",
    custom_type: "",
    contact_no: "",
    address: "",
    city: "",
    state: "",
    zip_code: "",
    user_id: "",
    password: "",
    confirm_password: "",
    designation_title: "",
    pin: "",
    apply_for: "",
    location: "Single",
    status: 1,

    // Subscriber
    first_name: "",
    last_name: "",
    Gender: "",
    email: "",
    phone_no: "",
    version: "1.0",
    product_id: "",
    product_mode: "Single",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;

    let updatedValue = value;

    // Only digits for specific fields
    if (
      ["contact_no", "phone_no", "branch", "pin", "zip_code"].includes(name)
    ) {
      updatedValue = value.replace(/\D/g, "");
    }

    // Limit phone numbers to 10 digits
    if (["contact_no", "phone_no"].includes(name)) {
      updatedValue = updatedValue.slice(0, 10);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    // Clear error on change
    setErrors((prev: any) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    let newErrors: any = {};

    if (!formData.name.trim()) newErrors.name = "Organization name is required";

    if (!formData.type) newErrors.type = "Organization type is required";

    if (formData.type === "other" && !formData.custom_type.trim()) {
      newErrors.custom_type = "Custom type is required";
    }

    if (!formData.contact_no) {
      newErrors.contact_no = "Contact number is required";
    } else if (!/^\d{10}$/.test(formData.contact_no)) {
      newErrors.contact_no = "Must be 10 digits";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    if (!formData.first_name.trim()) {
      newErrors.first_name = "First name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email";
    }

    if (!formData.phone_no) {
      newErrors.phone_no = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone_no)) {
      newErrors.phone_no = "Must be 10 digits";
    }

    if (!formData.product_id) {
      newErrors.product_id = "Select product";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const payload = {
        ...formData,
        type:
          formData.type === "other"
            ? formData.custom_type.toLowerCase()
            : formData.type,
      };

      const response = await axios.post(
        "https://www.laxmayatechnologies.com/doccursor-admin/api/organizations/store",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      Swal.fire({
        icon: "success",
        title: "Success",
        text: response.data.message,
        confirmButtonText: "OK",
      });

      window.location.href = "https://www.laxmayatechnologies.com/doccursor-admin";

      setErrors({});
    } catch (error) {
      const err = error as AxiosError<any>;

      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.response?.data?.message || "Something went wrong",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="card">
        <div className="card-body">
          <h4 className="card-title">Organization Registration</h4>

          <div className="row form-row">
            {/* Organization Name */}
            <div className="col-md-6">
              <div className="form-group">
                <label>
                  Organization Name <span className="text-danger">*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                {showError("name")}
              </div>
            </div>

            {/* Organization Type */}
            <div className="col-md-6">
              <div className="form-group">
                <label>
                  Organization Type <span className="text-danger">*</span>
                </label>

                <select
                  name="type"
                  className="form-control form-select"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="hospital">Hospital</option>
                  <option value="clinic">Clinic</option>
                  <option value="pathlab">Path Lab</option>
                  {/* <option value="doctor">Doctor</option> */}
                  <option value="other">Other</option>
                </select>
                {showError("type")}
              </div>
            </div>

            {/* Custom Type */}
            {formData.type === "other" && (
              <div className="col-md-6">
                <div className="form-group">
                  <label>Custom Organization Type</label>

                  <input
                    type="text"
                    name="custom_type"
                    className="form-control"
                    value={formData.custom_type}
                    onChange={handleChange}
                  />
                  {showError("custom_type")}
                </div>
              </div>
            )}

            {/* Product ID */}
            <div className="col-md-6">
              <div className="form-group">
                <label>
                  Product <span className="text-danger">*</span>
                </label>

                <select
                  name="product_id"
                  className="form-control form-select select"
                  value={formData.product_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Product</option>
                  <option value="1">Hospital Management System</option>
                  <option value="2">Clinic Management System</option>
                  <option value="3">Path Lab Management</option>
                  <option value="4">Pharmacy Management</option>
                </select>
                {showError("product_id")}
              </div>
            </div>

            {/* Product Mode */}
            <div className="col-md-6">
              <div className="form-group">
                <label>
                  Product Mode <span className="text-danger">*</span>
                </label>

                <select
                  name="product_mode"
                  className="form-control select"
                  value={formData.product_mode}
                  onChange={handleChange}
                  required
                >
                  <option value="Single">Single</option>
                  <option value="Multi">Multiple</option>
                </select>
                {showError("product_mode")}
              </div>
            </div>

            {/* Contact Number */}
            <div className="col-md-6">
              <div className="form-group">
                <label>
                  Contact Number <span className="text-danger">*</span>
                </label>

                <input
                  type="text"
                  name="contact_no"
                  className="form-control"
                  value={formData.contact_no}
                  onChange={handleChange}
                  required
                />
                {showError("contact_no")}
              </div>
            </div>

            {/* Email */}
            <div className="col-md-6">
              <div className="form-group">
                <label>
                  Email <span className="text-danger">*</span>
                </label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                {showError("email")}
              </div>
            </div>

            {/* Branch */}
            {/* <div className="col-md-6">
              <div className="form-group">
                <label>Branch</label>

                <input
                  type="number"
                  name="branch"
                  className="form-control"
                  value={formData.branch}
                  onChange={handleChange}
                />
                {showError("branch")}
              </div>
            </div> */}

            {/* City */}
            <div className="col-md-4">
              <div className="form-group">
                <label>City</label>

                <input
                  type="text"
                  name="city"
                  className="form-control"
                  value={formData.city}
                  onChange={handleChange}
                />
                {showError("city")}
              </div>
            </div>

            {/* State */}
            <div className="col-md-4">
              <div className="form-group">
                <label>State</label>

                <input
                  type="text"
                  name="state"
                  className="form-control"
                  value={formData.state}
                  onChange={handleChange}
                />
                {showError("state")}
              </div>
            </div>

            {/* Zip Code */}
            <div className="col-md-4">
              <div className="form-group">
                <label>Pin Code</label>

                <input
                  type="text"
                  name="zip_code"
                  className="form-control"
                  value={formData.zip_code}
                  onChange={handleChange}
                />
                {showError("zip_code")}
              </div>
            </div>
            {/* Address */}
            <div className="col-md-12">
              <div className="form-group">
                <label>Address</label>

                <textarea
                  name="address"
                  className="form-control"
                  rows={3}
                  value={formData.address}
                  onChange={handleChange}
                ></textarea>
                {showError("address")}
              </div>
            </div>

            {/* User ID */}
            {/* <div className="col-md-6">
              <div className="form-group">
                <label>
                  User ID <span className="text-danger">*</span>
                </label>

                <input
                  type="text"
                  name="user_id"
                  className="form-control"
                  value={formData.user_id}
                  onChange={handleChange}
                  required
                />
              </div>
            </div> */}

            {/* Password */}
            <div className="col-md-6">
              <div className="form-group">
                <label>
                  Password <span className="text-danger">*</span>
                </label>

                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                {showError("password")}
              </div>
            </div>
            {/* Password */}
            <div className="col-md-6">
              <div className="form-group">
                <label>
                  Confirm Password <span className="text-danger">*</span>
                </label>

                <input
                  type="password"
                  name="confirm_password"
                  className="form-control"
                  value={formData.confirm_password}
                  onChange={handleChange}
                  required
                />
                {showError("confirm_password")}
              </div>
            </div>

            {/* First Name */}
            <div className="col-md-6">
              <div className="form-group">
                <label>
                  First Name <span className="text-danger">*</span>
                </label>

                <input
                  type="text"
                  name="first_name"
                  className="form-control"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                />
                {showError("first_name")}
              </div>
            </div>

            {/* Last Name */}
            <div className="col-md-6">
              <div className="form-group">
                <label>Last Name</label>

                <input
                  type="text"
                  name="last_name"
                  className="form-control"
                  value={formData.last_name}
                  onChange={handleChange}
                />
                {showError("last_name")}
              </div>
            </div>

            {/* Phone */}
            <div className="col-md-6">
              <div className="form-group">
                <label>
                  Phone Number <span className="text-danger">*</span>
                </label>

                <input
                  type="text"
                  name="phone_no"
                  className="form-control"
                  value={formData.phone_no}
                  onChange={handleChange}
                  required
                />
                {showError("phone_no")}
              </div>
            </div>

            {/* Gender */}
            <div className="col-md-6">
              <div className="form-group">
                <label>Gender</label>

                <select
                  name="Gender"
                  className="form-control form-select"
                  value={formData.Gender}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {showError("Gender")}
              </div>
            </div>

            {/* Submit */}
            <div className="col-md-12 mt-3">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Register Organization"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
