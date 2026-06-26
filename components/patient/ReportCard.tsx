"use client";

interface ReportCardProps {
  type: string;
  date: string;
  status: "ready" | "pending" | "reviewed";
  summary: string;
  doctor: string;
}

const statusStyles: Record<string, string> = {
  ready: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  reviewed: "bg-blue-100 text-blue-700",
};

export default function ReportCard({ type, date, status, summary, doctor }: ReportCardProps) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-[#eef2f6] bg-white p-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#f0f4f9] text-lg">
         <i className={`text-[20px] fa-regular fa-file-lines`}></i>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-[#1a2a3a]">{type}</p>
            <p className="text-xs text-[#6b7f94] mt-0.5">{date} · {doctor}</p>
          </div>
          <span className={`flex-shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${statusStyles[status]}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
        <p className="mt-2 text-xs text-[#6b7f94] leading-relaxed line-clamp-2">{summary}</p>
      </div>
    </div>
  );
}
