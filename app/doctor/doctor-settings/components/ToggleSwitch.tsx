"use client";

import { motion } from "framer-motion";

export function ToggleSwitch({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)} style={{borderRadius: "50px"}}
      className={checked ? "flex h-6 w-11 items-center rounded-full bg-[#2563EB] p-0.5" : "flex h-6 w-11 items-center rounded-full bg-slate-200 p-0.5"}
      aria-pressed={checked}
    >
      <motion.span layout transition={{ duration: 0.2 }} className="h-5 w-5 rounded-full bg-white shadow-sm" style={{ marginLeft: checked ? 20 : 0 }} />
    </button>
  );
}