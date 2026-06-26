import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../../../utils/cn";
import { priorityClasses } from "./appointmentStyles";
import type { AppointmentPriority } from "../types";

export function PriorityBadge({ priority }: { priority: AppointmentPriority }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-semibold ring-1 ring-inset", priorityClasses[priority])}>
      <FontAwesomeIcon icon={faCircleExclamation} className="h-3 w-3" />
      {priority}
    </span>
  );
}