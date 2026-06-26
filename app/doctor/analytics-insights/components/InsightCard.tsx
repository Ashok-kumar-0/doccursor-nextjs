"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { cn } from "../../../../utils/cn";
import { toneClasses } from "./analyticsStyles";

export function InsightCard({
  title,
  detail,
  tone,
}: {
  title: string;
  detail: string;
  tone: keyof typeof toneClasses;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.22 }}
      className={cn("rounded-xl p-3 ring-1 ring-inset", toneClasses[tone])}
    >
      <p className="text-sm font-semibold">
        <FontAwesomeIcon icon={faCircleInfo} className="mr-2 h-3.5 w-3.5" />
        {title}
      </p>
      <p className="mt-2 text-xs leading-5 opacity-80">{detail}</p>
    </motion.div>
  );
}
