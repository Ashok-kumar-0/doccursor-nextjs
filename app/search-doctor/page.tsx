import React from "react";
import Link from "next/link";
import SearchFilter from "./_components/SearchFilter";
import DoctorCard from "./_components/DoctorCard";

export default function page(){
    return (
        <>
            <div className="breadcrumb-bar">
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-md-8 col-12">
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
                                        Search
                                    </li>
                                </ol>
                            </nav>
                            <h2 className="breadcrumb-title">
                                2245 matches found for : Dentist In Bangalore
                            </h2>
                        </div>
                        <div className="col-md-4 col-12 d-md-block d-none">
                            <div className="sort-by">
                                <span className="sort-title">Sort by</span>
                                <span className="sortby-fliter">
                                    <select className="select form-select">
                                        <option>Select</option>
                                        <option className="sorting">
                                            Rating
                                        </option>
                                        <option className="sorting">
                                            Popular
                                        </option>
                                        <option className="sorting">
                                            Latest
                                        </option>
                                        <option className="sorting">
                                            Free
                                        </option>
                                    </select>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="content">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-12 col-lg-4 col-xl-3 theiaStickySidebar">
                            <SearchFilter/>
                        </div>
                        <div className="col-md-12 col-lg-8 col-xl-9">
<DoctorCard/>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
