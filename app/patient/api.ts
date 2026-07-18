import api from "@/lib/api";

type ApiEnvelope<T> = {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string[]>;
};

type Paginated<T> = { data: T[]; current_page?: number; last_page?: number; total?: number };

async function getList<T = any>(url: string): Promise<T[]> {
  const response = await api.get<ApiEnvelope<T[]>>(url);
  return response.data?.data ?? [];
}

async function getPaginated<T = any>(url: string): Promise<T[]> {
  const response = await api.get<ApiEnvelope<Paginated<T>>>(url);
  return response.data?.data?.data ?? [];
}

async function getObject<T = any>(url: string): Promise<T | null> {
  const response = await api.get<ApiEnvelope<T>>(url);
  return response.data?.data ?? null;
}

// ---------------------------------------------------------------
// Dashboard
// ---------------------------------------------------------------
export const fetchDashboard = (patientId: string | number) => getObject(`/api/patients/${patientId}/dashboard`);
export const fetchHealthProfile = (patientId: string | number) => getObject(`/api/patients/${patientId}/health-profile`);
// NOTE: the given route file wires GET /patients/{id}/vitals to
// PatientDashboardController::vitals, but that controller only defines
// vitalsHistory() -- calling this may 500 until that's fixed on the backend.
export const fetchVitals = (patientId: string | number) => getList(`/api/patients/${patientId}/vitals`);
export const fetchAllergies = (patientId: string | number) => getList(`/api/patients/${patientId}/allergies`);
export const fetchEmergencyContacts = (patientId: string | number) => getList(`/api/patients/${patientId}/emergency-contacts`);

// ---------------------------------------------------------------
// Treatments
// ---------------------------------------------------------------
export const fetchTreatments = (patientId: string | number, status?: string) =>
  getPaginated(`/api/patients/${patientId}/treatments${status ? `?status=${status}` : ""}`);
export const fetchTreatmentMilestones = (treatmentId: string | number) =>
  getList(`/api/treatments/${treatmentId}/milestones`);

// ---------------------------------------------------------------
// Medications
// ---------------------------------------------------------------
export const fetchMedications = (patientId: string | number, status?: string) =>
  getPaginated(`/api/patients/${patientId}/medications${status ? `?status=${status}` : ""}`);
export const fetchMedicationsToday = (patientId: string | number) =>
  getList(`/api/patients/${patientId}/medications/today`);
export async function markMedicationTaken(logId: string | number) {
  const response = await api.post<ApiEnvelope<null>>(`/api/medication-logs/${logId}/mark-taken`);
  if (!response.data.success) throw new Error(response.data.message ?? "Failed to mark medication as taken");
  return response.data;
}

// ---------------------------------------------------------------
// Prescriptions
// ---------------------------------------------------------------
export const fetchPrescriptions = (patientId: string | number) => getPaginated(`/api/patients/${patientId}/prescriptions`);
export const fetchPrescriptionItems = (prescriptionId: string | number) =>
  getList(`/api/prescriptions/${prescriptionId}/items`);

// ---------------------------------------------------------------
// Reports & medical records
// ---------------------------------------------------------------
export const fetchReports = (patientId: string | number, status?: string) =>
  getPaginated(`/api/patients/${patientId}/reports${status ? `?status=${status}` : ""}`);
export const fetchMedicalRecords = (patientId: string | number) => getPaginated(`/api/patients/${patientId}/medical-records`);

// ---------------------------------------------------------------
// My doctors
// ---------------------------------------------------------------
export const fetchMyDoctors = (patientId: string | number) => getList(`/api/patients/${patientId}/my-doctors`);

// ---------------------------------------------------------------
// Billing & insurance
// ---------------------------------------------------------------
export const fetchInvoices = (patientId: string | number, status?: string) =>
  getPaginated(`/api/patients/${patientId}/invoices${status ? `?status=${status}` : ""}`);
export const fetchInvoiceItems = (invoiceId: string | number) => getList(`/api/invoices/${invoiceId}/items`);
export const fetchInsurance = (patientId: string | number) => getList(`/api/patients/${patientId}/insurance`);

// ---------------------------------------------------------------
// Wellness: family, nutrition, fitness, sleep, goals
// ---------------------------------------------------------------
export const fetchFamily = (patientId: string | number) => getList(`/api/patients/${patientId}/family`);
export const fetchNutrition = (patientId: string | number, date?: string) =>
  getList(`/api/patients/${patientId}/nutrition${date ? `?date=${date}` : ""}`);
export const fetchFitness = (patientId: string | number, date?: string) =>
  getList(`/api/patients/${patientId}/fitness${date ? `?date=${date}` : ""}`);
export const fetchSleep = (patientId: string | number) => getList(`/api/patients/${patientId}/sleep`);
export const fetchGoals = (patientId: string | number, status?: string) =>
  getList(`/api/patients/${patientId}/goals${status ? `?status=${status}` : ""}`);

// ---------------------------------------------------------------
// Messaging
// ---------------------------------------------------------------
export const fetchConversations = (params: { patientId?: string | number; doctorId?: string | number }) => {
  const query = new URLSearchParams();
  if (params.patientId != null) query.set("patient_id", String(params.patientId));
  if (params.doctorId != null) query.set("doctor_id", String(params.doctorId));
  return getList(`/api/conversations?${query.toString()}`);
};
export const fetchMessages = (conversationId: string | number) => getList(`/api/conversations/${conversationId}/messages`);
export async function sendMessage(
  conversationId: string | number,
  payload: {
    sender_type: "doctor" | "patient" | "system";
    sender_id?: number;
    message: string;
    message_type?: string;
    attachment_name?: string;
    is_urgent?: boolean;
  },
) {
  const response = await api.post<ApiEnvelope<{ id: string }>>(`/api/conversations/${conversationId}/messages`, payload);
  if (!response.data.success) throw new Error(response.data.message ?? "Failed to send message");
  return response.data.data;
}
export const fetchConversationEvents = (conversationId: string | number) =>
  getList(`/api/conversations/${conversationId}/events`);
export async function markConversationRead(conversationId: string | number, readerType: "doctor" | "patient") {
  await api.post(`/api/conversations/${conversationId}/mark-read`, { reader_type: readerType });
}
export async function updateConversationPriority(
  conversationId: string | number,
  priority: "normal" | "important" | "urgent",
) {
  await api.patch(`/api/conversations/${conversationId}/priority`, { priority });
}

export const fetchWellness = (patientId: string | number) => getObject(`/api/patients/${patientId}/wellness`);

// ---------------------------------------------------------------
// Notifications
// ---------------------------------------------------------------
export const fetchNotifications = (userId: string | number, unreadOnly?: boolean) =>
  getList(`/api/notifications?user_id=${userId}${unreadOnly ? "&unread=1" : ""}`);
export async function markNotificationRead(id: string | number) {
  await api.post(`/api/notifications/${id}/read`);
}
export async function markAllNotificationsRead(userId: string | number) {
  await api.post(`/api/notifications/read-all`, { user_id: userId });
}

// ---------------------------------------------------------------
// Dynamic patient detail pages
// ---------------------------------------------------------------
export const fetchPatientDetail = <T = any>(resource: string, id: string | number) =>
  getObject<T>(`/api/patient-details/${resource}/${id}`);
