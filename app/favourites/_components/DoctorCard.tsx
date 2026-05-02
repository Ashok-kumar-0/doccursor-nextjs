"use client";
import Image from "next/image";
import Link from "next/link";

type Doctor = {
  id: number;
  name: string;
  image: string;
  speciality: string;
  rating: number;
  reviews: number;
  location: string;
  availability: string;
  fees: string;
  verified: boolean;
};

type Props = {
  doctor: Doctor;
};

export default function DoctorCard({ doctor }: Props) {
  return (
    <div className="col-md-6 col-lg-4 col-xl-3">
      <div className="profile-widget">
        <div className="doc-img">
          <Link href="/doctor-profile">
            <Image
              className="img-fluid"
              alt={doctor.name}
              height={158}
              width={237}
              src={doctor.image}
            />
          </Link>

          <Link href="#" className="fav-btn">
            <i className="far fa-bookmark"></i>
          </Link>
        </div>

        <div className="pro-content">
          <h3 className="title">
            <Link href="/doctor-profile">{doctor.name}</Link>
            {doctor.verified && (
              <i className="fas fa-check-circle verified"></i>
            )}
          </h3>

          <p className="speciality">{doctor.speciality}</p>

          <div className="rating">
            {[...Array(5)].map((_, i) => (
              <i
                key={i}
                className={`fas fa-star ${
                  i < doctor.rating ? "filled" : ""
                }`}
              ></i>
            ))}
            <span className="d-inline-block average-rating">
              ({doctor.reviews})
            </span>
          </div>

          <ul className="available-info">
            <li>
              <i className="fas fa-map-marker-alt"></i> {doctor.location}
            </li>
            <li>
              <i className="far fa-clock"></i> {doctor.availability}
            </li>
            <li>
              <i className="far fa-money-bill-alt"></i> {doctor.fees}
            </li>
          </ul>

          <div className="row row-sm">
            <div className="col-6">
              <Link href="/doctor-profile" className="btn view-btn">
                View Profile
              </Link>
            </div>
            <div className="col-6">
              <Link href="/booking" className="btn book-btn">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}