export type StatusTone = "green" | "amber" | "red" | "blue" | "slate" | "violet";

export type Patient = {
  id: string;
  name: string;
  age: number | null;
  gender: string;
  bloodGroup: string;
  photoUrl?: string;
  lastVisit: string | null;
  currentStatus: string;
  allergies: string[];
  risks: Array<{ label: string; tone: StatusTone }>;
  contact: string;
};

export type TimelineEvent = {
  id: string;
  date: string;
  type: "Visit" | "Diagnosis" | "Treatment" | "Prescription" | "Report";
  title: string;
  clinician: string;
  summary: string;
  details: string[];
  tone: StatusTone;
};

export type MedicalHistory = {
  chronicConditions: string[];
  surgeries: string[];
  allergies: string[];
  familyHistory: string[];
};

export type Report = {
  id: string;
  name: string;
  type: string;
  date: string;
  status: string;
  summary: string;
  highlights: string[];
};

export type Vital = {
  label: string;
  value: string;
  unit?: string;
  trend: string;
  tone: StatusTone;
};

export type PrescriptionRow = {
  id: string;
  medicine: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
};

export type FollowUpPlan = {
  date: string | null;
  tests: string[];
  notes: string;
};

export type Consultation = {
  chiefComplaint: string;
  onset: string;
  severity: string;
  notes: string;
  diagnoses: string[];
  status: string;
  consultationType: string | null;
  checkInTime: string | null;
};

export type PrescriptionTemplate = {
  label: string;
  rows: Array<Omit<PrescriptionRow, "id">>;
};

export type WorkspaceData = {
  patient: Patient;
  timeline: TimelineEvent[];
  medicalHistory: MedicalHistory;
  reports: Report[];
  vitals: Vital[];
  consultation: Consultation;
  prescription: PrescriptionRow[];
  followUpPlan: FollowUpPlan;
  medicationOptions: string[];
  diagnosisSuggestions: string[];
  availableTests: string[];
  prescriptionTemplates: PrescriptionTemplate[];
};

export type AppointmentOption = {
  id: string;
  numericId: string;
  patientName: string;
  date: string;
  time: string;
  status: string;
};