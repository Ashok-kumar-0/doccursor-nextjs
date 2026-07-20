"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Building2, CalendarCheck2, Check, CheckCircle2, Clock3, Home, Languages, Loader2, Lock, MapPin, ShieldCheck, Sparkles, User, Video, X } from "lucide-react";
import { CARE_STAFF, CareStaff, ConsultationType, formatStaffFee } from "@/data/staffBooking";

const consultationOptions = {
  Clinic: { icon: Building2, title: "Clinic consultation", description: "Meet at the professional’s verified facility", adjustment: 0 },
  Video: { icon: Video, title: "Video consultation", description: "Secure HD call from wherever you are", adjustment: -150 },
  "Home Visit": { icon: Home, title: "Home visit", description: "Care delivered at your address", adjustment: 500 },
} satisfies Record<ConsultationType, { icon: typeof Building2; title: string; description: string; adjustment: number }>;

const dateOptions = [
  { iso: "2026-07-19", day: "Sun", date: "19", month: "Jul" },
  { iso: "2026-07-20", day: "Mon", date: "20", month: "Jul" },
  { iso: "2026-07-21", day: "Tue", date: "21", month: "Jul" },
  { iso: "2026-07-22", day: "Wed", date: "22", month: "Jul" },
];

interface AppointmentFlowProps {
  isOpen: boolean;
  selectedStaff: CareStaff | null;
  onSelectStaff: (staff: CareStaff) => void;
  onClose: () => void;
}

export function AppointmentFlow({ isOpen, selectedStaff, onSelectStaff, onClose }: AppointmentFlowProps) {
  const staff = selectedStaff ?? CARE_STAFF[0];
  const [step, setStep] = useState(1);
  const [consultation, setConsultation] = useState<ConsultationType>(staff.consultationTypes[0]);
  const [date, setDate] = useState(dateOptions[0].iso);
  const [slot, setSlot] = useState(staff.slots[0]);
  const [patientName, setPatientName] = useState("Ananya Sharma");
  const [phone, setPhone] = useState("98765 43210");
  const [reason, setReason] = useState("General consultation and report review");
  const [address, setAddress] = useState("Bandra West, Mumbai");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const totalFee = useMemo(() => Math.max(0, staff.fee + consultationOptions[consultation].adjustment), [staff.fee, consultation]);

  const close = useCallback(() => {
    setStep(1);
    setSubmitting(false);
    setConfirmed(false);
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

  const chooseStaff = (nextStaff: CareStaff) => {
    onSelectStaff(nextStaff);
    const preferred = nextStaff.consultationTypes.includes(consultation) ? consultation : nextStaff.consultationTypes[0];
    setConsultation(preferred);
    setSlot(nextStaff.slots[0]);
  };

  const submit = () => {
    setSubmitting(true);
    window.setTimeout(() => { setSubmitting(false); setConfirmed(true); }, 900);
  };

  return <AnimatePresence>
    {isOpen && <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
      <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="absolute inset-0 h-full w-full bg-slate-950/65 backdrop-blur-md" aria-label="Close appointment booking" />
      <motion.div initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97, y: 10 }} transition={{ duration: 0.28 }} role="dialog" aria-modal="true" aria-label="Book an appointment" className="relative flex max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/40 bg-white shadow-2xl">
        <aside className="relative hidden w-72 shrink-0 overflow-hidden bg-slate-950 p-7 text-white lg:block">
          <div className="pointer-events-none absolute -left-16 top-20 h-56 w-56 rounded-full bg-brand-600/25 blur-3xl" />
          <div className="relative z-10"><div className="flex items-center gap-2"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-brand-accent-500"><ShieldCheck className="h-4 w-4" /></div><div><p className="text-sm font-extrabold">DocCursor Care</p><p className="text-[9px] text-slate-400">Secure appointment booking</p></div></div>

            {!confirmed && <div className="mt-12 space-y-7">{[
              { number: 1, title: "Choose care", detail: "Professional & consultation" },
              { number: 2, title: "Select time", detail: "Date & live availability" },
              { number: 3, title: "Patient details", detail: "Confirm your appointment" },
            ].map((item) => <div key={item.number} className="relative flex gap-3"><div className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-xs font-extrabold transition-all ${step > item.number ? "border-brand-highlight-400 bg-brand-highlight-500 text-white" : step === item.number ? "border-brand-400 bg-brand-600 text-white shadow-lg shadow-brand-600/30" : "border-white/15 bg-white/5 text-slate-500"}`}>{step > item.number ? <Check className="h-4 w-4" /> : item.number}</div><div><p className={`text-xs font-bold ${step >= item.number ? "text-white" : "text-slate-500"}`}>{item.title}</p><p className="mt-0.5 text-[10px] text-slate-500">{item.detail}</p></div>{item.number < 3 && <span className="absolute left-[17px] top-9 h-8 w-px bg-white/10" />}</div>)}</div>}

            <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-4"><Lock className="h-4 w-4 text-brand-300" /><p className="mt-2 text-[10px] leading-relaxed text-slate-400">Your booking and health information are encrypted and handled according to DocCursor’s privacy standards.</p></div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-7"><div><p className="text-[10px] font-extrabold uppercase tracking-wider text-brand-600">{confirmed ? "Appointment confirmed" : `Step ${step} of 3`}</p><h2 className="mt-0.5 text-lg font-extrabold text-slate-900">{confirmed ? "Your care is scheduled" : step === 1 ? "Choose your care experience" : step === 2 ? "Pick a convenient time" : "Tell us who the appointment is for"}</h2></div><button onClick={close} className="rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900" aria-label="Close"><X className="h-5 w-5" /></button></div>

          <div className="flex-1 overflow-y-auto p-5 sm:p-7">
            {!submitting && !confirmed && step === 1 && <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div><label className="mb-2 block text-xs font-bold text-slate-700">Care professional</label><div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">{CARE_STAFF.map((item) => <button key={item.id} onClick={() => chooseStaff(item)} className={`flex min-w-[190px] items-center gap-3 rounded-2xl border p-3 text-left transition-all ${item.id === staff.id ? "border-brand-500 bg-brand-50 ring-1 ring-brand-500/20" : "border-slate-200 bg-white hover:border-brand-200"}`}><div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl"><Image src="/assets/images/staff-booking-hero.png" alt="" fill sizes="44px" className="object-cover" style={{ objectPosition: item.imagePosition }} /></div><div className="min-w-0"><p className="truncate text-xs font-extrabold text-slate-900">{item.name}</p><p className="mt-0.5 truncate text-[10px] text-slate-500">{item.specialty}</p></div>{item.id === staff.id && <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-brand-600" />}</button>)}</div></div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="flex items-start gap-4"><div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl"><Image src="/assets/images/staff-booking-hero.png" alt={staff.name} fill sizes="64px" className="object-cover" style={{ objectPosition: staff.imagePosition }} /></div><div><div className="flex items-center gap-1.5"><h3 className="text-sm font-extrabold text-slate-900">{staff.name}</h3><CheckCircle2 className="h-3.5 w-3.5 text-brand-600" /></div><p className="mt-0.5 text-xs font-semibold text-brand-600">{staff.role} • {staff.specialty}</p><p className="mt-2 flex items-center gap-3 text-[10px] text-slate-500"><span>{staff.experience} years experience</span><span className="flex items-center gap-1"><Languages className="h-3 w-3" />{staff.languages.slice(0, 2).join(", ")}</span></p></div></div></div>

              <div><label className="mb-2 block text-xs font-bold text-slate-700">How would you like to consult?</label><div className="grid grid-cols-1 gap-3 sm:grid-cols-3">{staff.consultationTypes.map((type) => { const option = consultationOptions[type]; const Icon = option.icon; const active = consultation === type; return <button key={type} onClick={() => setConsultation(type)} className={`relative rounded-2xl border p-4 text-left transition-all ${active ? "border-brand-500 bg-brand-50 shadow-md ring-1 ring-brand-500/20" : "border-slate-200 hover:border-brand-200"}`}><div className={`flex h-10 w-10 items-center justify-center rounded-xl ${active ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-500"}`}><Icon className="h-4 w-4" /></div><p className="mt-3 text-xs font-extrabold text-slate-900">{option.title}</p><p className="mt-1 text-[10px] leading-relaxed text-slate-500">{option.description}</p><p className="mt-3 text-sm font-extrabold text-brand-700">{formatStaffFee(Math.max(0, staff.fee + option.adjustment))}</p>{active && <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white"><Check className="h-3 w-3" /></span>}</button>; })}</div></div>
            </motion.div>}

            {!submitting && !confirmed && step === 2 && <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="flex items-center gap-3 rounded-2xl border border-brand-200/70 bg-brand-50 p-3"><CalendarCheck2 className="h-5 w-5 text-brand-600" /><p className="text-xs text-slate-700"><span className="font-extrabold">{consultationOptions[consultation].title}</span> with {staff.name}</p><span className="ml-auto text-xs font-extrabold text-brand-700">{formatStaffFee(totalFee)}</span></div>

              <div><label className="mb-2 block text-xs font-bold text-slate-700">Choose a date</label><div className="grid grid-cols-4 gap-2">{dateOptions.map((item) => <button key={item.iso} onClick={() => setDate(item.iso)} className={`rounded-2xl border p-3 text-center transition-all ${date === item.iso ? "border-brand-600 bg-brand-600 text-white shadow-md" : "border-slate-200 bg-slate-50 text-slate-600 hover:border-brand-300"}`}><p className="text-[10px] font-bold uppercase">{item.day}</p><p className="my-0.5 text-xl font-extrabold">{item.date}</p><p className="text-[10px]">{item.month}</p></button>)}</div></div>

              <div><div className="mb-3 flex items-center justify-between"><label className="text-xs font-bold text-slate-700">Available times</label><span className="flex items-center gap-1 text-[10px] font-semibold text-brand-highlight-700"><span className="h-1.5 w-1.5 rounded-full bg-brand-highlight-500" />Live availability</span></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{staff.slots.map((item) => <button key={item} onClick={() => setSlot(item)} className={`rounded-xl border px-3 py-3 text-xs font-bold transition-all ${slot === item ? "border-brand-600 bg-brand-600 text-white shadow-md" : "border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700"}`}>{item}</button>)}</div></div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="flex items-start gap-3"><Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /><div><p className="text-xs font-extrabold text-slate-900">Appointment duration: approximately 30 minutes</p><p className="mt-1 text-[10px] leading-relaxed text-slate-500">Please join or arrive 10 minutes early. Preparation guidance will be included in your confirmation.</p></div></div></div>
            </motion.div>}

            {!submitting && !confirmed && step === 3 && <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><label><span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"><User className="h-3.5 w-3.5 text-brand-500" /> Patient name</span><input value={patientName} onChange={(event) => setPatientName(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20" /></label><label><span className="mb-1.5 block text-xs font-semibold text-slate-700">Mobile number</span><input value={phone} onChange={(event) => setPhone(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20" /></label></div>
              <label className="block"><span className="mb-1.5 block text-xs font-semibold text-slate-700">Reason for consultation</span><textarea value={reason} onChange={(event) => setReason(event.target.value)} rows={3} className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20" /></label>
              {consultation === "Home Visit" && <label className="block"><span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"><MapPin className="h-3.5 w-3.5 text-brand-500" /> Home-visit address</span><input value={address} onChange={(event) => setAddress(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20" /></label>}

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-extrabold text-slate-900">{staff.name}</p><p className="mt-1 text-[10px] text-slate-500">{consultationOptions[consultation].title} • {dateOptions.find((item) => item.iso === date)?.day}, {dateOptions.find((item) => item.iso === date)?.date} Jul • {slot}</p></div><p className="text-lg font-extrabold text-brand-700">{formatStaffFee(totalFee)}</p></div><div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-500"><span>Appointment confirmation by SMS and email</span><span className="font-bold text-brand-600">Secure booking</span></div></div>
            </motion.div>}

            {submitting && <div className="flex min-h-[420px] flex-col items-center justify-center text-center"><div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-50"><Loader2 className="h-7 w-7 animate-spin text-brand-600" /></div><h3 className="mt-5 text-base font-extrabold text-slate-900">Securing your appointment</h3><p className="mt-2 text-xs text-slate-500">Confirming the live slot with {staff.name}...</p></div>}

            {confirmed && <div className="flex min-h-[480px] flex-col items-center justify-center text-center"><motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-highlight-50 ring-8 ring-brand-highlight-50/60"><Check className="h-9 w-9 text-brand-highlight-600" /></motion.div><span className="mt-6 rounded-full border border-brand-highlight-200 bg-brand-highlight-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-highlight-700">Appointment confirmed</span><h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">Your care is booked, {patientName.split(" ")[0]}</h3><p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">{consultationOptions[consultation].title} with <span className="font-bold text-slate-900">{staff.name}</span> on {dateOptions.find((item) => item.iso === date)?.day},  {dateOptions.find((item) => item.iso === date)?.date} July at {slot}.</p><div className="mt-6 w-full max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left"><div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Booking reference</p><p className="mt-1 font-mono text-base font-extrabold text-brand-700">DCCARE-260719-4821</p></div><Sparkles className="h-5 w-5 text-brand-500" /></div><p className="mt-3 border-t border-slate-200 pt-3 text-[11px] text-slate-500">Appointment details and preparation guidance have been sent to {phone}.</p></div><button onClick={close} className="mt-6 w-full max-w-md rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white transition hover:bg-brand-700">Done</button></div>}
          </div>

          {!confirmed && !submitting && <div className="flex items-center justify-between border-t border-slate-200 bg-white px-5 py-4 sm:px-7"><button onClick={() => step === 1 ? close() : setStep((value) => value - 1)} className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-100"><ArrowLeft className="h-3.5 w-3.5" />{step === 1 ? "Cancel" : "Back"}</button><button onClick={() => step < 3 ? setStep((value) => value + 1) : submit()} disabled={!patientName || !phone || !reason || (consultation === "Home Visit" && !address)} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent-600 px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-brand-600/20 transition-all hover:from-brand-700 hover:to-brand-accent-700 disabled:opacity-50">{step < 3 ? "Continue" : `Confirm • ${formatStaffFee(totalFee)}`}<ArrowRight className="h-3.5 w-3.5" /></button></div>}
        </div>
      </motion.div>
    </div>}
  </AnimatePresence>;
}
