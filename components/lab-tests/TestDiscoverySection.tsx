"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock3, Droplets, FlaskConical, Search, Sparkles, Tag, TimerReset } from "lucide-react";
import { formatINR, LAB_CATEGORIES, LAB_PACKAGES, LabPackage, LabTestCategory } from "@/data/labTests";

interface TestDiscoverySectionProps {
  onBook: (test: LabPackage) => void;
}

export function TestDiscoverySection({ onBook }: TestDiscoverySectionProps) {
  const [category, setCategory] = useState<"All" | LabTestCategory>("All");
  const [query, setQuery] = useState("");

  const visibleTests = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return LAB_PACKAGES.filter((test) => {
      const categoryMatch = category === "All" || (category === "Popular" ? test.popular : test.category === category);
      const searchMatch = !normalized || [test.name, test.category, test.description, ...test.includes].some((value) => value.toLowerCase().includes(normalized));
      return categoryMatch && searchMatch;
    });
  }, [category, query]);

  return (
    <section id="tests" className="border-y border-slate-200/80 bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-brand-50 px-3.5 py-1.5 text-xs font-bold text-brand-700"><FlaskConical className="h-3.5 w-3.5" /> Preventive tests & health packages</div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Choose what your health needs today</h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">Clear preparation guidance, transparent pricing and no surprise collection charges.</p>
        </div>

        <div className="mx-auto mb-10 max-w-5xl rounded-3xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-500" />
            <input id="test-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search CBC, thyroid, diabetes, vitamin D..." className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-20 text-sm font-medium text-slate-800 shadow-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20" />
            {query && <button onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-700">Clear</button>}
          </div>
          <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {(["All", ...LAB_CATEGORIES] as const).map((item) => <button key={item} onClick={() => setCategory(item)} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all ${category === item ? "bg-gradient-to-r from-brand-600 to-brand-accent-600 text-white shadow-md shadow-brand-600/20" : "border border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:text-brand-700"}`}>{item === "All" ? "All tests" : item}</button>)}
          </div>
        </div>

        <div id="packages" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleTests.map((test, index) => {
              const saving = Math.round((1 - test.price / test.mrp) * 100);
              return (
                <motion.article key={test.id} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, delay: index * 0.04 }} className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:bg-white hover:shadow-xl">
                  {test.badge && <div className="absolute right-0 top-0 rounded-bl-xl bg-gradient-to-l from-brand-500 to-brand-accent-500 px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-white">{test.badge}</div>}
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 transition-transform group-hover:scale-105"><FlaskConical className="h-5 w-5" /></div>
                      <span className="mr-1 rounded-full border border-brand-highlight-200 bg-brand-highlight-50 px-2.5 py-1 text-[10px] font-bold text-brand-highlight-700">{saving}% off</span>
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-600">{test.category} • {test.testsCount} parameters</span>
                    <h3 className="mb-2 mt-1 text-lg font-bold text-slate-900">{test.name}</h3>
                    <p className="mb-5 text-xs leading-relaxed text-slate-600">{test.description}</p>

                    <div className="mb-5 rounded-2xl border border-slate-200/80 bg-white p-4">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Key tests included</p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {test.includes.map((item) => <div key={item} className="flex items-start gap-1.5 text-[11px] font-medium text-slate-700"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />{item}</div>)}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-xl bg-white p-2 text-[10px] text-slate-500"><TimerReset className="mx-auto mb-1 h-3.5 w-3.5 text-brand-500" /><span className="font-semibold text-slate-700">{test.fasting}</span></div>
                      <div className="rounded-xl bg-white p-2 text-[10px] text-slate-500"><Droplets className="mx-auto mb-1 h-3.5 w-3.5 text-brand-accent-500" /><span className="font-semibold text-slate-700">{test.sample}</span></div>
                      <div className="rounded-xl bg-white p-2 text-[10px] text-slate-500"><Clock3 className="mx-auto mb-1 h-3.5 w-3.5 text-brand-highlight-500" /><span className="font-semibold text-slate-700">{test.reportTime.replace("Reports in ", "")}</span></div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-end justify-between border-t border-slate-200 pt-4">
                    <div><div className="flex items-center gap-2"><span className="text-2xl font-extrabold tracking-tight text-slate-900">{formatINR(test.price)}</span><span className="text-xs text-slate-400 line-through">{formatINR(test.mrp)}</span></div><p className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-brand-highlight-600"><Tag className="h-3 w-3" /> Home collection included</p></div>
                    <button onClick={() => onBook(test)} className="flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-brand-600">Book now <ArrowRight className="h-3.5 w-3.5" /></button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {visibleTests.length === 0 && <div className="rounded-3xl border border-slate-200 bg-slate-50 py-14 text-center"><div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50"><Search className="h-5 w-5 text-brand-600" /></div><p className="text-sm font-bold text-slate-800">We couldn’t find that test</p><p className="mt-1 text-xs text-slate-500">Try another test name or browse all packages.</p><button onClick={() => { setQuery(""); setCategory("All"); }} className="mt-4 rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white">View all tests</button></div>}

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border border-brand-200/70 bg-gradient-to-r from-brand-50 via-white to-brand-accent-50 p-6 sm:flex-row">
          <div className="flex items-start gap-3"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-100"><Sparkles className="h-5 w-5 text-brand-600" /></div><div><p className="text-sm font-extrabold text-slate-900">Not sure which tests you need?</p><p className="mt-1 text-xs text-slate-600">Upload a prescription or speak with our care team for booking assistance.</p></div></div>
          <button onClick={() => onBook(LAB_PACKAGES[0])} className="whitespace-nowrap rounded-xl border border-brand-200 bg-white px-5 py-3 text-xs font-bold text-brand-700 shadow-sm transition hover:border-brand-400">Get booking help</button>
        </div>
      </div>
    </section>
  );
}
