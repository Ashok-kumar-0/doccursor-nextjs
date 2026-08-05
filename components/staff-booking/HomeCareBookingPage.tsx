"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Home,
  Loader2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";
import Swal from "sweetalert2";
import {
  type CareProfessional,
  createHomeCareBooking,
  fetchHomeCareCatalog,
  type HomeService,
  verifyHomeCarePayment,
} from "@/lib/homeCare";
import type { RazorpaySuccess } from "@/lib/appointmentPayment";

function money(value: string | number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value));
}

function loadRazorpayCheckout(): Promise<boolean> {
  if (typeof window === "undefined") {
    return Promise.resolve(false);
  }

  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  return new Promise<boolean>((resolve) => {
    const scriptUrl = "https://checkout.razorpay.com/v1/checkout.js";
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${scriptUrl}"]`,
    );

    if (existingScript) {
      existingScript.addEventListener(
        "load",
        () => resolve(Boolean(window.Razorpay)),
        { once: true },
      );
      existingScript.addEventListener("error", () => resolve(false), {
        once: true,
      });
      return;
    }

    const script = document.createElement("script");
    script.src = scriptUrl;
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}
const icons = [Activity, Stethoscope, ShieldCheck, Home];
export function HomeCareBookingPage() {
  const [catalog, setCatalog] = useState<any>({
    categories: [],
    services: [],
    professionals: [],
  });
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<HomeService | null>(null);
  const [professional, setProfessional] = useState<CareProfessional | null>(
    null,
  );
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [paying, setPaying] = useState(false);
  const [form, setForm] = useState({
    recipient_name: "",
    phone: "",
    address_line_1: "",
    address_line_2: "",
    city: "",
    state: "",
    pincode: "",
    service_date: "",
    window_start: "09:00",
    window_end: "11:00",
    patient_notes: "",
  });
  useEffect(() => {
    fetchHomeCareCatalog()
      .then(setCatalog)
      .catch(() =>
        Swal.fire("Unable to load", "Please refresh and try again.", "error"),
      )
      .finally(() => setLoading(false));
  }, []);
  const staff = useMemo(
    () =>
      catalog.professionals.filter(
        (p: CareProfessional) => p.service_id === selected?.id,
      ),
    [catalog, selected],
  );
  const choose = (s: HomeService) => {
    setSelected(s);
    setProfessional(null);
    setStep(1);
    setOpen(true);
  };
  async function submit() {
    if (!selected) return;
    setPaying(true);
    try {
      const loaded = await loadRazorpayCheckout();

      if (!loaded || !window.Razorpay) {
        throw new Error("Secure checkout could not load.");
      }

      const payment = await createHomeCareBooking({
        service_id: selected.id,
        professional_id: professional?.id || null,
        service_date: form.service_date,
        window_start: form.window_start,
        window_end: form.window_end,
        patient_notes: form.patient_notes,
        address: {
          recipient_name: form.recipient_name,
          phone: form.phone,
          address_line_1: form.address_line_1,
          address_line_2: form.address_line_2 || null,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
        },
      });

      const options = {
        key: payment.key_id,
        order_id: payment.gateway_order_id,
        amount: Number(payment.amount),
        currency: payment.currency,
        name: payment.name || "DocCursor",
        description:
          payment.description || "Home healthcare service booking",
        prefill: {
          name: form.recipient_name,
          contact: form.phone,
        },
        handler: async (result: RazorpaySuccess) => {
          try {
            const out = await verifyHomeCarePayment({
              payment_reference: payment.payment_reference,
              razorpay_order_id: result.razorpay_order_id,
              razorpay_payment_id: result.razorpay_payment_id,
              razorpay_signature: result.razorpay_signature,
            });

            setOpen(false);

            await Swal.fire({
              icon: "success",
              title: "Home care booked",
              text: out.message,
            });

            window.location.href = "/patient/home-care";
          } catch (error: unknown) {
            const message =
              typeof error === "object" &&
              error !== null &&
              "response" in error
                ? (error as {
                    response?: { data?: { message?: string } };
                  }).response?.data?.message
                : undefined;

            await Swal.fire({
              icon: "warning",
              title: "Payment verification pending",
              text:
                message ||
                "Your payment may have succeeded. Please check your bookings before trying again.",
            });
          } finally {
            setPaying(false);
          }
        },
        modal: {
          ondismiss: () => setPaying(false),
          escape: true,
          backdropclose: false,
        },
        theme: { color: "#087ea4" },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (payload: unknown) => {
        const failure = payload as {
          error?: { description?: string };
        };

        void Swal.fire({
          icon: "error",
          title: "Payment failed",
          text:
            failure.error?.description ||
            "No booking was confirmed. Please try again.",
        });

        setPaying(false);
      });

      razorpay.open();
    } catch (e: any) {
      Swal.fire(
        "Unable to continue",
        e?.response?.data?.message || e.message || "Something went wrong.",
        "error",
      );
    } finally {
      setPaying(false);
    }
  }
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-900 px-5 py-20 text-white">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,#22d3ee_0,transparent_28%),radial-gradient(circle_at_80%_40%,#3b82f6_0,transparent_25%)]" />
        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold">
              <ShieldCheck className="h-4 w-4" />
              Verified care at your doorstep
            </span>
            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-6xl">
              Hospital-quality support, delivered home.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              Book physiotherapy, nursing, vaccination and recovery support with
              transparent pricing, secure payments and visit attendance
              tracking.
            </p>
          </motion.div>
        </div>
      </section>
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-black uppercase tracking-[.18em] text-cyan-700">
            Home healthcare
          </p>
          <h2 className="mt-2 text-3xl font-black">Choose a service</h2>
        </div>
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-cyan-700" />
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {catalog.services.map((s: HomeService, i: number) => {
              const Icon = icons[i % icons.length];
              return (
                <motion.article
                  key={s.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-5 text-xs font-bold uppercase tracking-wider text-cyan-700">
                    {s.category_name}
                  </p>
                  <h3 className="mt-2 text-xl font-black">{s.name}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                    {s.short_description ||
                      "Verified professional care tailored to the patient at home."}
                  </p>
                  <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-5">
                    <div>
                      <span className="text-xs text-slate-500">Starts at</span>
                      <p className="text-xl font-black">
                        {money(Number(s.base_price) + Number(s.home_visit_fee))}
                      </p>
                    </div>
                    <button
                      onClick={() => choose(s)}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-xs font-black text-white hover:bg-cyan-700"
                    >
                      Book now
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </main>
      <AnimatePresence>
        {open && selected && (
          <div className="fixed inset-0 z-[80] flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-5">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              className="max-h-[95vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
            >
              <div className="sticky top-0 z-10 flex items-center border-b bg-white/95 px-5 py-4 backdrop-blur">
                <div className="mr-auto">
                  <p className="text-xs font-bold text-cyan-700">
                    Step {step} of 3
                  </p>
                  <h3 className="font-black">Book {selected.name}</h3>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full p-2 hover:bg-slate-100"
                >
                  <X />
                </button>
              </div>
              <div className="p-5 sm:p-7">
                {step === 1 && (
                  <div>
                    <h4 className="text-xl font-black">
                      Select a verified professional
                    </h4>
                    <p className="mt-1 text-sm text-slate-500">
                      You may skip this and let operations assign the best
                      available person.
                    </p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <button
                        onClick={() => setProfessional(null)}
                        className={`rounded-2xl border p-4 text-left ${!professional ? "border-cyan-500 bg-cyan-50" : "border-slate-200"}`}
                      >
                        <Sparkles className="h-5 w-5 text-cyan-700" />
                        <b className="mt-2 block">Best available match</b>
                        <span className="text-xs text-slate-500">
                          Fastest verified assignment
                        </span>
                      </button>
                      {staff.map((p: CareProfessional) => (
                        <button
                          key={p.id}
                          onClick={() => setProfessional(p)}
                          className={`rounded-2xl border p-4 text-left ${professional?.id === p.id ? "border-cyan-500 bg-cyan-50" : "border-slate-200"}`}
                        >
                          <UserRound className="h-5 w-5 text-cyan-700" />
                          <b className="mt-2 block">{p.name}</b>
                          <span className="text-xs text-slate-500">
                            {p.experience_years} years · {p.rating} rating
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {step === 2 && (
                  <div>
                    <h4 className="text-xl font-black">
                      Where should care be delivered?
                    </h4>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {[
                        ["recipient_name", "Patient / recipient name"],
                        ["phone", "Mobile number"],
                        ["address_line_1", "House / street address"],
                        ["address_line_2", "Landmark (optional)"],
                        ["city", "City"],
                        ["state", "State"],
                        ["pincode", "6-digit pincode"],
                      ].map(([k, l]) => (
                        <label
                          key={k}
                          className={
                            k === "address_line_1" ? "sm:col-span-2" : ""
                          }
                        >
                          <span className="text-xs font-bold text-slate-600">
                            {l}
                          </span>
                          <input
                            value={(form as any)[k]}
                            onChange={(e) =>
                              setForm({ ...form, [k]: e.target.value })
                            }
                            className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500"
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                )}
                {step === 3 && (
                  <div>
                    <h4 className="text-xl font-black">Choose visit window</h4>
                    <div className="mt-5 grid gap-4 sm:grid-cols-3">
                      <label>
                        <span className="text-xs font-bold">Date</span>
                        <input
                          type="date"
                          min={new Date().toISOString().slice(0, 10)}
                          value={form.service_date}
                          onChange={(e) =>
                            setForm({ ...form, service_date: e.target.value })
                          }
                          className="mt-2 w-full rounded-xl border px-3 py-3"
                        />
                      </label>
                      <label>
                        <span className="text-xs font-bold">From</span>
                        <input
                          type="time"
                          value={form.window_start}
                          onChange={(e) =>
                            setForm({ ...form, window_start: e.target.value })
                          }
                          className="mt-2 w-full rounded-xl border px-3 py-3"
                        />
                      </label>
                      <label>
                        <span className="text-xs font-bold">To</span>
                        <input
                          type="time"
                          value={form.window_end}
                          onChange={(e) =>
                            setForm({ ...form, window_end: e.target.value })
                          }
                          className="mt-2 w-full rounded-xl border px-3 py-3"
                        />
                      </label>
                    </div>
                    <label className="mt-4 block">
                      <span className="text-xs font-bold">Care notes</span>
                      <textarea
                        value={form.patient_notes}
                        onChange={(e) =>
                          setForm({ ...form, patient_notes: e.target.value })
                        }
                        className="mt-2 min-h-28 w-full rounded-xl border p-3"
                        placeholder="Symptoms, mobility limits, prescription details or preparation notes"
                      />
                    </label>
                    <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                      <div className="flex justify-between">
                        <span>Total payable</span>
                        <b>
                          {money(
                            Number(selected.base_price) +
                              Number(selected.home_visit_fee),
                          )}
                        </b>
                      </div>
                      <p className="mt-2 text-xs text-slate-500">
                        Final amount is calculated securely by the backend using
                        service area and tax settings.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="sticky bottom-0 flex items-center justify-between border-t bg-white px-5 py-4">
                <button
                  onClick={() =>
                    step === 1 ? setOpen(false) : setStep(step - 1)
                  }
                  className="rounded-xl px-4 py-3 text-sm font-bold"
                >
                  {step === 1 ? "Cancel" : "Back"}
                </button>
                <button
                  disabled={paying}
                  onClick={() => (step < 3 ? setStep(step + 1) : submit())}
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-700 px-5 py-3 text-sm font-black text-white disabled:opacity-50"
                >
                  {paying ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : step < 3 ? (
                    "Continue"
                  ) : (
                    "Pay & confirm"
                  )}
                  {!paying && <ArrowRight className="h-4 w-4" />}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}