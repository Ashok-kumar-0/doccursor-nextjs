"use client";

import Link from "next/link";

interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  availability: string;
  favorite?: boolean;
}

export default function DoctorCard({ id, name, specialty, experience, rating, availability, favorite }: DoctorCardProps) {
  const initials = name.split(" ").map((s) => s[0]).join("");
  return (
    <Link
      href={`/patient/doctors/${id}`}
      className="group block rounded-2xl border border-[#eef2f6] bg-white p-3 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0b3b5c] to-[#2a7aaa] text-white text-lg font-bold shadow-sm">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors">{name}</p>
              <p className="text-xs text-[#0b3b5c] font-medium">{specialty}</p>
              <p className="text-[10px] text-[#6b7f94] mt-0.5">{experience} experience</p>
            </div>
            {favorite && <span className="text-sm flex-shrink-0">⭐</span>}
          </div>
          <div className="flex items-center gap-3 mt-2 pt-2 border-t border-[#f0f4f9]">
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-amber-500">★</span>
              <span className="text-[10px] font-medium text-[#1a2a3a]">{rating.toFixed(1)}</span>
            </div>
            <span className="text-[10px] text-[#6b7f94]">·</span>
            <div className="flex items-center gap-1">
              <span className={`h-1.5 w-1.5 rounded-full ${availability === "Available" ? "bg-emerald-400" : "bg-amber-400"}`} />
              <span className="text-[10px] text-[#6b7f94]">{availability}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#f0f4f9]">
        <span className="flex-1 text-center rounded-lg bg-[#f0f4f9] py-1.5 text-[10px] font-medium text-[#0b3b5c] hover:bg-[#e8f0fe] transition-colors">
          View Profile
        </span>
        <span className="flex-1 text-center rounded-lg bg-[#f0f4f9] py-1.5 text-[10px] font-medium text-[#0b3b5c] hover:bg-[#e8f0fe] transition-colors">
          Message
        </span>
        <span className="flex-1 text-center rounded-lg bg-[#0b3b5c] py-1.5 text-[10px] font-medium text-white hover:bg-[#0e4a6e] transition-colors">
          Book
        </span>
      </div>
    </Link>
  );
}
