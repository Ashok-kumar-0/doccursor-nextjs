"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
export default function FeaturesSection() {

  const features = [
    {
      title: "Patient Ward",
      image: "/assets/img/features/feature-01.jpg"
    },
    {
      title: "Test Room",
      image: "/assets/img/features/feature-02.jpg"
    },
    {
      title: "ICU",
      image: "/assets/img/features/feature-03.jpg"
    },
    {
      title: "Laboratory",
      image: "/assets/img/features/feature-04.jpg"
    },
    {
      title: "Operation",
      image: "/assets/img/features/feature-05.jpg"
    },
    {
      title: "Medical",
      image: "/assets/img/features/feature-06.jpg"
    }
  ];

  return (
    <section className="section section-features">
      <div className="container-fluid">
        <div className="row">

          {/* LEFT IMAGE */}
          <div className="col-md-5 features-img">
            <Image
              src="/assets/img/features/feature.png" width={421} height={376}
              className="img-fluid"
              alt="Feature"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="col-md-7">
            <div className="section-header">
              <h2 className="mt-2">Availabe Features in Our Clinic</h2>
              <p>
                It is a long established fact that a reader will be distracted by the readable content.
              </p>
            </div>

            <div className="features-slider slider">

              <Swiper
                modules={[Autoplay]}
                spaceBetween={20}
                loop={true}
                autoplay={{ delay: 2000 }}
                breakpoints={{
                  0: { slidesPerView: 2 },
                  576: { slidesPerView: 3 },
                  768: { slidesPerView: 4 },
                  1024: { slidesPerView: 5 }
                }}
              >

                {features.map((item, index) => (
                  <SwiperSlide key={index}>
                    <div className="feature-item text-center">
                      <Image  width={138} height={138}
                        src={item.image}
                        className="img-fluid"
                        alt={item.title}
                      />
                      <p>{item.title}</p>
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