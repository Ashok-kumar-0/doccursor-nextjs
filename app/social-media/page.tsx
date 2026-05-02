import React from 'react'
import DoctorSidebar from '@/components/DoctorSidebar'
import Link from 'next/link'
import SocialMediaForm from './_components/SocialMediaForm'

export default function page(){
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
                                        <Link href="/">Home</Link>
                                    </li>
                                    <li
                                        className="breadcrumb-item active"
                                        aria-current="page"
                                    >
                                        Social Media
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">Social Media</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="content">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-5 col-lg-4 col-xl-3 theiaStickySidebar">
                            <DoctorSidebar active="social" />
                        </div>
                        <div className="col-md-7 col-lg-8 col-xl-9">
                            <SocialMediaForm/>
                        </div>
                    </div>
                </div>
            </div>
    </>
  )
}

