"use client";

interface MedicationTimelineProps {
  schedule: { time: string; label: string; medications: { name: string; dosage: string; taken: boolean }[] }[];
}

export default function MedicationTimeline({ schedule }: MedicationTimelineProps) {
  return (
    <div className="space-y-0">
      {schedule.map((block, idx) => (
        <div key={idx} className="relative flex gap-4 pb-5 last:pb-0">
          {idx < schedule.length - 1 && (
            <div className="absolute left-[15px] top-8 bottom-0 w-0.5 bg-gradient-to-b from-[#0b3b5c] to-[#d0dbe8]" />
          )}
          <div className="relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#0b3b5c] text-white text-[10px] font-bold">
            {block.time}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-[#1a2a3a] mb-2">{block.label}</p>
            <div className="space-y-2">
              {block.medications.map((med) => (
                <div
                  key={med.name}
                  className={`flex items-center gap-3 rounded-lg border p-2.5 ${
                    med.taken
                      ? "border-emerald-200 bg-emerald-50/40"
                      : "border-[#eef2f6] bg-white"
                  }`}
                >
                  <div className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg ${
                    med.taken ? "bg-emerald-100" : "bg-[#f0f4f9]"
                  } text-xs`}>
                    <i className={`text-lg ${med.taken ? "fa-solid fa-check" : "fa-solid fa-capsules"}`}></i>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-semibold ${med.taken ? "text-emerald-700 line-through" : "text-[#1a2a3a]"}`}>
                      {med.name}
                    </p>
                    <p className="text-[10px] text-[#6b7f94]">{med.dosage}</p>
                  </div>
                  {!med.taken && (
                    <button className="rounded-md bg-[#0b3b5c] px-2.5 py-1 text-[10px] font-medium text-white hover:bg-[#0e4a6e] transition-colors">
                      Take
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
