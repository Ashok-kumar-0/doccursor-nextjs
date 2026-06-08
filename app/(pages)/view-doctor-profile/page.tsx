"use client";

import Link from "next/dist/client/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function DoctorProfile() {
  const [charsLeft, setCharsLeft] = useState(100);
  const searchParams = useSearchParams();
  const doctorId = searchParams.get("doctor_id");
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCharsLeft(100 - e.target.value.length);
  };

  const [doctor, setDoctor] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const IMAGE_BASE_URL = "http://127.0.0.1:8000/";
  useEffect(() => {
    if (!doctorId) return;

    fetch(`http://127.0.0.1:8000/api/doctor/${doctorId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setDoctor(data.data);
        }
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [doctorId]);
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
        <div className="container">
          <div className="card">
            <div className="card-body">
              <div className="doctor-widget">
                {/* Left Side */}
                <div className="doc-info-left">
                  <div className="doctor-img">
                    <img
                      src={
                        doctor?.profile_image
                          ? `${IMAGE_BASE_URL}${doctor.profile_image}`
                          : "/assets/img/doctors/doctor-thumb-02.jpg"
                      } height={150} width={150}
                      alt={doctor?.name}
                    />
                  </div>

                  <div className="doc-info-cont">
                    <h4 className="doc-name">Dr. {doctor?.name}</h4>
                    <p className="doc-speciality">{doctor?.qualification}</p>

                    <p className="doc-department">
                      <Image
                        src="/assets/img/specialities/specialities-05.png"
                        alt="Speciality"
                        width={20}
                        height={20}
                        className="img-fluid me-2"
                      />
                      {doctor?.specialization}
                    </p>

                    {/* Rating */}
                    <div className="rating">
                      <i className="fas fa-star filled"></i>
                      <i className="fas fa-star filled"></i>
                      <i className="fas fa-star filled"></i>
                      <i className="fas fa-star filled"></i>
                      <i className="fas fa-star"></i>
                      <span className="d-inline-block average-rating">
                        (35)
                      </span>
                    </div>

                    {/* Clinic Details */}
                    <div className="clinic-details">
                      <p className="doc-location">
                        <i className="fas fa-map-marker-alt"></i> Newyork, USA -{" "}
                        <span style={{ cursor: "pointer" }}>
                          Get Directions
                        </span>
                      </p>

                      <ul className="clinic-gallery">
                        {["01", "02", "03", "04"].map((num) => (
                          <li key={num}>
                            <Image
                              src={`/assets/img/features/feature-${num}.jpg`}
                              alt="Feature"
                              width={80}
                              height={80}
                            />
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Services */}
                    <div className="clinic-services">
                      <span>Dental Fillings</span>
                      <span>Teeth Whitening</span>
                    </div>
                  </div>
                </div>

                {/* Right Side */}
                <div className="doc-info-right">
                  <div className="clini-infos">
                    <ul>
                      <li>
                        <i className="far fa-thumbs-up"></i> 99%
                      </li>
                      <li>
                        <i className="far fa-comment"></i> 35 Feedback
                      </li>
                      <li>
                        <i className="fas fa-map-marker-alt"></i> Newyork, USA
                      </li>
                      <li>
                        <i className="far fa-money-bill-alt"></i> ₹
                        {doctor?.consultation_fee} per hour
                      </li>
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="doctor-action">
                    <button className="btn btn-white fav-btn">
                      <i className="far fa-bookmark"></i>
                    </button>

                    <Link href="/chat" className="btn btn-white msg-btn">
                      <i className="far fa-comment-alt"></i>
                    </Link>

                    <button className="btn btn-white call-btn">
                      <i className="fas fa-phone"></i>
                    </button>

                    <button className="btn btn-white call-btn">
                      <i className="fas fa-video"></i>
                    </button>
                  </div>

                  {/* Booking */}
                  <div className="clinic-booking">
                    <Link href="/booking" className="apt-btn">
                      Book Appointment
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Doctor Details Tab  */}
          <div className="card">
            <div className="card-body pt-0">
              {/* Tab menu  */}
              <nav className="user-tabs mb-4">
                <ul className="nav nav-tabs nav-tabs-bottom nav-justified">
                  <li className="nav-item">
                    <a
                      className="nav-link active"
                      href="#doc_overview"
                      data-bs-toggle="tab"
                    >
                      Overview
                    </a>
                  </li>

                  <li className="nav-item">
                    <a
                      className="nav-link"
                      href="#doc_locations"
                      data-bs-toggle="tab"
                    >
                      Locations
                    </a>
                  </li>

                  <li className="nav-item">
                    <a
                      className="nav-link"
                      href="#doc_reviews"
                      data-bs-toggle="tab"
                    >
                      Reviews
                    </a>
                  </li>

                  <li className="nav-item">
                    <a
                      className="nav-link"
                      href="#doc_business_hours"
                      data-bs-toggle="tab"
                    >
                      Business Hours
                    </a>
                  </li>
                </ul>
              </nav>
              {/* Tab content */}

              <div className="tab-content pt-0">
                {/* overview content */}

                <div
                  role="tabpanel"
                  id="doc_overview"
                  className="tab-pane fade show active"
                >
                  <div className="row">
                    <div className="col-md-12 col-lg-9">
                      {/* About details */}
                      <div className="widget about-widget">
                        <h4 className="widget-title">About Me</h4>
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing
                          elit, sed do eiusmod tempor incididunt ut labore et
                          dolore magna aliqua. Ut enim ad minim veniam, quis
                          nostrud exercitation ullamco laboris nisi ut aliquip
                          ex ea commodo consequat. Duis aute irure dolor in
                          reprehenderit in voluptate velit esse cillum dolore eu
                          fugiat nulla pariatur. Excepteur sint occaecat
                          cupidatat non proident, sunt in culpa qui officia
                          deserunt mollit anim id est laborum.
                        </p>
                      </div>{" "}
                      {/* /About details */}
                      {/* Education details */}
                      <div className="widget education-widget">
                        <h4 className="widget-title">Education</h4>

                        <div className="experience-box">
                          <ul className="experience-list">
                            <li>
                              <div className="experience-user">
                                <div className="before-circle"></div>
                              </div>

                              <div className="experience-content">
                                <div className="timeline-content">
                                  <Link href="#" className="name">
                                    American Dental Medical University
                                  </Link>
                                  <div>BDS</div>
                                  <span className="time">1998 - 2003</span>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div className="experience-user">
                                <div className="before-circle"></div>
                              </div>

                              <div className="experience-content">
                                <div className="timeline-content">
                                  <Link href="#" className="name">
                                    American Dental Medical University
                                  </Link>
                                  <div>MDS</div>
                                  <span className="time">2003 - 2005</span>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                      {/* /Education details */}
                      {/* Experience details */}
                      <div className="widget experience-widget">
                        <h4 className="widget-title">Work & Experience</h4>

                        <div className="experience-box">
                          <ul className="experience-list">
                            <li>
                              <div className="experience-user">
                                <div className="before-circle"></div>
                              </div>

                              <div className="experience-content">
                                <div className="timeline-content">
                                  <Link href="#" className="name">
                                    Glowing Smiles Family Dental Clinic
                                  </Link>
                                  <span className="time">
                                    {doctor?.experience} Years Experience
                                  </span>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div className="experience-user">
                                <div className="before-circle"></div>
                              </div>

                              <div className="experience-content">
                                <div className="timeline-content">
                                  <Link href="#" className="name">
                                    Comfort Care Dental Clinic
                                  </Link>
                                  <span className="time">
                                    2007 - 2010 (3 years)
                                  </span>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div className="experience-user">
                                <div className="before-circle"></div>
                              </div>

                              <div className="experience-content">
                                <div className="timeline-content">
                                  <Link href="#" className="name">
                                    Dream Smile Dental Practice
                                  </Link>
                                  <span className="time">
                                    2005 - 2007 (2 years)
                                  </span>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>{" "}
                      {/* /Experience details */}
                      {/* Award details */}
                      <div className="widget awards-widget">
                        <h4 className="widget-title">Awards</h4>

                        <div className="experience-box">
                          <ul className="experience-list">
                            <li>
                              <div className="experience-user">
                                <div className="before-circle"></div>
                              </div>

                              <div className="experience-content">
                                <div className="timeline-content">
                                  <p className="exp-year">July 2019</p>
                                  <h4 className="exp-title">
                                    Humanitarian Award
                                  </h4>
                                  <p>
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elit. Proin a ipsum tellus.
                                    Interdum et malesuada fames ac ante ipsum
                                    primis in faucibus.
                                  </p>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div className="experience-user">
                                <div className="before-circle"></div>
                              </div>

                              <div className="experience-content">
                                <div className="timeline-content">
                                  <p className="exp-year">March 2011</p>
                                  <h4 className="exp-title">
                                    Certificate for International Volunteer
                                    Service
                                  </h4>
                                  <p>
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elit. Proin a ipsum tellus.
                                    Interdum et malesuada fames ac ante ipsum
                                    primis in faucibus.
                                  </p>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div className="experience-user">
                                <div className="before-circle"></div>
                              </div>

                              <div className="experience-content">
                                <div className="timeline-content">
                                  <p className="exp-year">May 2008</p>
                                  <h4 className="exp-title">
                                    The Dental Professional of The Year Award
                                  </h4>
                                  <p>
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elit. Proin a ipsum tellus.
                                    Interdum et malesuada fames ac ante ipsum
                                    primis in faucibus.
                                  </p>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>{" "}
                      {/* /Award details */}
                      {/* service List */}
                      <div className="service-list">
                        <h4>Services</h4>

                        <ul className="clearfix">
                          <li>Tooth cleaning</li>
                          <li>Root Canal Therapy</li>
                          <li>Implants</li>
                          <li>Composite Bonding</li>
                          <li>Fissure Sealants</li>
                          <li>Surgical Extractions</li>
                        </ul>
                      </div>{" "}
                      {/* /service List */}
                      {/* Specialization List */}
                      <div className="service-list">
                        <h4>Specializations</h4>

                        <ul className="clearfix">
                          <li>Children Care</li>
                          <li>Dental Care</li>
                          <li>Oral and Maxillofacial Surgery</li>
                          <li>Orthodontist</li>
                          <li>Periodontist</li>
                          <li>Prosthodontics</li>
                        </ul>
                      </div>{" "}
                      {/* /Specialization List */}
                    </div>
                  </div>
                </div>
                {/* /overview content */}

                {/* Location content */}

                <div
                  role="tabpanel "
                  id="doc_locations"
                  className="tab-pane fade"
                >
                  {/* location list */}
                  <div className="location-list">
                    <div className="row">
                      {/* clinic content */}
                      <div className="col-md-6">
                        <div className="clinic-content">
                          <h4 className="clinic-name">
                            <Link href="#">Smile Cute Dental Care Center</Link>
                          </h4>

                          <p className="doc-speciality">
                            MDS - Periodontology and Oral Implantology, BDS
                          </p>

                          {/* Rating */}
                          <div className="rating">
                            <i className="fas fa-star filled"></i>
                            <i className="fas fa-star filled"></i>
                            <i className="fas fa-star filled"></i>
                            <i className="fas fa-star filled"></i>
                            <i className="fas fa-star"></i>
                            <span className="d-inline-block average-rating">
                              (4)
                            </span>
                          </div>

                          {/* Clinic Details */}
                          <div className="clinic-details mb-0">
                            <h5 className="clinic-direction">
                              <i className="fas fa-map-marker-alt"></i> 2286
                              Sundown Lane, Austin, Texas 78749, USA <br />
                              <span style={{ cursor: "pointer" }}>
                                Get Directions
                              </span>
                            </h5>

                            <ul>
                              {["01", "02", "03", "04"].map((num) => (
                                <li key={num}>
                                  <a
                                    href={`/assets/img/features/feature-${num}.jpg`}
                                    data-fancybox="gallery2"
                                  >
                                    <Image
                                      src={`/assets/img/features/feature-${num}.jpg`}
                                      alt="Feature Image"
                                      width={80}
                                      height={80}
                                    />
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                      {/* /clinic content */}

                      {/* clinic timing */}

                      <div className="col-md-4">
                        <div className="clinic-timing">
                          <div>
                            <p className="timings-days">
                              <span>Mon - Sat</span>
                            </p>
                            <p className="timings-times">
                              <span>10:00 AM - 2:00 PM</span>
                              <span>4:00 PM - 9:00 PM</span>
                            </p>
                          </div>

                          <div>
                            <p className="timings-days">
                              <span>Sun</span>
                            </p>
                            <p className="timings-times">
                              <span>10:00 AM - 2:00 PM</span>
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* /clinic timing */}
                      <div className="col-md-2">
                        <div className="consult-price">$250</div>
                      </div>
                    </div>
                  </div>
                  {/* /location list */}

                  {/* location list */}
                  <div className="location-list">
                    <div className="row">
                      {/* clinic content */}

                      <div className="col-md-6">
                        <div className="clinic-content">
                          <h4 className="clinic-name">
                            <Link href="#">The Family Dentistry Clinic</Link>
                          </h4>

                          <p className="doc-speciality">
                            MDS - Periodontology and Oral Implantology, BDS
                          </p>

                          {/* Rating */}
                          <div className="rating">
                            <i className="fas fa-star filled"></i>
                            <i className="fas fa-star filled"></i>
                            <i className="fas fa-star filled"></i>
                            <i className="fas fa-star filled"></i>
                            <i className="fas fa-star"></i>
                            <span className="d-inline-block average-rating">
                              (4)
                            </span>
                          </div>

                          {/* Clinic Details */}
                          <div className="clinic-details mb-0">
                            <p className="clinic-direction">
                              <i className="fas fa-map-marker-alt"></i> 2883
                              University Street, Seattle, Texas Washington,
                              98155
                              <br />
                              <span style={{ cursor: "pointer" }}>
                                Get Directions
                              </span>
                            </p>

                            <ul>
                              {["01", "02", "03", "04"].map((num) => (
                                <li key={num}>
                                  <a
                                    href={`/assets/img/features/feature-${num}.jpg`}
                                    data-fancybox="gallery2"
                                  >
                                    <Image
                                      src={`/assets/img/features/feature-${num}.jpg`}
                                      alt="Feature Image"
                                      width={80}
                                      height={80}
                                    />
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                      {/* /clinic content */}

                      {/* clinic timing */}
                      <div className="col-md-4">
                        <div className="clinic-timing">
                          <div>
                            <p className="timings-days">
                              <span>Tue - Fri</span>
                            </p>
                            <p className="timings-times">
                              <span>11:00 AM - 1:00 PM</span>
                              <span>6:00 PM - 11:00 PM</span>
                            </p>
                          </div>

                          <div>
                            <p className="timings-days">
                              <span>Sat - Sun</span>
                            </p>
                            <p className="timings-times">
                              <span>8:00 AM - 10:00 AM</span>
                              <span>3:00 PM - 7:00 PM</span>
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* /clinic timing */}
                      <div className="col-md-2">
                        <div className="consult-price">$350</div>
                      </div>
                    </div>
                  </div>
                  {/* /location list */}
                </div>
                {/* /Location content */}

                {/* reviews content */}

                <div role="tabpanel" id="doc_reviews" className="tab-pane fade">
                  {/* review listening */}
                  <div className="widget review-listing">
                    <ul className="comments-list">
                      {/* comments list */}
                      <li>
                        <div className="comment">
                          <Image
                            src="/assets/img/patients/patient.jpg"
                            alt="User Image"
                            width={50}
                            height={50}
                            className="avatar avatar-sm rounded-circle"
                          />

                          <div className="comment-body">
                            <div className="meta-data">
                              <span className="comment-author">
                                Richard Wilson
                              </span>
                              <span className="comment-date">
                                Reviewed 2 Days ago
                              </span>

                              <div className="review-count rating">
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            <p className="recommended">
                              <i className="far fa-thumbs-up"></i> I recommend
                              the doctor
                            </p>

                            <p className="comment-content">
                              Lorem ipsum dolor sit amet, consectetur
                              adipisicing elit, sed do eiusmod tempor incididunt
                              ut labore et dolore magna aliqua. Ut enim ad minim
                              veniam, quis nostrud exercitation. Curabitur non
                              nulla sit amet nisl tempus
                            </p>

                            <div className="comment-reply">
                              <Link href="#" className="comment-btn">
                                <i className="fas fa-reply"></i> Reply
                              </Link>

                              <p className="recommend-btn">
                                <span>Recommend?</span>

                                <Link href="#" className="like-btn">
                                  <i className="far fa-thumbs-up"></i> Yes
                                </Link>

                                <Link href="#" className="dislike-btn">
                                  <i className="far fa-thumbs-down"></i> No
                                </Link>
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Reply Section */}
                        <ul className="comments-reply">
                          <li>
                            <div className="comment">
                              <Image
                                src="/assets/img/patients/patient1.jpg"
                                alt="User Image"
                                width={50}
                                height={50}
                                className="avatar avatar-sm rounded-circle"
                              />

                              <div className="comment-body">
                                <div className="meta-data">
                                  <span className="comment-author">
                                    Charlene Reed
                                  </span>
                                  <span className="comment-date">
                                    Reviewed 3 Days ago
                                  </span>

                                  <div className="review-count rating">
                                    <i className="fas fa-star filled"></i>
                                    <i className="fas fa-star filled"></i>
                                    <i className="fas fa-star filled"></i>
                                    <i className="fas fa-star filled"></i>
                                    <i className="fas fa-star"></i>
                                  </div>
                                </div>

                                <p className="comment-content">
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipisicing elit, sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam. Curabitur non nulla
                                  sit amet nisl tempus
                                </p>

                                <div className="comment-reply">
                                  <Link href="#" className="comment-btn">
                                    <i className="fas fa-reply"></i> Reply
                                  </Link>

                                  <p className="recommend-btn">
                                    <span>Recommend?</span>

                                    <Link href="#" className="like-btn">
                                      <i className="far fa-thumbs-up"></i> Yes
                                    </Link>

                                    <Link href="#" className="dislike-btn">
                                      <i className="far fa-thumbs-down"></i> No
                                    </Link>
                                  </p>
                                </div>
                              </div>
                            </div>
                          </li>
                        </ul>
                        {/* Comment Reply */}
                      </li>
                      {/* /comments list */}

                      {/* comment list */}
                      <li>
                        <div className="comment">
                          <Image
                            src="/assets/img/patients/patient2.jpg"
                            alt="User Image"
                            width={50}
                            height={50}
                            className="avatar avatar-sm rounded-circle"
                          />

                          <div className="comment-body">
                            <div className="meta-data">
                              <span className="comment-author">
                                Travis Trimble
                              </span>
                              <span className="comment-date">
                                Reviewed 4 Days ago
                              </span>

                              <div className="review-count rating">
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star filled"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            <p className="comment-content">
                              Lorem ipsum dolor sit amet, consectetur
                              adipisicing elit, sed do eiusmod tempor incididunt
                              ut labore et dolore magna aliqua. Ut enim ad minim
                              veniam, quis nostrud exercitation. Curabitur non
                              nulla sit amet nisl tempus
                            </p>

                            <div className="comment-reply">
                              <Link href="#" className="comment-btn">
                                <i className="fas fa-reply"></i> Reply
                              </Link>

                              <p className="recommend-btn">
                                <span>Recommend?</span>

                                <Link href="#" className="like-btn">
                                  <i className="far fa-thumbs-up"></i> Yes
                                </Link>

                                <Link href="#" className="dislike-btn">
                                  <i className="far fa-thumbs-down"></i> No
                                </Link>
                              </p>
                            </div>
                          </div>
                        </div>
                      </li>
                      {/* /comment list */}
                    </ul>

                    {/* show all */}
                    <div className="all-feedback text-center">
                      <Link href="#" className="btn btn-primary btn-sm">
                        Show all feedback <strong>(167)</strong>
                      </Link>
                    </div>
                    {/* /show all */}
                  </div>
                  {/* /review listening */}

                  {/* write review */}

                  <div className="write-review">
                    <h4>
                      Write a review for <strong>Dr. Darren Elder</strong>
                    </h4>

                    <form>
                      {/* Rating */}
                      <div className="form-group">
                        <label>Review</label>
                        <div className="star-rating">
                          {[5, 4, 3, 2, 1].map((star) => (
                            <span key={star}>
                              <input
                                id={`star-${star}`}
                                type="radio"
                                name="rating"
                                value={`star-${star}`}
                              />
                              <label
                                htmlFor={`star-${star}`}
                                title={`${star} stars`}
                              >
                                <i className="active fa fa-star"></i>
                              </label>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Title */}
                      <div className="form-group">
                        <label>Title of your review</label>
                        <input
                          className="form-control"
                          type="text"
                          placeholder="If you could say it in one sentence, what would you say?"
                        />
                      </div>

                      {/* Description */}
                      <div className="form-group">
                        <label>Your review</label>
                        <textarea
                          id="review_desc"
                          maxLength={100}
                          className="form-control"
                          onChange={handleChange}
                        ></textarea>

                        <div className="d-flex justify-content-between mt-3">
                          <small className="text-muted">
                            <span>{charsLeft}</span> characters remaining
                          </small>
                        </div>
                      </div>

                      <hr />

                      {/* Terms */}
                      <div className="form-group">
                        <div className="terms-accept">
                          <div className="custom-checkbox">
                            <input type="checkbox" id="terms_accept" />
                            <label htmlFor="terms_accept">
                              I have read and accept{" "}
                              <Link href="#">Terms & Conditions</Link>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Submit */}
                      <div className="submit-section">
                        <button
                          type="submit"
                          className="btn btn-primary submit-btn"
                        >
                          Add Review
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
                {/* /reviews content */}

                {/* business hours content */}
                <div
                  role="tabpanel"
                  id="doc_business_hours"
                  className="tab-pane fade"
                >
                  <div className="row">
                    <div className="col-md-6 offset-md-3">
                      {/* business hours widget */}

                      <div className="widget business-widget">
                        <div className="widget-content">
                          <div className="listing-hours">
                            {/* Today */}
                            <div className="listing-day current">
                              <div className="day">
                                Today <span>5 Nov 2019</span>
                              </div>
                              <div className="time-items">
                                <span className="open-status">
                                  <span className="badge bg-success-light">
                                    Open Now
                                  </span>
                                </span>
                                <span className="time">
                                  07:00 AM - 09:00 PM
                                </span>
                              </div>
                            </div>

                            {/* Week Days */}
                            {[
                              "Monday",
                              "Tuesday",
                              "Wednesday",
                              "Thursday",
                              "Friday",
                              "Saturday",
                            ].map((day) => (
                              <div className="listing-day" key={day}>
                                <div className="day">{day}</div>
                                <div className="time-items">
                                  <span className="time">
                                    07:00 AM - 09:00 PM
                                  </span>
                                </div>
                              </div>
                            ))}

                            {/* Sunday Closed */}
                            <div className="listing-day closed">
                              <div className="day">Sunday</div>
                              <div className="time-items">
                                <span className="time">
                                  <span className="badge bg-danger-light">
                                    Closed
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* /business hours widget */}
                    </div>
                  </div>
                </div>
                {/* /business hours content */}
              </div>
            </div>
          </div>
          {/* doctors details tab */}
        </div>
      </div>
    </>
  );
}
