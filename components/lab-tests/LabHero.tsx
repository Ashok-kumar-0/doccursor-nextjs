"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, CalendarCheck, CheckCircle2, Clock3, Home, MapPin, Search, ShieldCheck, Sparkles } from "lucide-react";

interface LabHeroProps {
  onBook: () => void;
}

export function LabHero({ onBook }: LabHeroProps) {
  const focusSearch = () => {
    document.querySelector("#test-search")?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => (document.querySelector("#test-search") as HTMLInputElement | null)?.focus(), 500);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="pointer-events-none absolute left-0 top-0 h-[70%] w-[40%] rounded-full bg-gradient-to-br from-brand-200/40 via-brand-accent-100/30 to-transparent blur-[100px]" />
      <div className="pointer-events-none absolute right-0 top-10 h-[80%] w-[45%] rounded-full bg-gradient-to-bl from-brand-highlight-200/40 via-brand-100/30 to-transparent blur-[110px]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#94a3b812_1px,transparent_1px),linear-gradient(to_bottom,#94a3b812_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="text-center lg:col-span-6 lg:text-left">
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" /></span>
              <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">Trusted diagnostics at home</span>
              <span className="text-slate-300">|</span>
              <span className="text-xs font-medium text-slate-600">Reports in 8–24 hrs</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="mb-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Lab tests that come
              <span className="block bg-gradient-to-r from-brand-600 via-brand-accent-600 to-brand-highlight-500 bg-clip-text text-transparent">home to you.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mx-auto max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
              Book preventive health checks and diagnostic tests with hygienic home collection, quality-audited partner labs and secure digital reports.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-8 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/60 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row">
                <button onClick={focusSearch} className="relative flex min-w-0 flex-1 cursor-pointer items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-medium text-slate-500 transition-all hover:border-brand-300 hover:bg-white">
                  <Search className="mr-3 h-4 w-4 text-brand-500" /><span className="truncate">Search tests, packages or health concerns</span>
                </button>
                <button onClick={onBook} className="flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/20 transition-all hover:from-brand-700 hover:to-brand-accent-700">
                  <CalendarCheck className="h-4 w-4" /> Book a Test <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3 text-[11px] text-slate-500"><MapPin className="h-3.5 w-3.5 text-brand-500" /><span>Home collection available across major Indian cities</span><span className="ml-auto hidden font-semibold text-brand-700 sm:inline">No collection fee above ₹499</span></div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              {[{ icon: ShieldCheck, label: "Quality-audited labs" }, { icon: Home, label: "Hygienic home visit" }, { icon: Clock3, label: "On-time collection" }].map(({ icon: Icon, label }) => <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm"><Icon className="h-3.5 w-3.5 text-brand-600" />{label}</span>)}
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.96, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-white shadow-2xl shadow-brand-900/10">
              <Image src="/assets/img/lab-home-collection.png" alt="Professional home blood sample collection by a trained phlebotomist" width={1536} height={1024} priority className="h-[420px] w-full object-cover sm:h-[500px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-2xl bg-white/90 px-3 py-2 shadow-lg backdrop-blur-sm"><div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-500 to-brand-accent-500"><ShieldCheck className="h-4 w-4 text-white" /></div><div className="leading-tight"><p className="text-[10px] font-extrabold uppercase tracking-wider text-brand-700">DocCursor Labs</p><p className="text-[10px] text-slate-500">Verified home collection</p></div></div>
            </div>

            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-3 -top-6 z-20 w-52 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:-left-8">
              <div className="mb-2 flex items-center gap-2.5"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-highlight-50"><CheckCircle2 className="h-5 w-5 text-brand-highlight-600" /></div><div><p className="text-xs font-extrabold text-slate-900">Slot confirmed</p><p className="text-[10px] font-semibold text-brand-highlight-600">Today • 7:00–8:00 AM</p></div></div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100"><div className="h-full w-3/4 rounded-full bg-gradient-to-r from-brand-highlight-500 to-brand-500" /></div>
              <p className="mt-2 text-[10px] text-slate-500">Phlebotomist assigned • OTP verified</p>
            </motion.div>

            <motion.div animate={{ y: [0, 11, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-7 right-2 z-20 w-52 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:-right-6">
              <div className="mb-1 flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">Digital report</span><BadgeCheck className="h-4 w-4 text-brand-500" /></div>
              <p className="text-xl font-extrabold tracking-tight text-slate-900">Doctor-ready PDF</p><p className="mt-0.5 text-[10px] text-slate-500">Easy ranges • Trend view • Secure access</p>
              <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-brand-highlight-600"><Sparkles className="h-3.5 w-3.5" /> Reports reviewed for quality</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
