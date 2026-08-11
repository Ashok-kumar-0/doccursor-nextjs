import api from "@/lib/api";

export type ConsultationStatus = {
  appointment_id: number;
  role: "doctor" | "patient";
  is_online: boolean;
  payment_status: string;
  appointment_status: string;
  can_join: boolean;
  join_code: string;
  join_message: string;
  scheduled_start: string;
  scheduled_end: string;
  join_available_at: string;
  join_closes_at: string;
  session: null | {
    status: "scheduled" | "waiting" | "in_progress" | "completed" | "cancelled";
    doctor_connected: boolean;
    patient_connected: boolean;
    started_at: string | null;
    ended_at: string | null;
  };
};

export type JoinCredentials = {
  appointment_id: number;
  role: "doctor" | "patient";
  display_name: string;
  server_url: string;
  participant_token: string;
  token_expires_in: number;
  session_status: string;
  scheduled_start: string;
  scheduled_end: string;
  join_closes_at: string;
};

export async function getConsultationStatus(appointmentId: string | number) {
  const response = await api.get(
    `/api/consultations/appointments/${appointmentId}/status`,
  );
  return response.data.data as ConsultationStatus;
}

export async function requestConsultationJoin(appointmentId: string | number) {
  const response = await api.post(
    `/api/consultations/appointments/${appointmentId}/join`,
  );
  return response.data.data as JoinCredentials;
}

export async function markConsultationConnected(
  appointmentId: string | number,
) {
  await api.post(`/api/consultations/appointments/${appointmentId}/connected`);
}

export async function markConsultationDisconnected(
  appointmentId: string | number,
) {
  await api.post(
    `/api/consultations/appointments/${appointmentId}/disconnected`,
  );
}

export async function completeConsultation(appointmentId: string | number) {
  await api.post(`/api/consultations/appointments/${appointmentId}/complete`);
}
