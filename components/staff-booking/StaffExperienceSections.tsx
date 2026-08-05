"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Clock3,
  HeartHandshake,
  Home,
  Lock,
  MessageCircle,
  PhoneCall,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Video,
} from "lucide-react";
import { PATIENT_REVIEWS, STAFF_FAQS } from "@/data/staffBooking";

export function ConsultationTypesSection({ onBook }: { onBook: () => void }) {
  const types = [
    {
      icon: Building2,
      title: "Clinic consultation",
      eyebrow: "In-person care",
      description:
        "Best for physical examinations, procedures and concerns that benefit from face-to-face assessment.",
      highlights: [
        "Verified facility",
        "Physical examination",
        "Reports shared securely",
      ],
      accent: "from-brand-600 to-brand-700",
    },
    {
      icon: Video,
      title: "Video consultation",
      eyebrow: "Care from anywhere",
      description:
        "A secure, convenient option for follow-ups, report reviews and many everyday health concerns.",
      highlights: [
        "Secure HD consultation",
        "Digital prescriptions",
        "Instant care summary",
      ],
      accent: "from-brand-accent-600 to-brand-600",
      featured: true,
    },
    {
      icon: Home,
      title: "Home visit",
      eyebrow: "Care at your door",
      description:
        "Selected doctors and allied specialists can visit when travel is difficult or home-based care is preferred.",
      highlights: [
        "Location eligibility",
        "Verified professional",
        "Transparent visit fee",
      ],
      accent: "from-brand-highlight-600 to-brand-600",
    },
  ];

  return (
    <section
      id="consultation-types"
      className="relative overflow-hidden bg-slate-50 py-24"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/5 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-700">
            <HeartHandshake className="h-3.5 w-3.5" /> Care that fits your day
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            One care team, three ways to connect
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Choose the consultation experience that best matches your health
            need and schedule.
          </p>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
          {types.map((type, index) => {
            const Icon = type.icon;
            return (
              <motion.article
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className={`relative overflow-hidden rounded-3xl border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${type.featured ? "border-brand-400 shadow-xl shadow-brand-600/10 lg:-translate-y-3 lg:hover:-translate-y-4" : "border-slate-200/80 shadow-sm"}`}
              >
                {type.featured && (
                  <span className="absolute right-0 top-0 rounded-bl-xl bg-gradient-to-l from-brand-600 to-brand-accent-600 px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-white">
                    Most flexible
                  </span>
                )}
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr ${type.accent} text-white shadow-lg`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-5 text-[10px] font-extrabold uppercase tracking-wider text-brand-600">
                  {type.eyebrow}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                  {type.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  {type.description}
                </p>
                <div className="mt-6 space-y-2">
                  {type.highlights.map((highlight) => (
                    <p
                      key={highlight}
                      className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-brand-highlight-500" />
                      {highlight}
                    </p>
                  ))}
                </div>
                <button
                  onClick={onBook}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-800 transition-all hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                >
                  Explore availability <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.article>
            );
          })}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-[11px] leading-relaxed text-slate-400">
          Consultation availability and suitability vary by professional,
          location and health concern. Emergency symptoms require immediate
          emergency care.
        </p>
      </div>
    </section>
  );
}

export function PatientReviewsSection() {
  const [active, setActive] = useState(0);
  const review = PATIENT_REVIEWS[active];
  return (
    <section id="reviews" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-2xl shadow-slate-900/15">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative p-7 sm:p-10 lg:col-span-7 lg:p-14">
              <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl" />
              <div className="relative z-10">
                <div className="mb-7 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3.5 py-1.5 text-xs font-bold text-brand-300">
                    <MessageCircle className="h-3.5 w-3.5" /> Verified patient
                    stories
                  </span>
                  <Quote className="h-10 w-10 text-white/10" />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex gap-1">
                      {Array.from({ length: review.rating }).map((_, index) => (
                        <Star
                          key={index}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <blockquote className="mt-5 text-2xl font-bold leading-relaxed tracking-tight text-white sm:text-3xl">
                      “{review.quote}”
                    </blockquote>
                    <div className="mt-7 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-brand-600 to-brand-accent-500 text-xs font-extrabold text-white">
                        {review.initials}
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-white">
                          {review.patient}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {review.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <div className="border-t border-white/10 bg-white/5 p-6 backdrop-blur-md lg:col-span-5 lg:border-l lg:border-t-0 lg:p-8">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                More patient experiences
              </p>
              <div className="mt-4 space-y-3">
                {PATIENT_REVIEWS.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => setActive(index)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all ${active === index ? "border-brand-400 bg-brand-600/15" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[10px] font-extrabold ${active === index ? "bg-brand-600 text-white" : "bg-white/10 text-slate-300"}`}
                      >
                        {item.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white">
                          {item.patient}
                        </p>
                        <p className="mt-0.5 truncate text-[10px] text-slate-400">
                          {item.detail}
                        </p>
                      </div>
                      <ChevronDown
                        className={`ml-auto h-4 w-4 -rotate-90 ${active === index ? "text-brand-300" : "text-slate-600"}`}
                      />
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-5 flex items-start gap-2 rounded-2xl border border-white/10 bg-white/5 p-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <p className="text-[10px] leading-relaxed text-slate-400">
                  Reviews are collected after completed appointments and
                  describe individual patient experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StaffFAQSection() {
  const [openId, setOpenId] = useState<number | null>(1);
  return (
    <section id="faqs" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-700">
            <ShieldCheck className="h-3.5 w-3.5" /> Booking support
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Clear answers before you book
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            How to choose, what each consultation type means, and what happens
            after confirmation.
          </p>
        </div>
        <div className="space-y-3">
          {STAFF_FAQS.map((faq) => {
            const open = openId === faq.id;
            return (
              <motion.div
                layout
                key={faq.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-all ${open ? "border-brand-500/80 shadow-md ring-1 ring-brand-500/20" : "border-slate-200/80 hover:border-slate-300"}`}
              >
                <button
                  onClick={() => setOpenId(open ? null : faq.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={open}
                >
                  <div className="flex items-center gap-3">
                    <span className="hidden rounded-md bg-slate-100 px-2 py-0.5 text-xs font-extrabold text-brand-700 sm:block">
                      0{faq.id}
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${open ? "rotate-180 text-brand-600" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t border-slate-100"
                    >
                      <div className="bg-slate-50/60 p-5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function StaffCTASection({ onBook }: { onBook: () => void }) {
  return (
    <section className="overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-700 via-brand-600 to-brand-accent-600 p-8 text-white shadow-2xl shadow-brand-600/20 sm:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border-[50px] border-white/5" />
          <div className="pointer-events-none absolute bottom-0 left-1/2 h-56 w-56 rounded-full bg-brand-highlight-400/15 blur-3xl" />
          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="text-center lg:col-span-8 lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5" /> Care begins with the right
                conversation
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                Your next appointment can start here.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm text-brand-100 sm:text-base lg:mx-0">
                Find a professional who matches your needs, preferred language
                and schedule—with the fee and availability clear before you
                book.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
                <button
                  onClick={onBook}
                  className="flex cursor-pointer items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-xs font-extrabold text-brand-700 shadow-xl transition-transform hover:-translate-y-0.5 sm:text-sm"
                >
                  <CalendarCheck2 className="h-4 w-4" /> Find an appointment{" "}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="tel:18002664737"
                  className="flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/15 sm:text-sm"
                >
                  <PhoneCall className="h-4 w-4" /> Speak to care concierge
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-white/30 bg-white/95 p-6 text-slate-900 shadow-xl lg:col-span-4">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100">
                  <Clock3 className="h-5 w-5 text-brand-600" />
                </div>
                <span className="rounded-full bg-brand-highlight-50 px-2.5 py-1 text-[10px] font-bold text-brand-highlight-700">
                  Open now
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold">
                Need help deciding?
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Our care concierge can help identify an appropriate specialty
                and available professional.
              </p>
              <div className="mt-4 flex items-center gap-2 border-t border-slate-200 pt-4 text-[10px] text-slate-500">
                <Lock className="h-3 w-3 text-brand-500" /> Private guidance •
                English & Hindi
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
