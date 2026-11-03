import api from "@/lib/api";
import { extractNumericId } from "./format";
import type {
  AppointmentOption,
  Consultation,
  FollowUpPlan,
  MedicalHistory,
  Patient,
  PrescriptionRow,
  PrescriptionTemplate,
  Report,
  TimelineEvent,
  Vital,
  WorkspaceData,
} from "./types";

type ApiEnvelope<T> = {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string[]>;
};

type RawWorkspaceResponse = {
  patient: Patient;
  timeline: TimelineEvent[];
  medical_history: MedicalHistory;
  reports: Report[];
  vitals: Vital[];
  consultation: Consultation;
  prescription: PrescriptionRow[];
  follow_up_plan: FollowUpPlan;
  medication_options: string[];
  diagnosis_suggestions: string[];
  available_tests: string[];
  prescription_templates: PrescriptionTemplate[];
};

/** GET /api/doctors/{doctorId}/workspace/{appointmentId} */
export async function fetchWorkspace(
  doctorId: string | number,
  appointmentId: string | number,
): Promise<WorkspaceData> {
  const response = await api.get<ApiEnvelope<RawWorkspaceResponse>>(
    `/api/doctors/${doctorId}/workspace/${appointmentId}`,
  );
  const raw = response.data.data;
  if (!response.data.success || !raw) {
    throw new Error(response.data.message ?? "Unable to load this workspace");
  }

  return {
    patient: raw.patient,
    timeline: raw.timeline ?? [],
    medicalHistory: raw.medical_history,
    reports: raw.reports ?? [],
    vitals: raw.vitals ?? [],
    consultation: raw.consultation,
    prescription: raw.prescription ?? [],
    followUpPlan: raw.follow_up_plan,
    medicationOptions: raw.medication_options ?? [],
    diagnosisSuggestions: raw.diagnosis_suggestions ?? [],
    availableTests: raw.available_tests ?? [],
    prescriptionTemplates: raw.prescription_templates ?? [],
  };
}

/** GET /api/doctors/{doctorId}/appointments -- used to populate the in-workspace appointment picker */
export async function fetchDoctorAppointments(doctorId: string | number): Promise<AppointmentOption[]> {
  type RawAppointment = { id: string; patientName: string; date: string; time: string; status: string };
  const response = await api.get<ApiEnvelope<{ data: RawAppointment[] }>>(`/api/doctors/${doctorId}/appointments`);
  const rows = response.data.data?.data ?? [];

  return rows.map((row) => ({
    id: row.id,
    numericId: extractNumericId(row.id),
    patientName: row.patientName,
    date: row.date,
    time: row.time,
    status: row.status,
  }));
}

export type ConsultationPayload = Partial<{
  chiefComplaint: string;
  onset: string;
  severity: "Mild" | "Moderate" | "Severe";
  notes: string;
  diagnoses: string[];
}>;

/** PATCH /api/appointments/{appointmentId}/consultation */
export async function saveConsultation(appointmentId: string | number, payload: ConsultationPayload) {
  const response = await api.patch<ApiEnvelope<null>>(`/api/appointments/${appointmentId}/consultation`, payload);
  if (!response.data.success) {
    throw new Error(response.data.message ?? "Failed to save consultation");
  }
  return response.data;
}

/** PUT /api/appointments/{appointmentId}/prescription */
export async function savePrescription(appointmentId: string | number, rows: Array<Omit<PrescriptionRow, "id">>) {
  console.log('savePrescription',rows);
  const response = await api.put<ApiEnvelope<{ prescription_id: number }>>(
    `/api/appointments/${appointmentId}/prescription`,
    { rows },
  );
  if (!response.data.success) {
    throw new Error(response.data.message ?? "Failed to save prescription");
  }
  return response.data;
}

/** PUT /api/appointments/{appointmentId}/follow-up */
export async function saveFollowUp(
  appointmentId: string | number,
  payload: { date: string; tests: string[]; notes: string },
) {
  const response = await api.put<ApiEnvelope<{ follow_up_id: number }>>(
    `/api/appointments/${appointmentId}/follow-up`,
    payload,
  );
  if (!response.data.success) {
    throw new Error(response.data.message ?? "Failed to save follow-up plan");
  }
  return response.data;
}

/** GET /api/doctors/{doctorId}/prescription-templates */
export async function listTemplates(doctorId: string | number): Promise<PrescriptionTemplate[]> {
  const response = await api.get<ApiEnvelope<PrescriptionTemplate[]>>(
    `/api/doctors/${doctorId}/prescription-templates`,
  );
  return response.data.data ?? [];
}

/** POST /api/doctors/{doctorId}/prescription-templates */
export async function saveTemplate(
  doctorId: string | number,
  label: string,
  rows: Array<Omit<PrescriptionRow, "id">>,
) {
  const response = await api.post<ApiEnvelope<{ template_id: number }>>(
    `/api/doctors/${doctorId}/prescription-templates`,
    { label, rows },
  );
  if (!response.data.success) {
    throw new Error(response.data.message ?? "Failed to save template");
  }
  return response.data;
}
