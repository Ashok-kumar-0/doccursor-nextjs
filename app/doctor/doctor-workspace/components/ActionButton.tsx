"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { cn } from "../../../../utils/cn";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { ReactNode } from "react";

type ActionButtonProps = {
  children: ReactNode;
  icon?: IconDefinition;
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
};

const variants = {
  primary:
    "border-[#2563EB] bg-[#2563EB] rounded-xl text-white shadow-[0_8px_20px_rgba(37,99,235,0.20)] hover:bg-[#1D4ED8]",
  secondary:
    "border-[#E2E8F0] bg-white text-[#0F172A] shadow-sm hover:border-slate-300 hover:bg-slate-50",
  ghost:
    "border-transparent bg-transparent text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A]",
};

export function ActionButton({
  children,
  icon,
  variant = "secondary",
  type = "button",
  onClick,
  className,
}: ActionButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
        variants[variant],
        className
      )}
    >
      {icon ? (
        <FontAwesomeIcon icon={icon} className="h-3.5 w-3.5" />
      ) : null}

      {children}
    </motion.button>
  );
}