import api from "@/lib/api";

export type HomeServiceCategory = {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
};

export type HomeService = {
  id: number;
  name: string;
  slug: string;
  short_description?: string | null;
  description?: string | null;
  service_type: string;
  duration_minutes: number;
  session_count?: number;
  base_price: string | number;
  home_visit_fee: string | number;
  tax_percent: string | number;
  category_name: string;
  category_slug: string;
  serviceable?: boolean;
  requires_prescription?: boolean | number;
  allow_patient_to_choose_staff?: boolean | number;
  intake_schema?: string | Record<string, unknown> | null;
};

export type CareProfessional = {
  id: number;
  name: string;
  professional_type: string;
  experience_years: number;
  rating: string | number;
  review_count: number;
  profile_image?: string | null;
  languages?: string | string[] | null;
  skills?: string | string[] | null;
  service_id: number;
  professional_fee?: string | number | null;
  professional_code?: string;
  verification_status?: string;
  availability_status?: string;
};

export type HomeCareCatalog = {
  categories: HomeServiceCategory[];
  services: HomeService[];
  professionals: CareProfessional[];
};

export type HomeCareBookingPayload = {
  service_id: number;
  professional_id: number | null;
  service_date: string;
  window_start: string;
  window_end: string;
  patient_notes?: string | null;
  intake_answers?: Record<string, unknown>;
  address: {
    recipient_name: string;
    phone: string;
    address_line_1: string;
    address_line_2?: string | null;
    landmark?: string | null;
    city: string;
    state: string;
    pincode: string;
    latitude?: number | null;
    longitude?: number | null;
    access_instructions?: string | null;
  };
};

export type HomeCarePaymentOrder = {
  payment_reference: string;
  gateway_order_id: string;
  key_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  booking_no?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
};

export type RazorpaySuccess = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

export function parseList(value?: string | string[] | null): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.filter(Boolean);

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed.filter(Boolean).map(String);
  } catch {
    // Fall through to comma-separated parsing.
  }

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function formatHomeCareMoney(value: string | number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
}

export function serviceDisplayPrice(service: HomeService): number {
  return Number(service.base_price || 0) + Number(service.home_visit_fee || 0);
}

export async function fetchHomeCareCatalog(
  pincode?: string,
): Promise<HomeCareCatalog> {
  const { data } = await api.get("/api/home-care/catalog", {
    params: pincode ? { pincode } : undefined,
  });

  return data.data as HomeCareCatalog;
}

export async function checkHomeCareServiceability(pincode: string) {
  const { data } = await api.post("/api/home-care/serviceability", {
    pincode,
  });

  return data.data as {
    serviceable: boolean;
    area?: {
      city?: string;
      state?: string;
      pincode?: string;
      extra_visit_fee?: string | number;
    };
  };
}

export async function createHomeCareBooking(
  payload: HomeCareBookingPayload,
): Promise<HomeCarePaymentOrder> {
  const { data } = await api.post(
    "/api/patient/home-care/bookings",
    payload,
  );

  return data.data as HomeCarePaymentOrder;
}

export async function verifyHomeCarePayment(payload: {
  payment_reference: string;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}) {
  const { data } = await api.post(
    "/api/patient/home-care/payments/verify",
    payload,
  );

  return data;
}

export async function fetchMyHomeCareBookings() {
  const { data } = await api.get(
    "/api/patient/home-care/bookings",
  );

  return data.data;
}

let razorpayLoader: Promise<boolean> | null = null;

export function loadRazorpayCheckout(): Promise<boolean> {
  if (typeof window === "undefined") {
    return Promise.resolve(false);
  }

  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  if (razorpayLoader) {
    return razorpayLoader;
  }

  razorpayLoader = new Promise<boolean>((resolve) => {
    const src = "https://checkout.razorpay.com/v1/checkout.js";
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${src}"]`,
    );

    if (existing) {
      existing.addEventListener("load", () => {
        resolve(Boolean(window.Razorpay));
      });
      existing.addEventListener("error", () => {
        razorpayLoader = null;
        resolve(false);
      });
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => {
      razorpayLoader = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });

  return razorpayLoader;
}


