
const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || ""
).replace(/\/+$/, "");

export type PrescriptionItem = {
  id?: number;
  medicine_name: string;
  dosage: string;
  frequency: string;
  duration_days: string;
  instructions: string;
};

export type PrescriptionDraft = {
  id: number;
  prescription_no: string;
  diagnosis: string | null;
  notes: string | null;
  status: "draft";
};

export type PrescriptionDraftPayload = {
  diagnosis: string;
  notes: string;
  items: PrescriptionItem[];
};

async function request<T>(
  appointmentId: string,
  method: "GET" | "PUT",
  payload?: PrescriptionDraftPayload,
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("Laravel API base URL is not configured.");
  }

  const response = await fetch(
    `${API_BASE_URL}/api/consultations/appointments/${encodeURIComponent(
      appointmentId,
    )}/prescription-draft`,
    {
      method,
      credentials: "include",
      headers: {
        Accept: "application/json",
        ...(payload ? { "Content-Type": "application/json" } : {}),
      },
      ...(payload ? { body: JSON.stringify(payload) } : {}),
    },
  );

  const result = await response.json().catch(() => null);

  if (!response.ok || result?.success !== true) {
    const validationErrors = result?.errors
      ? Object.values(result.errors).flat().join(" ")
      : "";

    throw new Error(
      validationErrors ||
        result?.message ||
        `Prescription request failed (${response.status}).`,
    );
  }

  return result.data as T;
}

export function getPrescriptionDraft(appointmentId: string) {
  return request<{
    prescription: PrescriptionDraft | null;
    items: PrescriptionItem[];
  }>(appointmentId, "GET");
}

export function savePrescriptionDraft(
  appointmentId: string,
  payload: PrescriptionDraftPayload,
) {
  return request<{
    id: number;
    prescription_no: string;
    status: "draft";
    updated_at: string;
  }>(appointmentId, "PUT", payload);
}
