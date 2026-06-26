export type RiskLevel = "Low Risk" | "Medium Risk" | "High Risk" | "Critical";

export type PatientStatus = "Active" | "Waiting" | "Follow-up Due" | "Needs Review" | "Inactive";

export type PatientRecord = {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  photoUrl: string;
  lastVisit: string;
  currentStatus: PatientStatus;
  riskLevel: RiskLevel;
  assignedDoctor: string;
  conditions: string[];
  lastDiagnosis: string;
  nextFollowUp: string;
  insurance: string;
  emergencyContact: string;
  medications: string[];
  allergies: string[];
  reportsPending: number;
};

export type PatientTimelineEvent = {
  id: string;
  patientId: string;
  date: string;
  type: "Appointment" | "Consultation" | "Diagnosis" | "Prescription" | "Lab Report" | "Treatment" | "Hospital Visit";
  title: string;
  summary: string;
  clinician: string;
  details: string[];
};

export type PatientViewMode = "list" | "grid" | "compact";

export type PatientFilters = {
  status: string;
  riskLevel: string;
  gender: string;
  assignedDoctor: string;
  condition: string;
  lastVisit: string;
};