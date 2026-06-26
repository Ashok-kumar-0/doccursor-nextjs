"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMicrophone, faPhoneSlash, faVideo, faVolumeHigh, faXmark } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Conversation } from "../types";

export function VideoConsultationPanel({ open, conversation, onClose }: { open: boolean; conversation: Conversation | null; onClose: () => void }) {
  const [muted, setMuted] = useState(false);
  if (!conversation) return null;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/30 p-4 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.24 }} className="w-full max-w-5xl overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-3"><p className="text-sm font-semibold text-[#0F172A]"><FontAwesomeIcon icon={faVideo} className="mr-2 h-4 w-4 text-[#2563EB]" />Video consultation - {conversation.patientName}</p><button type="button" onClick={onClose} className="rounded-lg p-2 text-[#64748B] hover:bg-[#F8FAFC]"><FontAwesomeIcon icon={faXmark} className="h-4 w-4" /></button></div>
            <div className="grid gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-xl bg-[#0F172A] text-white">
                <div className="text-center"><img src={conversation.patientPhoto} alt="" className="mx-auto h-24 w-24 rounded-2xl object-cover ring-4 ring-white/10" /><p className="mt-4 text-xl font-semibold">{conversation.patientName}</p><p className="mt-1 text-sm text-white/60">Connected - 04:18</p></div>
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2"><button onClick={() => setMuted((current) => !current)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"><FontAwesomeIcon icon={faMicrophone} /></button><button className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"><FontAwesomeIcon icon={faVideo} /></button><button onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EF4444] text-white"><FontAwesomeIcon icon={faPhoneSlash} /></button></div>
              </div>
              <div className="space-y-3"><div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Patient info</p><p className="mt-2 text-sm font-semibold text-[#0F172A]">{conversation.age} years, {conversation.gender}</p><p className="mt-1 text-xs text-[#64748B]">{conversation.riskLevel}</p></div><textarea placeholder="Consultation notes..." className="min-h-52 w-full resize-none rounded-xl border border-[#E2E8F0] bg-white p-3 text-sm outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10" /><div className="rounded-xl bg-[#F8FAFC] p-3 text-xs text-[#64748B] ring-1 ring-[#E2E8F0]"><FontAwesomeIcon icon={faVolumeHigh} className="mr-2 text-[#2563EB]" />Audio {muted ? "muted" : "active"}</div></div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}