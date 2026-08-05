"use client";

import type React from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock3,
  Home,
  Languages,
  Loader2,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
  User,
  UserRound,
  X,
} from "lucide-react";
import Swal from "sweetalert2";
import {
  CareProfessional,
  checkHomeCareServiceability,
  createHomeCareBooking,
  formatHomeCareMoney,
  HomeCareCatalog,
  HomeService,
  loadRazorpayCheckout,
  parseList,
  RazorpaySuccess,
  serviceDisplayPrice,
  verifyHomeCarePayment,
} from "@/lib/homeCare";

const visitWindows = [
  { start: "09:00", end: "11:00", label: "9:00 AM – 11:00 AM" },
  { start: "12:00", end: "14:00", label: "12:00 PM – 2:00 PM" },
  { start: "16:00", end: "18:00", label: "4:00 PM – 6:00 PM" },
  { start: "18:00", end: "20:00", label: "6:00 PM – 8:00 PM" },
];

function professionalImage(professional: CareProfessional): string {
  if (!professional.profile_image) {
    return "/assets/img/staff-booking-hero.png";
  }

  if (professional.profile_image.startsWith("http")) {
    return professional.profile_image;
  }

  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "";
  return `${base}/${professional.profile_image.replace(/^\//, "")}`;
}

function makeDateOptions() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index + 1);

    return {
      iso: date.toISOString().slice(0, 10),
      day: date.toLocaleDateString("en-IN", { weekday: "short" }),
      date: date.toLocaleDateString("en-IN", { day: "2-digit" }),
      month: date.toLocaleDateString("en-IN", { month: "short" }),
    };
  });
}

type BookingForm = {
  recipient_name: string;
  phone: string;
  address_line_1: string;
  address_line_2: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  patient_notes: string;
};

const emptyForm: BookingForm = {
  recipient_name: "",
  phone: "",
  address_line_1: "",
  address_line_2: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  patient_notes: "",
};

export function AppointmentFlow({
  isOpen,
  catalog,
  selectedService,
  selectedProfessional,
  onSelectService,
  onSelectProfessional,
  onClose,
}: {
  isOpen: boolean;
  catalog: HomeCareCatalog;
  selectedService: HomeService | null;
  selectedProfessional: CareProfessional | null;
  onSelectService: (service: HomeService | null) => void;
  onSelectProfessional: (professional: CareProfessional | null) => void;
  onClose: () => void;
}) {
  const dateOptions = useMemo(makeDateOptions, []);
  const service = selectedService || catalog.services[0] || null;
  const availableProfessionals = useMemo(
    () =>
      catalog.professionals.filter(
        (professional) => professional.service_id === service?.id,
      ),
    [catalog.professionals, service?.id],
  );

  const [step, setStep] = useState(1);
  const [date, setDate] = useState(dateOptions[0]?.iso || "");
  const [windowIndex, setWindowIndex] = useState(0);
  const [form, setForm] = useState<BookingForm>(emptyForm);
  const [checkingPincode, setCheckingPincode] = useState(false);
  const [serviceable, setServiceable] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const selectedWindow = visitWindows[windowIndex];
  const displayTotal = service ? serviceDisplayPrice(service) : 0;

  const close = useCallback(() => {
    if (submitting || confirming) return;
    setStep(1);
    setServiceable(null);
    onClose();
  }, [confirming, onClose, submitting]);

  useEffect(() => {
    if (!isOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const storedUser = localStorage.getItem("user");
    if (!storedUser) return;

    try {
      const user = JSON.parse(storedUser);
      setForm((current) => ({
        ...current,
        recipient_name:
          current.recipient_name || user.name || user.patient_name || "",
        phone: current.phone || user.phone || user.mobile || "",
      }));
    } catch {
      // Invalid local storage must not block the booking form.
    }
  }, [isOpen]);

  useEffect(() => {
    if (!selectedProfessional) return;

    const belongsToService =
      selectedProfessional.service_id === selectedService?.id;

    if (!belongsToService) {
      onSelectProfessional(null);
    }
  }, [
    onSelectProfessional,
    selectedProfessional,
    selectedService?.id,
  ]);

  const chooseService = (nextService: HomeService) => {
    onSelectService(nextService);

    if (selectedProfessional?.service_id !== nextService.id) {
      onSelectProfessional(null);
    }
  };

  const validateAddressAndContinue = async () => {
    const phoneDigits = form.phone.replace(/\D/g, "");

    if (!form.recipient_name.trim()) {
      await Swal.fire("Patient name required", "Enter the care recipient's name.", "warning");
      return;
    }

    if (phoneDigits.length < 10) {
      await Swal.fire("Valid mobile required", "Enter a valid 10-digit mobile number.", "warning");
      return;
    }

    if (!form.address_line_1.trim() || !form.city.trim() || !form.state.trim()) {
      await Swal.fire("Complete address required", "Enter the house address, city and state.", "warning");
      return;
    }

    if (!/^\d{6}$/.test(form.pincode)) {
      await Swal.fire("Valid pincode required", "Enter a valid 6-digit Indian pincode.", "warning");
      return;
    }

    setCheckingPincode(true);

    try {
      const result = await checkHomeCareServiceability(form.pincode);
      setServiceable(result.serviceable);

      if (!result.serviceable) {
        await Swal.fire({
          icon: "info",
          title: "Service not available yet",
          text: "Home care is not currently configured for this pincode.",
        });
        return;
      }

      if (result.area) {
        setForm((current) => ({
          ...current,
          city: result.area?.city || current.city,
          state: result.area?.state || current.state,
        }));
      }

      setStep(3);
    } catch (error: any) {
      await Swal.fire({
        icon: "error",
        title: "Unable to check serviceability",
        text:
          error?.response?.data?.message ||
          "Please check the pincode and try again.",
      });
    } finally {
      setCheckingPincode(false);
    }
  };

  const submit = async () => {
    if (!service || !date || !selectedWindow) return;

    setSubmitting(true);

    try {
      const loaded = await loadRazorpayCheckout();

      if (!loaded || !window.Razorpay) {
        throw new Error("Secure Razorpay Checkout could not load.");
      }

      const payment = await createHomeCareBooking({
        service_id: service.id,
        professional_id: selectedProfessional?.id || null,
        service_date: date,
        window_start: selectedWindow.start,
        window_end: selectedWindow.end,
        patient_notes: form.patient_notes || null,
        intake_answers: {},
        address: {
          recipient_name: form.recipient_name.trim(),
          phone: form.phone.replace(/\D/g, ""),
          address_line_1: form.address_line_1.trim(),
          address_line_2: form.address_line_2.trim() || null,
          landmark: form.landmark.trim() || null,
          city: form.city.trim(),
          state: form.state.trim(),
          pincode: form.pincode,
        },
      });

      if (
        !payment.key_id?.startsWith("rzp_") ||
        !payment.gateway_order_id?.startsWith("order_") ||
        !Number.isInteger(Number(payment.amount)) ||
        Number(payment.amount) <= 0
      ) {
        throw new Error("The backend returned invalid payment configuration.");
      }

      const checkout = new window.Razorpay({
        key: payment.key_id,
        order_id: payment.gateway_order_id,
        amount: Number(payment.amount),
        currency: payment.currency,
        name: payment.name || "DocCursor Care",
        description: payment.description || service.name,
        prefill: {
          name: form.recipient_name,
          contact: form.phone.replace(/\D/g, ""),
          ...payment.prefill,
        },
        handler: async (response: RazorpaySuccess) => {
          setConfirming(true);

          try {
            const result = await verifyHomeCarePayment({
              payment_reference: payment.payment_reference,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            onClose();
            await Swal.fire({
              icon: "success",
              title: "Home care booked",
              text:
                result.message ||
                "Payment verified and your home-care booking is confirmed.",
              confirmButtonText: "View booking",
            });

            window.location.href = "/patient/home-care";
          } catch (error: any) {
            await Swal.fire({
              icon: "warning",
              title: "Payment verification pending",
              text:
                error?.response?.data?.message ||
                "Your payment may have succeeded. Check My Home Care before attempting another payment.",
            });
          } finally {
            setConfirming(false);
          }
        },
        modal: {
          ondismiss: () => setSubmitting(false),
        },
        theme: { color: "#2563EB" },
      });

      checkout.on("payment.failed", () => {
        setSubmitting(false);
        void Swal.fire(
          "Payment failed",
          "The booking has not been confirmed. You can safely try again.",
          "error",
        );
      });

      checkout.open();
    } catch (error: any) {
      await Swal.fire({
        icon: "error",
        title: "Unable to continue",
        text:
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong while preparing the booking.",
      });
      setSubmitting(false);
    }
  };

  const canContinueStepOne = Boolean(service);
  const canPay =
    Boolean(service && date && selectedWindow) && serviceable === true;

  return (
    <AnimatePresence>
      {isOpen && service && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 h-full w-full bg-slate-950/65 backdrop-blur-md"
            aria-label="Close home-care booking"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Book home healthcare"
            className="relative flex max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/40 bg-white shadow-2xl"
          >
            <aside className="relative hidden w-72 shrink-0 overflow-hidden bg-slate-950 p-7 text-white lg:block">
              <div className="pointer-events-none absolute -left-16 top-20 h-56 w-56 rounded-full bg-brand-600/25 blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-brand-accent-500">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold">DocCursor Home Care</p>
                    <p className="text-[9px] text-slate-400">Secure doorstep booking</p>
                  </div>
                </div>

                <div className="mt-12 space-y-7">
                  {[
                    { number: 1, title: "Choose care", detail: "Service & professional" },
                    { number: 2, title: "Patient address", detail: "Serviceability check" },
                    { number: 3, title: "Visit & payment", detail: "Schedule secure checkout" },
                  ].map((item) => (
                    <div key={item.number} className="relative flex gap-3">
                      <div
                        className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-xs font-extrabold transition-all ${
                          step > item.number
                            ? "border-brand-highlight-400 bg-brand-highlight-500 text-white"
                            : step === item.number
                              ? "border-brand-400 bg-brand-600 text-white shadow-lg shadow-brand-600/35"
                              : "border-white/15 bg-white/5 text-slate-500"
                        }`}
                      >
                        {step > item.number ? <Check className="h-4 w-4" /> : item.number}
                      </div>
                      <div>
                        <p className={`text-xs font-bold ${step >= item.number ? "text-white" : "text-slate-500"}`}>
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[10px] text-slate-500">{item.detail}</p>
                      </div>
                      {item.number < 3 && <span className="absolute left-[17px] top-9 h-8 w-px bg-white/10" />}
                    </div>
                  ))}
                </div>

                <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Lock className="h-4 w-4 text-brand-300" />
                  <p className="mt-2 text-[10px] leading-relaxed text-slate-400">
                    Price, patient ownership and payment verification are handled by the Laravel API.
                  </p>
                </div>
              </div>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-7">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-brand-600">
                    Step {step} of 3
                  </p>
                  <h2 className="mt-0.5 text-lg font-extrabold text-slate-900">
                    {step === 1
                      ? "Choose your home-care service"
                      : step === 2
                        ? "Tell us where care is needed"
                        : "Schedule and securely pay"}
                  </h2>
                </div>
                <button
                  onClick={close}
                  disabled={submitting || confirming}
                  className="rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900 disabled:opacity-50"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:p-7">
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                    <div>
                      <label className="mb-2 block text-xs font-bold text-slate-700">Home-care service</label>
                      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                        {catalog.services.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => chooseService(item)}
                            className={`min-w-[210px] rounded-2xl border p-4 text-left transition-all ${
                              item.id === service.id
                                ? "border-brand-500 bg-brand-50 ring-1 ring-brand-500/20"
                                : "border-slate-200 bg-white hover:border-brand-200"
                            }`}
                          >
                            <Home className="h-5 w-5 text-brand-600" />
                            <p className="mt-3 text-xs font-extrabold text-slate-900">{item.name}</p>
                            <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-slate-500">
                              {item.short_description}
                            </p>
                            <p className="mt-3 text-sm font-extrabold text-brand-700">
                              {formatHomeCareMoney(serviceDisplayPrice(item))}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                          <Home className="h-7 w-7" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h3 className="text-sm font-extrabold text-slate-900">{service.name}</h3>
                            <CheckCircle2 className="h-3.5 w-3.5 text-brand-600" />
                          </div>
                          <p className="mt-0.5 text-xs font-semibold text-brand-600">
                            {service.category_name} • {service.duration_minutes} minutes
                          </p>
                          <p className="mt-2 text-[10px] leading-relaxed text-slate-500">
                            {service.short_description || "Care delivered by a verified professional at the patient address."}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold text-slate-700">Preferred care professional</label>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <button
                          onClick={() => onSelectProfessional(null)}
                          className={`relative rounded-2xl border p-4 text-left transition-all ${
                            !selectedProfessional
                              ? "border-brand-500 bg-brand-50 shadow-md ring-1 ring-brand-500/20"
                              : "border-slate-200 hover:border-brand-200"
                          }`}
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                            <Sparkles className="h-4 w-4" />
                          </div>
                          <p className="mt-3 text-xs font-extrabold text-slate-900">Best available match</p>
                          <p className="mt-1 text-[10px] leading-relaxed text-slate-500">
                            Admin operations assigns the best verified person after payment.
                          </p>
                          {!selectedProfessional && (
                            <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white">
                              <Check className="h-3 w-3" />
                            </span>
                          )}
                        </button>

                        {availableProfessionals.map((professional) => {
                          const active = selectedProfessional?.id === professional.id;
                          const languages = parseList(professional.languages);

                          return (
                            <button
                              key={professional.id}
                              onClick={() => onSelectProfessional(professional)}
                              className={`relative rounded-2xl border p-4 text-left transition-all ${
                                active
                                  ? "border-brand-500 bg-brand-50 shadow-md ring-1 ring-brand-500/20"
                                  : "border-slate-200 hover:border-brand-200"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                                  <Image
                                    src={professionalImage(professional)}
                                    alt={professional.name}
                                    fill
                                    sizes="48px"
                                    className="object-cover"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-extrabold text-slate-900">{professional.name}</p>
                                  <p className="mt-0.5 truncate text-[10px] font-semibold text-brand-600">
                                    {professional.professional_type.replaceAll("_", " ")}
                                  </p>
                                  <p className="mt-1 flex items-center gap-1 text-[9px] text-slate-500">
                                    <Languages className="h-3 w-3" />
                                    {languages.slice(0, 2).join(", ") || "Languages available"}
                                  </p>
                                </div>
                              </div>
                              {active && (
                                <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white">
                                  <Check className="h-3 w-3" />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                    <div className="flex items-center gap-3 rounded-2xl border border-brand-200/70 bg-brand-50 p-3">
                      <MapPin className="h-5 w-5 text-brand-600" />
                      <p className="text-xs text-slate-700">
                        We check your pincode before enabling visit scheduling.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field label="Patient / recipient name" icon={<User className="h-3.5 w-3.5 text-brand-500" />} value={form.recipient_name} onChange={(value) => setForm({ ...form, recipient_name: value })} />
                      <Field label="Mobile number" value={form.phone} onChange={(value) => setForm({ ...form, phone: value })} inputMode="numeric" />
                      <Field className="sm:col-span-2" label="House / street address" icon={<Home className="h-3.5 w-3.5 text-brand-500" />} value={form.address_line_1} onChange={(value) => setForm({ ...form, address_line_1: value })} />
                      <Field label="Apartment / floor (optional)" value={form.address_line_2} onChange={(value) => setForm({ ...form, address_line_2: value })} />
                      <Field label="Landmark (optional)" value={form.landmark} onChange={(value) => setForm({ ...form, landmark: value })} />
                      <Field label="City" value={form.city} onChange={(value) => setForm({ ...form, city: value })} />
                      <Field label="State" value={form.state} onChange={(value) => setForm({ ...form, state: value })} />
                      <Field label="6-digit pincode" value={form.pincode} onChange={(value) => { setServiceable(null); setForm({ ...form, pincode: value.replace(/\D/g, "").slice(0, 6) }); }} inputMode="numeric" />
                    </div>

                    {serviceable !== null && (
                      <div className={`rounded-2xl border p-4 text-xs font-semibold ${serviceable ? "border-brand-highlight-200 bg-brand-highlight-50 text-brand-highlight-800" : "border-amber-200 bg-amber-50 text-amber-800"}`}>
                        {serviceable
                          ? "This address is serviceable. Continue to choose the visit window."
                          : "This pincode is not currently serviceable."}
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                    <div className="flex items-center gap-3 rounded-2xl border border-brand-200/70 bg-brand-50 p-3">
                      <CalendarCheck2 className="h-5 w-5 text-brand-600" />
                      <p className="text-xs text-slate-700">
                        <span className="font-extrabold">{service.name}</span> at {form.pincode}
                      </p>
                      <span className="ml-auto text-xs font-extrabold text-brand-700">
                        {formatHomeCareMoney(displayTotal)}
                      </span>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold text-slate-700">Choose a date</label>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                        {dateOptions.map((item) => (
                          <button
                            key={item.iso}
                            onClick={() => setDate(item.iso)}
                            className={`rounded-2xl border p-3 text-center transition-all ${
                              date === item.iso
                                ? "border-brand-600 bg-brand-600 text-white shadow-md"
                                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-brand-300"
                            }`}
                          >
                            <p className="text-[10px] font-bold uppercase">{item.day}</p>
                            <p className="my-0.5 text-xl font-extrabold">{item.date}</p>
                            <p className="text-[10px]">{item.month}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-700">Preferred visit window</label>
                        <span className="flex items-center gap-1 text-[10px] font-semibold text-brand-highlight-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-highlight-500" /> Admin-confirmed availability
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {visitWindows.map((item, index) => (
                          <button
                            key={item.label}
                            onClick={() => setWindowIndex(index)}
                            className={`rounded-xl border px-3 py-3 text-xs font-bold transition-all ${
                              windowIndex === index
                                ? "border-brand-600 bg-brand-600 text-white shadow-md"
                                : "border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700"
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-slate-700">Care notes</span>
                      <textarea
                        value={form.patient_notes}
                        onChange={(event) => setForm({ ...form, patient_notes: event.target.value })}
                        rows={3}
                        placeholder="Symptoms, mobility limits, prescription details or access instructions"
                        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20"
                      />
                    </label>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-extrabold text-slate-900">{service.name}</p>
                          <p className="mt-1 text-[10px] text-slate-500">
                            {dateOptions.find((item) => item.iso === date)?.day}, {dateOptions.find((item) => item.iso === date)?.date} {dateOptions.find((item) => item.iso === date)?.month} • {selectedWindow.label}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-500">
                            {selectedProfessional?.name || "Best available professional assignment"}
                          </p>
                        </div>
                        <p className="text-lg font-extrabold text-brand-700">{formatHomeCareMoney(displayTotal)}</p>
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-500">
                        <span>Final price is recalculated by the backend</span>
                        <span className="font-bold text-brand-600">Secure Razorpay payment</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {(submitting || confirming) && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/95 text-center backdrop-blur-sm">
                    <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-50">
                      <Loader2 className="h-7 w-7 animate-spin text-brand-600" />
                    </div>
                    <h3 className="mt-5 text-base font-extrabold text-slate-900">
                      {confirming ? "Confirming your booking" : "Preparing secure payment"}
                    </h3>
                    <p className="mt-2 max-w-sm text-xs text-slate-500">
                      {confirming
                        ? "Verifying payment and assigning the visit to your patient account."
                        : "Creating your booking and Razorpay order securely."}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 bg-white px-5 py-4 sm:px-7">
                <button
                  onClick={() => (step === 1 ? close() : setStep((value) => value - 1))}
                  disabled={submitting || confirming}
                  className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {step === 1 ? "Cancel" : "Back"}
                </button>

                {step === 1 && (
                  <button
                    onClick={() => setStep(2)}
                    disabled={!canContinueStepOne}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent-600 px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-brand-600/25 transition-all hover:from-brand-700 hover:to-brand-accent-700 disabled:opacity-50"
                  >
                    Continue <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}

                {step === 2 && (
                  <button
                    onClick={() => void validateAddressAndContinue()}
                    disabled={checkingPincode}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent-600 px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-brand-600/25 transition-all hover:from-brand-700 hover:to-brand-accent-700 disabled:opacity-50"
                  >
                    {checkingPincode ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Check & continue"}
                    {!checkingPincode && <ArrowRight className="h-3.5 w-3.5" />}
                  </button>
                )}

                {step === 3 && (
                  <button
                    onClick={() => void submit()}
                    disabled={!canPay || submitting || confirming}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent-600 px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-brand-600/25 transition-all hover:from-brand-700 hover:to-brand-accent-700 disabled:opacity-50"
                  >
                    Pay & confirm • {formatHomeCareMoney(displayTotal)}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  value,
  onChange,
  icon,
  className = "",
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  icon?: React.ReactNode;
  className?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  return (
    <label className={className}>
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
        {icon}
        {label}
      </span>
      <input
        value={value}
        inputMode={inputMode}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20"
      />
    </label>
  );
}