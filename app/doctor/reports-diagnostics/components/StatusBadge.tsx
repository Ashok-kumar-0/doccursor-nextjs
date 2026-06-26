import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../../../utils/cn";
import { statusClasses } from "./reportStyles";
import type { ReportStatus } from "../types";

export function StatusBadge({ status }: { status: ReportStatus }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-semibold ring-1 ring-inset", statusClasses[status])}>
      <FontAwesomeIcon icon={faCircleCheck} className="h-3 w-3" />
      {status}
    </span>
  );
}