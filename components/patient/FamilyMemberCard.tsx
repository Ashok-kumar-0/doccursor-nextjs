"use client";

import Link from "next/link";

interface FamilyMemberCardProps {
  id: string;
  name: string;
  relationship: string;
  age: number;
  bloodGroup: string;
  healthSummary: string;
}

export default function FamilyMemberCard({ id, name, relationship, age, bloodGroup, healthSummary }: FamilyMemberCardProps) {
  const initials = name.split(" ").map((s) => s[0]).join("");
  return (
    <Link
      href={`/patient/family/${id}`}
      className="group block rounded-2xl border border-[#eef2f6] bg-white p-5 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0b3b5c] to-[#2a7aaa] text-white text-lg font-bold shadow-sm">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-semibold text-[#1a2a3a] group-hover:text-[#0b3b5c] transition-colors">{name}</p>
              <p className="text-xs text-[#0b3b5c] font-medium">{relationship}</p>
            </div>
            <span className="text-[10px] font-medium text-[#6b7f94]">{age} yrs · {bloodGroup}</span>
          </div>
          <p className="text-xs text-[#6b7f94] mt-2 line-clamp-2">{healthSummary}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#f0f4f9]">
        <span className="flex-1 text-center rounded-lg bg-[#f0f4f9] py-1.5 text-[10px] font-medium text-[#0b3b5c] hover:bg-[#e8f0fe] transition-colors">
          View Profile
        </span>
        <span className="flex-1 text-center rounded-lg bg-[#f0f4f9] py-1.5 text-[10px] font-medium text-[#0b3b5c] hover:bg-[#e8f0fe] transition-colors">
          Appointments
        </span>
      </div>
    </Link>
  );
}
