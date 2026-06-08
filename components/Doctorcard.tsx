import Link from 'next/link'

export interface Doctor {
  id: number
  name: string
  image: string
  speciality: string
  rating: number
  reviewCount: number
  location: string
  availability: string
  priceMin: number
  priceMax: number
  verified?: boolean
}

interface DoctorCardProps {
  doctor: Doctor
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i < doctor.rating)

  return (
    <div className="profile-widget">
      <div className="doc-img">
        <Link href={`/doctor/${doctor.id}`}>
          <img
            src={doctor.image}
            alt={doctor.name}
            onError={(e) => {
              const t = e.target as HTMLImageElement
              t.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=20c0f3&color=fff&size=220`
            }}
          />
        </Link>
        <a href="#" className="fav-btn" aria-label="Bookmark">
          <i className="far fa-bookmark" />
        </a>``
      </div>

      <div className="pro-content">
        <h3 className="title">
          <Link href={`/doctor/${doctor.id}`}>{doctor.name}</Link>
          {doctor.verified && (
            <i className="fas fa-check-circle verified" title="Verified" />
          )}
        </h3>
        <p className="speciality">{doctor.speciality}</p>

        <div className="rating">
          {stars.map((filled, i) => (
            <i key={i} className={`fas fa-star${filled ? ' filled' : ''}`} />
          ))}
          <span className="d-inline-block average-rating">({doctor.reviewCount})</span>
        </div>

        <ul className="available-info">
          <li>
            <i className="fas fa-map-marker-alt" />
            {doctor.location}
          </li>
          <li>
            <i className="far fa-clock" />
            {doctor.availability}
          </li>
          <li>
            <i className="far fa-money-bill-alt" />
            ${doctor.priceMin} - ${doctor.priceMax}
          </li>
        </ul>

        <div className="row row-sm">
          <div className="col-6">
            <Link href={`/doctor/${doctor.id}`} className="btn view-btn">
              View Profile
            </Link>
          </div>
          <div className="col-6">
            <Link href={`/booking?doctor=${doctor.id}`} className="btn book-btn">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}