"use client";
import React from "react";
import PatientSidebar from "@/components/PatientSidebar";
import DoctorCard from "./_components/DoctorCard";
import { Doctors } from "./_components/DoctorInfo";

export default function FavoritePage() {
    return (
        <>
            <div className="breadcrumb-bar">
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-md-12 col-12">
                            <nav
                                aria-label="breadcrumb"
                                className="page-breadcrumb"
                            >
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <a href="index-2.html">Home</a>
                                    </li>
                                    <li
                                        className="breadcrumb-item active"
                                        aria-current="page"
                                    >
                                        Favourites
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">Favourites</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="content">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-5 col-lg-4 col-xl-3 theiaStickySidebar">
                            {" "}
                            <PatientSidebar active="favourites" />{" "}
                        </div>

                        <div className="col-md-7 col-lg-8 col-xl-9">
                            <div className="row row-grid">
                                 {Doctors.map((doc) => (
                                <DoctorCard key={doc.id} doctor={doc} />
                                 ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
