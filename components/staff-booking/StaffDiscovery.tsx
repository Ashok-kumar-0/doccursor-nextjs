"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, Apple, Baby, BadgeCheck, Brain, Building2, CalendarDays, Check, ChevronRight, Clock3, HeartPulse, Home, Languages, MapPin, Search, SlidersHorizontal, Sparkles, Star, Stethoscope, Video } from "lucide-react";
import { CARE_STAFF, CareStaff, ConsultationType, formatStaffFee, SPECIALIST_CATEGORIES } from "@/data/staffBooking";

const categoryIcons = { Stethoscope, HeartPulse, Activity, Apple, Brain, Baby };

const consultationMeta = {
  Clinic: { icon: Building2, label: "Clinic" },
  Video: { icon: Video, label: "Video" },
  "Home Visit": { icon: Home, label: "Home" },
} satisfies Record<ConsultationType, { icon: typeof Building2; label: string }>;

export function StaffDiscovery({ onBook }: { onBook: (staff: CareStaff) => void }) {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [consultation, setConsultation] = useState<"All" | ConsultationType>("All");
  const [language, setLanguage] = useState("All");
  const [availableToday, setAvailableToday] = useState(false);

  const filteredStaff = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return CARE_STAFF.filter((staff) => {
      const searchMatch = !normalized || [staff.name, staff.role, staff.specialty, staff.qualification, staff.location, ...staff.languages].some((value) => value.toLowerCase().includes(normalized));
      const specialtyMatch = specialty === "All" || staff.specialty === specialty;
      const typeMatch = consultation === "All" || staff.consultationTypes.includes(consultation);
      const languageMatch = language === "All" || staff.languages.includes(language);
      const todayMatch = !availableToday || staff.nextAvailable.startsWith("Today");
      return searchMatch && specialtyMatch && typeMatch && languageMatch && todayMatch;
    });
  }, [query, specialty, consultation, language, availableToday]);

  const reset = () => {
    setQuery("");
    setSpecialty("All");
    setConsultation("All");
    setLanguage("All");
    setAvailableToday(false);
  };

  return <>
    <section id="specialists" className="bg-slate-50 pb-20 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-200/70 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-700"><Sparkles className="h-3.5 w-3.5" /> Start with a specialty</div><h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Care for every stage of life</h2><p className="mt-2 max-w-2xl text-sm text-slate-600">Browse commonly booked specialties, or search by a symptom, professional or language.</p></div><p className="text-xs font-semibold text-slate-500"><span className="text-brand-600">120+</span> verified professionals across our care network</p></div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">{SPECIALIST_CATEGORIES.map((category, index) => { const Icon = categoryIcons[category.icon]; const active = specialty === category.id; return <motion.button key={category.id} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} onClick={() => setSpecialty(active ? "All" : category.id)} className={`group cursor-pointer rounded-3xl border p-4 text-left transition-all duration-300 sm:p-5 ${active ? "border-brand-500 bg-brand-600 text-white shadow-xl shadow-brand-600/20" : "border-slate-200/80 bg-white hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg"}`}><div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${active ? "bg-white/15" : "bg-brand-50 group-hover:bg-brand-100"}`}><Icon className={`h-5 w-5 ${active ? "text-white" : "text-brand-600"}`} /></div><p className={`text-sm font-extrabold ${active ? "text-white" : "text-slate-900"}`}>{category.label}</p><p className={`mt-1 line-clamp-2 text-[10px] leading-relaxed ${active ? "text-brand-100" : "text-slate-500"}`}>{category.description}</p><span className={`mt-3 inline-flex items-center gap-1 text-[10px] font-bold ${active ? "text-white" : "text-brand-600"}`}>{category.count} available <ChevronRight className="h-3 w-3" /></span></motion.button>; })}</div>
      </div>
    </section>

    <section id="care-team" className="border-t border-slate-200/80 bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center"><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-brand-50 px-3.5 py-1.5 text-xs font-bold text-brand-700"><Search className="h-3.5 w-3.5" /> Search verified care team</div><h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Find someone who fits your care</h2><p className="mt-3 text-sm text-slate-600 sm:text-base">Compare expertise, consultation style, languages and real availability before you choose.</p></div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-5 lg:sticky lg:top-24 lg:col-span-3">
            <div className="mb-5 flex items-center justify-between"><span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-800"><SlidersHorizontal className="h-4 w-4 text-brand-600" /> Refine results</span><button onClick={reset} className="text-[10px] font-bold text-brand-600 hover:underline">Reset</button></div>

            <label className="block"><span className="mb-1.5 block text-xs font-semibold text-slate-700">Search</span><div className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input id="staff-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, specialty, location..." className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs text-slate-800 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20" /></div></label>

            <div className="mt-5"><p className="mb-2 text-xs font-semibold text-slate-700">Consultation type</p><div className="space-y-2">{(["All", "Clinic", "Video", "Home Visit"] as const).map((item) => { const Icon = item === "All" ? Check : consultationMeta[item].icon; return <button key={item} onClick={() => setConsultation(item)} className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-bold transition-all ${consultation === item ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 bg-white text-slate-600 hover:border-brand-200"}`}><span className="flex items-center gap-2"><Icon className="h-3.5 w-3.5" />{item === "All" ? "All consultation types" : item}</span>{consultation === item && <Check className="h-3.5 w-3.5" />}</button>; })}</div></div>

            <label className="mt-5 block"><span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"><Languages className="h-3.5 w-3.5 text-brand-500" /> Preferred language</span><select value={language} onChange={(event) => setLanguage(event.target.value)} className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 outline-none focus:border-brand-400"><option>All</option><option>English</option><option>Hindi</option><option>Marathi</option><option>Gujarati</option><option>Kannada</option><option>Tamil</option><option>Punjabi</option></select></label>

            <button onClick={() => setAvailableToday((value) => !value)} className="mt-5 flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-3"><div className="text-left"><p className="text-xs font-bold text-slate-800">Available today</p><p className="text-[10px] text-slate-500">Show same-day appointments</p></div><span className={`relative h-6 w-11 rounded-full transition-colors ${availableToday ? "bg-brand-600" : "bg-slate-200"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${availableToday ? "translate-x-6" : "translate-x-1"}`} /></span></button>

            <div className="mt-5 rounded-2xl border border-brand-200/70 bg-gradient-to-br from-brand-50 to-brand-accent-50 p-4"><BadgeCheck className="h-5 w-5 text-brand-600" /><p className="mt-2 text-xs font-extrabold text-slate-900">Every profile is reviewed</p><p className="mt-1 text-[10px] leading-relaxed text-slate-600">Credentials, professional registration and facility affiliations are checked before listing.</p></div>
          </aside>

          <div className="lg:col-span-9">
            <div className="mb-4 flex items-center justify-between"><p className="text-xs font-semibold text-slate-500"><span className="font-extrabold text-slate-900">{filteredStaff.length}</span> professionals match your preferences</p><span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-600">Recommended first</span></div>
            <div className="space-y-4"><AnimatePresence mode="popLayout">{filteredStaff.map((staff, index) => <StaffCard key={staff.id} staff={staff} index={index} onBook={onBook} />)}</AnimatePresence></div>
            {filteredStaff.length === 0 && <div className="rounded-3xl border border-slate-200 bg-slate-50 py-14 text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50"><Search className="h-5 w-5 text-brand-600" /></div><h3 className="mt-4 text-sm font-extrabold text-slate-900">No exact matches found</h3><p className="mt-1 text-xs text-slate-500">Try another specialty, language or consultation type.</p><button onClick={reset} className="mt-4 rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white">Clear filters</button></div>}
          </div>
        </div>
      </div>
    </section>
  </>;
}

function StaffCard({ staff, index, onBook }: { staff: CareStaff; index: number; onBook: (staff: CareStaff) => void }) {
  return <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.3, delay: index * 0.04 }} className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:border-brand-400/50 hover:shadow-xl">
    <div className="grid grid-cols-1 md:grid-cols-[190px_1fr]">
      <div className="relative min-h-56 overflow-hidden bg-slate-100 md:min-h-full"><Image src="/assets/images/staff-booking-hero.png" alt={`${staff.name}, ${staff.specialty}`} fill sizes="(max-width: 768px) 100vw, 190px" className="object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: staff.imagePosition }} /><div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />{staff.popular && <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-white/90 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-brand-700 shadow-sm backdrop-blur-sm">Most booked</span>}<div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white"><span className="flex items-center gap-1 text-[10px] font-bold"><MapPin className="h-3 w-3 text-brand-200" />{staff.location.split(",")[0]}</span><span className="flex items-center gap-1 rounded-full bg-slate-950/45 px-2 py-1 text-[10px] font-bold backdrop-blur-sm"><Star className="h-3 w-3 fill-amber-400 text-amber-400" />{staff.rating}</span></div></div>

      <div className="p-5 sm:p-6"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start"><div><div className="flex flex-wrap items-center gap-2"><h3 className="text-xl font-extrabold tracking-tight text-slate-900">{staff.name}</h3>{staff.verified && <BadgeCheck className="h-5 w-5 fill-brand-600 text-white" aria-label="Verified profile" />}</div><p className="mt-1 text-xs font-bold text-brand-600">{staff.role} • {staff.specialty}</p><p className="mt-1 text-[11px] text-slate-500">{staff.qualification}</p></div><div className="shrink-0 text-left sm:text-right"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Consultation from</p><p className="mt-0.5 text-xl font-extrabold text-slate-900">{formatStaffFee(staff.fee)}</p></div></div>

        <p className="mt-4 text-xs leading-relaxed text-slate-600">{staff.bio}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-slate-100 py-3 text-[11px] text-slate-600"><span><strong className="text-slate-900">{staff.experience} years</strong> experience</span><span><strong className="text-slate-900">{staff.reviews}</strong> verified reviews</span><span className="flex items-center gap-1"><Languages className="h-3.5 w-3.5 text-brand-500" />{staff.languages.join(", ")}</span></div>

        <div className="mt-4 flex flex-col justify-between gap-4 xl:flex-row xl:items-end"><div><p className="mb-2 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-highlight-700"><Clock3 className="h-3.5 w-3.5" /> Next: {staff.nextAvailable}</p><div className="flex flex-wrap gap-2">{staff.slots.map((slot) => <button key={slot} onClick={() => onBook(staff)} className="rounded-lg border border-brand-200 bg-brand-50 px-2.5 py-1.5 text-[10px] font-bold text-brand-700 transition hover:border-brand-500 hover:bg-brand-600 hover:text-white">{slot}</button>)}</div></div><div className="flex items-center justify-between gap-3 xl:justify-end"><div className="flex gap-1">{staff.consultationTypes.map((type) => { const Meta = consultationMeta[type]; return <span key={type} title={type} className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500"><Meta.icon className="h-3.5 w-3.5" /></span>; })}</div><button onClick={() => onBook(staff)} className="flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-brand-600">View & book <CalendarDays className="h-3.5 w-3.5" /></button></div></div>
      </div>
    </div>
  </motion.article>;
}
