// "use client";

// import Link from "next/link";

// interface PrescriptionCardProps {
//   id: string;
//   doctor: string;
//   issueDate: string;
//   duration: string;
//   medicationCount: number;
//   status: "active" | "completed" | "expired";
//   purpose?: string;
// }

// const statusStyles: Record<string, string> = {
//   active: "bg-emerald-100 text-emerald-700 border-emerald-200",
//   completed: "bg-blue-100 text-blue-700 border-blue-200",
//   expired: "bg-slate-100 text-slate-600 border-slate-200",
// };

// export default function PrescriptionCard({
//   id,
//   doctor,
//   issueDate,
//   duration,
//   medicationCount,
//   status,
//   purpose,
// }: PrescriptionCardProps) {
//   return (
//     <Link
//       href={`/patient/prescriptions/${id}`}
//       className="group block rounded-2xl border border-border bg-card p-5 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
//     >
//       <div className="flex items-start justify-between mb-3">
//         <div className="flex items-center gap-3">
//           <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-surface-subtle text-lg group-hover:bg-surface-hover transition-colors">
//             💊
//           </span>
//           <div>
//             <p className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">
//               Prescription
//             </p>
//             {purpose && <p className="text-xs text-text-muted">{purpose}</p>}
//           </div>
//         </div>
//         <span className={`flex-shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${statusStyles[status]}`}>
//           {status}
//         </span>
//       </div>

//       <div className="grid grid-cols-3 gap-3 mb-3">
//         <div>
//           <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Doctor</p>
//           <p className="text-xs font-medium text-text-primary truncate">{doctor}</p>
//         </div>
//         <div>
//           <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Issued</p>
//           <p className="text-xs font-medium text-text-primary">{issueDate}</p>
//         </div>
//         <div>
//           <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">Duration</p>
//           <p className="text-xs font-medium text-text-primary">{duration}</p>
//         </div>
//       </div>

//       <div className="flex items-center justify-between pt-2 border-t border-surface-subtle">
//         <span className="text-xs font-semibold text-primary">{medicationCount} medication{medicationCount !== 1 ? "s" : ""}</span>
//         <span className="text-xs text-text-muted group-hover:text-primary transition-colors">View details →</span>
//       </div>
//     </Link>
//   );
// }

"use client";

import Link from "next/link";
import { CalendarDays, ChevronRight, FileText, Hospital } from "lucide-react";
import type { PrescriptionSummary } from "@/services/prescriptions";

interface PrescriptionCardProps {
  prescription: PrescriptionSummary;
}

export default function PrescriptionCard({
  prescription,
}: PrescriptionCardProps) {
  const date = prescription.issue_date
    ? new Date(`${prescription.issue_date}T00:00:00`)
    : null;

  const formattedDate =
    date && !Number.isNaN(date.getTime())
      ? new Intl.DateTimeFormat("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }).format(date)
      : "Date unavailable";

  return (
    <Link
      href={`/patient/prescriptions/${prescription.id}`}
      className="group flex min-w-0 items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:p-5"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface-subtle">
        {prescription.facility_logo_url ? (
          // A plain img supports remote logos without additional Next image config.
          <img
            src={prescription.facility_logo_url}
            alt=""
            className="h-full w-full object-contain p-1"
            loading="lazy"
          />
        ) : (
          <FileText className="h-5 w-5 text-primary" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-text-primary sm:text-base">
          {prescription.doctor_name || "Doctor"}
        </p>

        <div className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-text-secondary">
          <Hospital className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            {prescription.facility_name || "Healthcare facility"}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-text-muted">
          <CalendarDays className="h-3.5 w-3.5 shrink-0" />
          <span>Issued {formattedDate}</span>
        </div>
      </div>

      <ChevronRight className="h-5 w-5 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
    </Link>
  );
}
