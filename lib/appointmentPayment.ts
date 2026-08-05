import api from "@/lib/api";

export type BookingData = {
  doctor_id: number;
  slot_id: number | null;
  slot_key?: string;
  consultation_type: "online" | "physical";
  appointment_date: string;
  appointment_time: string;
  appointment_end_time?: string;
  starts_at: string;
  ends_at?: string;
  timezone?: string;
};

export type RazorpaySuccess = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

export type RazorpayFailure = {
  error?: {
    code?: string;
    description?: string;
    source?: string;
    step?: string;
    reason?: string;
    metadata?: {
      order_id?: string;
      payment_id?: string;
    };
  };
};

export type RazorpayOptions = {
  key: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;

  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };

  notes?: Record<string, string>;

  handler: (
    result: RazorpaySuccess,
  ) => void | Promise<void>;

  modal?: {
    ondismiss?: () => void;
    escape?: boolean;
    backdropclose?: boolean;
  };

  theme?: {
    color?: string;
  };
};

export type RazorpayInstance = {
  open: () => void;
  close?: () => void;

  on: (
    event: string,
    callback: (payload: unknown) => void,
  ) => void;
};

declare global {
  interface Window {
    Razorpay?: new (
      options: RazorpayOptions,
    ) => RazorpayInstance;
  }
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
    const scriptUrl =
      "https://checkout.razorpay.com/v1/checkout.js";

    const existingScript =
      document.querySelector<HTMLScriptElement>(
        `script[src="${scriptUrl}"]`,
      );

    if (existingScript) {
      existingScript.addEventListener(
        "load",
        () => {
          resolve(Boolean(window.Razorpay));
        },
        { once: true },
      );

      existingScript.addEventListener(
        "error",
        () => {
          razorpayLoader = null;
          resolve(false);
        },
        { once: true },
      );

      return;
    }

    const script = document.createElement("script");

    script.src = scriptUrl;
    script.async = true;

    script.onload = () => {
      resolve(Boolean(window.Razorpay));
    };

    script.onerror = () => {
      razorpayLoader = null;
      resolve(false);
    };

    document.body.appendChild(script);
  });

  return razorpayLoader;
}

export async function createAppointmentHold(
  booking: BookingData,
) {
  const payload = booking.slot_id
    ? {
        slot_id: booking.slot_id,
      }
    : {
        slot_key: booking.slot_key,
        doctor_id: booking.doctor_id,
        appointment_date:
          booking.appointment_date,
        start_time:
          booking.appointment_time,
        end_time:
          booking.appointment_end_time,
        consultation_type:
          booking.consultation_type,
      };

  const response = await api.post(
    "/api/patient/appointment-holds",
    payload,
  );

  return response.data.data as {
    hold_token: string;
    slot_id: number | null;
    slot_key?: string;
    amount: string;
    currency: string;
    expires_at: string;
  };
}

export async function createAppointmentPayment(
  holdToken: string,
) {
  const response = await api.post(
    "/api/patient/appointment-payments",
    {
      hold_token: holdToken,
    },
  );

  return response.data.data as {
    payment_reference: string;
    gateway_order_id: string;
    key_id: string;
    amount: number;
    display_amount: string;
    currency: string;
    name: string;
    description: string;

    prefill?: {
      name?: string;
      email?: string;
      contact?: string;
    };

    expires_at: string;
  };
}

export async function verifyAppointmentPayment(
  paymentReference: string,
  result: RazorpaySuccess,
) {
  const response = await api.post(
    "/api/patient/appointment-payments/verify",
    {
      payment_reference: paymentReference,
      ...result,
    },
  );

  return response.data;
}

export async function releaseAppointmentHold(
  holdToken: string,
) {
  return api.delete(
    "/api/patient/appointment-holds",
    {
      data: {
        hold_token: holdToken,
      },
    },
  );
}