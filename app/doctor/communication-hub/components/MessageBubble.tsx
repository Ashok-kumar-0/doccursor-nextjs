"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faFilePrescription, faFileWaveform, faImage, faMessage, faPhone, faVideo } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { Message } from "../types";

const typeIcons: Record<Message["type"], IconDefinition> = {
  Text: faMessage,
  Image: faImage,
  Report: faFileWaveform,
  Prescription: faFilePrescription,
  Appointment: faCalendarCheck,
  System: faMessage,
  "Voice Call": faPhone,
  "Video Call": faVideo,
};

export function MessageBubble({ message }: { message: Message }) {
  const isDoctor = message.sender === "doctor";
  const isSystem = message.sender === "system";

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }} className={isSystem ? "flex justify-center" : isDoctor ? "flex justify-end" : "flex justify-start"}>
      <div className={isSystem ? "max-w-[88%] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-center text-xs text-[#64748B]" : isDoctor ? "max-w-[78%] rounded-2xl rounded-br-md bg-[#2563EB] px-4 py-3 text-white shadow-[0_8px_18px_rgba(37,99,235,0.16)]" : "max-w-[78%] rounded-2xl rounded-bl-md border border-[#E2E8F0] bg-white px-4 py-3 text-[#0F172A] shadow-[0_8px_18px_rgba(15,23,42,0.04)]"}>
        <p className="text-sm leading-6"><FontAwesomeIcon icon={typeIcons[message.type]} className={isDoctor ? "mr-2 h-3.5 w-3.5 text-white/80" : "mr-2 h-3.5 w-3.5 text-[#2563EB]"} />{message.content}</p>
        {message.attachmentName ? <div className={isDoctor ? "mt-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white" : "mt-2 rounded-lg bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#64748B] ring-1 ring-[#E2E8F0]"}>{message.attachmentName}</div> : null}
        <div className={isDoctor ? "mt-2 text-right text-[11px] text-white/70" : "mt-2 text-right text-[11px] text-[#64748B]"}>{message.timestamp}{message.status ? ` - ${message.status}` : ""}</div>
      </div>
    </motion.div>
  );
}