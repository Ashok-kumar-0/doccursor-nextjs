export type AppointmentStatus = "Scheduled" | "Confirmed" | "Waiting" | "In Progress" | "Completed" | "Cancelled" | "No Show";

export type AppointmentPriority = "Low" | "Medium" | "High" | "Critical";

export type CalendarView = "day" | "week" | "month" | "agenda";

export type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  patientPhoto: string;
  age: number;
  gender: string;
  type: string;
  consultationType?: "online" | "physical";
  paymentStatus?: string;
  rawAppointmentStatus?: string;
  isOnline?: boolean;
  date: string;
  time: string;
  duration: string;
  status: AppointmentStatus;
  priority: AppointmentPriority;
  assignedDoctor: string;
  riskLevel: "Low Risk" | "Medium Risk" | "High Risk" | "Critical";
  lastVisit: string;
  upcomingFollowUp: string;
  recentDiagnosis: string;
  medicalSummary: string;
  recentVisits: string[];
  currentMedications: string[];
  notes: string;
};

export type AppointmentFilters = {
  status: string;
  priority: string;
  type: string;
  doctor: string;
  date: string;
};