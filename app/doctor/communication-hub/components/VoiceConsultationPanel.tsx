"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMicrophone, faPhone, faPhoneSlash, faXmark } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import type { Conversation } from "../types";

export function VoiceConsultationPanel({ open, conversation, onClose }: { open: boolean; conversation: Conversation | null; onClose: () => void }) {
  if (!conversation) return null;
  return (
    <AnimatePresence>
      {open ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/30 p-4 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.24 }} className="w-full max-w-xl rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xl">
            <div className="flex justify-end"><button type="button" onClick={onClose} className="rounded-lg p-2 text-[#64748B] hover:bg-[#F8FAFC]"><FontAwesomeIcon icon={faXmark} /></button></div>
            <div className="text-center"><img src={conversation.patientPhoto} alt="" className="mx-auto h-24 w-24 rounded-2xl object-cover ring-1 ring-[#E2E8F0]" /><p className="mt-4 text-xl font-semibold text-[#0F172A]">{conversation.patientName}</p><p className="mt-1 text-sm text-[#64748B]">Voice consultation active - 02:36</p></div>
            <textarea placeholder="Quick call notes..." className="mt-5 min-h-32 w-full resize-none rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10" />
            <div className="mt-5 flex justify-center gap-3"><button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8FAFC] text-[#2563EB] ring-1 ring-[#E2E8F0]"><FontAwesomeIcon icon={faMicrophone} /></button><button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white"><FontAwesomeIcon icon={faPhone} /></button><button onClick={onClose} className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EF4444] text-white"><FontAwesomeIcon icon={faPhoneSlash} /></button></div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}