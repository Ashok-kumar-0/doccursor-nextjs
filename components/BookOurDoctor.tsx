"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";


export default function BookOurDoctor() {

  const doctors = [
    {
      name: "Ruby Perrin",
      image: "/assets/img/doctors/doctor-01.jpg",
      speciality: "MDS - Periodontology and Oral Implantology, BDS",
      rating: 5,
      reviews: 17,
      location: "Florida, USA",
      price: "$300 - $1000"
    },
    {
      name: "Darren Elder",
      image: "/assets/img/doctors/doctor-02.jpg",
      speciality: "BDS, MDS - Oral & Maxillofacial Surgery",
      rating: 4,
      reviews: 35,
      location: "Newyork, USA",
      price: "$50 - $300"
    },
    {
      name: "Deborah Angel",
      image: "/assets/img/doctors/doctor-03.jpg",
      speciality: "MBBS, MD - General Medicine, DNB - Cardiology",
      rating: 4,
      reviews: 27,
      location: "Georgia, USA",
      price: "$100 - $400"
    },
    {
      name: "Sofia Brient",
      image: "/assets/img/doctors/doctor-04.jpg",
      speciality: "MBBS, MS - General Surgery, MCh - Urology",
      rating: 4,
      reviews: 4,
      location: "Louisiana, USA",
      price: "$150 - $250"
    },
    {
      name: "Marvin Campbell",
      image: "/assets/img/doctors/doctor-05.jpg",
      speciality: "MBBS, MD - Ophthalmology, DNB - Ophthalmology",
      rating: 4,
      reviews: 66,
      location: "Michigan, USA",
      price: "$50 - $700"
    },
    {
      name: "Katharine Berthold",
      image: "/assets/img/doctors/doctor-06.jpg",
      speciality: "MS - Orthopaedics, MBBS, M.Ch - Orthopaedics",
      rating: 4,
      reviews: 52,
      location: "Texas, USA",
      price: "$100 - $500"
    },
    {
      name: "Linda Tobin",
      image: "/assets/img/doctors/doctor-07.jpg",
      speciality: "MBBS, MD - General Medicine, DM - Neurology",
      rating: 4,
      reviews: 43,
      location: "Kansas, USA",
      price: "$100 - $1000"
    },
    {
      name: "Paul Richard",
      image: "/assets/img/doctors/doctor-08.jpg",
      speciality: "MBBS, MD - Dermatology , Venereology & Lepros",
      rating: 4,
      reviews: 49,
      location: "California, USA",
      price: "$100 - $400"
    }
  ];

  return (
    <section className="section section-doctor">
      <div className="container-fluid">
        <div className="row">

          {/* LEFT CONTENT */}
          <div className="col-lg-4">
            <div className="section-header">
              <h2>Book Our Doctor</h2>
              <p>Lorem Ipsum is simply dummy text</p>
            </div>

            <div className="about-content">
              <p>
                It is a long established fact that a reader will be distracted.
              </p>
              <a href="#">Read More..</a>
            </div>
          </div>

          {/* RIGHT SLIDER */}
          <div className="col-lg-8">
            <div className="doctor-slider slider">

              <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={20}
                loop={true}
                autoplay={{ delay: 2500 }}
                // pagination={{ clickable: true }}
                breakpoints={{
                  0: { slidesPerView: 1 },
                  425: { slidesPerView: 1.2 },
                  768: { slidesPerView: 2.5 },
                  1024: { slidesPerView: 2.2 },
                  1440: { slidesPerView: 3.2 }
                }}
              >

                {doctors.map((doc, index) => (
                  <SwiperSlide key={index}>
                    <div className="profile-widget">
                      
                      <div className="doc-img">
                        <a href="#">
                          <Image height={205} width={308}
                            className="img-fluid"
                            alt={doc.name}
                            src={doc.image}
                          />
                        </a>
                        <a href="#" className="fav-btn">
                          <i className="far fa-bookmark"></i>
                        </a>
                      </div>

                      <div className="pro-content">
                        <h3 className="title">
                          <a href="#">{doc.name}</a>
                          <i className="fas fa-check-circle verified"></i>
                        </h3>

                        <p className="speciality">{doc.speciality}</p>

                        <div className="rating">
                          {[...Array(5)].map((_, i) => (
                            <i
                              key={i}
                              className={`fas fa-star ${
                                i < doc.rating ? "filled" : ""
                              }`}
                            ></i>
                          ))}
                          <span className="d-inline-block average-rating">
                            ({doc.reviews})
                          </span>
                        </div>

                        <ul className="available-info">
                          <li>
                            <i className="fas fa-map-marker-alt"></i>{" "}
                            {doc.location}
                          </li>
                          <li>
                            <i className="far fa-clock"></i> Available on Fri, 22 Mar
                          </li>
                          <li>
                            <i className="far fa-money-bill-alt"></i>{" "}
                            {doc.price}
                          </li>
                        </ul>

                        <div className="row row-sm">
                          <div className="col-6">
                            <a href="#" className="btn view-btn">
                              View Profile
                            </a>
                          </div>
                          <div className="col-6">
                            <a href="#" className="btn book-btn">
                              Book Now
                            </a>
                          </div>
                        </div>

                      </div>
                    </div>
                  </SwiperSlide>
                ))}

              </Swiper>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}