"use client";
import React, { useState } from "react";
import Image from "next/image";
import LocationFields from "./LocationFields";

export default function ProfileForm() {
    const [form, setForm] = useState({
        firstName: "Richard",
        lastName: "Wilson",
        dob: "1983-07-24",
        bloodGroup: "A-",
        email: "richard@example.com",
        mobile: "+1 202-555-0125",
        address: "806 Twin Willow Lane",
        city: "Old Forge",
        state: "Newyork",
        zip: "13420",
        country: "United States",
    });

    const [imagePreview, setImagePreview] = useState(
        "/assets/img/patients/patient.jpg",
    );

    // handle text change
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // handle image upload
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImagePreview(URL.createObjectURL(file));
        }
    };

    // handle submit
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        console.log("Form Data:", form);
        // 👉 call API here (Laravel backend)
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="row form-row">
                <div className="col-12 col-md-12">
                    <div className="form-group">
                        <div className="change-avatar">
                            <div className="profile-img">
                                <Image
                                    src={imagePreview}
                                    alt="User Image"
                                    width={100}
                                    height={100}
                                />
                            </div>

                            <div className="upload-img">
                                <div className="change-photo-btn">
                                    <span>
                                        <i className="fa fa-upload"></i> Upload
                                        Photo
                                    </span>
                                    <input
                                        type="file"
                                        className="upload"
                                        onChange={handleImageChange}
                                    />
                                </div>
                                <small className="form-text text-muted">
                                    Allowed JPG, GIF or PNG. Max size of 2MB
                                </small>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-md-6">
                    <div className="form-group">
                        <label>First Name</label>
                        <input
                            name="firstName"
                            type="text"
                            className="form-control"
                            value={form.firstName}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="col-12 col-md-6">
                    <div className="form-group">
                        <label>Last Name</label>
                        <input
                            name="lastName"
                            type="text"
                            className="form-control"
                            value={form.lastName}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="col-12 col-md-6">
                    <div className="form-group">
                        <label>Date of Birth</label>
                        <div className="cal-icon">
                            <input
                                name="dob"
                                type="date"
                                className="form-control"
                                value={form.dob}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>

                <div className="col-12 col-md-6">
                    <div className="form-group">
                        <label>Blood Group</label>
                        <select
                            name="bloodGroup"
                            className="form-control select"
                            value={form.bloodGroup}
                            onChange={handleChange}
                        >
                            <option>A-</option>
                            <option>A+</option>
                            <option>B-</option>
                            <option>B+</option>
                            <option>AB-</option>
                            <option>AB+</option>
                            <option>O-</option>
                            <option>O+</option>
                        </select>
                    </div>
                </div>

                <div className="col-12 col-md-6">
                    <div className="form-group">
                        <label>Email ID</label>
                        <input
                            name="email"
                            type="email"
                            className="form-control"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="col-12 col-md-6">
                    <div className="form-group">
                        <label>Mobile</label>
                        <input
                            name="mobile"
                            type="text"
                            className="form-control"
                            value={form.mobile}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="col-12">
                    <div className="form-group">
                        <label>Address</label>
                        <input
                            name="address"
                            type="text"
                            className="form-control"
                            value={form.address}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <LocationFields />

                <div className="col-12 col-md-6">
                    <div className="form-group">
                        <label>Zip Code</label>
                        <input
                            name="zip"
                            type="text"
                            className="form-control"
                            value={form.zip}
                            onChange={handleChange}
                        />
                    </div>
                </div>
            </div>

            <div className="submit-section">
                <button type="submit" className="btn btn-primary submit-btn">
                    Save Changes
                </button>
            </div>
        </form>
    );
}
