// PatientsCard.tsx

"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PatientInfo } from "./PatientInfo";

export default function PatientsCard() {
  return (
    <>
      <div className="row row-grid">
        {PatientInfo.map((patient) => (
          <div
            className="col-md-6 col-lg-4"
            key={patient.id}
          >
            <div className="card widget-profile pat-widget-profile">
              <div className="card-body">
                <div className="pro-widget-content">
                  <div className="profile-info-widget">
                    <Link
                      href="/patient-profile"
                      className="booking-doc-img"
                    >
                      <Image
                        src={patient.image}
                        alt={patient.name}
                        height={100}
                        width={100}
                      />
                    </Link>

                    <div className="profile-det-info">
                      <h3>
                        <Link href="/patient-profile">
                          {patient.name}
                        </Link>
                      </h3>

                      <div className="patient-details">
                        <h5>
                          <b>Patient ID :</b>{" "}
                          {patient.patientId}
                        </h5>

                        <h5 className="mb-0">
                          <i className="fas fa-map-marker-alt"></i>{" "}
                          {patient.location}
                        </h5>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="patient-info">
                  <ul>
                    <li>
                      Phone <span>{patient.phone}</span>
                    </li>

                    <li>
                      Age <span>{patient.age}</span>
                    </li>

                    <li>
                      Blood Group{" "}
                      <span>{patient.bloodGroup}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}