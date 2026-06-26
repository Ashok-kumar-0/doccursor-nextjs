import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";

export function ScheduleEmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] px-4 py-8 text-center">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]">
        <FontAwesomeIcon icon={faCalendarDays} className="h-4 w-4" />
      </div>
      <p className="text-sm font-semibold text-[#0F172A]">{title}</p>
      <p className="mt-1 text-xs leading-5 text-[#64748B]">{description}</p>
    </div>
  );
}