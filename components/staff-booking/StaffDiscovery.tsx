"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  BadgeCheck,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  HeartPulse,
  Home,
  Languages,
  Loader2,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Stethoscope,
  Syringe,
  UserRound,
} from "lucide-react";
import {
  CareProfessional,
  formatHomeCareMoney,
  HomeCareCatalog,
  HomeService,
  parseList,
  serviceDisplayPrice,
} from "@/lib/homeCare";

const categoryIcons = [
  Activity,
  HeartPulse,
  ShieldCheck,
  Syringe,
  Stethoscope,
  Home,
];

function professionalImage(professional: CareProfessional): string {
  if (professional.profile_image) {
    if (professional.profile_image.startsWith("http")) {
      return professional.profile_image;
    }

    const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "";
    return `${base}/${professional.profile_image.replace(/^\//, "")}`;
  }

  return "/assets/img/staff-booking-hero.png";
}

export function StaffDiscovery({
  catalog,
  loading,
  onBook,
  onRetry,
}: {
  catalog: HomeCareCatalog;
  loading: boolean;
  onBook: (
    service?: HomeService,
    professional?: CareProfessional | null,
  ) => void;
  onRetry: () => void | Promise<void>;
}) {
  const [query, setQuery] = useState("");
  const [categorySlug, setCategorySlug] = useState("All");
  const [language, setLanguage] = useState("All");
  const [verifiedOnly, setVerifiedOnly] = useState(true);

  const serviceMap = useMemo(
    () => new Map(catalog.services.map((service) => [service.id, service])),
    [catalog.services],
  );

  const filteredServices = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return catalog.services.filter((service) => {
      const searchMatch =
        !normalized ||
        [
          service.name,
          service.category_name,
          service.short_description || "",
          service.service_type,
        ].some((value) => value.toLowerCase().includes(normalized));

      const categoryMatch =
        categorySlug === "All" || service.category_slug === categorySlug;

      return searchMatch && categoryMatch;
    });
  }, [catalog.services, categorySlug, query]);

  const filteredProfessionals = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const allowedServiceIds = new Set(
      filteredServices.map((service) => service.id),
    );

    return catalog.professionals.filter((professional) => {
      const languages = parseList(professional.languages);
      const skills = parseList(professional.skills);
      const service = serviceMap.get(professional.service_id);

      const searchMatch =
        !normalized ||
        [
          professional.name,
          professional.professional_type,
          service?.name || "",
          ...languages,
          ...skills,
        ].some((value) => value.toLowerCase().includes(normalized));

      const serviceMatch = allowedServiceIds.has(professional.service_id);
      const languageMatch =
        language === "All" || languages.includes(language);
      const verifiedMatch =
        !verifiedOnly ||
        !professional.verification_status ||
        professional.verification_status === "verified";

      return searchMatch && serviceMatch && languageMatch && verifiedMatch;
    });
  }, [
    catalog.professionals,
    filteredServices,
    language,
    query,
    serviceMap,
    verifiedOnly,
  ]);

  const reset = () => {
    setQuery("");
    setCategorySlug("All");
    setLanguage("All");
    setVerifiedOnly(true);
  };

  if (loading) {
    return (
      <section className="bg-slate-50 py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
          <p className="mt-4 text-sm font-semibold text-slate-600">
            Loading verified home-care services…
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="specialists" className="bg-slate-50 pb-20 pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-200/70 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-700">
                <Sparkles className="h-3.5 w-3.5" /> Start with a care category
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Care for every stage of recovery
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Browse home nursing, physiotherapy, vaccination and attendant
                services configured by your care operations team.
              </p>
            </div>
            <p className="text-xs font-semibold text-slate-500">
              <span className="text-brand-600">
                {catalog.professionals.length}
              </span>{" "}
              professionals in the active care network
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {catalog.categories.map((category, index) => {
              const Icon = categoryIcons[index % categoryIcons.length];
              const active = categorySlug === category.slug;
              const count = catalog.services.filter(
                (service) => service.category_slug === category.slug,
              ).length;

              return (
                <motion.button
                  key={category.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() =>
                    setCategorySlug(active ? "All" : category.slug)
                  }
                  className={`group cursor-pointer rounded-3xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                    active
                      ? "border-brand-500 bg-brand-600 text-white shadow-xl shadow-brand-600/20"
                      : "border-slate-200/80 bg-white hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg"
                  }`}
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
                      active ? "bg-white/15" : "bg-brand-50 group-hover:bg-brand-100"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${active ? "text-white" : "text-brand-600"}`}
                    />
                  </div>
                  <p className={`text-sm font-extrabold ${active ? "text-white" : "text-slate-900"}`}>
                    {category.name}
                  </p>
                  <p
                    className={`mt-1 line-clamp-2 text-[10px] leading-relaxed ${
                      active ? "text-brand-100" : "text-slate-500"
                    }`}
                  >
                    {category.description || "Verified care delivered at home."}
                  </p>
                  <span
                    className={`mt-3 inline-flex items-center gap-1 text-[10px] font-bold ${
                      active ? "text-white" : "text-brand-600"
                    }`}
                  >
                    {count} services <ChevronRight className="h-3 w-3" />
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="care-team" className="border-t border-slate-200/80 bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-brand-50 px-3.5 py-1.5 text-xs font-bold text-brand-700">
              <Search className="h-3.5 w-3.5" /> Search home-care services
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Find the right service and care person
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Compare price, duration, professional experience and languages,
              then complete one secure home-visit booking flow.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-5 lg:sticky lg:top-24 lg:col-span-3">
              <div className="mb-5 flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  <SlidersHorizontal className="h-4 w-4 text-brand-600" /> Refine results
                </span>
                <button onClick={reset} className="text-[10px] font-bold text-brand-600 hover:underline">
                  Reset
                </button>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-700">Search</span>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="staff-search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Service, staff, language…"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs text-slate-800 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>
              </label>

              <label className="mt-5 block">
                <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Languages className="h-3.5 w-3.5 text-brand-500" /> Preferred language
                </span>
                <select
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 outline-none focus:border-brand-400"
                >
                  <option>All</option>
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Marathi</option>
                  <option>Gujarati</option>
                  <option>Kannada</option>
                  <option>Tamil</option>
                  <option>Punjabi</option>
                </select>
              </label>

              <button
                onClick={() => setVerifiedOnly((value) => !value)}
                className="mt-5 flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-3"
              >
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-800">Verified professionals</p>
                  <p className="text-[10px] text-slate-500">Hide pending profiles</p>
                </div>
                <span
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    verifiedOnly ? "bg-brand-600" : "bg-slate-200"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
                      verifiedOnly ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </span>
              </button>

              <div className="mt-5 rounded-2xl border border-brand-200/70 bg-gradient-to-br from-brand-50 to-brand-accent-50 p-4">
                <BadgeCheck className="h-5 w-5 text-brand-600" />
                <p className="mt-2 text-xs font-extrabold text-slate-900">Every profile is reviewed</p>
                <p className="mt-1 text-[10px] leading-relaxed text-slate-600">
                  Registration, skills and service mapping are managed from the
                  home-care admin module.
                </p>
              </div>
            </aside>

            <div className="lg:col-span-9">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-500">
                  <span className="font-extrabold text-slate-900">
                    {filteredServices.length}
                  </span>{" "}
                  services match your preferences
                </p>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-600">
                  Backend pricing
                </span>
              </div>

              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {filteredServices.map((service, index) => {
                    const professionals = filteredProfessionals.filter(
                      (professional) => professional.service_id === service.id,
                    );

                    return (
                      <ServiceCard
                        key={service.id}
                        service={service}
                        professionals={professionals}
                        index={index}
                        onBook={onBook}
                      />
                    );
                  })}
                </AnimatePresence>
              </div>

              {filteredServices.length === 0 && (
                <div className="rounded-3xl border border-slate-200 bg-slate-50 py-14 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50">
                    <Search className="h-5 w-5 text-brand-600" />
                  </div>
                  <h3 className="mt-4 text-sm font-extrabold text-slate-900">No exact matches found</h3>
                  <p className="mt-1 text-xs text-slate-500">Try another category, language or service.</p>
                  <button onClick={reset} className="mt-4 rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white">
                    Clear filters
                  </button>
                </div>
              )}

              {catalog.services.length === 0 && (
                <div className="rounded-3xl border border-slate-200 bg-slate-50 py-14 text-center">
                  <h3 className="text-sm font-extrabold text-slate-900">No services are active</h3>
                  <p className="mt-1 text-xs text-slate-500">Activate services in the admin home-care module.</p>
                  <button onClick={() => void onRetry()} className="mt-4 rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white">
                    Retry catalog
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ServiceCard({
  service,
  professionals,
  index,
  onBook,
}: {
  service: HomeService;
  professionals: CareProfessional[];
  index: number;
  onBook: (
    service?: HomeService,
    professional?: CareProfessional | null,
  ) => void;
}) {
  const featuredProfessional = professionals[0];
  const languages = parseList(featuredProfessional?.languages);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:border-brand-400/50 hover:shadow-xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-[190px_1fr]">
        <div className="relative min-h-56 overflow-hidden bg-slate-100 md:min-h-full">
          <Image
            src={
              featuredProfessional
                ? professionalImage(featuredProfessional)
                : "/assets/img/staff-booking-hero.png"
            }
            alt={featuredProfessional?.name || service.name}
            fill
            sizes="(max-width: 768px) 100vw, 190px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-white/90 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-brand-700 shadow-sm backdrop-blur-sm">
            Home visit
          </span>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
            <span className="flex items-center gap-1 text-[10px] font-bold">
              <MapPin className="h-3 w-3 text-brand-200" /> Doorstep care
            </span>
            {featuredProfessional && (
              <span className="flex items-center gap-1 rounded-full bg-slate-950/45 px-2 py-1 text-[10px] font-bold backdrop-blur-sm">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {Number(featuredProfessional.rating || 0).toFixed(1)}
              </span>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-extrabold tracking-tight text-slate-900">
                  {service.name}
                </h3>
                <BadgeCheck className="h-5 w-5 fill-brand-600 text-white" aria-label="Configured service" />
              </div>
              <p className="mt-1 text-xs font-bold text-brand-600">
                {service.category_name} • {service.duration_minutes} minutes
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                {professionals.length > 0
                  ? `${professionals.length} mapped professional${professionals.length === 1 ? "" : "s"}`
                  : "Admin assignment available after payment"}
              </p>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Home care from</p>
              <p className="mt-0.5 text-xl font-extrabold text-slate-900">
                {formatHomeCareMoney(serviceDisplayPrice(service))}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-600">
            {service.short_description ||
              "Verified professional care tailored to the patient at home."}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-slate-100 py-3 text-[11px] text-slate-600">
            <span>
              <strong className="text-slate-900">{service.session_count || 1}</strong>{" "}
              session
            </span>
            <span>
              <strong className="text-slate-900">Secure</strong> Razorpay checkout
            </span>
            <span className="flex items-center gap-1">
              <Languages className="h-3.5 w-3.5 text-brand-500" />
              {languages.length ? languages.slice(0, 3).join(", ") : "Language preference captured"}
            </span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-highlight-700">
                <Clock3 className="h-3.5 w-3.5" /> Choose your preferred visit window
              </p>
              <div className="flex flex-wrap gap-2">
                {["09:00–11:00", "12:00–14:00", "16:00–18:00"].map((window) => (
                  <button
                    key={window}
                    onClick={() => onBook(service, featuredProfessional || null)}
                    className="rounded-lg border border-brand-200 bg-brand-50 px-2.5 py-1.5 text-[10px] font-bold text-brand-700 transition hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                  >
                    {window}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 xl:justify-end">
              <div className="flex gap-1">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500" title="Home visit">
                  <Home className="h-3.5 w-3.5" />
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500" title="Attendance tracked">
                  <Check className="h-3.5 w-3.5" />
                </span>
              </div>
              <button
                onClick={() => onBook(service, featuredProfessional || null)}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-brand-600"
              >
                View & book <CalendarDays className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {professionals.length > 1 && (
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {professionals.slice(0, 5).map((professional) => (
                <button
                  key={professional.id}
                  onClick={() => onBook(service, professional)}
                  className="flex min-w-[180px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 text-left hover:border-brand-300"
                >
                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-slate-200">
                    <Image src={professionalImage(professional)} alt={professional.name} fill sizes="36px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-extrabold text-slate-900">{professional.name}</p>
                    <p className="truncate text-[9px] text-slate-500">{professional.experience_years} years experience</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
