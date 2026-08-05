"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
    ArrowRight,
    BadgeCheck,
    CalendarCheck2,
    CheckCircle2,
    Clock3,
    Headphones,
    Search,
    ShieldCheck,
    Star,
    Video,
} from "lucide-react";

export function StaffHero({ onStartBooking }: { onStartBooking: () => void }) {
    const focusSearch = () => {
        document
            .querySelector("#staff-search")
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
        window.setTimeout(
            () =>
                (
                    document.querySelector(
                        "#staff-search",
                    ) as HTMLInputElement | null
                )?.focus(),
            500,
        );
    };

    return (
        <>
            <section className="relative pt-0 min-h-[760px] overflow-hidden bg-slate-950 pt-24 lg:min-h-[820px]">
                <Image
                    src="/assets/img/staff-booking-hero.png"
                    alt="Indian doctors and healthcare professionals available for appointment booking"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/92 to-slate-950/10" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/15" />
                <div className="pointer-events-none absolute -left-24 top-28 h-96 w-96 rounded-full bg-brand-600/20 blur-[110px]" />
                <div className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-brand-accent-600/15 blur-[100px]" />

                <div className="relative z-10 mx-auto flex min-h-[650px] max-w-7xl items-center px-4 pb-28 pt-12 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, y: -12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 shadow-lg backdrop-blur-md"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-highlight-400 opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-highlight-400" />
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-wide text-brand-200">
                                Verified home-care professionals
                            </span>
                            <span className="text-white/30">|</span>
                            <span className="text-xs font-medium text-slate-300">
                                Home visits from today
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-7xl"
                        >
                            The right home-care person,
                            <span className="block bg-gradient-to-r from-brand-300 via-brand-highlight-300 to-brand-accent-300 bg-clip-text text-transparent">
                                at your doorstep when needed.
                            </span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
                        >
                            Compare verified nurses, physiotherapists,
                            vaccinators and attendants by experience, language,
                            patient ratings and availability—then securely book
                            care at home in a few clear steps.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="mt-8 flex flex-col gap-3 sm:flex-row"
                        >
                            <button
                                onClick={focusSearch}
                                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold text-slate-900 shadow-xl transition-transform hover:-translate-y-0.5"
                            >
                                <Search className="h-4 w-4 text-brand-600" />{" "}
                                Find home-care service{" "}
                                <ArrowRight className="h-4 w-4" />
                            </button>
                            <button
                                onClick={onStartBooking}
                                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/15"
                            >
                                <Headphones className="h-4 w-4 text-brand-300" />{" "}
                                Start home-care booking
                            </button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="mt-7 flex flex-wrap gap-3"
                        >
                            {[
                                {
                                    icon: BadgeCheck,
                                    text: "Credential verified",
                                },
                                { icon: Clock3, text: "Serviceability check" },
                                {
                                    icon: ShieldCheck,
                                    text: "Secure health data",
                                },
                            ].map(({ icon: Icon, text }) => (
                                <span
                                    key={text}
                                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-300"
                                >
                                    <Icon className="h-3.5 w-3.5 text-brand-300" />
                                    {text}
                                </span>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.45 }}
                className="absolute banner-card left-1/2 z-20 w-[calc(100%_-_2rem)] max-w-6xl -translate-x-1/2 translate-y-1/2 rounded-3xl border border-white/60 bg-white/95 p-4 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-5"
            >
                <div className="grid grid-cols-2 divide-x divide-slate-200 lg:grid-cols-4">
                    {[
                        {
                            icon: CheckCircle2,
                            value: "Verified",
                            label: "Care network",
                        },
                        {
                            icon: Star,
                            value: "4.9/5",
                            label: "Average patient rating",
                        },
                        {
                            icon: Video,
                            value: "At home",
                            label: "Doorstep medical support",
                        },
                        {
                            icon: CalendarCheck2,
                            value: "Flexible",
                            label: "Preferred visit windows",
                        },
                    ].map(({ icon: Icon, value, label }, index) => (
                        <div
                            key={label}
                            className={`flex items-center gap-3 px-3 py-3 sm:px-5 ${index > 1 ? "border-t border-slate-200 lg:border-t-0" : ""}`}
                        >
                            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 sm:flex">
                                <Icon className="h-4 w-4 text-brand-600" />
                            </div>
                            <div>
                                <p className="text-lg font-extrabold tracking-tight text-slate-900">
                                    {value}
                                </p>
                                <p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">
                                    {label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </>
    );
}
