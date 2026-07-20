"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BadgeCheck, CalendarCheck, CheckCircle2, ChevronDown, Clock3, FileCheck2, Home, Lock, Microscope, PhoneCall, ShieldCheck, Sparkles, TestTube2, UserCheck } from "lucide-react";
import { LAB_FAQS } from "@/data/labTests";

export function HowItWorksSection() {
  const steps = [
    { icon: CalendarCheck, number: "01", title: "Book your test", detail: "Choose a package, address and convenient 30-minute slot.", badge: "Under 2 minutes" },
    { icon: UserCheck, number: "02", title: "Sample collected at home", detail: "A trained phlebotomist arrives with a sealed, single-use kit.", badge: "OTP verified" },
    { icon: TestTube2, number: "03", title: "Tracked to the lab", detail: "Temperature-aware handling and barcode tracking protect integrity.", badge: "Live updates" },
    { icon: FileCheck2, number: "04", title: "Reports on DocCursor", detail: "Receive a digitally signed report with easy reference ranges.", badge: "8–24 hours" },
  ];

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-slate-50 py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/5 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center"><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-700"><Home className="h-3.5 w-3.5" /> Simple, safe home collection</div><h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">From booking to report, every step is visible</h2><p className="mt-3 text-sm text-slate-600 sm:text-base">A carefully designed collection journey with clear preparation and real-time updates.</p></div>
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-12 z-0 hidden h-0.5 bg-slate-200 md:block" />
          {steps.map((step, index) => { const Icon = step.icon; return <motion.article key={step.number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.4, delay: index * 0.1 }} className="relative z-10 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/50 hover:shadow-xl"><div className="mb-5 flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-600 to-brand-accent-500 text-white shadow-md shadow-brand-600/20"><Icon className="h-5 w-5" /></div><span className="text-xs font-extrabold text-slate-300">{step.number}</span></div><span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-700">{step.badge}</span><h3 className="mb-2 mt-4 text-base font-bold text-slate-900">{step.title}</h3><p className="text-xs leading-relaxed text-slate-600">{step.detail}</p></motion.article>; })}
        </div>
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-3 text-xs font-semibold text-slate-700"><span className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5"><Lock className="h-3.5 w-3.5 text-brand-600" /> Secure health data</span><span className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5"><Clock3 className="h-3.5 w-3.5 text-brand-600" /> Live collection tracking</span><span className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5"><PhoneCall className="h-3.5 w-3.5 text-brand-600" /> Care team support</span></div>
      </div>
    </section>
  );
}

export function QualitySection() {
  const checks = [
    { icon: Award, title: "Quality-audited partners", text: "Labs are evaluated for accreditation, process quality and report reliability." },
    { icon: TestTube2, title: "Sample integrity", text: "Sealed kits, barcode identification and appropriate transport handling." },
    { icon: Microscope, title: "Validated processing", text: "Automated analyzers with internal quality controls and trained personnel." },
    { icon: FileCheck2, title: "Doctor-ready reports", text: "Digitally signed results with reference ranges and secure history access." },
  ];
  return (
    <section id="quality" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-2xl shadow-slate-900/15">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[340px] lg:col-span-6 lg:min-h-[620px]"><Image src="/assets/img/lab-quality.png" alt="Clinical laboratory scientist processing diagnostic samples in a modern laboratory" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent" /><div className="absolute bottom-6 left-6 right-6 flex items-end justify-between"><div><p className="mb-1 text-[10px] font-extrabold uppercase tracking-widest text-brand-300">Inside our partner network</p><p className="text-xl font-extrabold text-white">Precision at every stage</p></div><div className="hidden h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md sm:flex"><Microscope className="h-6 w-6 text-white" /></div></div></div>
            <div className="p-7 sm:p-10 lg:col-span-6 lg:p-12"><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3.5 py-1.5 text-xs font-bold text-brand-300"><BadgeCheck className="h-3.5 w-3.5" /> Quality you can verify</div><h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Your report is only as reliable as the process behind it</h2><p className="mt-4 text-sm leading-relaxed text-slate-300">DocCursor prioritizes laboratories with documented quality systems and gives you clear visibility into the partner processing your sample.</p>
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">{checks.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"><div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/15"><Icon className="h-4 w-4 text-brand-300" /></div><h3 className="text-sm font-bold text-white">{title}</h3><p className="mt-1 text-[11px] leading-relaxed text-slate-400">{text}</p></div>)}</div>
              <div className="mt-7 flex items-start gap-3 rounded-2xl border border-brand-highlight-500/20 bg-brand-highlight-500/10 p-4"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-highlight-400" /><p className="text-xs leading-relaxed text-slate-300"><span className="font-bold text-white">Transparent partner assignment.</span> The processing laboratory, expected reporting time and applicable quality credentials are shown before confirmation.</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LabFAQSection() {
  const [openId, setOpenId] = useState<number | null>(1);
  return (
    <section id="faqs" className="bg-slate-50 py-24"><div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><div className="mx-auto mb-12 max-w-3xl text-center"><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-700"><ShieldCheck className="h-3.5 w-3.5" /> Lab test support</div><h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Everything to know before collection</h2><p className="mt-3 text-sm text-slate-600 sm:text-base">Clear answers about preparation, safety, reports and partner laboratories.</p></div>
      <div className="space-y-3">{LAB_FAQS.map((faq) => { const open = openId === faq.id; return <motion.div layout key={faq.id} className={`overflow-hidden rounded-2xl border bg-white transition-all ${open ? "border-brand-500/80 shadow-md ring-1 ring-brand-500/20" : "border-slate-200/80 hover:border-slate-300"}`}><button onClick={() => setOpenId(open ? null : faq.id)} className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left" aria-expanded={open}><div className="flex items-center gap-3"><span className="hidden rounded-md bg-slate-100 px-2 py-0.5 text-xs font-extrabold text-brand-700 sm:block">0{faq.id}</span><span className="text-sm font-bold text-slate-900">{faq.question}</span></div><ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${open ? "rotate-180 text-brand-600" : ""}`} /></button><AnimatePresence>{open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden border-t border-slate-100"><div className="bg-slate-50/60 p-5 text-xs leading-relaxed text-slate-600 sm:text-sm">{faq.answer}</div></motion.div>}</AnimatePresence></motion.div>; })}</div>
      </div></section>
  );
}

export function LabCTASection({ onBook }: { onBook: () => void }) {
  return <section className="relative overflow-hidden bg-white py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 via-brand-accent-600 to-brand-highlight-500 p-8 text-white shadow-2xl shadow-brand-600/20 sm:p-14"><div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" /><div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12"><div className="space-y-4 text-center lg:col-span-8 lg:text-left"><div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold"><Sparkles className="h-3.5 w-3.5" /> Your health, on your schedule</div><h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">A better health check starts at home.</h2><p className="mx-auto max-w-2xl text-sm text-brand-50 sm:text-base lg:mx-0">Choose a convenient slot and let our trained collection team handle the rest—from preparation reminders to secure digital reports.</p><button onClick={onBook} className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-xs font-extrabold text-brand-700 shadow-xl transition-transform hover:-translate-y-0.5 sm:text-sm"><CalendarCheck className="h-4 w-4" /> Book Home Collection</button></div><div className="rounded-2xl border border-white/30 bg-white/95 p-6 text-center text-slate-900 shadow-xl lg:col-span-4"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-200 bg-brand-100"><PhoneCall className="h-6 w-6 animate-bounce text-brand-600" /></div><p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-brand-700">Need help choosing?</p><h3 className="mt-1 text-lg font-extrabold">Talk to our care team</h3><p className="mt-1 text-xs text-slate-500">Booking guidance in English or Hindi.</p><a href="tel:18002664737" className="mt-4 block rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-lg font-extrabold text-brand-600">1800 266 4737</a></div></div></div></div></section>;
}
