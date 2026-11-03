// services/prescriptions.ts

export type PrescriptionStatus = "active" | "completed";

export interface PrescriptionSummary {
  id: number;
  prescription_no: string | null;
  issue_date: string;
  status: PrescriptionStatus;
  doctor_name: string;
  purpose: string | null;
  medication_count: number;
  facility_name: string | null;
  facility_address: string | null;
  facility_city: string | null;
  facility_state: string | null;
  facility_pin_code: string | null;
  facility_phone: string | null;
  facility_logo_url: string | null;
}

export interface PrescriptionItem {
  id: number;
  medicine_name: string;
  dosage: string | null;
  frequency: string | null;
  duration_days: number | null;
  instructions: string | null;
}

export interface PrescriptionDetails extends PrescriptionSummary {
  diagnosis: string | null;
  notes: string | null;
  doctor_specialty: string | null;
  patient_name: string | null;
  patient_dob: string | null;
  patient_gender: string | null;
  patient_phone: string | null;
  patient_address: string | null;
  patient_city: string | null;
  patient_state: string | null;
  patient_pin_code: string | null;
  items: PrescriptionItem[];
}

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

async function request<T>(path: string): Promise<T> {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  const response = await fetch(`${API_URL}${path}`, {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  const json = await response.json().catch(() => null);

  if (!response.ok || json?.success !== true) {
    throw new Error(
      json?.message || `Unable to load prescription (${response.status}).`
    );
  }

  return json.data as T;
}

export function getPrescriptions(patientId: any | string) {
  return request<PrescriptionSummary[]>(
    `/api/patients/${encodeURIComponent(patientId)}/prescriptions`
  );
}

export function getPrescriptionDetails(
  patientId: any | string,
  prescriptionId: number | string
) {
  return request<PrescriptionDetails>(
    `/api/patients/${encodeURIComponent(patientId)}/prescriptions/${encodeURIComponent(
      prescriptionId
    )}`
  );
}