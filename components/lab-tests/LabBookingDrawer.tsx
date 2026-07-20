"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Check, CheckCircle2, Clock3, Home, Loader2, Lock, MapPin, ShieldCheck, User, X } from "lucide-react";
import { formatINR, LAB_PACKAGES, LabPackage } from "@/data/labTests";

interface LabBookingDrawerProps {
  isOpen: boolean;
  selectedTest: LabPackage | null;
  onClose: () => void;
  onSelectTest: (test: LabPackage) => void;
}

const slots = ["6:30–7:00 AM", "7:00–7:30 AM", "7:30–8:00 AM", "8:00–8:30 AM", "8:30–9:00 AM", "9:00–9:30 AM"];

export function LabBookingDrawer({ isOpen, selectedTest, onClose, onSelectTest }: LabBookingDrawerProps) {
  const test = selectedTest ?? LAB_PACKAGES[0];
  const [step, setStep] = useState<"details" | "loading" | "confirmed">("details");
  const [slot, setSlot] = useState(slots[1]);
  const [date, setDate] = useState("2026-07-19");
  const [name, setName] = useState("Ananya Sharma");
  const [address, setAddress] = useState("Bandra West, Mumbai");

  const close = useCallback(() => {
    setStep("details");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && close();
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKeyDown); };
  }, [isOpen, close]);

  const confirm = () => {
    setStep("loading");
    window.setTimeout(() => setStep("confirmed"), 900);
  };

  return (
    <AnimatePresence>
      {isOpen && <div className="fixed inset-0 z-[60]">
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="absolute inset-0 h-full w-full bg-slate-950/55 backdrop-blur-sm" aria-label="Close booking drawer" />
        <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }} role="dialog" aria-modal="true" aria-label="Book home sample collection" className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-brand-accent-500 text-white"><Home className="h-5 w-5" /></div><div><h2 className="text-base font-extrabold text-slate-900">Book home collection</h2><p className="text-[10px] font-medium text-slate-500">Hygienic • Convenient • Secure</p></div></div>
            <button onClick={close} className="rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900" aria-label="Close"><X className="h-5 w-5" /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 sm:p-7">
            {step === "details" && <div className="space-y-6">
              <div><label className="mb-2 block text-xs font-bold text-slate-700">Selected test or package</label><div className="grid grid-cols-1 gap-2 sm:grid-cols-2">{LAB_PACKAGES.slice(0, 4).map((item) => <button key={item.id} onClick={() => onSelectTest(item)} className={`rounded-2xl border p-3 text-left transition-all ${item.id === test.id ? "border-brand-500 bg-brand-50 ring-1 ring-brand-500/20" : "border-slate-200 bg-white hover:border-brand-200"}`}><div className="flex items-start justify-between gap-2"><div><p className="text-xs font-bold text-slate-900">{item.shortName}</p><p className="mt-1 text-[10px] text-slate-500">{item.testsCount} parameters</p></div>{item.id === test.id && <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600" />}</div><p className="mt-2 text-sm font-extrabold text-brand-700">{formatINR(item.price)}</p></button>)}</div></div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Preparation</p><p className="mt-1 text-xs font-bold text-slate-800">{test.fasting}</p></div><div className="text-right"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Expected report</p><p className="mt-1 text-xs font-bold text-brand-700">{test.reportTime}</p></div></div></div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block"><span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"><User className="h-3.5 w-3.5 text-brand-500" /> Patient name</span><input value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20" /></label>
                <label className="block"><span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"><MapPin className="h-3.5 w-3.5 text-brand-500" /> Collection address</span><input value={address} onChange={(event) => setAddress(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20" /></label>
              </div>

              <div><label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-700"><CalendarDays className="h-3.5 w-3.5 text-brand-500" /> Collection date</label><input type="date" value={date} onChange={(event) => setDate(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs font-medium text-slate-800 outline-none focus:border-brand-400" /></div>
              <div><label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-700"><Clock3 className="h-3.5 w-3.5 text-brand-500" /> Select a morning slot</label><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{slots.map((item) => <button key={item} onClick={() => setSlot(item)} className={`rounded-xl border px-2 py-2.5 text-[11px] font-bold transition-all ${slot === item ? "border-brand-600 bg-brand-600 text-white shadow-md" : "border-slate-200 bg-slate-50 text-slate-600 hover:border-brand-300"}`}>{item}</button>)}</div></div>

              <div className="rounded-2xl border border-brand-200/70 bg-brand-50/70 p-4 text-xs"><div className="flex items-center justify-between text-slate-600"><span>Package price</span><span>{formatINR(test.price)}</span></div><div className="mt-2 flex items-center justify-between text-slate-600"><span>Home collection</span><span className="font-bold text-brand-highlight-600">FREE</span></div><div className="mt-3 flex items-center justify-between border-t border-brand-200/70 pt-3 text-sm font-extrabold text-slate-900"><span>Total payable</span><span className="text-brand-700">{formatINR(test.price)}</span></div></div>
            </div>}

            {step === "loading" && <div className="flex min-h-[60vh] flex-col items-center justify-center text-center"><div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-50"><Loader2 className="h-7 w-7 animate-spin text-brand-600" /></div><h3 className="mt-5 text-base font-extrabold text-slate-900">Confirming your collection slot</h3><p className="mt-2 text-xs text-slate-500">Assigning a trained phlebotomist near {address}...</p></div>}

            {step === "confirmed" && <div className="flex min-h-[60vh] flex-col items-center justify-center text-center"><motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-highlight-50 ring-8 ring-brand-highlight-50/50"><Check className="h-9 w-9 text-brand-highlight-600" /></motion.div><span className="mt-6 rounded-full border border-brand-highlight-200 bg-brand-highlight-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-highlight-700">Collection confirmed</span><h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">You’re all set, {name.split(" ")[0]}</h3><p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">Your {test.shortName} collection is booked for <span className="font-bold text-slate-900">{date} at {slot}</span>.</p><div className="mt-6 w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Booking reference</p><p className="mt-1 font-mono text-base font-extrabold text-brand-700">DCLAB-260719-1842</p><p className="mt-2 text-[11px] text-slate-500">Preparation instructions and phlebotomist details will be sent by SMS.</p></div><button onClick={close} className="mt-6 w-full rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white">Done</button></div>}
          </div>

          {step === "details" && <div className="border-t border-slate-200 bg-white p-5 sm:px-7"><button onClick={confirm} disabled={!name || !address || !date} className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-brand-600/20 transition-all hover:from-brand-700 hover:to-brand-accent-700 disabled:opacity-50"><ShieldCheck className="h-4 w-4" /> Confirm home collection</button><p className="mt-2 flex items-center justify-center gap-1.5 text-[10px] text-slate-400"><Lock className="h-3 w-3 text-brand-500" /> Your health and address data are securely handled.</p></div>}
        </motion.aside>
      </div>}
    </AnimatePresence>
  );
}
