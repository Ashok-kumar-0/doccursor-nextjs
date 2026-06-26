import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { ReactNode } from "react";

type SectionTitleProps = {
  icon: IconDefinition;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function SectionTitle({ icon, title, description, action }: SectionTitleProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex h-8 w-8 flex-none items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB]">
          <FontAwesomeIcon icon={icon} className="h-3.5 w-3.5" />
        </div>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold tracking-tight text-[#0F172A]">{title}</h2>
          {description ? <p className="mt-1 text-xs leading-5 text-[#64748B]">{description}</p> : null}
        </div>
      </div>
      {action ? <div className="flex-none">{action}</div> : null}
    </div>
  );
}