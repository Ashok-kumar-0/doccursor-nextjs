import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../../../utils/cn";
import { priorityClasses } from "./reportStyles";
import type { ReportPriority } from "../types";

export function PriorityBadge({ priority }: { priority: ReportPriority }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-semibold ring-1 ring-inset", priorityClasses[priority])}>
      <FontAwesomeIcon icon={faCircleExclamation} className="h-3 w-3" />
      {priority}
    </span>
  );
}