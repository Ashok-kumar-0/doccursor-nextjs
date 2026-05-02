"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";

export default function SpecialitiesSlider() {
    return (
        <section className="section section-specialities">
            <div className="container-fluid">
                <div className="section-header text-center">
                    <h2>Clinic and Specialities</h2>
                    <p className="sub-title">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua.
                    </p>
                </div>

                <div className="row justify-content-center">
                    <div className="col-md-9">
                        {/* ✅ Swiper Slider */}
                        <Swiper
                            slidesPerView={6}
                            spaceBetween={20}
                            loop={true}
                            loopAdditionalSlides={6} // 🔥 important for smooth looping
                            speed={3000} // smooth movement
                            pagination={{ clickable: true }}
                            autoplay={{
                                delay: 0,
                                disableOnInteraction: false,
                            }}
                            breakpoints={{
                                0: { slidesPerView: 2 }, // below 425
                                425: { slidesPerView: 2.5 }, // 425px
                                768: { slidesPerView: 3 }, // tablet
                                1024: { slidesPerView: 4 }, // small desktop
                                1440: { slidesPerView: 5 },
                            }}
                            className="specialities-slider"
                        >
                            {/* Slide */}
                            <SwiperSlide>
                                <div className="speicality-item text-center">
                                    <div className="speicality-img">
                                        <Image height={64} width={64}
                                            src="/assets/img/specialities/specialities-01.png"
                                            className="img-fluid"
                                            alt="Speciality"
                                        />
                                        <span>
                                            <i className="fa fa-circle"></i>
                                        </span>
                                    </div>
                                    <p>Urology</p>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide>
                                <div className="speicality-item text-center">
                                    <div className="speicality-img">
                                        <Image height={64} width={64}
                                            src="/assets/img/specialities/specialities-02.png"
                                            className="img-fluid"
                                            alt="Speciality"
                                        />
                                        <span>
                                            <i className="fa fa-circle"></i>
                                        </span>
                                    </div>
                                    <p>Neurology</p>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide>
                                <div className="speicality-item text-center">
                                    <div className="speicality-img">
                                        <Image height={64} width={64}
                                            src="/assets/img/specialities/specialities-03.png"
                                            className="img-fluid"
                                            alt="Speciality"
                                        />
                                        <span>
                                            <i className="fa fa-circle"></i>
                                        </span>
                                    </div>
                                    <p>Orthopedic</p>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide>
                                <div className="speicality-item text-center">
                                    <div className="speicality-img">
                                        <Image height={64} width={64}
                                            src="/assets/img/specialities/specialities-04.png"
                                            className="img-fluid"
                                            alt="Speciality"
                                        />
                                        <span>
                                            <i className="fa fa-circle"></i>
                                        </span>
                                    </div>
                                    <p>Cardiologist</p>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide>
                                <div className="speicality-item text-center">
                                    <div className="speicality-img">
                                        <Image height={64} width={64}
                                            src="/assets/img/specialities/specialities-05.png"
                                            className="img-fluid"
                                            alt="Speciality"
                                        />
                                        <span>
                                            <i className="fa fa-circle"></i>
                                        </span>
                                    </div>
                                    <p>Dentist</p>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                        {/* /Swiper */}
                    </div>
                </div>
            </div>
        </section>
    );
}
