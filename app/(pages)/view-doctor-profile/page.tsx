"use client";

import Link from "next/dist/client/link";
import Image from "next/image";
import { Suspense } from "react";
import ViewDoctorProfile from "./_components/ViewDoctorProfileContent";


export default function DoctorProfile() {
  
  return (
    <>
      {/* // Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-md-12 col-12">
              <nav aria-label="breadcrumb" className="page-breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href="/">Home</Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Doctor Profile
                  </li>
                </ol>
              </nav>

              <h2 className="breadcrumb-title">Doctor Profile</h2>
            </div>
          </div>
        </div>
      </div>
      {/* // Breadcrumb */}

      <div className="content">
        <Suspense fallback={<div>Loading...</div>}><ViewDoctorProfile/>
        </Suspense>
        
      </div>
    </>
  );
}
